export default class Assets
{
    constructor()  ////////se ejecuta en LOADING 
    {
        this.Image = [];
        this.borderImg = [];
        this.icons = [];
        this.boardimg;
        this.asssetsToLoad = [];
        this.assetsLoaded;  ///reinicia los assetsLoaded en algun lado???
        this.common_card;
        this.rare_card;
        this.epic_card;
        this.joseph_card;
        this.common_card_img;
        this.rare_weapon_img;
        this.grasebarrel_img;
        this.joseph_img;
        this.joseph_img_big;
        this.XG;
        this.angelo_img;
        this.angelo_img_big;
        this.lucretia_img;
        this.lucretia_img_big;
        this.ozantus_img;
        this.ozantus_img_big;
        this.pazus_bizups_img;
        this.pazus_bizups_img_big;
        this.silla_img;
        this.silla_img_big;
        this.trono_decrepito_img;
        this.trono_decrepito_img_big;
        this.circle;
        this.sword;
        this.bow;
        this.shield;
        this.heart;
        this.boardimgbk;
        this.imgToLoad;

    }

    loadassets(){
  
        console.log("CARGANDO ASSETS");
        this.common_card = new Image();
        this.common_card.addEventListener("load", this.loadHandler.bind(this), false);/// 
        this.common_card.src = "./img/bordes_pequeños/carta_comun_pequeña.png"; //La ruta es relativa al HTML no al JS
        this.borderImg.push(this.common_card);
        this.asssetsToLoad.push(this.common_card);
        
        this.rare_card = new Image();
        this.rare_card.addEventListener("load", this.loadHandler.bind(this), false);
        this.rare_card.src = "./img/bordes_pequeños/carta_rara_pequeña.png"; //La ruta es relativa al HTML no al JS
        this.borderImg.push(this.rare_card);
        this.asssetsToLoad.push(this.rare_card);
    
        this.epic_card = new Image();
        this.epic_card.addEventListener("load", this.loadHandler.bind(this), false);
        this.epic_card.src = "./img/bordes_pequeños/carta_epica_pequeña.png"; //La ruta es relativa al HTML no al JS
        this.borderImg.push(this.epic_card);
        this.asssetsToLoad.push(this.epic_card);
    
        this.joseph_card = new Image();
        this.joseph_card.addEventListener("load", this.loadHandler.bind(this), false);
        this.joseph_card.src = "./img/bordes_pequeños/carta_joseph_pequeña.png"; //La ruta es relativa al HTML no al JS
        this.borderImg.push(this.joseph_card);
        this.asssetsToLoad.push(this.joseph_card);


        this.joseph_card_border_big = new Image();
        this.joseph_card_border_big.addEventListener("load", this.loadHandler.bind(this), false);
        this.joseph_card_border_big.src = "./img/bordes_grandes/carta_comun_con_nombre_grande.png"; //La ruta es relativa al HTML no al JS
        this.borderImg.push(this.joseph_card_border_big);
        this.asssetsToLoad.push(this.joseph_card_border_big);

        this.joseph_card_border_big = new Image();
        this.joseph_card_border_big.addEventListener("load", this.loadHandler.bind(this), false);
        this.joseph_card_border_big.src = "./img/bordes_grandes/carta_rara_con_nombre_grande.png"; //La ruta es relativa al HTML no al JS
        this.borderImg.push(this.joseph_card_border_big);
        this.asssetsToLoad.push(this.joseph_card_border_big);

        this.joseph_card_border_big = new Image();
        this.joseph_card_border_big.addEventListener("load", this.loadHandler.bind(this), false);
        this.joseph_card_border_big.src = "./img/bordes_grandes/carta_epica_con_nombre_grande.png"; //La ruta es relativa al HTML no al JS
        this.borderImg.push(this.joseph_card_border_big);
        this.asssetsToLoad.push(this.joseph_card_border_big);

        this.joseph_card_border_big = new Image();
        this.joseph_card_border_big.addEventListener("load", this.loadHandler.bind(this), false);
        this.joseph_card_border_big.src = "./img/bordes_grandes/carta_joseph_con_nombre_grande.png"; //La ruta es relativa al HTML no al JS
        this.borderImg.push(this.joseph_card_border_big);
        this.asssetsToLoad.push(this.joseph_card_border_big);


        this.joseph_card_border_big = new Image();
        this.joseph_card_border_big.addEventListener("load", this.loadHandler.bind(this), false);
        this.joseph_card_border_big.src = "./img/bordes_grandes/carta_joseph_con_nombre_grande.png"; //La ruta es relativa al HTML no al JS
        this.borderImg.push(this.joseph_card_border_big);
        this.asssetsToLoad.push(this.joseph_card_border_big);

        this.imgToLoad = new Image();
        this.imgToLoad.addEventListener("load", this.loadHandler.bind(this), false);
        this.imgToLoad.src = "./img/bordes_grandes/carta_character_con_nombre_grande.png"; //La ruta es relativa al HTML no al JS
        this.borderImg.push(this.imgToLoad);
        this.asssetsToLoad.push(this.imgToLoad);
    
        this.common_card_img = new Image();
        this.common_card_img.addEventListener("load", this.loadHandler.bind(this), false);
        this.common_card_img.src = "./img/imagenes_pequeñas/img_leñador_pequeña.png"; //La ruta es relativa al HTML no al JS
        this.Image.push(this.common_card_img);
        this.asssetsToLoad.push(this.common_card_img);

        this.common_card_img = new Image();
        this.common_card_img.addEventListener("load", this.loadHandler.bind(this), false);
        this.common_card_img.src = "./img/imagenes_grandes/img_leñador_grande.png"; //La ruta es relativa al HTML no al JS
        this.Image.push(this.common_card_img);
        this.asssetsToLoad.push(this.common_card_img);
    
        this.rare_weapon_img = new Image();
        this.rare_weapon_img.addEventListener("load", this.loadHandler.bind(this), false);
        this.rare_weapon_img.src = "./img/imagenes_pequeñas/img_cubieros_metal_pequeña.png"; //La ruta es relativa al HTML no al JS
        this.Image.push(this.rare_weapon_img);
        this.asssetsToLoad.push(this.rare_weapon_img);

        this.rare_weapon_img = new Image();
        this.rare_weapon_img.addEventListener("load", this.loadHandler.bind(this), false);
        this.rare_weapon_img.src = "./img/imagenes_grandes/img_cubieros_metal_grande.png"; //La ruta es relativa al HTML no al JS
        this.Image.push(this.rare_weapon_img);
        this.asssetsToLoad.push(this.rare_weapon_img);
    
        this.grasebarrel_img = new Image();
        this.grasebarrel_img.addEventListener("load", this.loadHandler.bind(this), false);
        this.grasebarrel_img.src = "./img/imagenes_pequeñas/img_barril_pequeña.png"; //La ruta es relativa al HTML no al JS
        this.Image.push(this.grasebarrel_img);
        this.asssetsToLoad.push(this.grasebarrel_img);

        this.grasebarrel_img = new Image();
        this.grasebarrel_img.addEventListener("load", this.loadHandler.bind(this), false);
        this.grasebarrel_img.src = "./img/imagenes_grandes/img_barril_grande.png"; //La ruta es relativa al HTML no al JS
        this.Image.push(this.grasebarrel_img);
        this.asssetsToLoad.push(this.grasebarrel_img);
    
        this.joseph_img = new Image();
        this.joseph_img.addEventListener("load", this.loadHandler.bind(this), false);
        this.joseph_img.src = "./img/imagenes_pequeñas/img_joseph_pequeña.png"; //La ruta es relativa al HTML no al JS
        this.Image.push(this.joseph_img);
        this.asssetsToLoad.push(this.joseph_img);

        this.joseph_img_big = new Image();
        this.joseph_img_big.addEventListener("load", this.loadHandler.bind(this), false);
        this.joseph_img_big.src = "./img/imagenes_grandes/img_joseph_grande.png"; //La ruta es relativa al HTML no al JS
        this.Image.push(this.joseph_img_big);
        this.asssetsToLoad.push(this.joseph_img_big);
    
        this.XG = new Image();
        this.XG.addEventListener("load", this.loadHandler.bind(this), false);
        this.XG.src = "./img/imagenes_pequeñas/img_erudito_pequeña.png"; //La ruta es relativa al HTML no al JS
        this.Image.push(this.XG);
        this.asssetsToLoad.push(this.XG);

        this.XG = new Image();
        this.XG.addEventListener("load", this.loadHandler.bind(this), false);
        this.XG.src = "./img/imagenes_grandes/img_erudito_grande.png"; //La ruta es relativa al HTML no al JS
        this.Image.push(this.XG);
        this.asssetsToLoad.push(this.XG);

        this.angelo_img = new Image();
        this.angelo_img.addEventListener("load", this.loadHandler.bind(this), false);
        this.angelo_img.src = "./img/imagenes_pequeñas/img_angelo_pequeña.png"; //La ruta es relativa al HTML no al JS
        this.Image.push(this.angelo_img);
        this.asssetsToLoad.push(this.angelo_img);

        this.angelo_img_big = new Image();
        this.angelo_img_big.addEventListener("load", this.loadHandler.bind(this), false);
        this.angelo_img_big.src = "./img/imagenes_grandes/img_angelo_grande.png"; //La ruta es relativa al HTML no al JS
        this.Image.push(this.angelo_img_big);
        this.asssetsToLoad.push(this.angelo_img_big);

        this.lucretia_img = new Image();
        this.lucretia_img.addEventListener("load", this.loadHandler.bind(this), false);
        this.lucretia_img.src = "./img/imagenes_pequeñas/img_lucretia_pequeña.png"; //La ruta es relativa al HTML no al JS
        this.Image.push(this.lucretia_img);
        this.asssetsToLoad.push(this.lucretia_img);

        this.lucretia_img_big = new Image();
        this.lucretia_img_big.addEventListener("load", this.loadHandler.bind(this), false);
        this.lucretia_img_big.src = "./img/imagenes_grandes/img_lucretia_grande.png"; //La ruta es relativa al HTML no al JS
        this.Image.push(this.lucretia_img_big);
        this.asssetsToLoad.push(this.lucretia_img_big);
        
        this.ozantus_img = new Image();
        this.ozantus_img.addEventListener("load", this.loadHandler.bind(this), false);
        this.ozantus_img.src = "./img/imagenes_pequeñas/img_ozantus_pequeña.png"; //La ruta es relativa al HTML no al JS
        this.Image.push(this.ozantus_img);
        this.asssetsToLoad.push(this.ozantus_img);

        this.ozantus_img_big = new Image();
        this.ozantus_img_big.addEventListener("load", this.loadHandler.bind(this), false);
        this.ozantus_img_big.src = "./img/imagenes_grandes/img_ozantus_grande.png"; //La ruta es relativa al HTML no al JS
        this.Image.push(this.ozantus_img_big);
        this.asssetsToLoad.push(this.ozantus_img_big);

        this.pazus_bizups_img = new Image();
        this.pazus_bizups_img.addEventListener("load", this.loadHandler.bind(this), false);
        this.pazus_bizups_img.src = "./img/imagenes_pequeñas/img_pazus_bizups_pequeña.png"; //La ruta es relativa al HTML no al JS
        this.Image.push(this.pazus_bizups_img);
        this.asssetsToLoad.push(this.pazus_bizups_img);

        this.pazus_bizups_img_big = new Image();
        this.pazus_bizups_img_big.addEventListener("load", this.loadHandler.bind(this), false);
        this.pazus_bizups_img_big.src = "./img/imagenes_grandes/img_pazus_bizups_grande.png"; //La ruta es relativa al HTML no al JS
        this.Image.push(this.pazus_bizups_img_big);
        this.asssetsToLoad.push(this.pazus_bizups_img_big);

        this.silla_img = new Image();
        this.silla_img.addEventListener("load", this.loadHandler.bind(this), false);
        this.silla_img.src = "./img/imagenes_pequeñas/img_silla_pequeña.png"; //La ruta es relativa al HTML no al JS
        this.Image.push(this.silla_img);
        this.asssetsToLoad.push(this.silla_img);

        this.silla_img_big = new Image();
        this.silla_img_big.addEventListener("load", this.loadHandler.bind(this), false);
        this.silla_img_big.src = "./img/imagenes_grandes/img_silla_grande.png"; //La ruta es relativa al HTML no al JS
        this.Image.push(this.silla_img_big);
        this.asssetsToLoad.push(this.silla_img_big);

        this.trono_decrepito_img = new Image();
        this.trono_decrepito_img.addEventListener("load", this.loadHandler.bind(this), false);
        this.trono_decrepito_img.src = "./img/imagenes_pequeñas/img_trono_decrepito_pequeña.png"; //La ruta es relativa al HTML no al JS
        this.Image.push(this.trono_decrepito_img);
        this.asssetsToLoad.push(this.trono_decrepito_img);

        this.trono_decrepito_img_big = new Image();
        this.trono_decrepito_img_big.addEventListener("load", this.loadHandler.bind(this), false);
        this.trono_decrepito_img_big.src = "./img/imagenes_grandes/img_trono_decrepito_grande.png"; //La ruta es relativa al HTML no al JS
        this.Image.push(this.trono_decrepito_img_big);
        this.asssetsToLoad.push(this.trono_decrepito_img_big);

        this.ukelele_img = new Image();
        this.ukelele_img.addEventListener("load", this.loadHandler.bind(this), false);
        this.ukelele_img.src = "./img/imagenes_pequeñas/img_ukelele_pequeña.png"; //La ruta es relativa al HTML no al JS
        this.Image.push(this.ukelele_img);
        this.asssetsToLoad.push(this.ukelele_img);

        this.ukelele_img_big = new Image();
        this.ukelele_img_big.addEventListener("load", this.loadHandler.bind(this), false);
        this.ukelele_img_big.src = "./img/imagenes_grandes/img_ukelele_grande.png"; //La ruta es relativa al HTML no al JS
        this.Image.push(this.ukelele_img_big);
        this.asssetsToLoad.push(this.ukelele_img_big);

        this.circle = new Image();
        this.circle.addEventListener("load", this.loadHandler.bind(this), false);
        this.circle.src = "./img/iconos/circulo.png"; //La ruta es relativa al HTML no al JS
        this.icons.push(this.circle);
        this.asssetsToLoad.push(this.circle);

        this.sword = new Image();
        this.sword.addEventListener("load", this.loadHandler.bind(this), false);
        this.sword.src = "./img/iconos/meele_atk.png"; //La ruta es relativa al HTML no al JS
        this.icons.push(this.sword);
        this.asssetsToLoad.push(this.sword);

        this.bow = new Image();
        this.bow.addEventListener("load", this.loadHandler.bind(this), false);
        this.bow.src = "./img/iconos/distancia.png"; //La ruta es relativa al HTML no al JS
        this.icons.push(this.bow);
        this.asssetsToLoad.push(this.bow);

        this.shield = new Image();
        this.shield.addEventListener("load", this.loadHandler.bind(this), false);
        this.shield.src = "./img/iconos/defensa.png"; //La ruta es relativa al HTML no al JS
        this.icons.push(this.shield);
        this.asssetsToLoad.push(this.shield);

        this.heart = new Image();
        this.heart.addEventListener("load", this.loadHandler.bind(this), false);
        this.heart.src = "./img/iconos/vida.png"; //La ruta es relativa al HTML no al JS
        this.icons.push(this.heart);
        this.asssetsToLoad.push(this.heart);
        this.boardimgbk = new Image();
        this.boardimgbk.addEventListener("load", this.loadHandler.bind(this), false);
        this.boardimgbk.src = "./img/background.png"; //La ruta es relativa al HTML no al JS
        this.boardimg = this.boardimgbk;
        this.asssetsToLoad.push(this.boardimgbk);

        
        
    
        }  


    loadHandler() ///es asincrona y se ejecuta cuando los asssets esten cargados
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

}