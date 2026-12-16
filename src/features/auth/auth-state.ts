export const demoEmail = "aanya@example.com";

export type AuthState =
  | { step: "entry"; email: string; invalid?: boolean }
  | { step: "phone"; email: string; phone: string }
  | {
      step: "password" | "create-password";
      email: string;
      maskLength?: number;
      invalid?: boolean;
    }
  | { step: "profile"; email: string };

type AuthAction =
  | { type: "editEmail"; email: string }
  | { type: "invalidEmail" }
  | { type: "openPhone" }
  | { type: "editPhone"; phone: string }
  | { type: "navigate"; state: AuthState }
  | { type: "restore"; step: string | null };

export function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case "editEmail":
      return { step: "entry", email: action.email };
    case "invalidEmail":
      return { step: "entry", email: state.email, invalid: true };
    case "openPhone":
      return { step: "phone", email: state.email, phone: "" };
    case "editPhone":
      if (state.step !== "phone") return state;
      return { ...state, phone: action.phone };
    case "navigate":
      return action.state;
    case "restore":
      if (action.step === "phone") {
        return state.step === "phone"
          ? state
          : { step: "phone", email: state.email, phone: "" };
      }
      if (state.step === "profile") return state;
      if (
        state.email &&
        (action.step === "password" || action.step === "create-password")
      ) {
        return { step: action.step, email: state.email };
      }
      return { step: "entry", email: state.email };
  }
}
