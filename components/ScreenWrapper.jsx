import { View, StatusBar } from "react-native";
import { COLORS } from "../constants/theme";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ScreenWrapper({ children, bg = COLORS.background }) {
  return (
    <SafeAreaView
      edges={["top", "left", "right"]}
      style={{ flex: 1, backgroundColor: bg }}
    >
      <StatusBar barStyle="dark-content" backgroundColor={bg} />
      <View style={{ flex: 1, paddingHorizontal: 16 }}>{children}</View>
    </SafeAreaView>
  );
}
