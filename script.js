let cart = [];
let total = 0;

function addToCart(name, price){

    cart.push({
        name:name,
        price:price
    });

    total += price;

    displayCart();
}

function displayCart(){

    const cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    cart.forEach((item,index)=>{

        const li = document.createElement("li");

        li.innerHTML = `
            ${item.name} - ₹${item.price}
            <button onclick="removeItem(${index})">Remove</button>
        `;

        cartItems.appendChild(li);
    });

    document.getElementById("total").innerText = total;
}

function removeItem(index){

    total -= cart[index].price;

    cart.splice(index,1);

    displayCart();
}

function checkout(){

    if(cart.length===0){
        alert("Cart is empty!");
        return;
    }

    alert("Order Placed Successfully!");

    cart = [];
    total = 0;

    displayCart();
}