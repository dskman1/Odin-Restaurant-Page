import burgerImg from '../assets/pics/Beef-Burger.jpg';
import chickenImg from '../assets/pics/Grilled-Chicken-Alfredo.jpg';
import margheritaImg from '../assets/pics/Margherita-Pizza.jpg';
import mixedGrillImg from '../assets/pics/Mixed-Grill-Platter.jpg';
import seaFoodImg from '../assets/pics/Seafood-Pasta.jpg';
import bbqChickenPizzaImg from '../assets/pics/pizza-grilled-chicken.jpg';
import steakFriesImg  from '../assets/pics/steak-fries-garlic.jpg';
import spaghettiBologneseImg from '../assets/pics/spaghetti-Bolognese.jpg'

const menu = document.createElement("div");

const menuItems = [
  {
    title: "Classic Beef Burger",
    desc: "A thick, flame-grilled beef patty with cheddar cheese, lettuce, tomato, pickles, and house sauce in a toasted brioche bun. Served with crispy fries.",
    img: burgerImg,
    className: "burger-img"
  },
  {
    title: "Grilled Chicken Alfredo",
    desc: "Juicy grilled chicken breast served over fettuccine pasta, tossed in a rich, creamy Alfredo sauce and topped with parmesan and fresh herbs.",
    img: chickenImg,
    className: "chicken-img"
  },
  {
    title: "Margherita Pizza",
    desc: "Wood-fired pizza topped with fresh mozzarella, tomato sauce, basil leaves, and a drizzle of olive oil.",
    img: margheritaImg,
    className: "pizza-img"
  },
  {
    title: "Mixed Grill Platter",
    desc: "A generous selection of grilled meats (kofta, kebab, chicken) served with grilled vegetables, bread, and garlic sauce.",
    img: mixedGrillImg,
    className: "platter-img"
  },
  {
    title: "Seafood Pasta",
    desc: "Penne pasta mixed with shrimp and calamari in a light garlic tomato sauce, finished with parsley and a hint of chili.",
    img: seaFoodImg,
    className: "seaFood-img"
  },
  {
  title: "BBQ Chicken Pizza",
  desc: "Crispy thin-crust pizza topped with grilled chicken, smoky BBQ sauce, red onions, and melted mozzarella cheese.",
  img: bbqChickenPizzaImg,
  className: "bbqChickenPizza-img"
  },
  {
  title: "Steak & Fries",
  desc: "Tender grilled steak cooked to your preference, served with golden crispy fries and a side of garlic butter sauce.",
  img: steakFriesImg,
  className: "steakFries-img"
  },
  {
  title: "Spaghetti Bolognese",
  desc: "Classic Italian pasta with rich, slow-cooked beef Bolognese sauce, tomatoes, garlic, and herbs, topped with grated parmesan.",
  img: spaghettiBologneseImg,
  className: "spaghettiBolognese-img"
  }
];

function createMenuItem({ title, desc, img, className}) {
  const container = document.createElement("div");
  container.classList.add(className);

  const image = document.createElement("img");
  image.src = img;
  image.classList.add("menu-img");

  const h3 = document.createElement("h3");
  h3.textContent = title;

  const p = document.createElement("p");
  p.textContent = desc;

  container.append(h3, image, p);

  return container;
}

menuItems.forEach(item => {
  const element = createMenuItem(item);
  menu.append(element);
});

export {menu}
