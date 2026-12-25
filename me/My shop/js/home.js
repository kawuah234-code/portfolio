document.addEventListener("DOMContentLoaded", () => {
  const featured = document.getElementById("featured-grid");
  featured.innerHTML = PRODUCTS.filter(p => p.featured).slice(0, 4).map(productCard).join("");

 
  const CATEGORY_IMAGES = {
  "Cables": "images/p1.jpg",
  "Network devices": "images/n1.jpg",
  "Accessories": "images/a1.jpg",
  "Tools": "images/tool.jpg"

  };

  const cats = document.getElementById("category-grid");
  cats.innerHTML = CATEGORIES.map(cat => {
    const sample = PRODUCTS.find(p => p.category === cat);
    const count = PRODUCTS.filter(p => p.category === cat).length;
    const img = CATEGORY_IMAGES[cat];
    return `
      <a class="category" href="shop.html?category=${encodeURIComponent(cat)}" style="--h:${sample.hue}">
        ${img ? `<img class="category-img" src="${img}" alt="">` : ""}
        <span class="category-name">${cat}</span>
        <span class="category-count">${count} items</span>
      </a>`;
  }).join("");
});