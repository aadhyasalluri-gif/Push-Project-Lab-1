const products = [
    {
        id:1,
        name:"T-Shirt",
        price:20,
        image:"https://via.placeholder.com/200"
    },
    {
        id:2,
        name:"Shoes",
        price:50,
        image:"https://via.placeholder.com/200"
    },
    {
        id:3,
        name:"Watch",
        price:80,
        image:"https://via.placeholder.com/200"
    }
];

const productContainer = document.getElementById("products");
const cartItems = document.getElementById("cartItems");
const total = document.getElementById("total");

let cart = [];

function displayProducts(){
    products.forEach(product=>{
        productContainer.innerHTML += `
        <div class="card">
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>£${product.price}</p>
            <button onclick="addToCart(${product.id})">Add to Cart</button>
        </div>
        `;
    });
}

function addToCart(id){
    const product = products.find(item => item.id === id);
    cart.push(product);
    updateCart();
}

function updateCart(){
    cartItems.innerHTML = "";
    let sum = 0;

    cart.forEach(item=>{
        sum += item.price;

        cartItems.innerHTML += `
        <li>${item.name} - £${item.price}</li>
        `;
    });

    total.textContent = sum;
}

displayProducts();