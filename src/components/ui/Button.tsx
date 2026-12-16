import styles from "./controls.module.css";
import type { ComponentProps } from "react";
export function Button(props: ComponentProps<"button">) {
  return (
    <button
      {...props}
      className={[styles.primaryButton, props.className]
        .filter(Boolean)
        .join(" ")}
    />
  );
}
