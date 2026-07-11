let products = [

{
name:"Gaming Laptop",
price:65000,
category:"Electronics",
image:"https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=500&q=80"
},

{
name:"Smart Watch",
price:5000,
category:"Electronics",
image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80"
},

{
name:"Premium Headphone",
price:3000,
category:"Electronics",
image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=80"
},

{
name:"Programming Book",
price:900,
category:"Books",
image:"https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=500&q=80"
},

{
name:"Fashion T-Shirt",
price:1200,
category:"Fashion",
image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=500&q=80"
},

{
name:"Smart Phone",
price:25000,
category:"Electronics",
image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=500&q=80"
}

];



let cart=[];



function loadProducts(){


let container=document.getElementById("productContainer");


container.innerHTML="";


products.forEach(product=>{


container.innerHTML += `


<div class="product">


<img src="${product.image}" 
alt="${product.name}">


<h3>${product.name}</h3>


<p class="category">
${product.category}
</p>


<h2 class="price">
₹${product.price}
</h2>


<div class="rating">
★★★★★
</div>



<button onclick="addCart('${product.name}',${product.price})">

Add To Cart 🛒

</button>


</div>


`;


});


}





function addCart(name,price){


cart.push({

name:name,
price:price

});


showCart();


}





function showCart(){


let cartBox=document.getElementById("cartItems");


cartBox.innerHTML="";


let total=0;



cart.forEach(item=>{


cartBox.innerHTML +=`

<p>
${item.name} - ₹${item.price}
</p>

`;


total+=item.price;


});



document.getElementById("cartTotal").innerHTML=

"Total Amount : ₹"+total;



}






function placeOrder(){


if(cart.length===0){

alert("Cart is empty");

return;

}


let customer=document.getElementById("customer").value;



if(customer===""){

alert("Enter customer name");

return;

}



alert(

"Order Confirmed 🎉\nThank you "+customer

);



cart=[];

showCart();


}




loadProducts();