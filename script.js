let products = [];
const productList = document.getElementById("productList");
const categoryFilter = document.getElementById("categoryFilter");
const colorFilter = document.getElementById("colorFilter");

// Modal elements
const modal = document.getElementById("productModal");
const modalTitle = document.getElementById("modalTitle");
const modalImage = document.getElementById("modalImage");
const modalDescription = document.getElementById("modalDescription");
const modalPrice = document.getElementById("modalPrice");
const modalClose = document.querySelector(".close");

// Məhsulları JSON-dan yüklə
fetch("products.json")
  .then(res => res.json())
  .then(data => {
    products = data;
    displayProducts(products);
  });

function displayProducts(list) {
  productList.innerHTML = "";
  list.forEach(product => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p><strong>${product.price} AZN</strong></p>
      <button class="detail">Detallara bax</button>
      <button class="delete">Sil</button>
    `;
    
    // Detallara bax
    card.querySelector(".detail").addEventListener("click", () => showDetail(product));
    // Sil
    card.querySelector(".delete").addEventListener("click", () => deleteProduct(product.id));

    productList.appendChild(card);
  });
}

function showDetail(product) {
  modalTitle.textContent = product.name;
  modalImage.src = product.image;
  modalDescription.textContent = product.description;
  modalPrice.textContent = product.price;
  modal.style.display = "flex";
}

function deleteProduct(id) {
  products = products.filter(p => p.id !== id);
  displayProducts(products);
}

// Modal bağlama
modalClose.addEventListener("click", () => {
  modal.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});

// Filter
function filterProducts() {
  let filtered = products;
  if (categoryFilter.value) {
    filtered = filtered.filter(p => p.category === categoryFilter.value);
  }
  if (colorFilter.value) {
    filtered = filtered.filter(p => p.color === colorFilter.value);
  }
  displayProducts(filtered);
}

categoryFilter.addEventListener("change", filterProducts);
colorFilter.addEventListener("change", filterProducts);
