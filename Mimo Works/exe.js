class Tool {
  constructor(action) {
    this.action = action;
  }
  use(){
    console.log('Starting to ' + this.action);
  }
}
class Drill extends Tool{
  constructor(){
    super('drill');
  }
}
const tool1 = new Drill();
tool1.use();


class ProgrammingLanguage {
  constructor(usesCurlies){
    this.usesCurlies = usesCurlies;
  }
  compile(){
    console.log('Compiling, curlies: ' + this.usesCurlies);
  }
}
class Java extends ProgrammingLanguage{}
const lang1 = new Java(true);
lang1.compile();
class Python extends ProgrammingLanguage{}
const lang2 = new Python(false);
lang2.compile();