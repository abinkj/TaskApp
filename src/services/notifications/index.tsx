import PushNotification from "react-native-push-notification";

export const initNotification = () => {
  PushNotification.configure({
    onNotification: function (notification) {
      console.log("NOTIFICATION:", notification);
    },
    requestPermissions: true,
  });

  PushNotification.createChannel(
    {
      channelId: "task-reminders",
      channelName: "Task Reminders",
    },
    () => {}
  );
};

export const scheduleNotification = (message: string, date: Date) => {
  PushNotification.localNotificationSchedule({
    channelId: "task-reminders",
    message,
    date,
    allowWhileIdle: true,
  });
};
