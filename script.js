function addItemToCatalog(id, name, city, cost, address, phone, email) {

    let catalog = document.querySelector(".catalog");


  let productSection = document.createElement("section");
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

addItemToCatalog(2, "Sample Item", "Sample City", 1500, "123 Sample St", "+1234567890", "sample@samplemail.com");
