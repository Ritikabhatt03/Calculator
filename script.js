const display = document.getElementById("display");
const button = document.querySelectorAll("button");
button.forEach(function(button){
    button.addEventListener("click", function(){
        let value = button.innerText;
        if(value==="C"){
            display.value="";
        }
        else if(value==="="){
            display.value = eval(display.value);
        }
        else{
            display.value += value;
        }
    });

});