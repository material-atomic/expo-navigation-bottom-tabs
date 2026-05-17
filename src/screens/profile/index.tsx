import { Text } from "@ecosy/styled/react-native";
import { SwitchTheme } from "./switch-theme";
import { Screen } from "@/components/screen";

export function ProfileScreen() {
  return (
    <Screen>
      <Text>Profile screen</Text>
      <SwitchTheme />
    </Screen>
  );
}
