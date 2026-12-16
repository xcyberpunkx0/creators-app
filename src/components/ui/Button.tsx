import type { ComponentProps } from "react";
export function Button(props: ComponentProps<"button">) {
  return <button {...props} className={["primary-button",props.className].filter(Boolean).join(" ")} />;
}
