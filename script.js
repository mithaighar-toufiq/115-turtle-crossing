
"use strict";
var KEY="tousi115",best=loadBest();
var W=640,H=480,LANES=6,ROW=H/(LANES+2);
var turtle, cars, level=1, score=0, lives=3, running=false, paused=false, raf=null, lastT=0;
var COLORS=["#d64541","#f2a03d","#3a7bd5","#e8d44d","#e6e6e6","#41b8a6"];
function loadBest(){try{return parseInt(localStorage.getItem(KEY),10)||1}catch(e){return 1}}
function saveBest(){try{localStorage.setItem(KEY,JSON.stringify(best))}catch(e){}}
function $(id){return document.getElementById(id)}
function resetTurtle(){turtle={x:W/2,y:H-ROW/2,r:17}}
function makeCars(){
 cars=[];
 for(var lane=0;lane<LANES;lane++){
  var dir=lane%2===0?1:-1;
  var speed=(1.1+level*0.35+Math.random()*0.7)*dir;
  var count=2+(level>3?1:0);
  for(var i=0;i<count;i++){
   cars.push({lane:lane,x:(i*(W/count)+Math.random()*120)%W,y:ROW*(lane+1)+ROW/2,w:74,h:34,speed:speed,color:COLORS[(lane+i)%COLORS.length]});
  }
 }
}
function hud(){$("level").textContent=level;$("score").textContent=score;$("lives").textContent=lives;$("best").textContent=best}
function start(){
 level=1;score=0;lives=3;paused=false;running=true;
 resetTurtle();makeCars();hud();
 $("msg").textContent="Level 1 — cross to the grass at the top!";
 if(raf)cancelAnimationFrame(raf);lastT=0;raf=requestAnimationFrame(loop);
}
function nextLevel(){
 level++;score+=100;
 if(level>best){best=level;saveBest()}
 resetTurtle();makeCars();hud();
 $("msg").textContent="You made it! Level "+level+" — traffic is faster now.";
}
function hit(){
 lives--;hud();
 if(lives<=0){running=false;$("msg").textContent="Game over! Final score "+score+", reached level "+level+". Press Start to play again.";draw();return}
 $("msg").textContent="Ouch! "+lives+" "+(lives===1?"life":"lives")+" left — try again.";
 resetTurtle();
}
function move(dx,dy){
 if(!running||paused)return;
 turtle.x=Math.max(turtle.r,Math.min(W-turtle.r,turtle.x+dx));
 turtle.y=Math.max(ROW/2,Math.min(H-ROW/2,turtle.y+dy));
 if(turtle.y<=ROW/2+2)nextLevel();
 draw();
}
function loop(t){
 if(!running)return;
 var dt=lastT?Math.min(50,t-lastT)/16.7:1;lastT=t;
 if(!paused){
  cars.forEach(function(c){
   c.x+=c.speed*dt*2.2;
   if(c.speed>0&&c.x-c.w/2>W)c.x=-c.w/2;
   if(c.speed<0&&c.x+c.w/2<0)c.x=W+c.w/2;
   if(Math.abs(c.x-turtle.x)<c.w/2+turtle.r-6&&Math.abs(c.y-turtle.y)<c.h/2+turtle.r-8)hit();
  });
  draw();
 }
 raf=requestAnimationFrame(loop);
}
function draw(){
 var c=$("game");if(!c||!c.getContext)return;var ctx=c.getContext("2d");if(!ctx)return;
 // grass top + bottom, road lanes between
 ctx.fillStyle="#8ecf7a";ctx.fillRect(0,0,W,ROW);ctx.fillRect(0,H-ROW,W,ROW);
 ctx.fillStyle="#3c4048";ctx.fillRect(0,ROW,W,H-2*ROW);
 ctx.strokeStyle="#f5f5f5";ctx.lineWidth=3;ctx.setLineDash([26,20]);
 for(var lane=1;lane<LANES;lane++){ctx.beginPath();ctx.moveTo(0,ROW*(lane+1));ctx.lineTo(W,ROW*(lane+1));ctx.stroke()}
 ctx.setLineDash([]);
 ctx.fillStyle="#2e6b30";ctx.font="bold 15px sans-serif";ctx.fillText("SAFE GRASS — reach here!",14,ROW/2+5);
 (cars||[]).forEach(function(car){
  ctx.fillStyle=car.color;
  ctx.beginPath();
  if(ctx.roundRect)ctx.roundRect(car.x-car.w/2,car.y-car.h/2,car.w,car.h,8);else ctx.rect(car.x-car.w/2,car.y-car.h/2,car.w,car.h);
  ctx.fill();
  ctx.fillStyle="rgba(20,30,40,.75)";ctx.fillRect(car.x-16,car.y-car.h/2+5,32,car.h-10);
  ctx.fillStyle="#ffe9a8";
  var hx=car.speed>0?car.x+car.w/2-6:car.x-car.w/2+2;
  ctx.fillRect(hx,car.y-11,4,7);ctx.fillRect(hx,car.y+4,4,7);
 });
 if(turtle){
  ctx.fillStyle="#57a75a";ctx.beginPath();ctx.ellipse(turtle.x,turtle.y,19,15,0,0,7);ctx.fill();
  ctx.fillStyle="#2e6b30";ctx.beginPath();ctx.ellipse(turtle.x,turtle.y,11,8,0,0,7);ctx.fill();
  ctx.fillStyle="#8ecf7a";ctx.beginPath();ctx.arc(turtle.x,turtle.y-17,7,0,7);ctx.fill();
  ctx.fillStyle="#1d3a1a";ctx.beginPath();ctx.arc(turtle.x-2.5,turtle.y-19,1.4,0,7);ctx.arc(turtle.x+2.5,turtle.y-19,1.4,0,7);ctx.fill();
 }
}
document.addEventListener("keydown",function(e){
 if(!e)return;var k=(e.key||"").toLowerCase(),step=ROW;
 if(k==="arrowup"||k==="w"){move(0,-step);if(e.preventDefault)e.preventDefault()}
 else if(k==="arrowdown"||k==="s"){move(0,step);if(e.preventDefault)e.preventDefault()}
 else if(k==="arrowleft"||k==="a")move(-34,0);
 else if(k==="arrowright"||k==="d")move(34,0);
 else if(k===" "){paused=!paused;$("msg").textContent=paused?"Paused.":"Resumed.";if(e.preventDefault)e.preventDefault()}
});
$("upBtn").addEventListener("click",function(){move(0,-ROW)});
$("downBtn").addEventListener("click",function(){move(0,ROW)});
$("leftBtn").addEventListener("click",function(){move(-34,0)});
$("rightBtn").addEventListener("click",function(){move(34,0)});
$("startBtn").addEventListener("click",start);
$("pauseBtn").addEventListener("click",function(){
 if(!running){$("msg").textContent="Press Start first.";return}
 paused=!paused;$("pauseBtn").textContent=paused?"Resume":"Pause";
 $("msg").textContent=paused?"Paused.":"Resumed.";
});
var touchStart=null;
$("game").addEventListener("touchstart",function(e){
 if(e&&e.touches&&e.touches[0])touchStart={x:e.touches[0].clientX,y:e.touches[0].clientY};
});
$("game").addEventListener("touchend",function(e){
 if(!touchStart||!e||!e.changedTouches||!e.changedTouches[0])return;
 var dx=e.changedTouches[0].clientX-touchStart.x,dy=e.changedTouches[0].clientY-touchStart.y;
 if(Math.abs(dx)<18&&Math.abs(dy)<18)move(0,-ROW);
 else if(Math.abs(dx)>Math.abs(dy))move(dx>0?34:-34,0);
 else move(0,dy>0?ROW:-ROW);
 touchStart=null;
});
resetTurtle();makeCars();hud();draw();
