const display = document.getElementById("display");
const history = document.getElementById("history");
const buttons = document.querySelectorAll("button");

let expression = "";

buttons.forEach(button => {
    button.addEventListener("click", () => {

        const value = button.textContent;

        if (value === "C") {
            expression = "";
            display.value = "";
        }

        else if (value === "⌫") {
            expression = expression.slice(0, -1);
            display.value = expression;
        }

       else if (value === "=") {

    try {

        if (expression === "") return;

        history.textContent = expression;

        const result = eval(expression);

        if (!isFinite(result)) {

            display.value = "Error";
            expression = "";
            return;

        }

        display.value = result;
        expression = result.toString();

    } catch {

        display.value = "Error";
        expression = "";

    }

}

        else {
            expression += value;
            display.value = expression;
        }

    });
});

// Keyboard Support

document.addEventListener("keydown", (e) => {

    const key = e.key;

    if ("0123456789+-*/.%".includes(key)) {
        expression += key;
        display.value = expression;
    }

    else if (key === "Enter") {

        try {

            if (expression === "") return;

            const result = eval(expression);

            if (!isFinite(result)) {
                display.value = "Error";
                expression = "";
                return;
            }

            display.value = result;
            expression = result.toString();

        } catch {

            display.value = "Error";
            expression = "";

        }

    }

    else if (key === "Backspace") {

        expression = expression.slice(0, -1);
        display.value = expression;

    }

    else if (key === "Escape") {

        expression = "";
        display.value = "";

    }

});