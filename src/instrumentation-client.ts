// Run before router hydration so a guarded traversal can pause route changes.
window.addEventListener("popstate", (event) => {
  if (
    !window.dispatchEvent(new Event("creators:traverse", { cancelable: true }))
  ) {
    event.stopImmediatePropagation();
  }
});
