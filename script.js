let display = document.getElementById("display");
let lastAnswer = "";

function appendValue(value){
    display.value += value;
    document.activeElement.blur();
}

function clearDisplay(){
    display.value = "";
}

function deleteLast(){
    display.value = display.value.slice(0,-1);
}

function percentage(){
    try{
        display.value = eval(display.value) / 100;
        lastAnswer = display.value;
    }
    catch{
        display.value = "Error";
    }
}

function squareRoot(){
    display.value += "√(";
}

function square(){
    display.value += "^2";
}

function useAns(){
    display.value = lastAnswer;
    document.activeElement.blur();
}

function calculate(){
    try{
        let expression = display.value;

        let openBrackets = (expression.match(/\(/g) || []).length;
        let closeBrackets = (expression.match(/\)/g) || []).length;

        while(closeBrackets < openBrackets){
            expression += ")";
            closeBrackets++;
        }

        expression = expression.replace(/√\(/g, "Math.sqrt(");
        expression = expression.replace(/\^2/g, "**2");

        display.value = eval(expression);
        lastAnswer = display.value;
        document.activeElement.blur();
    }
    catch{
        display.value = "Error";
    }
}

document.addEventListener("keydown", function(event){

    let key = event.key;

    if(!isNaN(key) || ['+','-','*','/','.','(',')'].includes(key)){
        event.preventDefault();
        appendValue(key);
    }
    else if(key === "Enter"){
        event.preventDefault();
        calculate();
    }
    else if(key === "Backspace"){
        event.preventDefault();
        deleteLast();
    }
    else if(key === "Escape"){
        event.preventDefault();
        clearDisplay();
    }
    else if(key === "%"){
        event.preventDefault();
        percentage();
    }
    else if(key === "r" || key === "R"){
        event.preventDefault();
        squareRoot();
    }
});