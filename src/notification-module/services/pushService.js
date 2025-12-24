import { getToken, onMessage } from "firebase/messaging";
import { messaging } from "../firebase/firebaseConfig";

export const requestPermissionAndToken = async () => {
  const permission = await Notification.requestPermission();

  if (permission === "granted") {
    const token = await getToken(messaging, {
      vapidKey: "REPLACE WITH UR VAPID KEY",
    });
    console.log("TOKEN:", token);
    return token;
  }
  return null;
};

export const onForegroundMessage = (callback) => {
  onMessage(messaging, callback);
};
