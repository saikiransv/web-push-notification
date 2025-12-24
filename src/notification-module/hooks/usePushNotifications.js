import { useEffect, useState } from "react";
import {
  requestPermissionAndToken,
  onForegroundMessage,
} from "../services/pushService";

export const usePushNotifications = () => {
  const [token, setToken] = useState(null);

  useEffect(() => {
    requestPermissionAndToken().then(setToken);

    onForegroundMessage((payload) => {
      alert(payload.notification.title);
    });
  }, []);

  return { token };
};
