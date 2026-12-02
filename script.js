const gameArea = document.getElementById("game-area");
const scoreDisplay = document.getElementById("score");

let score = 0;
let movementSpeed= 0.5;
let isPaused = false;

const numberOfBubbles=15;

//defalt colors
const defaultColors = [
    "lightblue",
    "pink",
    "lavender",
    "red",
    "green"
];

//color blind
const friendlyColors = [
    "#2864B4",
    "#D87519",
    "#7950A5",
    "#C34F83",
    "#E8C547"
];

//grayscale
const grayscaleColors = [
    "#333333",
    "#555555",
    "#777777",
    "#999999",
    "#bbbbbb"
];

//symbols
const symbols = ["●", "♦", "▲", "☀", "❆", "❤"];

//making bubbles
function createBubbles() {
    for (let i = 0; i < numberOfBubbles; i++) {
        const bubble = document.createElement("div");
        bubble.setAttribute("tabindex", "0");
        bubble.setAttribute("role", "button");
        bubble.classList.add("bubble");

        //size
        const size = Math.random() * 35 + 35;
        bubble.style.width = size + "px";
        bubble.style.height = size + "px";

        //start position
        bubble.style.left =
            Math.random() * (gameArea.clientWidth - size) + "px";
        bubble.style.top =
            Math.random() * (gameArea.clientHeight - size) + "px";

        //target star
        if (i === 0) {
            bubble.classList.add("target");
            bubble.style.backgroundColor = "#168A50";
            bubble.textContent = "✪";
            bubble.dataset.target = "true";
        } else {
            //other bubble and patterns
            bubble.textContent =
                symbols[Math.floor(Math.random() * symbols.length)];
            bubble.dataset.target = "false";
        }
        //clicks
        function selectBubble() {
            if (bubble.dataset.target === "true") {
                score++;
                scoreDisplay.textContent = score;
                alert("YOU FOUND IT!!!! GREAT!!");

                //remove the old target
                bubble.dataset.target = "false";
                bubble.classList.remove("target");
                bubble.textContent = symbols[Math.floor(Math.random() * symbols.length)];

                const palette = document.getElementById("color-setting").value;
                let selectedColors = defaultColors;
                if (palette === "friendly") {
                    selectedColors = friendlyColors;
                } else if (palette === "grayscale") {
                    selectedColors = grayscaleColors;
                }

                //new color for old target
                const regularColors = selectedColors.filter(color => color !== "green");
                bubble.style.backgroundColor =
                    regularColors[Math.floor(Math.random() * regularColors.length)];

                //get all bubbles, not the used one
                const otherBubbles = Array.from(bubbles).filter(function(item) {
                    return item !== bubble;
                });

                //pick new target
                const newTargetIndex = Math.floor(Math.random() * otherBubbles.length);
                const newTarget = otherBubbles[newTargetIndex];

                //make new bubble target
                newTarget.dataset.target = "true";
                newTarget.classList.add("target");
                newTarget.textContent = "✪";
                newTarget.style.backgroundColor = "#168A50";
            } else {
                alert("you didn't get it... try again!");
            }
        }

        //mouse controls
        bubble.addEventListener("click", selectBubble);

        //keyboard
        bubble.addEventListener("keydown", function(event) {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                selectBubble();
            }
        });

        gameArea.appendChild(bubble);
            }
        }


//creating the bubbles
createBubbles();

//find all bubbles after being made
const bubbles = document.querySelectorAll(".bubble");

//apply the ideal colors
function updateColors() {
    const palette = document.getElementById("color-setting").value;
    let selectedColors = defaultColors;
    if (palette === "friendly") {
        selectedColors = friendlyColors;
    } else if (palette === "grayscale") {
        selectedColors = grayscaleColors;
    }

    bubbles.forEach(function(bubble) {
        if (bubble.dataset.target === "true") {
            bubble.style.backgroundColor = "#168A50";
        } else {
            bubble.style.backgroundColor =
                selectedColors[Math.floor(Math.random() * selectedColors.length)];
        }
    });
}

//bubble movements
bubbles.forEach(function(bubble) {
    bubble.x = parseFloat(bubble.style.left);
    bubble.y = parseFloat(bubble.style.top);
    bubble.speedX =
        (Math.random() - 0.5) * 2 * movementSpeed;
    bubble.speedY =
        (Math.random() - 0.5) * 2 * movementSpeed;
});

//moving bubbles
function moveBubbles() {
    if (!isPaused) {
        bubbles.forEach(function(bubble) {
            const maxX = gameArea.clientWidth - bubble.offsetWidth;
            const maxY = gameArea.clientHeight - bubble.offsetHeight;
            bubble.x += bubble.speedX;
            bubble.y += bubble.speedY;

            //bounce off edge
            if (bubble.x <= 0 || bubble.x >= maxX) {
                bubble.speedX *= -1;
            }
            if (bubble.y <= 0 || bubble.y >= maxY) {
                bubble.speedY *= -1;
            }

            //keep bubbles contained
            bubble.x = Math.max(0, Math.min(bubble.x, maxX));
            bubble.y = Math.max(0, Math.min(bubble.y, maxY));
            bubble.style.left = bubble.x + "px";
            bubble.style.top = bubble.y + "px";
        });
    }
    requestAnimationFrame(moveBubbles);
}

//movement speed
document.getElementById("speed-setting").addEventListener("change", function() {
    movementSpeed = Number(this.value);
    bubbles.forEach(function(bubble) {
        bubble.speedX =
             (Math.random() - 0.5) * 2 * movementSpeed;
        bubble.speedY =
             (Math.random() - 0.5) * 2 * movementSpeed;
    });
});

//color palette change
document.getElementById("color-setting").addEventListener("change", updateColors);

//pause
document.getElementById("pause-button").addEventListener("click", function() {
    isPaused = !isPaused;
    this.textContent = isPaused ? "Resume" : "Pause";
});
 //animation
 moveBubbles();