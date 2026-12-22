import {initializeApp} from "firebase-admin/app";
import {getAuth} from "firebase-admin/auth";
import {getDataConnect} from "firebase-admin/data-connect";
import {webcrypto} from "node:crypto";
import {CallableRequest, HttpsError, onCall} from "firebase-functions/v2/https";
import {error as logError} from "firebase-functions/logger";
import {
  connectorConfig,
  createCustomer,
} from "@dataconnect/admin-generated";

initializeApp();

const dataConnect = getDataConnect(connectorConfig);

function requireStaff(request: CallableRequest): void {
  if (!request.auth || request.auth.token.staff !== true) {
    throw new HttpsError("permission-denied", "Staff access required.");
  }
}

function temporaryPassword(): string {
  const chars =
    "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%";
  const random = new Uint32Array(16);
  webcrypto.getRandomValues(random);
  return Array.from(random, (value) => chars[value % chars.length]).join("");
}

async function sendTemporaryPassword(
  email: string,
  name: string,
  password: string
): Promise<void> {
  const apiKey = process.env.SENDGRID_API_KEY;
  const from = process.env.MAIL_FROM;
  if (!apiKey || !from) {
    throw new HttpsError(
      "failed-precondition",
      "Email delivery is not configured. Set SENDGRID_API_KEY and MAIL_FROM."
    );
  }
  const response = await fetch("https://api.sendgrid.com/v3/mail/send", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      personalizations: [{to: [{email}]}],
      from: {email: from},
      subject: "Your Client Project Billing account",
      content: [{
        type: "text/plain",
        value:
          `Hello ${name},\n\n` +
          `A Client Project Billing account has been created for you.\n` +
          `Temporary password: ${password}\n\n` +
          "Sign in and set a new password when prompted.",
      }],
    }),
  });
  if (!response.ok) {
    const responseBody = await response.text();
    logError("SendGrid temporary-password email failed", {
      status: response.status,
      body: responseBody,
      recipientDomain: email.split("@")[1] || "",
    });
    throw new HttpsError(
      "internal",
      `Temporary password email could not be sent (SendGrid ${response.status}).`
    );
  }
}

export const provisionCustomerAccount = onCall(
  {secrets: ["SENDGRID_API_KEY", "MAIL_FROM"]},
  async (request) => {
    requireStaff(request);
    const {name, email, phoneNumber, companyName} = request.data || {};
    if (typeof name !== "string" || !name ||
        typeof email !== "string" || !email) {
      throw new HttpsError(
        "invalid-argument",
        "name and email are required."
      );
    }

    const password = temporaryPassword();
    let uid: string;
    try {
      const user = await getAuth().createUser({
        email,
        password,
        displayName: name,
        emailVerified: false,
      });
      uid = user.uid;
      await getAuth().setCustomUserClaims(uid, {forcePasswordChange: true});
    } catch (error) {
      throw new HttpsError(
        "already-exists",
        error instanceof Error ? error.message : "Auth account could not be created."
      );
    }

    try {
      const createdCustomer = await createCustomer(dataConnect, {
        name,
        email,
        authId: uid,
        phoneNumber: typeof phoneNumber === "string" ? phoneNumber : null,
        companyName: typeof companyName === "string" ? companyName : null,
      });
      await sendTemporaryPassword(email, name, password);
      const customerId =
        createdCustomer.data.customer_insert?.id;
      return {uid, customerId};
    } catch (error) {
      await getAuth().deleteUser(uid).catch(() => undefined);
      throw error;
    }
  }
);

export const clearForcePasswordChange = onCall(async (request) => {
  if (!request.auth) {
    throw new HttpsError("unauthenticated", "Sign in required.");
  }
  const user = await getAuth().getUser(request.auth.uid);
  await getAuth().setCustomUserClaims(request.auth.uid, {
    ...(user.customClaims || {}),
    forcePasswordChange: false,
  });
  return {changed: true};
});
