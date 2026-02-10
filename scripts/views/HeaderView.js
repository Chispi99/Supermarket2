export class HeaderView {
  constructor(categories, onCategoryClick) {
    this.categories = categories;
    this.onCategoryClick = onCategoryClick;
    this.header = document.getElementById("header");
  }

  render() {
    this.header.innerHTML = "";

    const homeBtn = document.createElement("button");
    homeBtn.textContent = "Home";
    homeBtn.onclick = () => this.onCategoryClick("Home");
    this.header.appendChild(homeBtn);

    this.categories.forEach(category => {
      const btn = document.createElement("button");
      btn.textContent = category.name;
      btn.onclick = () => this.onCategoryClick(category.name);
      this.header.appendChild(btn);
    });
  }
}