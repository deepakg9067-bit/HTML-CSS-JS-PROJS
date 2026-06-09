let board = document.querySelector(".board");
let FoodX;
let FoodY;
let SnakeX = 3;
let SnakeY = 5;

let snakeBody = [];

let velocityX = 0;
let velocityY = 0;

function randomFoodPosition() {
  FoodX = Math.floor(Math.random() * 14) + 1;
  FoodY = Math.floor(Math.random() * 14) + 1;
}

function moveSnake(e) {
  if (e.key === "ArrowUp") {
    velocityX = 0;
    velocityY = -1;
  } else if (e.key === "ArrowDown") {
    velocityX = 0;
    velocityY = 1;
  } else if (e.key === "ArrowLeft") {
    velocityX = -1;
    velocityY = 0;
  } else if (e.key === "ArrowRight") {
    velocityX = 1;
    velocityY = 0;
  }
  main();
}

function main() {
  if (SnakeX === FoodX && SnakeY === FoodY) {
    randomFoodPosition();
    snakeBody.push([FoodX, FoodY]);
    console.log(snakeBody);
  }
  for (let i = snakeBody.length; i > 0; i--) {
    snakeBody[i] = snakeBody[i - 1];
  }
  let setHtml = `<div class="food" style="grid-area: ${FoodY}/${FoodX}"></div>;`;

  SnakeX += velocityX;
  SnakeY += velocityY;

  snakeBody[0] = [SnakeX, SnakeY];

  for (let i = 0; i < snakeBody.length; i++) {
    setHtml += `<div class="snake-head" style="grid-area: ${snakeBody[i][1]}/${snakeBody[i][0]}"></div>;`;
  }

  board.innerHTML = setHtml;
}

randomFoodPosition();
main();

document.addEventListener("keydown", moveSnake);
