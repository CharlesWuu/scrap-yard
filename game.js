'use strict';
(async()=>{
  const G=Yard,$=selector=>document.querySelector(selector);
  const canvas=$('canvas'),scene=Scene(canvas),dialog=$('dialog');
  const money=n=>n.toLocaleString('zh-CN');
  const storage='scrap-yard.v1';
  let s,muted=false,storeOK=true,dirty=false;
  try{
    s=G.restore(localStorage.getItem(storage));
    muted=localStorage.getItem('scrap-yard.silent')==='true';
  }catch{storeOK=false;}
  s=s||G.start();
  let paused='',clock=0,last=0,lastSave=0,nextEnd=0,started=s.elapsed>0,notifyTimer,hand=0,drag=null,context;
  const keys=new Set();
  const move={dir:1,moving:false,robots:[],drawList:[],dest:null,auto:false,near:null,range:0};
  const audio=(kind)=>{
    if(!context||muted||context.state!=='running')return;
    const settings={pick:[420,840,.094],sale:[850,1470,.26],machine:[150,48,.09],upgrade:[480,1480,.28],tap:[360,180,.11]};
    const [start,end,seconds]=settings[kind], t=context.currentTime;
    const wave=context.createOscillator(), gain=context.createGain();
    wave.type=kind==='machine'?'triangle':'sine';
    wave.frequency.setValueAtTime(start,t);wave.frequency.exponentialRampToValueAtTime(end,t+seconds);
    gain.gain.setValueAtTime(.001,t);gain.gain.exponentialRampToValueAtTime(.11,t+.008);
    gain.gain.exponentialRampToValueAtTime(.0001,t+seconds);
    wave.connect(gain).connect(context.destination);wave.start(t);wave.stop(t+seconds+.005);
  };
  function listen(){
    if(!window.AudioContext)return;
    context=context||new AudioContext();
    if(context.state==='suspended')context.resume().catch(()=>{});
  }
  addEventListener('pointerdown',listen,{capture:true});
  function save(){
    try{
      localStorage.setItem(storage,JSON.stringify(s));localStorage.setItem('scrap-yard.silent',String(muted));
      storeOK=true;dirty=false;lastSave=clock;
    }catch{storeOK=false;dirty=false;}
  }
  function toast(message){
    clearTimeout(notifyTimer);const el=$('.notify');el.textContent=message;
    el.classList.add('show');notifyTimer=setTimeout(()=>el.classList.remove('show'),1650);
  }
  function soundButton(){
    const waves=muted?'<path d="M20 11l9 10m0-10-9 10"/>':'<path d="M20 11q5 5 0 10m4-14q9 9 0 18"/>';
    $('#sound').innerHTML='<svg viewBox="0 0 32 32" stroke-width="3" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M3 11H8L15 5V27L8 21H3Z" fill="currentColor"/>'+waves+'</svg>';
    $('#sound').setAttribute('aria-label',muted?'开启音效':'关闭音效');
  }
  $('#sound').onclick=()=>{muted=!muted;audio('tap');soundButton();save();};
  for(const el of document.querySelectorAll('[data-art]'))el.innerHTML=shopArt(el.dataset.art);
  const details={
    grab:['夹取范围加大','解锁磁力吸取','解锁电磁枪','远程批量回收'],
    bag:['容量 6 → 12','容量 12 → 22','容量 22 → 40','容量 40 件'],
    robot:['自动捡货出售','增加至 2 台','增至 3 台并提速','3 台自动运转'],
    factory:['售价 ×1.5','售价 ×2','售价 ×3','售价 ×3']
  };
  for(const k of Object.keys(G.parts)){
    const b=document.createElement('button');b.className='part';b.id=k;
    b.innerHTML='<i></i><b></b><span class="detail"></span><span class="buy"></span>';
    b.onclick=()=>{
      if(paused||nextEnd)return;
      const price=G.price(s,k);
      if(!G.buy(s,k)){audio('tap');toast(price?'还差 '+(price-s.cash)+' 金币':'已升到最高级');return;}
      toast('已升级 · '+G.parts[k].name[s.lv[k]]);
      audio('upgrade');shop();update();save();
    };
    $('footer').append(b);
  }
  function shop(){
    for(const [k,info] of Object.entries(G.parts)){
      const el=$('#'+k),level=s.lv[k],price=G.price(s,k);
      const shown=info.name[k==='grab'&&level===0?1:level];
      el.querySelector('i').innerHTML=shopArt(k==='grab'&&level>=2?'magnet':k);
      el.querySelector('b').innerHTML=shown+(level?'<small>Lv.'+level+'</small>':'');
      el.querySelector('.detail').textContent=details[k][level];
      el.querySelector('.buy').innerHTML=price?shopArt('coin')+price:'已满级';
      el.setAttribute('aria-label',shown+'，'+details[k][level]+'，'+(price?price+' 金币':'已满级'));
      el.classList.toggle('max',!price);
    }
    while(move.robots.length<s.lv.robot){
      move.robots.push({x:scene.truck.x,y:scene.truck.y,cool:0,target:null});
    }
  }
  function drawList(){move.drawList=[...s.junk].sort((a,b)=>a.y-b.y);}
  function update(){
    const n=G.size(s.stage),pay=G.pay(s),full=s.bag.length>=G.capacity(s);
    $('#place').textContent=G.stages[s.stage].name;$('#num').textContent='0'+(s.stage+1);
    $('#count').textContent=s.sold+' / '+n;$('#bar div').style.width=s.sold/n*100+'%';
    $('#cash').textContent=money(s.cash);
    $('#bagSize').textContent=s.bag.length+' / '+G.capacity(s);
    $('#sell b').textContent=pay?'卖货 +'+money(pay):'回收车';
    $('#sell').classList.toggle('full',full);
    let cue='点击废品或拖动，靠近自动捡';
    if(G.done(s))cue='场地已清空！';
    else if(move.auto)cue='正在返回回收车';
    else if(pay)cue='点回收车卖货，装满自动返回';
    else if(s.sold && !s.lv.grab && s.cash>=18)cue='可以购买长柄夹了';
    else if(s.lv.robot)cue='机器人已自动回收并卖货';
    else if(s.stage>0)cue='靠近大件可持续拆解';
    $('#guide').textContent=cue;
    for(const k of Object.keys(G.parts))$('#'+k).classList.toggle('ready',G.price(s,k)<=s.cash);
    $('#orders').classList.toggle('ready',G.contracts(s).some((r,i)=>s.sold>=r.target&&!s.claimed.includes(i)));
    dirty=true;
  }
  function sellTrip(){
    if(!s.bag.length||move.auto||paused)return;
    move.dest=scene.delivery();move.auto=true;move.near=null;drag=null;keys.clear();update();
  }
  $('#sell').onclick=()=>{if(!s.bag.length)toast('先靠近废品装进背包');else sellTrip();};
  function deliver(){
    const amount=G.sell(s);
    if(amount){scene.sell(amount);audio('sale');}
    move.auto=false;move.dest=null;move.moving=false;
    update();save();
  }
  function nearest(p,except=[]){
    let best=Infinity,result=null;
    for(const j of s.junk){
      if(except.includes(j.id))continue;
      const d=scene.distance(p,j);
      if(d<best){best=d;result=j;}
    }
    return result;
  }
  function grab(item,who,automatic){
    const result=G.pick(s,item.id,automatic);
    if(!result)return;
    scene.collect(item,who,result.hit,automatic,result.cash);
    if(!automatic)audio(result.hit?'machine':'pick');
    if(!result.hit){
      drawList();
      if(s.sold===Math.floor(G.size(s.stage)*.5))toast('已清运一半，记得领取订单奖励');
      update();
    }
    dirty=true;
  }
  function robots(dt){
    const targets=[];
    move.robots.forEach(bot=>{
      bot.cool-=dt;
      if(!s.junk.includes(bot.target))bot.target=nearest(bot,targets)||nearest(bot);
      const j=bot.target;
      if(!j)return;
      targets.push(j.id);
      const v=scene.unit*(3.2+1.2*s.lv.robot);
      if(scene.distance(bot,j)>scene.unit*.52)scene.at(bot,j,dt*v);
      else if(bot.cool<=0){grab(j,bot,true);bot.cool=[0,.62,.44,.28][s.lv.robot];}
    });
  }
  function walk(dt){
    const p=s.player, speed=scene.unit*(6.8+s.lv.grab*.86),a=scene.area;
    const x=Number(keys.has('right'))-Number(keys.has('left')),y=Number(keys.has('down'))-Number(keys.has('up'));
    move.moving=false;
    if((x||y)&&!move.auto){
      const step=speed*dt/Math.hypot(x,y);
      p.x=Math.max(0,Math.min(1,p.x+x*step/a.w));p.y=Math.max(0,Math.min(1,p.y+y*step/a.h));
      if(x)move.dir=x;move.moving=true;move.dest=null;
    }else if(move.dest){
      if(Math.abs(p.x-move.dest.x)>.005)move.dir=Math.sign(move.dest.x-p.x);
      move.moving=true;
      if(scene.at(p,move.dest,speed*dt*(move.auto?1.44:1))){
        move.dest=null;move.moving=false;
      }
    }
    if(move.moving)dirty=true;
    if(move.auto && !move.dest)deliver();
    else if(!move.auto&&s.bag.length&&scene.distance(p,scene.truck)<scene.unit*.96)deliver();
  }
  function play(dt){
    if(!started)return;
    s.elapsed+=dt;hand-=dt;
    walk(dt);
    robots(dt);
    move.near=null;
    if(!move.auto && s.junk.length){
      const j=nearest(s.player);
      if(scene.distance(s.player,j)<move.range){
        move.near=j;
        if(hand<=0){
          grab(j,s.player,false);hand=[.26,.175,.115,.075][s.lv.grab];
        }
      }
    }
    if(s.bag.length>=G.capacity(s)||(!s.junk.length&&s.bag.length))sellTrip();
    if(G.done(s)){
      nextEnd=clock+1.02;save();move.dest=null;move.moving=false;audio('upgrade');
    }
  }
  function command(e){
    if(paused||move.auto||nextEnd)return;
    started=true;move.dest=scene.point(e.clientX,e.clientY);
  }
  canvas.onpointerdown=e=>{
    if(drag!==null||e.button!==0||move.auto)return;
    drag=e.pointerId;canvas.setPointerCapture(drag);command(e);
  };
  canvas.onpointermove=e=>{if(e.pointerId===drag)command(e);};
  canvas.onlostpointercapture=canvas.onpointercancel=canvas.onpointerup=e=>{if(e.pointerId===drag)drag=null;};
  const mapping={KeyW:'up',KeyS:'down',KeyA:'left',KeyD:'right',ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down'};
  addEventListener('keydown',e=>{
    if(paused||nextEnd)return;
    if(e.code==='Escape'){open('pause');return;}
    if(e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();sellTrip();return;}
    if(mapping[e.code]&&!move.auto){e.preventDefault();started=true;keys.add(mapping[e.code]);}
  });
  addEventListener('keyup',e=>keys.delete(mapping[e.code]));
  function close(){if(paused!=='end'){dialog.close();paused='';last=performance.now();}}
  function open(view){
    if(nextEnd&&view!=='end')return;
    keys.clear();drag=null;paused=view;save();
    const btn=(cmd,label,cls='ok')=>'<button class="btn '+cls+'" data-action="'+cmd+'">'+label+'</button>';
    let title='',html='';
    const duration=Math.floor(s.elapsed/60)+'分'+Math.floor(s.elapsed%60)+'秒';
    const stats='<div class="stats"><div>'+money(s.profits)+'<small>累计收入</small></div><div>'+s.auto+' 件<small>自动回收</small></div><div>'+duration+'<small>用时</small></div></div>';
    if(view==='pause'){
      title='休息一下';
      html=stats+'<p class="guide">点击或拖动移动，靠近废品自动捡取。电脑可用方向键或 WASD。大件需要停留拆解。点回收车或按空格卖货，装满背包自动返回。</p><p class="guide">升级工具扩大范围，机器人自动回收出售，加工厂提高卖价。清空场地并卖完货物即可进入下一站。</p>'+
        '<p>'+(storeOK?'已自动保存到当前浏览器':'当前浏览器无法存档')+'</p>'+btn('resume','继续回收')+btn('confirm','重新开局','sub');
    }else if(view==='orders'){
      title='回收订单';
      html='<p>本场已交货 '+s.sold+' / '+G.size(s.stage)+' 件</p>'+G.contracts(s).map((r,i)=>{
        const paid=s.claimed.includes(i),ok=r.target<=s.sold&&!paid;
        return '<div class="row"><i>'+shopArt('order')+'</i><div>'+['街区清洁','分类达人','回收能手'][i]+'<small>交货 '+r.target+' 件</small></div><button class="btn ok" data-action="claim'+i+'" '+(ok?'':'disabled')+'>'+(paid?'已领取':'+'+r.bonus+' 金币')+'</button></div>';
      }).join('')+'<p>过关时自动结算还没领的奖励</p>'+btn('resume','继续回收');
    }else if(view==='confirm'){
      title='从第一站重新开始？';
      html='<p>现有金币、装备和场地进度将被重置。</p>'+btn('resume','保持进度')+btn('new','确认重新开始','sub');
    }else{
      const end=s.stage===G.stages.length-1;
      title=end?'全部清空，回收大亨！':'第 '+(s.stage+1)+' 站清空！';
      html='<i class="hero">'+shopArt(end?'factory':'truck')+'</i>'+stats+'<p>本场 '+G.size(s.stage)+' 件废品已全部交货</p>';
      if(end)html+='<p>三座场地 · 八种废品 · 累计回收 '+s.collected.reduce((a,b)=>a+b,0)+' 件</p>'+btn('new','再经营一次');
      else html+='<p>金币和设备带入下一站</p>'+btn('next','前往'+G.stages[s.stage+1].name);
    }
    $('#title').textContent=title;$('section').innerHTML=html;
    $('#close').hidden=view==='end';
    if(!dialog.open)dialog.showModal();
  }
  $('#close').onclick=close;$('#pause').onclick=()=>open('pause');$('#orders').onclick=()=>open('orders');
  dialog.oncancel=e=>{e.preventDefault();close();};
  dialog.onclick=e=>{
    const cmd=e.target.dataset.action;
    if(!cmd)return;
    if(cmd==='resume')close();
    if(cmd==='confirm')open('confirm');
    if(cmd.startsWith('claim')&&G.claim(s,Number(cmd.at(-1)))){audio('sale');update();open('orders');}
    if(cmd==='new'||cmd==='next'){
      s=cmd==='next'?G.next(s):G.start();dialog.close();paused='';nextEnd=0;
      started=s.stage>0;hand=0;drag=null;
      Object.assign(move,{auto:false,dest:null,near:null,moving:false,robots:[],dir:1});
      drawList();shop();update();save();scene.resize();toast(G.stages[s.stage].name);
    }
  };
  function end(){
    nextEnd=0;
    G.contracts(s).forEach((_,i)=>G.claim(s,i));update();save();open('end');
  }
  function frame(stamp){
    const dt=Math.min(.1,Math.max(0,(stamp-last)*.001));last=stamp;
    if(!paused&&!document.hidden){
      clock+=dt;move.range=scene.unit*[1.36,1.97,2.83,3.94][s.lv.grab];
      if(!nextEnd)play(dt);
      else if(clock>=nextEnd)end();
      scene.render(s,move,dt,clock);
      if(dirty&&clock-lastSave>.5)save();
    }
    requestAnimationFrame(frame);
  }
  function suspend(){keys.clear();drag=null;save();}
  addEventListener('pagehide',suspend);addEventListener('blur',suspend);
  document.addEventListener('visibilitychange',suspend);
  await scene.ready;
  drawList();soundButton();shop();update();scene.resize();
  addEventListener('resize',()=>{scene.resize();if(move.auto)move.dest=scene.delivery();});
  $('#loading').style.opacity='0';
  if(G.done(s))end();
  requestAnimationFrame(frame);
})().catch(error=>{
  document.getElementById('loading').textContent='素材加载失败，请刷新后重试';
  console.error(error);
});
