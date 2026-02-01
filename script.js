const products = [
  // Electronics
  { name: "Smartphone", price: 20000, rating: 4.5, category: "electronics" },
  { name: "Laptop", price: 55000, rating: 4.7, category: "electronics" },
  { name: "Headphones", price: 2500, rating: 4.3, category: "electronics" },
  { name: "Smart Watch", price: 3500, rating: 4.1, category: "electronics" },
  { name: "Bluetooth Speaker", price: 1800, rating: 4.2, category: "electronics" },
  { name: "Keyboard", price: 1200, rating: 4.0, category: "electronics" },
  { name: "Mouse", price: 800, rating: 3.9, category: "electronics" },

  // Clothing
  { name: "T-Shirt", price: 500, rating: 4.0, category: "clothing" },
  { name: "Jeans", price: 1300, rating: 4.3, category: "clothing" },
  { name: "Jacket", price: 2800, rating: 4.6, category: "clothing" },
  { name: "Kurti", price: 900, rating: 4.4, category: "clothing" },
  { name: "Hoodie", price: 1600, rating: 4.2, category: "clothing" },
  { name: "Cap", price: 300, rating: 3.8, category: "clothing" },
  { name: "Shoes", price: 2200, rating: 4.5, category: "clothing" },

  // Books
  { name: "JavaScript Basics", price: 450, rating: 4.4, category: "books" },
  { name: "HTML & CSS Guide", price: 400, rating: 4.3, category: "books" },
  { name: "Python for Beginners", price: 550, rating: 4.6, category: "books" },
  { name: "Data Structures", price: 650, rating: 4.7, category: "books" },
  { name: "AI Introduction", price: 700, rating: 4.5, category: "books" },
  { name: "Web Development", price: 600, rating: 4.2, category: "books" }
];

function displayProducts(list) {
  const container = document.getElementById("products");
  container.innerHTML = "";

  list.forEach(product => {
    container.innerHTML += `
      <div class="product ${product.category}">
        <h3>${product.name}</h3>
        <p><strong>₹${product.price}</strong></p>
        <p>⭐ Rating: ${product.rating}</p>
        <p>Category: ${product.category}</p>
      </div>
    `;
  });
}

function applyFilters() {
  let filtered = [...products];

  const category = document.getElementById("categoryFilter").value;
  const sort = document.getElementById("sortOption").value;

  if (category !== "all") {
    filtered = filtered.filter(p => p.category === category);
  }

  if (sort === "priceAsc") filtered.sort((a,b)=>a.price-b.price);
  if (sort === "priceDesc") filtered.sort((a,b)=>b.price-a.price);
  if (sort === "nameAsc") filtered.sort((a,b)=>a.name.localeCompare(b.name));
  if (sort === "nameDesc") filtered.sort((a,b)=>b.name.localeCompare(a.name));
  if (sort === "ratingAsc") filtered.sort((a,b)=>a.rating-b.rating);
  if (sort === "ratingDesc") filtered.sort((a,b)=>b.rating-a.rating);

  displayProducts(filtered);
}

// Initial display
displayProducts(products);
