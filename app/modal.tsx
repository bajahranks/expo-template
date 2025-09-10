import { StatusBar } from 'expo-status-bar';
import { Stack } from 'expo-router';
import { useUnistyles } from 'react-native-unistyles';
import { ScreenContent } from '~/components/ScreenContent';

export default function Modal() {
  const { theme, rt } = useUnistyles();

  return (
    <>
      <Stack.Screen options={{
        headerShown: true,
        headerStyle: {backgroundColor: theme.colors.background},
        headerTintColor: theme.colors.primary
      }}/>
      <ScreenContent path="app/modal.tsx" title="Modal"></ScreenContent>
      <StatusBar style={rt.themeName === 'dark' ? 'light' : 'dark'} />
    </>
  );
}
