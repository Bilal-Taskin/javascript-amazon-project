import { renderOrderSummary } from "./checkout/orderSummary.js";
import { renderPaymentSummary } from "./checkout/paymentSummary.js";
import { loadProducts } from "../data/products.js";
//import '../data/cart-class.js';
//import '../data/backend-practice.js ';

// this is also call back strategy which is we explained in product.js file. Just we use short cut(arrow function, anynmous function) in this code.
loadProducts(()=>{
    renderOrderSummary();
    renderPaymentSummary();
});
