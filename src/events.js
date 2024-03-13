import globals from "./globals.js";
import { canvas, ctx } from "./Constants.js";

export function canvasMousedownHandler(event){

    globals.action.mousePressed = true;
}

export function canvasMouseupHandler(event){

    globals.action.mousePressed = true;
}

export function canvasMousemoveHandler(event){

    //Find the mouse's X and Y position on the canvas
    globals.mouse.x = event.pageX - canvas.offsetLeft;
    globals.mouse.y = event.pageY - canvas.offsetTop;
}