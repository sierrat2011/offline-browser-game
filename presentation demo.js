let x = 150
let y = 30
let radius = 20
let fall = 2



function drawCircle() {
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fillStyle = "pink"
  ctx.fill()
}

function fallAnimation() {
  ctx.clearRect(0, 0, canvas.clientWidth, canvas.height) // clear the canvas on each loop
  y += fall // move the circle down

  // reset to the top of the canvas after it passes the bottom
  if (y - radius > canvas.height) {
    y = -radius // -radius places the circle above the top edge of canvas
  }
  drawCircle() // draw the circle again
  requestAnimationFrame(fallAnimation) // repeat this animation
}

fallAnimation()

// add to index.html <script src="presentation demo.js"></script>