import { useEffect } from 'react';
import { StatusBar, StyleSheet, Text, useColorScheme, View, PermissionsAndroid, Alert, Button, TouchableOpacity } from 'react-native';
import messaging from '@react-native-firebase/messaging';
import notifee, { AndroidBadgeIconType, AndroidImportance, AndroidStyle } from '@notifee/react-native';


function Notification({ navigation, props }: any) {
  
  const isDarkMode = useColorScheme() === 'dark';

  useEffect(() => {
    requestPermissionAndroid();
  }, [])

  const requestPermissionAndroid = async () => {
    const granted = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS);
    if (granted === PermissionsAndroid.RESULTS.GRANTED) {
      console.log('Notification permission granted');
      getToken();
    } else {
      console.log('Notification permission denied');
    }
  }

  useEffect(() => {
    // 🔴 Foreground Notification
    const unsubscribe = messaging().onMessage(async remoteMessage => {
      console.log('A new FCM message arrived!', JSON.stringify(remoteMessage));
      onDisplayNotification(remoteMessage);
    });

    // // 🔵 Background Notification Tap
    // messaging().onNotificationOpenedApp(remoteMessage => {
    //   console.log('🕒 Background tap notification:', remoteMessage);
    //   onDisplayNotification(remoteMessage);
    // });

    // // ⚫ Quit State Notification Tap
    // messaging()
    //   .getInitialNotification()
    //   .then(remoteMessage => {
    //     if (remoteMessage) {
    //       console.log('🚪 App opened from quit state via notification:', remoteMessage);
    //       onDisplayNotification(remoteMessage);
    //     }
    //   });

    return unsubscribe;
  }, []);

  const getToken = async () => {
    const fcmToken = await messaging().getToken();
    console.log('getToken', fcmToken);
  }

  async function onDisplayNotification(notificationData: any) {

    // Create a channel (required for Android)
    const channelId = await notifee.createChannel({
      id: 'default',
      name: 'Default Channel',
      badge: true,
      importance: AndroidImportance.HIGH,
    });

    const notificationId = 'my-custom-id';

    await notifee.displayNotification({
      id: notificationId,
      title: `🟢 ${notificationData?.notification?.title || 'No Title'}`,
      body: `${notificationData?.notification?.body || 'No Body'} 🎉`,
      android: {
        channelId,
        badgeIconType: AndroidBadgeIconType.SMALL,
        pressAction: {
          id: 'default',
        },
        // color: AndroidColor.RED,

        color: '#E8210C', // red
        importance: AndroidImportance.HIGH,
        actions: [
          {
            title: '✅ Done',
            pressAction: { id: 'done' },
          },
          {
            title: '❌ Ignore',
            pressAction: { id: 'ignore' },
          },
        ],
        // Material green
        smallIcon: 'ic_launcher',
        largeIcon: 'https://static.vecteezy.com/system/resources/previews/046/966/936/non_2x/majestic-mountain-landscape-with-morning-mist-ideal-for-nature-and-travel-print-designs-photo.jpg',
        style: { type: AndroidStyle.BIGPICTURE, picture: notificationData?.notification?.android?.imageUrl },
      },
    })
    // await notifee.displayNotification({
    //   id: notificationId,
    //   title: 'Updated Notification Title',
    //   body: 'Updated main body content of the notification',
    //   android: {
    //     channelId,
    //   },
    // });
  }

  async function cancelNotification() {
    await notifee.cancelNotification('my-custom-id');
    // Alert.alert('Notification cancelled');
  }
  return (
    <View style={styles.container}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      {/* <TouchableOpacity style={{ backgroundColor: 'blue', padding: 10, borderRadius: 10 }} onPress={() => onDisplayNotification()}>
        <Text style={{ color: 'white' }}>Display Notification</Text>
      </TouchableOpacity> */}

      <Text>Notification App</Text>

      <TouchableOpacity style={{ backgroundColor: 'red', padding: 10, marginTop: 10, borderRadius: 10 }} onPress={cancelNotification}>
        <Text style={{ color: 'white' }}>Cancel Notification</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default Notification;
