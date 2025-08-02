import React, { useState, useEffect } from 'react';
import { View, Button, Text } from 'react-native';
import {
  getCrashlytics,
  setCrashlyticsCollectionEnabled,
  crash,
} from '@react-native-firebase/crashlytics';

function CrashlyticsScreen() {
  const crashlytics = getCrashlytics();
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    // ✅ Use the property instead of deprecated function
    setEnabled(crashlytics.isCrashlyticsCollectionEnabled);
  }, []);

  const toggleCrashlytics = async () => {
    await setCrashlyticsCollectionEnabled(crashlytics, !enabled);
    setEnabled(crashlytics.isCrashlyticsCollectionEnabled);
  };

  return (
    <View>
      <Button title="Toggle Crashlytics" onPress={toggleCrashlytics} />
      <Button title="Crash App" onPress={() => crash(crashlytics)} />
      <Text>Crashlytics is currently {enabled ? 'enabled' : 'disabled'}</Text>
    </View>
  );
}

export default CrashlyticsScreen;
