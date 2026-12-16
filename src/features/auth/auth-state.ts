export const demoEmail = "aanya@example.com";

export type AuthState =
  | { step: "entry"; email: string; invalid?: boolean }
  | { step: "phone"; email: string; phone: string }
  | { step: "password"; email: string; maskLength?: number; invalid?: boolean };

type AuthAction =
  | { type: "editEmail"; email: string }
  | { type: "invalidEmail" }
  | { type: "openPhone" }
  | { type: "editPhone"; phone: string }
  | { type: "openPassword"; email: string }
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
    case "openPassword":
      return { step: "password", email: action.email };
    case "restore":
      if (action.step === "phone") {
        return state.step === "phone"
          ? state
          : { step: "phone", email: state.email, phone: "" };
      }
      return {
        step: action.step === "password" && state.email ? "password" : "entry",
        email: state.email,
      };
  }
}
