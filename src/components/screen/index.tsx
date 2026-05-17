import { PropsWithChildren } from "react";
import { makeStyles, View, ViewProps } from "@ecosy/styled/react-native";
import { StyleSheet } from "react-native";

const useStyles = makeStyles(({ palette }) => ({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: palette.background,
  },
}));

export interface ScreenProps extends ViewProps {}

export function Screen(props: PropsWithChildren<ScreenProps>) {
  const { children, style, ...rest } = props;
  const { styles } = useStyles();

  return (
    <View {...rest} style={StyleSheet.flatten([styles.container, style])}>
      {children}
    </View>
  );
}
