import { type IRoute } from "@/types/route";

import { HomeScreen, HomeTabIcon } from "@/screens/home";
import { ChatScreen, ChatTabIcon } from "@/screens/chat";
import { ShopScreen, ShopTabIcon } from "@/screens/shop";
import { ProfileScreen } from "@/screens/profile";
import { ProfileTabIcon } from "./screens/profile/tab-icon";

export const routes: IRoute[] = [
  {
    component: HomeScreen,
    name: "Home",
    icon: HomeTabIcon
  },
  {
    component: ChatScreen,
    name: "Chat",
    icon: ChatTabIcon
  },
  {
    component: ShopScreen,
    name: "Shop",
    icon: ShopTabIcon,
  },
  {
    component: ProfileScreen,
    name: "Profile",
    icon: ProfileTabIcon,
  },
];
