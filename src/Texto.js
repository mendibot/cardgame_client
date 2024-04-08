

export default class Texto 
{
    constructor(texto)

    {
        this.texto = texto;
        this.xPos = 500; //misma posicion siempre
        this.yPos = 400; //misma posicion simpre
        this.parentTextArray;
    }

    static create (texto)
    {
        return new Texto (texto)
    }

    delete (text)
    {
        //let index = this.parentTextArray.indexOf(text);
        
        //this.parentTextArray.splice(index,1);

        this.parentTextArray = [];

    }
    //splice ()

}
