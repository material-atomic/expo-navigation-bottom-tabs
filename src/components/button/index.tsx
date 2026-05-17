import { forwardRef } from "react";
import { StyleSheet, View as RNView } from "react-native";
import {
  Text,
  TouchableOpacity,
  type TextProps,
  type TouchableOpacityProps,
  variants,
  useTheme
} from "@ecosy/styled/react-native";

const buttonContainerVariants = variants({
  alignItems: "center",
  justifyContent: "center",
}, {
  variants: {
    type: {
      primary: ({ palette }) => ({ backgroundColor: palette.primary }),
      secondary: ({ palette }) => ({ backgroundColor: palette.secondary }),
      outline: ({ palette, components }) => ({
        borderWidth: components.button.md.borderWidth || 1,
        borderColor: palette.primary,
        backgroundColor: "transparent",
      }),
    },
    size: {
      "2xs": ({ components }) => ({
        height: components.button["2xs"].height,
        borderRadius: components.button["2xs"].radius,
        paddingHorizontal: components.button["2xs"].paddingHorizontal,
      }),
      xs: ({ components }) => ({
        height: components.button.xs.height,
        borderRadius: components.button.xs.radius,
        paddingHorizontal: components.button.xs.paddingHorizontal,
      }),
      sm: ({ components }) => ({
        height: components.button.sm.height,
        borderRadius: components.button.sm.radius,
        paddingHorizontal: components.button.sm.paddingHorizontal,
      }),
      md: ({ components }) => ({
        height: components.button.md.height,
        borderRadius: components.button.md.radius,
        paddingHorizontal: components.button.md.paddingHorizontal,
      }),
      lg: ({ components }) => ({
        height: components.button.lg.height,
        borderRadius: components.button.lg.radius,
        paddingHorizontal: components.button.lg.paddingHorizontal,
      }),
      xl: ({ components }) => ({
        height: components.button.xl.height,
        borderRadius: components.button.xl.radius,
        paddingHorizontal: components.button.xl.paddingHorizontal,
      }),
      "2xl": ({ components }) => ({
        height: components.button["2xl"].height,
        borderRadius: components.button["2xl"].radius,
        paddingHorizontal: components.button["2xl"].paddingHorizontal,
      }),
    },
    fullWidth: {
      true: { width: "100%" },
      false: { alignSelf: "flex-start" },
    }
  },
  defaultVariants: {
    type: "primary",
    size: "md",
    fullWidth: "true",
  }
});

const buttonTextVariants = variants({
  fontWeight: "700",
}, {
  variants: {
    type: {
      primary: ({ palette }) => ({ color: palette.onPrimary }),
      secondary: ({ palette }) => ({ color: palette.onSecondary }),
      outline: ({ palette }) => ({ color: palette.primary }),
    },
    size: {
      "2xs": ({ components }) => ({ fontSize: components.button["2xs"].fontSize }),
      xs: ({ components }) => ({ fontSize: components.button.xs.fontSize }),
      sm: ({ components }) => ({ fontSize: components.button.sm.fontSize }),
      md: ({ components }) => ({ fontSize: components.button.md.fontSize }),
      lg: ({ components }) => ({ fontSize: components.button.lg.fontSize }),
      xl: ({ components }) => ({ fontSize: components.button.xl.fontSize }),
      "2xl": ({ components }) => ({ fontSize: components.button["2xl"].fontSize }),
    }
  },
  defaultVariants: {
    type: "primary",
    size: "md",
  }
});

export interface ButtonProps extends TouchableOpacityProps {
  components?: {
    text?: TextProps;
  };
  type?: "primary" | "secondary" | "outline";
  size?: "2xs" | "xs" | "sm" | "md" | "lg" | "xl" | "2xl";
  fullWidth?: boolean;
}

export const Button = forwardRef<RNView, ButtonProps>(
  function Button(props, ref) {
    const { style, children, components = {}, type = "primary", size = "md", fullWidth = true, ...rest } = props;
    const theme = useTheme();

    const containerStyle = buttonContainerVariants(theme, { type, size, fullWidth: fullWidth ? "true" : "false" });
    const textStyle = buttonTextVariants(theme, { type, size });

    return (
      <TouchableOpacity
        {...rest}
        ref={ref}
        style={StyleSheet.flatten([containerStyle, style])}
      >
        <Text {...components.text} style={StyleSheet.flatten([textStyle, components.text?.style])}>
          {children}
        </Text>
      </TouchableOpacity>
    );
  }
);
