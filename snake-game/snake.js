const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const tile = 20;
const cols = canvas.width / tile;
const rows = canvas.height / tile;
let snake = [{x: Math.floor(cols/2), y: Math.floor(rows/2)}];
let dir = {x: 0, y: 0};
let fruit = randomPos();
let score = 0;
let running = true;
const speed = 100; // ms per frame

document.getElementById('score').textContent = `Score: ${score}`;

function randomPos(){
  return {x: Math.floor(Math.random()*cols), y: Math.floor(Math.random()*rows)};
}

function loop(){
  if(!running) return;
  update();
  draw();
}

function update(){
  const head = {x: snake[0].x + dir.x, y: snake[0].y + dir.y};

  // wall collision -> game over
  if(head.x < 0 || head.x >= cols || head.y < 0 || head.y >= rows){
    gameOver();
    return;
  }

  // self collision (skip index 0 which is the previous head)
  for (let i = 1; i < snake.length; i++) {
    const part = snake[i];
    if (part.x === head.x && part.y === head.y) {
      gameOver();
      return;
    }
  }

  snake.unshift(head);

  // fruit
  if(head.x === fruit.x && head.y === fruit.y){
    score += 1;
    fruit = spawnFruit();
    document.getElementById('score').textContent = `Score: ${score}`;
  } else {
    snake.pop();
  }
}

function spawnFruit(){
  let p;
  do {
    p = randomPos();
  } while(snake.some(s => s.x === p.x && s.y === p.y));
  return p;
}

function draw(){
  // background
  ctx.fillStyle = '#0b2a1a';
  ctx.fillRect(0,0,canvas.width,canvas.height);

  // fruit
  ctx.fillStyle = '#ff3b3b';
  ctx.fillRect(fruit.x*tile, fruit.y*tile, tile, tile);

  // snake
  ctx.fillStyle = '#8cffb2';
  for(let i=0;i<snake.length;i++){
    const p = snake[i];
    ctx.fillRect(p.x*tile+1, p.y*tile+1, tile-2, tile-2);
  }
}

function gameOver(){
  running = false;
  ctx.fillStyle = 'rgba(0,0,0,0.6)';
  ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle = '#fff';
  ctx.font = '20px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Game Over — Press Space to Restart', canvas.width/2, canvas.height/2);
}

window.addEventListener('keydown', e => {
  const key = e.key;
  if(key === 'ArrowUp' || key === 'w' || key === 'W') setDir(0,-1);
  if(key === 'ArrowDown' || key === 's' || key === 'S') setDir(0,1);
  if(key === 'ArrowLeft' || key === 'a' || key === 'A') setDir(-1,0);
  if(key === 'ArrowRight' || key === 'd' || key === 'D') setDir(1,0);
  if(key === ' '){ restart(); }
});

function setDir(x,y){
  // prevent immediate reverse
  if(snake.length > 1 && snake[0].x + x === snake[1].x && snake[0].y + y === snake[1].y) return;
  dir = {x,y};
}

function restart(){
  snake = [{x: Math.floor(cols/2), y: Math.floor(rows/2)}];
  dir = {x:0,y:0};
  fruit = randomPos();
  score = 0;
  document.getElementById('score').textContent = `Score: ${score}`;
  running = true;
  draw();
}

// initial draw and start loop
draw();
setInterval(loop, speed);