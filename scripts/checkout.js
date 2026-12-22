import {renderOrderSummary} from './checkout/orderSummary.js';
import {renderPaymentSummary} from './checkout/paymentSummary.js';
import {loadProducts} from '../data/products.js';
//import '../../data/cart-class.js';
//import '../data/backend-practice.js';

async function loadPage() {
  //await loadProductsFetch();

  await new Promise((resolve) => {
    loadCart(() =>{
      resolve();
    });
  });
  renderOrderSummary();
  renderPaymentSummary();
}
loadPage().then(() => {
  console.log('next step');
});

new Promise((resolve) =>{
  loadProducts(() => {
    resolve();
  });
}).then(() =>{
  renderOrderSummary();
  renderPaymentSummary();
}); 
/*
loadProducts(() => {
  renderOrderSummary();
  renderPaymentSummary();
});
*/ 