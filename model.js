// Each local model script contains height, WebP atlas, positions, normals, UVs and indices.
// Using classic scripts keeps the viewer usable when opened directly from disk.
const modelData=[];
function makeViewer(prefix,selector){
 const gear=!!prefix;
 let tilt=0,roll=0,tier=0;
 const canvas=document.querySelector(selector);
 let gl,pipeline,indexBuffer,texture,count,height,revision=0;
 const buffers=[];
 const find=id=>document.getElementById(prefix+id);
 function init(canvas){
  gl=canvas.getContext('webgl',{alpha:true,antialias:true,preserveDrawingBuffer:true});
  if(!gl)throw Error('WebGL unavailable');
  const program=gl.createProgram();
  function shader(type,src){
   const sh=gl.createShader(type);
   gl.shaderSource(sh,src);gl.compileShader(sh);
   if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));
   gl.attachShader(program,sh);
  }
  shader(gl.VERTEX_SHADER,`
   attribute vec3 position,normal;
   attribute vec2 uv;
   uniform float rotation,scale,h,pitch,roll,ratio;
   varying vec2 tex;
   varying vec3 n;
   void main(){
    float s=sin(rotation),c=cos(rotation);
    mat3 turn=mat3(c,0.,-s,0.,1.,0.,s,0.,c);
    float t=sin(pitch),u=cos(pitch),r=sin(roll),q=cos(roll);
    turn=mat3(q,r,0.,-r,q,0.,0.,0.,1.)*mat3(1.,0.,0.,0.,u,t,0.,-t,u)*turn;
    vec3 v=turn*(position/h-vec3(0.,.5,0.));
    gl_Position=vec4(v.x*scale*ratio,v.y*scale,-v.z,1.);
    tex=uv; n=turn*normal;
   }`);
  shader(gl.FRAGMENT_SHADER,`
   precision mediump float;
   varying vec2 tex;
   varying vec3 n;
   uniform sampler2D atlas;
   uniform vec3 rim;
   void main(){
    vec3 N=normalize(n);
    vec3 base=texture2D(atlas,tex).rgb;
    float light=.78+.38*max(0.,dot(N,normalize(vec3(-.5,.8,1.))));
    gl_FragColor=vec4(base*light+rim*pow(1.-clamp(abs(N.z),0.,1.),2.)*.64+.07*max(0.,dot(N,normalize(vec3(.5,.6,-.3)))),1.);
   }`);
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('shader link failed');
  gl.useProgram(program);pipeline=program;gl.enable(gl.DEPTH_TEST);
  ['position','normal','uv'].forEach((name,i)=>{
   const loc=gl.getAttribLocation(program,name),b=gl.createBuffer();
   buffers.push(b);gl.bindBuffer(gl.ARRAY_BUFFER,b);
   gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,i===2?2:3,gl.FLOAT,false,0,0);
  });
  indexBuffer=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,indexBuffer);
  texture=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,texture);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  find('zoom').oninput=find('angle').oninput=draw;
  let origin,start,top,initial;
  canvas.onpointerdown=e=>{
   canvas.setPointerCapture(e.pointerId);
   origin=e.clientX;start=Number(find('angle').value);top=e.clientY;initial=tilt;
  };
  canvas.onpointermove=e=>{
   if(!canvas.hasPointerCapture(e.pointerId))return;
   find('angle').value=((start+(e.clientX-origin)*360/canvas.clientWidth+180)%360+360)%360-180;
   if(gear)tilt=Math.max(-1.57,Math.min(1.57,initial+(e.clientY-top)*4/canvas.clientHeight));
   draw();
  };
  if(gear)canvas.onwheel=e=>{
   if(!e.ctrlKey&&document.activeElement!==canvas)return;
   e.preventDefault();find('zoom').value=Number(find('zoom').value)-Math.sign(e.deltaY)*10;draw();
  };
 }
 function reset(i){
  const weapon=gear&&[634,639,644,649,654,659,1025,1040,1045].includes(i);
  tilt=gear?(i<5?0:.26):0;
  roll=weapon?-.92:0;
  find('angle').value=gear?(weapon?-67:i<5?0:22):0;
  find('zoom').value=weapon?114:100;
  draw();
 }
 function draw(){
  if(!count)return;
  gl.uniform1f(gl.getUniformLocation(pipeline,'pitch'),tilt);
  gl.uniform1f(gl.getUniformLocation(pipeline,'roll'),roll);
  gl.uniform1f(gl.getUniformLocation(pipeline,'ratio'),canvas.height/canvas.width);
  gl.uniform3fv(gl.getUniformLocation(pipeline,'rim'),[[0,0,0],[.1,1,.4],[.2,.6,1],[.8,.3,1],[1,.69,.1]][tier]);
  gl.uniform1f(gl.getUniformLocation(pipeline,'rotation'),find('angle').value*Math.PI/180);
  gl.uniform1f(gl.getUniformLocation(pipeline,'scale'),find('zoom').value*.018);
  gl.uniform1f(gl.getUniformLocation(pipeline,'h'),height);
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  gl.drawElements(gl.TRIANGLES,count,gl.UNSIGNED_SHORT,0);
 }
 function load(i){
  if(modelData[i])return Promise.resolve();
  return new Promise((ok,fail)=>{
   const s=document.createElement('script');s.src='assets/models/'+i+'.js';
   s.onload=ok;s.onerror=fail;document.head.append(s);
  });
 }
 const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
 async function show(i,design=i){
  const token=++revision,fallback=find('fallback');
  if(gear){count=0;canvas.style.opacity=0;fallback.hidden=true;canvas.hidden=false;}
  find('loading').hidden=false;
  try{
   if(!pipeline)init(canvas);
   await load(i);
   const [h,tex,x,n,uv,faces]=modelData[i];
   const image=new Image();image.src='data:image/webp;base64,'+tex;await image.decode();
   if(token!==revision)return;
   [x,n,uv].forEach((a,k)=>{
    gl.bindBuffer(gl.ARRAY_BUFFER,buffers[k]);gl.bufferData(gl.ARRAY_BUFFER,bytes(a),gl.STATIC_DRAW);
   });
   const data=bytes(faces);
   height=h;count=data.length/2;
   gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,data,gl.STATIC_DRAW);
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);
   reset(i);
   if(gear){
    document.getElementById('resetGear').onclick=()=>reset(i);
    document.getElementById('resetGear').hidden=false;
    canvas.style.opacity=1;
   }
   canvas.hidden=find('adjust').hidden=false;fallback.hidden=true;draw();
  }catch(e){
   if(token!==revision)return;
   canvas.hidden=find('adjust').hidden=true;
   fallback.src='assets/'+(gear?'gear':'outfit')+design+'.webp';fallback.hidden=false;
   if(gear){document.getElementById('resetGear').hidden=true;return}
   find('modelInfo').textContent='当前环境暂时无法展示 3D 模型，已切换到角色三视图。';
  }finally{if(token===revision)find('loading').hidden=true}
 };
 show.setTier=n=>{tier=n;draw()};
 return show;
}
const showModel=makeViewer('', '.models canvas');
const showGear=makeViewer('g','#gearCanvas');
