function addItemToCatalog(id, name, city, cost, address, phone, email) {
  const catalog = document.querySelector(".catalog");

  if (catalog) {
    const productSection = document.createElement("section");
    productSection.classList.add(`product-${id}`, "product");

    productSection.innerHTML = `
      <div class="picture">
        <img src="item1.jpeg" alt="${name}" />
      </div>
      <div class="desc">
        <h2>${name}</h2>
        <p class="big-text">${city}</p>
        <p class="big-text">${cost} ₽</p>
        <p class="small-text">${address}</p>
        <p class="small-text">${phone}</p>
        <p class="small-text">${email}</p>
      </div>
    `;

    catalog.appendChild(productSection);
  }
}

function addItemToMyItems(id, name, city, cost, address, phone, email) {
  const myItems = document.querySelector(".my-items");

  if (myItems) {
    const itemSection = document.createElement("section");
    itemSection.classList.add(`item-${id}`, "item");

    itemSection.innerHTML = `
      <div class="picture">
        <img src="item1.jpeg" alt="${name}" />
      </div>
      <div class="desc">
        <h2>${name}</h2>
        <p class="big-text">${city}</p>
        <p class="big-text">${cost} ₽</p>
        <p class="small-text">${address}</p>
        <p class="small-text">${phone}</p>
        <p class="small-text">${email}</p>
      </div>
    `;

    myItems.appendChild(itemSection);
  }
}


addItemToCatalog(2, "Sample Item", "Sample City", 1500, "123 Sample St", "+1234567890", "sample@samplemail.com");
addItemToMyItems(3, "My Item", "My City", 2000, "456 My St", "+0987654321", "item@itemmail.idk");