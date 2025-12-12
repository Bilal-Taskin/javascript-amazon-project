import { renderOrderSummary } from "./checkout/orderSummary.js";
import { renderPaymentSummary } from "./checkout/paymentSummary.js";
import { loadProducts, loadProductsFetch } from "../data/products.js";
import { loadCart } from "../data/cart.js";
//import '../data/cart-class.js';
//import '../data/backend-practice.js ';



/* async function loadPage is short cut of this function
function loadPage(){
    return new Promise((resolve)=>{
        console.log('load page');
        resolve();
    })
}
*/

//asyn makes a function return a promise. Whats is the point of this feature? Async let us use await. Await let us wait for a promises to finish, before going to the next line.
async function loadPage(){
    

    await loadProductsFetch();//await let us write async code like normal code. We can use await only in async function 
     
    await new Promise((resolve)=>{
       loadCart(()=>{
       resolve();
        });
    });

     renderOrderSummary();
     renderPaymentSummary(); 

    

}
loadPage();


/*
// we can run  multiple promisesat the same time. Promise.all() let us run multiple promises at the same time and wait for all of them to finish. It is going to way all of this promises be finish before going to the next step.

Promise.all([
   loadProductsFetch(),
    new Promise((resolve)=>{
       loadCart(()=>{
       resolve();
    });  
})

]).then((values)=>{
    console.log(values)
    renderOrderSummary();
    renderPaymentSummary(); 
});
*/


/*  
//when we generate a promise it run this inner function immediately.
new Promise((resolve)=>{//resolve is very similar function with done so it is control when to go to next step
    console.log('start promise');
    loadProducts(()=>{
        console.log('finish promise')
        resolve('value1');
    });  

}).then((value)=>{// value = value1 : so this let us share a values between two steps of a promise
        console.log(value) 
        return new Promise((resolve)=>{ 
        loadCart(()=>{
            resolve();
        }); 
    });
    
}).then(()=>{
    renderOrderSummary();
    renderPaymentSummary(); 
});
    
//as you can see here promises help to code flat avoid too much nesting. So thats why we recommended promises instead of call back

*/
    


/*
// this is also called 'call back' strategy which is we explained in product.js file. Just we use short cut(arrow function, anynmous function) in this code.

loadProducts(()=>{
    loadCart(()=>{

        renderOrderSummary();
        renderPaymentSummary();
    });
    
});

//the structure cause of a lot of nested codes. To solving this problem we use promises
*/



