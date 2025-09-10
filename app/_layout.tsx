import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import { Stack, useRouter, useSegments } from 'expo-router';
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
//import { useAuth, AuthProvider } from "~/contexts/AuthContext";
//import { useEffect } from "react";
import { StatusBar } from "expo-status-bar";
import { Provider as PaperProvider } from "react-native-paper";
import { useUnistyles } from "react-native-unistyles"

export {
  // Catch any errors thrown by the Layout component.
  ErrorBoundary,
} from "expo-router";

export const unstable_settings = {
  // Ensure that reloading on `/modal` keeps a back button present.
  initialRouteName: "(drawer)",
};

// Keep the splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync().catch();

// This component will protect the routes
function RootLayoutNav() {
  /*const { session, loading } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;

    const inAuthGroup = segments[0] === "(auth)";

    if (!session && !inAuthGroup) {
      // Redirect to the sign-in page if not authenticated
      router.replace("/(auth)/sign-in");
    } else if (session && inAuthGroup) {
      // Redirect to the home page if authenticated and trying to access auth pages
      router.replace("/(drawer)/(tabs)");
    }
  }, [session, segments, loading, router]);*/

  return (
    <Stack>
      {/*If the app does not need a drawer and isn't making use of GestureHandler then remove the GestureHandlerRootView
        and the drawer layout below, uncomment the tabs layout below */}
      {/*<Stack.Screen name="(tabs)" options={{ headerShown: false }} />*/}
      <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      <Stack.Screen name="(drawer)" options={{ headerShown: false }} />
      <Stack.Screen name="modal" options={{ title: 'Modal', presentation: 'card', headerShown: true }} />
      <Stack.Screen name="+not-found" />
    </Stack>
  );
}

export default function RootLayout() {
  const { theme } = useUnistyles()

  const [fontsLoaded] = useFonts({
    SpaceMono: require("~/assets/fonts/SpaceMono-Regular.ttf"),
  });

  if (fontsLoaded) {
    SplashScreen.hideAsync().catch();
  }

  if (!fontsLoaded) {
    // Async font loading only occurs in development.
    return null;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <PaperProvider theme={theme}>
      {/*<AuthProvider>*/}
        <QueryClientProvider client={new QueryClient}>
          <RootLayoutNav />
        </QueryClientProvider>
      {/*</AuthProvider>*/}
      </PaperProvider>
    </GestureHandlerRootView>
  );
}
