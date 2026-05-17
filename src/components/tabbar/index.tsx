import { makeStyles, Text, TouchableOpacity, View } from "@ecosy/styled/react-native";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";

const useStyles = makeStyles(({ palette }) => ({
  container: {
    flexDirection: "row",
    height: 90,
    borderTopWidth: 1,
    borderTopColor: palette.border,
    backgroundColor: palette.surface,
    paddingBottom: 22,
  },
  tab: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 8,
  },
  label: {
    fontSize: 12,
    fontWeight: "600",
    marginTop: 4,
  },
  icon: {
    marginBottom: 2,
  },
}));

export function TabBar(props: BottomTabBarProps) {
  const { state, descriptors, navigation } = props;
  const { styles, theme } = useStyles();
  const colors = theme.palette;

  return (
    <View style={styles.container}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
  
        const focused = state.index === index;
        const label = options.tabBarLabel !== undefined
          ? options.tabBarLabel
          : options.title !== undefined 
            ? options.title
            : route.name;

        const onPress = () => {
          const event = navigation.emit({
            type: "tabPress",
            target: route.key,
            canPreventDefault: true,
          });

          if (!focused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        const renderedLabel = typeof label === "function" ? label({
          focused,
          color: focused ? colors.primary : colors.text,
          position: "below-icon",
          children: options.title || "",
        }) : label;

        return (
          <TouchableOpacity key={route.key} onPress={onPress} style={styles.tab}>
            {options.tabBarIcon?.({
              focused,
              color: focused ? colors.primary : colors.textSecondary,
              size: 24
            }) || null}
            <Text c={focused ? colors.primary : colors.text} style={styles.label}>
              {renderedLabel}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}
