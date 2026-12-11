class Button {
  constructor(tempX, tempY, tempW, tempH, tempName, tempFunction) {
    this.x = tempX;
    this.y = tempY;
    this.w = tempW;
    this.h = tempH;
    this.name = tempName;
    this.color = 0;
    this.buttonFunction = tempFunction;
  }

  rollover(px, py) {
    // Check whether the pointer is inside the button's center-based bounds and update its hover color.
    if (
      px > this.x - this.w / 2 &&
      px < this.x + this.w / 2 &&
      py > this.y - this.h / 2 &&
      py < this.y + this.h / 2
    ) {
      this.color = 0;
      return true;
    } else {
      this.color = 0;
      return false;
    }
  }

  show() {
    fill(this.color);
    rectMode(CENTER);
    rect(this.x, this.y, this.w, this.h);
    fill(50,240,255);
    textAlign(CENTER);
    text(this.name, this.x, this.y);
  }
}
