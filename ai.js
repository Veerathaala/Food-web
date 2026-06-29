// 🟢 Login Modal Functions
function openLogin() {
    document.getElementById("loginModal").style.display = "block";
}

function closeLogin() {
    document.getElementById("loginModal").style.display = "none";
}

function validateLogin() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username === "admin" && password === "password123") {
        alert("✅ Login Successful!");
        closeLogin();
    } else {
        alert("❌ Invalid credentials. Try again!");
    }
}

// 🟢 Food Ordering Functions
let order = [];
let totalPrice = 0;

function addToOrder(item, price) {
    order.push({ item, price });
    updateOrderSummary();
}

function updateOrderSummary() {
    const orderList = document.getElementById('order-list');
    const totalPriceElement = document.getElementById('total-price');
    
    orderList.innerHTML = '';
    totalPrice = 0;
    
    order.forEach(orderItem => {
        const listItem = document.createElement('li');
        listItem.textContent = `${orderItem.item} - RS${orderItem.price}`;
        orderList.appendChild(listItem);
        totalPrice += orderItem.price;
    });
    
    totalPriceElement.textContent = totalPrice.toFixed(2);
}

function placeOrder() {
    if (order.length === 0) {
        alert('Your order is empty!');
        return;
    }
    
    alert(`Your order has been placed! Total: RS${totalPrice.toFixed(2)}`);
    order = [];
    updateOrderSummary();
}

document.addEventListener("DOMContentLoaded", function () {
    showCategory('fast-food'); // Show Fast Food by default
});

function showCategory(categoryId) {
    // Hide all category sections
    let categories = document.querySelectorAll("main section");
    categories.forEach(category => {
        category.style.display = "none";
    });

    // Show the selected category
    let selectedCategory = document.getElementById(categoryId);
    if (selectedCategory) {
        selectedCategory.style.display = "block";
    }
}