const products = [
    { name: "Джинсы", price: 3000, category: "Джинсы", img: "jeans.PNG" },
    { name: "Футболка", price: 1500, category: "Футболка", img: "tshirt.PNG"},
    { name: "Кофта", price: 2000, category: "Кофта", img: "sweater.PNG" }
];
const productList = document.getElementById('productList');
const searchInput = document.getElementById('searchInput');
const priceFrom = document.getElementById('priceFrom');
const priceTo = document.getElementById('priceTo')
const applyFilter = document.getElementById('applyFilter')
const checkboxes = document.querySelectorAll('.cat');

function showProducts(items) {
    productList.innerHTML = '';

    if (items.lenght === 0) {
        productList.innerHTML = '<p>Ничего не найдено</p>';
        return;
    }
    items.forEach(item => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
        <div class="card-img">
        <img src="${item.img}" alt="${item.name}">
        </div>
        <div class="card-title">${item.name}</div>
        <div class="card-price">${item.price}p</div>
        `;
        productList.appendChild(card);
    });
}