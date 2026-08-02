function ClickHello() {
    document.getElementById("winnerText").textContent = "Chocolate! 🍫🍫";
    document.getElementById("winnerPopup").style.display = "flex";

    requestAnimationFrame(() => {
        confetti({
            particleCount: 150,
            spread: 80,
            origin: { y: 0.6 }
        });
    });
}

document.getElementById("closePopup").addEventListener("click", () => {
    document.getElementById("winnerPopup").style.display = "none";
});