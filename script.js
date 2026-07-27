let cart=[];

function addToCart(name,price){

cart.push({name,price});

updateCart();

}

function updateCart(){

let cartItems=document.getElementById("cart-items");

cartItems.innerHTML="";

let total=0;

cart.forEach((item,index)=>{

total+=item.price;

cartItems.innerHTML+=`
<li>
${item.name} - £${item.price}
<button class="remove" onclick="removeItem(${index})">Remove</button>
</li>
`;

});

document.getElementById("total").innerText=total;

document.getElementById("cart-count").innerText=cart.length;

}

function removeItem(index){

cart.splice(index,1);

updateCart();

}

function checkout(){

if(cart.length===0){

alert("Your cart is empty!");

return;

}

alert("Order placed successfully!");

cart=[];

updateCart();

}