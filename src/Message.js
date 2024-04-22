export default class Message 
{
    constructor(texto, id)

    {
        this.id   = id;
        this.texto = texto;
        this.xPos = 700; //misma posicion siempre
        this.yPos = 480; //misma posicion simpre
        this.parentTextArray;
        this.mode = "OFF";
        this.timing = false;
        this.timingTurnChange = false; ///texto timer para cambiar de turno con el timing
        this.timingToEnd = 3; ///timingToEnd next time
        
    }

    static create (texto, id)
    {
        return new Message (texto, id);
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

