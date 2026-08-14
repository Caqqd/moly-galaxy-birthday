const canvas=document.getElementById("stars");
const ctx=canvas.getContext("2d");
let stars=[];
function resize(){
  canvas.width=innerWidth*devicePixelRatio;
  canvas.height=innerHeight*devicePixelRatio;
  ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);
  stars=Array.from({length:Math.min(220,Math.floor(innerWidth/4))},()=>({
    x:Math.random()*innerWidth,y:Math.random()*innerHeight,
    r:Math.random()*1.5+.2,a:Math.random(),s:Math.random()*.018+.004
  }));
}
function draw(){
  ctx.clearRect(0,0,innerWidth,innerHeight);
  for(const st of stars){
    st.a+=st.s;
    const alpha=.25+.35*(Math.sin(st.a*8)+1);
    ctx.beginPath();ctx.arc(st.x,st.y,st.r,0,Math.PI*2);
    ctx.fillStyle=`rgba(235,230,255,${alpha})`;ctx.fill();
  }
  requestAnimationFrame(draw);
}
addEventListener("resize",resize);resize();draw();

document.getElementById("enterBtn").addEventListener("click",()=>{
  document.querySelector(".story").scrollIntoView({behavior:"smooth"});
});

const observer=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add("visible")});
},{threshold:.15});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));

document.getElementById("giftBtn").addEventListener("click",e=>{
  document.getElementById("giftMessage").classList.add("show");
  e.currentTarget.textContent="✨ The galaxy has spoken";
  e.currentTarget.disabled=true;
});
