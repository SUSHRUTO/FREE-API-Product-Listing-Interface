# 🛒 ShopEasy – Product Listing Interface (FreeAPI)

A professional e-commerce-style product listing interface built using **HTML, Tailwind CSS, and Vanilla JavaScript**.
This project integrates the FreeAPI Products endpoint and enhances it with curated data to deliver a consistent and realistic shopping UI.

---

## 🚀 Live Demo

👉 (Add your deployed link from Vercel / Netlify)

---

## 📂 GitHub Repository

👉 (Add your GitHub repo link here)

---

## 📌 Features

* 🛒 Dynamic product listing using FreeAPI
* 💻 Electronics products fetched from API
* 👕 Fashion products added for balanced catalog
* 🖼️ Robust image handling (no broken images)
* 💰 Realistic pricing (converted & adjusted)
* 🔍 Category filtering (All / Electronics / Fashion)
* ⚡ Loading state indicator
* 📱 Fully responsive grid layout
* 🎨 Clean and professional UI using Tailwind CSS

---

## 🛠️ Tech Stack

* HTML5
* Tailwind CSS (CDN)
* Vanilla JavaScript (ES6)
* FreeAPI (Products Endpoint)

---

## 🔗 API Used

```bash
https://api.freeapi.app/api/v1/public/randomproducts
```

---

## ⚙️ How It Works

1. Fetches product data using `fetch()` from FreeAPI
2. Processes API response safely using optional chaining
3. Enhances product data:

   * Converts prices to INR
   * Adds fallback images for missing data
4. Merges:

   * API-based electronics
   * Curated fashion products
5. Dynamically renders product cards in a responsive grid

---

## ⚠️ Challenges Faced

* API returned incomplete or missing image data
* Product categories were not clearly defined
* Random product distribution (mostly electronics)
* Some image URLs were invalid or empty

---

## ✅ Solutions Implemented

* Implemented **category-based fallback images** (phones, laptops, etc.)
* Added curated fashion dataset for balance
* Used safe data access (`?.`) to prevent runtime errors
* Ensured UI never breaks (no empty or undefined fields)
* Converted and normalized pricing for realism

---

## 🧪 How to Run Locally

1. Clone the repository:

```bash
git clone <your-repo-link>
```

2. Open the folder

3. Run using **Live Server** in Visual Studio Code
   OR open `index.html` in browser

---

## 🎯 Expected Output

* Clean e-commerce UI
* Product cards with image, title, price, rating
* Working category filters
* No broken images or blank UI

---

## 💡 Learning Outcomes

* Working with real-world APIs
* Handling inconsistent backend data
* DOM manipulation and dynamic rendering
* Building responsive layouts using Tailwind CSS
* Implementing fallback strategies for better UX

---

## 🚀 Future Improvements

* 🔍 Search functionality
* 🛒 Add to cart (localStorage)
* ❤️ Wishlist feature
* 📦 Product details page
* ⚛️ Convert to React

---

## 👨‍💻 Author

**Sushruto**

---

## ⭐ Acknowledgement

Project built as part of **Web Dev Cohort 2026** using FreeAPI.
