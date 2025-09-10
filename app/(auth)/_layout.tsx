import { Stack } from 'expo-router'
import { useUnistyles } from 'react-native-unistyles'
import {StatusBar} from "expo-status-bar";

export default function Layout() {
  const { theme, rt } = useUnistyles()

  return (
    <>
      <Stack
        screenOptions={{
          headerShown: false,
          headerStyle: {backgroundColor: theme.colors.background},
          headerTintColor: theme.colors.primary,
        }}
        initialRouteName="sign-in"
      >
        <Stack.Screen name="sign-in"/>
        <Stack.Screen name="sign-up"/>
        <Stack.Screen name="reset-password"/>
      </Stack>
      <StatusBar style={rt.themeName === 'dark' ? 'light' : 'dark'} translucent={true}/>
    </>
  )
}
