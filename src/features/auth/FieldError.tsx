import type { ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import styles from "./auth.module.css";

export function FieldError({
  id,
  children,
}: {
  id: string;
  children: ReactNode;
}) {
  return (
    <p className={styles.fieldError} id={id} role="alert">
      <Icon name="warning-email" width={14} height={14} />
      {children}
    </p>
  );
}
