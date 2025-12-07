export const cart = [];

export function addToCart(productId){
let matchingItem;
         
cart.forEach(cartItem => {
            if(cartItem.productId === productId /*data attriubtes writing by using kebab case in html codes, but here we use camel case*/){
                    matchingItem = cartItem; 
            }

       });
        
       if(matchingItem){
        matchingItem.quantity +=1;
       }
       else{
         cart.push({
        productId: productId,
        quantity: 1
       });
       }
}
