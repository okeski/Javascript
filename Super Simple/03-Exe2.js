 let cofee = 599;
 let bagel = 295;
 let cost = (cofee + bagel) / 100;
 console.log(cost);

 let total = 'Total cost: $' + cost;
 console.log(total);

 let total2 = `Total cost: $${cost}`;
 console.log(total2);

 let total3 = `Items (${2 + 2}):  $${(2095*2 + 799*2) / 100}`
 console.log(total3);

 let sH = `Shipping & handling:  $${(499*2) /100}`;
 console.log(sH);

  let tbt = `Total before tax:  $${((2095*2 + 799*2) + (499*2)) / 100}`;
  console.log(tbt);        

  let est = `Estimated tax (10%): $${Math.round((2*2095 + 799*2 + 499*2)* 0.1) /100}`;
  console.log(est);   