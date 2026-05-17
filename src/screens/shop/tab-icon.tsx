import { RouteIconProps } from "@/types/route";
import { MaterialCommunityIcons } from "@expo/vector-icons";

export function ShopTabIcon(props: RouteIconProps) {
  const { color, size, focused } = props;
  return <MaterialCommunityIcons name={focused ? "cart" : "cart-outline"} color={color} size={size} />
}
