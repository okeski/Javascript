import { validDeliveryOption } from "./deliveryOptions.js";

export let cart;

loadFromStorage();

// load from storage//
export function loadFromStorage() {
  cart = JSON.parse(localStorage.getItem('cart'));

  if (!cart){
    cart = [{
      productId:  'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
      quantity: 2,
      deliveryOptionId: '1'
    }, {
      productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
      quantity: 1,
      deliveryOptionId: '2'
    }];
  }
};

// saving to local storage//

function saveToStorage(){
  localStorage.setItem('cart', JSON.stringify(cart))
}

// add to cart function //

export function addToCart(productId){ 
  let matchingItem;
 
  //check if product is in cart array//
  cart.forEach((cartItem)=>{
    if(productId === cartItem.productId){
      matchingItem = cartItem;
    }
  });

  //if true increase cart quantity// 
  if(matchingItem){           
    matchingItem.quantity += 1;
  } else {                         //if not in cart//
    cart.push({
      productId: productId,
      quantity: 1,
      deliveryOptionId: '1'
    });
  }

  saveToStorage();
};

// function to remove from cart//

export function removeFromCart(productId){     
  const newCart = [];               // create new array//
                                    //loop through cart//
  cart.forEach((cartItem)=>{         //add product to new array//
    if(cartItem.productId !== productId) {   // except 4 this prodtId
      newCart.push(cartItem);
    }
  });

  cart = newCart;              // cart is saved as newCart//

  saveToStorage();
}

export function calculateCartQuantity(){
  let cartQuantity = 0;

  cart.forEach((cartItem)=>{
    cartQuantity += cartItem.quantity;
  });
  return cartQuantity;
};

export function updateQuantity(productId, newQuantity){
  let matchingItem;

  cart.forEach((cartItem)=>{
    if(productId === cartItem.productId){
      matchingItem = cartItem;
    }
  });

  matchingItem.quantity = newQuantity;

  saveToStorage();
}

//function that updates delivery option//

export function updateDeliveryOption(productId, deliveryOptionId){
  let matchingItem;
 
  //check if product is in cart array//
  cart.forEach((cartItem)=>{
    if(productId === cartItem.productId){
      matchingItem = cartItem;
    }
  });

  if(!matchingItem){
    return;
  }

  if(!validDeliveryOption(deliveryOptionId)){
    return;
  }

  matchingItem.deliveryOptionId = deliveryOptionId;

  saveToStorage();
}


export function loadCart(fun){
  const xhr = new XMLHttpRequest();

  xhr.addEventListener('load', ()=>{
    console.log(xhr.response);
    fun();
  });

  xhr.open('GET', 'https://supersimplebackend.dev/cart');
  xhr.send();
};

export async function loadCartFetch() {
  const response = await fetch('https://supersimplebackend.dev/cart');
  const text = await response.text();
  console.log(text);
  return text;
}