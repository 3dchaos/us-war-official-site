/* V2.5 player-facing preview. No connections to the world server. */
function countyGold({n,h,r,k,b,f,e,s,p,mode=0}) {
  const tier=n<12?0:n<18?1:2;
  const ref=r===1?3000:r===2?1500:r===3?800:r<=6?600:r<=12?400:r<=18?250:150;
  const place=150+Math.floor((ref-150)*([16,30,52][tier]+2*n)*h*Math.min(n-r,3)/(300*n));
  const human=100*Math.min(k,3)+60*Math.min(3,Math.max(0,k-3))+30*Math.min(4,Math.max(0,k-6));
  const bots=Math.min(b,5)*12;
  const wild=Math.min([120,220,340][tier],Math.min(20,f)*4+Math.min(5,e)*20+Math.min(2,s)*80);
  let label='连续战绩',desc='本局未进入前三或倒数三名',extra=0,after=0;
  if(mode>=2||n<6||h<4){
    after=p;
    desc=mode===2?'作废局不发奖，连续记录保留':mode===3?'陪练指令认输只发保底':h===1?'单人场最高 500，连续记录保留':'不足 6 席或 4 名真人，连续记录保留';
  }else if(mode===1){
    desc='未正常完赛或未达参与条件，连续记录清零';
  }else if(r>=n-2){
    after=Math.max(-5,Math.min(0,p)-1);
    label='末班补票'; extra=20*(-after-1);
    desc='连续倒数三名 · 第 '+(-after)+' 档';
  }else{
    after=r<=3?Math.min(5,Math.max(p,0)+1):0;
    if(p<0){
      label='翻身奖'; extra=20*Math.min(4,-p)+10;
      desc=after?'冲出倒三，登上领奖台':'冲出倒三，连续记录清零';
    }else if(after){
      label='常胜奖'; extra=Math.floor(place*(after-1)/20);
      desc='连续前三 · 第 '+after+' 档';
    }
  }
  const items=mode>=2?[mode===3?150:0,0,0,0,0]:[place,human,bots,wild,extra];
  const gross=items.reduce((sum,v)=>sum+v,0);
  const total=h===1?Math.min(500,gross):gross;
  return {tier,label,desc,items,gross,total,after};
}
if(typeof module!=='undefined') module.exports=countyGold;
if(typeof document!=='undefined') (()=>{
  const maps=[
    ['自由街区','S',18,'雨夜影院','01:15　末场倒数','银幕前有书，暗巷里有药。灯亮后穿过光束，身后会留下短暂的脚印。','06:20　最后一度电','在旅馆或餐厅的供电区独占 3 秒。通电的一边先开箱，整排灯牌也会亮起。'],
    ['西桥河谷','M',32,'清晨水闸','02:30　上游开闸','水闸亮灯，南浅滩即将涨水。时间不够就改走北公路桥或中段钢桥。','10:30　漂来的货单','上游独占打捞区 3 秒可以提前截货。让箱子漂到下游，奖励更好，埋伏的人也更多。'],
    ['自由县','L',60,'白昼公路','12:00　公路分流','留意翻转的路牌。两条路去往不同的物资点，进圈时间也不同。','28:00　掉队的货车','从两条候选公路中找新鲜油迹和故障灯，提前守在交叉口也能等到抢货的人。']
  ];
  const root=document.querySelector('#county25');
  const get=id=>root.querySelector('[data-v="'+id+'"]');
  const factors={n:['开战总席',2,24],h:['其中真人',1,24],r:['本局名次',1,24],k:['击杀真人',0,23],b:['击杀机器人',0,23],f:['普通怪',0,20],e:['精英怪',0,5],s:['首领',0,2],p:['上局累计',-5,5],mode:['结算状态',0,3]};
  const stages=['正常参战','退赛或未达参与条件','对局作废','陪练认输'];
  const state={n:8,h:4,r:3,k:1,b:2,f:6,e:1,s:0,p:2,mode:0};
  const selectors={};
  for(const [key,[title,lo,hi]] of Object.entries(factors)){
    const label=document.createElement('label'), sel=document.createElement('select');
    label.textContent=title;
    for(let i=lo;i<=hi;i++){
      let title=String(i);
      if(key==='n') title=i+' 席 · '+(i<12?'小图':i<18?'中图':'大图');
      if(key==='r') title='第 '+i+' 名';
      if(key==='p') title=!i?'无连续记录':(i>0?'前三 ':'倒三 ')+Math.abs(i)+(Math.abs(i)===5?'+':'')+' 局';
      if(key==='mode') title=stages[i];
      if(['f','e','s'].includes(key)&&i===hi) title+='+';
      sel.add(new Option(title,String(i)));
    }
    selectors[key]=sel;
    sel.addEventListener('change',()=>{state[key]=+sel.value;render()});
    label.append(sel);
    get('inputs').append(label);
  }
  const previews=[
    [['street25','自由街区全图'],['screen25','末场影院'],['motel25','旅馆后街']],
    [['river25','西桥河谷全图'],['truss25','中段钢桥'],['gate25','上游闸口']],
    [['county','自由县全图']]
  ];
  function preview(tier){
    const deck=get('scenes');
    if(deck.dataset.tier===String(tier))return;
    deck.dataset.tier=tier;
    deck.replaceChildren();
    previews[tier].forEach(([file,label])=>{
      const b=document.createElement('button'),img=new Image();
      img.src='assets/'+file+'.webp';img.alt=label;
      b.append(img,document.createTextNode(label+' ↗'));
      b.onclick=()=>{
        show('<figure><img src="'+img.src+'" alt="'+label+'"><figcaption>'+label+' · '+(file==='county'?'首测战术图':'试测图预览')+' · 点击切换原尺寸</figcaption></figure>',true);
        document.querySelector('#detail img').onclick=e=>e.target.classList.toggle('big');
      };
      deck.append(b);
    });
  }
  function render(){
    const v=state;
    v.h=Math.min(v.n,v.h); v.r=Math.min(v.n,v.r);
    v.k=Math.min(v.h-1,v.n-v.r,v.k);
    v.b=Math.min(v.n-v.h,v.n-v.r-v.k,v.b);
    if(v.h>1&&v.mode===3) v.mode=0;
    const cap={h:v.n,r:v.n,k:Math.min(v.h-1,v.n-v.r),b:Math.min(v.n-v.h,v.n-v.r-v.k),mode:v.h===1?3:2};
    for(const [key,sel] of Object.entries(selectors)){
      for(const o of sel.options) o.disabled=+o.value>cap[key];
      sel.value=v[key];
    }
    const a=countyGold(v), [name,letter,time,scene,first,note,next,second]=maps[a.tier];
    get('total').textContent=a.total.toLocaleString('zh-CN');
    const amounts=[...a.items,a.total-a.gross];
    get('lines').replaceChildren();
    ['名次含保底','击杀真人','击杀机器人','野怪',a.label,'单人限额扣减'].forEach((name,i)=>{
      if(i===5&&!amounts[i])return;
      const l=document.createElement('div'),n=document.createElement('b');
      n.textContent=amounts[i];
      l.append(name,n); get('lines').append(l);
    });
    get('desc').textContent=a.desc;
    get('stub').textContent=name+'　/　第 '+v.r+' 名';
    get('head').textContent=name;
    get('zone').textContent=scene+'　·　'+time+' 分钟上限';
    get('rooms').textContent=[1,2,3].map(i=>letter+i).join(' → ');
    get('roster').textContent=v.h+' 名真人与 '+(v.n-v.h)+' 个机器人';
    get('first').textContent=first;get('note').textContent=note;
    get('next').textContent=next;get('second').textContent=second;
    get('storage').textContent=a.tier<2?'本图没有 NPC 和仓库。':'仅正式局可在（801,699）找特朗普。脱战 4 秒，每局可存 3 件、取 2 件。';
    get('dispatch').dataset.map=letter;
    preview(a.tier);
    root.querySelectorAll('[data-size]').forEach(button=>button.setAttribute('aria-pressed',String(+button.dataset.size===a.tier)));
  }
  root.querySelectorAll('[data-size]').forEach(button=>button.addEventListener('click',()=>{
    const n=[8,14,24][+button.dataset.size];
    Object.assign(state,{n,h:n,r:2,k:2,b:0,f:10,e:2,s:1,p:2,mode:0});
    render();
  }));
  get('titleBtn').onclick=()=>show('<figure><img src="assets/titles25.png" alt="自由县 20 枚称号图鉴与价格"><figcaption>称号商店 · 点击图鉴切换原尺寸</figcaption></figure>',true);
  get('titleBtn').addEventListener('click',()=>{document.querySelector('#detail img').onclick=e=>e.target.classList.toggle('big')});
  render();
})();
