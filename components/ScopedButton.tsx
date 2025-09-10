import React from 'react'
import { Pressable } from 'react-native'
import { ScopedTheme, StyleSheet, UnistylesThemes } from 'react-native-unistyles'
import { Typography } from '~/components/Typography'

type ScopeThemeProps = {
  label: keyof UnistylesThemes,
  onPress: VoidFunction
}

export const ScopedButton: React.FunctionComponent<ScopeThemeProps> = ({ label, onPress }) => {
  return (
    <ScopedTheme name={label}>
      <Pressable
        style={styles.container}
        onPress={onPress}
      >
        <Typography>
          {label}
        </Typography>
      </Pressable>
    </ScopedTheme>
  )
}

const styles = StyleSheet.create(theme => ({
  container: {
    flex: 1,
    height: 40,
    borderRadius: theme.gap(2),
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    color: theme.colors.primary,
    borderColor: theme.colors.surfaceTint,
    backgroundColor: theme.colors.background
  }
}))