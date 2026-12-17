import { Website } from "@/features/onboarding/Website";
import type { ComponentType } from "react";
import { Landing } from "@/components/layout/Landing";
import { AuthFlow } from "@/features/auth/AuthFlow";
import { Home } from "@/features/bookings/Home";
import { Availability } from "@/features/availability/Availability";
import { Dashboard } from "@/features/bookings/Dashboard";
import { Bookings } from "@/features/bookings/Bookings";

export const frames = {
  L0: Landing,
  "3a": () => <AuthFlow fixture />,
  "3a-filled": () => (
    <AuthFlow fixture initial={{ step: "entry", email: "aanya@example.com" }} />
  ),
  "3a-error": () => (
    <AuthFlow
      fixture
      initial={{ step: "entry", email: "aanya.kapoor", invalid: true }}
    />
  ),
  "3a-phone": () => (
    <AuthFlow fixture initial={{ step: "phone", email: "", phone: "" }} />
  ),
  "3a-phone-filled": () => (
    <AuthFlow
      fixture
      initial={{ step: "phone", email: "", phone: "9876543210" }}
    />
  ),
  "3b": () => (
    <AuthFlow
      fixture
      initial={{ step: "password", email: "aanya@example.com" }}
    />
  ),
  "3b-filled": () => (
    <AuthFlow
      fixture
      initial={{ step: "password", email: "aanya@example.com", maskLength: 8 }}
    />
  ),
  "3b-error": () => (
    <AuthFlow
      fixture
      initial={{
        step: "password",
        email: "aanya@example.com",
        maskLength: 8,
        invalid: true,
      }}
    />
  ),
  "3c": () => (
    <AuthFlow
      fixture
      initial={{ step: "create-password", email: "new.creator@example.com" }}
    />
  ),
  "3c-filled": () => (
    <AuthFlow
      fixture
      initial={{
        step: "create-password",
        email: "new.creator@example.com",
        maskLength: 8,
      }}
    />
  ),
  "3c-error": () => (
    <AuthFlow
      fixture
      initial={{
        step: "create-password",
        email: "new.creator@example.com",
        invalid: true,
      }}
    />
  ),
  "3e": () => (
    <AuthFlow
      fixture
      initial={{ step: "otp", email: "", phone: "9876543210", sentAt: 0 }}
    />
  ),
  "3e-filled": () => (
    <AuthFlow
      fixture
      initial={{
        step: "otp",
        email: "",
        phone: "9876543210",
        sentAt: 0,
        previewCode: "482916",
      }}
    />
  ),
  "3e-error": () => (
    <AuthFlow
      fixture
      initial={{
        step: "otp",
        email: "",
        phone: "9876543210",
        sentAt: 0,
        previewCode: "482916",
        invalid: true,
      }}
    />
  ),
  "3b-recovery-1": () => (
    <AuthFlow
      fixture
      initial={{ step: "recovery", email: "aanya@example.com" }}
    />
  ),
  "3b-recovery-2": () => (
    <AuthFlow
      fixture
      initial={{ step: "recovery-inbox", email: "aanya@example.com" }}
    />
  ),
  "3f": () => (
    <AuthFlow fixture initial={{ step: "profile", preview: "empty" }} />
  ),
  "3f-filled": () => (
    <AuthFlow fixture initial={{ step: "profile", preview: "filled" }} />
  ),
  "3f-taken": () => (
    <AuthFlow fixture initial={{ step: "profile", preview: "taken" }} />
  ),
  "3f-required": () => (
    <AuthFlow fixture initial={{ step: "profile", preview: "required" }} />
  ),
  "3f-large": () => (
    <AuthFlow fixture initial={{ step: "profile", preview: "large" }} />
  ),
  "3f-photo": () => (
    <AuthFlow fixture initial={{ step: "profile", preview: "photo" }} />
  ),
  "3f-crop": () => (
    <AuthFlow fixture initial={{ step: "profile", preview: "crop" }} />
  ),
  "3f-failed": () => (
    <AuthFlow fixture initial={{ step: "profile", preview: "failed" }} />
  ),
  "3g": () => <Website fixture />,
  C23: () => (
    <Dashboard fixture="C23">
      <Bookings />
    </Dashboard>
  ),
  C36: () => (
    <Dashboard fixture="C36">
      <Bookings />
    </Dashboard>
  ),
  C32: () => (
    <Dashboard fixture="C32">
      <Bookings />
    </Dashboard>
  ),
  C49: () => (
    <Dashboard fixture="C49">
      <Bookings />
    </Dashboard>
  ),
  C48: () => (
    <Dashboard fixture="C48">
      <Bookings />
    </Dashboard>
  ),
  C50: () => (
    <Dashboard fixture="C50">
      <Bookings />
    </Dashboard>
  ),
  C51: () => (
    <Dashboard fixture="C51">
      <Home />
    </Dashboard>
  ),
  C51b: () => (
    <Dashboard fixture="C51b">
      <Home />
    </Dashboard>
  ),
  C5: () => (
    <Dashboard fixture="C5">
      <Availability />
    </Dashboard>
  ),
  C25: () => (
    <Dashboard fixture="C25">
      <Availability />
    </Dashboard>
  ),
  C26: () => (
    <Dashboard fixture="C26">
      <Availability />
    </Dashboard>
  ),
  C26b: () => (
    <Dashboard fixture="C26b">
      <Availability />
    </Dashboard>
  ),
  C27: () => (
    <Dashboard fixture="C27">
      <Availability tabs />
    </Dashboard>
  ),
  C40: () => (
    <Dashboard fixture="C40">
      <Availability />
    </Dashboard>
  ),
  C40b: () => (
    <Dashboard fixture="C40b">
      <Availability />
    </Dashboard>
  ),
  C41: () => (
    <Dashboard fixture="C41">
      <Availability tabs />
    </Dashboard>
  ),
  C42: () => (
    <Dashboard fixture="C42">
      <Availability tabs />
    </Dashboard>
  ),
  C0: () => (
    <Dashboard fixture="C0">
      <Bookings />
    </Dashboard>
  ),
  C1: () => (
    <Dashboard fixture="C1">
      <Bookings />
    </Dashboard>
  ),
} satisfies Record<string, ComponentType>;

export type FrameId = keyof typeof frames;
export function isFrameId(id: string): id is FrameId {
  return Object.hasOwn(frames, id);
}
