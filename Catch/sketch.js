let weather;
let circleX = 50;
let circleY = 200;
let diameter = 50;
let snowflakes = [];
let fallingCircles = [];
let img;
let lineXPositions = [];
let showAllTaken = false;

//--------------------------------------
// RESET FUNCTION
//--------------------------------------
function resetSketch() {
  snowflakes = [];
  fallingCircles = [];
  lineXPositions = [];
  showAllTaken = false;

  // Choose only one weather
  weather = floor(random(0, 4));  // 0=rain,1=snow,2=freezing,3=clear
  console.log("Weather:", weather);

  // Create snowflakes
  for (let i = 0; i < 100; i++) {
    snowflakes.push({
      x: random(width),
      y: random(height),
      speed: random(0.5, 2),
    });
  }

  //--------------------------------------
  // Create exactly 8 circles in a row
  //--------------------------------------
  let spacing = width / 9; // 8 circles → 9 gaps
  for (let i = 1; i <= 8; i++) {
    fallingCircles.push({
      x: spacing * i,
      y: 150,
      startDelay: random(1000, 3000), // 1–3 seconds random start
      started: false,
      allowedToFall: false,
      caught: false,
      auraDiameter: 100, // each circle has its own aura
      growth: 3
    });
    lineXPositions.push(spacing * i);
  }

  //--------------------------------------
  // WEATHER RULES: how many circles fall
  //--------------------------------------
  let numberToFall = 0;

  if (weather === 2) numberToFall = 1;
  else if (weather === 0 || weather === 1) numberToFall = 2;
  else numberToFall = 8;

  let chosen = shuffle([...Array(8).keys()]).slice(0, numberToFall);
  for (let i of chosen) fallingCircles[i].allowedToFall = true;
}

function preload() {
  img = loadImage("finalg.png");
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  resetSketch();
  
}

function mousePressed() {
  for (let c of fallingCircles) {
    let d = dist(mouseX, mouseY, c.x, c.y);
    if (d < 25) { // circle radius = 50 / 2
      c.started = false;
      c.allowedToFall = false;
      c.caught = true;

      // Only navigate after clicking a circle, 1 second delay
      setTimeout(() => {
          window.location.hash = "Level1";
      }, 1000);

      break; // stop checking after first circle clicked
    }
  }
}

function draw() {
  background(50, 54, 64);

  // Header
  fill(36, 84, 255, 100);
  rect(0, 0, width, 70);
  textSize(32);
  fill(255);
  textFont("Courier New");
  textAlign(LEFT, BASELINE);
  text("Click to catch a ride", 20, 40);

  // Horizontal line
  stroke(37, 40, 46);
  strokeWeight(100);
  line(0, 150, windowWidth, 150);

  // Vertical lines
  for (let x of lineXPositions) {
    stroke(37, 40, 46);
    strokeWeight(70);
    line(x, 150, x, windowHeight);
  }

  // Weather effects
  if (weather === 0) {
    stroke(150, 100, 255, 250);
    strokeWeight(1);
    for (let i = 0; i < 100; i++) {
      let x = random(width);
      let y = random(height);
      line(x, y, x, y + 10);
    }
  } else if (weather === 1) {
    noStroke();
    fill(240);
    for (let flake of snowflakes) {
      circle(flake.x, flake.y, 2);
      flake.y += flake.speed;
      if (flake.y > height) {
        flake.y = 0;
        flake.x = random(width);
      }
    }
  } else if (weather === 2) {
    if (img) image(img, 0, 70, width, height);
  }

  // Draw circles
  for (let c of fallingCircles) {
    // Aura
    fill(36, 84, 255, 50);
    noStroke();
    circle(c.x, c.y, c.auraDiameter);

    // Main circle
    fill(36, 84, 255);
    circle(c.x, c.y, 50);

    // Animate aura
    c.auraDiameter -= c.growth;
    if (c.auraDiameter > 200 || c.auraDiameter < 10) c.growth = -c.growth;

    // Falling
    if (c.allowedToFall && !c.caught) {
      if (!c.started) {
        c.startDelay -= deltaTime;
        if (c.startDelay <= 0) c.started = true;
      }
      if (c.started) {
        c.y += 15;
      }
    }

    // Caught text
    if (c.caught) {
      fill(255);
      textSize(32);
      textAlign(CENTER, CENTER);
      textFont("Courier New");
      text("Caught!", c.x, c.y - 60);
    }
  }

  // Remove circles off screen
  for (let c of fallingCircles) {
    if (c.y > height) {
      c.allowedToFall = false;
      c.started = false;
    }
  }

  // Check if all done
  if (fallingCircles.every(c => !c.allowedToFall && !c.started && !c.caught)) {
    showAllTaken = true;
  }

  if (showAllTaken) {
    fill(255, 0, 0);
    textSize(32);
    textAlign(CENTER, CENTER);
    textFont("Courier New");
    text("No more rides available", width / 2, (height / 2));
    textSize(24);
    text("Press any key to retry", width / 2, (height / 2)+50);
  }
}

// Reset on space
function keyPressed() {
  
    resetSketch();

}
