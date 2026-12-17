const basket = { // create the basket
    width: 80,
    height: 20,
    x: 200, 
    y: 370,

    speed: 7,
    moveLeft: false,
    moveRight: false,

    moveBasket(canvas) {
        if (this.moveLeft && this.x > 0) {
            this.x -= this.speed
        }
        if (this.moveRight && this.x + this.width < canvas.width) {
            this.x += this.speed
        }
    },

    draw(ctx) { // draw the basket
        ctx.fillStyle = "Sienna";
        ctx.fillRect(this.x, this.y, this.width, this.height)
    }
}
    // add keyboard listeners
    document.addEventListener("keydown", function(event) {
        if (event.key === "ArrowLeft") {
            basket.moveLeft = true;
        } else if (event.key === "ArrowRight") {
            basket.moveRight = true
        }
    }), 
    document.addEventListener("keyup", function(event) {
        if (event.key === "ArrowLeft") {
            basket.moveLeft = false
        } else if (event.key === "ArrowRight") {
            basket.moveRight = false
        }
    })
