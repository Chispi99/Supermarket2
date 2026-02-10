export class ProductView {
  constructor() {
    this.main = document.getElementById("main");
  }

  render(title, products) {
    this.main.innerHTML = `<h2>${title}</h2>`;

    products.forEach(product => {
      const div = document.createElement("div");
      div.className = "product";

      div.innerHTML = `
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <strong>${product.price} €</strong>
      `;

      this.main.appendChild(div);
    });
  }
}