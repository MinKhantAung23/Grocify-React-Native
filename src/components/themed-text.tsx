import { StyleSheet, Text, TextProps } from "react-native";

type ThemedTextProps = TextProps & {
  type?: "default" | "title" | "link";
};

export function ThemedText({
  type = "default",
  style,
  ...props
}: ThemedTextProps) {
  return (
    <Text
      {...props}
      style={[
        styles.default,
        type === "title" && styles.title,
        type === "link" && styles.link,
        style,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  default: {
    fontSize: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
  },
  link: {
    color: "#0a7ea4",
    textDecorationLine: "underline",
  },
});
