import { ImgRoutes, Sound} from "./Constants.js";
export default class Assets
{
    constructor(cardData)  ////////se ejecuta en LOADING 
    {
        this.cardData = cardData;
        this.ImageSmallArray = [];
        this.ImageBigArray = [];
        this.borderImgSmallArray = [];
        this.borderImgBigArray = [];
        this.icons = [];
        this.iconsImgName = ["circulo.png", "meele_atk.png", "distancia.png", "defensa.png", "vida.png", "cuadrado.png", "municion.png", "confusion.png", "aceitado.png", "stun.png", "fuego.png", "root.png"]
        this.boardimg;
        this.asssetsToLoad = [];
        this.assetsLoaded;  ///reinicia los assetsLoaded en algun lado???
        this.boardimgbk;
        this.back_card;
        this.cellsImg;
        this.cellsTransparentImg
        this.imgToLoad;
        this.back_img;
        this.buttons = [];
        this.buttons;
        this.healthbar;
        this.cellsHoverImgs = [];
        this.sprites = [];
        this.gameMusic;
        this.move;
        this.zoom;
        this.preparation;
        this.apply;
        this.fist;
        this.melee;
        this.missile;
        this.joseph;
        this.sounds = [];
        this.currentSound = -1;
    }

    loadassets(){
        // imagen de las cartas pequeñas
        for(let i = 0; i < this.cardData.length; i++){
            this.imgSmall = new Image();
            this.imgSmall.addEventListener("load", this.loadHandler.bind(this), false);/// 
            this.imgSmall.src = ImgRoutes.SMALLIMG + this.cardData[i].img_small; //La ruta es relativa al HTML no al JS
            this.ImageSmallArray.push(this.imgSmall);
            this.asssetsToLoad.push(this.imgSmall);

            this.cardBig = new Image();
            this.cardBig.addEventListener("load", this.loadHandler.bind(this), false);/// 
            this.cardBig.src = ImgRoutes.BIGIMG + this.cardData[i].img_big; //La ruta es relativa al HTML no al JS
            this.ImageBigArray.push(this.cardBig);
            this.asssetsToLoad.push(this.cardBig);

            this.cardSmallBorder = new Image();
            this.cardSmallBorder.addEventListener("load", this.loadHandler.bind(this), false);/// 
            this.cardSmallBorder.src = ImgRoutes.SMALLBORDER + this.cardData[i].border_small; //La ruta es relativa al HTML no al JS
            this.borderImgSmallArray.push(this.cardSmallBorder);
            this.asssetsToLoad.push(this.cardSmallBorder);

            this.cardBigBorder = new Image();
            this.cardBigBorder.addEventListener("load", this.loadHandler.bind(this), false);/// 
            this.cardBigBorder.src = ImgRoutes.BIGBORDER + this.cardData[i].border_big; //La ruta es relativa al HTML no al JS
            this.borderImgBigArray.push(this.cardBigBorder);
            this.asssetsToLoad.push(this.cardBigBorder);
        }

        for(let i = 0; i < this.iconsImgName.length; i++){
            this.icon = new Image();
            this.icon.addEventListener("load", this.loadHandler.bind(this), false);/// 
            this.icon.src = ImgRoutes.ICONS + this.iconsImgName[i]; //La ruta es relativa al HTML no al JS
            this.icons.push(this.icon);
            this.asssetsToLoad.push(this.icon);
        }

        this.boardimgbk = new Image();
        this.boardimgbk.addEventListener("load", this.loadHandler.bind(this), false);
        this.boardimgbk.src = "./img/background.jpg"; //La ruta es relativa al HTML no al JS
        this.boardimg = this.boardimgbk;
        this.asssetsToLoad.push(this.boardimgbk);

        this.cellsImg = new Image();
        this.cellsImg.addEventListener("load", this.loadHandler.bind(this), false);
        this.cellsImg.src = "./img/huecos.png"; //La ruta es relativa al HTML no al JS
        this.cellsImg = this.cellsImg;
        this.asssetsToLoad.push(this.cellsImg);

        this.cellsTransparentImg = new Image();
        this.cellsTransparentImg.addEventListener("load", this.loadHandler.bind(this), false);
        this.cellsTransparentImg.src = "./img/huecos_transparentes.png"; //La ruta es relativa al HTML no al JS
        this.cellsTransparentImg = this.cellsTransparentImg;
        this.asssetsToLoad.push(this.cellsTransparentImg);

        this.cellsHoverImg = new Image();
        this.cellsHoverImg.addEventListener("load", this.loadHandler.bind(this), false);
        this.cellsHoverImg.src = "./img/huecos_hover.png"; //La ruta es relativa al HTML no al JS
        this.cellsHoverImg = this.cellsHoverImg;
        this.asssetsToLoad.push(this.cellsHoverImg);
        this.cellsHoverImgs.push(this.cellsHoverImg);
    
        this.cellsSelectedImg = new Image();
        this.cellsSelectedImg.addEventListener("load", this.loadHandler.bind(this), false);
        this.cellsSelectedImg.src = "./img/huecos_selected.png"; //La ruta es relativa al HTML no al JS
        this.cellsSelectedImg = this.cellsSelectedImg;
        this.asssetsToLoad.push(this.cellsSelectedImg);

        this.back_img = new Image();
        this.back_img.addEventListener("load", this.loadHandler.bind(this), false);
        this.back_img.src = "./img/bordes_pequeños/img_dorso_carta.png"; //La ruta es relativa al HTML no al JS
        this.back_img = this.back_img;
        this.asssetsToLoad.push(this.back_img);

        this.button = new Image();
        this.button.addEventListener("load", this.loadHandler.bind(this), false);
        this.button.src = "./img/botones/boton.png"; //La ruta es relativa al HTML no al JS
        this.button = this.button;
        this.buttons.push(this.button);

        this.button = new Image();
        this.button.addEventListener("load", this.loadHandler.bind(this), false);
        this.button.src = "./img/botones/botonplata.png"; //La ruta es relativa al HTML no al JS
        this.button = this.button;
        this.buttons.push(this.button);

        this.button = new Image();
        this.button.addEventListener("load", this.loadHandler.bind(this), false);
        this.button.src = "./img/botones/botonselecionado.png"; //La ruta es relativa al HTML no al JS
        this.button = this.button;
        this.buttons.push(this.button);

        this.button = new Image();
        this.button.addEventListener("load", this.loadHandler.bind(this), false);
        this.button.src = "./img/botones/defend.png"; //La ruta es relativa al HTML no al JS
        this.button = this.button;
        this.buttons.push(this.button);

        this.button = new Image();
        this.button.addEventListener("load", this.loadHandler.bind(this), false);
        this.button.src = "./img/botones/defendhover.png"; //La ruta es relativa al HTML no al JS
        this.button = this.button;
        this.buttons.push(this.button);

        this.healthbar = new Image();
        this.healthbar.addEventListener("load", this.loadHandler.bind(this), false);
        this.healthbar.src = "./img/barradevida/barradevida.png"; //La ruta es relativa al HTML no al JS     
        
        this.cellsHoverImg = new Image();
        this.cellsHoverImg.addEventListener("load", this.loadHandler.bind(this), false);
        this.cellsHoverImg.src = "./img/huecos_verde.png"; //La ruta es relativa al HTML no al JS
        this.asssetsToLoad.push(this.cellsHoverImg);
        this.cellsHoverImgs.push(this.cellsHoverImg);

        this.cellsHoverImg = new Image();
        this.cellsHoverImg.addEventListener("load", this.loadHandler.bind(this), false);
        this.cellsHoverImg.src = "./img/huecos_rojo.png"; //La ruta es relativa al HTML no al JS
        this.asssetsToLoad.push(this.cellsHoverImg);
        this.cellsHoverImgs.push(this.cellsHoverImg);

        let fork  = new Image();
        fork.addEventListener("load", this.loadHandler.bind(this), false);
        fork.src = "./img/sprites/tenedor.png"; //La ruta es relativa al HTML no al JS
        this.asssetsToLoad.push(fork);
        this.sprites.push(fork);

        let waterMelon  = new Image();
        waterMelon.addEventListener("load", this.loadHandler.bind(this), false);
        waterMelon.src = "./img/sprites/sandia.png"; //La ruta es relativa al HTML no al JS
        this.asssetsToLoad.push(waterMelon);
        this.sprites.push(waterMelon);

        let chandelier  = new Image();
        chandelier.addEventListener("load", this.loadHandler.bind(this), false);
        chandelier.src = "./img/sprites/chandelier.png"; //La ruta es relativa al HTML no al JS
        this.asssetsToLoad.push(chandelier);
        this.sprites.push(chandelier);

        let crossbow  = new Image();
        crossbow.addEventListener("load", this.loadHandler.bind(this), false);
        crossbow.src = "./img/sprites/flecha.png"; //La ruta es relativa al HTML no al JS
        this.asssetsToLoad.push(crossbow);
        this.sprites.push(crossbow);

        let shield  = new Image();
        shield.addEventListener("load", this.loadHandler.bind(this), false);
        shield.src = "./img/sprites/escudo.png"; //La ruta es relativa al HTML no al JS
        this.asssetsToLoad.push(shield);
        this.sprites.push(shield);

        //Load sounds
        this.gameMusic = document.querySelector("#gameMusic");
        this.gameMusic.addEventListener("canplaythrough", this.loadHandler.bind(this), false);
        this.gameMusic.addEventListener("timeupdate", this.updateMusic.bind(this), false); //para repetir en bucle si se quiere
        this.gameMusic.load();
        this.sounds.push(this.gameMusic);
        this.asssetsToLoad.push(this.gameMusic);

        this.move = document.querySelector("#move");
        this.move.addEventListener("canplaythrough", this.loadHandler.bind(this), false);
        this.move.load();
        this.sounds.push(this.move);
        this.asssetsToLoad.push(this.move);

        this.zoom = document.querySelector("#zoom");
        this.zoom.addEventListener("canplaythrough", this.loadHandler.bind(this), false);
        this.zoom.load();
        this.sounds.push(this.zoom);
        this.asssetsToLoad.push(this.zoom);

        this.preparation = document.querySelector("#preparation");
        this.preparation.addEventListener("canplaythrough", this.loadHandler.bind(this), false);
        this.preparation.load();
        this.sounds.push(this.preparation);
        this.asssetsToLoad.push(this.preparation);

        this.apply = document.querySelector("#apply");
        this.apply.addEventListener("canplaythrough", this.loadHandler.bind(this), false);
        this.apply.load();
        this.sounds.push(this.apply);
        this.asssetsToLoad.push(this.apply);

        this.fist = document.querySelector("#fist");
        this.fist.addEventListener("canplaythrough", this.loadHandler.bind(this), false);
        this.fist.load();
        this.sounds.push(this.fist);
        this.asssetsToLoad.push(this.fist);

        this.melee = document.querySelector("#melee");
        this.melee.addEventListener("canplaythrough", this.loadHandler.bind(this), false);
        this.melee.load();
        this.sounds.push(this.melee);
        this.asssetsToLoad.push(this.melee);

        this.missile = document.querySelector("#missile");
        this.missile.addEventListener("canplaythrough", this.loadHandler.bind(this), false);
        this.missile.load();
        this.sounds.push(this.missile);
        this.asssetsToLoad.push(this.missile);

        this.joseph = document.querySelector("#joseph");
        this.joseph.addEventListener("canplaythrough", this.loadHandler.bind(this), false);
        this.joseph.load();
        this.sounds.push(this.joseph);
        this.asssetsToLoad.push(this.joseph);

        this.character = document.querySelector("#character");
        this.character.addEventListener("canplaythrough", this.loadHandler.bind(this), false);
        this.character.load();
        this.sounds.push(this.character);
        this.asssetsToLoad.push(this.character);

        this.killed = document.querySelector("#killed");
        this.killed.addEventListener("canplaythrough", this.loadHandler.bind(this), false);
        this.killed.load();
        this.sounds.push(this.killed);
        this.asssetsToLoad.push(this.killed);

        let defend = document.querySelector("#defend");
        defend.addEventListener("canplaythrough", this.loadHandler.bind(this), false);
        defend.load();
        this.sounds.push(defend);
        this.asssetsToLoad.push(defend);
        }  

    loadHandler() ///es asincrona y se ejecuta cuando los asssets esten cargados
        {
            this.assetsLoaded++;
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

                //Remove the load event listener from sounds
                for (let i = 0; i < globals.sounds.length; ++i)
                {
                    this.sounds[i].removeEventListener("canplaythrough", loadHandler, false );
                }

                //Start the game
                globals.gameState = State.PLAYING;
            }

        }

        updateMusic()
        {
            const buffer = 0.28;
            const music = this.sounds[Sound.GAME_MUSIC];
            const game_over = this.sounds[Sound.GAME_OVER];
        
            if(music.currentTime > music.duration - buffer) {

                music.currentTime = 0;
                music.play();
            }
        }
    
        

}