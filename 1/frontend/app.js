import { createElement } from "./element.js";
import { renderElement } from "./renderer.js";

let count = 0;

function increment() {
    count++;
    render();
}

function decrement() {
    count--;
    render();
}

function reset() {
    count = 0;
    render();
}

function Counter() {
    return createElement(
        "div",
        null,

        createElement("h1", null, "Counter App"),

        createElement("h2", null, count),

        createElement(
            "button",
            { onClick: decrement },
            "Decrease"
        ),

        createElement(
            "button",
            { onClick: reset },
            "Reset"
        ),

        createElement(
            "button",
            { onClick: increment },
            "Increase"
        )
    );
}

function render() {
    const root = document.getElementById("root");

    const tree = createElement(Counter);

    const node = renderElement(tree);

    root.replaceChildren(node);
}

render();