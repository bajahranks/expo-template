import { Typography } from '~/components/Typography';
import { ScrollView, View } from 'react-native';
import { StyleSheet, UnistylesRuntime, withUnistyles } from 'react-native-unistyles';
import { ScopedButton } from '~/components/ScopedButton';

const StyledScrollView = withUnistyles(ScrollView)
export default function SettingsScreen() {
  return (
    <StyledScrollView contentContainerStyle={styles.scrollView}>
      <Typography isBold>
        Select Mode
      </Typography>
      <View style={styles.row}>
        <ScopedButton
          label="light"
          onPress={() => UnistylesRuntime.setTheme('light')}
        />
        <ScopedButton
          label="dark"
          onPress={() => UnistylesRuntime.setTheme('dark')}
        />
      </View>
    </StyledScrollView>
  );
}

const styles = StyleSheet.create((theme, rt) => ({
  scrollView: {
    flex: 1,
    gap: theme.gap(2),
    paddingTop: theme.gap(2),
    backgroundColor: theme.colors.background,
    paddingHorizontal: theme.gap(2)
  },
  row: {
    justifyContent: 'center',
    flexDirection: 'row',
    gap: theme.gap(2)
  }
}));