import { RouteIconProps } from "@/types/route";
import { MaterialCommunityIcons } from "@expo/vector-icons";

export function HomeTabIcon(props: RouteIconProps) {
  const { color, size, focused } = props;
  return <MaterialCommunityIcons name={focused ? "home" : "home-outline"} color={color} size={size} />
}
