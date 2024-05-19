import { MessageStates } from "../Constants.js";
export default class Message 
{
    constructor(texto,xPos,yPos,fontSize,color, language)

    {
        this.texto              = texto;
        this.xPos               = xPos; //misma posicion siempre
        this.yPos               = yPos; //misma posicion simpre
        this.state              = MessageStates.NOT_PRINTING;
        this.fontSize           = fontSize; 
        this.color              = color;
        this.language           = language;
        
    }

    static create (texto, xPos,yPos,fontSize,color, language)
    {
        return new Message (texto, xPos,yPos,fontSize,color, language);
    }
    update(){

        
    }


    cutInHalf(indexMax) {
        let texto;
        if (this.texto[this.language].length > indexMax) { // `indexMax` es la longitud máxima que queremos para la frase
            let correctIndex = this.findSpace(indexMax, this.texto[this.language]);
            let texto1 = this.texto[this.language].substring(0, correctIndex);
            let texto2 = this.texto[this.language].substring(correctIndex + 1);
            texto = [texto1, texto2];

            let textToModify = texto[1];

            while (textToModify.length > indexMax)
                {
                    let correctIndex1 = this.findSpace(indexMax, textToModify);
                    let textoExtra = textToModify.substring(correctIndex1 + 1);
                    texto[texto.length - 1] = textToModify.substring(0, correctIndex1);
                    texto.push(textoExtra);
                    textToModify = texto[texto.length - 1];
                }
        } else {
            texto = this.texto[this.language];
        }
        return texto;
    }
    
    findSpace(index, text) {
        let correctIndex = index;
        while (correctIndex > 0 && text.charAt(correctIndex) !== " ") {
            correctIndex--;
        }
        return correctIndex;
    }
    
    


}

