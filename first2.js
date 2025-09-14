// Get display input
const display = document.getElementById("display");

// Append value to display
function append(value) {
    display.value += value;
}

// Clear all input
function clearDisplay() {
    display.value = "";
}

// Delete last character
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Calculate the result
function calculate() {
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Error";
    }
}
