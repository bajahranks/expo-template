import { ScrollView, Image, View } from "react-native";
import { TextInput, Button, Snackbar } from "react-native-paper";
import { StyleSheet, withUnistyles } from 'react-native-unistyles'
import { Typography } from '~/components/Typography'
import { useState } from "react";
import { useRouter, Link } from "expo-router";
//import { useAuth } from '~/contexts/AuthContext'
import Icon from "~/assets/icon.png";

const StyledScrollView = withUnistyles(ScrollView)

export default function SignUpScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [isSignUpSuccess, setIsSignUpSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [snackbar, setSnackbar] = useState({ message: "", visible: false });
  //const { signUp } = useAuth();
  const router = useRouter();

  /**
   * Handles the user sign-up process.
   *
   * @async
   * @function handleSignUp
   * @returns {Promise<void>} A promise that resolves when the sign-up process is complete.
   */
  const handleSignUp = async (): Promise<void> => {
    if (emailHasErrors()) {
      onToggleSnackBar("Email format is incorrect");
      return;
    }

    if (passwordHasErrors()) {
      onToggleSnackBar("Password must be at least 6 characters");
      return;
    }

    //setLoading(true);

    //const { error } = await signUp(email, password);

    //setLoading(false);

    //error ? onToggleSnackBar(error.message) : setIsSignUpSuccess(true);
  };

  /**
   * Checks if the password has errors.
   *
   * This function returns true if the password length is less than 6 characters, indicating an error.
   *
   * @function passwordHasErrors
   * @returns {boolean} True if the password has errors, false otherwise.
   */
  const passwordHasErrors = (): boolean => {
    return password.length < 6;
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

  /*const handleSocialSignUp = async (provider: "google" | "apple") => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: `${process.env.EXPO_PUBLIC_APP_URL}/(auth)/callback`,
        },
      });
      if (error) throw error;
    } catch (error: any) {
      Alert.alert(
        "Error",
        error.message || "Failed to sign up with social provider",
      );
    }
  };*/

  if (isSignUpSuccess) {
    return (
      <StyledScrollView style={styles.scrollView}>
        <View style={styles.successContainer}>
          <Typography size={"title"} lineHeight={"taller"} isBold style={styles.successTitle}>
            Check Your Email
          </Typography>
          <Typography lineHeight={"short"} color={"tint"} style={styles.successText}>
            We&#39;ve sent a confirmation link to {email}. Please check your
            email and confirm your account.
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
        <Typography size={"title"} lineHeight={"taller"} isBold>Get Started</Typography>
      </View>
      <View style={styles.title}>
        <Typography size={"subtitle"} lineHeight={"medium"}>Create a new account</Typography>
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
          left={<TextInput.Icon icon="email" />}
          placeholder="Enter your email address"
        />

        <TextInput
          label="Password"
          value={password}
          onChangeText={setPassword}
          mode="outlined"
          autoCapitalize="none"
          secureTextEntry={!showPassword}
          style={styles.input}
          disabled={loading}
          left={<TextInput.Icon icon="lock" />}
          placeholder="Enter your password"
          right={
            <TextInput.Icon
              icon={!showPassword ? "eye" : "eye-off"}
              onPress={() => setShowPassword(!showPassword)}
            />
          }
        />
      </View>

      <View>
        <Button
          mode="contained"
          onPress={handleSignUp}
          loading={loading}
          labelStyle={styles.buttonLabelStyle}
          style={styles.button}
          contentStyle={styles.buttonContent}
        >
          {loading ? "Creating Account..." : "Sign Up"}
        </Button>
      </View>

      <View style={styles.divider}>
        <View style={styles.dividerLine} />
        <Typography spacing={"horizontal"}>OR</Typography>
        <View style={styles.dividerLine} />
      </View>

      {/*<View style={styles.socialButtons}>
          <Button
            mode="outlined"
            icon="google"
            onPress={() => handleSocialSignUp('google')}
            style={styles.socialButton}
            contentStyle={styles.socialButtonContent}
            disabled={isLoadingSession}
          >
            Continue with Google
          </Button>
          {Platform.OS === 'ios' && (
            <Button
              mode="outlined"
              icon="apple"
              onPress={() => handleSocialSignUp('apple')}
              style={styles.socialButton}
              contentStyle={styles.socialButtonContent}
              disabled={isLoadingSession}
            >
              Continue with Apple
            </Button>
          )}
        </View>*/}

      <View style={styles.signUpContainer}>
        <Typography spacing={"horizontal"}>Already have an account?</Typography>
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
}));
