import type { ReactNode, ComponentType } from "react";

export interface RouteIconProps {
  color: string;
  size: number;
  focused: boolean;
}

export interface IRoute {
  component: ComponentType;
  name: string;
  icon: (props: RouteIconProps) => ReactNode;
}
