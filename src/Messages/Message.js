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
            let correctIndex = this.findSpace(indexMax);
            let texto1 = this.texto[this.language].substring(0, correctIndex + 1);
            let texto2 = this.texto[this.language].substring(correctIndex + 1);
            texto = [texto1, texto2];
            console.log(this.texto);
        }
        else 
        {
            texto = this.texto[this.language]
        }
        return texto;
    }
    
    findSpace(index) {
        let correctIndex;
        while (this.texto[this.language].substring(index, index + 1) !== " ") {
            index++;
            correctIndex = index;
        }
        return correctIndex;
    }
    


}

