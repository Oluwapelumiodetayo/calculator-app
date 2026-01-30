const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

let expression = "";

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (value === "C") {
      expression = "";
      display.value = "";
    } 
    else if (value === "=") {
      try {
        expression = expression
          .replace("×", "*")
          .replace("÷", "/")
          .replace("−", "-");

        display.value = eval(expression);
        expression = display.value;
      } catch {
        display.value = "Error";
        expression = "";
      }
    } 
    else if (value === "⌫") {
      expression = expression.slice(0, -1);
      display.value = expression;
    }
    else {
      expression += value;
      display.value = expression;
    }
  });
});
