export function isOverflowing(element: Pick<HTMLElement, "scrollHeight" | "clientHeight">) {
  return element.scrollHeight > element.clientHeight + 2;
}
