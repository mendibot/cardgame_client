export default class Message 
{
    constructor(texto)

    {
        this.texto = [texto];
        this.xPos = 700; //misma posicion siempre
        this.yPos = 480; //misma posicion simpre
        this.parentTextArray;
        this.mode = "ON";
        this.timing = false;
        this.timingTurnChange = false; ///texto timer para cambiar de turno con el timing
        this.timingToEnd = 3; ///timingToEnd next time
        
    }

    static create (texto)
    {
        return new Message (texto);
    }


    cutInHalf(indexMax)
    {
        if (this.texto[0].length > indexMax) ///index Max el la longitud maxima que queremos de la frase
    {
        let correctIndex = this.findSpace(indexMax);

        //console.log(correctIndex);

        let texto1 = this.texto[0].substring(0, correctIndex + 1)
        let texto2 = this.texto[0].substring(correctIndex +1)

        this.texto = [texto1, texto2];
        
        // let textoWithSpaces = texto1 + "\n" + texto2; 
        // console.log(textoWithSpaces);

        //console.log(this.texto);
        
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

/*

///Esto en prepare phase
let mensajeTexto = Texts.createText(0); //utiliza constante

        console.log(mensajeTexto);

///En game
this.texts   = []; ///esto como atributo

//En init Game
let textos = new Texts();
this.texts = textos.texts;

//En update
this.texts = Texts.updateTexts();

//en render
renderTextos(){
    console.log(this.texts);
    for (let i = 0; i < this.texts.length; i++)
    {
        //this.context.font = '25px emulogic';
        this.context.fillStyle = 'black';
        this.context.fillText(this.texts[i].texto, this.texts[i].xPos, this.texts[i].yPos);
    }
}*/