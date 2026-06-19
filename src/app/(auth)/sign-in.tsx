import useSocialAuth from "@/hooks/useSocialAuth";
import { FontAwesome } from "@expo/vector-icons";
import { Image } from "expo-image";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SignInScreen() {
  const { handleSocialAuth, loadingStrategy } = useSocialAuth();

  const isGoogleClicked = loadingStrategy === "oauth_google";
  const isAppleClicked = loadingStrategy === "oauth_apple";
  const isGithubClicked = loadingStrategy === "oauth_github";

  const isLoading = isGoogleClicked || isAppleClicked || isGithubClicked;

  return (
    <View className="flex-1 bg-primary overflow-hidden">
      {/* Decorative Balloons */}
      <View className="absolute -top-28 -left-20 w-72 h-72 rounded-full bg-white/10" />
      <View className="absolute -top-12 -right-16 w-56 h-56 rounded-full bg-white/15" />

      {/* Content Layer */}
      <SafeAreaView className="flex-1">
        {/* Top Header Section */}
        <View className="px-6 pt-8">
          <Text className="text-4xl font-extrabold text-white tracking-tight">
            Grocify
          </Text>
          <Text className="text-white/80 text-lg font-medium mt-1">
            Plan smarter
          </Text>

          {/* Illustration Container */}
          <View className="mt-6 rounded-[32px] border border-white/20 bg-white/10 p-3 backdrop-blur-md shadow-sm">
            <Image
              source={require("../../../assets/images/auth.png")}
              style={{ width: "100%", height: 260 }}
              contentFit="contain"
            />
          </View>
        </View>

        {/* Bottom Interactive Card */}
        <View className="mt-8 flex-1 rounded-t-[40px] bg-surface px-6 pt-8 shadow-xl">
          <View className="mb-2">
            <Text className="text-2xl font-bold text-text tracking-tight">
              Welcome back
            </Text>
          </View>

          <Text className="text-text-muted text-sm leading-5 mb-8">
            Choose a way to sign in using social media and jump right into your
            Grocify experience.
          </Text>

          {/* Authentication Buttons Container */}
          <View className="space-y-3">
            {/* Google Button */}
            <Pressable
              className={`h-14 flex-row items-center rounded-2xl border border-border bg-background px-4 shadow-sm active:opacity-80 ${
                isLoading ? "opacity-60" : ""
              }`}
              disabled={isLoading}
              onPress={() => handleSocialAuth("oauth_google")}
            >
              <View className="h-9 w-9 items-center justify-center rounded-xl bg-neutral-100 shadow-sm">
                <Image
                  source={require("../../../assets/images/google.png")}
                  style={{ width: 20, height: 20 }}
                />
              </View>
              <Text className="ml-4 text-base font-semibold text-text">
                {isGoogleClicked ? "Connecting..." : "Sign in with Google"}
              </Text>
              <FontAwesome
                name="angle-right"
                size={20}
                color="#a1a1aa" // Dynamic neutral look for both themes
                style={{ marginLeft: "auto" }}
              />
            </Pressable>

            {/* Apple Button */}
            <Pressable
              className={`h-14 flex-row items-center rounded-2xl border border-border bg-background px-4 shadow-sm active:opacity-80 ${
                isLoading ? "opacity-60" : ""
              }`}
              disabled={isLoading}
              onPress={() => handleSocialAuth("oauth_apple")}
            >
              <View className="h-9 w-9 items-center justify-center rounded-xl bg-neutral-100 shadow-sm">
                <FontAwesome name="apple" size={20} color="#000000" />
              </View>
              <Text className="ml-4 text-base font-semibold text-text">
                {isAppleClicked ? "Connecting..." : "Sign in with Apple"}
              </Text>
              <FontAwesome
                name="angle-right"
                size={20}
                color="#a1a1aa"
                style={{ marginLeft: "auto" }}
              />
            </Pressable>

            {/* GitHub Button */}
            <Pressable
              className={`h-14 flex-row items-center rounded-2xl border border-border bg-background px-4 shadow-sm active:opacity-80 ${
                isLoading ? "opacity-60" : ""
              }`}
              disabled={isLoading}
              onPress={() => handleSocialAuth("oauth_github")}
            >
              <View className="h-9 w-9 items-center justify-center rounded-xl bg-neutral-100 shadow-sm">
                <FontAwesome name="github" size={20} color="#000000" />
              </View>
              <Text className="ml-4 text-base font-semibold text-text">
                {isGithubClicked ? "Connecting..." : "Sign in with GitHub"}
              </Text>
              <FontAwesome
                name="angle-right"
                size={20}
                color="#a1a1aa"
                style={{ marginLeft: "auto" }}
              />
            </Pressable>
          </View>

          {/* Bottom Legal Notice */}
          <Text className="mt-auto mb-4 text-center text-xs text-text-muted px-4 leading-4">
            By signing in, you agree to our{" "}
            <Text className="font-semibold text-primary underline">Terms</Text>{" "}
            and{" "}
            <Text className="font-semibold text-primary underline">
              Conditions
            </Text>
            .
          </Text>
        </View>
      </SafeAreaView>
    </View>
  );
}
