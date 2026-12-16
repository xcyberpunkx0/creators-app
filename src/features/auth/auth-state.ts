export const demoEmail = "aanya@example.com";

export type AuthState =
  | { step: "entry"; email: string; invalid?: boolean }
  | { step: "password"; email: string };

type AuthAction =
  | { type: "editEmail"; email: string }
  | { type: "invalidEmail" }
  | { type: "openPassword"; email: string }
  | { type: "restore"; step: string | null };

export function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case "editEmail":
      return { step: "entry", email: action.email };
    case "invalidEmail":
      return { step: "entry", email: state.email, invalid: true };
    case "openPassword":
      return { step: "password", email: action.email };
    case "restore":
      return {
        step: action.step === "password" && state.email ? "password" : "entry",
        email: state.email,
      };
  }
}
