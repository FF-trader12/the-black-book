/* Paragi HQ map scene. Ported from the owner's FIBY Oracle galaxy (FF-trader12/Fiby, fiby_oracle_galaxy.py), raw WebGL, no libraries.
   Changes for Paragi: systems come from the HQ districts (no markets or tune systems). */
(function(){
function mat4Persp(f,a,n,fa){var t=1/Math.tan(f/2),nf=1/(n-fa);return [t/a,0,0,0,0,t,0,0,0,0,(fa+n)*nf,-1,0,0,2*fa*n*nf,0];}
function mat4Look(e,c,u){var z=[e[0]-c[0],e[1]-c[1],e[2]-c[2]],l=Math.hypot(z[0],z[1],z[2])||1;z=[z[0]/l,z[1]/l,z[2]/l];var x=[u[1]*z[2]-u[2]*z[1],u[2]*z[0]-u[0]*z[2],u[0]*z[1]-u[1]*z[0]];l=Math.hypot(x[0],x[1],x[2])||1;x=[x[0]/l,x[1]/l,x[2]/l];
  var y=[z[1]*x[2]-z[2]*x[1],z[2]*x[0]-z[0]*x[2],z[0]*x[1]-z[1]*x[0]];return [x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-(x[0]*e[0]+x[1]*e[1]+x[2]*e[2]),-(y[0]*e[0]+y[1]*e[1]+y[2]*e[2]),-(z[0]*e[0]+z[1]*e[1]+z[2]*e[2]),1];}
function mul(a,b){var o=new Array(16);for(var i=0;i<4;i++)for(var j=0;j<4;j++){var s=0;for(var k=0;k<4;k++)s+=a[k*4+j]*b[i*4+k];o[i*4+j]=s;}return o;}
var BALL=68;var HUE={markets:[.3,1,.62],kraken:[.68,.48,1],orders:[1,.68,.22],alerts:[1,.42,.36],bots:[.28,.86,1],swing:[1,.82,.3],memes:[1,.42,.86],members:[.46,.62,1],licences:[.3,1,.86],docs:[.86,.92,1],support:[.5,.8,1],fleet:[.72,1,.36],tune:[.95,.76,.1]},HP=[[.3,1,.62],[.68,.48,1],[1,.68,.22],[1,.42,.86],[.28,.86,1],[.72,1,.36]];
function hueOf(n){return null;if(!n)return null;if(!n.sys)return n.parent?hueOf(n.parent):null;if(!n._h){var b=String(n.k).split(':')[0];n._h=HUE[b]||HP[(b.length*7+b.charCodeAt(0))%HP.length];}return n._h;}/* PARAGI: the P mark in light. u/v run -1..1; it always faces the camera (yaw) */
var PMARK=(function(){var o=[],j,k;function seg(u0,v0,u1,v1,n,hot){for(j=0;j<=n;j++){var f=j/n;o.push([u0+(u1-u0)*f,v0+(v1-v0)*f,hot&&(j===0||j===n)?1:0]);}}
  [[-.98,-.18],[-.74,.22],[-.5,.6]].forEach(function(b){var w=.13,x0=b[0],x1=b[0]+w;seg(x0,-1,x0,b[1],24,1);seg(x1,-1,x1,b[1],24,1);seg(x0,b[1],x1,b[1],5,0);seg(x0+w/2,-1,x0+w/2,b[1],20,0);});
  var s0=-.22,s1=-.06;seg(s0,-1,s0,1,40,1);seg(s1,-1,s1,.08,26,0);seg(s0,1,s1+.12,1,6,0);seg(s0,-1,s1,-1,4,0);
  for(k=0;k<3;k++){var r=.47-k*.07,n=46;for(j=0;j<=n;j++){var th=j/n*Math.PI;o.push([s1+Math.sin(th)*r*1.18,.54+Math.cos(th)*r,j===23&&k===0?1:0]);}}
  seg(s1,.07,s1+.15,.07,4,0);return o;})();
function pmark(push,cx,cy,cz,s,yaw,a,sz,t){var cu=Math.cos(yaw),su=Math.sin(yaw);for(var i=0;i<PMARK.length;i++){var q=PMARK[i],u=q[0]+.2,gl=t==null?0:Math.exp(-Math.pow(((q[1]+1)/2-((t*.35)%1.4-.2))/.07,2));push(cx+u*s*cu,cy+q[1]*s,cz-u*s*su,a*(.7+.3*q[2]+gl*.6),sz*(1+q[2]*.5+gl));}}
function rnd(s){var x=Math.sin(s*127.1+311.7)*43758.5453;return x-Math.floor(x);}
function gauss(){return (Math.random()+Math.random()+Math.random()+Math.random()-2)/2;}
var VS='attribute vec3 a_p,a_q;attribute vec4 a_c;attribute vec3 a_s;uniform mat4 u_vp;uniform vec3 u_eye,u_col;uniform float u_t,u_h,u_mo,u_m,u_a;varying vec4 v_c;varying float v_k;'+
 'void main(){vec3 P=mix(a_q,a_p,u_m);float hs=fract(sin(dot(a_q+a_p,vec3(12.9898,78.233,37.719)))*43758.5453),ae=clamp((u_a-hs*.55)/.45,0.,1.);ae=1.-pow(1.-ae,3.);if(ae<1.){float w=(1.-ae),sw=w*(5.+3.*hs),cw=cos(sw),sw2=sin(sw);vec3 R2=vec3(P.x*cw-P.z*sw2,P.y*(1.-w*.85),P.x*sw2+P.z*cw)*(1.+w*(2.2+2.*hs));P=R2+vec3(0.,w*w*(hs-.5)*160.,0.);}if(a_s.y>3.5){float an=u_t*a_s.z*u_mo,cs=cos(an),sn=sin(an);P=vec3(a_q.x*cs-a_q.z*sn,a_q.y,a_q.x*sn+a_q.z*cs);}vec4 c=u_vp*vec4(P,1.);gl_Position=c;float k=a_s.y;v_k=k;float d=max(.5,distance(P,u_eye));vec3 col=a_s.y>3.5?u_col:a_s.z<0.?a_c.rgb:mix(a_c.rgb,u_col,max(a_s.z,(1.-u_m)*.8));'+
 'float tw=k<.5?.75+.25*sin(u_t*2.3*u_mo+a_p.x*3.1+a_p.z*1.7):1.;float sz;'+
 'if(k>3.5){sz=a_s.x*u_h/1100.;}else if(k>2.5){sz=a_s.x;}else if(k>1.5){sz=clamp(a_s.x*u_h/d,6.,46.);}else if(k>.5){sz=clamp(a_s.x*u_h/d,2.,90.);}else{sz=clamp(a_s.x*u_h/d*.4,1.,7.);}'+
 'gl_PointSize=sz*(k<.5?mix(1.35,1.,u_m):1.);float nb=(k>.5&&k<1.5&&a_s.x<100.)?u_m*u_m:1.;v_c=vec4(mix(vec3(1.),col,.35+.65*ae),(.55+.45*ae+(1.-ae)*ae*2.)*(k>3.5?1.8*(1.-u_m)*(1.-u_m):1.)*a_c.a*tw*nb*(k>.5&&k<1.5?clamp(d/25.,.15,1.):1.)*(k<.5?mix(2.6,1.,u_m):1.));}';
var FS='precision mediump float;varying vec4 v_c;varying float v_k;void main(){vec2 d=gl_PointCoord-.5;float r=length(d);if(r>.5)discard;float a;'+
 'if(v_k>.5&&v_k<1.5)a=exp(-r*r*14.);else if(v_k>1.5&&v_k<2.5)a=smoothstep(.5,.42,r)*step(.32,r)+smoothstep(.24,0.,r);else a=pow(smoothstep(.5,0.,r),1.6);'+
 'a*=v_c.a;gl_FragColor=vec4(v_c.rgb*a,a);}';
var QV='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}',QF='precision mediump float;uniform float u_a;void main(){gl_FragColor=vec4(0.,0.,0.,u_a);}';

var PV='attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}';
var PB='precision mediump float;varying vec2 v;uniform sampler2D t;uniform vec2 px;void main(){vec3 c=vec3(0.);for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)c+=texture2D(t,v+vec2(float(i),float(j))*px).rgb;c/=9.;gl_FragColor=vec4(max(c-.18,0.)*1.25,1.);}';
var PL='precision mediump float;varying vec2 v;uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,v).rgb*.227;c+=(texture2D(t,v+d*1.385).rgb+texture2D(t,v-d*1.385).rgb)*.316;c+=(texture2D(t,v+d*3.231).rgb+texture2D(t,v-d*3.231).rgb)*.07;gl_FragColor=vec4(c,1.);}';
var PC='precision mediump float;varying vec2 v;uniform sampler2D s,b,b2;uniform float k,ab;void main(){vec2 o=(v-.5)*ab;vec3 c=vec3(texture2D(s,v+o).r,texture2D(s,v).g,texture2D(s,v-o).b);'+
 'vec3 bl=texture2D(b,v).rgb*1.1+texture2D(b2,v).rgb*1.4;c+=bl*k;float vg=smoothstep(1.15,.35,length(v-.5));c*=mix(.55,1.,vg);c=1.-exp(-c*1.35);gl_FragColor=vec4(c,1.);}';
function G(o){var me=this;this.o=o;this.N=[];this.proj=[];this.btn=[];this.panTo=null;this.selN=null;this.busy=false;this.paused=false;
  this.T=[0,0,0];this.yaw=.6;this.pitch=.62;this.dist=190;this.fly=null;this.trail=0;this.active=false;
  /* v3 (owner 2 Dec 2026: "top quality smooth movements"): every input moves a target; the camera glides to it (critically damped) */
  this.tg={T:[0,0,0],dist:190,yaw:.6,pitch:.62};this.vy=0;this.vp=0;this.sweeps=[];this.hovN=null;this.lv=0;
  this.host=document.createElement('div');this.host.className='ho-host ga-host';this.host.tabIndex=0;this.host.setAttribute('role','application');
  this.host.setAttribute('aria-label','Oracle command map. Scroll or pinch to zoom, drag to turn, Home to fly out. Tab to a system and press Enter to fly there.');
  this.cv=document.createElement('canvas');this.cv.className='ho-gl';this.host.appendChild(this.cv);this.lab=document.createElement('div');this.lab.className='ho-labels';this.host.appendChild(this.lab);
  this.crumb=document.createElement('div');this.crumb.className='ga-crumb';this.host.appendChild(this.crumb);
  this.zoomEl=document.createElement('div');this.zoomEl.className='ga-zoom';this.zoomEl.innerHTML='<button type="button" data-z="in" aria-label="Zoom in">+</button><i><b></b></i><button type="button" data-z="out" aria-label="Zoom out">−</button><button type="button" data-z="home" aria-label="Back to the sphere">⌂</button>';this.host.appendChild(this.zoomEl);
  this.lvEl=document.createElement('nav');this.lvEl.className='ga-lv';this.lvEl.setAttribute('aria-label','Zoom level');
  this.lvEl.innerHTML=['SPHERE','MAP','DISTRICT','PROJECT','DETAIL'].map(function(t,i){return '<button type="button" data-l="'+i+'"><i>0'+i+'</i>'+t+'</button>';}).join('');this.host.appendChild(this.lvEl);
  this.edge=document.createElement('div');this.edge.className='ga-edges';this.host.appendChild(this.edge);this.edgeB={};
  this.edge.addEventListener('click',function(e){var b=e.target.closest('[data-e]');if(b){var i=me.N.findIndex(function(n){return n.k===b.getAttribute('data-e');});if(i>=0)me.pick(i);}});
  this.mm=document.createElement('canvas');this.mm.className='ga-mm';this.mm.width=280;this.mm.height=280;this.mm.setAttribute('aria-label','Minimap: tap a district to fly there');this.host.appendChild(this.mm);
  var gl=this.cv.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:false,powerPreference:'high-performance'});this.gl=gl;
  if(!gl||!this.init()){this.gl=null;return;}
  window.__oG=this;this.systems();this.buildStatic();this.input();var last=performance.now();
  var slow=0,fN=0;(function loop(t){requestAnimationFrame(loop);var raw=(t-last)/1000,dt=Math.min(.05,raw);last=t;if(!me.active||document.hidden)return;
    if(raw<.5){fN++;slow=slow*.97+(raw>.03?1:0)*.03;if(fN>120&&slow>.6&&!me.lite){me.lite=true;me.bloom=false;me.dprCap=1;me.resize();}}if(o.tick)o.tick(dt);me.step(dt);me.draw(t/1000);})(last);}
G.ok=function(){try{var c=document.createElement('canvas');return !!c.getContext('webgl');}catch(e){return false;}};
G.prototype.init=function(){var g=this.gl;function sh(t,s){var x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);return g.getShaderParameter(x,g.COMPILE_STATUS)?x:null;}
  function pr(v,f){var a=sh(g.VERTEX_SHADER,v),b=sh(g.FRAGMENT_SHADER,f);if(!a||!b)return null;var p=g.createProgram();g.attachShader(p,a);g.attachShader(p,b);g.linkProgram(p);return g.getProgramParameter(p,g.LINK_STATUS)?p:null;}
  this.P=pr(VS,FS);this.Q=pr(QV,QF);if(!this.P||!this.Q)return false;
  try{this.PB=pr(PV,PB);this.PL=pr(PV,PL);this.PC=pr(PV,PC);this.bloom=!!(this.PB&&this.PL&&this.PC)&&!/[?&]bloom=0/.test(location.search);}catch(e){this.bloom=false;}var U={},p=this.P;['u_vp','u_eye','u_col','u_t','u_h','u_mo','u_m','u_a'].forEach(function(n){U[n]=g.getUniformLocation(p,n);});this.U=U;
  this.lp=g.getAttribLocation(p,'a_p');this.lq=g.getAttribLocation(p,'a_q');this.lc=g.getAttribLocation(p,'a_c');this.ls=g.getAttribLocation(p,'a_s');this.qa=g.getAttribLocation(this.Q,'a');this.qu=g.getUniformLocation(this.Q,'u_a');
  this.bS=g.createBuffer();this.bD=g.createBuffer();this.bO=g.createBuffer();this.bQ=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,this.bQ);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),g.STATIC_DRAW);
  var me=this;this.cv.addEventListener('webglcontextlost',function(e){e.preventDefault();me.gl=null;});return true;};
/* systems on the spiral arms */
G.prototype.armPos=function(r,arm,j){var th=r*.072+arm*Math.PI+j;return [Math.cos(th)*r,(rnd(r*7+arm)-.5)*3,Math.sin(th)*r];};
G.prototype.systems=function(){var me=this,o=this.o,list=o.site.map(function(s){return {k:s.k,label:s.label,url:s.url,kind:'s',sub:s.sub||'',warn:!!s.warn};});
  var ga=Math.PI*(3-Math.sqrt(5));list.forEach(function(s,i){var inner=i===0,ringI=i<7?0:1,cnt=ringI?list.length-7:6,ix2=ringI?i-7:i-1,ang=inner?.4:(ix2/cnt)*6.283+(ringI?.3:0),rad=inner?20:(ringI?80:48),r=rad,arm=0,yy=1-(i+.5)/list.length*2,rr=Math.sqrt(1-yy*yy);s.q=[Math.cos(ga*i*1.7)*rr*BALL*1.06,yy*BALL*1.06,Math.sin(ga*i*1.7)*rr*BALL*1.06];s.p=[Math.cos(ang)*rad,0,Math.sin(ang)*rad];s.arm=arm;s.R=r;s.tone=s.kind==='t'?3:0;s.sys=true;s.size=s.k==='markets'?1.5:1;me.N.push(s);});
  var mk=this.N[0];(o.radar||[]).forEach(function(r,i){me.N.push({kind:'m',k:r.k,label:r.k,sub:(r.k==='S&P'?(r.d>=0?'+':'')+r.d.toFixed(1)+'% vs avg':(r.chg>=0?'+':'')+r.chg.toFixed(1)+'%'),
    tone:r.chg>0.05?1:r.chg<-0.05?2:0,q:r.q,name:r.name,d:r.d,chg:r.chg,parent:mk,p:me.slot(mk,i),bq:mk.q});});this.buildOrbits();this.mkLabels();};
/* sub-project pads: a hex ring inside the district floor (6 close, the rest further out) */
G.prototype.slot=function(par,k){var r=k<6?3.3:5.35,a=(k<6?k/6:(k-6)/6+1/12)*6.283+.52;if(this.city){r=k<6?4.6:7.6;}return [par.p[0]+Math.cos(a)*r,this.city?3.5+rnd(k*13+par.p[0]*.7)*8+(k<6?2:0):-1.25,par.p[2]+Math.sin(a)*r];};
/* CITY MODE (owner 2 Dec 2026): districts become skyscraper clusters, projects sit in rooftop penthouses, flying cars and jets fill the sky */
G.prototype.setCity=function(on){var me=this;this.city=!!on;this.N.forEach(function(n){if((n.kind==='c'||n.kind==='m')&&n.parent){var m=String(n.k).match(/:(\d+)$/);if(m)n.p=me.slot(n.parent,+m[1]);}});};
G.prototype.orbit=function(i,n){return {r:3.2+i*1.15,ph:i/Math.max(1,n)*6.283+i*.7,sp:.22/(1+i*.35),ti:(rnd(i+3)-.5)*.3,tz:(rnd(i+9)-.5)*.2};};
G.prototype.cur=function(n){var m=this.M==null?1:this.M,q=n.bq||(Array.isArray(n.q)?n.q:null)||n.p;return m>=1?n.p:[q[0]+(n.p[0]-q[0])*m,q[1]+(n.p[1]-q[1])*m,q[2]+(n.p[2]-q[2])*m];};
G.prototype.pos=function(n,t,base){if(n.born!=null&&n.parent){var ag=Math.min(1,((t||this.t||0)-n.born)/.8);if(ag<1&&this.o.motion()>0){var e=1-Math.pow(1-ag,3),fin=n.orb?this.pos2(n,t,base):this.cur(n),src=this.cur(n.parent);return [src[0]+(fin[0]-src[0])*e,src[1]+(fin[1]-src[1])*e+Math.sin(ag*3.14)*1.2,src[2]+(fin[2]-src[2])*e];}}return this.pos2(n,t,base);};
G.prototype.pos2=function(n,t,base){if(!n.orb)return this.cur(n);var b=base||(n.parent.orb?this.pos(n.parent,t):this.cur(n.parent)),o=n.orb,a=o.ph+t*o.sp*(this.o.motion()>0?1:0),x=Math.cos(a)*o.r,z=Math.sin(a)*o.r,y=o.y||0;
  var y1=y*Math.cos(o.ti)-z*Math.sin(o.ti),z1=y*Math.sin(o.ti)+z*Math.cos(o.ti),x2=x*Math.cos(o.tz)-y1*Math.sin(o.tz),y2=x*Math.sin(o.tz)+y1*Math.cos(o.tz);return [b[0]+x2,b[1]+y2,b[2]+z1];};
G.prototype.buildStatic=function(){var A=[],C=[],S=[],i,small=innerWidth<820,n=small?6000:16000;
  var Q=[],ga=Math.PI*(3-Math.sqrt(5));function sph(R){var u=Math.random()*6.283,v=Math.acos(2*Math.random()-1);return [R*Math.sin(v)*Math.cos(u),R*Math.cos(v),R*Math.sin(v)*Math.sin(u)];}
  function push(p,c,a,s,k,m,q){q=q||p;A.push(p[0],p[1],p[2]);Q.push(q[0],q[1],q[2]);C.push(c[0],c[1],c[2],a);S.push(s,k,m);}
  /* the command map (owner 2 Dec: "i meant galaxy more as a big map"): topographic holo grid, districts, roads, hub */
  function hgt(x,z){return 1.6*Math.sin(x*.06)*Math.cos(z*.05)+.9*Math.sin((x+z)*.11)+.5*Math.cos(x*.17-z*.13);}
  var GN=small?74:124,sp=200/GN,cells=[],W2=[1,1,1];for(var ix=0;ix<=GN;ix++)for(var iz=0;iz<=GN;iz++){var x=-100+ix*sp,z=-100+iz*sp,rr0=Math.hypot(x,z);if(rr0<=100)cells.push([x,z,rr0]);}
  cells.forEach(function(cl,j){var x=cl[0],z=cl[1],h=hgt(x,z),fade=1-Math.pow(cl[2]/100,4),ct=Math.abs((h*1.25)%1)<.09,fy=1-(j+.5)/cells.length*2,fr=Math.sqrt(1-fy*fy),ft=ga*j,jj=BALL*(1+gauss()*.012);
    push([x,-2.2+h*.55,z],W2,(ct?.75:.16+.12*(h+3)/6)*fade,ct?1.25:.85,0,ct?.55:1,[Math.cos(ft)*fr*jj,fy*jj,Math.sin(ft)*fr*jj]);});
  var SY=this.N.filter(function(x){return x.sys;});
  function line(a,b,step,al,sz,y){var L=Math.hypot(b[0]-a[0],b[2]-a[2]),m=Math.max(2,Math.round(L/step));for(var k=0;k<=m;k++){var f=k/m;push([a[0]+(b[0]-a[0])*f,y,a[2]+(b[2]-a[2])*f],W2,al,sz,0,1,sph(BALL*(.98+Math.random()*.04)));}}
  SY.forEach(function(n,j){var p0=n.p,ang=Math.atan2(p0[2],p0[0]),r0=Math.hypot(p0[0],p0[2]),mid=[Math.cos(ang)*r0*.55,0,Math.sin(ang)*r0*.55];
    line([0,0,0],[mid[0],0,mid[2]],.45,.55,1.2,-1.4);line(mid,[p0[0],0,p0[2]],.45,.55,1.2,-1.4);
    var nx=SY[(j+2)%SY.length];if(nx&&Math.abs(Math.hypot(nx.p[0],nx.p[2])-r0)<12)line(p0,nx.p,.6,.3,1,-1.5);
    for(var k=0;k<40;k++){var a1=k/40*6.283,a2=(k+1)/40*6.283;line([p0[0]+Math.cos(a1)*7,0,p0[2]+Math.sin(a1)*7],[p0[0]+Math.cos(a2)*7,0,p0[2]+Math.sin(a2)*7],.32,.85,1.4,-1.6);}
    for(var gx=-6;gx<=6;gx+=1.3)for(var gz=-6;gz<=6;gz+=1.3){if(Math.hypot(gx,gz)<5.6)push([p0[0]+gx,-1.7,p0[2]+gz],W2,.32,1.1,0,1,sph(BALL));}
    push([p0[0],-1,p0[2]],W2,.07,48,1,1,sph(BALL));});
  for(var hr=4;hr<=13;hr+=3){for(var k2=0;k2<Math.round(hr*14);k2++){var a3=k2/Math.round(hr*14)*6.283;push([Math.cos(a3)*hr,-1.5,Math.sin(a3)*hr],W2,hr%2?.7:.45,1.3,0,1,sph(12));}}
  for(var cy=0;cy<(small?120:260);cy++){var u4=Math.random()*6.283,rc=Math.random()*1.4;push([Math.cos(u4)*rc,-1.5+Math.random()*14,Math.sin(u4)*rc],W2,.5,1.2,0,1,sph(9+Math.random()*5));}
  push([0,0,0],[1,1,1],.4,90,1,1);
  for(i=0;i<(small?500:1200);i++){var u2=Math.random()*6.283,v2=Math.acos(2*Math.random()-1),R=900;push([R*Math.sin(v2)*Math.cos(u2),R*Math.cos(v2),R*Math.sin(v2)*Math.sin(u2)],[.85,.9,1],.35+Math.random()*.5,1+Math.random()*1.4,3,0);}
  function ring(R,tx,tz,n,spin,a,sz,dash,tick){for(var j=0;j<n;j++){var f=j/n;if(dash&&((f*dash)%1)>.55)continue;var an=f*6.283,x=Math.cos(an)*R,z=Math.sin(an)*R,y=0;
      var y1=y*Math.cos(tx)-z*Math.sin(tx),z1=y*Math.sin(tx)+z*Math.cos(tx),x2=x*Math.cos(tz)-y1*Math.sin(tz),y2=x*Math.sin(tz)+y1*Math.cos(tz);var q=[x2,y2,z1];push(q,[1,1,1],a,sz,4,spin,q);
      if(tick&&j%tick===0){for(var t2=1;t2<4;t2++){var k2=1+t2*.018;push([x2*k2,y2*k2,z1*k2],[1,1,1],a,sz,4,spin,[x2*k2,y2*k2,z1*k2]);}}}}
  if(!small||true){var B=BALL;ring(B*1.16,0,0,900,.12,.8,3,0,0);ring(B*1.3,.35,0,700,-.28,.75,3.4,24,0);ring(B*1.46,0,0,900,.04,.55,2.2,0,10);ring(B*1.23,.1,.08,600,.55,.95,6.5,3,0);ring(B*1.23,.1,.08,300,.55,.6,9,9,0);
    ring(B*1.1,1.05,.2,600,.45,.6,2.4,0,0);ring(B*1.1,-1.0,-.3,600,-.3,.6,2.4,0,0);ring(B*1.62,.12,.05,240,-.08,.85,4,60,0);ring(B*1.78,0,0,1200,.02,.35,1.8,90,0);ring(B*.5,1.4,0,260,.9,.5,2.2,8,0);}
  this.nS=A.length/3;var g=this.gl,buf=new Float32Array(this.nS*13);for(i=0;i<this.nS;i++){buf.set([A[i*3],A[i*3+1],A[i*3+2],C[i*4],C[i*4+1],C[i*4+2],C[i*4+3],S[i*3],S[i*3+1],S[i*3+2],Q[i*3],Q[i*3+1],Q[i*3+2]],i*13);}
  g.bindBuffer(g.ARRAY_BUFFER,this.bS);g.bufferData(g.ARRAY_BUFFER,buf,g.STATIC_DRAW);};
G.prototype.buildOrbits=function(){var me=this,out=[];this.N.forEach(function(n){if(n.sys){var q=n.q||n.p;for(var j=0;j<48;j++){var a=j/48*6.283,ox=Math.cos(a)*1.6*n.size,oz=Math.sin(a)*1.6*n.size;out.push(n.p[0]+ox,n.p[1],n.p[2]+oz,1,1,1,.5,1.2,0,1,q[0]+ox,q[1],q[2]+oz);}}
    if(n.orb&&n.parent.p){var s=n.orb,pq=n.parent.q||n.parent.p;for(var k=0;k<96;k++){var tmp={parent:n.parent,orb:{r:s.r,ph:k/96*6.283,sp:0,ti:s.ti,tz:s.tz}},p=me.pos(tmp,0,n.parent.p),q2=me.pos(tmp,0,pq);out.push(p[0],p[1],p[2],1,1,1,.28,.9,0,1,q2[0],q2[1],q2[2]);}}});
  this.nO=out.length/13;if(this.gl){var g=this.gl;g.bindBuffer(g.ARRAY_BUFFER,this.bO);g.bufferData(g.ARRAY_BUFFER,new Float32Array(out),g.STATIC_DRAW);}};
G.prototype.mkLabels=function(){var me=this,o=this.o;this.lab.innerHTML='';this.btn=this.N.map(function(n,i){var b=document.createElement('button');b.type='button';
    b.className='ho-nd ga-nd '+(n.sys?'ga-sys':n.kind==='f'?'ga-pl ga-moon':'ga-pl')+(n.kind==='t'?' tune':'')+(n.warn?' warn':'')+(n.tone===1?' up':n.tone===2?' dn':'');b.innerHTML=o.esc(n.label)+(n.sub?'<small>'+o.esc(n.sub)+'</small>':'');
    var hh=hueOf(n);if(hh)b.style.setProperty('--dc',hh.map(function(v){return Math.round(v*255);}).join(','));
    b.setAttribute('aria-label',(n.name||n.label)+(n.sub?' '+n.sub:'')+(n.sys?' system. Fly there':'. Open panel'));
    b.addEventListener('click',function(e){e.stopPropagation();if(b._dragged){b._dragged=false;return;}me.pick(me.N.indexOf(n));});if(o.grab)o.grab(b,function(){return me.N.indexOf(n);});me.lab.appendChild(b);return b;});};
G.prototype.setNodes=function(){this.buildOrbits();this.mkLabels();};
G.prototype.addKids=function(parent,rows,url){var me=this;if(!rows||!rows.data||!rows.data.length||this.N.some(function(x){return x.parent===parent;}))return;var d=rows.data.slice(0,8);
  d.forEach(function(row,k){me.N.push({kind:'c',k:parent.k+':'+k,label:String(row[0]).slice(0,16),sub:String(row[2]||'').slice(0,14),row:row,head:rows.head,url:url,parent:parent,tone:4,name:parent.label+' '+row[0],p:me.slot(parent,k),bq:parent.q,born:me.t||0});});
  this.sweep(parent.p,8,'#');this.setNodes();};
G.prototype.addMoons=function(pl){var me=this;if(this.N.some(function(x){return x.parent===pl;}))return;var F=[];
  if(pl.kind==='m'){F=[[pl.name||pl.label,''],['TODAY',(pl.chg>=0?'+':'')+(+pl.chg||0).toFixed(2)+'%'],[pl.k==='S&P'?'VS 10-MONTH':'VS 200-DAY',(pl.d>=0?'+':'')+(+pl.d||0).toFixed(1)+'%'],['ASK',pl.q||'']];}
  else if(pl.row&&pl.head){pl.head.forEach(function(h,j){if(j<6&&pl.row[j]!=null&&String(pl.row[j])!=='')F.push([h,String(pl.row[j])]);});}
  F.forEach(function(f,k){me.N.push({kind:'f',k:pl.k+'#'+k,label:String(f[0]).slice(0,18),sub:String(f[1]).slice(0,22),parent:pl,tone:pl.tone===1||pl.tone===2?pl.tone:0,name:f[0]+' '+f[1],
    orb:{r:1.05,ph:k/Math.max(1,F.length)*6.283,sp:.14,ti:0,tz:0,y:.55+(k%2)*.3},born:me.t||0});});this.sweep(this.cur(pl),2.2);this.setNodes();};
G.prototype.route=function(a,b){if(this.o.motion()===0)return;this.rt={a:[a[0],-1.45,a[2]],b:[b[0],-1.45,b[2]],t0:this.t||0};};
G.prototype.sweep=function(p,R){if(this.o.motion()===0)return;this.sweeps.push({p:[p[0],p[1],p[2]],R:R,t0:this.t||0});if(this.sweeps.length>6)this.sweeps.shift();};
G.prototype.mount=function(parent){parent.appendChild(this.host);this.resize();};
G.prototype.resize=function(){var r=this.host.getBoundingClientRect(),dpr=Math.min(this.dprCap||1.5,window.devicePixelRatio||1);this.W=Math.max(10,r.width);this.H=Math.max(10,r.height);this.cv.width=Math.round(this.W*dpr);this.cv.height=Math.round(this.H*dpr);this.dpr=dpr;};
G.prototype.mkFB=function(w,h){var g=this.gl,t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,w,h,0,g.RGBA,g.UNSIGNED_BYTE,null);
  g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);
  var f=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0);var ok=g.checkFramebufferStatus(g.FRAMEBUFFER)===g.FRAMEBUFFER_COMPLETE;g.bindFramebuffer(g.FRAMEBUFFER,null);
  return ok?{f:f,t:t,w:w,h:h}:null;};
G.prototype.mkFBs=function(){var g=this.gl,me=this;if(!g||!this.bloom)return;(this.fbs||[]).forEach(function(x){if(x){g.deleteFramebuffer(x.f);g.deleteTexture(x.t);}});
  var w=this.cv.width,h=this.cv.height,w4=Math.max(2,w>>2),h4=Math.max(2,h>>2),w8=Math.max(2,w>>3),h8=Math.max(2,h>>3);
  this.fbs=[this.mkFB(w,h),this.mkFB(w4,h4),this.mkFB(w4,h4),this.mkFB(w8,h8),this.mkFB(w8,h8)];if(this.fbs.some(function(x){return !x;}))this.bloom=false;this.fbW=w;this.fbH=h;};
G.prototype.post=function(){var g=this.gl,F=this.fbs,me=this;function quad(p){g.useProgram(p);g.bindBuffer(g.ARRAY_BUFFER,me.bQ);var a=g.getAttribLocation(p,'a');g.enableVertexAttribArray(a);g.vertexAttribPointer(a,2,g.FLOAT,false,0,0);g.drawArrays(g.TRIANGLE_STRIP,0,4);g.disableVertexAttribArray(a);}
  function to(fb){g.bindFramebuffer(g.FRAMEBUFFER,fb?fb.f:null);g.viewport(0,0,fb?fb.w:me.cv.width,fb?fb.h:me.cv.height);}
  function tex(u,unit,t,p){g.activeTexture(g.TEXTURE0+unit);g.bindTexture(g.TEXTURE_2D,t);g.uniform1i(g.getUniformLocation(p,u),unit);}
  g.disable(g.BLEND);
  to(F[1]);g.useProgram(this.PB);tex('t',0,F[0].t,this.PB);g.uniform2f(g.getUniformLocation(this.PB,'px'),1/F[0].w*2,1/F[0].h*2);quad(this.PB);
  var bl=function(a,b,dx,dy){to(b);g.useProgram(me.PL);tex('t',0,a.t,me.PL);g.uniform2f(g.getUniformLocation(me.PL,'d'),dx/a.w,dy/a.h);quad(me.PL);};
  bl(F[1],F[2],1,0);bl(F[2],F[1],0,1);
  bl(F[1],F[3],.5,0);bl(F[3],F[4],1,0);bl(F[4],F[3],0,1);bl(F[3],F[4],2,0);bl(F[4],F[3],0,2);
  to(null);g.useProgram(this.PC);tex('s',0,F[0].t,this.PC);tex('b',1,F[1].t,this.PC);tex('b2',2,F[3].t,this.PC);
  if(!this._gl||this._glN++>60){this._glN=0;this._gl=parseFloat(getComputedStyle(document.body).getPropertyValue('--ho-glow'))||1;}
  g.uniform1f(g.getUniformLocation(this.PC,'k'),.9*this._gl);g.uniform1f(g.getUniformLocation(this.PC,'ab'),this.fly?.006:.0018);quad(this.PC);g.activeTexture(g.TEXTURE0);};
G.prototype.eye=function(){var c=Math.cos(this.pitch);return [this.T[0]+this.dist*c*Math.sin(this.yaw),this.T[1]+this.dist*Math.sin(this.pitch),this.T[2]+this.dist*c*Math.cos(this.yaw)];};
G.prototype.sync=function(){this.tg.T=this.T.slice();this.tg.dist=this.dist;this.tg.yaw=this.yaw;this.tg.pitch=this.pitch;};
G.prototype.flyTo=function(p,dist,dur){var mo=this.o.motion();this.vy=0;if(mo===0||dur===0){this.T=p.slice();this.dist=dist;this.fly=null;this.sync();return;}this.fly={a:this.T.slice(),b:p.slice(),da:this.dist,db:dist,t:0,dur:dur||1.3,node:null,L:Math.hypot(p[0]-this.T[0],p[2]-this.T[2])};};
G.prototype.sc=function(){if(!this.W)this.resize();var a=this.W/this.H;return a<.95?Math.min(2.2,.95/a):1;};
G.prototype.gd=function(){return Math.round(190*Math.min(1.6,this.sc()));};G.prototype.bd=function(){return Math.round(290*Math.min(1.6,this.sc()));};G.prototype.hd=function(){return this.bd();};
G.prototype.intro=function(){var hd=this.hd();var mo=this.o.motion();this.dist=mo?720:hd;this.pitch=mo?1.32:.62;this.yaw=mo?-1.1:.6;this.sync();if(!mo)return;
  this.fly={a:[0,0,0],b:[0,0,0],da:720,db:hd,t:0,dur:3.4,node:null,pa:1.32,pb:.62,ya:-1.1,yb:.6,warp:1};};
G.prototype.home=function(){this.selN=null;this.focusN=null;this.btn.forEach(function(b){b.classList.remove('sel');});this.flyTo([0,0,0],this.hd(),1.4);};
G.prototype.mapView=function(){this.selN=null;this.focusN=null;this.btn.forEach(function(b){b.classList.remove('sel');});this.flyTo([0,0,0],Math.round(this.gd()*.78),1.3);};
G.prototype.level=function(L){var s=this.selN,sys=s?(s.sys?s:s.parent&&s.parent.sys?s.parent:s.parent&&s.parent.parent):null,pr=s&&!s.sys?(s.kind==='f'?s.parent:s):null;
  if(L===0)this.home();else if(L===1)this.mapView();else if(L===2){if(sys)this.pick(this.N.indexOf(sys));else this.mapView();}
  else if(pr){if(L===3)this.pick(this.N.indexOf(pr));else{this.focusN=pr;var c4=this.cur(pr);this.flyTo([c4[0],c4[1]+.5,c4[2]],3.4,.9);}}};
G.prototype.pick=function(i){var n=this.N[i];if(!n)return;this.selN=n;this.btn.forEach(function(b,j){b.classList.toggle('sel',j===i);});
  var from=this.T.slice();this.focusN=null;if(n.sys){this.flyTo(this.city?[n.p[0],6,n.p[2]]:n.p,this.city?36:n.k==='markets'?17:16);if(this.fly){this.fly.node=n;this.fly.pa=this.pitch;this.fly.pb=.5;this.fly.ya=this.yaw;this.fly.yb=this.yaw;}this.sweep(n.p,8);if(this.M>.6)this.route([from[0],0,from[2]],n.p);}else if(n.kind==='f'){this.focusN=n.parent;var c5=this.cur(n.parent);this.flyTo([c5[0],c5[1]+.5,c5[2]],3.4,.9);}else{var p=this.cur(n);this.flyTo([p[0],p[1]+.4,p[2]],5.6,1.15);if(this.fly){this.fly.pa=this.pitch;this.fly.pb=Math.max(.42,Math.min(.75,this.pitch));this.fly.ya=this.yaw;this.fly.yb=this.yaw;}this.focusN=n;this.addMoons(n);this.route(n.parent.p,p);}
  if(this.onpick)this.onpick(n,i);};
G.prototype.ground=function(cx,cy){var e=this.eye(),T=this.T,f=[T[0]-e[0],T[1]-e[1],T[2]-e[2]],l=Math.hypot(f[0],f[1],f[2])||1;f=[f[0]/l,f[1]/l,f[2]/l];
  var r=[f[2],0,-f[0]],lr=Math.hypot(r[0],r[2])||1;r=[-r[0]/lr,0,-r[2]/lr];var u=[r[1]*f[2]-r[2]*f[1],r[2]*f[0]-r[0]*f[2],r[0]*f[1]-r[1]*f[0]];
  var th=Math.tan(.475),nx=(cx/this.W*2-1)*th*this.W/this.H,ny=(1-cy/this.H*2)*th,d=[f[0]+r[0]*nx+u[0]*ny,f[1]+r[1]*nx+u[1]*ny,f[2]+r[2]*nx+u[2]*ny];
  if(d[1]>-.02)return null;var k=(0-e[1])/d[1];return [e[0]+d[0]*k,0,e[2]+d[2]*k];};
G.prototype.input=function(){var me=this,h=this.host,pts={};this._pts=pts;var lx=0,ly=0,lt=0,moved=0,pinch=0;
  function zoomAt(f,cx,cy){if(me.fly){me.T=me.T.slice();me.fly=null;me.sync();}var tg=me.tg,nd=Math.max(2.2,Math.min(me.bd()*1.5,tg.dist*f));f=nd/tg.dist;
    if(cx!=null&&me.M>.6&&f<1){var h0=me.ground(cx,cy);if(h0)me.zh={p:h0,t:performance.now()};}
    if(cx!=null&&me.M>.6&&(me.selN||me.focusN||nd<=45)){var hit=me.ground(cx,cy);if(hit&&Math.hypot(hit[0],hit[2])<130){tg.T=tg.T.map(function(v,j){return v+(hit[j]-v)*(1-f);});var rr=Math.hypot(tg.T[0],tg.T[2]);if(rr>105){tg.T[0]*=105/rr;tg.T[2]*=105/rr;}}}
    else if(f>1&&me.M>.6){tg.T=tg.T.map(function(v){return v*(1-(f-1)*.25);});}
    tg.dist=nd;if(me.o.motion()===0){me.dist=nd;me.T=tg.T.slice();}}
  this.zoomAt=zoomAt;
  h.addEventListener('wheel',function(e){e.preventDefault();var r=h.getBoundingClientRect(),dy=e.deltaMode?e.deltaY*18:e.deltaY;zoomAt(Math.exp(Math.max(-1.2,Math.min(1.2,dy*0.0018))),e.clientX-r.left,e.clientY-r.top);},{passive:false});
  h.addEventListener('pointerdown',function(e){if(e.target.closest('.ho-nd,.ga-zoom,.ga-crumb,.ga-lv,.ga-mm'))return;pts[e.pointerId]=[e.clientX,e.clientY];lx=e.clientX;ly=e.clientY;lt=performance.now();moved=0;me.vy=0;me.vp=0;if(me.fly){me.fly=null;me.sync();}try{h.setPointerCapture(e.pointerId);}catch(x){}
    var k=Object.keys(pts);if(k.length===2){var a=pts[k[0]],b=pts[k[1]];pinch=Math.hypot(a[0]-b[0],a[1]-b[1]);}});
  h.addEventListener('pointermove',function(e){if(!pts[e.pointerId]){if(e.pointerType==='mouse'&&!e.target.closest('.ga-lv,.ga-zoom,.ga-crumb')){var r0=h.getBoundingClientRect(),x0=e.clientX-r0.left,y0=e.clientY-r0.top,bi=-1,bd0=28;
        me.proj.forEach(function(p,i){if(!p||p.z<0)return;var d=Math.hypot(p.x-x0,p.y-y0);if(d<bd0){bd0=d;bi=i;}});var hn=bi>=0?me.N[bi]:null;if(hn!==me.hovN){me.hovN=hn;h.style.cursor=hn?'pointer':'';me.btn.forEach(function(b,j){b.classList.toggle('hov',j===bi);});}}return;}
    pts[e.pointerId]=[e.clientX,e.clientY];var k=Object.keys(pts);
    if(k.length===2){var a=pts[k[0]],b=pts[k[1]],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch){var r=h.getBoundingClientRect();zoomAt(pinch/d,(a[0]+b[0])/2-r.left,(a[1]+b[1])/2-r.top);}pinch=d;moved+=10;return;}
    var now=performance.now(),dtm=Math.max(8,now-lt)/1000,dx=e.clientX-lx,dy=e.clientY-ly;lx=e.clientX;ly=e.clientY;lt=now;moved+=Math.abs(dx)+Math.abs(dy);
    me.tg.yaw-=dx*.0055;me.tg.pitch=Math.max(.08,Math.min(1.5,me.tg.pitch+dy*.0045));me.vy=me.vy*.6+(-dx*.0055/dtm)*.4;me.vp=me.vp*.6+(dy*.0045/dtm)*.4;});
  function up(e){if(!pts[e.pointerId])return;delete pts[e.pointerId];pinch=0;if(performance.now()-lt>90){me.vy=0;me.vp=0;}if(moved<6&&!Object.keys(pts).length){me.vy=0;me.vp=0;var r=h.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,best=-1,bd=26;
      me.proj.forEach(function(p,i){if(!p||p.z<0)return;var d=Math.hypot(p.x-x,p.y-y);if(d<bd){bd=d;best=i;}});if(best>=0)me.pick(best);}}
  h.addEventListener('pointerup',up);h.addEventListener('pointercancel',up);
  h.addEventListener('dblclick',function(e){if(e.target.closest('.ho-nd,.ga-lv,.ga-mm,.ga-zoom,.ga-crumb'))return;var r=h.getBoundingClientRect();zoomAt(.45,e.clientX-r.left,e.clientY-r.top);});
  this.zoomEl.addEventListener('click',function(e){var b=e.target.closest('[data-z]');if(!b)return;var z=b.getAttribute('data-z');if(z==='home')me.home();else zoomAt(z==='in'?.55:1.8,me.W/2,me.H/2);});
  this.lvEl.addEventListener('click',function(e){var b=e.target.closest('[data-l]');if(b&&!b.disabled)me.level(+b.getAttribute('data-l'));});
  this.mm.addEventListener('click',function(e){var r=me.mm.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*2-1,z=(e.clientY-r.top)/r.height*2-1,best=-1,bd=1e9;
    me.N.forEach(function(n,i){if(!n.sys)return;var d=Math.hypot(n.p[0]/110-x,n.p[2]/110-z);if(d<bd){bd=d;best=i;}});if(best>=0&&bd<.25)me.pick(best);else me.flyTo([x*110,0,z*110],60,1);});
  this.crumb.addEventListener('click',function(e){var b=e.target.closest('[data-c]');if(!b)return;var c=b.getAttribute('data-c');if(c==='g')me.mapView();else if(c==='s')me.level(2);else if(c==='p')me.level(3);});
  h.addEventListener('keydown',function(e){var k=e.key,tg=me.tg;if(k==='ArrowLeft'){tg.yaw+=.18;}else if(k==='ArrowRight'){tg.yaw-=.18;}else if(k==='ArrowUp'){tg.pitch=Math.min(1.5,tg.pitch+.1);}else if(k==='ArrowDown'){tg.pitch=Math.max(.08,tg.pitch-.1);}
    else if(k==='+'||k==='='){zoomAt(.65,me.W/2,me.H/2);}else if(k==='-'||k==='_'){zoomAt(1.5);}else if(k==='Home'){me.home();}else if(k==='Escape'&&me.lv>0){me.level(me.lv-1);}else return;e.preventDefault();});
  addEventListener('resize',function(){if(me.active)me.resize();});};
/* entering a system (by zoom) asks for its planets */
G.prototype.enter=function(){if(this.dist>26)return;var me=this,best=null,bd=1e9;this.N.forEach(function(n){if(!n.sys)return;var d=Math.hypot(n.p[0]-me.T[0],n.p[1]-me.T[1],n.p[2]-me.T[2]);if(d<bd){bd=d;best=n;}});
  if(best&&bd<10&&best!==this.inside){this.inside=best;if(!this.selN||this.selN.sys){this.selN=best;var bi=this.N.indexOf(best);this.btn.forEach(function(b,j){b.classList.toggle('sel',j===bi);});this.sweep(best.p,9);}if(this.onenter)this.onenter(best);}};
G.prototype.step=function(dt){var mo=this.o.motion(),tg=this.tg;if(this.fly){var f=this.fly;f.t=Math.min(1,f.t+dt/f.dur);var e=f.t<.5?4*f.t*f.t*f.t:1-Math.pow(-2*f.t+2,3)/2,arc=Math.sin(f.t*Math.PI);
    this.T=f.a.map(function(v,j){return v+(f.b[j]-v)*e;});this.dist=f.da+(f.db-f.da)*e+arc*(f.L==null?Math.min(60,Math.abs(f.db-f.da)*.25+20)*(f.da>40&&f.db>40?0:1):Math.min(40,f.L*.35));this.trail=mo?(f.warp?.9*(1-f.t*.6):.5):0;
    if(f.pb!=null){this.pitch=f.pa+(f.pb-f.pa)*e;this.yaw=f.ya+(f.yb-f.ya)*e;}
    if(this.focusN){var fp=this.cur(this.focusN);f.b=[fp[0],fp[1]+.45,fp[2]];}
    this.sync();if(f.t>=1){this.fly=null;this.enter();}return;}
  if(this.focusN&&tg.dist<14){var fp2=this.cur(this.focusN);tg.T=[fp2[0],fp2[1]+.45,fp2[2]];}else if(this.focusN&&tg.dist>22)this.focusN=null;
  if(!this.paused&&mo>0&&!Object.keys(this._pts||{}).length){tg.yaw+=this.vy*dt;tg.pitch=Math.max(.08,Math.min(1.5,tg.pitch+this.vp*dt));var dec=Math.exp(-dt*3.2);this.vy*=dec;this.vp*=dec;
    if(Math.abs(this.vy)<.02)tg.yaw+=dt*.022*mo*(tg.dist>60?1:.35);}
  if(!this.focusN&&!this.selN&&(this.M<.6||tg.dist>45)){var kc=mo?1-Math.exp(-dt*(this.M<.6?9:5)):1;tg.T=tg.T.map(function(v){return v*(1-kc);});}
  /* zooming back out lets go of what you dived into, one level at a time */
  if(!this.fly&&this.selN&&!Object.keys(this._pts||{}).length){var sN=this.selN;if(sN.sys&&tg.dist>40){this.selN=null;this.inside=null;this.btn.forEach(function(b){b.classList.remove('sel');});}
    else if(!sN.sys&&tg.dist>15){var up=sN.kind==='f'?sN.parent.parent:sN.parent;this.focusN=null;this.selN=up&&up.sys?up:null;var ui=this.N.indexOf(this.selN);this.btn.forEach(function(b,j){b.classList.toggle('sel',j===ui);});}}
  /* inside a district, scrolling onto a project dives into it (same as tapping it) */
  if(!this.fly&&this.selN&&this.selN.sys&&!this.focusN&&tg.dist<7.5&&!Object.keys(this._pts||{}).length){var me3=this,bp=-1,bdp=2.2;this.N.forEach(function(n,i){if((n.kind==='c'||n.kind==='m')&&n.parent===me3.selN){var q=me3.cur(n),d=Math.hypot(q[0]-tg.T[0],q[2]-tg.T[2]);if(d<bdp){bdp=d;bp=i;}}});if(bp>=0)this.pick(bp);}
  /* inside a district, the nearest project slides to the middle as you zoom */
  if(!this.fly&&this.selN&&this.selN.sys&&!this.focusN&&tg.dist<14&&!Object.keys(this._pts||{}).length){var me4=this,bq2=null,bd4=1e9,rf=this.zh&&performance.now()-this.zh.t<1500?this.zh.p:tg.T;this.N.forEach(function(n){if((n.kind==='c'||n.kind==='m')&&n.parent===me4.selN){var q=me4.cur(n),d=Math.hypot(q[0]-rf[0],q[2]-rf[2]);if(d<bd4){bd4=d;bq2=q;}}});
    if(bq2&&bd4<4){var km2=mo?1-Math.exp(-dt*3):1;tg.T=[tg.T[0]+(bq2[0]-tg.T[0])*km2,tg.T[1]+(bq2[1]+.4-tg.T[1])*km2,tg.T[2]+(bq2[2]-tg.T[2])*km2];}}
  /* zooming in settles what you zoom into in the middle of the screen (owner 2 Dec) */
  if(!this.focusN&&!this.selN&&this.M>=.6&&tg.dist<=45&&!Object.keys(this._pts||{}).length){var me2=this,bn=null,bd2=1e9,pads=tg.dist<=11,ref=this.zh&&performance.now()-this.zh.t<1500?this.zh.p:tg.T;
    this.N.forEach(function(n){if(pads?!(n.kind==='c'||n.kind==='m'):!n.sys)return;var q=pads?me2.cur(n):n.p,d=Math.hypot(q[0]-ref[0],q[2]-ref[2]);if(d<bd2){bd2=d;bn=q;}});
    if(bn&&bd2<(pads?4.5:30)){var km=mo?1-Math.exp(-dt*3.5):1,ty=pads?bn[1]+.4:0;tg.T=[tg.T[0]+(bn[0]-tg.T[0])*km,tg.T[1]+(ty-tg.T[1])*km,tg.T[2]+(bn[2]-tg.T[2])*km];}}
  var k1=mo?1-Math.exp(-dt*7.5):1,k2=mo?1-Math.exp(-dt*11):1;this.T=this.T.map(function(v,j){return v+(tg.T[j]-v)*k1;});
  this.dist=Math.exp(Math.log(this.dist)+(Math.log(tg.dist)-Math.log(this.dist))*k1);this.yaw+=(tg.yaw-this.yaw)*k2;this.pitch+=(tg.pitch-this.pitch)*k2;
  this.trail*=Math.pow(.02,dt);this.enter();};
G.prototype.draw=function(t){var g=this.gl;if(!g)return;this.t=t;var mo=this.paused?0:this.o.motion(),W=this.W,H=this.H;if(this.cv.width!==g.drawingBufferWidth||!W)this.resize();
  var zz=Math.max(0,Math.min(1,(this.dist-this.gd()*1.05)/(this.bd()-this.gd()*1.05)));this.M=1-zz*zz*(3-2*zz);var eye=this.eye(),vp=mul(mat4Persp(.95,W/H,.1,3000),mat4Look(eye,this.T,[0,1,0])),col=this.o.rgb(),me=this;
  var useB=this.bloom&&(this.fbW===this.cv.width&&this.fbH===this.cv.height||(this.mkFBs(),this.bloom));if(useB)g.bindFramebuffer(g.FRAMEBUFFER,this.fbs[0].f);
  g.viewport(0,0,this.cv.width,this.cv.height);g.disable(g.DEPTH_TEST);g.enable(g.BLEND);
  if(this.trail>.03){g.useProgram(this.Q);g.blendFunc(g.SRC_ALPHA,g.ONE_MINUS_SRC_ALPHA);g.bindBuffer(g.ARRAY_BUFFER,this.bQ);g.enableVertexAttribArray(this.qa);g.vertexAttribPointer(this.qa,2,g.FLOAT,false,0,0);g.uniform1f(this.qu,1-this.trail*.85);g.drawArrays(g.TRIANGLE_STRIP,0,4);g.disableVertexAttribArray(this.qa);}
  else{g.clearColor(.004,.012,.024,1);g.clear(g.COLOR_BUFFER_BIT);}
  g.useProgram(this.P);g.blendFunc(g.ONE,g.ONE);var U=this.U;g.uniformMatrix4fv(U.u_vp,false,vp);g.uniform3f(U.u_eye,eye[0],eye[1],eye[2]);g.uniform3f(U.u_col,col[0],col[1],col[2]);
  g.uniform1f(U.u_t,t);g.uniform1f(U.u_h,H*this.dpr*.9);g.uniform1f(U.u_mo,mo>0?1:0);g.uniform1f(U.u_m,this.M);if(this.a0==null)this.a0=t;g.uniform1f(U.u_a,mo>0?Math.min(1,(t-this.a0)/3.2):1);
  function bind(b){g.bindBuffer(g.ARRAY_BUFFER,b);g.enableVertexAttribArray(me.lp);g.vertexAttribPointer(me.lp,3,g.FLOAT,false,52,0);g.enableVertexAttribArray(me.lc);g.vertexAttribPointer(me.lc,4,g.FLOAT,false,52,12);g.enableVertexAttribArray(me.ls);g.vertexAttribPointer(me.ls,3,g.FLOAT,false,52,28);if(me.lq>=0){g.enableVertexAttribArray(me.lq);g.vertexAttribPointer(me.lq,3,g.FLOAT,false,52,40);}}
  bind(this.bS);g.drawArrays(g.POINTS,0,this.nS);if(this.nO){bind(this.bO);g.drawArrays(g.POINTS,0,this.nO);}
  var D=[],TONE=[[1,1,1,1],[.49,1,.7,0],[1,.45,.47,0],[.95,.76,.1,0],[1,1,1,1]];this.proj=[];
  this.N.forEach(function(n,i){var p=me.pos(n,t),c=n.sys&&n.warn?[1,.35,.38,0]:TONE[n.tone||0],sel=me.selN===n;var hv=me.hovN===n?1.35:1,age=n.born!=null?Math.min(1,(t-n.born)*2.2):1;D.push(p[0],p[1],p[2],c[0],c[1],c[2],age,(n.sys?(sel?.95:.75)*n.size:n.kind==='f'?.15:(sel?.48:.34))*hv*(1+.08*Math.sin(t*4*(mo?1:0)+i))*(.4+.6*age),2,c[3],p[0],p[1],p[2]);
    if(n.sys)D.push(p[0],p[1],p[2],1,1,1,.9,n.size*.55,1,.35,p[0],p[1],p[2]);
    var cl=[vp[0]*p[0]+vp[4]*p[1]+vp[8]*p[2]+vp[12],vp[1]*p[0]+vp[5]*p[1]+vp[9]*p[2]+vp[13],0,vp[3]*p[0]+vp[7]*p[1]+vp[11]*p[2]+vp[15]];
    var vis=cl[3]>.1,x=vis?(cl[0]/cl[3]*.5+.5)*W:-999,y=vis?(1-(cl[1]/cl[3]*.5+.5))*H:-999,dE=Math.hypot(p[0]-eye[0],p[1]-eye[1],p[2]-eye[2]);
    var back=me.M<.7&&n.sys&&(p[0]*eye[0]+p[1]*eye[1]+p[2]*eye[2])/((Math.hypot(p[0],p[1],p[2])*Math.hypot(eye[0],eye[1],eye[2]))||1)<-.05;var show=!back&&vis&&x>-40&&x<W+40&&y>-20&&y<H+20&&(n.born!=null&&t-n.born<.55?false:true)&&(n.sys?dE<560:n.kind==='f'?dE<11:Math.hypot(n.parent.p[0]-eye[0],n.parent.p[1]-eye[1],n.parent.p[2]-eye[2])<48);me.proj.push({x:x,y:y,z:show?1:-1});
    if(n.sys){var eb=me.edgeB[n.k],off=me.M>.75&&(W<860?me.lv===1:me.lv>=1)&&!(vis&&x>-10&&x<W+10&&y>-10&&y<H+10)&&!(me.selN&&(me.selN===n));
      if(off){if(!eb){eb=me.edgeB[n.k]=document.createElement('button');eb.type='button';eb.className='ga-edge'+(n.warn?' warn':'');eb.setAttribute('data-e',n.k);eb.setAttribute('aria-label','Fly to '+n.label);eb.innerHTML='<i>▲</i>'+me.o.esc(n.label);me.edge.appendChild(eb);}
        var sx=cl[0]/(Math.abs(cl[3])||1e-3),sy=cl[1]/(Math.abs(cl[3])||1e-3);if(cl[3]<0){sx=-sx;sy=-sy;}var m2=Math.max(Math.abs(sx),Math.abs(sy))||1;sx/=m2;sy/=m2;
        var ex=(sx*.5+.5)*W,ey=(1-(sy*.5+.5))*H,pad=W<860?34:60;ex=Math.max(pad,Math.min(W-pad,ex));ey=Math.max(W<860?pad+70:175,Math.min(H-(W<860?190:150),ey));
        eb.style.display='';eb.style.transform='translate3d('+Math.round(ex)+'px,'+Math.round(ey)+'px,0) translate(-50%,-50%)';eb.firstChild.style.transform='rotate('+(Math.atan2(sx,sy)*57.3).toFixed(0)+'deg)';}
      else if(eb)eb.style.display='none';}
    var b=me.btn[i];if(b){var sN2=me.selN,fc=me.lv>=2&&sN2?(sN2.sys?sN2:sN2.parent&&sN2.parent.sys?sN2.parent:sN2.parent&&sN2.parent.parent):null,ow=n.sys?n:n.parent&&n.parent.sys?n.parent:n.parent&&n.parent.parent,dm=!!(fc&&ow!==fc);if(dm!==b._dm){b._dm=dm;b.classList.toggle('dim',dm);}if(show!==b._sh){b._sh=show;b.style.display=show?'':'none';if(show&&mo){b.classList.remove('ga-pop');void b.offsetWidth;b.classList.add('ga-pop');me.decode(b);}}
      if(show){b.style.transform='translate3d('+(x+9).toFixed(1)+'px,'+(y-9).toFixed(1)+'px,0)';b.style.opacity=n.sys?Math.max(.5,Math.min(1,1.6-dE/260)).toFixed(2):'1';}}});
  var sdt=Math.min(.05,Math.max(0,t-(this._st||t)));this._st=t;this.sph=(this.sph||0)+sdt*(this.thinking?3.2:1);var SP=this.sph;
  if(mo>0&&this.streams!==false){this.N.forEach(function(n,i){if(!n.sys)return;var p0=n.p;
      for(var q=0;q<3;q++){var u=((SP*.09*(1+(i%4)*.18)+q/3+i*.137)%1),fade=Math.sin(u*Math.PI);
        var sx=p0[0]*u,sy=-1.2,sz2=p0[2]*u;D.push(sx,sy,sz2,1,1,1,.55*fade*me.M,1.5,1,1,sx,sy,sz2);}});
    if(me.thinking){D.push(0,0,0,1,1,1,.35+.25*Math.sin(t*9),60+40*Math.sin(t*5),1,1,0,0,0);}}
  this.fx(D,t,mo);
  g.bindBuffer(g.ARRAY_BUFFER,this.bD);g.bufferData(g.ARRAY_BUFFER,new Float32Array(D),g.DYNAMIC_DRAW);bind(this.bD);g.drawArrays(g.POINTS,0,D.length/13);if(useB)this.post();
  var zb=this.zoomEl.querySelector('b');if(zb)this.zoomEl.style.setProperty('--z',Math.max(0,Math.min(100,100-Math.log(this.dist/4)/Math.log(this.bd()/4)*100)).toFixed(0)+'%');
  var s=this.selN,sys=s?(s.sys?s:s.parent&&s.parent.sys?s.parent:s.parent&&s.parent.parent):null,pr=s&&!s.sys?(s.kind==='f'?s.parent:s):null,d0=this.dist;
  var L=this.M<.4?0:(pr&&this.focusN&&d0<9)?(d0<3.6?4:3):(sys&&d0<(this.city?44:30))?2:1;if(L!==this.lv||!this._lvi){if(this._lvi&&L>this.lv&&L>=2&&this.o.motion()>0){var tp=L===2&&sys?sys.p:this.T;this.sweep([tp[0],0,tp[2]],L===2?11:L===3?3.4:1.8);this.flash=1;}this._lvi=1;this.lv=L;var me2=this;this.host.setAttribute('data-lv',L);
    this.lvEl.querySelectorAll('button').forEach(function(bb,j){bb.classList.toggle('on',j===L);bb.classList.toggle('past',j<L);bb.disabled=(j===2&&!sys)||(j>2&&!pr);});}
  var crumb='<button type="button" data-c="g">MAP</button>';if(sys)crumb+='<i>›</i><button type="button" data-c="s">'+this.o.esc(sys.label)+'</button>';if(pr)crumb+='<i>›</i><button type="button" data-c="p">'+this.o.esc(pr.label)+'</button>';
  if(s&&s.kind==='f')crumb+='<i>›</i><span>'+this.o.esc(s.label)+'</span>';
  crumb+='<em>'+['HOLO SPHERE · SCROLL TO UNFOLD','COMMAND MAP · PICK A DISTRICT','DISTRICT · PICK A PROJECT','PROJECT · ZOOM IN FOR DETAIL','DETAIL LEVEL'][L]+'</em>';if(crumb!==this._cr){this.crumb.innerHTML=crumb;this._cr=crumb;}
  this.host.classList.toggle('ga-ball',this.M<.6);
  if(!this._mmN||this._mmN++>2){this._mmN=1;this.mini(t);}
  if(this.ondraw)this.ondraw();};
/* v3 effects, all in the one dynamic point buffer: project pads (hex), tethers, beams, scan sweeps, radar arm, warning pulses */
G.prototype.fx=function(D,t,mo){var me=this,M=this.M;if(M<.72)this.ballFx(D,t,mo);if(M<.5)return;var CC=null,DIM=1,sN=this.selN,foc=this.lv>=2&&sN?(sN.sys?sN:sN.parent&&sN.parent.sys?sN.parent:sN.parent&&sN.parent.parent):null;function P(x,y,z,a,sz,k,m){var cc=CC||me._CC,c=cc||[1,1,1];D.push(x,y,z,c[0],c[1],c[2],a*M*DIM,sz,k==null?1:k,cc?-1:(m==null?1:m),x,y,z);}
  function hex(cx,cy,cz,r,a,sz,n){n=n||36;for(var j=0;j<n;j++){var an=j/n*6.283;P(cx+Math.cos(an)*r,cy,cz+Math.sin(an)*r,a,sz,0);}}
  function line(a,b,n,al,sz,flow){for(var j=0;j<=n;j++){var f=j/n,w=flow?(.35+.65*Math.max(0,Math.sin((f*6-t*flow)*3.14))):1;P(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f,al*w,sz,0);}}
  var anim=mo>0?1:0;
  /* THE CORE (owner 2 Dec: the ball stays spinning in the middle while you zoom and move) */
  var cM=Math.max(0,Math.min(1,(M-.5)/.35)),cy0=9.5,cR=7.2,spin=t*.32*(anim||.0);if(cM>0){var cs=Math.cos(spin),sn=Math.sin(spin),ga2=2.39996,NB=me.W<860?420:900,band=anim?Math.sin(t*.9)*cR:0;
    for(var b2=0;b2<NB;b2++){var yy2=1-(b2+.5)/NB*2,rr2=Math.sqrt(1-yy2*yy2),th=ga2*b2,x0=Math.cos(th)*rr2,z0=Math.sin(th)*rr2,py2=yy2*cR,hot=Math.exp(-Math.pow((py2-band)/.45,2));
      D.push((x0*cs-z0*sn)*cR,cy0+py2,(x0*sn+z0*cs)*cR,1,1,1,(.35+.65*hot)*cM,1.1+hot*1.6,0,1,0,0,0);}
    for(var la=-2;la<=2;la++){var ly2=la/3*cR,lr2=Math.sqrt(Math.max(0,cR*cR-ly2*ly2));for(var j=0;j<44;j++){var a3=j/44*6.283+spin*(la%2?1:-1);P(Math.cos(a3)*lr2,cy0+ly2,Math.sin(a3)*lr2,.28*cM,1,0);}}
    [[cR*1.32,.45,.9,1],[cR*1.55,-.6,.3,-.7],[cR*1.8,1.25,-.4,.5]].forEach(function(g,gi){var tl=g[1]+(anim?Math.sin(t*.3+gi)*.15:0),tw2=g[2]+t*.2*g[3]*(anim||0),ct=Math.cos(tl),st2=Math.sin(tl),cw=Math.cos(tw2),sw=Math.sin(tw2),nn2=me.W<860?70:110;
      for(var j=0;j<nn2;j++){var u3=j/nn2,a4=u3*6.283+t*g[3]*.8*(anim||0);if((u3*8)%1>.78)continue;var x=Math.cos(a4)*g[0],z=Math.sin(a4)*g[0],y=z*st2,z2=z*ct;P(x*cw-z2*sw,cy0+y,x*sw+z2*cw,(.55-gi*.1)*cM,j%11===0?2.6:1.3,0);}});
    for(var pI=0;pI<26;pI++){var u4=anim?((pI/26+t*.35)%1):pI/26;P(0,-1.5+u4*(cy0-cR-.4+1.5),0,.7*cM*(1-u4*.4),1.8,0);P(0,cy0+cR+.3+u4*22,0,.5*cM*(1-u4),1.5,0);}
    pmark(function(x,y,z,a,sz){P(x,y,z,a,sz,0);},0,cy0,0,cR*.82,me.yaw,1*cM,2.2,anim?t:null);
    for(var hr=0;hr<3;hr++)hex(0,-1.48,0,4+hr*2.6,(.55-hr*.13)*cM,1.4,48+hr*12);
    for(var tk=0;tk<72;tk++){var a5=tk/72*6.283-spin*.5,r5=tk%6===0?12.4:11.8;P(Math.cos(a5)*r5,-1.46,Math.sin(a5)*r5,.5*cM,tk%6===0?2:1.1,0);P(Math.cos(a5)*11.3,-1.46,Math.sin(a5)*11.3,.3*cM,1,0);}}
  /* ground ripples pushing out from the core */
  if(anim)for(var rp=0;rp<2;rp++){var ru2=((t/4.2)+rp*.5)%1,Rr=8+ru2*100,nr=Math.min(320,Math.round(Rr*3));for(var j=0;j<nr;j++){var a6=j/nr*6.283;P(Math.cos(a6)*Rr,-1.47,Math.sin(a6)*Rr,.3*(1-ru2)*(1-ru2),1.5,0);}}
  /* energy packets racing down the roads to each district */
  if(anim)this.N.forEach(function(n,ni){if(!n.sys)return;CC=null;var L2=Math.hypot(n.p[0],n.p[2])||1;for(var pk=0;pk<2;pk++){var f0=((t*(9/L2))+ni*.37+pk*.5)%1;for(var tr2=0;tr2<7;tr2++){var f=f0-tr2*.012;if(f<0)continue;P(n.p[0]*f,-1.42,n.p[2]*f,(n.warn?.95:.85)*(1-tr2/7),tr2?1.6:3.2,0);}}});CC=null;
  /* PARAGI skyline: a soft candlestick chart around the edge of the map */
  for(var ci=0;ci<132;ci++){var aa2=ci/132*6.283,Rk=138,hv=6+5*Math.sin(aa2*2+.7)+3*Math.sin(aa2*5)+2.5*rnd(ci),bo=1.2+2.4*rnd(ci+9),upc=rnd(ci*3)>.35,kx=Math.cos(aa2)*Rk,kz=Math.sin(aa2)*Rk,sh=anim?.8+.2*Math.sin(t*.8+ci*.4):1;
    for(var yk=0;yk<=4;yk++)P(kx,hv-1.2+yk/4*(bo+2.4),kz,.14*sh,1,0);for(var yk2=0;yk2<=5;yk2++)P(kx,hv+yk2/5*bo,kz,(upc?.34:.18)*sh,upc?2.4:1.8,0);}
  for(var sw2=0;sw2<2;sw2++){var R2=sw2?112:92,y0=sw2?30:18,tl2=sw2?-.32:.22,ph2=sw2?2.1:-.6,hd=anim?((t*(sw2?.05:.07)+sw2*.5)%1):.6;
    for(var j7=0;j7<=150;j7++){var f7=j7/150,a7=ph2+f7*2.4,x7=Math.cos(a7)*R2,z7=Math.sin(a7)*R2,y7=y0+z7*Math.sin(tl2)+Math.sin(f7*3.14)*14,dh=f7-hd,gl2=Math.exp(-dh*dh/.0016);P(x7,y7,z7,(.07+.18*Math.sin(f7*3.14))+gl2*.9,1.2+gl2*4,0);}}
  if(me.city)me.cityFx(P,hex,line,t,anim,foc);
  /* radar arm sweeping the whole map */
  if(anim&&this.dist>40){var ra=t*.35;for(var tr=0;tr<4;tr++){var aa=ra-tr*.05;for(var j=1;j<=34;j++){var rr=j*3;P(Math.cos(aa)*rr,-1.45,Math.sin(aa)*rr,(.22-tr*.05),1.4,0);}}}
  this.N.forEach(function(n){CC=null;var own=n.sys?n:n.parent&&n.parent.sys?n.parent:n.parent&&n.parent.parent;DIM=foc&&own!==foc?.22:1;
    if(n.sys){if(n.val==null){var mv=String(n.sub||'').match(/-?[\d,.]+/);n.val=mv?Math.abs(parseFloat(mv[0].replace(/,/g,'')))||0:0;}
      var hgt=Math.min(9,1.2+Math.log(1+n.val)*1.6),br=anim?.82+.18*Math.sin(t*1.6+n.p[0]*.05):1,nc=10;
      nc=me.city?0:14;for(var cI=0;cI<nc;cI++){var ca=cI/nc*6.283+.31,cr=8.4,tr=cI/(nc-1),up=rnd(cI*7+n.p[0])>.28,lo=-1.5+tr*hgt*.55*br,body=(.35+.5*rnd(cI*3+n.p[2]))*hgt*.32,cxx=n.p[0]+Math.cos(ca)*cr,czz=n.p[2]+Math.sin(ca)*cr,al=(n.warn?.55:.42)*(up?1:.5);
        for(var yI=0;yI<=5;yI++){var fy=yI/5;P(cxx,lo-.35+fy*(body+.7),czz,al*.55,.9,0);}
        for(var yI2=0;yI2<=6;yI2++){var fy3=yI2/6;P(cxx,lo+fy3*body,czz,al,up?2.1:1.6,0);}}
      var top=.9+Math.min(1.8,Math.log(1+n.val)*.3),hb=n.size>1?7.2:6.6,lay=4;
      for(var ly=0;ly<=lay;ly++){var fl=ly/lay;hex(n.p[0],-1.5+fl*(top+1.5),n.p[2],hb*(1-fl*.12),ly===lay?.9:ly===0?.6:.22,ly===lay?2:1.2,ly===lay?54:36);}
      if(anim){var sl=(t*.45+n.p[0]*.01)%1;hex(n.p[0],-1.5+sl*(top+1.5),n.p[2],hb*(1-sl*.12)+.05,.75*(1-sl*.3),1.8,54);}
      var bw=.7,BH=3.6+Math.min(5,Math.log(1+n.val)*1.2);(me.city?[]:[[-2.1,.5],[0,.75],[2.1,1]]).forEach(function(bb,bi){var bx=n.p[0]+bb[0],bz=n.p[2],h=BH*bb[1]*(anim?.94+.06*Math.sin(t*1.3+bi+n.p[0]):1),ns=Math.max(6,Math.round(h*4));
        [[-bw,-bw],[bw,-bw],[bw,bw],[-bw,bw]].forEach(function(c){for(var yb=0;yb<=ns;yb++){var fyb=yb/ns;P(bx+c[0],-1.5+fyb*(h+1.5),bz+c[1],.35+.5*fyb,yb===ns?2.4:1.1,0);}});
        for(var e=0;e<12;e++){var ue=e/12*4,ex=ue<1?-bw+ue*2*bw:ue<2?bw:ue<3?bw-(ue-2)*2*bw:-bw,ez=ue<1?-bw:ue<2?-bw+(ue-1)*2*bw:ue<3?bw:bw-(ue-3)*2*bw;P(bx+ex,h,bz+ez,.9,1.7,0);}
        if(anim){var gy=((t*.6+bi*.33)%1);P(bx,-1.5+gy*(h+1.5),bz,.9*(1-gy*.5),2.6,0);}});
      var rs=(anim?t*.5:0)*(n.p[0]>0?1:-1),orr=hb*.62;for(var j3=0;j3<40;j3++){if(j3%10>6)continue;var a8=j3/40*6.283+rs;P(n.p[0]+Math.cos(a8)*orr,top+1.1,n.p[2]+Math.sin(a8)*orr,.6,1.3,0);}
      if(n.warn){CC=[1,.32,.36];for(var bm=0;bm<90;bm++){var bu=bm/90,fl2=anim?.65+.35*Math.sin(t*9+bm*.7):1;P(n.p[0],-1.5+bu*60,n.p[2],(1-bu*.85)*fl2,bm%4===0?5:3.6,0);P(n.p[0]+.35,-1.5+bu*60,n.p[2],.5*(1-bu),2.4,0);}
        for(var rg=0;rg<3;rg++){var ru3=anim?((t*.45+rg/3)%1):rg/3,ry=-1.5+ru3*45,rr4=2.6+ru3*1.5;for(var j4=0;j4<28;j4++){var a9=j4/28*6.283;P(n.p[0]+Math.cos(a9)*rr4,ry,n.p[2]+Math.sin(a9)*rr4,.7*(1-ru3),1.6,0);}}
        CC=null;var ph=anim?(t*.8)%1:.5;hex(n.p[0],-1.5,n.p[2],7+ph*4,.7*(1-ph),2,48);}
      if(me.selN&&(me.selN===n||me.selN.parent===n||me.selN.parent&&me.selN.parent.parent===n)){for(var y=0;y<18;y++){var u=anim?((y/18+t*.25)%1):y/18;P(n.p[0],-1+u*26,n.p[2],.55*(1-u),2.2,0);}hex(n.p[0],-1.55,n.p[2],7.3,.9,1.8,60);}
      if(me.hovN===n)hex(n.p[0],-1.5,n.p[2],7.6,.8,1.6,48);return;}
    if(n.kind==='c'||n.kind==='m'){var p=n.p,sel=me.selN===n||me.focusN===n||(me.selN&&me.selN.parent===n),hv=me.hovN===n,age=n.born!=null?Math.min(1,(t-n.born)*1.6):1,dE=Math.hypot(p[0]-me.T[0],p[2]-me.T[2])+me.dist;
      if(dE>(me.city?95:70))return;var r=(.95+(sel?.15:0))*(.3+.7*age);var py=p[1]-.12;if(me.city)me.penthouse(P,hex,p,sel,hv,age,n,t,anim);hex(p[0],py,p[2],r,(sel?.95:hv?.8:.5)*age,sel?1.6:1.2,30);hex(p[0],py,p[2],r*.55,(sel?.5:.22)*age,1,18);
      if(!me.city)line([n.parent.p[0],-1.5,n.parent.p[2]],[p[0],py,p[2]],10,.28*age,1,anim?1.4:0);
      if(n.bv==null){var src=n.kind==='m'?Math.abs(+n.chg||0)*8:0;if(n.row)for(var ri=1;ri<n.row.length&&!src;ri++){var mm=String(n.row[ri]).match(/-?[\d,]*\.?\d+/);if(mm)src=Math.abs(parseFloat(mm[0].replace(/,/g,'')))||0;}n.bv=Math.min(2.6,.35+Math.log(1+src)*.4);}
      var bh=n.bv*age*(anim?(.92+.08*Math.sin(t*2+p[0])):1),nb2=Math.max(4,Math.round(bh*7));for(var bI=0;bI<=nb2;bI++){var fb=bI/nb2;P(p[0]+.62,py+fb*bh,p[2]-.36,(.25+.6*fb)*age,bI===nb2?2.2:1.2,0);P(p[0]+.82,py+fb*bh,p[2]-.36,(.15+.4*fb)*age,1,0);}
      for(var tI=0;tI<3;tI++){var ty2=py+bh*(tI+1)/4;P(p[0]+.48,ty2,p[2]-.36,.4*age,1,0);}
      if(sel){for(var yy=0;yy<10;yy++){var u2=anim?((yy/10+t*.6)%1):yy/10;P(p[0],py+u2*3,p[2],.6*(1-u2),1.6,0);}}}
    if(n.kind==='f'){var pp=me.pos(n,t),pc=me.cur(n.parent);line([pc[0],pc[1]+.15,pc[2]],pp,7,.3,.8,anim?2:0);}});CC=null;DIM=1;
  /* light trace along the ground to where you are flying */
  if(this.rt){var ru=(t-this.rt.t0)/1.6;if(ru>1)this.rt=null;else{var A=this.rt.a,B=this.rt.b,L=Math.hypot(B[0]-A[0],B[2]-A[2]),nn=Math.max(12,Math.round(L*2)),head=Math.min(1,ru*1.6);
    for(var j=0;j<=nn;j++){var f=j/nn;if(f>head)break;var al=(1-ru)*(.25+.75*Math.exp(-(head-f)*8));P(A[0]+(B[0]-A[0])*f,-1.4,A[2]+(B[2]-A[2])*f,al,f>head-.03?3:1.6,0);}}}
  /* target lock: rotating bracket arcs around what you picked */
  var lk=this.focusN||this.selN;if(lk&&!lk.sys&&anim){var lp=lk.kind==='f'?this.pos(lk,t):this.cur(lk),lr=lk.kind==='f'?.35:1.35,sp2=t*1.4;for(var q4=0;q4<4;q4++){for(var j2=0;j2<8;j2++){var aq=sp2+q4*1.571+j2*.06;P(lp[0]+Math.cos(aq)*lr,lp[1]-.05,lp[2]+Math.sin(aq)*lr,.85,1.5,0);}}}
  /* scan sweeps when a district or project opens */
  this.sweeps=this.sweeps.filter(function(w){var u=(t-w.t0)/1.15;if(u>=1||u<0)return u<0;var e=1-Math.pow(1-u,3),R=w.R*e,n2=Math.max(24,Math.round(R*9));
    for(var j=0;j<n2;j++){var a=j/n2*6.283;P(w.p[0]+Math.cos(a)*R,-1.4,w.p[2]+Math.sin(a)*R,.9*(1-u),1.8,0);}return true;});};
/* a skyscraper of light: corner edges, roof outline, lit windows, an aerial on the tall ones */
G.prototype.tower=function(P,x,z,w,h,a,seed,t,anim,small){var y0=-1.5,ns=Math.max(5,Math.round(h/.42)),c=[[-w,-w],[w,-w],[w,w],[-w,w]];
  for(var i=0;i<4;i++)for(var j=0;j<=ns;j++){var f=j/ns;P(x+c[i][0],y0+f*h,z+c[i][1],a*(.5+.5*f),j===ns?2.4:1.6,0);}
  for(var bnd=3;bnd<h;bnd+=3)for(var e2=0;e2<12;e2++){var u2=e2/12*4,q2=Math.floor(u2),fr2=u2-q2,A2=c[q2],B2=c[(q2+1)%4];P(x+A2[0]+(B2[0]-A2[0])*fr2,y0+bnd,z+A2[1]+(B2[1]-A2[1])*fr2,a*.35,1,0);}
  for(var e=0;e<16;e++){var u=e/16*4,q=Math.floor(u),fr=u-q,A=c[q],B=c[(q+1)%4];P(x+A[0]+(B[0]-A[0])*fr,y0+h,z+A[1]+(B[1]-A[1])*fr,a*.9,1.5,0);}
  if(!small){var fl=Math.floor(h/1.1);for(var k=1;k<fl;k++)for(var s2=0;s2<4;s2++)for(var m=0;m<3;m++){var rr=rnd(seed*31+k*7+s2*3+m);if(rr<.62)continue;var off=(m-1)*w*.55,fx=s2===0?off:s2===1?w:s2===2?-off:-w,fz=s2===0?-w:s2===1?off:s2===2?w:-off,fk=anim&&rr>.97?.5+.5*Math.sin(t*3+seed+k):1;P(x+fx,y0+k*1.1,z+fz,a*.95*fk,1.7,0);}}
  if(h>13){for(var an=0;an<6;an++)P(x,y0+h+an*.45,z,a*.6,1,0);var bl=anim?(Math.sin(t*4+seed)>.4?1:.15):1;this._cc(P,[1,.3,.35],function(){P(x,y0+h+2.8,z,bl,3.2,0);});}};
G.prototype._cc=function(P,c,fn){this._CC=c;fn();this._CC=null;};
/* a rooftop penthouse office for each project */
G.prototype.penthouse=function(P,hex,p,sel,hv,age,n,t,anim){var h=p[1]+1.38,w=.95;this.tower(P,p[0],p[2],w,h*age,(sel?.9:.55)*age,n.k.length*7+p[0],t,anim,false);
  var top=-1.5+h*age;for(var r2=0;r2<3;r2++)hex(p[0],top+.05+r2*.35,p[2],1.15-r2*.12,(sel?.95:hv?.8:.55)*age*(1-r2*.25),r2?1.1:1.6,30);
  for(var g=0;g<14;g++){var a2=g/14*6.283;P(p[0]+Math.cos(a2)*.7,top+.5,p[2]+Math.sin(a2)*.7,.9*age,1.6,0);}};
G.prototype.cityFx=function(P,hex,line,t,anim,foc){var me=this,M=this.M,small=this.W<860,sysN=this.N.filter(function(n){return n.sys;});
  /* skyline clusters round every district, the tallest carries the P */
  sysN.forEach(function(n,ni){var tw=n._tw;if(!tw||tw.x!==n.p[0]||tw.z!==n.p[2]){tw=n._tw=[];tw.x=n.p[0];tw.z=n.p[2];var cnt=small?7:11;for(var i=0;i<cnt;i++){var a=i/cnt*6.283+rnd(ni*17+i)*.4,R=9.5+rnd(ni*5+i*3)*6;tw.push([n.p[0]+Math.cos(a)*R,n.p[2]+Math.sin(a)*R,.7+rnd(i*9+ni)*.8,5+Math.pow(rnd(i*11+ni*3),1.6)*18]);}}
    var dim=foc&&n!==foc?.35:1;tw.forEach(function(q,qi){me.tower(P,q[0],q[1],q[2],q[3],.6*dim,ni*40+qi,t,anim,small&&qi%2);});
    var H=16+Math.min(10,Math.log(1+n.val)*2.5);me.tower(P,n.p[0],n.p[2],1.5,H,.75*dim,ni*99,t,anim,false);
    pmark(function(x,y,z,a,sz){P(x,y,z,a,sz,0);},n.p[0],-1.5+H+3.2,n.p[2],2.2,me.yaw,.9*dim,1.5,anim?t+ni:null);});
  /* sky lanes: flying cars circling each district and racing along the air roads */
  var cars=function(px,py,pz,dx,dz,col){me._cc(P,col,function(){P(px,py,pz,1,2.4,0);for(var k=1;k<6;k++)P(px-dx*k*.35,py,pz-dz*k*.35,.5*(1-k/6),1.4,0);});};
  sysN.forEach(function(n,ni){var R=19,y=10+ni%3*2.5,nc=small?2:4;for(var c=0;c<nc;c++){var sp=(ni%2?1:-1)*.35,a=t*sp*(anim||0)+c/nc*6.283+ni,px=n.p[0]+Math.cos(a)*R,pz=n.p[2]+Math.sin(a)*R,dx=-Math.sin(a)*(sp>0?1:-1),dz=Math.cos(a)*(sp>0?1:-1);cars(px,y,pz,dx,dz,c%2?[1,.42,.4]:[1,1,1]);}
    var L=Math.hypot(n.p[0],n.p[2])||1,ux=n.p[0]/L,uz=n.p[2]/L;for(var c2=0;c2<(small?2:3);c2++){var f=((t*(6/L))*(anim||0)+c2/3+ni*.21)%1,dir=c2%2?-1:1,ff=dir>0?f:1-f;cars(n.p[0]*ff+uz*.8*dir,7.5,n.p[2]*ff-ux*.8*dir,ux*dir,uz*dir,dir>0?[1,1,1]:[1,.42,.4]);}});
  /* fighter jets: fast chevrons on wide loops with long contrails */
  var jet=function(x,y,z,dx,dz,sc,a){var px=-dz,pz=dx;P(x+dx*sc,y,z+dz*sc,a,2.6,0);for(var k=1;k<=5;k++){var b=k/5;P(x-dx*b*sc+px*b*sc*.9,y,z-dz*b*sc+pz*b*sc*.9,a*.9,1.6,0);P(x-dx*b*sc-px*b*sc*.9,y,z-dz*b*sc-pz*b*sc*.9,a*.9,1.6,0);}P(x-dx*sc*.4,y+.5*sc,z-dz*sc*.4,a*.7,1.4,0);};
  for(var jI=0;jI<(small?2:3);jI++){var Rj=70+jI*28,yj=34+jI*9,spd=(.16+jI*.05)*(jI%2?-1:1),ph=jI*2.1;
    for(var tr=0;tr<46;tr++){var aa=t*spd*(anim||0)+ph-tr*.012*(spd>0?1:-1),wob=Math.sin(aa*3)*6;P(Math.cos(aa)*Rj,yj+wob*.3,Math.sin(aa)*(Rj*.7)+wob,.45*(1-tr/46),tr?1.2:1,0);}
    var a0=t*spd*(anim||0)+ph,da=.01*(spd>0?1:-1),x0=Math.cos(a0)*Rj,z0=Math.sin(a0)*(Rj*.7)+Math.sin(a0*3)*6,x1=Math.cos(a0+da)*Rj,z1=Math.sin(a0+da)*(Rj*.7)+Math.sin((a0+da)*3)*6,dl=Math.hypot(x1-x0,z1-z0)||1;
    me._cc(P,[1,1,1],function(){jet(x0,yj+Math.sin(a0*3)*1.8,z0,(x1-x0)/dl,(z1-z0)/dl,1.8,1);});}
  /* your ride: a craft flies you to wherever you picked */
  var f=this.fly;if(f&&f.t<1&&anim){var ar=Math.min(10,4+(f.L||0)*.12);var at=function(u){var e=u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;return [f.a[0]+(f.b[0]-f.a[0])*e,Math.max(f.a[1],f.b[1])+3+Math.sin(u*Math.PI)*ar,f.a[2]+(f.b[2]-f.a[2])*e];};
    var u0=Math.min(1,f.t+.06),c0=at(u0),c1=at(Math.min(1,u0+.01)),dx=c1[0]-c0[0],dz=c1[2]-c0[2],dl2=Math.hypot(dx,dz)||1;
    for(var k3=1;k3<40;k3++){var uu=u0-k3*.006;if(uu<0)break;var q2=at(uu);P(q2[0],q2[1],q2[2],.8*(1-k3/40),1.8,0);}
    me._cc(P,[1,1,1],function(){jet(c0[0],c0[1],c0[2],dx/dl2,dz/dl2,1.3,1);});}};
/* sphere view: comet streams in each district's colour orbit the ball */
G.prototype.ballFx=function(D,t,mo){var a0=Math.max(0,Math.min(1,(.72-this.M)/.22)),me=this;if(!a0)return;var sys=this.N.filter(function(n){return n.sys;}),anim=mo>0?1:0;
  sys.slice(0,8).forEach(function(n,i){var c=n.warn?[1,.32,.36]:null,R=BALL*(1.18+(i%4)*.07),ti=(rnd(i*3+1)-.5)*1.9,tz=(rnd(i*5+2)-.5)*1.4,sp=(.22+rnd(i+7)*.18)*(i%2?1:-1),ph=rnd(i*11)*6.283,nT=me.W<860?26:42;
    for(var j=0;j<nT;j++){var a=ph+t*sp*anim-j*.018*(sp>0?1:-1),x=Math.cos(a)*R,z=Math.sin(a)*R,y1=-z*Math.sin(ti),z1=z*Math.cos(ti),x2=x*Math.cos(tz)-y1*Math.sin(tz),y2=x*Math.sin(tz)+y1*Math.cos(tz),f=1-j/nT;
      D.push(x2,y2,z1,c?c[0]:1,c?c[1]:1,c?c[2]:1,a0*f*f*(j?0.9:1),j?2.6+f*3.5:9,0,c?-1:1,x2,y2,z1);}});
  pmark(function(x,y,z,a,sz){D.push(x,y,z,1,1,1,a*a0,sz,0,1,x,y,z);},0,0,0,BALL*.36,me.yaw,.95,3.4,anim?t:null);};
/* decode: a label resolves from random glyphs into its name (one text node, ~0.4 s) */
G.prototype.decode=function(b){var tn=b.firstChild;if(!tn||tn.nodeType!==3)return;var full=b._full||(b._full=tn.nodeValue),GL='▚▞░▒01#<>/\\=+',t0=performance.now();if(b._dec)cancelAnimationFrame(b._dec);
  (function f(){var u=Math.min(1,(performance.now()-t0)/420),k=Math.floor(full.length*u),o=full.slice(0,k);for(var i=k;i<full.length;i++)o+=full[i]===' '?' ':GL[(Math.random()*GL.length)|0];tn.nodeValue=o;if(u<1)b._dec=requestAnimationFrame(f);else{tn.nodeValue=full;b._dec=0;}})();};
/* minimap: districts, hub, where you are and which way you face */
G.prototype.mini=function(t){var c=this.mm;if(!c||c.offsetParent===null)return;var x=c.getContext('2d'),W=c.width,H=c.height,me=this,S=W/2/112,cx=W/2,cy=H/2,rgb=this.o.rgb(),hc='rgba('+Math.round(rgb[0]*255)+','+Math.round(rgb[1]*255)+','+Math.round(rgb[2]*255)+',';
  x.clearRect(0,0,W,H);x.lineWidth=1;x.strokeStyle=hc+'.25)';x.beginPath();x.arc(cx,cy,100*S,0,6.283);x.stroke();x.strokeStyle=hc+'.1)';[33,66].forEach(function(r){x.beginPath();x.arc(cx,cy,r*S,0,6.283);x.stroke();});
  if(this.o.motion()>0){var ra=t*.35;x.strokeStyle=hc+'.35)';x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(ra)*100*S,cy+Math.sin(ra)*100*S);x.stroke();}
  x.font='700 15px ui-monospace,monospace';x.textAlign='center';
  this.N.forEach(function(n){if(!n.sys)return;var px=cx+n.p[0]*S,py=cy+n.p[2]*S,sel=me.selN&&(me.selN===n||me.selN.parent===n||me.selN.parent&&me.selN.parent.parent===n);
    x.strokeStyle=hc+'.25)';x.beginPath();x.moveTo(cx,cy);x.lineTo(px,py);x.stroke();
    x.fillStyle=n.warn?'rgba(255,90,100,'+(.6+.4*Math.sin(t*5))+')':sel?'#fff':hc+'.85)';x.beginPath();x.arc(px,py,sel?7:5,0,6.283);x.fill();
    x.fillStyle=sel?'#fff':hc+'.75)';x.fillText(String(n.label).replace(/[^A-Z&]/g,'').slice(0,4),px,py-10);});
  var tx=cx+this.T[0]*S,ty=cy+this.T[2]*S,vr=Math.max(10,Math.min(80,this.dist*.55))*S,ya=-this.yaw-Math.PI/2;
  x.fillStyle=hc+'.18)';x.beginPath();x.moveTo(tx,ty);x.arc(tx,ty,vr*1.6,ya-.5,ya+.5);x.closePath();x.fill();
  x.strokeStyle='#fff';x.lineWidth=2;x.beginPath();x.arc(tx,ty,5,0,6.283);x.stroke();};
window.OracleGalaxy=G;})();
