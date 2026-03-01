export default function menu() {
  const container = document.querySelector("#content");

  if (!document.querySelector("#menuDiv")) {
    container.querySelectorAll("div").forEach((div) => {
      if (!div.classList.contains("menu")) {
        div.style.display = "none";
      }
    });
    const menuContainer = document.createElement("div");
    menuContainer.id = "menu-container";
    menuContainer.classList.add("menu");
    const headingContainer = document.createElement("div");
    headingContainer.classList.add("heading-container");
    const heading = document.createElement("div");
    const h1 = document.createElement("h1");
    heading.classList.add("heading");
    h1.textContent = "Menu";
    heading.appendChild(h1);
    headingContainer.appendChild(heading);
    menuContainer.appendChild(headingContainer);
    container.appendChild(menuContainer);
    //heading
    const menuList = [
      {
        category: "Beverages",
        dishes: [
          {
            name: "Honey Tea",
            description:
              "A warm, sweet tea made with the highest quality honey and a bit of lemon to start your day off right!",
            price: "$2",
            picture: "none",
          },
          {
            name: "Beary Tea",
            description:
              "A comforting, almost filling, tea that is infused with the flavors of several kinds of berries. Best served cold, but can be served hot on request.",
            price: "$3",
            picture: "none",
          },
        ],
      },
      {
        category: "Sides",
        dishes: [
          {
            name: "Toast and Jam",
            description:
              "A slice of toast, your choice of bread, and our homemade blackberry or raspberry jam.",
            price: "$1",
            picture: "none",
          },
          {
            name: "Fresh Fruit",
            description:
              "A small bowl of fresh fruit, whatever we find at the market for the day.",
            price: "$3",
            picture: "none",
          },
        ],
      },
      {
        category: "Main Dishes",
        dishes: [
          {
            name: "Pancakes",
            description:
              "A stack of homemade buttermilk pancakes, served with our locally sourced maple syrup.",
            price: "$4",
            picture: "none",
          },
          {
            name: "French Toast",
            description:
              "Two slices of the best french toast you will ever eat, served with our locally sourced maple syrup.",
            price: "$5",
            picture: "none",
          },
          {
            name: "Beary Veggie Sandwich",
            description:
              "Do you like vegetables? Then this is the sandwich for you! Stuffed full of a variety of fresh produce, it will fill you up.",
            price: "$8",
            picture: "none",
          },
          {
            name: "BLT",
            description:
              "Interested in the Beary Veggie Sandwich but also love bacon? Say no more.",
            price: "$6",
            picture: "none",
          },
          {
            name: "Bagel and Lox",
            description:
              "Our house specialty, you can't go wrong with a hearty bagel topped with sustainably harvested salmon.",
            price: "$8",
            picture: "none",
          },
          {
            name: "Honeycomb",
            description:
              "Are you a bear like us? Then you will love our honeycomb. And, yes humans, it is just a piece of honeycomb, not the popular breakfast cereal.",
            price: "$6",
            picture: "none",
          },
          {
            name: "Beary Bowl",
            description:
              "Get a big ole bowl of our berries! Side of honey is $1 extra.",
            price: "$7",
            picture: "none",
          },
          {
            name: "The Beary Best Porridge",
            description:
              "Made by Baby Bear himself, this porridge is guarenteed to be just right, or your money back.",
            price: "$5",
            picture: "none",
          },
        ],
      },
    ];
    for (let item of menuList) {
      const headingContainer = document.createElement("div");
      headingContainer.classList.add("heading-container");
      headingContainer.classList.add("menu-heading-container");
      const heading = document.createElement("div");
      const h2 = document.createElement("h2");
      heading.classList.add("heading");
      h2.textContent = item.category;
      heading.appendChild(h2);
      headingContainer.appendChild(heading);
      menuContainer.appendChild(headingContainer);
      for (let dishes of item.dishes) {
        const dishOuter = document.createElement("div");
        dishOuter.classList.add("comb-outer");
        dishOuter.classList.add("menu-outer");

        const dishInner = document.createElement("div");
        dishInner.classList.add("comb-inner");
        dishInner.classList.add("menu-inner");

        const dishInfo = document.createElement("div");
        dishInfo.classList.add("dish-info");

        const dishName = document.createElement("h3");
        dishName.textContent = dishes.name;
        const dishDescription = document.createElement("p");
        dishDescription.textContent = dishes.description;
        const price = document.createElement("p");
        price.textContent = item.price;
        const picture = document.createElement("div");
        picture.classList.add("item-pic");

        dishInfo.appendChild(dishName);
        dishInfo.appendChild(dishDescription);
        dishInfo.appendChild(price);
        dishInfo.appendChild(picture);
        dishInner.appendChild(dishInfo);
        dishOuter.appendChild(dishInner);
        menuContainer.appendChild(dishOuter);
      }
      container.appendChild(menuContainer);
      //   for(let category of item){
      //     console.log(category);
      //   }
    }
  } else if (container.querySelector("div")) {
    container.querySelectorAll("div").forEach((div) => {
      div.style.display = "none";
    });
    const contact = document.querySelector("#menu-container");
    contact.style.display = "block";
    contact.querySelectorAll("div").forEach((div) => {
      div.style.display = "block";
    });
  }
}
