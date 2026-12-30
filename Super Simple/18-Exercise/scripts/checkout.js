import { renderOrderSumary } from "./checkout/orderSummary.js";
import { renderPaymentSummary } from "./checkout/paymentSummary.js";
import {renderCheckoutHeader} from '../scripts/checkout/checkoutHeader.js';
import { loadProducts, loadProductsFetch} from "../data/products.js"; 
import { loadCart, loadCartFetch } from "../data/cart.js";
//import '../data/cart-class.js';
//import '../data/backend-practice.js';


//using async //
async function loadPage() {
  try {
    // throwing in an error manually//
    // throw 'error1';
    //await loadProductsFetch();
    /*
    const value = await new Promise((resolve, reject)=>{
      // throw 'error2';
      loadCart(()=>{
        //reject('error3');
        resolve('value3');
        
      });
    }); */
    // await loadCartFetch();
    await Promise.all([
      loadProductsFetch(),
      loadCartFetch()
    ])
  } catch (error) {
    //error message goes here// 
    console.log('Unexpected error. Please try again later.')
  }
  
  
  
  renderCheckoutHeader();
  renderOrderSumary();
  renderPaymentSummary();
}

loadPage(); 

/*
Promise.all([
  loadProductsFetch(),
  new Promise((resolve)=>{
    loadCart(()=>{
      resolve();
    });
  })

]).then(()=>{
  renderCheckoutHeader();
  renderOrderSumary();
  renderPaymentSummary();
});

/*
new Promise((resolve)=>{
  loadProducts(()=>{
    resolve();
  });

}).then(()=>{
  return new Promise((resolve)=>{
    loadCart(()=>{
      resolve();
    });
  })

}).then(()=>{
  renderCheckoutHeader();
  renderOrderSumary();
  renderPaymentSummary();
})



/*
loadProducts(()=>{
  loadCart(()=>{
    renderCheckoutHeader();
    renderOrderSumary();
    renderPaymentSummary();
  }); 
});
*/
