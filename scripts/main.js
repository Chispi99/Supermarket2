import { ProductDatabase } from "./database/ProductDatabase.js";
import { HeaderView } from "./views/HeaderView.js";
import { ProductView } from "./views/ProductView.js";

fetch("Data/products.json")
  .then(response => response.json())
  .then(data => {
    ProductDatabase.setData(data);
  });

class Main {
  constructor() {
    this.categories = ProductDatabase.getData();
    this.productView = new ProductView();

    this.headerView = new HeaderView(
      this.categories,
      this.showCategory.bind(this)
    );

    this.headerView.render();
    this.showCategory("Home");
  }

  showCategory(categoryName) {
    if (categoryName === "Home") {
      const destacados = [];

      this.categories.forEach(category => {
        category.products.forEach(product => {
          if (product.destacado) {
            destacados.push(product);
          }
        });
      });

      this.productView.render("Productos destacados", destacados);
    } else {
      const category = this.categories.find(
        c => c.name === categoryName
      );

      this.productView.render(category.name, category.products);
    }
  }
}

new Main();