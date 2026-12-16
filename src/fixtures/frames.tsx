import type { ComponentType } from "react";
import { Landing } from "@/components/layout/Landing";
import { AuthFlow } from "@/features/auth/AuthFlow";
import { Bookings } from "@/features/bookings/Bookings";

export const frames = {
  L0: Landing,
  "3a": () => <AuthFlow fixture="3a" />,
  "3b": () => <AuthFlow fixture="3b" />,
  C1: () => <Bookings fixture />,
} satisfies Record<string, ComponentType>;

export type FrameId = keyof typeof frames;
export function isFrameId(id: string): id is FrameId {
  return Object.hasOwn(frames, id);
}
