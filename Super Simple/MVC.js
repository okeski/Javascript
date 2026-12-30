// Model//
class Model{
  constructor(){
    this.data = [];
  }

  addData(item){
    this.data.push(item);
    this.notifyViews();
  }

  notifyViews(){
    // logic to notify views//
  }
};

// View // 
class View{
  constructor(model){
    this.model = model;
    this.model.subscribe(this.update);
  }

  update(){
    // logic to update the UI //
  }

  render(){
    // intial rendering logic//
  }
};


// Controller //
class Controller{
  constructor(model, view){
    this.model;
    this.view;
  }

  addItem(item){
    this.model.addData(item);
  }

  handleUserInput(){
    // logic to process user input and update the model//
    this.addItem(input);
  }
};