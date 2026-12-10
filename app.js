import { products } from "./data.js";
import { renderProducts, fillCategories } from "./ui.js";

const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");
const sortSelect = document.getElementById("sort");
const catalog = document.getElementById("catalog");

function update() {
  const text = searchInput.value.trim().toLowerCase();
  const category = categorySelect.value;
  const sort = sortSelect.value;

  const result = products
    .filter(p => p.name.toLowerCase().includes(text))
    .filter(p => category === "Все" || p.category === category)
    .sort((a, b) => (sort === "asc" ? a.price - b.price : b.price - a.price));

  renderProducts(result, catalog);
}

fillCategories(categorySelect, products);
searchInput.addEventListener("input", update);
categorySelect.addEventListener("change", update);
sortSelect.addEventListener("change", update);
update();
