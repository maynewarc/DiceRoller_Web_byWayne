function rollDice() {
    const diceNum = document.getElementById("diceNum").value;
    const diceResult = document.getElementById("diceResult");
    const diceImages = document.getElementById("diceImages");
    const diceValues = [];
    const imageValues = [];

    for(let count = 0; count < diceNum; count++) {
        const diceValue = Math.floor(Math.random() * 6) + 1;
        diceValues.push(diceValue);
        imageValues.push(`<img src="images/${diceValue}.svg" alt="Dice ${diceValue}">`);
    }

    diceResult.textContent = `Dice: ${diceValues.join(", ")}`;
    diceImages.innerHTML = imageValues.join("");
}

function clearDice() {
    document.getElementById("diceNum").value = 1; // Reset input to default
    document.getElementById("diceResult").textContent = ""; // Clear result text
    document.getElementById("diceImages").innerHTML = ""; // Clear images
}