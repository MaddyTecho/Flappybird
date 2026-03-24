const canvas = document.getElementById("flappy");
const ctx = canvas.getContext("2d");

const Canvas_Width = canvas.width = 730;
const Canvas_Height = canvas.height = 600;

const PlayerImage = new Image();
PlayerImage.src = 'f.png';
const PlayerImage2 = new Image();
PlayerImage2.src = 'ud1.png';
const PlayerImage3 = new Image();
PlayerImage3.src = 'ud.png';
let x=1;
let x1=0;
let y1=0.5;
let y2=0;
let score=0;
document.addEventListener('click', () => {
      x=x-1;
});
function animate() {
  let birdX = 100;
  let birdY = x * 100;
  let birdWidth =100;
  let birdHeight =100;
  let pipeX = 700 - x1/4 * 600;
  let pipeWidth = 100;
  let pipeTopHeight = y1 * 400;
  let pipeBottomY = 600 - y2 * 400;
  let pipeBottomHeight = y2 * 400;
  ctx.clearRect(0, 0, Canvas_Width, Canvas_Height);
  ctx.fillStyle="blue";
  ctx.font="50px Arial";
  ctx.fillText(score,350,50);
  ctx.drawImage(PlayerImage,100,birdY,birdWidth,birdHeight);
  ctx.drawImage(PlayerImage2,pipeX,0,pipeWidth, pipeTopHeight);
  ctx.drawImage(PlayerImage3,pipeX,pipeBottomY,pipeWidth,pipeBottomHeight);
  // Collision detection
  if (
    (birdX+10 < pipeX + pipeWidth && birdX-10 + birdWidth > pipeX && birdY < pipeTopHeight-10) ||
    (birdX+10 < pipeX + pipeWidth && birdX-10 + birdWidth > pipeX && birdY + birdHeight > pipeBottomY+30) ||
    (birdY <= 0 || birdY + birdHeight >= Canvas_Height+70)
  ) {
  // Draw the moment of impact first
    ctx.drawImage(PlayerImage, birdX, birdY, birdWidth, birdHeight);
    ctx.drawImage(PlayerImage2, pipeX, 0, pipeWidth, pipeTopHeight);
    ctx.drawImage(PlayerImage3, pipeX, pipeBottomY, pipeWidth, pipeBottomHeight);

  // Small pause before showing GAME OVER
    setTimeout(() => {
      ctx.clearRect(0, 0, Canvas_Width, Canvas_Height);
      ctx.fillStyle = "red";
      ctx.font = "60px Arial";
      ctx.fillText("GAME OVER", 200, 300);
      ctx.fillText("Score: " + score, 270, 370);
    }, 400); // 400ms delay (you can adjust to 300–600)
  
     return; // stop animation
}

  else{
    requestAnimationFrame(animate);
  }
  if (pipeX + pipeWidth < birdX && pipeX + pipeWidth > birdX - 5) {
    score++;
  }
  if(x1>10){
    x1=0}
  else{
    x1+=0.03;
  }
  y2=(x1>7)?Math.random():y2;
  x = (x > 8) ? 0 : x + 0.02;
  y1 = (x1 > 7) ?Math.random():y1;
  y1=(y1*400+y2*400>400)?0:y1;
};

PlayerImage.onload = () => animate();