// Product Data with Local Images & NPR Currency

const products = [

{
id:1,
name:"Red Velvet Layer Cake",
price:1500,
desc:"Classic red velvet layered with rich cream cheese frosting.",
category:"cakes",
image:"images/redvelvetcake.webp"
},

{
id:2,
name:"Butter Croissants",
price:180,
desc:"Flaky, golden, traditional French butter croissants.",
category:"pastries",
image:"images/croissant.jpg"
},

{
id:3,
name:"Pink Vanilla Cupcake",
price:150,
desc:"Soft vanilla sponge topped with fluffy strawberry buttercream.",
category:"cupcakes",
image:"images/cupcake.jpg"
},

{
id:4,
name:"Chocolate Macarons (Pair)",
price:300,
desc:"Crisp almond shells filled with rich dark chocolate ganache.",
category:"pastries",
image:"images/macaroon.jfif"
},

{
id:5,
name:"Assorted Cake Pops",
price:120,
desc:"Delicious cake bites dipped in chocolate and colorful sprinkles.",
category:"cakes",
image:"images/Cakesicle1.jpg"
},

{
id:6,
name:"Classic Tiramisu Slice",
price:450,
desc:"Espresso-soaked ladyfingers layered with creamy mascarpone.",
category:"pastries",
image:"images/tiramisu.jfif"
}

];


let cart=[];



// Navigation

function showSection(sectionId){

const section=document.getElementById(sectionId);

if(!section) return;


document.querySelectorAll("section")
.forEach(s=>s.classList.remove("active"));


section.classList.add("active");

window.scrollTo(0,0);

}





// Render Products

function renderProducts(){


const featuredContainer=
document.getElementById("featured-products");


const allContainer=
document.getElementById("all-products");



const productHTML=(p)=>`

<div class="card">

<img src="${p.image}" alt="${p.name}">

<div class="card-body">

<h3>${p.name}</h3>

<p>${p.desc}</p>


<div class="price">
Rs. ${p.price.toLocaleString("en-IN")}
</div>


<button class="btn-action"
onclick="addToCart(${p.id})">

Add to Cart

</button>


</div>

</div>

`;



if(featuredContainer){

featuredContainer.innerHTML=
products.slice(0,3)
.map(productHTML)
.join("");

}



if(allContainer){

allContainer.innerHTML=
products.map(productHTML)
.join("");

}


}





// Cart

function addToCart(id){


const product=
products.find(p=>p.id===id);


if(!product)return;


cart.push(product);

updateCartUI();


alert(product.name+" added to cart!");

}




function removeFromCart(index){

cart.splice(index,1);

updateCartUI();

}





function updateCartUI(){


const count=
document.getElementById("cart-count");


const cartList=
document.getElementById("cart-items-list");


const totalSpan=
document.getElementById("cart-total");



if(count){

count.innerText=cart.length;

}



if(!cartList || !totalSpan)return;



if(cart.length===0){


cartList.innerHTML=
"<p>Your cart is empty.</p>";


totalSpan.innerText="0.00";


const checkout=
document.getElementById("checkout-btn");


if(checkout)
checkout.style.display="none";


return;

}




const checkout=
document.getElementById("checkout-btn");


if(checkout)
checkout.style.display="inline-block";



let total=0;



cartList.innerHTML=
cart.map((item,index)=>{


total+=item.price;


return `

<div class="cart-item">

<div>

<strong>${item.name}</strong>

<div>
Rs. ${item.price.toLocaleString("en-IN")}
</div>

</div>


<button onclick="removeFromCart(${index})"
style="
background:#ff4d4d;
color:white;
border:none;
padding:.3rem .6rem;
border-radius:4px;
cursor:pointer;
">

Remove

</button>


</div>

`;

}).join("");



totalSpan.innerText=
total.toLocaleString("en-IN");


}





// Authentication


function checkAuth(){


const user=
localStorage.getItem("bakery_user");


const authBtn=
document.getElementById("auth-btn");



if(!authBtn)return;



if(user){

authBtn.innerText=
`Logout (${user})`;

}

else{

authBtn.innerText="Login";

}


}





function handleAuthClick(){


const user=
localStorage.getItem("bakery_user");



if(user){


localStorage.removeItem("bakery_user");

alert("Logged out successfully");


checkAuth();


}

else{


window.location.href="login.html";


}


}




function handleLogin(e){


e.preventDefault();


const username=
document.getElementById("username-input").value;



localStorage.setItem(
"bakery_user",
username
);



alert(
`Welcome, ${username}!`
);



window.location.href="index.html";


}





// Checkout


function processOrder(e){


e.preventDefault();



if(cart.length===0){

alert("Your cart is empty!");

return;

}



alert(
"Order placed successfully! Thank you for buying from Lallan Top Bakery."
);



cart=[];


updateCartUI();


showSection("home");


}





// Dark Mode


function toggleDarkMode(){


const html=
document.documentElement;


const current=
html.getAttribute("data-theme");


html.setAttribute(
"data-theme",
current==="dark"?"light":"dark"
);


}





// Start Website

renderProducts();

updateCartUI();

checkAuth();
