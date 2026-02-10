import { Product } from "../clases/Product.js";
import { ProductCategory } from "../clases/ProductCategory.js";

export class ProductDatabase {
  static getData() {
    return [
      new ProductCategory("Panadería", [
        new Product(
          "Pan",
          0.7,
          "Pan recién hecho",
          "Panadería",
          true
        ),
        new Product(
          "Empanada",
          3,
          "Empanada de atún",
          "Panadería"
        )
      ]),
      new ProductCategory("Bebidas", [
        new Product(
          "Agua",
          0.8,
          "Botella de agua",
          "Bebidas",
          true
        ),
        new Product(
          "Cerveza",
          1,
          "Cerveza fría",
          "Bebidas"
        )
      ])
    ];
  }
}