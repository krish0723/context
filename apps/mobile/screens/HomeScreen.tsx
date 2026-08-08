import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export function HomeScreen() {
  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="flex-1 justify-center px-6">
        <Text className="text-4xl font-semibold text-on-surface">Locus</Text>
        <Text className="mt-3 text-base leading-6 text-muted">
          Context switching for people in tech. An agent layer over Slack,
          GitHub, Jira, Email, and Notion.
        </Text>
      </View>
    </SafeAreaView>
  );
}
