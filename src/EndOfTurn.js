import Phase from "./Phase.js";

export default class endOfTurn extends Phase {
    constructor(name,timer) {
        super(name);
        this.timer = timer;



    }

    execute(){
        this.timer.update();
        console.log(this.timer.value);
        if (this.timer.value === 0)
        {
            
            this.timer.value = 2;
            return true;
        }
        
        return false;
   
    }

}