const aboutUs = document.createElement("div");

const aboutItems = [
    {
        header: "Our Story",
        content1: "Savory Haven started with a simple idea: bring people together through great food. What began as a small kitchen has grown into a welcoming space where tradition meets creativity.",
        content2: "Our chefs are passionate about blending classic recipes with modern twists, creating dishes that feel both familiar and exciting.",
        content3: "We’re proud to serve our community and to be a place where memories are made — one meal at a time.",
    }
]

function addStory({header, content1, content2, content3}){
    const container = document.createElement("div");
    container.classList.add("about-container")

    const head = document.createElement("h2");
    head.textContent = header;
    head.classList.add("head");

    const body1 = document.createElement("p");
    body1.textContent = content1;
    body1.classList.add("body1");

    const body2 = document.createElement("p");
    body2.textContent = content2;
    body2.classList.add("body2");

    const body3 = document.createElement("p");
    body3.textContent = content3;
    body3.classList.add("body3")

    container.append(head, body1, body2, body3);

    return container;
}

aboutItems.forEach(item => {
    const element = addStory(item);
    aboutUs.append(element);
})
export {aboutUs}