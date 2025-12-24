import React from "react";
import { usePushNotifications } from "../hooks/usePushNotifications";

const NotificationPermission = () => {
  const { token } = usePushNotifications();

  return (
    <div>
      <h3>Web Push Notification</h3>
      {token ? <p>Enabled</p> : <p>Not Enabled</p>}
    </div>
  );
};

export default NotificationPermission;
