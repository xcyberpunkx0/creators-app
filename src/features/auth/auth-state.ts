export const demoEmail = "aanya@example.com";

export type AuthState =
  | { step: "entry"; email: string; invalid?: boolean }
  | { step: "phone"; email: string; phone: string }
  | {
      step: "otp";
      email: string;
      phone: string;
      sentAt: number;
      previewCode?: string;
      invalid?: boolean;
    }
  | {
      step: "password" | "create-password";
      email: string;
      maskLength?: number;
      invalid?: boolean;
    }
  | { step: "recovery" | "recovery-inbox"; email: string }
  | {
      step: "profile";
      preview?:
        | "failed"
        | "crop"
        | "photo"
        | "large"
        | "required"
        | "taken"
        | "filled"
        | "empty";
    };

export const emptyEntry: AuthState = { step: "entry", email: "" };

type AuthAction =
  | { type: "editEmail"; email: string }
  | { type: "invalidEmail" }
  | { type: "editPhone"; phone: string }
  | { type: "navigate"; state: AuthState };

export function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case "editEmail":
      return { step: "entry", email: action.email };
    case "invalidEmail":
      return state.step === "entry" ? { ...state, invalid: true } : state;
    case "editPhone":
      if (state.step !== "phone") return state;
      return { ...state, phone: action.phone };
    case "navigate":
      return action.state;
  }
}
