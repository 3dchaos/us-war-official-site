// 放入登录器后填写相对路径，例如 "./download/美国大战.zip"
const launcher = "";
const $ = sel => document.querySelector(sel);
const all = sel => Array.from(document.querySelectorAll(sel));
const asset = name => 'assets/'+name+'.webp';
const img = (name,alt) => '<img src="'+asset(name)+'" alt="'+alt+'" loading="lazy">';
const photo = (name,title) => '<button data-img="'+name+'" data-name="'+title+'" title="放大查看">'+img(name,title)+'</button>';
function tabs(sel,labels,change,current=0) {
 const row=$(sel);
 row.replaceChildren();
 const pick=i=>{
  Array.from(row.children).forEach((b,n)=>{
   b.classList.toggle('active',n===i);
   b.setAttribute('aria-pressed',n===i);
  });
  change(i);
 };
 labels.forEach((label,i)=>{
  const b=document.createElement('button');
  b.textContent=label; b.onclick=()=>pick(i); row.append(b);
 });
 pick(current);
 return pick;
}
const dialog=$('dialog');
function show(html,large=false){
 dialog.classList.toggle('image',large);
 $('#detail').innerHTML=html;
 dialog.showModal();dialog.scrollTop=0;
}
$('.close').onclick=()=>dialog.close();
function menu(open){
 $('nav').classList.toggle('open',open);
 $('.menu').setAttribute('aria-expanded',open);
 $('.menu').textContent=open?'×':'☰';
}
$('.menu').onclick=()=>menu(!$('nav').classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
document.addEventListener('click',e=>{
 if(!e.target.closest('.menu'))menu(false);
 if(e.target===dialog){
  const r=dialog.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
 }
 const pic=e.target.closest('[data-img]');
 if(pic){
  const {name,img:key}=pic.dataset;
  show('<figure>'+img(key,name)+'<figcaption>'+name+'　·　点图切换原尺寸</figcaption></figure>',true);
  $('#detail img').onclick=e=>e.target.classList.toggle('big');
 }
 if(e.target.closest('.download')){
  show('<h3>自由县售票窗口</h3>'+img('login','登录器预览')+(launcher?'<a class="btn" download id="get">下载登录器 ↓</a>':'<div class="stamp">登录器暂未开放</div><p>票印好了，车还在路上。开放下载后，在这里领取登录器。</p>')+'<p>首次进站先登记角色，进游戏后往北走，找总站售票员领号。</p>');
  if(launcher)$('#get').href=launcher;
 }
});
const links=all('nav a');
function highlight(){
 const current=links.filter(a=>$(a.hash).getBoundingClientRect().top<innerHeight*.32).at(-1);
 links.forEach(a=>a.classList.toggle('active',a===current));
}
addEventListener('scroll',highlight,{passive:true});highlight();

const lessons=[
 ['新手上车','station','自由县总站 · 北边领号，南边发车',[
 ['01','先找售票员，别追着车跑','在总站北侧（67,55）找售票员。开放报名后领号参赛，身上原有物品自动寄存，没排队时可从寄存仓库取回。输入 @战局 也能打开菜单。常规局 8 人起，最多 24 人，禁止组队和交易。'],
 ['02','选党、投票、挑个落脚点','党派给被动，公投改全局。落点可选白宫、自由女神广场、自由大街或随机分散。地标周围分开落地，最后 5 秒锁定。第一次玩就选广场，往北能认到白宫。'],
 ['03','落地先看路，再看地上有什么','开局 8 秒保护，结束后开始投放装备、药品和书。先补主手、外套和一招远程，再找普通怪过渡。按 M 打开大图，左键点选目的地。00:58 起有定时补给，01:30 起留意通缉令。'],
 ['04','28 级出门，35 级封顶','全员都是美国平民，统一 28 级战士底职。打怪或用夜校学分券升级，累计 2900 经验封顶。每升一级，攻击、魔法、道术各加 1。回总站等级和经验重置。']]],
 ['党派公投','ui/4','四个党，外加一个办驾照路过的',[
 ['01','公路自由党 · 路是你的，油钱也是','前 28 分钟首次出圈可领创可贴。专属书「应急车道」加速 3 秒。要穿过空地，先把落脚点标好。'],
 ['02','全民医保党 · 账单留给下一届','创可贴、家庭急救包、急救喷雾额外回复 6% 生命。专属「医保预付」4 秒后到账，别等最后一丝血才申请。'],
 ['03','五金工会党 · 上班摸鱼，下班读书','站定读书只需 0.8 秒。专属「带薪休息」短暂格挡一次伤害，移动或施放通用技能会解除。'],
 ['04','小店复兴党 · 老熟人算原价','首次击杀野怪送家庭急救包。「关门大甩卖」在脚边摆 5 秒假补给箱，自己先离远一点。'],
 ['05','无党籍 · 我就来办个驾照','首次受击减伤 10%，没有专属书。选党不等于组队，同党的也会来抢你的座。'],
 ['06','三选一，县里只批一笔钱','只计上车乘客的票，平票随机。免费医疗在两处各放 3 个家庭急救包。本地制造发绿撬棍、绿电网过载书和白手套。阳光政府让第二、三次圈位提前 20 秒公布。']]],
 ['四书搭配','ui/9','书占四格，普攻另算',[
 ['F1–4','双击读书，脚别动','脱战 4 秒，双击背包里的书，站定 1.5 秒。空位自动学，满位选一格换。换不同招式会退回旧书，同招只能升档覆盖。白绿蓝紫金对应 1 至 5 级，阵亡按当前书位掉书。党派技从战局面板用。'],
 ['A','街口收租流','隔离火带封路，五湖寒潮压人群，电网过载点单体，防暴屏障保命。配调频电台链补魔法，路口两头都来人就撤。'],
 ['B','近身打卡流','工会重击、隔线追责、街头横扫，抢位靠高峰抢道。搭橄榄球冠军戒和联赛纪念棒。冲撞有等级限制，先找普通怪升级。'],
 ['C','小店遛猫流','竞选游说尝试带一只低级怪，复兴布道配联邦追缉令，急诊绿灯补血。巡街猫哨、牧场铜铃、稻田护符和游说共用一只随从上限。'],
 ['D','换书前先算冷却','社区大学证读书回蓝，急诊腕带加强急救，夜班快递靴回圈加速。三种急救共用 4 秒冷却。临时通行证和罐装咖啡共用 10 秒，赶路前先忍住咖啡瘾。']]],
 ['装备搭配','ui/8','白装也能配金装，穿齐两件才生效',[
 ['01','先看下限，再决定要不要赌一把','金色小联盟球棒攻击 15–17，消防斧 10–23，旧货店霰弹枪 4–29。对手只剩一口血时，球棒更稳。想打出高伤害，试试霰弹枪配易拉罐拉环。'],
 ['02','前期抢经验，满级换护具','快餐店纸帽配记者通行牌，35 级前每杀一只野怪额外拿 7 点经验。满级后换橄榄球头盔和护具，单次受伤达到 20 点时减免 6 点，冷却 8 秒。'],
 ['03','缺蓝时留一只扫码腕表','工业吹风机配仓储扫码腕表，魔法值低于 40 点时打出伤害可回蓝 8%，冷却 12 秒。想提高法术下限可以换电网检修杆。'],
 ['04','换武器不能跳过冷却','球棒、霰弹枪、伐木竞赛斧和工业吹风机的命中联动共用冷却。打开下方大图鉴的「装备联动」，点装备名就能查看五档属性。']]],
 ['全县大事件','ui/10','首测事件表 · 以当局广播坐标为准',[
 ['00:58','补给开张，手慢就只剩包装','每波分散在 3 到 6 个点，前期每隔约 25 到 29 秒一波，后期延长至 33 到 42 秒，43:30 停止。01:30 起每 125 秒一轮通缉怪。'],
 ['06:00','公投兑现，县长辞职倒计时','按公投结果领药、抢五金或看提前预告。08:00 县长留下公文包，捡到先保管好，到 34 分钟再签字。'],
 ['12:00','特朗普清仓，或拜登派来图书车','清仓会有紫机车夹克和紫摩托头盔。图书车带来蓝电网过载书和蓝防暴屏障书。看清公告再出发，别在停车场等错人。'],
 ['20:00','金牌店长甩出紫劳保手套','24:40 看剩余人数。超过 8 人有夜诊急救品，4 到 8 人有夜校高架电弧书。'],
 ['28:00','马斯克的货车又漏货了','无人车可能掉紫公路骑行靴和蓝急诊绿灯书。另一种情况是应急办开放两处补给站，找紫摩托头盔和紫车库爆燃书。'],
 ['34:00','代理县长有两分钟签字','36:00 前双击县长公文包或进战局菜单，全场只能签一次。选图书馆拿紫书，选仓库拿金工业吹风机和金棒球手套。没人签就均分，一本紫书加一顶金头盔。'],
 ['43:30','拒赔办公室打烊','最后一批剧情物资是紫橄榄球头盔和紫路边礼花书。49:30 清场撤怪，接下来盯紧其他乘客。']]],
 ['缩圈与结算','map','白线是当前圈，薄荷色是下一圈',[
 ['03:00','公布首个目标圈','9 条航线，共 288 种候选首圈。07:00 开始缩，12:00 收完。先看桥和路口，别等红区追到背后再出发。随机卷轴能把你送进当前安全圈，冷却 20 秒。'],
 ['12:00','中段缩圈时刻表','接下来各轮从 15:00、23:00、31:00、39:00、46:00 开始收缩，分别在 20:00、28:00、36:00、43:30、49:30 收完。周围没路时，跟黄箭头绕开障碍。'],
 ['49:30','把退路留在自己这边','51:30 和 55:40 开始两轮快缩，54:30 和 57:40 各收完一轮。替死鬼每局挡一次致命攻击，挡不了圈伤，移圈时失效。'],
 ['57:40','末班车要动了','预告终点，40 秒后进入移动圈，全场停止治疗。59:20 开始最后收缩，59:56 全图变红。留一手位移比背十瓶药更管用。'],
 ['OUT','淘汰了也能留下看热闹','淘汰后选择确定进入幽灵观战，取消或 10 秒不选就回房。幽灵不能攻击、拾取或用物品，输入 @战局 可以退出。'],
 ['END','发车，发钱，回总站','最后一人胜出，前三名分别领 3000、1500、800 金币。60 分钟仍有多人存活则本局作废。上期名次去找自由县晚报。']]]
];
tabs('#chapters',lessons.map(a=>a[0]),i=>{
 const [,pic,caption,rows]=lessons[i];
 $('#lesson').innerHTML='<article>'+rows.map(([time,title,body],n)=>'<details '+(n===0?'open':'')+'><summary><time>'+time+'</time>'+title+'</summary><p>'+body+'</p></details>').join('')+'</article><aside>'+photo(pic,caption)+'<span>'+caption+'</span></aside>';
});

const guests=[
 ['特朗普',801,699,0,'白宫门口，讲话不限时','We will make America great again!','maga',0],
 ['金三胖',279,260,3,'县立机场，专机失踪','我的专机呢？怎么给我留了辆摆渡车？','',0],
 ['高市早苗',1072,753,4,'靖国厕所，现场连线','汪　汪　汪 …','bark',1]
];
const directions=[
 '特朗普就在白宫南侧（801,699）。沿中轴向南就是自由女神广场。',
 '白宫正南。绕开喷泉池，从东南出口往自由大街走。',
 '路口残车多。往西北回广场，往南转旧车站，留神两边的岔路。',
 '跑道南边找金三胖。过河向东走北岭桥，向南可转松溪拖车公园。',
 '东区大卖场西南侧，门外站着高市早苗。向东南走是 66 号加油站。',
 '西岸房车营地，东北方向通机场，向东过松溪桥。',
 '正门外是第十四救护队留下的物资。西北是北岭教堂，东侧是棒球场。',
 '球场边有临时病房。沿西边公路去县立医院，往南留意大卖场方向。',
 '东北角的银幕下散着废车。向西到棒球场，向南往加油站。',
 '谷仓在西岸，最近的过河路线是联邦大桥，先查桥头再上桥。',
 '停车场附近有多排店面。向西可回市区，西南方向找靖国厕所。',
 '七号撤离车停在加油棚西侧。沿主路向北到汽车影院，往南到港区。',
 '从西桥进城后的歇脚点。目标圈在南部时，可沿路向东转旧车站。',
 '广场正南方，站外还停着一辆撤离巴士。东南方向通水塔营地。',
 '东南沿岸，集装箱堆在空地中央。向北找加油站，向西撤往旧车站。',
 '全县南部的临时救护点。往北出营，西北方向可转旧车站。',
 '教堂外有一排十字架。向西过北岭桥去机场，东南方向是县立医院。',
 '最北面的渡河通道，西侧通机场，东侧接北岭一带。',
 '从拖车公园往东的近路，过桥后可沿路北上或向南回城区。',
 '拖车公园和农场之间的过河点，东岸公路通往白宫片区。',
 '老麦农场东边的大桥，从西岸进广场的直通路线。',
 '桥下有条小船，渡口在 442,1021。上桥过河才是正经路线。',
 '西南方向的过河口。东侧公路通西桥汽车旅馆，再往东是旧车站。'
];
function layer(mode,start=0){
 const people=mode===1;
 const rows=people?guests:mode===0?DB.places.slice(0,17):DB.places.slice(17);
 all('#layers button').forEach((b,k)=>b.classList.toggle('active',mode===k));
 $('#pins').replaceChildren();
 rows.forEach(([name,x,y],i)=>{
  const b=document.createElement('button');
  b.style.left=x/16+'%';b.style.top=y/16+'%';b.title=name+' · '+x+','+y;
  b.setAttribute('aria-label',b.title);
  b.innerHTML='<span>'+(i+1)+'</span><em>'+name+'</em>';
  b.onclick=()=>$('#places').children[i].click();
  $('#pins').append(b);
 });
 tabs('#places',rows.map((a,i)=>i+1+' '+a[0]),i=>{
  const [name,x,y]=rows[i],id=people?rows[i][3]:mode===2?i+17:i;
  const tag=people?DB.places[id][0]:id<3?'自选落点':id>=17?'过河路线':'战场地标';
  $('#location').innerHTML=photo('place'+id,DB.places[id][0]+' · 周边实景')+'<h3>'+name+'</h3><b>'+tag+'　'+x+', '+y+'</b><p>'+(people?'「'+rows[i][5]+'」':directions[id])+'</p>';
  all('#pins button').forEach((b,k)=>b.classList.toggle('active',i===k));
 },start);
}
all('#layers button').forEach((b,i)=>b.onclick=()=>{$('#clear').click();layer(i)});
layer(0);
const music=$('audio'),voice=new Audio(),videos=all('video');
const media=[music,voice,...videos];
media.forEach(el=>el.addEventListener('play',()=>media.forEach(other=>{if(el!==other)other.pause()})));
function play(el){el.play().catch(e=>{if(e.name!=='AbortError')show('<h3>播放失败</h3><p>请检查媒体文件是否完整，或换用支持此格式的浏览器。</p>')})}
guests.forEach(([name,x,y,id,title,line,sound,pic],i)=>{
 const card=document.createElement('article');
 card.innerHTML='<div class="poster">'+img('visitor'+i+'_'+pic,name+' · 游戏造型')+'<b>0'+(i+1)+'</b><h3>'+name+'</h3></div><h4>'+title+'</h4><p>“'+line+'”</p><div><button class="pin-link">⌖ '+DB.places[id][0]+'　'+x+','+y+' ↗</button>'+(sound?'<button class="sample">▶ 试听</button>':'<small>文字对白</small>')+'</div>';
 card.querySelector('.pin-link').onclick=()=>{
  $('#clear').click();layer(1,i);location.hash='map';$('#map').scrollIntoView();
 };
 if(sound){
  const b=card.querySelector('.sample');
  const clip=new Audio();media.push(clip);
  clip.src='assets/audio/'+sound+'.wav';
  clip.onplay=()=>b.textContent='Ⅱ 暂停';
  clip.onpause=()=>b.textContent='▶ 试听';
  b.onclick=()=>clip.paused?play(clip):clip.pause();
 }
 $('#guests').append(card);
});
const people=[
 ['小蛮','62,66','总站向导兼试衣间掌柜。先找售票员寄存物品，空包卸装后选「装备试穿」。挑部位和品质，领号或登车前自动收回。'],
 ['总站售票员','67,55','领号报名、寄存行李、选择降落点。白宫也没有免排队通道。'],
 ['总站调度','67,75','等车先问他本班还有几个人。能凑齐一车，不保证能一起回来。'],
 ['公路自由党','48,58','前 28 分钟首次出圈送创可贴。专属「应急车道」。'],
 ['全民医保党','54,58','三种急救额外回 6% 生命。专属「医保预付」。'],
 ['五金工会党','80,58','站稳 0.8 秒就能读完一本书。专属「带薪休息」。'],
 ['小店复兴党','86,58','首杀野怪送家庭急救包。专属「关门大甩卖」。'],
 ['临时选委会','75,66','免费医疗、本地制造、阳光政府，挑一张你最愿意兑现的选票。'],
 ['试排员','48,66','给你讲搭配、换书和补给。建议免费，实物自己到场上捡。'],
 ['自由县晚报','86,66','查上期战报，看看谁挤上了末班车，以及自己的名字离头版还有多远。']
];
tabs('#roster',people.map(a=>a[0]),i=>{
 voice.pause();
 const [name,pos,desc]=people[i],lines=DB.audio[name];
 $('#profile').innerHTML='<article>'+photo('npc'+i,name+' · 角色三视图')+'<div class="hint">角色三视图　/　点击放大</div></article><article><small>NPC '+String(i+1).padStart(2,'0')+'　/　总站 '+pos+'</small><h3>'+name+'</h3><p>'+desc+'</p><div class="hint">原声招呼 · 点击试听</div>'+lines.map(a=>'<button class="voice">'+a[0]+'</button>').join('')+'</article>';
 all('.voice').forEach((b,k)=>b.onclick=()=>{
  if(b.classList.contains('on'))return voice.pause();
  voice.src='assets/'+lines[k][1];voice.onplay=()=>{all('.voice').forEach(x=>x.classList.toggle('on',x===b))};play(voice);
 });
});
voice.onpause=()=>all('.voice').forEach(x=>x.classList.remove('on'));
const outfits=[['落难平民','无装备'],['老补货员','超市工作服'],['公路女骑手','机车夹克'],['校队新人','橄榄球护具'],['县急救员','急救员外套']];
const observer=new IntersectionObserver(entries=>{
 if(!entries[0].isIntersecting)return;
 observer.disconnect();
 tabs('#outfits',outfits.map(a=>a[1]),i=>{
  const [name,clothes]=outfits[i];
  $('#modelName').textContent=name+' · '+clothes;
  $('#modelInfo').textContent='拖动角色可旋转，拉近查看衣服细节。这里展示的是制作模型，场内外观以实装为准。';
  $('#draft').dataset.img='outfit'+i;$('#draft').dataset.name=name+' · 造型设计稿';
  showModel(i);
 },1);
},{rootMargin:'600px'});
observer.observe($('.viewer'));

const categories=['gear','pairs','skill','tool','mob'];
const help=[
 '42 款装备，五档共 210 件，每件属性组合不同。点「五档属性对照」看成长，拖动模型可旋转。五档共用造型，光效为示意。',
 '10 组搭配，白装也能配金装。穿齐两件才生效，同款联动不叠加。四组命中效果共用冷却。点装备名看五档属性。',
 '32 招通用，4 招党派专属，五档共 180 本。点开查效果、强度和冷却。',
 '30 件战局道具，另附 1 张作废观战票。随从只能同时带一只。',
 '10 种普通怪、5 种精英、3 位首领，另有代班公路逃兵。点开查经验、生命和掉落。'
];
const loot={
 普通:'药物、白装、白书随机一件。额外有 1/5 机会出绿装或绿书，1/25 出蓝装或蓝书，1/9 出道具。',
 精英:'蓝装和蓝书各一。额外有 1/4 机会出紫装，1/5 出紫书，1/40 出金书，1/2 出道具。',
 首领:'紫装、紫书、道具、替死鬼各一。另有 1/2 机会出金装、1/4 出金书。',
 代班:'补位用的代班员，不掉战利品。'
};
const icon=(id,cls='')=>'<img loading="lazy" class="'+cls+'" src="assets/icons/'+id+'.png" alt="">';
const pairs=[
 ['命中','小联盟球棒','棒球手套','打出伤害时额外造成 4 点伤害，冷却 5 秒。'],
 ['命中','旧货店霰弹枪','易拉罐拉环','单次伤害达到 24 点，再加 7 点，冷却 7 秒。'],
 ['命中','伐木竞赛斧','劳保手套','生命低于 85 点时打出伤害，额外加 6 点，冷却 4 秒。'],
 ['命中','工业吹风机','仓储扫码腕表','魔法值低于 40 点时打出伤害，回蓝 8%，冷却 12 秒。'],
 ['防护','橄榄球护具(男)','橄榄球头盔','单次受伤达到 20 点时减免 6 点，冷却 8 秒。与替死鬼、格挡和首次减伤互斥。'],
 ['急救','急救员外套(男)','急诊腕带','创可贴、急救包和喷雾额外恢复最大生命的 10%，含腕带自带的 6%。禁疗时无效。'],
 ['急救','塑料婚戒','医保手环','成功使用创可贴、急救包或喷雾时，同时回蓝 6%。'],
 ['击杀','废土扩音器','候选人戒指','杀野怪让党派技能剩余冷却缩短 4 秒，含戒指自带的 2 秒。'],
 ['击杀','快餐店纸帽','记者通行牌','35 级前每杀一只野怪额外获得 7 点经验，含通行牌自带的 3 点。'],
 ['回圈','房车钥匙','夜班快递靴','从红区返回触发快递靴时，加速 4 秒并回蓝 10%，冷却 25 秒。']
];
const grades=['Ⅰ 白','Ⅱ 绿','Ⅲ 蓝','Ⅳ 紫','Ⅴ 金'];
let currentQuality=0;
let selectedGear='消防斧';
function inspectGear(name,rows){
 selectedGear=name;
 const base=Number(rows[0][0]);
 const id=({664:1,674:2,684:3,694:4})[base]||base;
 $('#blueprint').dataset.img='gear'+base;
 $('#blueprint').dataset.name=name+' · 制作设计稿';
 $('#gname').textContent=name;
 showGear(id,base);
 $('#tiers').innerHTML=rows.map((r,i)=>'<div><b>'+grades[i]+'</b>'+r[2].split('|')[0].split(' · ')[1]+'</div>').join('');
 tabs('#quality',grades,i=>{
  currentQuality=i;
  const [code,type,info]=rows[i];
  $('#gear-view').style.setProperty('--glow',['#63839b','#15b76b','#1c81e2','#ac4cd8','#ed9e16'][i]);
  $('#gstats').innerHTML=icon(code,'itemIcon')+'<div>'+info.split('|').join('<br>')+'</div>';
  all('#tiers div').forEach((row,n)=>row.classList.toggle('active',n===i));
  showGear.setTier(i);
 },currentQuality);
 all('#list button').forEach(b=>b.classList.toggle('active',b.dataset.gear===name));
}
function item(name,rows){
 show('<h3>'+name+'</h3><div id="tier" class="tabs"></div><article id="attrs"></article>');
 function display(i){
  const [id,type,info,spell]=rows[i];
  $('#attrs').innerHTML=icon(id,'itemIcon')+(spell?icon(spell,'itemIcon'):'')+'<p>'+info.split('|').join('</p><p>')+'</p>';
 }
 if(rows.length===5)tabs('#tier',['Ⅰ 白','Ⅱ 绿','Ⅲ 蓝','Ⅳ 紫','Ⅴ 金'],display);
 else display(0);
}
const search=$('input[type=search]');
function showPairs(){
 const filters=['全部',...new Set(pairs.map(row=>row[0]))];
 $('#counter').hidden=true;
 function render(i){
  const list=$('#list');
  list.replaceChildren();
  for(const [kind,left,right,tip] of pairs){
   if(i&&kind!==filters[i])continue;
   if(!(kind+left+right+tip).includes(search.value.trim()))continue;
   const card=document.createElement('article');
   const pick=name=>{
    const button=document.createElement('button');
    button.innerHTML=icon(DB.gear[name][0][0])+'<span>'+name+'</span>';
    button.onclick=()=>{
     selectedGear=name;
     selectGroup(0);
     $('#counter').scrollIntoView({block:'nearest'});
     $('#growth summary').focus({preventScroll:true});
    };
    return button;
   };
   const line=document.createElement('div');
   line.append(pick(left),'＋',pick(right));
   card.innerHTML='<p><b>'+kind+'</b>'+tip+'</p>';
   card.prepend(line);
   list.append(card);
  }
  if(!list.childElementCount)list.textContent='没有匹配结果，试试「回蓝」或「急救」。';
  search.oninput=()=>render(i);
 }
 tabs('#filters',filters,render);
}
const selectGroup=tabs('#groups',['装备','装备联动','技能书','补给道具','怪物掉落'],index=>{
 const key=categories[index],mobs=key==='mob';
 search.value='';
 $('#tips').textContent=help[index];
 $('#catalogue').classList.toggle('rack',key==='gear');
 $('#catalogue').classList.toggle('pairs',key==='pairs');
 if(key==='pairs')return showPairs();
 const entries=mobs?DB.mob.map(([name,...meta])=>[name,meta]):Object.entries(DB[key]);
 const typeOf=([,r])=>mobs?r[0]:r[0][1];
 const filters=['全部',...new Set(entries.map(typeOf))];
 function render(filter){
  const q=search.value.trim();
  const list=$('#list');list.replaceChildren();list.scrollTop=0;
  const gear=key==='gear';
  $('#counter').hidden=true;
  entries.forEach((entry,n)=>{
   const [name,rows]=entry,kind=typeOf(entry);
   if(filter&&kind!==filters[filter])return;
   if(q&&!(name+kind+(mobs?loot[kind]:rows.map(r=>r[2]).join(''))).includes(q))return;
   const b=document.createElement('button');
   b.innerHTML=(mobs?'<span class="mob">'+String(n+1).padStart(2,'0')+'</span>':icon(rows[0][3]||rows[0][0]))+'<span>'+name+'<small>'+(name==='作废观战票'?'幽灵专用':kind)+'</small></span>';
   b.onclick=()=>mobs?show('<div class="stamp">'+kind+'</div><h3>'+name+'</h3><p>生命 '+rows[1]+'　/　基础经验 '+rows[2]+'</p><p>'+loot[kind]+'</p>'):item(name,rows);
   if(gear){
    b.dataset.gear=name;
    b.onclick=()=>{
     inspectGear(name,rows);
     if(innerWidth<=930)$('#counter').scrollIntoView({block:'nearest'});
    };
   }
   list.append(b);
  });
  if(!list.childElementCount)list.textContent='没有匹配结果，换个词试试。';
  if(gear&&list.childElementCount){
   $('#counter').hidden=false;
   const first=list.querySelector('[data-gear="'+selectedGear+'"]')||list.firstChild;
   inspectGear(first.dataset.gear,DB.gear[first.dataset.gear]);
   if(first.offsetTop>list.offsetTop+list.clientHeight-first.offsetHeight)list.scrollTop=first.offsetTop-list.offsetTop;
  }
  search.oninput=()=>render(filter);
 }
 if(filters.length>2)tabs('#filters',filters,render);
 else{$('#filters').replaceChildren();render(0)}
});

let track=2;
const duration=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
DB.music.forEach(([title,file,seconds],i)=>{
 const b=document.createElement('button');
 b.innerHTML='<span>0'+(i+1)+'</span>'+(i===4?'淘汰时刻':title)+'<small>'+duration(seconds)+'</small><b>▶</b>';
 b.onclick=()=>{if(i!==track)selectTrack(i);toggleMusic()};
 $('#tracks').append(b);
});
function selectTrack(i){
 track=i;music.src='assets/'+DB.music[i][1];
 $('#track').textContent=i===4?'淘汰时刻':DB.music[i][0];
 updateMusic();
}
function updateMusic(){
 const playing=!music.paused;
 $('.music').classList.toggle('on',playing);
 $('.music').title=playing?'暂停音乐':'播放游戏音乐';
 $('.music').setAttribute('aria-label',$('.music').title);
 all('#tracks button').forEach((b,i)=>{
  b.classList.toggle('active',track===i);
  b.querySelector('b').textContent=i===track&&playing?'Ⅱ':'▶';
 });
}
function toggleMusic(){if(music.paused)play(music);else music.pause()}
music.onplay=music.onpause=updateMusic;
music.onended=()=>{selectTrack((track+1)%DB.music.length);play(music)};
$('.music').onclick=toggleMusic;selectTrack(track);
const gallery=['登录','选角','售票','降落','选党','公投','战斗栏','背包','装备','技能','战局','搭配','幽灵','晚报','战力','属性','称号'];
$('#gallery').innerHTML=gallery.map((n,i)=>'<button class="thumb" data-img="ui/'+i+'" data-name="'+n+'">'+img('ui/'+i,n)+n+'</button>').join('');
if(links.some(a=>a.hash===location.hash))requestAnimationFrame(()=>$(location.hash).scrollIntoView({behavior:'instant'}));

const reports=[
 '白宫东翼门前只剩翻倒的路障。县里倒是很快恢复了办公，第一份公文要求大家自行找车。',
 '最后一次集会散场后，广场留下了两只箱子。广播还在重复，离场时请带好随身物品。',
 '七号车停在加油站，行李摊了一地。站牌上新贴了一行字，“因道路原因，本站由乘客自行通过。”',
 '飞机还在跑道上，早班机却从时刻表上消失了。乘客们提着箱子，沿北岭桥走向总站。',
 '第十四救护队把最后一批物资留在医院门外。登记簿翻到末页，只剩一栏空白的联系人。',
 '北岭教堂外多了几座十字架。没有人知道该在上面写什么，牧师在每一座前面放了一张车票。',
 '旧车站的箱子排得比人还齐。最后一列疏散车走后，候车室改卖末班车票，窗口还是原来那个。',
 '水塔下搭起临时救护站。有人搬来一把折叠椅，直到广播说全县只剩一个座位，才发现大家都盯着它。',
 '港区的救济物资还在货场。发放员说得等收件人签字，收件人说得先有车去货场。',
 '棒球场的两排帐篷连成了病房。看台上的记分牌没拆，志愿者用它记今天还剩几张床。',
 '南田桥下停着一条小船，岸边放着包裹。撤离专员说，船桨按规定随船发放。至于船，得另买一张票。'
];
let page=0;
function report(n){
 page=(n+reports.length)%reports.length;
 $('#pressPhoto').innerHTML=photo('news'+page,DB.stories[page]);
 $('#headline').textContent=DB.stories[page];
 $('#reportText').textContent=reports[page];
 $('#edition').textContent=String(page+1).padStart(2,'0')+' / '+reports.length+'　·　'+DB.storyPoints[page].slice(1).join(',');
}
$('.pager button').onclick=()=>report(page-1);
$('.pager button:last-child').onclick=()=>report(page+1);
report(0);
const previous=[];
let path=[];
const periods=['07:00 – 12:00','15:00 – 20:00','23:00 – 28:00','31:00 – 36:00','39:00 – 43:30','46:00 – 49:30','51:30 – 54:30','55:40 – 57:40','58:20 – 59:20','59:20 – 59:56'];
function border([x,y,r],color){
 const k=Math.floor(r*41/100);
 const pts=[[r,k],[k,r],[-k,r],[-r,k],[-r,-k],[-k,-r],[k,-r],[r,-k]];
 if(!r)return '<circle cx="'+x+'" cy="'+y+'" r="4" fill="#ff4a40"/>';
 const mask=color==='white'?'<path d="M0 0H1600V1600H0Z M'+pts.map(([a,b])=>[x+a,y+b].join(',')).join(' L')+'Z" fill="#c01717" fill-opacity=".3" fill-rule="evenodd" stroke="none"/>':'';
 return mask+'<polygon vector-effect="non-scaling-stroke" stroke-width="2" points="'+pts.map(([a,b])=>[x+a,y+b].join(',')).join(' ')+'" stroke="'+color+'"/>';
}
function phase(i){
 $('#phase').value=i;$('#earlier').disabled=!i;$('#later').disabled=i===9;
 $('#phaseTime').textContent=periods[i];
 const [x,y,r]=path[i+1];
 $('#rings').innerHTML=border(path[i],'white')+border(path[i+1],'#62ffc7');
 $('#route').textContent='航线 '+path.line+' · '+path.end+'　'+(r?'目标 '+x+', '+y+'　半径 '+r+' 格':'59:56 全图进入红区');
}
function drawCircle(){
 const g=$('#size').selectedIndex;
 const choices=DB.circles.filter(([line])=>Math.floor((line-1)/3)===g&&line!==previous[g]);
 const [line,end,id,x,y,r]=choices[Math.floor(Math.random()*choices.length)];
 previous[g]=line;
 path=[[x,y,r],...DB.paths[line-1].slice(1)];path.line=line;path.end=end;
 $('#clear').hidden=$('#clock').hidden=false;
 $('#pins').hidden=true;phase(0);
 if(innerWidth<931) $('.board').scrollIntoView({block:'start'});
}
$('#phase').oninput=e=>phase(+e.target.value);
$('#earlier').onclick=()=>phase(+$('#phase').value-1);
$('#later').onclick=()=>phase(+$('#phase').value+1);
$('#spin').onclick=drawCircle;
$('#size').onchange=drawCircle;
$('#clear').onclick=()=>{
 $('#rings').replaceChildren();$('#pins').hidden=false;
 $('#clear').hidden=$('#clock').hidden=true;
 $('#route').textContent='9 条航线，288 个首圈。白线是当前圈，薄荷色是目标圈。';
};
$('#places').addEventListener('click',()=>$('#clear').click());
