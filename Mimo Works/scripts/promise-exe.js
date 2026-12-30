const inventory = {
  glueSticks: 10,
  notebooks: 17,
  pencils: 0
};
let purchaseGlueStick = false;
let purchaseNoteBooks = false; 

function orderGlueSticks() {
  return new Promise(function(resolve, reject){
    if(inventory.glueSticks > 0){
      purchaseGlueStick = true;
      resolve(purchaseGlueStick);
    } else {
      reject('Item not in inventory.')
    }
  })
}

function orderNotebooks(glueStickPurchased) {
  return new Promise(function(resolve, reject){
    if(inventory.notebooks > 0 && glueStickPurchased){
      purchaseNoteBooks = true;
      resolve(purchaseNoteBooks);
    } else{
      reject('Item not in inventory.')
    }
  })
}

function completeOrder() {
  return orderGlueSticks().then(function(glueStickPurchased){
    return orderNotebooks(glueStickPurchased).then(function(result){
      if(result){
        console.log('Successfully purchased glue sticks, hence, I bought notebooks afterwards.');
      }
    });
  });
}

completeOrder();