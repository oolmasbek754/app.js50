// Elementlarni olish
const countText = document.querySelector('.count');
const increaseBtn = document.querySelector('.increase');
const decreaseBtn = document.querySelector('.decrease');
const resetBtn = document.querySelector('.reset');

let count = 0;

// Increase
increaseBtn.addEventListener('click', () => {
    count++;
    updateUI();
});

// Decrease
decreaseBtn.addEventListener('click', () => {
    count--;
    updateUI();
});

// Reset
resetBtn.addEventListener('click', () => {
    count = 0;
    updateUI();
});

// UI yangilash
function updateUI() {
    countText.textContent = count;

    // Rang o‘zgaradi
    if (count > 0) {
        countText.style.color = "green";
    } else if (count < 0) {
        countText.style.color = "red";
    } else {
        countText.style.color = "black";
    }
}
