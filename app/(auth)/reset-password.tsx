import { ScrollView, Image, View } from "react-native";
import { TextInput, Button, Snackbar } from "react-native-paper";
import { StyleSheet, withUnistyles } from 'react-native-unistyles'
import { Typography } from '~/components/Typography'
import { useState } from "react";
import { useRouter, Link } from "expo-router";
//import { useAuth } from '~/contexts/AuthContext'
import Icon from "~/assets/icon.png";

const StyledScrollView = withUnistyles(ScrollView)

export default function ResetPasswordScreen() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [isEmailSent, setIsEmailSent] = useState(false);
  const [snackbar, setSnackbar] = useState({ message: "", visible: false });
  //const { resetPassword } = useAuth();
  const router = useRouter();

  /**
   * Handles the user reset password process.
   *
   * @async
   * @function handleResetPassword
   * @returns {Promise<void>} A promise that resolves when the reset password process is complete.
   */
  const handleResetPassword = async (): Promise<void> => {
    if (emailHasErrors()) {
      onToggleSnackBar("Email format is incorrect");
      return;
    }

    //setLoading(true);

    //const { error } = await resetPassword(email);

    //setLoading(false);

    //error ? onToggleSnackBar(error.message || "Failed to send password reset email. Please try again.") : setIsEmailSent(true);
  };

  /**
   * Checks if the email has errors.
   *
   * This function returns true if the email does not include the '@' symbol, indicating an error.
   *
   * @function emailHasErrors
   * @returns {boolean} True if the email has errors, false otherwise.
   */
  const emailHasErrors = (): boolean => {
    return !email.includes("@");
  };

  /**
   * Toggles the visibility of the snack bar and displays a message.
   *
   * This function updates the state of the snack bar to its opposite value, effectively toggling its visibility.
   * It also sets the message to be displayed in the snack bar.
   *
   * @function onToggleSnackBar
   * @param {string} message - The message to be displayed in the snack bar.
   * @returns {void}
   */
  const onToggleSnackBar = (message: string): void =>
    setSnackbar({ message: message, visible: !snackbar.visible });

  /**
   * Dismisses the snack bar.
   *
   * This function updates the state of the snack bar to hide it and clears the displayed message.
   *
   * @function onDismissSnackBar
   * @returns {void}
   */
  const onDismissSnackBar = (): void =>
    setSnackbar({ message: "", visible: false });

  if (isEmailSent) {
    return (
      <StyledScrollView style={styles.scrollView}>
        <View style={styles.successContainer}>
          <Typography size={"title"} lineHeight={"taller"} isBold style={styles.successTitle}>
            Check Your Email
          </Typography>
          <Typography lineHeight={"short"} color={"tint"} style={styles.successText}>
            We&#39;ve sent a password reset link to {email}. Please check your
            email and follow the instructions.
          </Typography>
          <Button
            mode="contained"
            onPress={() => router.replace("/sign-in")}
            style={styles.button}
          >
            Back to Sign In
          </Button>
        </View>
      </StyledScrollView>
    );
  }

  return (
    <StyledScrollView contentContainerStyle={[styles.safeAreaView, styles.scrollView]} style={[styles.content, styles.keyboardAvoidingView]}>
      <Image
        source={Icon}
        style={{
          width: "100%",
          height: "33%",
          resizeMode: "contain",
          marginBottom: 20,
        }}
      />

      <View style={styles.title}>
        <Typography size={"title"} lineHeight={"taller"} isBold>Reset Your Password</Typography>
      </View>
      <View style={styles.title}>
        <Typography>
          Enter your email address and we&#39;ll send you a link to reset your
          password.
        </Typography>
      </View>

      <View>
        <TextInput
          label="Email"
          value={email}
          onChangeText={setEmail}
          mode="outlined"
          autoCapitalize="none"
          keyboardType="email-address"
          style={styles.input}
          disabled={loading}
          onSubmitEditing={handleResetPassword}
          left={<TextInput.Icon icon="email" />}
          placeholder="Enter your email address"
        />
      </View>

      <View>
        <Button
          mode="contained"
          onPress={handleResetPassword}
          loading={loading}
          labelStyle={styles.buttonLabelStyle}
          style={styles.button}
          contentStyle={styles.buttonContent}
        >
          Send Reset Link
        </Button>
      </View>

      <View style={styles.footer}>
        <Typography spacing={"horizontal"}>Remember your password?</Typography>
        <Link href="/sign-in">
          <Typography isBold>Sign in</Typography>
        </Link>
      </View>
      <Snackbar
        visible={snackbar.visible}
        onDismiss={onDismissSnackBar}
        duration={3000}
        elevation={3}
      >
        {snackbar.message}
      </Snackbar>
    </StyledScrollView>
  );
}

const styles = StyleSheet.create((theme, rt)=>({
  keyboardAvoidingView: {
    transform: [
      {
        translateY: rt.insets.ime * -1
      }
    ]
  },
  safeAreaView: {
    paddingTop: Math.max(rt.insets.top, theme.gap(2)),
    paddingHorizontal: Math.max(rt.insets.left, rt.insets.right, theme.gap(2))
  },
  scrollView: {
    flex: 1,
    justifyContent: "center",
    gap: theme.gap(2),
    backgroundColor: theme.colors.background,
  },
  content: {
    maxWidth: 500,
    width: "100%",
    alignSelf: "center",
  },
  title: {
    alignItems: "center",
    marginBottom: theme.gap(1),
  },
  subtitle: {
    alignItems: "center",
    marginBottom: theme.gap(4),
  },
  input: {
    marginBottom: theme.gap(2),
  },
  button: {
    marginTop: theme.gap(1),
    paddingVertical: theme.gap(1),
    backgroundColor: theme.colors.primary,
  },
  buttonContent: {
    height: theme.gap(6),
  },
  buttonLabelStyle: {
    color: theme.colors.background
  },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: theme.gap(3),
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: theme.colors.primary,
  },
  signUpContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingBottom: theme.gap(2),
  },
  successTitle: {
    textAlign: "center",
    marginBottom: theme.gap(2),
  },
  successContainer: {
    flex: 1,
    justifyContent: "center",
    padding: theme.gap(2),
    alignItems: "center",
  },
  successText: {
    textAlign: "center",
    marginBottom: theme.gap(4),
  },
  footer: {
    marginTop: theme.gap(3),
    alignItems: "center",
  },
}));
