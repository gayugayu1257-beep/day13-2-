let products = [];
let filteredProducts = [];

document.addEventListener("DOMContentLoaded", () => {
  fetch("product.json")
    .then(response => response.json())
    .then(data => {
      products = data;
      filteredProducts = data;
      displayProducts(filteredProducts);
    });

  document.getElementById("priceFilter").addEventListener("input", filterByPrice);
  document.getElementById("sortSelect").addEventListener("change", sortProducts);
  document.getElementById("closeBtn").addEventListener("click", closeDetails);
});

function displayProducts(list) {
  const container = document.getElementById("productList");
  container.innerHTML = "";

  list.forEach(product => {
    const card = document.createElement("div");
    card.classList.add("product-card");
    card.innerHTML = `
      <h3>${product.name}</h3>
      <p>Category: ${product.category}</p>
      <p>Price: $${product.price}</p>
    `;
    card.addEventListener("click", () => showDetails(product));
    container.appendChild(card);
  });
}

function filterByPrice() {
  const maxPrice = document.getElementById("priceFilter").value;
  filteredProducts = products.filter(p => !maxPrice || p.price <= maxPrice);
  displayProducts(filteredProducts);
}

function sortProducts() {
  const sortType = document.getElementById("sortSelect").value;

  if (sortType === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortType === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  displayProducts(filteredProducts);
}

function showDetails(product) {
  document.getElementById("detailName").textContent = product.name;
  document.getElementById("detailCategory").textContent = `Category: ${product.category}`;
  document.getElementById("detailPrice").textContent = `Price: $${product.price}`;
  document.getElementById("detailDesc").textContent = product.description;
  document.getElementById("productDetails").classList.remove("hidden");
}

function closeDetails() {
  document.getElementById("productDetails").classList.add("hidden");
}
