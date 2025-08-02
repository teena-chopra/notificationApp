import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StyleSheet} from 'react-native';
import Home from './screens/home';
import Notification from './screens/notification';
import Crashlytics from './screens/crashlyitcs';

const config = {
  screens: {
    home: 'homescreen/:sort',
    notification: 'notificationscreen',
  },
};

const linking = {
  prefixes: ['deeplink://'],
  config,
};

function App() {
  const Stack = createStackNavigator();

  return (
    <NavigationContainer linking={linking}>
      <Stack.Navigator>
         <Stack.Screen name="crashlytics" component={Crashlytics} />
        <Stack.Screen name="notification" component={Notification} />
        <Stack.Screen name="home" component={Home} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
