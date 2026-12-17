import { Dialog } from "./Dialog";
import s from "./availability.module.css";
export function Leave({
  tab,
  stay,
  leave,
  saving,
}: {
  tab?: boolean;
  stay: () => void;
  leave: (save: boolean) => void;
  saving: boolean;
}) {
  return (
    <Dialog close={stay}>
      <h2 id="availability-title" tabIndex={-1}>
        Save changes to availability?
      </h2>
      <p>
        You changed your weekly hours.{" "}
        {tab
          ? "Save them before you switch to Pricing, or they’ll be lost."
          : "If you leave now, these changes won’t be saved."}
      </p>
      <footer>
        <button disabled={saving} onClick={() => leave(false)}>
          Discard
        </button>
        <button
          disabled={saving}
          className={s.primary}
          onClick={() => leave(true)}
        >
          {saving ? "Saving…" : tab ? "Save availability" : "Save and leave"}
        </button>
      </footer>
      <button disabled={saving} onClick={stay}>
        {tab ? "Stay on Availability" : "Keep editing"}
      </button>
    </Dialog>
  );
}
