const canvas = document.getElementById("game"); // access the node
const ctx = canvas.getContext("2d"); // set drawing context to 2d
       
const canvasWidth = canvas.width
const canvasHeight = canvas.height
// FALLING FRUIT
const fruits = [] // array to hold all the fruit 
const totalFruit = 10
const radius = 15 // edge of the circles
const speed = 3 // measured in pixels

let score = 0

// create random x positions within the canvas
function randomX() {
  return Math.random() *(canvasWidth -radius * 2) + radius
}

// create the starting fruit w/ varying positions and add to the fruits arr
for (let i = 0; i < totalFruit; i++) {
  fruits.push({x: randomX(), y: Math.random() * -400,})
}

// create the game loop
function animate() {
  ctx.clearRect(0, 0, canvasWidth, canvasHeight) // start by clearing the screen on each loop
  // set score 
  ctx.fillStyle = "black";
  ctx.font = "20px Arial";
  ctx.fillText("Score: " + score, 15, 30);


  for (let i = 0; i < fruits.length; i++) { 
    let fruit = fruits[i] // each fruit
    fruit.y += speed // move down

    if (fruit.y - radius > canvasHeight) { // if bottom edge of the fruit passes the edge of the canvas
      fruit.y = -radius
      fruit.x = randomX()
    }
    
    // draw the circle
    ctx.beginPath()
    ctx.arc(fruit.x, fruit.y, radius, 0, Math.PI * 2)
    ctx.fillStyle = 'DarkOrange'
    ctx.fill()
  
  
  if (
    // bottom of fruit touches top of the basket
    fruit.y + radius >= basket.y &&
     fruit.y - radius <= basket.y + basket.height &&
    // right side of fruit is past left edge of te basket
    fruit.x + radius >= basket.x &&
    // left side of fruit is past right edge of the basket
    fruit.x - radius <= basket.x + basket.width
  ) {
    // update score
    console.log('collision')
    score += 10
    console.log(score)
   // catch the ruit/reset back to the top

    fruit.y = 0
    fruit.x = Math.random() * canvas.width
  }
  }

  basket.moveBasket(canvas)
  basket.draw(ctx)
  requestAnimationFrame(animate)
}
animate() // start the animation, falling is continuous

// CREATING PATHS??


// smiley face
/* 
ctx.beginPath();
  ctx.arc(75, 75, 50, 0, Math.PI * 2, true); // Outer circle
  ctx.moveTo(110, 75);
  ctx.arc(75, 75, 35, 0, Math.PI, false); // Mouth (clockwise)
  ctx.moveTo(65, 65);
  ctx.arc(60, 65, 5, 0, Math.PI * 2, true); // Left eye
  ctx.moveTo(95, 65);
  ctx.arc(90, 65, 5, 0, Math.PI * 2, true); // Right eye
  ctx.stroke();
  */





