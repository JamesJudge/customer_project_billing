import {initializeApp} from "firebase-admin/app";
import {getAuth} from "firebase-admin/auth";
import {CallableRequest, HttpsError, onCall} from "firebase-functions/v2/https";
import {getDataConnect} from "firebase-admin/data-connect";
import {
  connectorConfig,
  customerDeleteEligibility,
  deleteCustomer,
  getCustomerByAuthId,
  updateCustomer,
} from "@dataconnect/admin-generated";

initializeApp();

const dataConnect = getDataConnect(connectorConfig);

function requireStaff(request: CallableRequest): void {
  if (!request.auth || request.auth.token.staff !== true) {
    throw new HttpsError("permission-denied", "Staff access required.");
  }
}

export const linkCustomerAccount = onCall(async (request) => {
  requireStaff(request);
  const customerId = request.data?.customerId;
  const uid = request.data?.uid;
  if (typeof customerId !== "string" || !customerId ||
      typeof uid !== "string" || !uid) {
    throw new HttpsError(
      "invalid-argument",
      "customerId and uid are required."
    );
  }

  const existing = await getCustomerByAuthId(dataConnect, {authId: uid});
  if (existing.data.customers.length > 0 &&
      existing.data.customers[0].id !== customerId) {
    throw new HttpsError(
      "already-exists",
      "This Firebase account is already linked to another customer."
    );
  }

  await updateCustomer(dataConnect, {id: customerId, authId: uid});
  return {linked: true};
});

export const setStaffClaim = onCall(async (request) => {
  requireStaff(request);
  const uid = request.data?.uid;
  const staff = request.data?.staff;
  if (typeof uid !== "string" || !uid || typeof staff !== "boolean") {
    throw new HttpsError(
      "invalid-argument",
      "uid and staff are required."
    );
  }
  await getAuth().setCustomUserClaims(uid, {staff});
  return {uid, staff};
});

export const deleteCustomerIfUnreferenced = onCall(async (request) => {
  requireStaff(request);
  const customerId = request.data?.customerId;
  if (typeof customerId !== "string" || !customerId) {
    throw new HttpsError("invalid-argument", "customerId is required.");
  }
  const eligibility = await customerDeleteEligibility(dataConnect, {id: customerId});
  if (eligibility.data.projects.length > 0 ||
      eligibility.data.invoices.length > 0) {
    throw new HttpsError(
      "failed-precondition",
      "Customer cannot be deleted because projects or invoices are associated."
    );
  }
  await deleteCustomer(dataConnect, {id: customerId});
  return {deleted: true};
});
