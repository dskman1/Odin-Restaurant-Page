const home = document.createElement("div");

function addElement({tag, text, className, parent}){
    const element = document.createElement(tag);
    if(text) element.textContent = text;
    if(className) element.classList.add(className);
    if(parent) parent.append(element);

    return element;
}

addElement({
    tag: "h2",
    text: "Welcome to Savory Haven",
    className: "greeting",
    parent: home,
})

addElement({
    tag: "p",
    text: "At Savory Haven, we believe food is more than just a meal — it’s an experience. From carefully selected ingredients to dishes crafted with passion, every bite is designed to bring comfort and joy.",
    className: "praise",
    parent: home,
})

addElement({
    tag: "p",
    text: "Whether you're here for a quick lunch, a cozy dinner, or a gathering with friends, our kitchen is ready to serve something special.",
    className: "choices",
    parent: home,
})

addElement({
    tag: "h3",
    text: "Why Choose Us",
    className: "why-us",
    parent: home,
})

const ul = addElement({
    tag: "ul",
    className: "list",
    parent: home,
})

const listItems = [
    "Fresh, high-quality ingredients",
    "Unique flavors inspired by global cuisine",
    "Warm and inviting atmosphere"
]

listItems.forEach(item =>{
    addElement({
        tag: "li",
        text: item,
        className: "listItem",
        parent: ul
    })
})

addElement({
    tag: "h3",
    text: "Today's Highlight",
    className: "highlight-header",
    parent: home,
})
addElement({
    tag: "p",
    text:  "Try our Chef’s Special — a perfect blend of rich flavors and seasonal ingredients.",
    className: "highlight-text",
    parent: home,
})

export {home};
