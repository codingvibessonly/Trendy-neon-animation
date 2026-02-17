// Particle background
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particlesArray = [];
const colors = ['#00e5ff','#ff3cac','#00ff9c'];

class Particle{
    constructor(){
        this.x = Math.random()*canvas.width;
        this.y = Math.random()*canvas.height;
        this.size = Math.random()*2+1;
        this.speedX = Math.random()*0.5-0.25;
        this.speedY = Math.random()*0.5-0.25;
        this.color = colors[Math.floor(Math.random()*colors.length)];
    }
    update(mouse){
        this.x += this.speedX; this.y += this.speedY;
        if(mouse){
            let dx = mouse.x - this.x;
            let dy = mouse.y - this.y;
            let dist = Math.sqrt(dx*dx+dy*dy);
            if(dist < 100){
                this.x -= dx*0.02; this.y -= dy*0.02;
            }
        }
        if(this.x>canvas.width) this.x=0;
        if(this.x<0) this.x=canvas.width;
        if(this.y>canvas.height) this.y=0;
        if(this.y<0) this.y=canvas.height;
    }
    draw(){
        ctx.beginPath();
        ctx.arc(this.x,this.y,this.size,0,Math.PI*2);
        ctx.fillStyle=this.color;
        ctx.shadowColor=this.color;
        ctx.shadowBlur=5;
        ctx.fill();
    }
}

function init(){
    particlesArray=[];
    for(let i=0;i<100;i++){
        particlesArray.push(new Particle());
    }
}
init();

function animate(mouse){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    particlesArray.forEach(p=>{
        p.update(mouse);
        p.draw();
    });
    requestAnimationFrame(()=>animate(mouse));
}
animate(null);

let mouse={x:null,y:null};
window.addEventListener('mousemove',e=>{
    mouse.x=e.x; mouse.y=e.y;
});
window.addEventListener('resize',()=>{
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    init();
});
