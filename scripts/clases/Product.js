export class Product {
  constructor(name, price, description, category, destacado = false) {
    this.name = name;
    this.price = price;
    this.description = description;
    this.category = category;
    this.destacado = destacado;
  }
}