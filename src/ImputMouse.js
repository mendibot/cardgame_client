export default class ImputMouse {
    
    constructor(canvas)
    {
        this.x                  = 0;
        this.y                  = 0;
        this.leftButtomPressed  = false;
        this.rigthButtomPressed = false;
        this.canvas             = canvas;   
     }



    canvasMousedownHandler(event)
    {
        if(event.which === 1) { // 1 representa el botón izquierdo del ratón
            // Acciones para clic izquierdo
            this.rigthButtomPressed = true;
            
        } else if(event.which === 3) { // 3 representa el botón derecho del ratón
            // Acciones para clic derecho
            // Por ejemplo, puedes añadir lógica específica para clic derecho aquí
            this.leftButtomPressed = true;
        }
    }

    canvasMouseupHandler(event)
    {
        
    if(event.which === 1) { // 1 representa el botón izquierdo del ratón
        // Acciones para clic izquierdo
        
        console.log("PRESSED=D");
        this.rigthButtomPressed = false;
        
    } else if(event.which === 3) { // 3 representa el botón derecho del ratón
        // Acciones para clic derecho
        console.log("PRESSED=I");
        // Por ejemplo, puedes añadir lógica específica para clic derecho aquí
        this.leftButtomPressed = false;
    }
    }

    canvasMousemoveHandler(event)
    {
         //Find the mouse's X and Y position on the canvas
    this.x = event.pageX;
    this.y = event.pageY;

    // console.log(this.x);
    // console.log(this.y);
    }
    canvasContextmenuHandler(event){
        event.preventDefault(); // Evitar que se muestre el menú contextual del navegador
    }

    getMousePositionOnCell(currentTurn,Grid){
        
        for(let i = 0;i < Grid.length ;i++){
            
            this.colisionCells(Grid[i],currentTurn);
            
        }
    }
    colisionCells(grid,currentTurn){
        for(let j = 0;j < grid.length ;j++){
            
            for(let u = 0;u < grid[0].length;u++){
                // console.log(currentTurn);
                if(currentTurn.player === grid[j][u].player){   
                    //console.log(grid[j][u]);
                    grid[j][u].updateCellState(this.x,this.y,this.leftButtomPressed,this.rigthButtomPressed);
                    //console.log(this.rigthButtomPressed);
                }
    
               
            }
            }
    }


    getMousePositionOnCard(decks){
        
        for(let i = 0;i < decks.length ;i++){
            
            this.colisionCards(decks[i]);
            
        }
    }
    colisionCards(deck){
        for(let j = 0;j < deck.length ;j++){
            for (let index = 0; index < deck[j].length; index++) {
                // console.log(deck);
                  
                // console.log(deck[j][index]);
                deck[j][index].updateCardState(this.x,this.y,this.leftButtomPressed,this.rigthButtomPressed,deck);
                //console.log(this.rigthButtomPressed);
                
            }
                 
            
            }
    }

    attachListeners() {

    this.canvas.addEventListener("mouseup", this.canvasMouseupHandler.bind(this), false);
    this.canvas.addEventListener("mousedown", this.canvasMousedownHandler.bind(this), false);
    this.canvas.addEventListener("mousemove", this.canvasMousemoveHandler.bind(this), false);
    this.canvas.addEventListener('contextmenu', this.canvasContextmenuHandler.bind(this), false);

    }

}