type SearchShortcutEvent = Pick<
  KeyboardEvent,
  "key" | "altKey" | "ctrlKey" | "metaKey"
>;

export function shouldFocusSearch(
  event: SearchShortcutEvent,
  targetIsEditable: boolean,
) {
  return (
    event.key === "/" &&
    !event.altKey &&
    !event.ctrlKey &&
    !event.metaKey &&
    !targetIsEditable
  );
}
