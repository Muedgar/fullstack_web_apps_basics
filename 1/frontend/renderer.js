import { TEXT, Fragment, normalizeElement } from "./element.js";

export function renderElement(value) {
    const element = normalizeElement(value);

    const { type, props } = element;

    // 1. Text node
    if (type === TEXT) {
        return document.createTextNode(props.nodeValue);
    }

    // 2. Function component
    if (typeof type === "function") {
        return renderElement(type(props));
    }

    // 3. Fragment
    if (type === Fragment) {
        const fragment = document.createDocumentFragment();

        for (const child of props.children) {
            fragment.appendChild(renderElement(child));
        }

        return fragment;
    }

    // 4. HTML element
    const node = document.createElement(type);

    for (const [key, value] of Object.entries(props)) {
        if (key === "children") {
            continue;
        }

        if (key.startsWith("on")) {
            const event = key.slice(2).toLowerCase();

            node.addEventListener(event, value);
        } else {
            node.setAttribute(key, value);
        }
    }

    // 5. Render children
    for (const child of props.children) {
        node.appendChild(renderElement(child));
    }

    return node;
}