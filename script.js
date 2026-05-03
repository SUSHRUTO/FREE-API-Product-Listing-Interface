const API_URL = "https://api.freeapi.app/api/v1/public/randomproducts";

const container = document.getElementById("product-container");
const loadingText = document.getElementById("loading");

let allProducts = [];

// 🔥 CLEAN FASHION DATA (MEN/NEUTRAL)
const fashionProducts = [
  {
    title: "Men's Cotton Casual Shirt",
    price: 1499,
    category: "fashion",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
  },
  {
    title: "Denim Jacket",
    price: 2499,
    category: "fashion",
    image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b"
  },
  {
    title: "Sports Sneakers",
    price: 2999,
    category: "fashion",
    image: "https://images.unsplash.com/photo-1528701800489-20be3c48b6f8"
  },
  {
    title: "Men's Hoodie Sweatshirt",
    price: 1999,
    category: "fashion",
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf"
  }
];

// LOAD PRODUCTS
async function loadProducts() {
  try {
    container.innerHTML = "";
    loadingText.classList.remove("hidden");

    const res = await fetch(API_URL);
    const result = await res.json();

    loadingText.classList.add("hidden");

    let products = result?.data?.data || [];

    // 🔥 FIX ELECTRONICS
    const electronics = products.map(p => ({
      title: p.title || "Electronic Item",
      price: Math.floor((p.price || 50) * 83),
      category: "electronics",
      image: getImage(p)
    }));

    // MERGE
    allProducts = [...electronics, ...fashionProducts];

    displayProducts(allProducts);

  } catch (error) {
    console.error(error);
    loadingText.innerText = "Failed to load products";
  }
}

// IMAGE FIX FUNCTION
function getImage(product) {
  const img =
    (Array.isArray(product.images) && product.images[0]) ||
    product.thumbnail;

  if (img) return img;

  const title = (product.title || "").toLowerCase();

  if (title.includes("iphone") || title.includes("phone")) {
    return "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9";
  }

  if (title.includes("laptop")) {
    return "https://images.unsplash.com/photo-1517336714731-489689fd1ca8";
  }

  return "https://via.placeholder.com/300x200?text=Product";
}

// DISPLAY
function displayProducts(products) {
  container.innerHTML = "";

  products.forEach(product => {
    container.appendChild(createCard(product));
  });
}

// CARD
function createCard(product) {
  const div = document.createElement("div");

  div.className =
    "bg-white rounded-xl shadow hover:shadow-xl transition overflow-hidden";

  div.innerHTML = `
    <div class="relative">
      <img src="${product.image}" 
           class="w-full h-48 object-cover"
           onerror="this.src='https://via.placeholder.com/300x200'">

      <span class="absolute top-2 left-2 bg-green-500 text-white text-xs px-2 py-1 rounded">
        ${product.category}
      </span>
    </div>

    <div class="p-4">

      <h2 class="text-sm font-semibold line-clamp-2">${product.title}</h2>

      <p class="text-green-600 font-bold mt-2 text-lg">
        ₹ ${product.price}
      </p>

      <p class="text-yellow-500 text-sm">
        ⭐ ${Math.floor(Math.random() * 2 + 3)}
      </p>

      <button class="mt-3 w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded">
        Add to Cart
      </button>

    </div>
  `;

  return div;
}

// FILTER
function filterProducts(category) {
  if (category === "all") {
    displayProducts(allProducts);
  } else {
    const filtered = allProducts.filter(p => p.category === category);
    displayProducts(filtered);
  }
}

// AUTO LOAD
loadProducts();