let exitImg;

function preload() {

  exitImg = loadImage("Exit_8.jpg");
}

function setup() {
  createCanvas(1000, 700);
  rectMode(CORNER);
  textAlign(CENTER, CENTER);
}

function draw() {
  background(0);

 
  let cellSize = 90;

  for (let y = 0; y < height; y += cellSize) {
    for (let x = 0; x < width; x += cellSize) {

      fill(255);
      stroke(0);
      strokeWeight(2);

      rect(x, y, cellSize, cellSize);
    }
  }

  let imgScale = 0.1;

  let imgW = exitImg.width * imgScale;
  let imgH = exitImg.height * imgScale;

  image(
    exitImg,
    width / 2 - imgW / 2,
    height / 2 - imgH / 2,
    imgW,
    imgH
  );

  fill(255);
  stroke(0);
  strokeWeight(6);

  textSize(42);
  textStyle(BOLD);

  text("gbda 302", width / 2, height - 60);
}