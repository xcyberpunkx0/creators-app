import type { ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import styles from "./auth.module.css";

export function FieldError({
  id,
  children,
  icon = "warning-email",
}: {
  id: string;
  children: ReactNode;
  icon?: "warning-email" | "warning-otp";
}) {
  return (
    <p className={styles.fieldError} id={id} role="alert">
      <Icon name={icon} width={14} height={14} />
      {children}
    </p>
  );
}
