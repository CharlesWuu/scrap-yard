'use strict';
const Yard=(()=>{
  const kinds=['bottle','can','box','tire','tv','fridge','car','plane'];
  const labels=['塑料瓶','易拉罐','纸箱','废轮胎','旧电视','冰箱','报废汽车','退役飞机'];
  const worth=[3,4,6,9,14,19,46,120];
  const hits=[1,1,1,2,3,4,8,18];
  const stages=[
    {name:'巷口回收点',amount:[20,16,12,0,0,0,0,0]},
    {name:'旧家电市场',amount:[8,12,14,20,20,10,0,0]},
    {name:'退役运输场',amount:[9,12,18,26,22,16,16,1]}
  ];
  const parts={
    grab:{name:['徒手','长柄夹','强力磁铁','电磁枪'],cost:[18,95,350]},
    bag:{name:['小背篓','大背包','双层包','扩容背包'],cost:[32,120,360]},
    robot:{name:['分拣机器人','分拣机器人','双机小队','自动车队'],cost:[80,235,680]},
    factory:{name:['加工厂','压缩打包','拆解车间','熔炼厂'],cost:[60,185,530]}
  };
  const capacity=s=>[6,12,22,40][s.lv.bag];
  const price=(s,k)=>parts[k].cost[s.lv[k]];
  const multiplier=s=>[1,1.5,2,3][s.lv.factory];
  const value=(s,type)=>Math.ceil(worth[type]*multiplier(s));
  const pay=s=>s.bag.reduce((n,t)=>n+value(s,t),0);
  const size=stage=>stages[stage].amount.reduce((a,b)=>a+b,0);
  const done=s=>s.sold===size(s.stage);
  const piles=[[.17,.22],[.405,.155],[.68,.205],[.852,.355],[.767,.738],[.492,.84]];
  function scatter(stage){
    const result=[];
    let group=0;
    stages[stage].amount.forEach((n,type)=>{
      for(let i=0;i<n;i++){
        const id=result.length;
        if(i%6===0)group=(group+1)%6;
        const center=piles[group], index=Math.floor(id/6)%6*6+i%6;
        const a=(index*2.4+group*1.23), radius=i%6===0?.018:.055+(i%6)*.014;
        let x=center[0]+Math.sin(a)*radius;
        let y=center[1]+Math.cos(a)*radius*1.08;
        if(type===7){x=.7;y=.46;}
        result.push({id,type,x,y,hp:hits[type]});
      }
    });
    return result;
  }
  function start(){
    return {v:1,stage:0,junk:scatter(0),bag:[],cash:0,sold:0,profits:0,elapsed:0,auto:0,
      lv:{grab:0,bag:0,robot:0,factory:0},player:{x:.365,y:.566},collected:kinds.map(()=>0),claimed:[]};
  }
  function next(s){
    if(!done(s) || s.stage===stages.length-1)return null;
    return {...s,stage:s.stage+1,junk:scatter(s.stage+1),sold:0,claimed:[],player:{x:.365,y:.566}};
  }
  function buy(s,k){
    const cost=price(s,k);
    if(!cost || cost>s.cash)return false;
    s.cash-=cost;s.lv[k]++;
    return true;
  }
  function pick(s,id,automatic=false){
    const i=s.junk.findIndex(j=>j.id===id);
    if(i<0 || (!automatic && s.bag.length>=capacity(s)))return null;
    const item=s.junk[i];
    item.hp-=automatic?Math.max(1,s.lv.robot):[1,2,4,7][s.lv.grab];
    if(item.hp>0)return {item,hit:true,cash:0};
    s.junk.splice(i,1);
    s.collected[item.type]++;
    let cash=0;
    if(automatic){
      cash=value(s,item.type);s.auto++;s.sold++;s.profits+=cash;s.cash+=cash;
    }else s.bag.push(item.type);
    return {item,hit:false,cash};
  }
  function sell(s){
    const bill=pay(s);
    s.cash+=bill;s.profits+=bill;s.sold+=s.bag.length;s.bag=[];
    return bill;
  }
  function contracts(s){
    const n=size(s.stage);
    return [.2,.5,.8].map((f,i)=>({target:Math.floor(n*f),bonus:[18,34,60][i]*(s.stage+1)}));
  }
  function claim(s,i){
    const row=contracts(s)[i];
    if(!row || s.claimed.includes(i) || row.target>s.sold)return false;
    s.claimed.push(i);s.cash+=row.bonus;s.profits+=row.bonus;
    return true;
  }
  function restore(json){
    const natural=n=>Number.isSafeInteger(n)&&n>=0;
    try {
      const s=JSON.parse(json);
      if(s.v!==1 || !natural(s.stage) || !stages[s.stage] || !Number.isFinite(s.elapsed) || s.elapsed<0
        || ![s.cash,s.sold,s.auto,s.profits].every(natural)
        || ![s.player.x,s.player.y].every(v=>Number.isFinite(v)&&v>=0&&v<=1)
        || !Object.keys(parts).every(k=>natural(s.lv[k])&&s.lv[k]<=3)
        || !Array.isArray(s.collected)||s.collected.length!==kinds.length||!s.collected.every(natural)
        || !Array.isArray(s.bag)||s.bag.length>capacity(s)||!s.bag.every(v=>natural(v)&&v<kinds.length)
        || !Array.isArray(s.claimed)||!s.claimed.every(v=>natural(v)&&v<3)
        || !Array.isArray(s.junk)||s.junk.length+s.bag.length+s.sold!==size(s.stage)
        || new Set(s.junk.map(j=>j.id)).size!==s.junk.length)return null;
      const source=scatter(s.stage);
      if(!s.junk.every(j=>natural(j.id)&&source[j.id].type===j.type&&source[j.id].x===j.x
        &&source[j.id].y===j.y&&natural(j.hp)&&j.hp>0&&j.hp<=hits[j.type]))return null;
      return s;
    }catch{return null;}
  }
  return {kinds,labels,worth,hits,stages,parts,capacity,value,pay,size,price,done,start,next,buy,pick,sell,contracts,claim,restore};
})();
if(typeof module!=='undefined')module.exports=Yard;
