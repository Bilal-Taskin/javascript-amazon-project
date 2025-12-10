import{addToCart, cart, loadFromStorage, updateDeliveryOption} from '../../data/cart.js';

//aşağıdaki testler yalnızca bir fonksiyonun işlevselliğini kontrol ettiği için bunlara birim est denir. Birden fazla fonksiyonu içinde barındırdan bir elemanın, örenğin bir sayfanın çalışmasını, test etmek i.in integration test kullanılır.
describe('test suite: addToCart',()=>{

    it('adds and existing product to the cart', ()=>{
        spyOn(localStorage, 'setItem');
    
         spyOn(localStorage, 'getItem').and.callFake(()=>{
            return JSON.stringify([{
            productId:'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
            quantity:1,
            deliveryOptionId:'1'
        }]);
    });

    loadFromStorage();  
     addToCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
 expect(cart.length).toEqual(1);
 expect(localStorage.setItem).toHaveBeenCalledTimes(1);//it is checked how many time local a storage set ıtem and call
 expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6')
 expect(cart[0].quantity).toEqual(2);
    
});

it('add a new product to the cart',()=>{
    spyOn(localStorage, 'setItem');
    //bunun adı mocking ve fonksiyonun sahtesini çalıştırmaya yarar.
    spyOn(localStorage, 'getItem').and.callFake(()=>{
        return JSON.stringify([]);
    });

    loadFromStorage();
    
 //Tests only passed when all expectation is passed.
 addToCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
 expect(cart.length).toEqual(1);
 expect(localStorage.setItem).toHaveBeenCalledTimes(1);//it is checked how many time local a storage set ıtem and call
 expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6')
 expect(cart[0].quantity).toEqual(1 );
});
});

//flaiky test: test sometimes passing sometimes failed