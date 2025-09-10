import React from 'react'
import { Text, TextProps } from 'react-native'
import { StyleSheet, UnistylesVariants } from 'react-native-unistyles'

interface TypographyProps extends React.PropsWithChildren, TextProps, UnistylesVariants<typeof styles> {}

export const Typography: React.FunctionComponent<TypographyProps> = ({children, isBold, color, size, lineHeight, spacing}) => {
  styles.useVariants({
    isBold,
    color,
    size,
    lineHeight,
    spacing
  })

  return (
    <Text style={styles.text}>
      {children}
    </Text>
  )
}

const styles = StyleSheet.create(theme => ({
  text: {
    variants: {
      size: {
        title: {
          fontSize: 32
        },
        subtitle: {
          fontSize: 20
        },
        default: {
          fontSize: 16,
        }
      },
      isBold: {
        true: {
          fontWeight: 'bold'
        }
      },
      color: {
        tertiary: {
          color: theme.colors.onTertiary
        },
        link: {
          color: theme.colors.astral
        },
        tint: {
          color: theme.colors.surfaceTint
        },
        default: {
          color: theme.colors.primary
        },
      },
      lineHeight: {
        tallest: {
          lineHeight: 36
        },
        taller: {
          lineHeight: 32
        },
        tall: {
          lineHeight: 30
        },
        medium: {
          lineHeight: 28
        },
        short: {
          lineHeight: 20
        },
        shorter: {
          lineHeight: 18
        },
        shortest: {
          lineHeight: 16
        },
        default: {
          lineHeight: 24
        }
      },
      spacing: {
        vertical: {
          paddingVertical: theme.gap(2)
        },
        horizontal: {
          paddingHorizontal: theme.gap(2)
        }
      }
    },
    compoundVariants: [
      {
        isBold: true,
        color: 'tertiary',
        styles: {
          borderBottomWidth: 1,
          borderBottomColor: theme.colors.surfaceDim
        }
      }
    ]
  },
}))