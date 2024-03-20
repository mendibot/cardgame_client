export default class ImputMouse {
    
    constructor(canvas)
    {
        this.x                            = 0;
        this.y                            = 0;
        this.leftButtomPressed            = false;
        this.rigthButtomPressed           = false;
        this.previusleftButtomPressed     = false;
        this.previusRigthButtomPressed    = false;
        this.canvas                       = canvas;   
     }


     update(){
       //console.log("clicl actual: " + this.rigthButtomPressed + " pClick: " + this.previusRigthButtomPressed );
        this.previusRigthButtomPressed = this.rigthButtomPressed; 
        this.previusleftButtomPressed  = this.leftButtomPressed;
     }


    canvasMousedownHandler(event)
    {
        
        if(event.which === 1 ) { // 1 representa el botón izquierdo del ratón
  
            this.leftButtomPressed = true;
          
            
        } 

        else if(event.which === 3 ) { // 3 representa el botón derecho del ratón

            
            this.rigthButtomPressed = true;
           
        }

    }

    canvasMouseupHandler(event)
    {
       
        
    if(event.which === 1) { // 1 representa el botón izquierdo del ratón
        // Acciones para clic izquierdo
        console.log("PRESSED=I");
        // Por ejemplo, puedes añadir lógica específica para clic derecho aquí
        this.leftButtomPressed = false;
        
  
        
    } else if(event.which === 3) { // 3 representa el botón derecho del ratón
        // Acciones para clic derecho
        console.log("PRESSED=D");
        this.rigthButtomPressed = false;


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
                    if(grid[j][u].xPos <= this.x && grid[j][u].xPos + grid[j][u].xSize > this.x && grid[j][u].yPos <= this.y && grid[j][u].yPos + grid[j][u].ySize >  this.y ){
                        grid[j][u].isCollidingWithMouse = true;
                        
                        if(this.leftButtomPressed === false && this.previusleftButtomPressed){
                            
                            grid[j][u].isPressedLeft = true;
                            
                        }
                        else{
                            grid[j][u].isPressedLeft = false;
                        }
                         if(this.rigthButtomPressed === false && this.previusRigthButtomPressed){
                          
                            grid[j][u].isPressedRight = true;
                        }
                        else{
                            grid[j][u].isPressedRight = false;
                        }
                    
                        }
                        else{
                            grid[j][u].isCollidingWithMouse = false;
                           
                            
                        }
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
                
                    if(deck[j][index].xPos <= this.x && deck[j][index].xPos + deck[j][index].xSize > this.x && deck[j][index].yPos <= this.y && deck[j][index].yPos + deck[j][index].ySize >  this.y ){
                        deck[j][index].isCollidingWithMouse = true;
                        if(this.leftButtomPressed === false && this.previusleftButtomPressed){
                    
                            deck[j][index].isPressedLeft = true;
                            
                        }
                        else{
                            deck[j][index].isPressedLeft = false;
                        }
                         if(this.rigthButtomPressed === false && this.previusRigthButtomPressed){
                          
                            deck[j][index].isPressedRight = true;
                        }
                        else{
                            deck[j][index].isPressedRight = false;
                        }
                    
                        }
                        else{
                            deck[j][index].isCollidingWithMouse = false;
                           
                            
                        }
                

                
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