const buttons = document.querySelectorAll("button");
const display = document.getElementById("display");

buttons.forEach(btn => {
    btn.addEventListener("click", () => {

        const value = btn.textContent;

        if (!isNaN(value)) {
          if (display.value === "0") {
            display.value = "";
          }
            display.value += value;
            return;
        }

        if (value == "AC") {
            display.value = "0";
            return;
        }

        if (value == "=") {
            if (isComplete(display.value)) {
                display.value = calculate(display.value);
            }
            return;
        }


        if (value == "+") {handleOperator("+")}
        else if (value == "-") {handleOperator("-")}
        else if (value == "x") {handleOperator("*")}
        else if (value == "÷") {handleOperator("/")};
    });
});



function handleOperator(op) {


    if (isComplete(display.value)) {
        display.value = calculate(display.value);
    }

    if (display.value != "" && !isNaN(lastChar(display.value))) {
        display.value += " " + op + " ";
    }
}

function isComplete(expr) {
    const parts = expr.trim().split(" ");
    return (
        parts.length === 3 &&
        !isNaN(parts[0]) &&
        !isNaN(parts[2])
    );
}


function calculate(expr) {
    const parts = expr.trim().split(" ");
    let a = Number(parts[0]);
    let op = parts[1];
    let b = Number(parts[2]);

    switch (op) {
        case "+": return a + b;
        case "-": return a - b;
        case "*": return a * b;
        case "/": return b == 0 ? "ERROR" :  Number((a/b).toFixed(2));
    }
}

function lastChar(str) {
    return str.trim().slice(-1);
}

document.addEventListener("keydown", function(e) {
    if (e.key === "Backspace") {
      e.preventDefault(); 
        display.value = (display.value).slice(0, -1);
    } else if (e.key === "Escape") {
      e.preventDefault();
      display.value = "0";
    }
});
