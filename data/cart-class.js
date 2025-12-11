class Cart{
    cartItems;
    #localStorageKey;//# mean is private

    constructor(localStorageKey){
        this.localStorageKey = localStorageKey;
        this.#loadFromStorage();
        
    }


   #loadFromStorage(){
    //cart.cartItems = JSON.parse(localStorage.getItem('cart')); kullanımı yerine aşağıdaki kullanım yapılmıştır
        this.cartItems = JSON.parse(localStorage.getItem(this.#localStorageKey));


            if(!this.cartItems){
            this.cartItems = [{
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

   saveToStorage(){
    localStorage.setItem(this.#localStorageKey,JSON.stringify(this.cartItems))//set item just store string
   }

   addToCart(productId){
        let matchingItem;
                
        this.cartItems.forEach(cartItem => {
                    if(cartItem.productId === productId /*data attriubtes writing by using kebab case in html codes, but here we use camel case*/){
                            matchingItem = cartItem; 
                    }

            });
                
            if(matchingItem){
                matchingItem.quantity += 1;
            }
            else{
                this.cartItems.push({
                productId: productId,
                quantity: 1,
                deliveryOptionId:'1'
            });
            }
            this.saveToStorage();
   }

   removeFromCart(productId){
const newCart  = [];

this.cartItems.forEach((cartItem)=>{
if(cartItem.productId !== productId){
  newCart.push(cartItem);
}


});

this.cartItems = newCart;
this.saveToStorage();
   }

   updateDeliveryOption(productId, deliveryOptionId){
    let matchingItem;
            
    this.cartItems.forEach(cartItem => {
                if(cartItem.productId === productId /*data attriubtes writing by using kebab case in html codes, but here we use camel case*/){
                        matchingItem = cartItem; 
                }

          });

          matchingItem.deliveryOptionId = deliveryOptionId;
          this.saveToStorage();
   }
}

const cart = new Cart('cart-oop');
const bussinesCart = new Cart('cart-business');



console.log(cart);
console.log(bussinesCart);


console.log(bussinesCart instanceof Cart);//check the which instance is created from which class 
















