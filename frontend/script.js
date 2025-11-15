const qtyInput = document.getElementById("qty");
const buttons = document.querySelectorAll(".qty-btn");

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        let value = parseInt(qtyInput.value);
        if (btn.textContent === "+" && value < 10) value++;
        if (btn.textContent === "-" && value > 1) value--;
        qtyInput.value = value;
    });
});
