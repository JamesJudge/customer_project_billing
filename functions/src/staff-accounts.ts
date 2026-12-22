import {getAuth} from "firebase-admin/auth";
import {CallableRequest, HttpsError, onCall} from "firebase-functions/v2/https";
import {webcrypto} from "node:crypto";

function requireStaff(request: CallableRequest): void {
  if (!request.auth || request.auth.token.staff !== true) {
    throw new HttpsError("permission-denied", "Staff access required.");
  }
}

function temporaryPassword(): string {
  const chars =
    "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%";
  const random = new Uint32Array(20);
  webcrypto.getRandomValues(random);
  return Array.from(random, (value) => chars[value % chars.length]).join("");
}

async function sendEmail(
  email: string,
  subject: string,
  text: string
): Promise<void> {
  const apiKey = process.env.SENDGRID_API_KEY;
  const from = process.env.MAIL_FROM;
  if (!apiKey || !from) {
    throw new HttpsError(
      "failed-precondition",
      "Email delivery is not configured."
    );
  }
  const response = await fetch("https://api.sendgrid.com/v3/mail/send", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      personalizations: [{to: [{email}]}],
      from: {email: from},
      subject,
      content: [{type: "text/plain", value: text}],
    }),
  });
  if (!response.ok) {
    throw new HttpsError("internal", "Staff account email could not be sent.");
  }
}

export const listStaffAccounts = onCall(async (request) => {
  requireStaff(request);
  const users = await getAuth().listUsers(1000);
  return {
    users: users.users
      .filter((user) => user.customClaims?.staff === true)
      .map((user) => ({
        uid: user.uid,
        email: user.email || "",
        displayName: user.displayName || "",
        disabled: user.disabled,
        createdAt: user.metadata.creationTime,
      })),
  };
});

export const provisionStaffAccount = onCall(
  {secrets: ["SENDGRID_API_KEY", "MAIL_FROM"]},
  async (request) => {
    requireStaff(request);
    const {email, displayName} = request.data || {};
    if (typeof email !== "string" || !email ||
        typeof displayName !== "string" || !displayName) {
      throw new HttpsError(
        "invalid-argument",
        "Email and name are required."
      );
    }
    const password = temporaryPassword();
    const user = await getAuth().createUser({
      email,
      displayName,
      password,
      emailVerified: false,
    });
    await getAuth().setCustomUserClaims(user.uid, {
      staff: true,
      forcePasswordChange: true,
    });
    await sendEmail(
      email,
      "Your staff account",
      `Hello ${displayName},\n\n` +
      "A staff account has been created for you.\n" +
      `Temporary password: ${password}\n\n` +
      "Sign in and set a new password."
    );
    return {uid: user.uid};
  }
);

export const updateStaffAccount = onCall(async (request) => {
  requireStaff(request);
  const {uid, email, displayName, disabled} = request.data || {};
  if (typeof uid !== "string" || !uid) {
    throw new HttpsError("invalid-argument", "uid is required.");
  }
  const updates: {email?: string; displayName?: string; disabled?: boolean} = {};
  if (typeof email === "string") updates.email = email;
  if (typeof displayName === "string") updates.displayName = displayName;
  if (typeof disabled === "boolean") updates.disabled = disabled;
  await getAuth().updateUser(uid, updates);
  return {uid};
});

export const sendStaffPasswordReset = onCall(
  {secrets: ["SENDGRID_API_KEY", "MAIL_FROM"]},
  async (request) => {
    requireStaff(request);
    const uid = request.data?.uid;
    if (typeof uid !== "string" || !uid) {
      throw new HttpsError("invalid-argument", "uid is required.");
    }
    const user = await getAuth().getUser(uid);
    if (!user.email) {
      throw new HttpsError("failed-precondition", "Staff account has no email.");
    }
    const link = await getAuth().generatePasswordResetLink(user.email);
    await sendEmail(
      user.email,
      "Reset your staff password",
      "Use this link to reset your staff password:\n\n" + link
    );
    return {sent: true};
  }
);

export const deleteStaffAccount = onCall(async (request) => {
  requireStaff(request);
  const uid = request.data?.uid;
  if (typeof uid !== "string" || !uid) {
    throw new HttpsError("invalid-argument", "uid is required.");
  }
  if (uid === request.auth?.uid) {
    throw new HttpsError(
      "failed-precondition",
      "You cannot remove your own staff account."
    );
  }
  await getAuth().deleteUser(uid);
  return {deleted: true};
});
