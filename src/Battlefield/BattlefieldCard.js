import Message from "../Messages/Message.js";

export default class BattlefieldCard {
    constructor (assetsBigImage, assetsBorder,text, xPos, yPos, timer, textToPrint) {
        this.assetsBigImage = assetsBigImage;
        this.assetsBorder = assetsBorder;
        this.text = text; //this is object text Message
        this.xPos = xPos;
        this.yPos = yPos;
        this.timer = timer;
        this.textToPrint = textToPrint;
        this.index = 0;
        this.toPrint = false;

    }

    static create(assetsBigImage, assetsBorder, text, xPos, yPos, timer) {

        let textToPrint = JSON.parse(JSON.stringify(text)); //exact copy of the object and not reference
        textToPrint.xPos = xPos + 80;
        textToPrint.yPos = yPos + 630;
        textToPrint.texto = [""]; ///vacialo pero todo lo demas igual

        return new BattlefieldCard (assetsBigImage, assetsBorder, text, xPos, yPos, timer, textToPrint)

    }


    execute ()
    {
                // console.log(this.timer.value);
                // console.log(this.text);
                // console.log(this.textToPrint);
                // console.log(this.index);

                if (this.timer.value === 0)
                    {
                        this.textToPrint.texto[0] = (this.text.texto[0].substring(0, this.index));
                        this.index ++;
                        this.timer.value = 1;
                        console.log(this.text.texto[0]);
                        console.log(this.textToPrint.texto[0]);
                    }
                
                //this.textToPrint.texto.push(this.text.texto[0].charAt(this.index));

            
            //this.textToPrint.cutInHalf();

        if (this.text.texto[0].length === this.textToPrint.texto[0].length)
            {
                return true;
            }

        if (this.text.texto.constructor != Array  && this.text.texto.length === this.textToPrint.texto.length)
            {
                return true;
            }
        return false;

        

    }
        

}