'use strict';
function Scene(canvas) {
  const c=canvas.getContext('2d'),images={},tau=Math.PI*2;
  const jobs=[...Yard.kinds,'robot','factory','coin','bag','magnet'];
  const ready=Promise.all(jobs.map(async key=>{
    const img=images[key]=new Image();
    img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(Yard.kinds.includes(key)?salvageArt(key):shopArt(key));
    await img.decode();
  }));
  let w,h,area,unit,particles=[],now=0;
  const truck={x:.133,y:.705};
  const limit=(x,a,b)=>Math.min(b,Math.max(a,x));
  const px=p=>area.x+p.x*area.w, py=p=>area.y+p.y*area.h;
  const point=(x,y)=>({x:limit((x-area.x)/area.w,0,1),y:limit((y-area.y)/area.h,0,1)});
  const distance=(a,b)=>Math.hypot((a.x-b.x)*area.w,(a.y-b.y)*area.h);
  function resize(){
    const d=Math.min(2,devicePixelRatio||1);
    w=canvas.clientWidth;h=canvas.clientHeight;
    canvas.width=w*d;canvas.height=h*d;c.setTransform(d,0,0,d,0,0);
    const top=Math.max(h*.302,document.querySelector('#goal').getBoundingClientRect().bottom+20);
    const bottom=document.querySelector('.hint').getBoundingClientRect().top-7;
    area={x:w*.035,w:w*.93,y:top,h:Math.max(58,bottom-top)};
    unit=Math.min(Math.max(25,Math.min(w*.092,h*.067)),94);
    const el=document.querySelector('#sell');
    el.style.width=1.05*Math.min(w*.193,h*.215)+'px';
    el.style.left=px(truck)+'px';el.style.top=py(truck)+'px';
    particles=[];
  }
  function at(p,goal,speed){
    const dist=distance(p,goal);
    const f=dist?Math.min(1,speed/dist):1;
    p.x+=(goal.x-p.x)*f;p.y+=(goal.y-p.y)*f;
    return f>=1;
  }
  function ellipse(x,y,rx,ry,color,line=0){
    c.beginPath();c.ellipse(x,y,rx,ry,0,0,tau);
    if(line){c.lineWidth=line;c.strokeStyle=color;c.stroke();}
    else{c.fillStyle=color;c.fill();}
  }
  function text(label,x,y,size,color='#fff3bd'){
    c.font='1000 '+size+'px "Microsoft YaHei",sans-serif';c.textAlign='center';
    c.textBaseline='middle';c.lineJoin='round';c.lineWidth=Math.max(3,size*.24);c.strokeStyle='#18303e';
    c.strokeText(label,x,y);c.fillStyle=color;c.fillText(label,x,y);
  }
  function image(key,x,y,sz,angle=0){
    c.save();c.translate(x,y);c.rotate(angle);c.drawImage(images[key],-sz/2,-sz/2,sz,sz);c.restore();
  }
  function scrap(j){
    const x=px(j),y=py(j),key=Yard.kinds[j.type];
    const size=unit*[.85,.76,1,.91,1.10,1.32,1.72,2.24][j.type]*(.96+j.y*.095);
    ellipse(x+2,y+size*.29,size*.44,size*.16,'#72361353');
    image(key,x,y,size,Math.sin(j.id*2.718)*(j.type<2?.62:.136));
    if(j.hp<Yard.hits[j.type]){
      c.fillStyle='#162f40';c.fillRect(x-size*.37,y-size*.53,size*.74,7);
      c.fillStyle='#ffe04f';c.fillRect(x-size*.37+1,y-size*.53+1,(size*.74-2)*j.hp/Yard.hits[j.type],5);
    }
  }
  function conveyor(s){
    const x=px(truck),y=py(truck),length=unit*1.93;
    if(!s.lv.factory)return;
    const left=x-length*.61,top=y-unit*1.96;
    c.save();c.translate(left,top);
    c.fillStyle='#193545';c.fillRect(-unit*.27,0,unit*.54,unit*1.89);
    c.fillStyle='#405a61';c.fillRect(-unit*.2,0,unit*.4,unit*1.89);
    for(let i=0;i<6;i++){
      c.fillStyle='#c5c6a3';c.fillRect(-unit*.178,unit*(i+now*3%1)*.23,unit*.36,2.7);
    }
    c.restore();
    image('factory',left,top,unit*1.61+.07*unit*Math.sin(now*4));
    for(let i=0;i<3;i++){
      const t=(now*.62+i/3)%1;
      ellipse(left-unit*.34+t*unit*.28,top-unit*(.6+t*.8),unit*.21*t,unit*.18*t,'rgba(255,255,245,'+(1-t)*.8+')');
    }
  }
  function runner(b,i){
    const x=px(b),y=py(b),r=unit*1.12;
    ellipse(x,y+r*.34,r*.45,r*.17,'#6c39194d');
    image('robot',x,y+Math.sin(now*7+i)*2,r,Math.sin(now*5+i)*.085);
  }
  function burst(m){
    if(particles.length<140)particles.push({...m,t:0});
  }
  function collect(item,p,hit,automatic,cash){
    const x=px(item),y=py(item);
    if(!hit)burst({kind:'fly',id:Yard.kinds[item.type],x,y,target:p,life:.27});
    else burst({kind:'hit',x,y,life:.33});
    for(let i=0;i<4;i++)burst({kind:'dot',x,y,dx:Math.random()*unit*1.5-unit*.75,dy:-Math.random()*unit,life:.38});
    if(automatic&&cash)burst({kind:'cash',x,y,cash,life:.62});
  }
  function sell(cash){
    const x=px(truck),y=py(truck);
    burst({kind:'cash',x,y:y-unit*1.15,cash,life:1,large:true});
    const wallet=document.querySelector('.money').getBoundingClientRect();
    for(let i=0;i<6;i++)burst({kind:'gold',x,y:y-unit*.9,toX:wallet.left+7,toY:wallet.top+wallet.height*.5,life:.55+i*.075});
  }
  function drawFX(dt){
    for(const o of particles){
      o.t+=dt;
      const t=Math.min(1,o.t/o.life),x=o.x,y=o.y;
      c.save();c.globalAlpha=Math.min(1,(1-t)*3);
      if(o.kind==='fly'){
        image(o.id,x+(px(o.target)-x)*t,y+(py(o.target)-y)*t-Math.sin(t*Math.PI)*unit,unit*(.85-t*.65),5*t);
      }else if(o.kind==='cash')text('+'+o.cash,x,y-unit*(.4+1.6*t),o.large?26:17,'#ffe152');
      else if(o.kind==='gold')image('coin',x+(o.toX-x)*t,y+(o.toY-y)*t-80*Math.sin(t*Math.PI),21);
      else if(o.kind==='hit')text('✦',x,y-25*t,26,'#ffe45c');
      else ellipse(x+t*o.dx,y+t*o.dy+t*t*unit*.35,3.4,3.4,'#fff4b6');
      c.restore();
    }
    particles=particles.filter(o=>o.t<o.life);
  }
  function render(s,move,dt,time){
    now=time;
    c.clearRect(0,0,w,h);
    const x=px(s.player),y=py(s.player);
    const reach=move.range;
    c.save();c.setLineDash([8,6]);c.lineDashOffset=-time*13;
    ellipse(px(truck),py(truck),unit*1.58,unit*.68,'#fffdaf',3);
    ellipse(x,y,reach,reach,s.lv.grab>=2?'#59ffea26':'#ffffe333');
    ellipse(x,y,reach,reach,s.lv.grab>=2?'#dcfff5':'#fffce4',2);
    c.restore();
    if(move.dest&&!move.auto){
      const xx=px(move.dest),yy=py(move.dest);
      ellipse(xx,yy,17,8,'#048b7d',4);ellipse(xx,yy,13,6,'#e5ffc2',3);
    }
    conveyor(s);
    for(const j of move.drawList) scrap(j);
    if(move.near && s.lv.grab>=2){
      c.save();c.strokeStyle='#fffca1';c.lineWidth=3;c.beginPath();c.moveTo(x+unit*.46*move.dir,y-unit*.46);
      c.quadraticCurveTo(x,y+unit*.1,px(move.near),py(move.near));c.stroke();c.restore();
    }
    move.robots.forEach(runner);
    drawWorker(c,x,y+unit*.3,unit*(w/h<1?1.95:2.02),{dir:move.dir,moving:move.moving,time,gear:s.lv.grab,load:s.bag.length/Yard.capacity(s)});
    drawFX(dt);
  }
  function delivery(){
    const width=document.querySelector('#sell').offsetWidth;
    return {x:truck.x+(width*.5+unit*.61)/area.w,y:truck.y+.02};
  }
  return {ready,resize,point,at,distance,render,truck,delivery,collect,sell,get unit(){return unit},get area(){return area}};
}
