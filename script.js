const container=document.querySelector("#container");
const colorPicker=document.querySelector("#colorPicker")
 let currentColor="black";

colorPicker.addEventListener("change",()=>{
   currentColor=colorPicker.value;
})
let isDrawing=false;
document.addEventListener("mouseup", () => {
            isDrawing=false;
        });

//changing size of grid
const changeSize = (size) => {
    container.replaceChildren();

    const squareSize = 960 / size;

    for (let i = 1; i <= size * size; i++) {
        const grid = document.createElement("div");

        grid.style.width = `${squareSize}px`;
        grid.style.height = `${squareSize}px`;

        container.appendChild(grid);
        grid.addEventListener("mousedown", () => {
            isDrawing=true;
        })

        grid.addEventListener("mouseenter", () => {
            if(isDrawing){
            
            
            grid.style.backgroundColor=currentColor;


            }
            
        })

        
    }
};

changeSize(16);
const btn=document.querySelector("#size");
btn.addEventListener("click",()=>{
    let size=parseInt(prompt("enter the size of grid you want (max limit -100):"));
    console.log(size);

    if(!Number.isInteger(size)||size<1||size>10000)
    {
        alert("enter a size only between 1 and 100 please");
        return;
    }
    changeSize(size);
})



