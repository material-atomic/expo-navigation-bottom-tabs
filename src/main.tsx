import { ReactElement } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { useThemeFactory, actions } from '@ecosy/styled/react-native';
import { StatusBar } from 'expo-status-bar';
import { routes } from './routes';
import { TabBar } from './components/tabbar';
import red from "@ecosy/styled/theme/red";

actions.setThemes(red);

const Tab = createBottomTabNavigator();

interface NavigatorProps {
  children: ReactElement[];
}

function Navigator(props: NavigatorProps) {
  const { children } = props;

  const screenOptions = useThemeFactory(({ palette }) => ({
    headerStyle: {
      backgroundColor: palette.primary,
    },
    headerTintColor: palette.onPrimary,
  }));

  return (
    <Tab.Navigator
      tabBar={(props) => <TabBar {...props} />}
      screenOptions={screenOptions}
    >
      {children}
    </Tab.Navigator>
  );
}

export function Main() {
  return (
    <NavigationContainer>
      <StatusBar style="auto" />
      <Navigator>
        {routes.map((route) => (
          <Tab.Screen key={route.name} name={route.name} component={route.component} options={{
            tabBarIcon: route.icon,
          }} />
        ))}
      </Navigator>
    </NavigationContainer>
  );
}
