import styles from "./controls.module.css";
import type { ComponentProps } from "react";
export function TextField(props: ComponentProps<"input">) {
  return <input {...props} className={styles.textField} />;
}
