import { useEffect, useRef } from 'react';
import { BackHandler, Linking, Platform, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const BG = '#140306';

// Web: the game files are served from public/www by Expo's web server.
function WebGame() {
  return (
    <iframe
      title="RED"
      src="/www/index.html"
      style={{ border: 0, width: '100%', height: '100%', display: 'block', background: BG }}
      allow="autoplay; fullscreen"
    />
  );
}

// Android: the game files are packed inside the APK (android_asset/www), so it runs offline.
function NativeGame() {
  const { WebView } = require('react-native-webview');
  const ref = useRef(null);
  const canGoBack = useRef(false);

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (canGoBack.current && ref.current) {
        ref.current.goBack();
        return true;
      }
      return false;
    });
    return () => sub.remove();
  }, []);

  return (
    <WebView
      ref={ref}
      source={{ uri: 'file:///android_asset/www/index.html' }}
      originWhitelist={['*']}
      javaScriptEnabled
      domStorageEnabled
      allowFileAccess
      allowFileAccessFromFileURLs
      allowUniversalAccessFromFileURLs
      mediaPlaybackRequiresUserAction={false}
      setSupportMultipleWindows={false}
      overScrollMode="never"
      style={styles.fill}
      onNavigationStateChange={(nav) => { canGoBack.current = nav.canGoBack; }}
      // News and help links (https://...) open in the phone's browser, so the game stays where you left it
      onShouldStartLoadWithRequest={(req) => {
        if (/^https?:\/\//.test(req.url)) {
          Linking.openURL(req.url);
          return false;
        }
        return true;
      }}
      onOpenWindow={(e) => { if (/^https?:\/\//.test(e.nativeEvent.targetUrl)) Linking.openURL(e.nativeEvent.targetUrl); }}
    />
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.fill} edges={['top', 'bottom', 'left', 'right']}>
        <StatusBar style="light" backgroundColor={BG} />
        <View style={styles.fill}>{Platform.OS === 'web' ? <WebGame /> : <NativeGame />}</View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, backgroundColor: BG },
});
