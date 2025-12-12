// import { products } from "./products.js";

//sepete eklenen ürünleri burada böyle tutarak ve product.js'deki listeyi kuulanıp bu ürünlerin diğer detaylarını da erişibiliyoruz 

export let cart ;

loadFromStorage();



export function loadFromStorage(){
cart = JSON.parse(localStorage.getItem('cart'));


if(!cart){
  cart = [{
   productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
   quantity:2,
   deliveryOptionId:'1'
},
{
    productId:'15b6fc6f-327a-4ec4-896f-486349e85a3d',
    quantity:1,
    deliveryOptionId:'2'
}];
}

}

function saveToStorage(){
  localStorage.setItem('cart',JSON.stringify(cart))//set item just store string
}

export function addToCart(productId){
let matchingItem;
         
cart.forEach(cartItem => {
            if(cartItem.productId === productId /*data attriubtes writing by using kebab case in html codes, but here we use camel case*/){
                    matchingItem = cartItem; 
            }

       });
        
       if(matchingItem){
         matchingItem.quantity += 1;
       }
       else{
         cart.push({
         productId: productId,
         quantity: 1,
         deliveryOptionId:'1'
       });
       }
       saveToStorage();
}

export function removeFromCart(productId){
const newCart  = [];

cart.forEach((cartItem)=>{
if(cartItem.productId !== productId){
  newCart.push(cartItem);
}


});

cart = newCart;
saveToStorage();
}


export function updateDeliveryOption(productId, deliveryOptionId){
    let matchingItem;
            
    cart.forEach(cartItem => {
                if(cartItem.productId === productId /*data attriubtes writing by using kebab case in html codes, but here we use camel case*/){
                        matchingItem = cartItem; 
                }

          });

          matchingItem.deliveryOptionId = deliveryOptionId;
          saveToStorage();
}

export function loadCart(fun)// the fun can be any function such as a specific function, arrow function ect.
{
 
  //it provide to make a request to backend 
  const xhr = new XMLHttpRequest()//this method is asynchronous
  
  xhr.addEventListener('load', ()=>{
   console.log(xhr.response);
  
    
    fun();
});

  xhr.open('Get', 'https://supersimplebackend.dev/cart');// first parametres type of request, second parametre is url.
  xhr.send();
}
