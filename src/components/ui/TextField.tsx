import type { ComponentProps } from "react";
export function TextField(props: ComponentProps<"input">) {
  return <input {...props} className="text-field" />;
}
