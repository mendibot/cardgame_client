export default class Assets
{
    constructor()  ////////se ejecuta en LOADING 
    {
        this.Image = [];
        this.borderImg = [];
        this.boardimg;
        this.asssetsToLoad = [];
        this.assetsLoaded;  ///reinicia los assetsLoaded en algun lado???
        //loadHandler;
    }

    loadassets(){
  
        console.log("CARGANDO ASSETS");
        let common_card = new Image();
        common_card.addEventListener("load", loadHandler.bind(this), false);/// 
        common_card.src = "./img/bordes_pequeños/carta_comun_pequeña.png"; //La ruta es relativa al HTML no al JS
        this.borderImg.push(common_card);
        this.asssetsToLoad.push(common_card);
        
        let rare_card = new Image();
        rare_card.addEventListener("load", loadHandler.bind(this), false);
        rare_card.src = "./img/bordes_pequeños/carta_rara_pequeña.png"; //La ruta es relativa al HTML no al JS
        this.borderImg.push(rare_card);
        this.asssetsToLoad.push(rare_card);
    
        let epic_card = new Image();
        epic_card.addEventListener("load", loadHandler.bind(this), false);
        epic_card.src = "./img/bordes_pequeños/carta_epica_pequeña.png"; //La ruta es relativa al HTML no al JS
        this.borderImg.push(epic_card);
        this.asssetsToLoad.push(epic_card);
    
        let joseph_card = new Image();
        joseph_card.addEventListener("load", loadHandler.bind(this), false);
        joseph_card.src = "./img/bordes_pequeños/carta_joseph_pequeña.png"; //La ruta es relativa al HTML no al JS
        this.borderImg.push(joseph_card);
        this.asssetsToLoad.push(joseph_card);
    
        let common_card_img = new Image();
        common_card_img.addEventListener("load", loadHandler.bind(this), false);
        common_card_img.src = "./img/imagenes_pequeñas/img_leñador_pequeña.png"; //La ruta es relativa al HTML no al JS
        this.Image.push(common_card_img);
        this.asssetsToLoad.push(common_card_img);
    
        let rare_weapon_img = new Image();
        rare_weapon_img.addEventListener("load", loadHandler.bind(this), false);
        rare_weapon_img.src = "./img/imagenes_pequeñas/img_cubieros_metal_pequeña.png"; //La ruta es relativa al HTML no al JS
        this.Image.push(rare_weapon_img);
        this.asssetsToLoad.push(rare_weapon_img);
    
        let grasebarrel_img = new Image();
        grasebarrel_img.addEventListener("load", loadHandler.bind(this), false);
        grasebarrel_img.src = "./img/imagenes_pequeñas/img_barril_pequeña.png"; //La ruta es relativa al HTML no al JS
        this.Image.push(grasebarrel_img);
        this.asssetsToLoad.push(grasebarrel_img);
    
        let joseph_img = new Image();
        joseph_img.addEventListener("load", loadHandler.bind(this), false);
        joseph_img.src = "./img/imagenes_pequeñas/img_joseph_pequeña.png"; //La ruta es relativa al HTML no al JS
        this.Image.push(joseph_img);
        this.asssetsToLoad.push(joseph_img);
    
        let XG = new Image();
        XG.addEventListener("load", loadHandler.bind(this), false);
        XG.src = "./img/imagenes_pequeñas/img_erudito_pequeña.png"; //La ruta es relativa al HTML no al JS
        this.Image.push(XG);
        this.asssetsToLoad.push(XG);
    
        let boardimgbk = new Image();
        boardimgbk.addEventListener("load", loadHandler.bind(this), false);
        boardimgbk.src = "./img/background.png"; //La ruta es relativa al HTML no al JS
        this.boardimg = boardimgbk;
        this.asssetsToLoad.push(boardimgbk);
        
    
        }



        
}

function loadHandler() ///es asincrona y se ejecuta cuando los asssets esten cargados
        {
            this.assetsLoaded++;

            console.log("loadhandler");
            //Una vez se han cargado todos los acttivos pasamos 
            if(this.assetsLoaded === this.asssetsToLoad.length)
            {
                //UPDATE: Remove the load event listener for image
                for (let i = 0; i < this.Image.length; ++i)
                {
                    this.Image[i].removeEventListener("load", loadHandler, false);
                }
        
                //Remove the load event listener from border images
                for (let i = 0; i < this.borderImg.length; ++i)
                {
                    this.borderImg[i].removeEventListener("load", loadHandler, false );
                }

                //Remove the load event listener from border boardimg
                for (let i = 0; i < this.boardimg.length; ++i)
                {
                    this.boardimg[i].removeEventListener("load", loadHandler, false );
                }


                console.log("Assets finished loading");
        
                //Start the game
                globals.gameState = State.PLAYING;
            }

        }