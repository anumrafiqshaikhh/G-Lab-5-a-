// main.js
document.addEventListener("DOMContentLoaded", function () {
    let count = 0;

    const button = document.getElementById("myButton");
    const counterText = document.getElementById("counter");
    const toast = document.getElementById("toast");

    button.addEventListener("click", function () {
        count++;

        // Update counter
        counterText.textContent = `Clicked: ${count} times`;

        // Show toast notification
        toast.classList.add("show");

        // Hide toast after 2.5 seconds
        setTimeout(() => {
            toast.classList.remove("show");
        }, 2500);
    });
});