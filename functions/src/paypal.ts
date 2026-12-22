import {initializeApp} from "firebase-admin/app";
import {getDataConnect} from "firebase-admin/data-connect";
import {HttpsError, onCall} from "firebase-functions/v2/https";
import {onRequest} from "firebase-functions/v2/https";
import {
  connectorConfig,
  createPayment,
  getInvoice,
  updateInvoice,
} from "@dataconnect/admin-generated";

initializeApp();

const dataConnect = getDataConnect(connectorConfig);
const paypalBaseUrl = () =>
  process.env.PAYPAL_ENVIRONMENT === "live" ?
    "https://api-m.paypal.com" :
    "https://api-m.sandbox.paypal.com";

function paypalCredentials(): {clientId: string; secret: string} {
  const clientId = process.env.PAYPAL_CLIENT_ID;
  const secret = process.env.PAYPAL_CLIENT_SECRET;
  if (!clientId || !secret) {
    throw new HttpsError(
      "failed-precondition",
      "PayPal credentials are not configured."
    );
  }
  return {clientId, secret};
}

async function paypalToken(): Promise<string> {
  const {clientId, secret} = paypalCredentials();
  const response = await fetch(`${paypalBaseUrl()}/v1/oauth2/token`, {
    method: "POST",
    headers: {
      "Authorization": `Basic ${Buffer.from(`${clientId}:${secret}`).toString("base64")}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
  });
  if (!response.ok) {
    throw new HttpsError("internal", "Unable to authenticate with PayPal.");
  }
  const body = await response.json() as {access_token?: string};
  if (!body.access_token) {
    throw new HttpsError("internal", "PayPal did not return an access token.");
  }
  return body.access_token;
}

export const createPayPalOrder = onCall(
  {secrets: ["PAYPAL_CLIENT_ID", "PAYPAL_CLIENT_SECRET"]},
  async (request) => {
    if (!request.auth) {
      throw new HttpsError("unauthenticated", "Sign in required.");
    }
    const invoiceId = request.data?.invoiceId;
    if (typeof invoiceId !== "string" || !invoiceId) {
      throw new HttpsError("invalid-argument", "invoiceId is required.");
    }

    const invoiceResponse = await getInvoice(dataConnect, {id: invoiceId});
    const invoice = invoiceResponse.data.invoice;
    if (!invoice) {
      throw new HttpsError("not-found", "Invoice not found.");
    }
    if (invoice.customer.authId !== request.auth.uid) {
      throw new HttpsError("permission-denied", "Invoice does not belong to this account.");
    }
    if (invoice.status === "PAID") {
      throw new HttpsError("failed-precondition", "Invoice is already paid.");
    }

    const currency = (invoice.currency || "USD").toUpperCase();
    const token = await paypalToken();
    const response = await fetch(`${paypalBaseUrl()}/v2/checkout/orders`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        intent: "CAPTURE",
        purchase_units: [{
          reference_id: invoiceId,
          amount: {
            currency_code: currency,
            value: invoice.totalAmount.toFixed(2),
          },
        }],
      }),
    });
    if (!response.ok) {
      throw new HttpsError("internal", "Unable to create PayPal order.");
    }
    const order = await response.json() as {id?: string};
    if (!order.id) {
      throw new HttpsError("internal", "PayPal did not return an order ID.");
    }
    return {orderId: order.id};
  }
);

export const capturePayPalOrder = onCall(
  {secrets: ["PAYPAL_CLIENT_ID", "PAYPAL_CLIENT_SECRET"]},
  async (request) => {
    if (!request.auth) {
      throw new HttpsError("unauthenticated", "Sign in required.");
    }
    const orderId = request.data?.orderId;
    const invoiceId = request.data?.invoiceId;
    if (typeof orderId !== "string" || !orderId ||
        typeof invoiceId !== "string" || !invoiceId) {
      throw new HttpsError("invalid-argument", "orderId and invoiceId are required.");
    }

    const invoiceResponse = await getInvoice(dataConnect, {id: invoiceId});
    const invoice = invoiceResponse.data.invoice;
    if (!invoice) {
      throw new HttpsError("not-found", "Invoice not found.");
    }
    if (invoice.customer.authId !== request.auth.uid) {
      throw new HttpsError("permission-denied", "Invoice does not belong to this account.");
    }

    const token = await paypalToken();
    const response = await fetch(
      `${paypalBaseUrl()}/v2/checkout/orders/${encodeURIComponent(orderId)}/capture`,
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    if (!response.ok) {
      throw new HttpsError("failed-precondition", "PayPal could not capture the payment.");
    }
    const capture = await response.json() as {
      status?: string;
      purchase_units?: Array<{
        payments?: {captures?: Array<{id?: string; status?: string}>};
      }>;
      payer?: {payer_id?: string};
    };
    const captureRecord = capture.purchase_units?.[0]?.payments?.captures?.[0];
    if (capture.status !== "COMPLETED" || captureRecord?.status !== "COMPLETED") {
      throw new HttpsError("failed-precondition", "PayPal payment was not completed.");
    }

    const currency = (invoice.currency || "USD").toUpperCase();
    await createPayment(dataConnect, {
      invoiceId,
      providerOrderId: orderId,
      providerCaptureId: captureRecord.id,
      status: "COMPLETED",
      amount: invoice.totalAmount,
      currency,
      payerId: capture.payer?.payer_id,
    });
    await updateInvoice(dataConnect, {
      id: invoiceId,
      status: "PAID",
      paidAt: new Date().toISOString(),
    });
    return {status: "PAID", captureId: captureRecord.id};
  }
);

export const paypalWebhook = onRequest(
  {
    cors: false,
    secrets: ["PAYPAL_CLIENT_ID", "PAYPAL_CLIENT_SECRET", "PAYPAL_WEBHOOK_ID"],
  },
  async (request, response) => {
    const webhookId = process.env.PAYPAL_WEBHOOK_ID;
    if (!webhookId) {
      response.status(500).json({error: "Webhook ID is not configured."});
      return;
    }
    const token = await paypalToken();
    const verification = await fetch(
      `${paypalBaseUrl()}/v1/notifications/verify-webhook-signature`,
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          transmission_id: request.header("paypal-transmission-id"),
          transmission_time: request.header("paypal-transmission-time"),
          cert_url: request.header("paypal-cert-url"),
          auth_algo: request.header("paypal-auth-algo"),
          transmission_sig: request.header("paypal-transmission-sig"),
          webhook_id: webhookId,
          webhook_event: request.body,
        }),
      }
    );
    if (!verification.ok) {
      response.status(400).json({error: "Webhook verification request failed."});
      return;
    }
    const verificationResult = await verification.json() as
      {verification_status?: string};
    if (verificationResult.verification_status !== "SUCCESS") {
      response.status(400).json({error: "Webhook signature is invalid."});
      return;
    }
    response.status(200).json({received: true});
  }
);
