// Get display element
let display = document.getElementById("display");

// Get all buttons
let buttons = document.querySelectorAll("button");

// Variable to store input
let currentInput = "";

// Loop through buttons
for (let i = 0; i < buttons.length; i++) {

    buttons[i].addEventListener("click", function () {

        let value = this.innerText;

        // Clear button
        if (value === "C") {
            currentInput = "";
            display.value = "";
        }

        // Equal button
        else if (value === "=") {
            try {
                currentInput = eval(currentInput);
                display.value = currentInput;
            } catch (error) {
                display.value = "Error";
            }
        }

        // Numbers and operators
        else {
            currentInput += value;
            display.value = currentInput;
        }
    });
}
