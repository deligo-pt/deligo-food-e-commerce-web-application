import { getFirebaseInstallationId, getFirebaseMessaging } from "./firebase";
import { apiClient } from "./apiClient";

const VAPID_KEY = process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY;
// Last synced "fcmToken|fid". A new key (the old one held the token only), so browsers
// that synced before FID support send their FID once.
const FCM_TOKEN_STORAGE_KEY = "deligo-push-sync";
const LEGACY_FCM_TOKEN_STORAGE_KEY = "deligo-fcm-token";

export async function requestFCMToken(): Promise<string | null> {
  if (!VAPID_KEY || VAPID_KEY === "YOUR_VAPID_KEY_HERE") {
    return null;
  }

  if (!("serviceWorker" in navigator)) {
    return null;
  }

  try {
    const messaging = await getFirebaseMessaging();
    if (!messaging) {
      return null;
    }

    const permission = await Notification.requestPermission();
    if (permission !== "granted") {
      return null;
    }

    const serviceWorkerRegistration = await navigator.serviceWorker.register(
      "/firebase-messaging-sw.js",
      { scope: "/" },
    );
    await navigator.serviceWorker.ready;

    const { getToken } = await import("firebase/messaging");
    const token = await getToken(messaging, {
      vapidKey: VAPID_KEY,
      serviceWorkerRegistration,
    });

    return token || null;
  } catch (error) {
    const err = error as { name?: string; message?: string } | undefined;
    if (err?.name === "AbortError" || err?.message?.includes("push service error")) {
      console.warn(
        "[FCM] Push service registration failed. This is a common browser/network constraint " +
        "(e.g., Brave browser blocking 'Google services for push messaging', VPN/firewall blocking " +
        "FCM endpoints, or running in an Incognito window). Notifications will not be active."
      );
    } else {
      console.error("[FCM] Error requesting FCM token:", error);
    }
    return null;
  }
}

/**
 * The push fields for `deviceDetails` on sign-in: the legacy FCM token (still needed
 * to deliver web push) and the Firebase Installation ID, the backend's device id.
 */
export async function getPushDeviceFields(): Promise<{ fcmToken: string; fid?: string }> {
  const [fcmToken, fid] = await Promise.all([requestFCMToken(), getFirebaseInstallationId()]);
  return { fcmToken: fcmToken ?? "", ...(fid && { fid }) };
}

/**
 * Registers this browser for push: `POST /auth/update-fcm-token` with
 * `{ deviceId, fid, token }`. Skipped when the same token + FID were already sent
 * (the cache is cleared on logout), and remembered only once the backend has it.
 */
export async function syncFCMToken(fcmToken: string | null, fid: string | null): Promise<void> {
  if (!fcmToken && !fid) return;
  const current = `${fcmToken ?? ""}|${fid ?? ""}`;
  if (localStorage.getItem(FCM_TOKEN_STORAGE_KEY) === current) return;

  try {
    const deviceId = localStorage.getItem("deligo-device-id") || "unknown";

    await apiClient.post("/auth/update-fcm-token", {
      deviceId,
      ...(fid && { fid }),
      ...(fcmToken && { token: fcmToken }),
    });

    localStorage.setItem(FCM_TOKEN_STORAGE_KEY, current);
  } catch (error) {
    console.error(error);
  }
}

export function clearCachedFCMToken() {
  localStorage.removeItem(FCM_TOKEN_STORAGE_KEY);
  localStorage.removeItem(LEGACY_FCM_TOKEN_STORAGE_KEY);
}
