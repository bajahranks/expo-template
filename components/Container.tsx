import React from 'react';
import {StyleProp, View, ViewStyle} from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

export const Container = ({ children, style }: { children: React.ReactNode, style?: StyleProp<ViewStyle> }) => {
  return <View style={[style, styles.container]}>{children}</View>;
};

const styles = StyleSheet.create((theme, rt) => ({
  container: {
    flex: 1,
    paddingBottom: rt.insets.bottom,
    backgroundColor: theme.colors.background,
  },
}));
