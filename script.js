const products = [
    { name: "Джинсы", category: "Джинсы", price: 5000, image: "jeans.PNG" },
    { name: "Футболка", category: "Футболки", price: 2000, image: "tshirt.PNG" },
    { name: "Свитер", category: "Кофты", price: 3500, image: "sweater.PNG" }
];

function showProducts() {

    let result = products;
    let text = document.getElementById("search").value.toLowerCase();

    let from = document.getElementById("priceFrom").value;
    let to = document.getElementById("priceTo").value;

    let categories = document.querySelectorAll(".category");

    let selected = [];

    categories.forEach(function (item) {
        if (item.checked) {
            selected.push(item.value);
        }
    });

    result = result.filter(function (product) {

        return product.name.toLowerCase().includes(text) &&
            (selected.length == 0 || selected.includes(product.category)) &&
            (from == "" || product.price >= from) &&
            (to == "" || product.price <= to);
    });

    let block = document.getElementById("products");
    block.innerHTML = "";

    result.forEach(function (product) {
        block.innerHTML += `
            <div class="product">
                <img src="${product.image}">
                <h3>${product.name}</h3>
                <p>${product.price} ₽</p>
            </div>
        `;
    });

    document.getElementById("empty").style.display =
        result.length == 0 ? "block" : "none";
}

document.getElementById("search").addEventListener("input", showProducts);

document.getElementById("filterButton").addEventListener("click", showProducts);

document.querySelectorAll(".category").forEach(function (item) {
    item.addEventListener("change", showProducts);
});