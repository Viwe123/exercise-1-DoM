
const spellArea = document.getElementById("spellArea");
const ingredients = [...document.querySelectorAll("#ingredientsList li")]
      .map(item => item.textContent);
    
    
let countdownTimer;

    document.getElementById("generateButton").addEventListener("click", () => {
      clearInterval(countdownTimer);

let count = 3;
      spellArea.textContent = `Magic in ${count}…`;

      countdownTimer = setInterval(() => {
        count--;

        if (count > 0) {
          spellArea.textContent = `Magic in ${count}…`;
        } else {
          clearInterval(countdownTimer);

          const ingredient = ingredients[
            Math.floor(Math.random() * ingredients.length)
          ];
          const color = `hsl(${Math.floor(Math.random() * 360)}, 80%, 80%)`;

          spellArea.textContent = `Your spell is made with ${ingredient}!`;
          spellArea.style.backgroundColor = color;
        }
      }, 1000);
    });

    document.getElementById("resetButton").addEventListener("click", () => {
      clearInterval(countdownTimer);
      spellArea.textContent = "";
      spellArea.style.backgroundColor = "transparent";
    });
