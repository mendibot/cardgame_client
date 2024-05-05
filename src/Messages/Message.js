import { MessageStates } from "../Constants.js";
export default class Message 
{
    constructor(texto,xPos,yPos,fontSize,color)

    {
        this.texto              = texto;
        this.xPos               = xPos; //misma posicion siempre
        this.yPos               = yPos; //misma posicion simpre
        this.state              = MessageStates.NOT_PRINTING;
        this.fontSize           = fontSize; 
        this.color              = color;
        
    }

    static create (texto, xPos,yPos,fontSize,color)
    {
        return new Message (texto, xPos,yPos,fontSize,color);
    }
    update(){

        
    }


    cutInHalf(indexMax)
    {
        if (this.texto[0].length > indexMax) ///index Max el la longitud maxima que queremos de la frase
    {
        let correctIndex = this.findSpace(indexMax);

        let texto1 = this.texto[0].substring(0, correctIndex + 1)
        let texto2 = this.texto[0].substring(correctIndex +1)

        this.texto = [texto1, texto2];
        
    }

    }
    


    findSpace (index)
    {
        let correctIndex;
            while (this.texto[0].substring(index, index +1) != " ")
                {
                    index ++
                    correctIndex = index;

                }

        

        return correctIndex;


    }


}

