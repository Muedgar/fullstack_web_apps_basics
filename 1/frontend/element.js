// PROBLEM: Describe UI without creating DOM nodes.
// REMEMBER: separate key -> collect children -> return a tree.
export const TEXT = Symbol("text");
export const Fragment = Symbol("fragment");

// JSX calls this function; key belongs to the renderer, while props belong to the component.
export function createElement(type, props, ...children) {
  const validType =
    typeof type === "string" || typeof type === "function" || type === Fragment;
  if (!validType) {
    throw new TypeError("An element needs an HTML tag, function component, or Fragment");
  }
  const { key = null, ...attributes } = props || {};
  const values = children.length ? children : [attributes.children];
  const visibleChildren = values
    .flat(Infinity)
    .filter(
      (value) => value !== null && value !== undefined && typeof value !== "boolean"
    );
  return {
    type,
    key: key === null ? null : String(key),
    props: { ...attributes, children: visibleChildren },
  };
}

// Components can return several kinds of values; normalize them before comparing trees.
export function normalizeElement(value) {
  if (value === null || value === undefined || typeof value === "boolean") {
    return createElement(Fragment);
  }
  if (Array.isArray(value)) {
    return createElement(Fragment, null, value);
  }
  if (typeof value === "string" || typeof value === "number") {
    return { type: TEXT, key: null, props: { nodeValue: String(value), children: [] } };
  }
  const isElement = value && typeof value === "object" && value.props && "type" in value;
  if (!isElement) {
    throw new TypeError("A component must return an element, text, array, or null");
  }
  return value;
}

