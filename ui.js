export function renderProducts(list, container) {
  if (list.length === 0) {
    container.innerHTML = '<p class="empty">Товары не найдены</p>';
    return;
  }
  container.innerHTML = list
    .map(p => `
      <div class="card">
        <h3>${p.name}</h3>
        <p class="category">${p.category}</p>
        <p class="price">${p.price} ₽</p>
      </div>`)
    .join("");
}

export function fillCategories(select, products) {
  const categories = ["Все", ...new Set(products.map(p => p.category))];
  select.innerHTML = categories
    .map(c => `<option value="${c}">${c}</option>`)
    .join("");
}
