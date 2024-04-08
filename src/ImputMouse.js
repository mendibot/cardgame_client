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

    getMousePositionOnCell(currentTurn,grid){
         
         
        for(let i = 0;i < grid.length ;i++){
            
                this.collisionCells(grid[i][currentTurn.player].grid, currentTurn) //en vez de j poner current player?
            
            
        }
        
    }
    collisionCells(grid,currentTurn){
        for(let k = 0;k < grid.length ;k++){
            
            for(let u = 0;u < grid[0].length;u++){
                //console.log(currentTurn);
                //if(currentTurn.player === grid[k][u].player){   
                    //console.log(grid[j][u]);
                    if(grid[k][u].xPos <= this.x && grid[k][u].xPos + grid[k][u].xSize > this.x && grid[k][u].yPos <= this.y && grid[k][u].yPos + grid[k][u].ySize >  this.y ){
                        grid[k][u].isCollidingWithMouse = true;
                        
                        if(this.leftButtomPressed === false && this.previusleftButtomPressed){
                            
                            grid[k][u].isPressedLeft = true;
                            
                        }
                        else{
                            grid[k][u].isPressedLeft = false;
                        }
                         if(this.rigthButtomPressed === false && this.previusRigthButtomPressed){
                          
                            grid[k][u].isPressedRight = true;
                        }
                        else{
                            grid[k][u].isPressedRight = false;
                        }
                    
                        }
                        else{
                            grid[k][u].isCollidingWithMouse = false;
                           
                            
                        }
                //}
    
               
            }
            }
    }

    collisionButton(button){
       

                    if(button.xPos <= this.x && button.xPos + button.xSize > this.x && button.yPos <= this.y && button.yPos + button.ySize >  this.y ){
                        button.isCollidingWithMouse = true;
                        
                        
                        if(this.leftButtomPressed === false && this.previusleftButtomPressed){
                            
                            button.isPressed = true;
                            
                        }
                        else{
                            button.isPressed = false;
                        }
                    
                        }
                        else{
                            button.isCollidingWithMouse = false;
                           
                            
                        }
             
    
               
            }
            
    

    getMousePositionOnCard(decks){
        
        for(let i = 0;i < decks.length ;i++){

            
            this.colisionCards(decks[i]);
            
        }
    }
    colisionCards(deck){

        for(let j = 0;j < deck.length ;j++){
            for (let index = 0; index < deck[j].deck.length; index++) {
                
                    if(deck[j].deck[index].xPos <= this.x && deck[j].deck[index].xPos + deck[j].deck[index].xSize > this.x && deck[j].deck[index].yPos <= this.y && deck[j].deck[index].yPos + deck[j].deck[index].ySize >  this.y ){
                        deck[j].deck[index].isCollidingWithMouse = true;
                    }
                    else{
                        deck[j].deck[index].isCollidingWithMouse = false;
            
                        }
                        if(this.leftButtomPressed === false && this.previusleftButtomPressed){
                    
                            deck[j].deck[index].isPressedLeft = true;
                            
                        }
                        else{
                            deck[j].deck[index].isPressedLeft = false;
                        }
                         if(this.rigthButtomPressed === false && this.previusRigthButtomPressed){
                          
                            deck[j].deck[index].isPressedRight = true;
                        }
                        else{
                            deck[j].deck[index].isPressedRight = false;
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