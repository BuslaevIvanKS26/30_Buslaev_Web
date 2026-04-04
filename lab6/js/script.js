document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();

    document
      .querySelectorAll(".nav-link")
      .forEach((l) => l.classList.remove("active"));
    document
      .querySelectorAll(".section")
      .forEach((s) => s.classList.remove("active"));

    e.target.classList.add("active");

    const sectionId = e.target.getAttribute("data-section");
    document.getElementById(sectionId).classList.add("active");
  });
});

function toggleTheme() {
  document.body.classList.toggle("dark-theme");
  const btn = document.getElementById("themeBtn");
  if (document.body.classList.contains("dark-theme")) {
    btn.textContent = "Light Theme";
    localStorage.setItem("theme", "dark");
  } else {
    btn.textContent = "Dark Mode";
    localStorage.setItem("theme", "light");
  }
}

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-theme");
  document.getElementById("themeBtn").textContent = "Light Theme";
} else {
  document.getElementById("themeBtn").textContent = "Dark Mode";
}

let allProducts = [];
let currentView = "all";
let currentProductId = null;

async function getProducts() {
  showLoading("productsLoading");
  try {
    const response = await fetch("https://dummyjson.com/products?limit=20");
    const data = await response.json();
    allProducts = data.products;
    currentView = "all";
    currentProductId = null;
    displayProducts(allProducts);
    showAlert(
      "productsResult",
      "Загружено " + data.products.length + " товаров!",
      "success",
    );
  } catch (error) {
    showAlert("productsResult", "Ошибка: " + error.message, "error");
  }
  hideLoading("productsLoading");
}

async function getProductById() {
  const id = document.getElementById("productId").value;
  if (!id) {
    showAlert("productsResult", "Введите ID товара!", "error");
    return;
  }

  showLoading("productsLoading");
  try {
    const response = await fetch("https://dummyjson.com/products/" + id);
    if (!response.ok) throw new Error("Товар не найден");
    const product = await response.json();

    currentView = "single";
    currentProductId = product.id;

    // Добавляем товар в общий список если его там нет
    const existingIndex = allProducts.findIndex((p) => p.id === product.id);
    if (existingIndex === -1) {
      allProducts.push(product);
    } else {
      allProducts[existingIndex] = product;
    }

    displayProduct(product);
    showAlert("productsResult", "Товар #" + id + " получен!", "success");
  } catch (error) {
    showAlert("productsResult", "Ошибка: " + error.message, "error");
  }
  hideLoading("productsLoading");
}

async function createProduct() {
  const title = document.getElementById("productTitle").value || "New Product";
  const price = document.getElementById("productPrice").value || 99.99;

  showLoading("productsLoading");
  try {
    const newProduct = {
      title: title,
      price: parseFloat(price),
      description: "Product created via API",
      category: "electronics",
      brand: "MyBrand",
      stock: 10,
    };

    const response = await fetch("https://dummyjson.com/products/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newProduct),
    });

    const createdProduct = await response.json();
    currentView = "single";
    currentProductId = createdProduct.id;

    allProducts.push(createdProduct);

    displayProduct(createdProduct);
    showAlert(
      "productsResult",
      "Товар создан! ID: " + createdProduct.id,
      "success",
    );
  } catch (error) {
    showAlert("productsResult", "Ошибка: " + error.message, "error");
  }
  hideLoading("productsLoading");
}

async function updateProduct() {
  const id = document.getElementById("productId").value;
  if (!id) {
    showAlert("productsResult", "Введите ID товара!", "error");
    return;
  }

  const title =
    document.getElementById("productTitle").value || "Updated Product";
  const price = document.getElementById("productPrice").value || 149.99;

  showLoading("productsLoading");
  try {
    const updatedData = {
      title: title,
      price: parseFloat(price),
    };

    const response = await fetch("https://dummyjson.com/products/" + id, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedData),
    });

    const updatedProduct = await response.json();
    currentView = "single";
    currentProductId = updatedProduct.id;

    const existingIndex = allProducts.findIndex(
      (p) => p.id === updatedProduct.id,
    );
    if (existingIndex === -1) {
      allProducts.push(updatedProduct);
    } else {
      allProducts[existingIndex] = updatedProduct;
    }

    displayProduct(updatedProduct);
    showAlert("productsResult", "Товар #" + id + " обновлён!", "success");
  } catch (error) {
    showAlert("productsResult", "Ошибка: " + error.message, "error");
  }
  hideLoading("productsLoading");
}

async function deleteProduct() {
  const id = document.getElementById("productId").value;
  if (!id) {
    showAlert("productsResult", "Введите ID товара!", "error");
    return;
  }

  showLoading("productsLoading");
  try {
    const response = await fetch("https://dummyjson.com/products/" + id, {
      method: "DELETE",
    });

    if (response.ok) {
      allProducts = allProducts.filter((p) => p.id !== parseInt(id));
      document.getElementById("productsResult").innerHTML = "";
      showAlert("productsResult", "Товар #" + id + " удалён!", "success");
    } else {
      throw new Error("Не удалось удалить");
    }
  } catch (error) {
    showAlert("productsResult", "Ошибка: " + error.message, "error");
  }
  hideLoading("productsLoading");
}

function searchProducts() {
  const query = document.getElementById("searchInput").value.toLowerCase();
  const cards = document.querySelectorAll(".product-card");

  cards.forEach((card) => {
    const title = card.querySelector("h3").textContent.toLowerCase();
    const category =
      card.querySelector("strong")?.textContent.toLowerCase() || "";

    if (title.includes(query) || category.includes(query)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}

function isFavorite(id) {
  const favs = JSON.parse(localStorage.getItem("favorites") || "[]");
  return favs.includes(id);
}

function toggleFavorite(id) {
  let favs = JSON.parse(localStorage.getItem("favorites") || "[]");
  if (favs.includes(id)) {
    favs = favs.filter((fid) => fid !== id);
    showAlert("productsResult", "Удалено из избранного", "info");
  } else {
    favs.push(id);
    showAlert("productsResult", "Добавлено в избранное", "success");
  }
  localStorage.setItem("favorites", JSON.stringify(favs));

  if (currentView === "all") {
    displayProducts(allProducts);
  } else if (currentView === "single") {
    const product = allProducts.find((p) => p.id === id);
    if (product) {
      displayProduct(product);
    }
  } else if (currentView === "favorites") {
    const favoriteProducts = allProducts.filter((p) => favs.includes(p.id));
    if (favoriteProducts.length > 0) {
      displayProducts(favoriteProducts);
    } else {
      document.getElementById("productsResult").innerHTML =
        '<div class="alert alert-info">Избранное пусто</div>';
    }
  }
}

function showFavorites() {
  const favs = JSON.parse(localStorage.getItem("favorites") || "[]");
  if (favs.length === 0) {
    showAlert("productsResult", "Избранное пусто", "info");
    return;
  }

  currentView = "favorites";
  currentProductId = null;
  const favoriteProducts = allProducts.filter((p) => favs.includes(p.id));
  displayProducts(favoriteProducts);
  showAlert(
    "productsResult",
    "Показано " + favoriteProducts.length + " избранных товаров",
    "success",
  );
}

async function getCatFact() {
  showLoading("catfactsLoading");
  try {
    const response = await fetch("https://catfact.ninja/fact");
    const data = await response.json();
    displayCatFact(data.fact);
    showAlert("catfactsResult", "Факт получен!", "success");
  } catch (error) {
    showAlert("catfactsResult", "Ошибка: " + error.message, "error");
  }
  hideLoading("catfactsLoading");
}

async function getMultipleCatFacts() {
  showLoading("catfactsLoading");
  try {
    const response = await fetch("https://catfact.ninja/facts?limit=5");

    if (!response.ok) {
      throw new Error("HTTP " + response.status);
    }

    const data = await response.json();

    if (data && data.data) {
      displayMultipleCatFacts(data.data);
    } else if (data && data.facts) {
      displayMultipleCatFacts(data.facts);
    } else {
      throw new Error("Неожиданный формат данных");
    }

    showAlert("catfactsResult", "5 фактов получено!", "success");
  } catch (error) {
    console.error("Cat Facts API error:", error);
    showAlert("catfactsResult", "Ошибка: " + error.message, "error");
  }
  hideLoading("catfactsLoading");
}

async function getAdvice() {
  showLoading("boredLoading");
  try {
    const response = await fetch("https://api.adviceslip.com/advice");
    const data = await response.json();
    displayAdvice(data.slip.advice);
    showAlert("boredResult", "Совет получен!", "success");
  } catch (error) {
    showAlert("boredResult", "Ошибка: " + error.message, "error");
  }
  hideLoading("boredLoading");
}

async function getJoke() {
  showLoading("boredLoading");
  try {
    const response = await fetch(
      "https://official-joke-api.appspot.com/random_joke",
    );
    const data = await response.json();
    displayJoke(data.setup, data.punchline);
    showAlert("boredResult", "Шутка получена!", "success");
  } catch (error) {
    showAlert("boredResult", "Ошибка: " + error.message, "error");
  }
  hideLoading("boredLoading");
}

const categoryTranslations = {
  beauty: "Красота и здоровье",
  fragrances: "Парфюмерия",
  furniture: "Мебель",
  groceries: "Продукты",
  "home-decoration": "Декор",
  "kitchen-accessories": "Кухонные принадлежности",
  laptops: "Ноутбуки",
  "mens-shirts": "Мужские рубашки",
  "mens-shoes": "Мужская обувь",
  "mens-watches": "Мужские часы",
  "mobile-accessories": "Аксессуары для телефонов",
  motorcycle: "Мотоциклы",
  "skin-care": "Уход за кожей",
  smartphones: "Смартфоны",
  "sports-accessories": "Спорттовары",
  sunglasses: "Солнцезащитные очки",
  tablets: "Планшеты",
  tops: "Верхняя одежда",
  vehicle: "Транспорт",
  "womens-bags": "Женские сумки",
  "womens-dresses": "Женские платья",
  "womens-jewellery": "Женские украшения",
  "womens-shoes": "Женская обувь",
  "womens-watches": "Женские часы",
};

function displayProducts(products) {
  const container = document.getElementById("productsResult");
  const favs = JSON.parse(localStorage.getItem("favorites") || "[]");

  let productsHTML = '<h2>Товары:</h2><div class="grid">';

  products.forEach((product) => {
    const categoryRu =
      categoryTranslations[product.category] || product.category;
    const isFav = favs.includes(product.id);

    productsHTML +=
      '<div class="product-card">' +
      '<button onclick="toggleFavorite(' +
      product.id +
      ')" class="fav-btn">' +
      (isFav ? "Удалить из избранного" : "Добавить в избранное") +
      "</button>" +
      '<div class="product-thumb">' +
      (product.thumbnail
        ? '<img src="' +
          product.thumbnail +
          '" alt="' +
          product.title +
          "\" onerror=\"this.style.display='none'; this.parentElement.innerHTML='<div class=\\'no-image\\'>📦</div>'\">"
        : '<div class="no-image">📦</div>') +
      "</div>" +
      '<div class="info">' +
      "<h3>" +
      product.title +
      "</h3>" +
      '<p class="price">$' +
      product.price +
      "</p>" +
      "<p><strong>Категория:</strong> " +
      categoryRu +
      "</p>" +
      "<p><strong>Бренд:</strong> " +
      (product.brand || "—") +
      "</p>" +
      "<p><strong>Рейтинг:</strong> " +
      product.rating +
      "</p>" +
      "<p><strong>В наличии:</strong> " +
      product.stock +
      " шт.</p>" +
      "</div>" +
      "</div>";
  });

  productsHTML += "</div>";
  container.innerHTML = productsHTML;
}

function displayProduct(product) {
  const container = document.getElementById("productsResult");
  const categoryRu = categoryTranslations[product.category] || product.category;
  const isFav = isFavorite(product.id);

  container.innerHTML =
    '<div class="card" style="max-width: 700px;">' +
    '<button onclick="toggleFavorite(' +
    product.id +
    ')" class="fav-btn" style="width: auto; display: inline-block; margin-bottom: 1rem;">' +
    (isFav ? "Удалить из избранного" : "Добавить в избранное") +
    "</button>" +
    "<h3>" +
    product.title +
    "</h3>" +
    "<p><strong>ID:</strong> " +
    product.id +
    "</p>" +
    "<p><strong>Цена:</strong> $" +
    product.price +
    "</p>" +
    "<p><strong>Описание:</strong> " +
    product.description +
    "</p>" +
    "<p><strong>Категория:</strong> " +
    categoryRu +
    "</p>" +
    "<p><strong>Бренд:</strong> " +
    product.brand +
    "</p>" +
    "<p><strong>Рейтинг:</strong> " +
    product.rating +
    "</p>" +
    "<p><strong>В наличии:</strong> " +
    product.stock +
    " шт.</p>" +
    (product.thumbnail
      ? '<img src="' +
        product.thumbnail +
        '" alt="' +
        product.title +
        '" onerror="this.style.display=\'none\'" style="margin-top: 1rem; max-width: 100%; border-radius: 10px;">'
      : "") +
    "</div>";
}

function displayCatFact(fact) {
  const container = document.getElementById("catfactsResult");
  container.innerHTML =
    '<div class="card">' +
    "<h3>Факт о кошках</h3>" +
    "<p>" +
    fact +
    "</p>" +
    "</div>";
}

function displayMultipleCatFacts(facts) {
  const container = document.getElementById("catfactsResult");

  if (!facts || !Array.isArray(facts) || facts.length === 0) {
    container.innerHTML =
      '<div class="alert alert-error">Не удалось получить факты. Попробуйте позже.</div>';
    return;
  }

  container.innerHTML = "<h2>Факты о кошках:</h2>";

  facts.forEach((item, index) => {
    container.innerHTML +=
      '<div class="card">' +
      "<p><strong>#" +
      (index + 1) +
      ":</strong> " +
      item.fact +
      "</p>" +
      "</div>";
  });
}

function displayAdvice(advice) {
  const container = document.getElementById("boredResult");
  container.innerHTML =
    '<div class="card">' +
    "<h3>Совет дня</h3>" +
    "<p>" +
    advice +
    "</p>" +
    "</div>";
}

function displayJoke(setup, punchline) {
  const container = document.getElementById("boredResult");
  container.innerHTML =
    '<div class="card">' +
    "<h3>Шутка</h3>" +
    "<p><strong>" +
    setup +
    "</strong></p>" +
    '<p style="color: #667eea; font-weight: bold; margin-top: 10px;">' +
    punchline +
    "</p>" +
    "</div>";
}

function showLoading(id) {
  const loading = document.getElementById(id);
  if (loading) loading.classList.remove("hidden");
}

function hideLoading(id) {
  const loading = document.getElementById(id);
  if (loading) loading.classList.add("hidden");
}

function showAlert(containerId, message, type) {
  const container = document.getElementById(containerId);

  const existingAlerts = container.querySelectorAll(".alert");
  existingAlerts.forEach((alert) => alert.remove());

  const alertDiv = document.createElement("div");
  alertDiv.className = "alert alert-" + type;
  alertDiv.innerHTML = message;

  container.insertBefore(alertDiv, container.firstChild);

  setTimeout(() => {
    if (alertDiv.parentNode) {
      alertDiv.remove();
    }
  }, 5000);
}
