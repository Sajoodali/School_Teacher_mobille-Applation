import { Text, View } from "react-native";
import ScreenWrapper from "../components/ScreenWrapper";
import { COLORS } from "../constants/theme";
import { useRouter } from "expo-router";

export default function Index() {
  const router = useRouter();

  return (
    <ScreenWrapper bg={COLORS.background}>
      <View className="flex-1 justify-center items-center">
        <Text className="text-4xl font-bold mb-4 text-primary">Welcome!</Text>
        <Text
          className="text-xl text-secondary mb-2"
          style={{ color: COLORS.secondary }}
        >
          Expo + NativeWind
        </Text>
        <Text className="text-lg text-text" style={{ color: COLORS.text }}>
          Theme is working properly.
        </Text>
      </View>
    </ScreenWrapper>
  );
}
