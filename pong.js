/**
 * Super Basic Pong Game Engine
 */

class PongEngine {
  constructor(width = 800, height = 400) {
    this.width = width;
    this.height = height;
    this.paddleHeight = 80;
    this.paddleWidth = 10;
    this.ballSize = 10;
    this.paddleSpeed = 5;
    this.ballSpeedX = 4;
    this.ballSpeedY = 4;
    this.reset();
  }

  reset() {
    this.ball = {
      x: this.width / 2,
      y: this.height / 2,
      vx: this.ballSpeedX * (Math.random() > 0.5 ? 1 : -1),
      vy: this.ballSpeedY * (Math.random() > 0.5 ? 1 : -1)
    };
    this.leftPaddle = { y: this.height / 2 - this.paddleHeight / 2 };
    this.rightPaddle = { y: this.height / 2 - this.paddleHeight / 2 };
    this.score = { left: 0, right: 0 };
  }

  movePaddle(side, direction) {
    const paddle = side === 'left' ? this.leftPaddle : this.rightPaddle;
    paddle.y += direction * this.paddleSpeed;
    paddle.y = Math.max(0, Math.min(this.height - this.paddleHeight, paddle.y));
  }

  update() {
    this.ball.x += this.ball.vx;
    this.ball.y += this.ball.vy;

    if (this.ball.y <= 0 || this.ball.y >= this.height - this.ballSize) {
      this.ball.vy *= -1;
    }

    if (this.ball.x <= this.paddleWidth &&
        this.ball.y >= this.leftPaddle.y &&
        this.ball.y <= this.leftPaddle.y + this.paddleHeight) {
      this.ball.vx *= -1;
      this.ball.x = this.paddleWidth;
    }

    if (this.ball.x >= this.width - this.paddleWidth - this.ballSize &&
        this.ball.y >= this.rightPaddle.y &&
        this.ball.y <= this.rightPaddle.y + this.paddleHeight) {
      this.ball.vx *= -1;
      this.ball.x = this.width - this.paddleWidth - this.ballSize;
    }

    if (this.ball.x < 0) {
      this.score.right++;
      this.resetBall();
    } else if (this.ball.x > this.width) {
      this.score.left++;
      this.resetBall();
    }

    return this.getState();
  }

  resetBall() {
    this.ball.x = this.width / 2;
    this.ball.y = this.height / 2;
    this.ball.vx = this.ballSpeedX * (Math.random() > 0.5 ? 1 : -1);
    this.ball.vy = this.ballSpeedY * (Math.random() > 0.5 ? 1 : -1);
  }

  getState() {
    return {
      ball: { ...this.ball },
      leftPaddle: { ...this.leftPaddle },
      rightPaddle: { ...this.rightPaddle },
      score: { ...this.score }
    };
  }
}

if (typeof module !== 'undefined') {
  module.exports = PongEngine;
}
