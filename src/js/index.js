import { home } from "./home.js";

import { aboutUs } from "./about.js";

import { contact } from "./contact.js";

import { menu } from "./menu.js";

import '../css/styles.css';
import '../css/menu.css';
import '../css/home.css';
import '../css/about.css';
import '../css/contact.css';

const main = document.querySelector("main");
const links = document.querySelectorAll(".nav");

const addElementToPage = function({element, elementClass, destination}){

    if(elementClass){
        element.classList.add(elementClass);
    }
    destination.append(element);
}

links.forEach(link => {
    link.addEventListener("click", (ev)=>{
        ev.preventDefault();
        main.textContent = "";
        const page = ev.target.dataset.page;

        switch(page){
            case "home":
                addElementToPage({element:home, elementClass: "home", destination: main});
                break;
            case "menu":
                addElementToPage({element: menu, elementClass: "menu", destination: main})
                break;
            case "about":
                addElementToPage({element:aboutUs, elementClass: "about", destination: main});
                break;
            case "contact":
                addElementToPage({element: contact, elementClass: "contact", destination: main})
                break;
        }
        
    })
})

addElementToPage({element:home, elementClass: "home", destination: main});

