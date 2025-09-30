let cart = [];

function addToCart(name, price) {
    cart.push({name, price});
    renderCart();
}

function renderCart() {
    const cartItems = document.getElementById('cart-items');
    cartItems.innerHTML = '';
    let total = 0;
    cart.forEach((item, index) => {
        total += item.price;
        cartItems.innerHTML += `<li>${item.name} - ${item.price} درهم <button onclick="removeItem(${index})">حذف</button></li>`;
    });
    document.getElementById('total').innerText = `المجموع: ${total} درهم`;
}

function removeItem(index) {
    cart.splice(index, 1);
    renderCart();
}

function checkout() {
    if(cart.length === 0) {
        alert("السلة فارغة!");
        return;
    }
    document.getElementById('checkout-form').style.display = 'block';
}

document.getElementById('orderForm').addEventListener('submit', function(e){
    e.preventDefault();
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const address = document.getElementById('address').value;
    const notes = document.getElementById('notes').value;

    console.log("طلب جديد:", {name, phone, address, notes, cart});

    alert("تم إرسال طلبك! سنتواصل معك لتأكيد الطلب.");
    cart = [];
    renderCart();
    document.getElementById('checkout-form').style.display = 'none';
    this.reset();
});
