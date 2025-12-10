import {cart, removeFromCart, updateDeliveryOption} from '../../data/cart.js';//this syntax name is name export
import { products, getProduct } from '../../data/products.js';
import { formatCurrency } from '../utils/money.js';
import{hello} from 'https://unpkg.com/supersimpledev@1.0.1/hello.esm.js';
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js'; //without {} syntax name is defaut export. we can use it when we only want to export 1 thing. Each file can only   have 1 default export. İn this exapmle dayjs libraries only export one thing and thi is dayjs function 

import {deliveryOptions, getDeliveryOption} from '../../data/deliveryOptions.js';
import { renderPaymentSummary } from './paymentSummary.js';
hello();




const today = dayjs(); //bugünün değerini getiren foksiyon 
const deliveryDate = today.add(7,'days');  //ilk parametre kaç ney ekleyeceğini ikini parametre ise ne ekleyeceğini belirler  
console.log(deliveryDate.format('dddd, MMMM, D'));//format() ilgili tarihi istenen formatta getirmeye yarar


export function renderOrderSummary(){

          let cartSummaryHtml='';

          cart.forEach((cartItem)=>{

              const productId = cartItem.productId;
              
              const  matchingProduct = getProduct(productId);
              
            

                
              //hesaplanan tarih ile ürünün üstünde yazan tarihin eşleştirilmesi
              
              const deliveryOptionId=cartItem.deliveryOptionId;
                

              const deliveryOption = getDeliveryOption(deliveryOptionId);

              const toDay = dayjs();
              deliveryOption.deliveryDays
              //deliveryOption.deliveryDays
              const deliveryDate= toDay.add(deliveryOption.deliveryDays,'days');
              const dateString = deliveryDate.format('dddd,MMMM D');

              //console.log(matchingProduct);

              cartSummaryHtml+=` <div class="cart-item-container 
              js-cart-item-container
              js-cart-item-container-${matchingProduct.id}">
                      <div class="delivery-date">
                        Delivery date: ${dateString}
                      </div>

                      <div class="cart-item-details-grid">
                        <img class="product-image"
                          src="${matchingProduct.image}">

                        <div class="cart-item-details">
                          <div class="product-name">
                            ${matchingProduct.name}
                          </div>
                          <div class="product-price">
                            $${formatCurrency(matchingProduct.priceCents)}
                          </div>
                          <div class="product-quantity js-product-quantity-${matchingProduct.id}">
                            <span>
                              Quantity: <span class="quantity-label">${cartItem.quantity}</span>
                            </span>
                            <span class="update-quantity-link link-primary">
                              Update
                            </span>
                            <span class="delete-quantity-link link-primary js-delete-link 
                            js-delete-link-${matchingProduct.id}" 
                            data-product-id="${matchingProduct.id}">
                              Delete
                            </span>
                          </div>
                        </div>

                        <div class="delivery-options">
                          <div class="delivery-options-title">
                            Choose a delivery option:
                          </div>
                          ${deliveryOptionsHTML(matchingProduct, cartItem)}
                          </div>
                      </div>
                    </div>` ;

          });

          function deliveryOptionsHTML(matchingProduct, cartItem){

          let deliveryHtml='';

          deliveryOptions.forEach((deliveryOption)=>{
            const toDay = dayjs();
            const deliveryDate= today.add(deliveryOption.deliveryDays,'days');
            const dateString = deliveryDate.format('dddd,MMMM D');

            const stringPrice = deliveryOption.priceCents===0 ?'Free': `$${formatCurrency(deliveryOption.priceCents)} - `;

            const isChecked = deliveryOption.id === cartItem.deliveryOptionId;




            deliveryHtml += 
            `
                <div class="delivery-option js-delivery-option"
                data-product-Id="${matchingProduct.id}"
                data-delivery-Option-Id="${deliveryOption.id}">
                              <input type="radio"
                              ${isChecked ? 'checked' : ''}
                                class="delivery-option-input"
                                name="delivery-option-${matchingProduct.id}">
                              <div>
                                <div class="delivery-option-date">
                                ${dateString}
                                </div>
                                <div class="delivery-option-price">
                                  ${stringPrice} Shipping
                                </div>
                              </div>
                            </div>
              
              `               
              });
              return deliveryHtml;
          }

          //console.log(cartSummaryHtml);

          document.querySelector('.js-order-summary').innerHTML = cartSummaryHtml;

          document.querySelectorAll('.js-delete-link')
          .forEach((link)=>{

          link.addEventListener('click', ()=>{
              const productId = link.dataset.productId;   
              
              //console.log(productId);
              
              removeFromCart(productId);
              
              //console.log(cart);
              
              //update html after delete operation
              
              const container = document.querySelector(`.js-cart-item-container-${productId}`);
              console.log(container);
              container.remove();
              renderPaymentSummary();//update amount of price for each remove operation.
          });
          });


          document.querySelectorAll('.js-delivery-option').forEach((element)=>{

            element.addEventListener('click',() => {

              const {productId, deliveryOptionId} = element.dataset
              
              updateDeliveryOption(productId, deliveryOptionId);
              renderOrderSummary();
              renderPaymentSummary();
            });
          });

}

