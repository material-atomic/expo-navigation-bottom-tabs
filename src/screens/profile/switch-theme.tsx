import { View, actions } from "@ecosy/styled/react-native";
import { Button } from "@/components/button";

export function SwitchTheme() {
  return (
    <View py={8}>
      <Button onPress={actions.toggleTheme}>
        Toggle theme
      </Button>
    </View>
  );
}
