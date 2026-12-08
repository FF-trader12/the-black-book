var Vh="170";var Lp=0,Ju=1,Dp=2;var uf=1,Gh=2,Bi=3,rs=0,nn=1,Xe=2,sn=0,Mr=1,Tn=2,Ku=3,ju=4,Wh=5,Gn=100,Up=101,Np=102,Op=103,Fp=104,zr=200,zp=201,Bp=202,kp=203,gc=204,xc=205,el=206,Hp=207,nl=208,Vp=209,Gp=210,Wp=211,Xp=212,qp=213,Yp=214,vc=0,yc=1,_c=2,Tr=3,Mc=4,Sc=5,Ec=6,bc=7,df=0,$p=1,Zp=2,is=0,Xh=1,qh=2,Yh=3,Hs=4,Jp=5,$h=6,Zh=7;var ff=300,wr=301,Ar=302,Tc=303,wc=304,il=306,Pn=1e3,Ps=1001,Ac=1002,_n=1003,Kp=1004;var $o=1005;var yi=1006,Ul=1007;var Is=1008;var ai=1009,pf=1010,mf=1011,vo=1012,Jh=1013,Ls=1014,_i=1015,un=1016,Kh=1017,jh=1018,os=1020,gf=35902,xf=1021,vf=1022,Fn=1023,yf=1024,_f=1025,Sr=1026,as=1027,Qh=1028,tu=1029,Mf=1030,eu=1031;var nu=1033,Ta=33776,wa=33777,Aa=33778,Ra=33779,Rc=35840,Cc=35841,Pc=35842,Ic=35843,Lc=36196,Dc=37492,Uc=37496,Nc=37808,Oc=37809,Fc=37810,zc=37811,Bc=37812,kc=37813,Hc=37814,Vc=37815,Gc=37816,Wc=37817,Xc=37818,qc=37819,Yc=37820,$c=37821,Ca=36492,Zc=36494,Jc=36495,Sf=36283,Kc=36284,jc=36285,Qc=36286;var Pa=2300,th=2301,Nl=2302,Qu=2400,td=2401,ed=2402;var jp=3200,Qp=3201;var iu=0,tm=1,es="",en="srgb",Br="srgb-linear",sl="linear",Te="srgb";var tr=7680;var nd=519,em=512,nm=513,im=514,Ef=515,sm=516,rm=517,om=518,am=519,eh=35044;var id="300 es",ki=2e3,Ia=2001,ls=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ol=Math.PI/180,La=180/Math.PI;function Hi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]+"-"+vn[t&255]+vn[t>>8&255]+"-"+vn[t>>16&15|64]+vn[t>>24&255]+"-"+vn[e&63|128]+vn[e>>8&255]+"-"+vn[e>>16&255]+vn[e>>24&255]+vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]).toLowerCase()}function cn(n,t,e){return Math.max(t,Math.min(e,n))}function lm(n,t){return(n%t+t)%t}function Fl(n,t,e){return(1-e)*n+e*t}function vi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Pe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ht=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(cn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},le=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],v=s[0],g=s[3],p=s[6],_=s[1],y=s[4],x=s[7],A=s[2],b=s[5],R=s[8];return r[0]=o*v+a*_+l*A,r[3]=o*g+a*y+l*b,r[6]=o*p+a*x+l*R,r[1]=c*v+h*_+u*A,r[4]=c*g+h*y+u*b,r[7]=c*p+h*x+u*R,r[2]=d*v+f*_+m*A,r[5]=d*g+f*y+m*b,r[8]=d*p+f*x+m*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,m=e*u+i*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=u*v,t[1]=(s*c-h*i)*v,t[2]=(a*i-s*o)*v,t[3]=d*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=f*v,t[7]=(i*l-c*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(zl.makeScale(t,e)),this}rotate(t){return this.premultiply(zl.makeRotation(-t)),this}translate(t,e){return this.premultiply(zl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},zl=new le;function bf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Da(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function cm(){let n=Da("canvas");return n.style.display="block",n}var sd={};function fo(n){n in sd||(sd[n]=!0,console.warn(n))}function hm(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function um(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function dm(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var xe={enabled:!0,workingColorSpace:Br,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Te&&(n.r=Vi(n.r),n.g=Vi(n.g),n.b=Vi(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Te&&(n.r=Er(n.r),n.g=Er(n.g),n.b=Er(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===es?sl:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Vi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Er(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var rd=[.64,.33,.3,.6,.15,.06],od=[.2126,.7152,.0722],ad=[.3127,.329],ld=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cd=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);xe.define({[Br]:{primaries:rd,whitePoint:ad,transfer:sl,toXYZ:ld,fromXYZ:cd,luminanceCoefficients:od,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:rd,whitePoint:ad,transfer:Te,toXYZ:ld,fromXYZ:cd,luminanceCoefficients:od,outputColorSpaceConfig:{drawingBufferColorSpace:en}}});var er,nh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{er===void 0&&(er=Da("canvas")),er.width=t.width,er.height=t.height;let i=er.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=er}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Da("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Vi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Vi(e[i]/255)*255):e[i]=Vi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},fm=0,Ua=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=Hi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Bl(s[o].image)):r.push(Bl(s[o]))}else r=Bl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Bl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?nh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var pm=0,In=class n extends ls{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ps,s=Ps,r=yi,o=Is,a=Fn,l=ai,c=n.DEFAULT_ANISOTROPY,h=es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=Hi(),this.name="",this.source=new Ua(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ff)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Pn:t.x=t.x-Math.floor(t.x);break;case Ps:t.x=t.x<0?0:1;break;case Ac:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Pn:t.y=t.y-Math.floor(t.y);break;case Ps:t.y=t.y<0?0:1;break;case Ac:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=ff;In.DEFAULT_ANISOTROPY=1;var Se=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,x=(f+1)/2,A=(p+1)/2,b=(h+d)/4,R=(u+v)/4,P=(m+g)/4;return y>x&&y>A?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=b/i,r=R/i):x>A?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=b/s,r=P/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=R/r,s=P/r),this.set(i,s,r,e),this}let _=Math.sqrt((g-m)*(g-m)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(u-v)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ih=class extends ls{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new In(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ua(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},qe=class extends ih{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Na=class extends In{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var sh=class extends In{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cs=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],m=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=v;return}if(u!==v||l!==d||c!==f||h!==m){let g=1-a,p=l*d+c*f+h*m+u*v,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let A=Math.sqrt(y),b=Math.atan2(A,p*_);g=Math.sin(g*b)/A,a=Math.sin(a*b)/A}let x=a*_;if(l=l*g+d*x,c=c*g+f*x,h=h*g+m*x,u=u*g+v*x,g===1-a){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*f-c*d,t[e+1]=l*m+h*d+c*u-a*f,t[e+2]=c*m+h*f+a*d-l*u,t[e+3]=h*m-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(cn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return kl.copy(this).projectOnVector(t),this.sub(kl)}reflect(t){return this.sub(kl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(cn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},kl=new D,hd=new cs,Gi=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ii):ii.fromBufferAttribute(r,o),ii.applyMatrix4(t.matrixWorld),this.expandByPoint(ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Zo.copy(i.boundingBox)),Zo.applyMatrix4(t.matrixWorld),this.union(Zo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ii),ii.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(no),Jo.subVectors(this.max,no),nr.subVectors(t.a,no),ir.subVectors(t.b,no),sr.subVectors(t.c,no),Zi.subVectors(ir,nr),Ji.subVectors(sr,ir),Ss.subVectors(nr,sr);let e=[0,-Zi.z,Zi.y,0,-Ji.z,Ji.y,0,-Ss.z,Ss.y,Zi.z,0,-Zi.x,Ji.z,0,-Ji.x,Ss.z,0,-Ss.x,-Zi.y,Zi.x,0,-Ji.y,Ji.x,0,-Ss.y,Ss.x,0];return!Hl(e,nr,ir,sr,Jo)||(e=[1,0,0,0,1,0,0,0,1],!Hl(e,nr,ir,sr,Jo))?!1:(Ko.crossVectors(Zi,Ji),e=[Ko.x,Ko.y,Ko.z],Hl(e,nr,ir,sr,Jo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ui=[new D,new D,new D,new D,new D,new D,new D,new D],ii=new D,Zo=new Gi,nr=new D,ir=new D,sr=new D,Zi=new D,Ji=new D,Ss=new D,no=new D,Jo=new D,Ko=new D,Es=new D;function Hl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Es.fromArray(n,r);let a=s.x*Math.abs(Es.x)+s.y*Math.abs(Es.y)+s.z*Math.abs(Es.z),l=t.dot(Es),c=e.dot(Es),h=i.dot(Es);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var mm=new Gi,io=new D,Vl=new D,hs=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):mm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;io.subVectors(t,this.center);let e=io.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(io,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Vl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(io.copy(t.center).add(Vl)),this.expandByPoint(io.copy(t.center).sub(Vl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ni=new D,Gl=new D,jo=new D,Ki=new D,Wl=new D,Qo=new D,Xl=new D,yo=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ni)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ni.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ni.copy(this.origin).addScaledVector(this.direction,e),Ni.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Gl.copy(t).add(e).multiplyScalar(.5),jo.copy(e).sub(t).normalize(),Ki.copy(this.origin).sub(Gl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(jo),a=Ki.dot(this.direction),l=-Ki.dot(jo),c=Ki.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*l-a,d=o*a-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Gl).addScaledVector(jo,d),f}intersectSphere(t,e){Ni.subVectors(t.center,this.origin);let i=Ni.dot(this.direction),s=Ni.dot(Ni)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ni)!==null}intersectTriangle(t,e,i,s,r){Wl.subVectors(e,t),Qo.subVectors(i,t),Xl.crossVectors(Wl,Qo);let o=this.direction.dot(Xl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ki.subVectors(this.origin,t);let l=a*this.direction.dot(Qo.crossVectors(Ki,Qo));if(l<0)return null;let c=a*this.direction.dot(Wl.cross(Ki));if(c<0||l+c>o)return null;let h=-a*Ki.dot(Xl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fe=class n{constructor(t,e,i,s,r,o,a,l,c,h,u,d,f,m,v,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,d,f,m,v,g)}set(t,e,i,s,r,o,a,l,c,h,u,d,f,m,v,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/rr.setFromMatrixColumn(t,0).length(),r=1/rr.setFromMatrixColumn(t,1).length(),o=1/rr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,m=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=d-v*c,e[9]=-a*l,e[2]=v-d*c,e[6]=m+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,m=c*h,v=c*u;e[0]=d+v*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=v+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,m=c*h,v=c*u;e[0]=d-v*a,e[4]=-o*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=v-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,m=a*h,v=a*u;e[0]=l*h,e[4]=m*c-f,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,m=a*l,v=a*c;e[0]=l*h,e[4]=v-d*u,e[8]=m*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+m,e[10]=d-v*u}else if(t.order==="XZY"){let d=o*l,f=o*c,m=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=o*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gm,t,xm)}lookAt(t,e,i){let s=this.elements;return Nn.subVectors(t,e),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),ji.crossVectors(i,Nn),ji.lengthSq()===0&&(Math.abs(i.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),ji.crossVectors(i,Nn)),ji.normalize(),ta.crossVectors(Nn,ji),s[0]=ji.x,s[4]=ta.x,s[8]=Nn.x,s[1]=ji.y,s[5]=ta.y,s[9]=Nn.y,s[2]=ji.z,s[6]=ta.z,s[10]=Nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],v=i[6],g=i[10],p=i[14],_=i[3],y=i[7],x=i[11],A=i[15],b=s[0],R=s[4],P=s[8],E=s[12],S=s[1],L=s[5],O=s[9],T=s[13],I=s[2],z=s[6],F=s[10],H=s[14],B=s[3],K=s[7],nt=s[11],pt=s[15];return r[0]=o*b+a*S+l*I+c*B,r[4]=o*R+a*L+l*z+c*K,r[8]=o*P+a*O+l*F+c*nt,r[12]=o*E+a*T+l*H+c*pt,r[1]=h*b+u*S+d*I+f*B,r[5]=h*R+u*L+d*z+f*K,r[9]=h*P+u*O+d*F+f*nt,r[13]=h*E+u*T+d*H+f*pt,r[2]=m*b+v*S+g*I+p*B,r[6]=m*R+v*L+g*z+p*K,r[10]=m*P+v*O+g*F+p*nt,r[14]=m*E+v*T+g*H+p*pt,r[3]=_*b+y*S+x*I+A*B,r[7]=_*R+y*L+x*z+A*K,r[11]=_*P+y*O+x*F+A*nt,r[15]=_*E+y*T+x*H+A*pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],v=t[7],g=t[11],p=t[15];return m*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*f-i*l*f)+v*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+g*(+e*c*u-e*a*f-r*o*u+i*o*f+r*a*h-i*c*h)+p*(-s*a*h-e*l*u+e*a*d+s*o*u-i*o*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],v=t[13],g=t[14],p=t[15],_=u*g*c-v*d*c+v*l*f-a*g*f-u*l*p+a*d*p,y=m*d*c-h*g*c-m*l*f+o*g*f+h*l*p-o*d*p,x=h*v*c-m*u*c+m*a*f-o*v*f-h*a*p+o*u*p,A=m*u*l-h*v*l-m*a*d+o*v*d+h*a*g-o*u*g,b=e*_+i*y+s*x+r*A;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/b;return t[0]=_*R,t[1]=(v*d*r-u*g*r-v*s*f+i*g*f+u*s*p-i*d*p)*R,t[2]=(a*g*r-v*l*r+v*s*c-i*g*c-a*s*p+i*l*p)*R,t[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*f-i*l*f)*R,t[4]=y*R,t[5]=(h*g*r-m*d*r+m*s*f-e*g*f-h*s*p+e*d*p)*R,t[6]=(m*l*r-o*g*r-m*s*c+e*g*c+o*s*p-e*l*p)*R,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*R,t[8]=x*R,t[9]=(m*u*r-h*v*r-m*i*f+e*v*f+h*i*p-e*u*p)*R,t[10]=(o*v*r-m*a*r+m*i*c-e*v*c-o*i*p+e*a*p)*R,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*f-e*a*f)*R,t[12]=A*R,t[13]=(h*v*s-m*u*s+m*i*d-e*v*d-h*i*g+e*u*g)*R,t[14]=(m*a*s-o*v*s-m*i*l+e*v*l+o*i*g-e*a*g)*R,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*d+e*a*d)*R,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,m=r*u,v=o*h,g=o*u,p=a*u,_=l*c,y=l*h,x=l*u,A=i.x,b=i.y,R=i.z;return s[0]=(1-(v+p))*A,s[1]=(f+x)*A,s[2]=(m-y)*A,s[3]=0,s[4]=(f-x)*b,s[5]=(1-(d+p))*b,s[6]=(g+_)*b,s[7]=0,s[8]=(m+y)*R,s[9]=(g-_)*R,s[10]=(1-(d+v))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=rr.set(s[0],s[1],s[2]).length(),o=rr.set(s[4],s[5],s[6]).length(),a=rr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],si.copy(this);let c=1/r,h=1/o,u=1/a;return si.elements[0]*=c,si.elements[1]*=c,si.elements[2]*=c,si.elements[4]*=h,si.elements[5]*=h,si.elements[6]*=h,si.elements[8]*=u,si.elements[9]*=u,si.elements[10]*=u,e.setFromRotationMatrix(si),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=ki){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),f,m;if(a===ki)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Ia)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ki){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(o-r),d=(e+t)*c,f=(i+s)*h,m,v;if(a===ki)m=(o+r)*u,v=-2*u;else if(a===Ia)m=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},rr=new D,si=new fe,gm=new D(0,0,0),xm=new D(1,1,1),ji=new D,ta=new D,Nn=new D,ud=new fe,dd=new cs,Mi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(cn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-cn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(cn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-cn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(cn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-cn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return ud.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ud,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return dd.setFromEuler(this),this.setFromQuaternion(dd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mi.DEFAULT_ORDER="XYZ";var _o=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},vm=0,fd=new D,or=new cs,Oi=new fe,ea=new D,so=new D,ym=new D,_m=new cs,pd=new D(1,0,0),md=new D(0,1,0),gd=new D(0,0,1),xd={type:"added"},Mm={type:"removed"},ar={type:"childadded",child:null},ql={type:"childremoved",child:null},Ye=class n extends ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=Hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new D,e=new Mi,i=new cs,s=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new le}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _o,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return or.setFromAxisAngle(t,e),this.quaternion.multiply(or),this}rotateOnWorldAxis(t,e){return or.setFromAxisAngle(t,e),this.quaternion.premultiply(or),this}rotateX(t){return this.rotateOnAxis(pd,t)}rotateY(t){return this.rotateOnAxis(md,t)}rotateZ(t){return this.rotateOnAxis(gd,t)}translateOnAxis(t,e){return fd.copy(t).applyQuaternion(this.quaternion),this.position.add(fd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(pd,t)}translateY(t){return this.translateOnAxis(md,t)}translateZ(t){return this.translateOnAxis(gd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ea.copy(t):ea.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),so.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(so,ea,this.up):Oi.lookAt(ea,so,this.up),this.quaternion.setFromRotationMatrix(Oi),s&&(Oi.extractRotation(s.matrixWorld),or.setFromRotationMatrix(Oi),this.quaternion.premultiply(or.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xd),ar.child=t,this.dispatchEvent(ar),ar.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Mm),ql.child=t,this.dispatchEvent(ql),ql.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xd),ar.child=t,this.dispatchEvent(ar),ar.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,t,ym),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,_m,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Ye.DEFAULT_UP=new D(0,1,0);Ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ri=new D,Fi=new D,Yl=new D,zi=new D,lr=new D,cr=new D,vd=new D,$l=new D,Zl=new D,Jl=new D,Kl=new Se,jl=new Se,Ql=new Se,ns=class n{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ri.subVectors(t,e),s.cross(ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ri.subVectors(s,e),Fi.subVectors(i,e),Yl.subVectors(t,e);let o=ri.dot(ri),a=ri.dot(Fi),l=ri.dot(Yl),c=Fi.dot(Fi),h=Fi.dot(Yl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zi.x),l.addScaledVector(o,zi.y),l.addScaledVector(a,zi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Kl.setScalar(0),jl.setScalar(0),Ql.setScalar(0),Kl.fromBufferAttribute(t,e),jl.fromBufferAttribute(t,i),Ql.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Kl,r.x),o.addScaledVector(jl,r.y),o.addScaledVector(Ql,r.z),o}static isFrontFacing(t,e,i,s){return ri.subVectors(i,e),Fi.subVectors(t,e),ri.cross(Fi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ri.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),ri.cross(Fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;lr.subVectors(s,i),cr.subVectors(r,i),$l.subVectors(t,i);let l=lr.dot($l),c=cr.dot($l);if(l<=0&&c<=0)return e.copy(i);Zl.subVectors(t,s);let h=lr.dot(Zl),u=cr.dot(Zl);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(lr,o);Jl.subVectors(t,r);let f=lr.dot(Jl),m=cr.dot(Jl);if(m>=0&&f<=m)return e.copy(r);let v=f*c-l*m;if(v<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(cr,a);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return vd.subVectors(r,s),a=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector(vd,a);let p=1/(g+v+d);return o=v*p,a=d*p,e.copy(i).addScaledVector(lr,o).addScaledVector(cr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},na={h:0,s:0,l:0};function tc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Dt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=i,xe.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=xe.workingColorSpace){if(t=lm(t,1),e=cn(e,0,1),i=cn(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=tc(o,r,t+1/3),this.g=tc(o,r,t),this.b=tc(o,r,t-1/3)}return xe.toWorkingColorSpace(this,s),this}setStyle(t,e=en){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){let i=Tf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Vi(t.r),this.g=Vi(t.g),this.b=Vi(t.b),this}copyLinearToSRGB(t){return this.r=Er(t.r),this.g=Er(t.g),this.b=Er(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return xe.fromWorkingColorSpace(yn.copy(this),t),Math.round(cn(yn.r*255,0,255))*65536+Math.round(cn(yn.g*255,0,255))*256+Math.round(cn(yn.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.fromWorkingColorSpace(yn.copy(this),e);let i=yn.r,s=yn.g,r=yn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.fromWorkingColorSpace(yn.copy(this),e),t.r=yn.r,t.g=yn.g,t.b=yn.b,t}getStyle(t=en){xe.fromWorkingColorSpace(yn.copy(this),t);let e=yn.r,i=yn.g,s=yn.b;return t!==en?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Qi),this.setHSL(Qi.h+t,Qi.s+e,Qi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Qi),t.getHSL(na);let i=Fl(Qi.h,na.h,e),s=Fl(Qi.s,na.s,e),r=Fl(Qi.l,na.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new Dt;Dt.NAMES=Tf;var Sm=0,Si=class extends ls{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=Hi(),this.name="",this.blending=Mr,this.side=rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gc,this.blendDst=xc,this.blendEquation=Gn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=Tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tr,this.stencilZFail=tr,this.stencilZPass=tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Mr&&(i.blending=this.blending),this.side!==rs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==gc&&(i.blendSrc=this.blendSrc),this.blendDst!==xc&&(i.blendDst=this.blendDst),this.blendEquation!==Gn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Tr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==tr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==tr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==tr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},re=class extends Si{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=df,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var je=new D,ia=new ht,Mn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=eh,this.updateRanges=[],this.gpuType=_i,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ia.fromBufferAttribute(this,e),ia.applyMatrix3(t),this.setXY(e,ia.x,ia.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=vi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Pe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=vi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=vi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=vi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=vi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),i=Pe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),i=Pe(i,this.array),s=Pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),i=Pe(i,this.array),s=Pe(s,this.array),r=Pe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==eh&&(t.usage=this.usage),t}};var Oa=class extends Mn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Fa=class extends Mn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ue=class extends Mn{constructor(t,e,i){super(new Float32Array(t),e,i)}},Em=0,Vn=new fe,ec=new Ye,hr=new D,On=new Gi,ro=new Gi,ln=new D,Ge=class n extends ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=Hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bf(t)?Fa:Oa)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new le().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Vn.makeRotationFromQuaternion(t),this.applyMatrix4(Vn),this}rotateX(t){return Vn.makeRotationX(t),this.applyMatrix4(Vn),this}rotateY(t){return Vn.makeRotationY(t),this.applyMatrix4(Vn),this}rotateZ(t){return Vn.makeRotationZ(t),this.applyMatrix4(Vn),this}translate(t,e,i){return Vn.makeTranslation(t,e,i),this.applyMatrix4(Vn),this}scale(t,e,i){return Vn.makeScale(t,e,i),this.applyMatrix4(Vn),this}lookAt(t){return ec.lookAt(t),ec.updateMatrix(),this.applyMatrix4(ec.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hr).negate(),this.translate(hr.x,hr.y,hr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ue(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];On.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(On.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ro.setFromBufferAttribute(a),this.morphTargetsRelative?(ln.addVectors(On.min,ro.min),On.expandByPoint(ln),ln.addVectors(On.max,ro.max),On.expandByPoint(ln)):(On.expandByPoint(ro.min),On.expandByPoint(ro.max))}On.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)ln.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ln));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ln.fromBufferAttribute(a,c),l&&(hr.fromBufferAttribute(t,c),ln.add(hr)),s=Math.max(s,i.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<i.count;P++)a[P]=new D,l[P]=new D;let c=new D,h=new D,u=new D,d=new ht,f=new ht,m=new ht,v=new D,g=new D;function p(P,E,S){c.fromBufferAttribute(i,P),h.fromBufferAttribute(i,E),u.fromBufferAttribute(i,S),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,E),m.fromBufferAttribute(r,S),h.sub(c),u.sub(c),f.sub(d),m.sub(d);let L=1/(f.x*m.y-m.x*f.y);isFinite(L)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(L),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(L),a[P].add(v),a[E].add(v),a[S].add(v),l[P].add(g),l[E].add(g),l[S].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let P=0,E=_.length;P<E;++P){let S=_[P],L=S.start,O=S.count;for(let T=L,I=L+O;T<I;T+=3)p(t.getX(T+0),t.getX(T+1),t.getX(T+2))}let y=new D,x=new D,A=new D,b=new D;function R(P){A.fromBufferAttribute(s,P),b.copy(A);let E=a[P];y.copy(E),y.sub(A.multiplyScalar(A.dot(E))).normalize(),x.crossVectors(b,E);let L=x.dot(l[P])<0?-1:1;o.setXYZW(P,y.x,y.y,y.z,L)}for(let P=0,E=_.length;P<E;++P){let S=_[P],L=S.start,O=S.count;for(let T=L,I=L+O;T<I;T+=3)R(t.getX(T+0)),R(t.getX(T+1)),R(t.getX(T+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Mn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),v=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ln.fromBufferAttribute(t,e),ln.normalize(),t.setXYZ(e,ln.x,ln.y,ln.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new Mn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},yd=new fe,bs=new yo,sa=new hs,_d=new D,ra=new D,oa=new D,aa=new D,nc=new D,la=new D,Md=new D,ca=new D,ot=class extends Ye{constructor(t=new Ge,e=new re){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){la.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(nc.fromBufferAttribute(u,t),o?la.addScaledVector(nc,h):la.addScaledVector(nc.sub(e),h))}e.add(la)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),sa.copy(i.boundingSphere),sa.applyMatrix4(r),bs.copy(t.ray).recast(t.near),!(sa.containsPoint(bs.origin)===!1&&(bs.intersectSphere(sa,_d)===null||bs.origin.distanceToSquared(_d)>(t.far-t.near)**2))&&(yd.copy(r).invert(),bs.copy(t.ray).applyMatrix4(yd),!(i.boundingBox!==null&&bs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,bs)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=d.length;m<v;m++){let g=d[m],p=o[g.materialIndex],_=Math.max(g.start,f.start),y=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let x=_,A=y;x<A;x+=3){let b=a.getX(x),R=a.getX(x+1),P=a.getX(x+2);s=ha(this,p,t,i,c,h,u,b,R,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){let _=a.getX(g),y=a.getX(g+1),x=a.getX(g+2);s=ha(this,o,t,i,c,h,u,_,y,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,v=d.length;m<v;m++){let g=d[m],p=o[g.materialIndex],_=Math.max(g.start,f.start),y=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let x=_,A=y;x<A;x+=3){let b=x,R=x+1,P=x+2;s=ha(this,p,t,i,c,h,u,b,R,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){let _=g,y=g+1,x=g+2;s=ha(this,o,t,i,c,h,u,_,y,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function bm(n,t,e,i,s,r,o,a){let l;if(t.side===nn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===rs,a),l===null)return null;ca.copy(a),ca.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(ca);return c<e.near||c>e.far?null:{distance:c,point:ca.clone(),object:n}}function ha(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,ra),n.getVertexPosition(l,oa),n.getVertexPosition(c,aa);let h=bm(n,t,e,i,ra,oa,aa,Md);if(h){let u=new D;ns.getBarycoord(Md,ra,oa,aa,u),s&&(h.uv=ns.getInterpolatedAttribute(s,a,l,c,u,new ht)),r&&(h.uv1=ns.getInterpolatedAttribute(r,a,l,c,u,new ht)),o&&(h.normal=ns.getInterpolatedAttribute(o,a,l,c,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new D,materialIndex:0};ns.getNormal(ra,oa,aa,d.normal),h.face=d,h.barycoord=u}return h}var we=class n extends Ge{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(u,2));function m(v,g,p,_,y,x,A,b,R,P,E){let S=x/R,L=A/P,O=x/2,T=A/2,I=b/2,z=R+1,F=P+1,H=0,B=0,K=new D;for(let nt=0;nt<F;nt++){let pt=nt*L-T;for(let bt=0;bt<z;bt++){let qt=bt*S-O;K[v]=qt*_,K[g]=pt*y,K[p]=I,c.push(K.x,K.y,K.z),K[v]=0,K[g]=0,K[p]=b>0?1:-1,h.push(K.x,K.y,K.z),u.push(bt/R),u.push(1-nt/P),H+=1}}for(let nt=0;nt<P;nt++)for(let pt=0;pt<R;pt++){let bt=d+pt+z*nt,qt=d+pt+z*(nt+1),q=d+(pt+1)+z*(nt+1),at=d+(pt+1)+z*nt;l.push(bt,qt,at),l.push(qt,q,at),B+=6}a.addGroup(f,B,E),f+=B,d+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Rr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function bn(n){let t={};for(let e=0;e<n.length;e++){let i=Rr(n[e]);for(let s in i)t[s]=i[s]}return t}function Tm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function wf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var Sn={clone:Rr,merge:bn},wm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Am=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,De=class extends Si{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wm,this.fragmentShader=Am,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rr(t.uniforms),this.uniformsGroups=Tm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},za=class extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=ki}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ts=new D,Sd=new ht,Ed=new ht,Ze=class extends za{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=La*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ol*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return La*2*Math.atan(Math.tan(Ol*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ts.x,ts.y).multiplyScalar(-t/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ts.x,ts.y).multiplyScalar(-t/ts.z)}getViewSize(t,e){return this.getViewBounds(t,Sd,Ed),e.subVectors(Ed,Sd)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ol*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ur=-90,dr=1,rh=class extends Ye{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ze(ur,dr,t,e);s.layers=this.layers,this.add(s);let r=new Ze(ur,dr,t,e);r.layers=this.layers,this.add(r);let o=new Ze(ur,dr,t,e);o.layers=this.layers,this.add(o);let a=new Ze(ur,dr,t,e);a.layers=this.layers,this.add(a);let l=new Ze(ur,dr,t,e);l.layers=this.layers,this.add(l);let c=new Ze(ur,dr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ki)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ia)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Ba=class extends In{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:wr,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},oh=class extends qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ba(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:yi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new we(5,5,5),r=new De({name:"CubemapFromEquirect",uniforms:Rr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:nn,blending:sn});r.uniforms.tEquirect.value=e;let o=new ot(s,r),a=e.minFilter;return e.minFilter===Is&&(e.minFilter=yi),new rh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},ic=new D,Rm=new D,Cm=new le,oi=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=ic.subVectors(i,e).cross(Rm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(ic),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Cm.getNormalMatrix(t),s=this.coplanarPoint(ic).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ts=new hs,ua=new D,Mo=class{constructor(t=new oi,e=new oi,i=new oi,s=new oi,r=new oi,o=new oi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ki){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],m=s[9],v=s[10],g=s[11],p=s[12],_=s[13],y=s[14],x=s[15];if(i[0].setComponents(l-r,d-c,g-f,x-p).normalize(),i[1].setComponents(l+r,d+c,g+f,x+p).normalize(),i[2].setComponents(l+o,d+h,g+m,x+_).normalize(),i[3].setComponents(l-o,d-h,g-m,x-_).normalize(),i[4].setComponents(l-a,d-u,g-v,x-y).normalize(),e===ki)i[5].setComponents(l+a,d+u,g+v,x+y).normalize();else if(e===Ia)i[5].setComponents(a,u,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(t){return Ts.center.set(0,0,0),Ts.radius=.7071067811865476,Ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ua.x=s.normal.x>0?t.max.x:t.min.x,ua.y=s.normal.y>0?t.max.y:t.min.y,ua.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ua)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Af(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Pm(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],v=u[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let v=u[f];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var zn=class n extends Ge{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],m=[],v=[],g=[];for(let p=0;p<h;p++){let _=p*d-o;for(let y=0;y<c;y++){let x=y*u-r;m.push(x,-_,0),v.push(0,0,1),g.push(y/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){let y=_+c*p,x=_+c*(p+1),A=_+1+c*(p+1),b=_+1+c*p;f.push(y,x,b),f.push(x,A,b)}this.setIndex(f),this.setAttribute("position",new ue(m,3)),this.setAttribute("normal",new ue(v,3)),this.setAttribute("uv",new ue(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Im=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Dm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Um=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Om=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,zm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,km=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Wm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Xm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Km=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,t0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,e0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,n0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,i0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,s0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,r0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,o0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,a0="gl_FragColor = linearToOutputTexel( gl_FragColor );",l0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,c0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,h0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,u0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,d0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,f0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,p0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,m0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,g0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,x0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,v0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,y0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,M0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,S0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,E0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,b0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,T0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,w0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,A0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,R0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,C0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,P0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,I0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,L0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,D0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,U0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,F0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,z0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,B0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,k0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,H0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,V0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,G0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,W0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,X0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Y0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Z0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,J0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Q0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,tg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,eg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ng=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ig=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,og=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ag=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ug=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,fg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,pg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,mg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,gg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,vg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,_g=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Eg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,bg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Tg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Cg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Pg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ig=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ng=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Og=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Fg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,zg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Bg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Gg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Wg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Xg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Yg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$g=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Zg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Kg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,jg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Qg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,ex=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ix=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,rx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ox=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ax=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,lx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,cx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,he={alphahash_fragment:Im,alphahash_pars_fragment:Lm,alphamap_fragment:Dm,alphamap_pars_fragment:Um,alphatest_fragment:Nm,alphatest_pars_fragment:Om,aomap_fragment:Fm,aomap_pars_fragment:zm,batching_pars_vertex:Bm,batching_vertex:km,begin_vertex:Hm,beginnormal_vertex:Vm,bsdfs:Gm,iridescence_fragment:Wm,bumpmap_pars_fragment:Xm,clipping_planes_fragment:qm,clipping_planes_pars_fragment:Ym,clipping_planes_pars_vertex:$m,clipping_planes_vertex:Zm,color_fragment:Jm,color_pars_fragment:Km,color_pars_vertex:jm,color_vertex:Qm,common:t0,cube_uv_reflection_fragment:e0,defaultnormal_vertex:n0,displacementmap_pars_vertex:i0,displacementmap_vertex:s0,emissivemap_fragment:r0,emissivemap_pars_fragment:o0,colorspace_fragment:a0,colorspace_pars_fragment:l0,envmap_fragment:c0,envmap_common_pars_fragment:h0,envmap_pars_fragment:u0,envmap_pars_vertex:d0,envmap_physical_pars_fragment:E0,envmap_vertex:f0,fog_vertex:p0,fog_pars_vertex:m0,fog_fragment:g0,fog_pars_fragment:x0,gradientmap_pars_fragment:v0,lightmap_pars_fragment:y0,lights_lambert_fragment:_0,lights_lambert_pars_fragment:M0,lights_pars_begin:S0,lights_toon_fragment:b0,lights_toon_pars_fragment:T0,lights_phong_fragment:w0,lights_phong_pars_fragment:A0,lights_physical_fragment:R0,lights_physical_pars_fragment:C0,lights_fragment_begin:P0,lights_fragment_maps:I0,lights_fragment_end:L0,logdepthbuf_fragment:D0,logdepthbuf_pars_fragment:U0,logdepthbuf_pars_vertex:N0,logdepthbuf_vertex:O0,map_fragment:F0,map_pars_fragment:z0,map_particle_fragment:B0,map_particle_pars_fragment:k0,metalnessmap_fragment:H0,metalnessmap_pars_fragment:V0,morphinstance_vertex:G0,morphcolor_vertex:W0,morphnormal_vertex:X0,morphtarget_pars_vertex:q0,morphtarget_vertex:Y0,normal_fragment_begin:$0,normal_fragment_maps:Z0,normal_pars_fragment:J0,normal_pars_vertex:K0,normal_vertex:j0,normalmap_pars_fragment:Q0,clearcoat_normal_fragment_begin:tg,clearcoat_normal_fragment_maps:eg,clearcoat_pars_fragment:ng,iridescence_pars_fragment:ig,opaque_fragment:sg,packing:rg,premultiplied_alpha_fragment:og,project_vertex:ag,dithering_fragment:lg,dithering_pars_fragment:cg,roughnessmap_fragment:hg,roughnessmap_pars_fragment:ug,shadowmap_pars_fragment:dg,shadowmap_pars_vertex:fg,shadowmap_vertex:pg,shadowmask_pars_fragment:mg,skinbase_vertex:gg,skinning_pars_vertex:xg,skinning_vertex:vg,skinnormal_vertex:yg,specularmap_fragment:_g,specularmap_pars_fragment:Mg,tonemapping_fragment:Sg,tonemapping_pars_fragment:Eg,transmission_fragment:bg,transmission_pars_fragment:Tg,uv_pars_fragment:wg,uv_pars_vertex:Ag,uv_vertex:Rg,worldpos_vertex:Cg,background_vert:Pg,background_frag:Ig,backgroundCube_vert:Lg,backgroundCube_frag:Dg,cube_vert:Ug,cube_frag:Ng,depth_vert:Og,depth_frag:Fg,distanceRGBA_vert:zg,distanceRGBA_frag:Bg,equirect_vert:kg,equirect_frag:Hg,linedashed_vert:Vg,linedashed_frag:Gg,meshbasic_vert:Wg,meshbasic_frag:Xg,meshlambert_vert:qg,meshlambert_frag:Yg,meshmatcap_vert:$g,meshmatcap_frag:Zg,meshnormal_vert:Jg,meshnormal_frag:Kg,meshphong_vert:jg,meshphong_frag:Qg,meshphysical_vert:tx,meshphysical_frag:ex,meshtoon_vert:nx,meshtoon_frag:ix,points_vert:sx,points_frag:rx,shadow_vert:ox,shadow_frag:ax,sprite_vert:lx,sprite_frag:cx},It={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},xi={basic:{uniforms:bn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:bn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Dt(0)}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:bn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:bn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:bn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new Dt(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:bn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:bn([It.points,It.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:bn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:bn([It.common,It.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:bn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:bn([It.sprite,It.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distanceRGBA:{uniforms:bn([It.common,It.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distanceRGBA_vert,fragmentShader:he.distanceRGBA_frag},shadow:{uniforms:bn([It.lights,It.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};xi.physical={uniforms:bn([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var da={r:0,b:0,g:0},ws=new Mi,hx=new fe;function ux(n,t,e,i,s,r,o){let a=new Dt(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function m(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?e:t).get(y)),y}function v(_){let y=!1,x=m(_);x===null?p(a,l):x&&x.isColor&&(p(x,1),y=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(_,y){let x=m(y);x&&(x.isCubeTexture||x.mapping===il)?(h===void 0&&(h=new ot(new we(1,1,1),new De({name:"BackgroundCubeMaterial",uniforms:Rr(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,b,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ws.copy(y.backgroundRotation),ws.x*=-1,ws.y*=-1,ws.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ws.y*=-1,ws.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(hx.makeRotationFromEuler(ws)),h.material.toneMapped=xe.getTransfer(x.colorSpace)!==Te,(u!==x||d!==x.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,f=n.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new ot(new zn(2,2),new De({name:"BackgroundMaterial",uniforms:Rr(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:rs,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=xe.getTransfer(x.colorSpace)!==Te,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,f=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,y){_.getRGB(da,wf(n)),i.buffers.color.setClear(da.r,da.g,da.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(a,l)},render:v,addToRenderList:g}}function dx(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(S,L,O,T,I){let z=!1,F=u(T,O,L);r!==F&&(r=F,c(r.object)),z=f(S,T,O,I),z&&m(S,T,O,I),I!==null&&t.update(I,n.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,x(S,L,O,T),I!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function u(S,L,O){let T=O.wireframe===!0,I=i[S.id];I===void 0&&(I={},i[S.id]=I);let z=I[L.id];z===void 0&&(z={},I[L.id]=z);let F=z[T];return F===void 0&&(F=d(l()),z[T]=F),F}function d(S){let L=[],O=[],T=[];for(let I=0;I<e;I++)L[I]=0,O[I]=0,T[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:O,attributeDivisors:T,object:S,attributes:{},index:null}}function f(S,L,O,T){let I=r.attributes,z=L.attributes,F=0,H=O.getAttributes();for(let B in H)if(H[B].location>=0){let nt=I[B],pt=z[B];if(pt===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(pt=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(pt=S.instanceColor)),nt===void 0||nt.attribute!==pt||pt&&nt.data!==pt.data)return!0;F++}return r.attributesNum!==F||r.index!==T}function m(S,L,O,T){let I={},z=L.attributes,F=0,H=O.getAttributes();for(let B in H)if(H[B].location>=0){let nt=z[B];nt===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(nt=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(nt=S.instanceColor));let pt={};pt.attribute=nt,nt&&nt.data&&(pt.data=nt.data),I[B]=pt,F++}r.attributes=I,r.attributesNum=F,r.index=T}function v(){let S=r.newAttributes;for(let L=0,O=S.length;L<O;L++)S[L]=0}function g(S){p(S,0)}function p(S,L){let O=r.newAttributes,T=r.enabledAttributes,I=r.attributeDivisors;O[S]=1,T[S]===0&&(n.enableVertexAttribArray(S),T[S]=1),I[S]!==L&&(n.vertexAttribDivisor(S,L),I[S]=L)}function _(){let S=r.newAttributes,L=r.enabledAttributes;for(let O=0,T=L.length;O<T;O++)L[O]!==S[O]&&(n.disableVertexAttribArray(O),L[O]=0)}function y(S,L,O,T,I,z,F){F===!0?n.vertexAttribIPointer(S,L,O,I,z):n.vertexAttribPointer(S,L,O,T,I,z)}function x(S,L,O,T){v();let I=T.attributes,z=O.getAttributes(),F=L.defaultAttributeValues;for(let H in z){let B=z[H];if(B.location>=0){let K=I[H];if(K===void 0&&(H==="instanceMatrix"&&S.instanceMatrix&&(K=S.instanceMatrix),H==="instanceColor"&&S.instanceColor&&(K=S.instanceColor)),K!==void 0){let nt=K.normalized,pt=K.itemSize,bt=t.get(K);if(bt===void 0)continue;let qt=bt.buffer,q=bt.type,at=bt.bytesPerElement,yt=q===n.INT||q===n.UNSIGNED_INT||K.gpuType===Jh;if(K.isInterleavedBufferAttribute){let ut=K.data,St=ut.stride,W=K.offset;if(ut.isInstancedInterleavedBuffer){for(let J=0;J<B.locationSize;J++)p(B.location+J,ut.meshPerAttribute);S.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let J=0;J<B.locationSize;J++)g(B.location+J);n.bindBuffer(n.ARRAY_BUFFER,qt);for(let J=0;J<B.locationSize;J++)y(B.location+J,pt/B.locationSize,q,nt,St*at,(W+pt/B.locationSize*J)*at,yt)}else{if(K.isInstancedBufferAttribute){for(let ut=0;ut<B.locationSize;ut++)p(B.location+ut,K.meshPerAttribute);S.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ut=0;ut<B.locationSize;ut++)g(B.location+ut);n.bindBuffer(n.ARRAY_BUFFER,qt);for(let ut=0;ut<B.locationSize;ut++)y(B.location+ut,pt/B.locationSize,q,nt,pt*at,pt/B.locationSize*ut*at,yt)}}else if(F!==void 0){let nt=F[H];if(nt!==void 0)switch(nt.length){case 2:n.vertexAttrib2fv(B.location,nt);break;case 3:n.vertexAttrib3fv(B.location,nt);break;case 4:n.vertexAttrib4fv(B.location,nt);break;default:n.vertexAttrib1fv(B.location,nt)}}}}_()}function A(){P();for(let S in i){let L=i[S];for(let O in L){let T=L[O];for(let I in T)h(T[I].object),delete T[I];delete L[O]}delete i[S]}}function b(S){if(i[S.id]===void 0)return;let L=i[S.id];for(let O in L){let T=L[O];for(let I in T)h(T[I].object),delete T[I];delete L[O]}delete i[S.id]}function R(S){for(let L in i){let O=i[L];if(O[S.id]===void 0)continue;let T=O[S.id];for(let I in T)h(T[I].object),delete T[I];delete O[S.id]}}function P(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:E,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function fx(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let m=0;for(let v=0;v<u;v++)m+=h[v]*d[v];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function px(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Fn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let P=R===un&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==ai&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==_i&&!P)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=m>0,b=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:A,maxSamples:b}}function mx(n){let t=this,e=null,i=0,s=!1,r=!1,o=new oi,a=new le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let _=r?0:i,y=_*4,x=p.clippingState||null;l.value=x,x=h(m,d,y,f);for(let A=0;A!==y;++A)x[A]=e[A];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,m){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=l.value,m!==!0||g===null){let p=f+v*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,x=f;y!==v;++y,x+=4)o.copy(u[y]).applyMatrix4(_,a),o.normal.toArray(g,x),g[x+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function gx(n){let t=new WeakMap;function e(o,a){return a===Tc?o.mapping=wr:a===wc&&(o.mapping=Ar),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Tc||a===wc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new oh(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Cr=class extends za{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},yr=4,bd=[.125,.215,.35,.446,.526,.582],Cs=20,sc=new Cr,Td=new Dt,rc=null,oc=0,ac=0,lc=!1,Rs=(1+Math.sqrt(5))/2,fr=1/Rs,wd=[new D(-Rs,fr,0),new D(Rs,fr,0),new D(-fr,0,Rs),new D(fr,0,Rs),new D(0,Rs,-fr),new D(0,Rs,fr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Ds=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){rc=this._renderer.getRenderTarget(),oc=this._renderer.getActiveCubeFace(),ac=this._renderer.getActiveMipmapLevel(),lc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(rc,oc,ac),this._renderer.xr.enabled=lc,t.scissorTest=!1,fa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===wr||t.mapping===Ar?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),rc=this._renderer.getRenderTarget(),oc=this._renderer.getActiveCubeFace(),ac=this._renderer.getActiveMipmapLevel(),lc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:yi,minFilter:yi,generateMipmaps:!1,type:un,format:Fn,colorSpace:Br,depthBuffer:!1},s=Ad(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ad(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xx(r)),this._blurMaterial=vx(r,t,e)}return s}_compileMaterial(t){let e=new ot(this._lodPlanes[0],t);this._renderer.compile(e,sc)}_sceneToCubeUV(t,e,i,s){let a=new Ze(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Td),h.toneMapping=is,h.autoClear=!1;let f=new re({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),m=new ot(new we,f),v=!1,g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,v=!0):(f.color.copy(Td),v=!0);for(let p=0;p<6;p++){let _=p%3;_===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):_===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let y=this._cubeSize;fa(s,_*y,p>2?y:0,y,y),h.setRenderTarget(s),v&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===wr||t.mapping===Ar;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ot(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;fa(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,sc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=wd[(s-r-1)%wd.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ot(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Cs-1),v=r/m,g=isFinite(r)?1+Math.floor(h*v):Cs;g>Cs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Cs}`);let p=[],_=0;for(let R=0;R<Cs;++R){let P=R/v,E=Math.exp(-P*P/2);p.push(E),R===0?_+=E:R<g&&(_+=2*E)}for(let R=0;R<p.length;R++)p[R]=p[R]/_;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=m,d.mipInt.value=y-i;let x=this._sizeLods[s],A=3*x*(s>y-yr?s-y+yr:0),b=4*(this._cubeSize-x);fa(e,A,b,3*x,2*x),l.setRenderTarget(e),l.render(u,sc)}};function xx(n){let t=[],e=[],i=[],s=n,r=n-yr+1+bd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-yr?l=bd[o-n+yr-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,v=3,g=2,p=1,_=new Float32Array(v*m*f),y=new Float32Array(g*m*f),x=new Float32Array(p*m*f);for(let b=0;b<f;b++){let R=b%3*2/3-1,P=b>2?0:-1,E=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];_.set(E,v*m*b),y.set(d,g*m*b);let S=[b,b,b,b,b,b];x.set(S,p*m*b)}let A=new Ge;A.setAttribute("position",new Mn(_,v)),A.setAttribute("uv",new Mn(y,g)),A.setAttribute("faceIndex",new Mn(x,p)),t.push(A),s>yr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Ad(n,t,e){let i=new qe(n,t,e);return i.texture.mapping=il,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function fa(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function vx(n,t,e){let i=new Float32Array(Cs),s=new D(0,1,0);return new De({name:"SphericalGaussianBlur",defines:{n:Cs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:sn,depthTest:!1,depthWrite:!1})}function Rd(){return new De({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:sn,depthTest:!1,depthWrite:!1})}function Cd(){return new De({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:sn,depthTest:!1,depthWrite:!1})}function su(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function yx(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Tc||l===wc,h=l===wr||l===Ar;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Ds(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Ds(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function _x(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&fo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Mx(n,t,e,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);for(let m in d.morphAttributes){let v=d.morphAttributes[m];for(let g=0,p=v.length;g<p;g++)t.remove(v[g])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let m in d)t.update(d[m],n.ARRAY_BUFFER);let f=u.morphAttributes;for(let m in f){let v=f[m];for(let g=0,p=v.length;g<p;g++)t.update(v[g],n.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,m=u.attributes.position,v=0;if(f!==null){let _=f.array;v=f.version;for(let y=0,x=_.length;y<x;y+=3){let A=_[y+0],b=_[y+1],R=_[y+2];d.push(A,b,b,R,R,A)}}else if(m!==void 0){let _=m.array;v=m.version;for(let y=0,x=_.length/3-1;y<x;y+=3){let A=y+0,b=y+1,R=y+2;d.push(A,b,b,R,R,A)}}else return;let g=new(bf(d)?Fa:Oa)(d,1);g.version=v;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Sx(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*o),e.update(f,i,1)}function c(d,f,m){m!==0&&(n.drawElementsInstanced(i,f,r,d*o,m),e.update(f,i,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,i,1)}function u(d,f,m,v){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,v,0,m);let p=0;for(let _=0;_<m;_++)p+=f[_]*v[_];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ex(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function bx(n,t,e){let i=new WeakMap,s=new Se;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let E=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;f===!0&&(y=1),m===!0&&(y=2),v===!0&&(y=3);let x=a.attributes.position.count*y,A=1;x>t.maxTextureSize&&(A=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let b=new Float32Array(x*A*4*u),R=new Na(b,x,A,u);R.type=_i,R.needsUpdate=!0;let P=y*4;for(let S=0;S<u;S++){let L=g[S],O=p[S],T=_[S],I=x*A*4*S;for(let z=0;z<L.count;z++){let F=z*P;f===!0&&(s.fromBufferAttribute(L,z),b[I+F+0]=s.x,b[I+F+1]=s.y,b[I+F+2]=s.z,b[I+F+3]=0),m===!0&&(s.fromBufferAttribute(O,z),b[I+F+4]=s.x,b[I+F+5]=s.y,b[I+F+6]=s.z,b[I+F+7]=0),v===!0&&(s.fromBufferAttribute(T,z),b[I+F+8]=s.x,b[I+F+9]=s.y,b[I+F+10]=s.z,b[I+F+11]=T.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new ht(x,A)},i.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Tx(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Pr=class extends In{constructor(t,e,i,s,r,o,a,l,c,h=Sr){if(h!==Sr&&h!==as)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Sr&&(i=Ls),i===void 0&&h===as&&(i=os),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:_n,this.minFilter=l!==void 0?l:_n,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Rf=new In,Pd=new Pr(1,1),Cf=new Na,Pf=new sh,If=new Ba,Id=[],Ld=[],Dd=new Float32Array(16),Ud=new Float32Array(9),Nd=new Float32Array(4);function kr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Id[s];if(r===void 0&&(r=new Float32Array(s),Id[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function rn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function on(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function rl(n,t){let e=Ld[t];e===void 0&&(e=new Int32Array(t),Ld[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function wx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Ax(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;n.uniform2fv(this.addr,t),on(e,t)}}function Rx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(rn(e,t))return;n.uniform3fv(this.addr,t),on(e,t)}}function Cx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;n.uniform4fv(this.addr,t),on(e,t)}}function Px(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(rn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),on(e,t)}else{if(rn(e,i))return;Nd.set(i),n.uniformMatrix2fv(this.addr,!1,Nd),on(e,i)}}function Ix(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(rn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),on(e,t)}else{if(rn(e,i))return;Ud.set(i),n.uniformMatrix3fv(this.addr,!1,Ud),on(e,i)}}function Lx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(rn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),on(e,t)}else{if(rn(e,i))return;Dd.set(i),n.uniformMatrix4fv(this.addr,!1,Dd),on(e,i)}}function Dx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Ux(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;n.uniform2iv(this.addr,t),on(e,t)}}function Nx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;n.uniform3iv(this.addr,t),on(e,t)}}function Ox(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;n.uniform4iv(this.addr,t),on(e,t)}}function Fx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function zx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;n.uniform2uiv(this.addr,t),on(e,t)}}function Bx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;n.uniform3uiv(this.addr,t),on(e,t)}}function kx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;n.uniform4uiv(this.addr,t),on(e,t)}}function Hx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Pd.compareFunction=Ef,r=Pd):r=Rf,e.setTexture2D(t||r,s)}function Vx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Pf,s)}function Gx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||If,s)}function Wx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Cf,s)}function Xx(n){switch(n){case 5126:return wx;case 35664:return Ax;case 35665:return Rx;case 35666:return Cx;case 35674:return Px;case 35675:return Ix;case 35676:return Lx;case 5124:case 35670:return Dx;case 35667:case 35671:return Ux;case 35668:case 35672:return Nx;case 35669:case 35673:return Ox;case 5125:return Fx;case 36294:return zx;case 36295:return Bx;case 36296:return kx;case 35678:case 36198:case 36298:case 36306:case 35682:return Hx;case 35679:case 36299:case 36307:return Vx;case 35680:case 36300:case 36308:case 36293:return Gx;case 36289:case 36303:case 36311:case 36292:return Wx}}function qx(n,t){n.uniform1fv(this.addr,t)}function Yx(n,t){let e=kr(t,this.size,2);n.uniform2fv(this.addr,e)}function $x(n,t){let e=kr(t,this.size,3);n.uniform3fv(this.addr,e)}function Zx(n,t){let e=kr(t,this.size,4);n.uniform4fv(this.addr,e)}function Jx(n,t){let e=kr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Kx(n,t){let e=kr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function jx(n,t){let e=kr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Qx(n,t){n.uniform1iv(this.addr,t)}function t1(n,t){n.uniform2iv(this.addr,t)}function e1(n,t){n.uniform3iv(this.addr,t)}function n1(n,t){n.uniform4iv(this.addr,t)}function i1(n,t){n.uniform1uiv(this.addr,t)}function s1(n,t){n.uniform2uiv(this.addr,t)}function r1(n,t){n.uniform3uiv(this.addr,t)}function o1(n,t){n.uniform4uiv(this.addr,t)}function a1(n,t,e){let i=this.cache,s=t.length,r=rl(e,s);rn(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Rf,r[o])}function l1(n,t,e){let i=this.cache,s=t.length,r=rl(e,s);rn(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Pf,r[o])}function c1(n,t,e){let i=this.cache,s=t.length,r=rl(e,s);rn(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||If,r[o])}function h1(n,t,e){let i=this.cache,s=t.length,r=rl(e,s);rn(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Cf,r[o])}function u1(n){switch(n){case 5126:return qx;case 35664:return Yx;case 35665:return $x;case 35666:return Zx;case 35674:return Jx;case 35675:return Kx;case 35676:return jx;case 5124:case 35670:return Qx;case 35667:case 35671:return t1;case 35668:case 35672:return e1;case 35669:case 35673:return n1;case 5125:return i1;case 36294:return s1;case 36295:return r1;case 36296:return o1;case 35678:case 36198:case 36298:case 36306:case 35682:return a1;case 35679:case 36299:case 36307:return l1;case 35680:case 36300:case 36308:case 36293:return c1;case 36289:case 36303:case 36311:case 36292:return h1}}var ah=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Xx(e.type)}},lh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=u1(e.type)}},ch=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},cc=/(\w+)(\])?(\[|\.)?/g;function Od(n,t){n.seq.push(t),n.map[t.id]=t}function d1(n,t,e){let i=n.name,s=i.length;for(cc.lastIndex=0;;){let r=cc.exec(i),o=cc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Od(e,c===void 0?new ah(a,n,t):new lh(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new ch(a),Od(e,u)),e=u}}}var br=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);d1(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Fd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var f1=37297,p1=0;function m1(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var zd=new le;function g1(n){xe._getMatrix(zd,xe.workingColorSpace,n);let t=`mat3( ${zd.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(n)){case sl:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Bd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+m1(n.getShaderSource(t),o)}else return s}function x1(n,t){let e=g1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function v1(n,t){let e;switch(t){case Xh:e="Linear";break;case qh:e="Reinhard";break;case Yh:e="Cineon";break;case Hs:e="ACESFilmic";break;case $h:e="AgX";break;case Zh:e="Neutral";break;case Jp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var pa=new D;function y1(){xe.getLuminanceCoefficients(pa);let n=pa.x.toFixed(4),t=pa.y.toFixed(4),e=pa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(po).join(`
`)}function M1(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function S1(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function po(n){return n!==""}function kd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Hd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var E1=/^[ \t]*#include +<([\w\d./]+)>/gm;function hh(n){return n.replace(E1,T1)}var b1=new Map;function T1(n,t){let e=he[t];if(e===void 0){let i=b1.get(t);if(i!==void 0)e=he[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return hh(e)}var w1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vd(n){return n.replace(w1,A1)}function A1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gd(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function R1(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===uf?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Gh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Bi&&(t="SHADOWMAP_TYPE_VSM"),t}function C1(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case wr:case Ar:t="ENVMAP_TYPE_CUBE";break;case il:t="ENVMAP_TYPE_CUBE_UV";break}return t}function P1(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ar:t="ENVMAP_MODE_REFRACTION";break}return t}function I1(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case df:t="ENVMAP_BLENDING_MULTIPLY";break;case $p:t="ENVMAP_BLENDING_MIX";break;case Zp:t="ENVMAP_BLENDING_ADD";break}return t}function L1(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function D1(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=R1(e),c=C1(e),h=P1(e),u=I1(e),d=L1(e),f=_1(e),m=M1(r),v=s.createProgram(),g,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(po).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(po).join(`
`),p.length>0&&(p+=`
`)):(g=[Gd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(po).join(`
`),p=[Gd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==is?"#define TONE_MAPPING":"",e.toneMapping!==is?he.tonemapping_pars_fragment:"",e.toneMapping!==is?v1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,x1("linearToOutputTexel",e.outputColorSpace),y1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(po).join(`
`)),o=hh(o),o=kd(o,e),o=Hd(o,e),a=hh(a),a=kd(a,e),a=Hd(a,e),o=Vd(o),a=Vd(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===id?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===id?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=_+g+o,x=_+p+a,A=Fd(s,s.VERTEX_SHADER,y),b=Fd(s,s.FRAGMENT_SHADER,x);s.attachShader(v,A),s.attachShader(v,b),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(L){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(v).trim(),T=s.getShaderInfoLog(A).trim(),I=s.getShaderInfoLog(b).trim(),z=!0,F=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,A,b);else{let H=Bd(s,A,"vertex"),B=Bd(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+O+`
`+H+`
`+B)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(T===""||I==="")&&(F=!1);F&&(L.diagnostics={runnable:z,programLog:O,vertexShader:{log:T,prefix:g},fragmentShader:{log:I,prefix:p}})}s.deleteShader(A),s.deleteShader(b),P=new br(s,v),E=S1(s,v)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let E;this.getAttributes=function(){return E===void 0&&R(this),E};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,f1)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=p1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=b,this}var U1=0,uh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new dh(t),e.set(t,i)),i}},dh=class{constructor(t){this.id=U1++,this.code=t,this.usedTimes=0}};function N1(n,t,e,i,s,r,o){let a=new _o,l=new uh,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(E){return c.add(E),E===0?"uv":`uv${E}`}function g(E,S,L,O,T){let I=O.fog,z=T.geometry,F=E.isMeshStandardMaterial?O.environment:null,H=(E.isMeshStandardMaterial?e:t).get(E.envMap||F),B=H&&H.mapping===il?H.image.height:null,K=m[E.type];E.precision!==null&&(f=s.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));let nt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,pt=nt!==void 0?nt.length:0,bt=0;z.morphAttributes.position!==void 0&&(bt=1),z.morphAttributes.normal!==void 0&&(bt=2),z.morphAttributes.color!==void 0&&(bt=3);let qt,q,at,yt;if(K){let Ce=xi[K];qt=Ce.vertexShader,q=Ce.fragmentShader}else qt=E.vertexShader,q=E.fragmentShader,l.update(E),at=l.getVertexShaderID(E),yt=l.getFragmentShaderID(E);let ut=n.getRenderTarget(),St=n.state.buffers.depth.getReversed(),W=T.isInstancedMesh===!0,J=T.isBatchedMesh===!0,dt=!!E.map,Z=!!E.matcap,k=!!H,N=!!E.aoMap,_t=!!E.lightMap,ct=!!E.bumpMap,Pt=!!E.normalMap,rt=!!E.displacementMap,Et=!!E.emissiveMap,Mt=!!E.metalnessMap,U=!!E.roughnessMap,w=E.anisotropy>0,G=E.clearcoat>0,j=E.dispersion>0,lt=E.iridescence>0,it=E.sheen>0,kt=E.transmission>0,wt=w&&!!E.anisotropyMap,Lt=G&&!!E.clearcoatMap,ne=G&&!!E.clearcoatNormalMap,vt=G&&!!E.clearcoatRoughnessMap,Ut=lt&&!!E.iridescenceMap,Ht=lt&&!!E.iridescenceThicknessMap,Zt=it&&!!E.sheenColorMap,Bt=it&&!!E.sheenRoughnessMap,ce=!!E.specularMap,Yt=!!E.specularColorMap,me=!!E.specularIntensityMap,X=kt&&!!E.transmissionMap,Rt=kt&&!!E.thicknessMap,st=!!E.gradientMap,ft=!!E.alphaMap,zt=E.alphaTest>0,Ot=!!E.alphaHash,oe=!!E.extensions,We=is;E.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(We=n.toneMapping);let xn={shaderID:K,shaderType:E.type,shaderName:E.name,vertexShader:qt,fragmentShader:q,defines:E.defines,customVertexShaderID:at,customFragmentShaderID:yt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:J,batchingColor:J&&T._colorsTexture!==null,instancing:W,instancingColor:W&&T.instanceColor!==null,instancingMorph:W&&T.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ut===null?n.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:Br,alphaToCoverage:!!E.alphaToCoverage,map:dt,matcap:Z,envMap:k,envMapMode:k&&H.mapping,envMapCubeUVHeight:B,aoMap:N,lightMap:_t,bumpMap:ct,normalMap:Pt,displacementMap:d&&rt,emissiveMap:Et,normalMapObjectSpace:Pt&&E.normalMapType===tm,normalMapTangentSpace:Pt&&E.normalMapType===iu,metalnessMap:Mt,roughnessMap:U,anisotropy:w,anisotropyMap:wt,clearcoat:G,clearcoatMap:Lt,clearcoatNormalMap:ne,clearcoatRoughnessMap:vt,dispersion:j,iridescence:lt,iridescenceMap:Ut,iridescenceThicknessMap:Ht,sheen:it,sheenColorMap:Zt,sheenRoughnessMap:Bt,specularMap:ce,specularColorMap:Yt,specularIntensityMap:me,transmission:kt,transmissionMap:X,thicknessMap:Rt,gradientMap:st,opaque:E.transparent===!1&&E.blending===Mr&&E.alphaToCoverage===!1,alphaMap:ft,alphaTest:zt,alphaHash:Ot,combine:E.combine,mapUv:dt&&v(E.map.channel),aoMapUv:N&&v(E.aoMap.channel),lightMapUv:_t&&v(E.lightMap.channel),bumpMapUv:ct&&v(E.bumpMap.channel),normalMapUv:Pt&&v(E.normalMap.channel),displacementMapUv:rt&&v(E.displacementMap.channel),emissiveMapUv:Et&&v(E.emissiveMap.channel),metalnessMapUv:Mt&&v(E.metalnessMap.channel),roughnessMapUv:U&&v(E.roughnessMap.channel),anisotropyMapUv:wt&&v(E.anisotropyMap.channel),clearcoatMapUv:Lt&&v(E.clearcoatMap.channel),clearcoatNormalMapUv:ne&&v(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:vt&&v(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Ut&&v(E.iridescenceMap.channel),iridescenceThicknessMapUv:Ht&&v(E.iridescenceThicknessMap.channel),sheenColorMapUv:Zt&&v(E.sheenColorMap.channel),sheenRoughnessMapUv:Bt&&v(E.sheenRoughnessMap.channel),specularMapUv:ce&&v(E.specularMap.channel),specularColorMapUv:Yt&&v(E.specularColorMap.channel),specularIntensityMapUv:me&&v(E.specularIntensityMap.channel),transmissionMapUv:X&&v(E.transmissionMap.channel),thicknessMapUv:Rt&&v(E.thicknessMap.channel),alphaMapUv:ft&&v(E.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Pt||w),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!z.attributes.uv&&(dt||ft),fog:!!I,useFog:E.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:St,skinning:T.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:bt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:We,decodeVideoTexture:dt&&E.map.isVideoTexture===!0&&xe.getTransfer(E.map.colorSpace)===Te,decodeVideoTextureEmissive:Et&&E.emissiveMap.isVideoTexture===!0&&xe.getTransfer(E.emissiveMap.colorSpace)===Te,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Xe,flipSided:E.side===nn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:oe&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&E.extensions.multiDraw===!0||J)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return xn.vertexUv1s=c.has(1),xn.vertexUv2s=c.has(2),xn.vertexUv3s=c.has(3),c.clear(),xn}function p(E){let S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(let L in E.defines)S.push(L),S.push(E.defines[L]);return E.isRawShaderMaterial===!1&&(_(S,E),y(S,E),S.push(n.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function _(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapCubeUVHeight),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.morphAttributeCount),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function y(E,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),E.push(a.mask)}function x(E){let S=m[E.type],L;if(S){let O=xi[S];L=Sn.clone(O.uniforms)}else L=E.uniforms;return L}function A(E,S){let L;for(let O=0,T=h.length;O<T;O++){let I=h[O];if(I.cacheKey===S){L=I,++L.usedTimes;break}}return L===void 0&&(L=new D1(n,S,E,r),h.push(L)),L}function b(E){if(--E.usedTimes===0){let S=h.indexOf(E);h[S]=h[h.length-1],h.pop(),E.destroy()}}function R(E){l.remove(E)}function P(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:x,acquireProgram:A,releaseProgram:b,releaseShaderCache:R,programs:h,dispose:P}}function O1(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function F1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Wd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Xd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,d,f,m,v,g){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:v,group:g},n[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=v,p.group=g),t++,p}function a(u,d,f,m,v,g){let p=o(u,d,f,m,v,g);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,m,v,g){let p=o(u,d,f,m,v,g);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||F1),i.length>1&&i.sort(d||Wd),s.length>1&&s.sort(d||Wd)}function h(){for(let u=t,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function z1(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Xd,n.set(i,[o])):s>=r.length?(o=new Xd,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function B1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Dt};break;case"SpotLight":e={position:new D,direction:new D,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function k1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var H1=0;function V1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function G1(n){let t=new B1,e=k1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);let s=new D,r=new fe,o=new fe;function a(c){let h=0,u=0,d=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let f=0,m=0,v=0,g=0,p=0,_=0,y=0,x=0,A=0,b=0,R=0;c.sort(V1);for(let E=0,S=c.length;E<S;E++){let L=c[E],O=L.color,T=L.intensity,I=L.distance,z=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=O.r*T,u+=O.g*T,d+=O.b*T;else if(L.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(L.sh.coefficients[F],T);R++}else if(L.isDirectionalLight){let F=t.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let H=L.shadow,B=e.get(L);B.shadowIntensity=H.intensity,B.shadowBias=H.bias,B.shadowNormalBias=H.normalBias,B.shadowRadius=H.radius,B.shadowMapSize=H.mapSize,i.directionalShadow[f]=B,i.directionalShadowMap[f]=z,i.directionalShadowMatrix[f]=L.shadow.matrix,_++}i.directional[f]=F,f++}else if(L.isSpotLight){let F=t.get(L);F.position.setFromMatrixPosition(L.matrixWorld),F.color.copy(O).multiplyScalar(T),F.distance=I,F.coneCos=Math.cos(L.angle),F.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),F.decay=L.decay,i.spot[v]=F;let H=L.shadow;if(L.map&&(i.spotLightMap[A]=L.map,A++,H.updateMatrices(L),L.castShadow&&b++),i.spotLightMatrix[v]=H.matrix,L.castShadow){let B=e.get(L);B.shadowIntensity=H.intensity,B.shadowBias=H.bias,B.shadowNormalBias=H.normalBias,B.shadowRadius=H.radius,B.shadowMapSize=H.mapSize,i.spotShadow[v]=B,i.spotShadowMap[v]=z,x++}v++}else if(L.isRectAreaLight){let F=t.get(L);F.color.copy(O).multiplyScalar(T),F.halfWidth.set(L.width*.5,0,0),F.halfHeight.set(0,L.height*.5,0),i.rectArea[g]=F,g++}else if(L.isPointLight){let F=t.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),F.distance=L.distance,F.decay=L.decay,L.castShadow){let H=L.shadow,B=e.get(L);B.shadowIntensity=H.intensity,B.shadowBias=H.bias,B.shadowNormalBias=H.normalBias,B.shadowRadius=H.radius,B.shadowMapSize=H.mapSize,B.shadowCameraNear=H.camera.near,B.shadowCameraFar=H.camera.far,i.pointShadow[m]=B,i.pointShadowMap[m]=z,i.pointShadowMatrix[m]=L.shadow.matrix,y++}i.point[m]=F,m++}else if(L.isHemisphereLight){let F=t.get(L);F.skyColor.copy(L.color).multiplyScalar(T),F.groundColor.copy(L.groundColor).multiplyScalar(T),i.hemi[p]=F,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=It.LTC_FLOAT_1,i.rectAreaLTC2=It.LTC_FLOAT_2):(i.rectAreaLTC1=It.LTC_HALF_1,i.rectAreaLTC2=It.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let P=i.hash;(P.directionalLength!==f||P.pointLength!==m||P.spotLength!==v||P.rectAreaLength!==g||P.hemiLength!==p||P.numDirectionalShadows!==_||P.numPointShadows!==y||P.numSpotShadows!==x||P.numSpotMaps!==A||P.numLightProbes!==R)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=x+A-b,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=R,P.directionalLength=f,P.pointLength=m,P.spotLength=v,P.rectAreaLength=g,P.hemiLength=p,P.numDirectionalShadows=_,P.numPointShadows=y,P.numSpotShadows=x,P.numSpotMaps=A,P.numLightProbes=R,i.version=H1++)}function l(c,h){let u=0,d=0,f=0,m=0,v=0,g=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let y=c[p];if(y.isDirectionalLight){let x=i.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),u++}else if(y.isSpotLight){let x=i.spot[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),f++}else if(y.isRectAreaLight){let x=i.rectArea[m];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let x=i.point[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let x=i.hemi[v];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:i}}function qd(n){let t=new G1(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function W1(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new qd(n),t.set(s,[a])):r>=o.length?(a=new qd(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var fh=class extends Si{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=jp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ph=class extends Si{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},X1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,q1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Y1(n,t,e){let i=new Mo,s=new ht,r=new ht,o=new Se,a=new fh({depthPacking:Qp}),l=new ph,c={},h=e.maxTextureSize,u={[rs]:nn,[nn]:rs,[Xe]:Xe},d=new De({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:X1,fragmentShader:q1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Ge;m.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ot(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uf;let p=this.type;this.render=function(b,R,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;let E=n.getRenderTarget(),S=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),O=n.state;O.setBlending(sn),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let T=p!==Bi&&this.type===Bi,I=p===Bi&&this.type!==Bi;for(let z=0,F=b.length;z<F;z++){let H=b[z],B=H.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let K=B.getFrameExtents();if(s.multiply(K),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,B.mapSize.y=r.y)),B.map===null||T===!0||I===!0){let pt=this.type!==Bi?{minFilter:_n,magFilter:_n}:{};B.map!==null&&B.map.dispose(),B.map=new qe(s.x,s.y,pt),B.map.texture.name=H.name+".shadowMap",B.camera.updateProjectionMatrix()}n.setRenderTarget(B.map),n.clear();let nt=B.getViewportCount();for(let pt=0;pt<nt;pt++){let bt=B.getViewport(pt);o.set(r.x*bt.x,r.y*bt.y,r.x*bt.z,r.y*bt.w),O.viewport(o),B.updateMatrices(H,pt),i=B.getFrustum(),x(R,P,B.camera,H,this.type)}B.isPointLightShadow!==!0&&this.type===Bi&&_(B,P),B.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(E,S,L)};function _(b,R){let P=t.update(v);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new qe(s.x,s.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(R,null,P,d,v,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(R,null,P,f,v,null)}function y(b,R,P,E){let S=null,L=P.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)S=L;else if(S=P.isPointLight===!0?l:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let O=S.uuid,T=R.uuid,I=c[O];I===void 0&&(I={},c[O]=I);let z=I[T];z===void 0&&(z=S.clone(),I[T]=z,R.addEventListener("dispose",A)),S=z}if(S.visible=R.visible,S.wireframe=R.wireframe,E===Bi?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:u[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let O=n.properties.get(S);O.light=P}return S}function x(b,R,P,E,S){if(b.visible===!1)return;if(b.layers.test(R.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===Bi)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,b.matrixWorld);let T=t.update(b),I=b.material;if(Array.isArray(I)){let z=T.groups;for(let F=0,H=z.length;F<H;F++){let B=z[F],K=I[B.materialIndex];if(K&&K.visible){let nt=y(b,K,E,S);b.onBeforeShadow(n,b,R,P,T,nt,B),n.renderBufferDirect(P,null,T,nt,b,B),b.onAfterShadow(n,b,R,P,T,nt,B)}}}else if(I.visible){let z=y(b,I,E,S);b.onBeforeShadow(n,b,R,P,T,z,null),n.renderBufferDirect(P,null,T,z,b,null),b.onAfterShadow(n,b,R,P,T,z,null)}}let O=b.children;for(let T=0,I=O.length;T<I;T++)x(O[T],R,P,E,S)}function A(b){b.target.removeEventListener("dispose",A);for(let P in c){let E=c[P],S=b.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}var $1={[vc]:yc,[_c]:Ec,[Mc]:bc,[Tr]:Sc,[yc]:vc,[Ec]:_c,[bc]:Mc,[Sc]:Tr};function Z1(n,t){function e(){let X=!1,Rt=new Se,st=null,ft=new Se(0,0,0,0);return{setMask:function(zt){st!==zt&&!X&&(n.colorMask(zt,zt,zt,zt),st=zt)},setLocked:function(zt){X=zt},setClear:function(zt,Ot,oe,We,xn){xn===!0&&(zt*=We,Ot*=We,oe*=We),Rt.set(zt,Ot,oe,We),ft.equals(Rt)===!1&&(n.clearColor(zt,Ot,oe,We),ft.copy(Rt))},reset:function(){X=!1,st=null,ft.set(-1,0,0,0)}}}function i(){let X=!1,Rt=!1,st=null,ft=null,zt=null;return{setReversed:function(Ot){if(Rt!==Ot){let oe=t.get("EXT_clip_control");Rt?oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.ZERO_TO_ONE_EXT):oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.NEGATIVE_ONE_TO_ONE_EXT);let We=zt;zt=null,this.setClear(We)}Rt=Ot},getReversed:function(){return Rt},setTest:function(Ot){Ot?ut(n.DEPTH_TEST):St(n.DEPTH_TEST)},setMask:function(Ot){st!==Ot&&!X&&(n.depthMask(Ot),st=Ot)},setFunc:function(Ot){if(Rt&&(Ot=$1[Ot]),ft!==Ot){switch(Ot){case vc:n.depthFunc(n.NEVER);break;case yc:n.depthFunc(n.ALWAYS);break;case _c:n.depthFunc(n.LESS);break;case Tr:n.depthFunc(n.LEQUAL);break;case Mc:n.depthFunc(n.EQUAL);break;case Sc:n.depthFunc(n.GEQUAL);break;case Ec:n.depthFunc(n.GREATER);break;case bc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ft=Ot}},setLocked:function(Ot){X=Ot},setClear:function(Ot){zt!==Ot&&(Rt&&(Ot=1-Ot),n.clearDepth(Ot),zt=Ot)},reset:function(){X=!1,st=null,ft=null,zt=null,Rt=!1}}}function s(){let X=!1,Rt=null,st=null,ft=null,zt=null,Ot=null,oe=null,We=null,xn=null;return{setTest:function(Ce){X||(Ce?ut(n.STENCIL_TEST):St(n.STENCIL_TEST))},setMask:function(Ce){Rt!==Ce&&!X&&(n.stencilMask(Ce),Rt=Ce)},setFunc:function(Ce,ei,Li){(st!==Ce||ft!==ei||zt!==Li)&&(n.stencilFunc(Ce,ei,Li),st=Ce,ft=ei,zt=Li)},setOp:function(Ce,ei,Li){(Ot!==Ce||oe!==ei||We!==Li)&&(n.stencilOp(Ce,ei,Li),Ot=Ce,oe=ei,We=Li)},setLocked:function(Ce){X=Ce},setClear:function(Ce){xn!==Ce&&(n.clearStencil(Ce),xn=Ce)},reset:function(){X=!1,Rt=null,st=null,ft=null,zt=null,Ot=null,oe=null,We=null,xn=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,v=!1,g=null,p=null,_=null,y=null,x=null,A=null,b=null,R=new Dt(0,0,0),P=0,E=!1,S=null,L=null,O=null,T=null,I=null,z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,H=0,B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(B)[1]),F=H>=1):B.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),F=H>=2);let K=null,nt={},pt=n.getParameter(n.SCISSOR_BOX),bt=n.getParameter(n.VIEWPORT),qt=new Se().fromArray(pt),q=new Se().fromArray(bt);function at(X,Rt,st,ft){let zt=new Uint8Array(4),Ot=n.createTexture();n.bindTexture(X,Ot),n.texParameteri(X,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(X,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let oe=0;oe<st;oe++)X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY?n.texImage3D(Rt,0,n.RGBA,1,1,ft,0,n.RGBA,n.UNSIGNED_BYTE,zt):n.texImage2D(Rt+oe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,zt);return Ot}let yt={};yt[n.TEXTURE_2D]=at(n.TEXTURE_2D,n.TEXTURE_2D,1),yt[n.TEXTURE_CUBE_MAP]=at(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[n.TEXTURE_2D_ARRAY]=at(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),yt[n.TEXTURE_3D]=at(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ut(n.DEPTH_TEST),o.setFunc(Tr),ct(!1),Pt(Ju),ut(n.CULL_FACE),N(sn);function ut(X){h[X]!==!0&&(n.enable(X),h[X]=!0)}function St(X){h[X]!==!1&&(n.disable(X),h[X]=!1)}function W(X,Rt){return u[X]!==Rt?(n.bindFramebuffer(X,Rt),u[X]=Rt,X===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Rt),X===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Rt),!0):!1}function J(X,Rt){let st=f,ft=!1;if(X){st=d.get(Rt),st===void 0&&(st=[],d.set(Rt,st));let zt=X.textures;if(st.length!==zt.length||st[0]!==n.COLOR_ATTACHMENT0){for(let Ot=0,oe=zt.length;Ot<oe;Ot++)st[Ot]=n.COLOR_ATTACHMENT0+Ot;st.length=zt.length,ft=!0}}else st[0]!==n.BACK&&(st[0]=n.BACK,ft=!0);ft&&n.drawBuffers(st)}function dt(X){return m!==X?(n.useProgram(X),m=X,!0):!1}let Z={[Gn]:n.FUNC_ADD,[Up]:n.FUNC_SUBTRACT,[Np]:n.FUNC_REVERSE_SUBTRACT};Z[Op]=n.MIN,Z[Fp]=n.MAX;let k={[zr]:n.ZERO,[zp]:n.ONE,[Bp]:n.SRC_COLOR,[gc]:n.SRC_ALPHA,[Gp]:n.SRC_ALPHA_SATURATE,[nl]:n.DST_COLOR,[el]:n.DST_ALPHA,[kp]:n.ONE_MINUS_SRC_COLOR,[xc]:n.ONE_MINUS_SRC_ALPHA,[Vp]:n.ONE_MINUS_DST_COLOR,[Hp]:n.ONE_MINUS_DST_ALPHA,[Wp]:n.CONSTANT_COLOR,[Xp]:n.ONE_MINUS_CONSTANT_COLOR,[qp]:n.CONSTANT_ALPHA,[Yp]:n.ONE_MINUS_CONSTANT_ALPHA};function N(X,Rt,st,ft,zt,Ot,oe,We,xn,Ce){if(X===sn){v===!0&&(St(n.BLEND),v=!1);return}if(v===!1&&(ut(n.BLEND),v=!0),X!==Wh){if(X!==g||Ce!==E){if((p!==Gn||x!==Gn)&&(n.blendEquation(n.FUNC_ADD),p=Gn,x=Gn),Ce)switch(X){case Mr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Tn:n.blendFunc(n.ONE,n.ONE);break;case Ku:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ju:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Mr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Tn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Ku:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ju:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}_=null,y=null,A=null,b=null,R.set(0,0,0),P=0,g=X,E=Ce}return}zt=zt||Rt,Ot=Ot||st,oe=oe||ft,(Rt!==p||zt!==x)&&(n.blendEquationSeparate(Z[Rt],Z[zt]),p=Rt,x=zt),(st!==_||ft!==y||Ot!==A||oe!==b)&&(n.blendFuncSeparate(k[st],k[ft],k[Ot],k[oe]),_=st,y=ft,A=Ot,b=oe),(We.equals(R)===!1||xn!==P)&&(n.blendColor(We.r,We.g,We.b,xn),R.copy(We),P=xn),g=X,E=!1}function _t(X,Rt){X.side===Xe?St(n.CULL_FACE):ut(n.CULL_FACE);let st=X.side===nn;Rt&&(st=!st),ct(st),X.blending===Mr&&X.transparent===!1?N(sn):N(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let ft=X.stencilWrite;a.setTest(ft),ft&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Et(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?ut(n.SAMPLE_ALPHA_TO_COVERAGE):St(n.SAMPLE_ALPHA_TO_COVERAGE)}function ct(X){S!==X&&(X?n.frontFace(n.CW):n.frontFace(n.CCW),S=X)}function Pt(X){X!==Lp?(ut(n.CULL_FACE),X!==L&&(X===Ju?n.cullFace(n.BACK):X===Dp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):St(n.CULL_FACE),L=X}function rt(X){X!==O&&(F&&n.lineWidth(X),O=X)}function Et(X,Rt,st){X?(ut(n.POLYGON_OFFSET_FILL),(T!==Rt||I!==st)&&(n.polygonOffset(Rt,st),T=Rt,I=st)):St(n.POLYGON_OFFSET_FILL)}function Mt(X){X?ut(n.SCISSOR_TEST):St(n.SCISSOR_TEST)}function U(X){X===void 0&&(X=n.TEXTURE0+z-1),K!==X&&(n.activeTexture(X),K=X)}function w(X,Rt,st){st===void 0&&(K===null?st=n.TEXTURE0+z-1:st=K);let ft=nt[st];ft===void 0&&(ft={type:void 0,texture:void 0},nt[st]=ft),(ft.type!==X||ft.texture!==Rt)&&(K!==st&&(n.activeTexture(st),K=st),n.bindTexture(X,Rt||yt[X]),ft.type=X,ft.texture=Rt)}function G(){let X=nt[K];X!==void 0&&X.type!==void 0&&(n.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function j(){try{n.compressedTexImage2D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function lt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function it(){try{n.texSubImage2D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function kt(){try{n.texSubImage3D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function wt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Lt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ne(){try{n.texStorage2D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function vt(){try{n.texStorage3D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ut(){try{n.texImage2D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ht(){try{n.texImage3D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Zt(X){qt.equals(X)===!1&&(n.scissor(X.x,X.y,X.z,X.w),qt.copy(X))}function Bt(X){q.equals(X)===!1&&(n.viewport(X.x,X.y,X.z,X.w),q.copy(X))}function ce(X,Rt){let st=c.get(Rt);st===void 0&&(st=new WeakMap,c.set(Rt,st));let ft=st.get(X);ft===void 0&&(ft=n.getUniformBlockIndex(Rt,X.name),st.set(X,ft))}function Yt(X,Rt){let ft=c.get(Rt).get(X);l.get(Rt)!==ft&&(n.uniformBlockBinding(Rt,ft,X.__bindingPointIndex),l.set(Rt,ft))}function me(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},K=null,nt={},u={},d=new WeakMap,f=[],m=null,v=!1,g=null,p=null,_=null,y=null,x=null,A=null,b=null,R=new Dt(0,0,0),P=0,E=!1,S=null,L=null,O=null,T=null,I=null,qt.set(0,0,n.canvas.width,n.canvas.height),q.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ut,disable:St,bindFramebuffer:W,drawBuffers:J,useProgram:dt,setBlending:N,setMaterial:_t,setFlipSided:ct,setCullFace:Pt,setLineWidth:rt,setPolygonOffset:Et,setScissorTest:Mt,activeTexture:U,bindTexture:w,unbindTexture:G,compressedTexImage2D:j,compressedTexImage3D:lt,texImage2D:Ut,texImage3D:Ht,updateUBOMapping:ce,uniformBlockBinding:Yt,texStorage2D:ne,texStorage3D:vt,texSubImage2D:it,texSubImage3D:kt,compressedTexSubImage2D:wt,compressedTexSubImage3D:Lt,scissor:Zt,viewport:Bt,reset:me}}function Yd(n,t,e,i){let s=J1(i);switch(e){case xf:return n*t;case yf:return n*t;case _f:return n*t*2;case Qh:return n*t/s.components*s.byteLength;case tu:return n*t/s.components*s.byteLength;case Mf:return n*t*2/s.components*s.byteLength;case eu:return n*t*2/s.components*s.byteLength;case vf:return n*t*3/s.components*s.byteLength;case Fn:return n*t*4/s.components*s.byteLength;case nu:return n*t*4/s.components*s.byteLength;case Ta:case wa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Aa:case Ra:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Cc:case Ic:return Math.max(n,16)*Math.max(t,8)/4;case Rc:case Pc:return Math.max(n,8)*Math.max(t,8)/2;case Lc:case Dc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Uc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Nc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Oc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Fc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case zc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case kc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Hc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Vc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Gc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Wc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Xc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case qc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Yc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case $c:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ca:case Zc:case Jc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Sf:case Kc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case jc:case Qc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function J1(n){switch(n){case ai:case pf:return{byteLength:1,components:1};case vo:case mf:case un:return{byteLength:2,components:1};case Kh:case jh:return{byteLength:2,components:4};case Ls:case Jh:case _i:return{byteLength:4,components:1};case gf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function K1(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ht,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(U,w){return f?new OffscreenCanvas(U,w):Da("canvas")}function v(U,w,G){let j=1,lt=Mt(U);if((lt.width>G||lt.height>G)&&(j=G/Math.max(lt.width,lt.height)),j<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let it=Math.floor(j*lt.width),kt=Math.floor(j*lt.height);u===void 0&&(u=m(it,kt));let wt=w?m(it,kt):u;return wt.width=it,wt.height=kt,wt.getContext("2d").drawImage(U,0,0,it,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+it+"x"+kt+")."),wt}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),U;return U}function g(U){return U.generateMipmaps}function p(U){n.generateMipmap(U)}function _(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(U,w,G,j,lt=!1){if(U!==null){if(n[U]!==void 0)return n[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let it=w;if(w===n.RED&&(G===n.FLOAT&&(it=n.R32F),G===n.HALF_FLOAT&&(it=n.R16F),G===n.UNSIGNED_BYTE&&(it=n.R8)),w===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(it=n.R8UI),G===n.UNSIGNED_SHORT&&(it=n.R16UI),G===n.UNSIGNED_INT&&(it=n.R32UI),G===n.BYTE&&(it=n.R8I),G===n.SHORT&&(it=n.R16I),G===n.INT&&(it=n.R32I)),w===n.RG&&(G===n.FLOAT&&(it=n.RG32F),G===n.HALF_FLOAT&&(it=n.RG16F),G===n.UNSIGNED_BYTE&&(it=n.RG8)),w===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(it=n.RG8UI),G===n.UNSIGNED_SHORT&&(it=n.RG16UI),G===n.UNSIGNED_INT&&(it=n.RG32UI),G===n.BYTE&&(it=n.RG8I),G===n.SHORT&&(it=n.RG16I),G===n.INT&&(it=n.RG32I)),w===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(it=n.RGB8UI),G===n.UNSIGNED_SHORT&&(it=n.RGB16UI),G===n.UNSIGNED_INT&&(it=n.RGB32UI),G===n.BYTE&&(it=n.RGB8I),G===n.SHORT&&(it=n.RGB16I),G===n.INT&&(it=n.RGB32I)),w===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(it=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(it=n.RGBA16UI),G===n.UNSIGNED_INT&&(it=n.RGBA32UI),G===n.BYTE&&(it=n.RGBA8I),G===n.SHORT&&(it=n.RGBA16I),G===n.INT&&(it=n.RGBA32I)),w===n.RGB&&G===n.UNSIGNED_INT_5_9_9_9_REV&&(it=n.RGB9_E5),w===n.RGBA){let kt=lt?sl:xe.getTransfer(j);G===n.FLOAT&&(it=n.RGBA32F),G===n.HALF_FLOAT&&(it=n.RGBA16F),G===n.UNSIGNED_BYTE&&(it=kt===Te?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(it=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(it=n.RGB5_A1)}return(it===n.R16F||it===n.R32F||it===n.RG16F||it===n.RG32F||it===n.RGBA16F||it===n.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function x(U,w){let G;return U?w===null||w===Ls||w===os?G=n.DEPTH24_STENCIL8:w===_i?G=n.DEPTH32F_STENCIL8:w===vo&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ls||w===os?G=n.DEPTH_COMPONENT24:w===_i?G=n.DEPTH_COMPONENT32F:w===vo&&(G=n.DEPTH_COMPONENT16),G}function A(U,w){return g(U)===!0||U.isFramebufferTexture&&U.minFilter!==_n&&U.minFilter!==yi?Math.log2(Math.max(w.width,w.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?w.mipmaps.length:1}function b(U){let w=U.target;w.removeEventListener("dispose",b),P(w),w.isVideoTexture&&h.delete(w)}function R(U){let w=U.target;w.removeEventListener("dispose",R),S(w)}function P(U){let w=i.get(U);if(w.__webglInit===void 0)return;let G=U.source,j=d.get(G);if(j){let lt=j[w.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&E(U),Object.keys(j).length===0&&d.delete(G)}i.remove(U)}function E(U){let w=i.get(U);n.deleteTexture(w.__webglTexture);let G=U.source,j=d.get(G);delete j[w.__cacheKey],o.memory.textures--}function S(U){let w=i.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),i.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(w.__webglFramebuffer[j]))for(let lt=0;lt<w.__webglFramebuffer[j].length;lt++)n.deleteFramebuffer(w.__webglFramebuffer[j][lt]);else n.deleteFramebuffer(w.__webglFramebuffer[j]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[j])}else{if(Array.isArray(w.__webglFramebuffer))for(let j=0;j<w.__webglFramebuffer.length;j++)n.deleteFramebuffer(w.__webglFramebuffer[j]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let j=0;j<w.__webglColorRenderbuffer.length;j++)w.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[j]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let G=U.textures;for(let j=0,lt=G.length;j<lt;j++){let it=i.get(G[j]);it.__webglTexture&&(n.deleteTexture(it.__webglTexture),o.memory.textures--),i.remove(G[j])}i.remove(U)}let L=0;function O(){L=0}function T(){let U=L;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),L+=1,U}function I(U){let w=[];return w.push(U.wrapS),w.push(U.wrapT),w.push(U.wrapR||0),w.push(U.magFilter),w.push(U.minFilter),w.push(U.anisotropy),w.push(U.internalFormat),w.push(U.format),w.push(U.type),w.push(U.generateMipmaps),w.push(U.premultiplyAlpha),w.push(U.flipY),w.push(U.unpackAlignment),w.push(U.colorSpace),w.join()}function z(U,w){let G=i.get(U);if(U.isVideoTexture&&rt(U),U.isRenderTargetTexture===!1&&U.version>0&&G.__version!==U.version){let j=U.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(G,U,w);return}}e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+w)}function F(U,w){let G=i.get(U);if(U.version>0&&G.__version!==U.version){q(G,U,w);return}e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+w)}function H(U,w){let G=i.get(U);if(U.version>0&&G.__version!==U.version){q(G,U,w);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+w)}function B(U,w){let G=i.get(U);if(U.version>0&&G.__version!==U.version){at(G,U,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+w)}let K={[Pn]:n.REPEAT,[Ps]:n.CLAMP_TO_EDGE,[Ac]:n.MIRRORED_REPEAT},nt={[_n]:n.NEAREST,[Kp]:n.NEAREST_MIPMAP_NEAREST,[$o]:n.NEAREST_MIPMAP_LINEAR,[yi]:n.LINEAR,[Ul]:n.LINEAR_MIPMAP_NEAREST,[Is]:n.LINEAR_MIPMAP_LINEAR},pt={[em]:n.NEVER,[am]:n.ALWAYS,[nm]:n.LESS,[Ef]:n.LEQUAL,[im]:n.EQUAL,[om]:n.GEQUAL,[sm]:n.GREATER,[rm]:n.NOTEQUAL};function bt(U,w){if(w.type===_i&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===yi||w.magFilter===Ul||w.magFilter===$o||w.magFilter===Is||w.minFilter===yi||w.minFilter===Ul||w.minFilter===$o||w.minFilter===Is)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(U,n.TEXTURE_WRAP_S,K[w.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,K[w.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,K[w.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,nt[w.magFilter]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,nt[w.minFilter]),w.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,pt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===_n||w.minFilter!==$o&&w.minFilter!==Is||w.type===_i&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");n.texParameterf(U,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function qt(U,w){let G=!1;U.__webglInit===void 0&&(U.__webglInit=!0,w.addEventListener("dispose",b));let j=w.source,lt=d.get(j);lt===void 0&&(lt={},d.set(j,lt));let it=I(w);if(it!==U.__cacheKey){lt[it]===void 0&&(lt[it]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),lt[it].usedTimes++;let kt=lt[U.__cacheKey];kt!==void 0&&(lt[U.__cacheKey].usedTimes--,kt.usedTimes===0&&E(w)),U.__cacheKey=it,U.__webglTexture=lt[it].texture}return G}function q(U,w,G){let j=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(j=n.TEXTURE_3D);let lt=qt(U,w),it=w.source;e.bindTexture(j,U.__webglTexture,n.TEXTURE0+G);let kt=i.get(it);if(it.version!==kt.__version||lt===!0){e.activeTexture(n.TEXTURE0+G);let wt=xe.getPrimaries(xe.workingColorSpace),Lt=w.colorSpace===es?null:xe.getPrimaries(w.colorSpace),ne=w.colorSpace===es||wt===Lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let vt=v(w.image,!1,s.maxTextureSize);vt=Et(w,vt);let Ut=r.convert(w.format,w.colorSpace),Ht=r.convert(w.type),Zt=y(w.internalFormat,Ut,Ht,w.colorSpace,w.isVideoTexture);bt(j,w);let Bt,ce=w.mipmaps,Yt=w.isVideoTexture!==!0,me=kt.__version===void 0||lt===!0,X=it.dataReady,Rt=A(w,vt);if(w.isDepthTexture)Zt=x(w.format===as,w.type),me&&(Yt?e.texStorage2D(n.TEXTURE_2D,1,Zt,vt.width,vt.height):e.texImage2D(n.TEXTURE_2D,0,Zt,vt.width,vt.height,0,Ut,Ht,null));else if(w.isDataTexture)if(ce.length>0){Yt&&me&&e.texStorage2D(n.TEXTURE_2D,Rt,Zt,ce[0].width,ce[0].height);for(let st=0,ft=ce.length;st<ft;st++)Bt=ce[st],Yt?X&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,Bt.width,Bt.height,Ut,Ht,Bt.data):e.texImage2D(n.TEXTURE_2D,st,Zt,Bt.width,Bt.height,0,Ut,Ht,Bt.data);w.generateMipmaps=!1}else Yt?(me&&e.texStorage2D(n.TEXTURE_2D,Rt,Zt,vt.width,vt.height),X&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,vt.width,vt.height,Ut,Ht,vt.data)):e.texImage2D(n.TEXTURE_2D,0,Zt,vt.width,vt.height,0,Ut,Ht,vt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Yt&&me&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Rt,Zt,ce[0].width,ce[0].height,vt.depth);for(let st=0,ft=ce.length;st<ft;st++)if(Bt=ce[st],w.format!==Fn)if(Ut!==null)if(Yt){if(X)if(w.layerUpdates.size>0){let zt=Yd(Bt.width,Bt.height,w.format,w.type);for(let Ot of w.layerUpdates){let oe=Bt.data.subarray(Ot*zt/Bt.data.BYTES_PER_ELEMENT,(Ot+1)*zt/Bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,Ot,Bt.width,Bt.height,1,Ut,oe)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,Bt.width,Bt.height,vt.depth,Ut,Bt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,st,Zt,Bt.width,Bt.height,vt.depth,0,Bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Yt?X&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,Bt.width,Bt.height,vt.depth,Ut,Ht,Bt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,st,Zt,Bt.width,Bt.height,vt.depth,0,Ut,Ht,Bt.data)}else{Yt&&me&&e.texStorage2D(n.TEXTURE_2D,Rt,Zt,ce[0].width,ce[0].height);for(let st=0,ft=ce.length;st<ft;st++)Bt=ce[st],w.format!==Fn?Ut!==null?Yt?X&&e.compressedTexSubImage2D(n.TEXTURE_2D,st,0,0,Bt.width,Bt.height,Ut,Bt.data):e.compressedTexImage2D(n.TEXTURE_2D,st,Zt,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?X&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,Bt.width,Bt.height,Ut,Ht,Bt.data):e.texImage2D(n.TEXTURE_2D,st,Zt,Bt.width,Bt.height,0,Ut,Ht,Bt.data)}else if(w.isDataArrayTexture)if(Yt){if(me&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Rt,Zt,vt.width,vt.height,vt.depth),X)if(w.layerUpdates.size>0){let st=Yd(vt.width,vt.height,w.format,w.type);for(let ft of w.layerUpdates){let zt=vt.data.subarray(ft*st/vt.data.BYTES_PER_ELEMENT,(ft+1)*st/vt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ft,vt.width,vt.height,1,Ut,Ht,zt)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,vt.width,vt.height,vt.depth,Ut,Ht,vt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Zt,vt.width,vt.height,vt.depth,0,Ut,Ht,vt.data);else if(w.isData3DTexture)Yt?(me&&e.texStorage3D(n.TEXTURE_3D,Rt,Zt,vt.width,vt.height,vt.depth),X&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,vt.width,vt.height,vt.depth,Ut,Ht,vt.data)):e.texImage3D(n.TEXTURE_3D,0,Zt,vt.width,vt.height,vt.depth,0,Ut,Ht,vt.data);else if(w.isFramebufferTexture){if(me)if(Yt)e.texStorage2D(n.TEXTURE_2D,Rt,Zt,vt.width,vt.height);else{let st=vt.width,ft=vt.height;for(let zt=0;zt<Rt;zt++)e.texImage2D(n.TEXTURE_2D,zt,Zt,st,ft,0,Ut,Ht,null),st>>=1,ft>>=1}}else if(ce.length>0){if(Yt&&me){let st=Mt(ce[0]);e.texStorage2D(n.TEXTURE_2D,Rt,Zt,st.width,st.height)}for(let st=0,ft=ce.length;st<ft;st++)Bt=ce[st],Yt?X&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,Ut,Ht,Bt):e.texImage2D(n.TEXTURE_2D,st,Zt,Ut,Ht,Bt);w.generateMipmaps=!1}else if(Yt){if(me){let st=Mt(vt);e.texStorage2D(n.TEXTURE_2D,Rt,Zt,st.width,st.height)}X&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ut,Ht,vt)}else e.texImage2D(n.TEXTURE_2D,0,Zt,Ut,Ht,vt);g(w)&&p(j),kt.__version=it.version,w.onUpdate&&w.onUpdate(w)}U.__version=w.version}function at(U,w,G){if(w.image.length!==6)return;let j=qt(U,w),lt=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+G);let it=i.get(lt);if(lt.version!==it.__version||j===!0){e.activeTexture(n.TEXTURE0+G);let kt=xe.getPrimaries(xe.workingColorSpace),wt=w.colorSpace===es?null:xe.getPrimaries(w.colorSpace),Lt=w.colorSpace===es||kt===wt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let ne=w.isCompressedTexture||w.image[0].isCompressedTexture,vt=w.image[0]&&w.image[0].isDataTexture,Ut=[];for(let ft=0;ft<6;ft++)!ne&&!vt?Ut[ft]=v(w.image[ft],!0,s.maxCubemapSize):Ut[ft]=vt?w.image[ft].image:w.image[ft],Ut[ft]=Et(w,Ut[ft]);let Ht=Ut[0],Zt=r.convert(w.format,w.colorSpace),Bt=r.convert(w.type),ce=y(w.internalFormat,Zt,Bt,w.colorSpace),Yt=w.isVideoTexture!==!0,me=it.__version===void 0||j===!0,X=lt.dataReady,Rt=A(w,Ht);bt(n.TEXTURE_CUBE_MAP,w);let st;if(ne){Yt&&me&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Rt,ce,Ht.width,Ht.height);for(let ft=0;ft<6;ft++){st=Ut[ft].mipmaps;for(let zt=0;zt<st.length;zt++){let Ot=st[zt];w.format!==Fn?Zt!==null?Yt?X&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,zt,0,0,Ot.width,Ot.height,Zt,Ot.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,zt,ce,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?X&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,zt,0,0,Ot.width,Ot.height,Zt,Bt,Ot.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,zt,ce,Ot.width,Ot.height,0,Zt,Bt,Ot.data)}}}else{if(st=w.mipmaps,Yt&&me){st.length>0&&Rt++;let ft=Mt(Ut[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Rt,ce,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(vt){Yt?X&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Ut[ft].width,Ut[ft].height,Zt,Bt,Ut[ft].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,ce,Ut[ft].width,Ut[ft].height,0,Zt,Bt,Ut[ft].data);for(let zt=0;zt<st.length;zt++){let oe=st[zt].image[ft].image;Yt?X&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,zt+1,0,0,oe.width,oe.height,Zt,Bt,oe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,zt+1,ce,oe.width,oe.height,0,Zt,Bt,oe.data)}}else{Yt?X&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Zt,Bt,Ut[ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,ce,Zt,Bt,Ut[ft]);for(let zt=0;zt<st.length;zt++){let Ot=st[zt];Yt?X&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,zt+1,0,0,Zt,Bt,Ot.image[ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,zt+1,ce,Zt,Bt,Ot.image[ft])}}}g(w)&&p(n.TEXTURE_CUBE_MAP),it.__version=lt.version,w.onUpdate&&w.onUpdate(w)}U.__version=w.version}function yt(U,w,G,j,lt,it){let kt=r.convert(G.format,G.colorSpace),wt=r.convert(G.type),Lt=y(G.internalFormat,kt,wt,G.colorSpace),ne=i.get(w),vt=i.get(G);if(vt.__renderTarget=w,!ne.__hasExternalTextures){let Ut=Math.max(1,w.width>>it),Ht=Math.max(1,w.height>>it);lt===n.TEXTURE_3D||lt===n.TEXTURE_2D_ARRAY?e.texImage3D(lt,it,Lt,Ut,Ht,w.depth,0,kt,wt,null):e.texImage2D(lt,it,Lt,Ut,Ht,0,kt,wt,null)}e.bindFramebuffer(n.FRAMEBUFFER,U),Pt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,lt,vt.__webglTexture,0,ct(w)):(lt===n.TEXTURE_2D||lt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,lt,vt.__webglTexture,it),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ut(U,w,G){if(n.bindRenderbuffer(n.RENDERBUFFER,U),w.depthBuffer){let j=w.depthTexture,lt=j&&j.isDepthTexture?j.type:null,it=x(w.stencilBuffer,lt),kt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=ct(w);Pt(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,wt,it,w.width,w.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,wt,it,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,it,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,kt,n.RENDERBUFFER,U)}else{let j=w.textures;for(let lt=0;lt<j.length;lt++){let it=j[lt],kt=r.convert(it.format,it.colorSpace),wt=r.convert(it.type),Lt=y(it.internalFormat,kt,wt,it.colorSpace),ne=ct(w);G&&Pt(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,Lt,w.width,w.height):Pt(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ne,Lt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Lt,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function St(U,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,U),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=i.get(w.depthTexture);j.__renderTarget=w,(!j.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),z(w.depthTexture,0);let lt=j.__webglTexture,it=ct(w);if(w.depthTexture.format===Sr)Pt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,lt,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,lt,0);else if(w.depthTexture.format===as)Pt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,lt,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function W(U){let w=i.get(U),G=U.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==U.depthTexture){let j=U.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),j){let lt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,j.removeEventListener("dispose",lt)};j.addEventListener("dispose",lt),w.__depthDisposeCallback=lt}w.__boundDepthTexture=j}if(U.depthTexture&&!w.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");St(w.__webglFramebuffer,U)}else if(G){w.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[j]),w.__webglDepthbuffer[j]===void 0)w.__webglDepthbuffer[j]=n.createRenderbuffer(),ut(w.__webglDepthbuffer[j],U,!1);else{let lt=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,it=w.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,it),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,it)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),ut(w.__webglDepthbuffer,U,!1);else{let j=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,lt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function J(U,w,G){let j=i.get(U);w!==void 0&&yt(j.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&W(U)}function dt(U){let w=U.texture,G=i.get(U),j=i.get(w);U.addEventListener("dispose",R);let lt=U.textures,it=U.isWebGLCubeRenderTarget===!0,kt=lt.length>1;if(kt||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=w.version,o.memory.textures++),it){G.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer[wt]=[];for(let Lt=0;Lt<w.mipmaps.length;Lt++)G.__webglFramebuffer[wt][Lt]=n.createFramebuffer()}else G.__webglFramebuffer[wt]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer=[];for(let wt=0;wt<w.mipmaps.length;wt++)G.__webglFramebuffer[wt]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(kt)for(let wt=0,Lt=lt.length;wt<Lt;wt++){let ne=i.get(lt[wt]);ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture(),o.memory.textures++)}if(U.samples>0&&Pt(U)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let wt=0;wt<lt.length;wt++){let Lt=lt[wt];G.__webglColorRenderbuffer[wt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[wt]);let ne=r.convert(Lt.format,Lt.colorSpace),vt=r.convert(Lt.type),Ut=y(Lt.internalFormat,ne,vt,Lt.colorSpace,U.isXRRenderTarget===!0),Ht=ct(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ht,Ut,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.RENDERBUFFER,G.__webglColorRenderbuffer[wt])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),ut(G.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(it){e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),bt(n.TEXTURE_CUBE_MAP,w);for(let wt=0;wt<6;wt++)if(w.mipmaps&&w.mipmaps.length>0)for(let Lt=0;Lt<w.mipmaps.length;Lt++)yt(G.__webglFramebuffer[wt][Lt],U,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Lt);else yt(G.__webglFramebuffer[wt],U,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);g(w)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(kt){for(let wt=0,Lt=lt.length;wt<Lt;wt++){let ne=lt[wt],vt=i.get(ne);e.bindTexture(n.TEXTURE_2D,vt.__webglTexture),bt(n.TEXTURE_2D,ne),yt(G.__webglFramebuffer,U,ne,n.COLOR_ATTACHMENT0+wt,n.TEXTURE_2D,0),g(ne)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let wt=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(wt=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(wt,j.__webglTexture),bt(wt,w),w.mipmaps&&w.mipmaps.length>0)for(let Lt=0;Lt<w.mipmaps.length;Lt++)yt(G.__webglFramebuffer[Lt],U,w,n.COLOR_ATTACHMENT0,wt,Lt);else yt(G.__webglFramebuffer,U,w,n.COLOR_ATTACHMENT0,wt,0);g(w)&&p(wt),e.unbindTexture()}U.depthBuffer&&W(U)}function Z(U){let w=U.textures;for(let G=0,j=w.length;G<j;G++){let lt=w[G];if(g(lt)){let it=_(U),kt=i.get(lt).__webglTexture;e.bindTexture(it,kt),p(it),e.unbindTexture()}}}let k=[],N=[];function _t(U){if(U.samples>0){if(Pt(U)===!1){let w=U.textures,G=U.width,j=U.height,lt=n.COLOR_BUFFER_BIT,it=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,kt=i.get(U),wt=w.length>1;if(wt)for(let Lt=0;Lt<w.length;Lt++)e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Lt=0;Lt<w.length;Lt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(lt|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(lt|=n.STENCIL_BUFFER_BIT)),wt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,kt.__webglColorRenderbuffer[Lt]);let ne=i.get(w[Lt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ne,0)}n.blitFramebuffer(0,0,G,j,0,0,G,j,lt,n.NEAREST),l===!0&&(k.length=0,N.length=0,k.push(n.COLOR_ATTACHMENT0+Lt),U.depthBuffer&&U.resolveDepthBuffer===!1&&(k.push(it),N.push(it),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,N)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,k))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),wt)for(let Lt=0;Lt<w.length;Lt++){e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,kt.__webglColorRenderbuffer[Lt]);let ne=i.get(w[Lt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,ne,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&l){let w=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function ct(U){return Math.min(s.maxSamples,U.samples)}function Pt(U){let w=i.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function rt(U){let w=o.render.frame;h.get(U)!==w&&(h.set(U,w),U.update())}function Et(U,w){let G=U.colorSpace,j=U.format,lt=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||G!==Br&&G!==es&&(xe.getTransfer(G)===Te?(j!==Fn||lt!==ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),w}function Mt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=T,this.resetTextureUnits=O,this.setTexture2D=z,this.setTexture2DArray=F,this.setTexture3D=H,this.setTextureCube=B,this.rebindTextures=J,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=W,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=Pt}function j1(n,t){function e(i,s=es){let r,o=xe.getTransfer(s);if(i===ai)return n.UNSIGNED_BYTE;if(i===Kh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===jh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===gf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===pf)return n.BYTE;if(i===mf)return n.SHORT;if(i===vo)return n.UNSIGNED_SHORT;if(i===Jh)return n.INT;if(i===Ls)return n.UNSIGNED_INT;if(i===_i)return n.FLOAT;if(i===un)return n.HALF_FLOAT;if(i===xf)return n.ALPHA;if(i===vf)return n.RGB;if(i===Fn)return n.RGBA;if(i===yf)return n.LUMINANCE;if(i===_f)return n.LUMINANCE_ALPHA;if(i===Sr)return n.DEPTH_COMPONENT;if(i===as)return n.DEPTH_STENCIL;if(i===Qh)return n.RED;if(i===tu)return n.RED_INTEGER;if(i===Mf)return n.RG;if(i===eu)return n.RG_INTEGER;if(i===nu)return n.RGBA_INTEGER;if(i===Ta||i===wa||i===Aa||i===Ra)if(o===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Rc||i===Cc||i===Pc||i===Ic)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Rc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Cc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Pc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ic)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Lc||i===Dc||i===Uc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Lc||i===Dc)return o===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Uc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Nc||i===Oc||i===Fc||i===zc||i===Bc||i===kc||i===Hc||i===Vc||i===Gc||i===Wc||i===Xc||i===qc||i===Yc||i===$c)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Nc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Oc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Fc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===zc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Bc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===kc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Hc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Vc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Gc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Wc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Xc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===qc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Yc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===$c)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ca||i===Zc||i===Jc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ca)return o===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Zc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Jc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Sf||i===Kc||i===jc||i===Qc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ca)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Kc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===jc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Qc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===os?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var mh=class extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},de=class extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},Q1={type:"move"},mo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new de,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new de,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new de,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,i),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Q1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new de;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},tv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ev=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,gh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new In,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new De({vertexShader:tv,fragmentShader:ev,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ot(new zn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xh=class extends ls{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,v=new gh,g=e.getContextAttributes(),p=null,_=null,y=[],x=[],A=new ht,b=null,R=new Ze;R.viewport=new Se;let P=new Ze;P.viewport=new Se;let E=[R,P],S=new mh,L=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let at=y[q];return at===void 0&&(at=new mo,y[q]=at),at.getTargetRaySpace()},this.getControllerGrip=function(q){let at=y[q];return at===void 0&&(at=new mo,y[q]=at),at.getGripSpace()},this.getHand=function(q){let at=y[q];return at===void 0&&(at=new mo,y[q]=at),at.getHandSpace()};function T(q){let at=x.indexOf(q.inputSource);if(at===-1)return;let yt=y[at];yt!==void 0&&(yt.update(q.inputSource,q.frame,c||o),yt.dispatchEvent({type:q.type,data:q.inputSource}))}function I(){s.removeEventListener("select",T),s.removeEventListener("selectstart",T),s.removeEventListener("selectend",T),s.removeEventListener("squeeze",T),s.removeEventListener("squeezestart",T),s.removeEventListener("squeezeend",T),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",z);for(let q=0;q<y.length;q++){let at=x[q];at!==null&&(x[q]=null,y[q].disconnect(at))}L=null,O=null,v.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,_=null,qt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",T),s.addEventListener("selectstart",T),s.addEventListener("selectend",T),s.addEventListener("squeeze",T),s.addEventListener("squeezestart",T),s.addEventListener("squeezeend",T),s.addEventListener("end",I),s.addEventListener("inputsourceschange",z),g.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(A),s.renderState.layers===void 0){let at={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new qe(f.framebufferWidth,f.framebufferHeight,{format:Fn,type:ai,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let at=null,yt=null,ut=null;g.depth&&(ut=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=g.stencil?as:Sr,yt=g.stencil?os:Ls);let St={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(St),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new qe(d.textureWidth,d.textureHeight,{format:Fn,type:ai,depthTexture:new Pr(d.textureWidth,d.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),qt.setContext(s),qt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function z(q){for(let at=0;at<q.removed.length;at++){let yt=q.removed[at],ut=x.indexOf(yt);ut>=0&&(x[ut]=null,y[ut].disconnect(yt))}for(let at=0;at<q.added.length;at++){let yt=q.added[at],ut=x.indexOf(yt);if(ut===-1){for(let W=0;W<y.length;W++)if(W>=x.length){x.push(yt),ut=W;break}else if(x[W]===null){x[W]=yt,ut=W;break}if(ut===-1)break}let St=y[ut];St&&St.connect(yt)}}let F=new D,H=new D;function B(q,at,yt){F.setFromMatrixPosition(at.matrixWorld),H.setFromMatrixPosition(yt.matrixWorld);let ut=F.distanceTo(H),St=at.projectionMatrix.elements,W=yt.projectionMatrix.elements,J=St[14]/(St[10]-1),dt=St[14]/(St[10]+1),Z=(St[9]+1)/St[5],k=(St[9]-1)/St[5],N=(St[8]-1)/St[0],_t=(W[8]+1)/W[0],ct=J*N,Pt=J*_t,rt=ut/(-N+_t),Et=rt*-N;if(at.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Et),q.translateZ(rt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),St[10]===-1)q.projectionMatrix.copy(at.projectionMatrix),q.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{let Mt=J+rt,U=dt+rt,w=ct-Et,G=Pt+(ut-Et),j=Z*dt/U*Mt,lt=k*dt/U*Mt;q.projectionMatrix.makePerspective(w,G,j,lt,Mt,U),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function K(q,at){at===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(at.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let at=q.near,yt=q.far;v.texture!==null&&(v.depthNear>0&&(at=v.depthNear),v.depthFar>0&&(yt=v.depthFar)),S.near=P.near=R.near=at,S.far=P.far=R.far=yt,(L!==S.near||O!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),L=S.near,O=S.far),R.layers.mask=q.layers.mask|2,P.layers.mask=q.layers.mask|4,S.layers.mask=R.layers.mask|P.layers.mask;let ut=q.parent,St=S.cameras;K(S,ut);for(let W=0;W<St.length;W++)K(St[W],ut);St.length===2?B(S,R,P):S.projectionMatrix.copy(R.projectionMatrix),nt(q,S,ut)};function nt(q,at,yt){yt===null?q.matrix.copy(at.matrixWorld):(q.matrix.copy(yt.matrixWorld),q.matrix.invert(),q.matrix.multiply(at.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(at.projectionMatrix),q.projectionMatrixInverse.copy(at.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=La*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(S)};let pt=null;function bt(q,at){if(h=at.getViewerPose(c||o),m=at,h!==null){let yt=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let ut=!1;yt.length!==S.cameras.length&&(S.cameras.length=0,ut=!0);for(let W=0;W<yt.length;W++){let J=yt[W],dt=null;if(f!==null)dt=f.getViewport(J);else{let k=u.getViewSubImage(d,J);dt=k.viewport,W===0&&(t.setRenderTargetTextures(_,k.colorTexture,d.ignoreDepthValues?void 0:k.depthStencilTexture),t.setRenderTarget(_))}let Z=E[W];Z===void 0&&(Z=new Ze,Z.layers.enable(W),Z.viewport=new Se,E[W]=Z),Z.matrix.fromArray(J.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(J.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(dt.x,dt.y,dt.width,dt.height),W===0&&(S.matrix.copy(Z.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ut===!0&&S.cameras.push(Z)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")){let W=u.getDepthInformation(yt[0]);W&&W.isValid&&W.texture&&v.init(t,W,s.renderState)}}for(let yt=0;yt<y.length;yt++){let ut=x[yt],St=y[yt];ut!==null&&St!==void 0&&St.update(ut,at,c||o)}pt&&pt(q,at),at.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:at}),m=null}let qt=new Af;qt.setAnimationLoop(bt),this.setAnimationLoop=function(q){pt=q},this.dispose=function(){}}},As=new Mi,nv=new fe;function iv(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,wf(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,_,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,x)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,_,y):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===nn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===nn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=t.get(p),y=_.envMap,x=_.envMapRotation;y&&(g.envMap.value=y,As.copy(x),As.x*=-1,As.y*=-1,As.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(As.y*=-1,As.z*=-1),g.envMapRotation.value.setFromMatrix4(nv.makeRotationFromEuler(As)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,_,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=y*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===nn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let _=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function sv(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){let x=y.program;i.uniformBlockBinding(_,x)}function c(_,y){let x=s[_.id];x===void 0&&(m(_),x=h(_),s[_.id]=x,_.addEventListener("dispose",g));let A=y.program;i.updateUBOMapping(_,A);let b=t.render.frame;r[_.id]!==b&&(d(_),r[_.id]=b)}function h(_){let y=u();_.__bindingPointIndex=y;let x=n.createBuffer(),A=_.__size,b=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,A,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,x),x}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let y=s[_.id],x=_.uniforms,A=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let b=0,R=x.length;b<R;b++){let P=Array.isArray(x[b])?x[b]:[x[b]];for(let E=0,S=P.length;E<S;E++){let L=P[E];if(f(L,b,E,A)===!0){let O=L.__offset,T=Array.isArray(L.value)?L.value:[L.value],I=0;for(let z=0;z<T.length;z++){let F=T[z],H=v(F);typeof F=="number"||typeof F=="boolean"?(L.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,O+I,L.__data)):F.isMatrix3?(L.__data[0]=F.elements[0],L.__data[1]=F.elements[1],L.__data[2]=F.elements[2],L.__data[3]=0,L.__data[4]=F.elements[3],L.__data[5]=F.elements[4],L.__data[6]=F.elements[5],L.__data[7]=0,L.__data[8]=F.elements[6],L.__data[9]=F.elements[7],L.__data[10]=F.elements[8],L.__data[11]=0):(F.toArray(L.__data,I),I+=H.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(_,y,x,A){let b=_.value,R=y+"_"+x;if(A[R]===void 0)return typeof b=="number"||typeof b=="boolean"?A[R]=b:A[R]=b.clone(),!0;{let P=A[R];if(typeof b=="number"||typeof b=="boolean"){if(P!==b)return A[R]=b,!0}else if(P.equals(b)===!1)return P.copy(b),!0}return!1}function m(_){let y=_.uniforms,x=0,A=16;for(let R=0,P=y.length;R<P;R++){let E=Array.isArray(y[R])?y[R]:[y[R]];for(let S=0,L=E.length;S<L;S++){let O=E[S],T=Array.isArray(O.value)?O.value:[O.value];for(let I=0,z=T.length;I<z;I++){let F=T[I],H=v(F),B=x%A,K=B%H.boundary,nt=B+K;x+=K,nt!==0&&A-nt<H.storage&&(x+=A-nt),O.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=x,x+=H.storage}}}let b=x%A;return b>0&&(x+=A-b),_.__size=x,_.__cache={},this}function v(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function g(_){let y=_.target;y.removeEventListener("dispose",g);let x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Ir=class{constructor(t={}){let{canvas:e=cm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),v=new Int32Array(4),g=null,p=null,_=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=en,this.toneMapping=is,this.toneMappingExposure=1;let x=this,A=!1,b=0,R=0,P=null,E=-1,S=null,L=new Se,O=new Se,T=null,I=new Dt(0),z=0,F=e.width,H=e.height,B=1,K=null,nt=null,pt=new Se(0,0,F,H),bt=new Se(0,0,F,H),qt=!1,q=new Mo,at=!1,yt=!1,ut=new fe,St=new fe,W=new D,J=new Se,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Z=!1;function k(){return P===null?B:1}let N=i;function _t(C,Y){return e.getContext(C,Y)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Vh}`),e.addEventListener("webglcontextlost",ft,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",Ot,!1),N===null){let Y="webgl2";if(N=_t(Y,C),N===null)throw _t(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let ct,Pt,rt,Et,Mt,U,w,G,j,lt,it,kt,wt,Lt,ne,vt,Ut,Ht,Zt,Bt,ce,Yt,me,X;function Rt(){ct=new _x(N),ct.init(),Yt=new j1(N,ct),Pt=new px(N,ct,t,Yt),rt=new Z1(N,ct),Pt.reverseDepthBuffer&&d&&rt.buffers.depth.setReversed(!0),Et=new Ex(N),Mt=new O1,U=new K1(N,ct,rt,Mt,Pt,Yt,Et),w=new gx(x),G=new yx(x),j=new Pm(N),me=new dx(N,j),lt=new Mx(N,j,Et,me),it=new Tx(N,lt,j,Et),Zt=new bx(N,Pt,U),vt=new mx(Mt),kt=new N1(x,w,G,ct,Pt,me,vt),wt=new iv(x,Mt),Lt=new z1,ne=new W1(ct),Ht=new ux(x,w,G,rt,it,f,l),Ut=new Y1(x,it,Pt),X=new sv(N,Et,Pt,rt),Bt=new fx(N,ct,Et),ce=new Sx(N,ct,Et),Et.programs=kt.programs,x.capabilities=Pt,x.extensions=ct,x.properties=Mt,x.renderLists=Lt,x.shadowMap=Ut,x.state=rt,x.info=Et}Rt();let st=new xh(x,N);this.xr=st,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let C=ct.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ct.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(C){C!==void 0&&(B=C,this.setSize(F,H,!1))},this.getSize=function(C){return C.set(F,H)},this.setSize=function(C,Y,Q=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=C,H=Y,e.width=Math.floor(C*B),e.height=Math.floor(Y*B),Q===!0&&(e.style.width=C+"px",e.style.height=Y+"px"),this.setViewport(0,0,C,Y)},this.getDrawingBufferSize=function(C){return C.set(F*B,H*B).floor()},this.setDrawingBufferSize=function(C,Y,Q){F=C,H=Y,B=Q,e.width=Math.floor(C*Q),e.height=Math.floor(Y*Q),this.setViewport(0,0,C,Y)},this.getCurrentViewport=function(C){return C.copy(L)},this.getViewport=function(C){return C.copy(pt)},this.setViewport=function(C,Y,Q,tt){C.isVector4?pt.set(C.x,C.y,C.z,C.w):pt.set(C,Y,Q,tt),rt.viewport(L.copy(pt).multiplyScalar(B).round())},this.getScissor=function(C){return C.copy(bt)},this.setScissor=function(C,Y,Q,tt){C.isVector4?bt.set(C.x,C.y,C.z,C.w):bt.set(C,Y,Q,tt),rt.scissor(O.copy(bt).multiplyScalar(B).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(C){rt.setScissorTest(qt=C)},this.setOpaqueSort=function(C){K=C},this.setTransparentSort=function(C){nt=C},this.getClearColor=function(C){return C.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor.apply(Ht,arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha.apply(Ht,arguments)},this.clear=function(C=!0,Y=!0,Q=!0){let tt=0;if(C){let $=!1;if(P!==null){let Tt=P.texture.format;$=Tt===nu||Tt===eu||Tt===tu}if($){let Tt=P.texture.type,Ft=Tt===ai||Tt===Ls||Tt===vo||Tt===os||Tt===Kh||Tt===jh,Gt=Ht.getClearColor(),Wt=Ht.getClearAlpha(),se=Gt.r,ae=Gt.g,Xt=Gt.b;Ft?(m[0]=se,m[1]=ae,m[2]=Xt,m[3]=Wt,N.clearBufferuiv(N.COLOR,0,m)):(v[0]=se,v[1]=ae,v[2]=Xt,v[3]=Wt,N.clearBufferiv(N.COLOR,0,v))}else tt|=N.COLOR_BUFFER_BIT}Y&&(tt|=N.DEPTH_BUFFER_BIT),Q&&(tt|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),Lt.dispose(),ne.dispose(),Mt.dispose(),w.dispose(),G.dispose(),it.dispose(),me.dispose(),X.dispose(),kt.dispose(),st.dispose(),st.removeEventListener("sessionstart",Vu),st.removeEventListener("sessionend",Gu),Ms.stop()};function ft(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function zt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let C=Et.autoReset,Y=Ut.enabled,Q=Ut.autoUpdate,tt=Ut.needsUpdate,$=Ut.type;Rt(),Et.autoReset=C,Ut.enabled=Y,Ut.autoUpdate=Q,Ut.needsUpdate=tt,Ut.type=$}function Ot(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function oe(C){let Y=C.target;Y.removeEventListener("dispose",oe),We(Y)}function We(C){xn(C),Mt.remove(C)}function xn(C){let Y=Mt.get(C).programs;Y!==void 0&&(Y.forEach(function(Q){kt.releaseProgram(Q)}),C.isShaderMaterial&&kt.releaseShaderCache(C))}this.renderBufferDirect=function(C,Y,Q,tt,$,Tt){Y===null&&(Y=dt);let Ft=$.isMesh&&$.matrixWorld.determinant()<0,Gt=Cp(C,Y,Q,tt,$);rt.setMaterial(tt,Ft);let Wt=Q.index,se=1;if(tt.wireframe===!0){if(Wt=lt.getWireframeAttribute(Q),Wt===void 0)return;se=2}let ae=Q.drawRange,Xt=Q.attributes.position,Me=ae.start*se,Ne=(ae.start+ae.count)*se;Tt!==null&&(Me=Math.max(Me,Tt.start*se),Ne=Math.min(Ne,(Tt.start+Tt.count)*se)),Wt!==null?(Me=Math.max(Me,0),Ne=Math.min(Ne,Wt.count)):Xt!=null&&(Me=Math.max(Me,0),Ne=Math.min(Ne,Xt.count));let Oe=Ne-Me;if(Oe<0||Oe===1/0)return;me.setup($,tt,Gt,Q,Wt);let Cn,Ee=Bt;if(Wt!==null&&(Cn=j.get(Wt),Ee=ce,Ee.setIndex(Cn)),$.isMesh)tt.wireframe===!0?(rt.setLineWidth(tt.wireframeLinewidth*k()),Ee.setMode(N.LINES)):Ee.setMode(N.TRIANGLES);else if($.isLine){let $t=tt.linewidth;$t===void 0&&($t=1),rt.setLineWidth($t*k()),$.isLineSegments?Ee.setMode(N.LINES):$.isLineLoop?Ee.setMode(N.LINE_LOOP):Ee.setMode(N.LINE_STRIP)}else $.isPoints?Ee.setMode(N.POINTS):$.isSprite&&Ee.setMode(N.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)Ee.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(ct.get("WEBGL_multi_draw"))Ee.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let $t=$._multiDrawStarts,Di=$._multiDrawCounts,be=$._multiDrawCount,ni=Wt?j.get(Wt).bytesPerElement:1,Qs=Mt.get(tt).currentProgram.getUniforms();for(let Un=0;Un<be;Un++)Qs.setValue(N,"_gl_DrawID",Un),Ee.render($t[Un]/ni,Di[Un])}else if($.isInstancedMesh)Ee.renderInstances(Me,Oe,$.count);else if(Q.isInstancedBufferGeometry){let $t=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Di=Math.min(Q.instanceCount,$t);Ee.renderInstances(Me,Oe,Di)}else Ee.render(Me,Oe)};function Ce(C,Y,Q){C.transparent===!0&&C.side===Xe&&C.forceSinglePass===!1?(C.side=nn,C.needsUpdate=!0,Yo(C,Y,Q),C.side=rs,C.needsUpdate=!0,Yo(C,Y,Q),C.side=Xe):Yo(C,Y,Q)}this.compile=function(C,Y,Q=null){Q===null&&(Q=C),p=ne.get(Q),p.init(Y),y.push(p),Q.traverseVisible(function($){$.isLight&&$.layers.test(Y.layers)&&(p.pushLight($),$.castShadow&&p.pushShadow($))}),C!==Q&&C.traverseVisible(function($){$.isLight&&$.layers.test(Y.layers)&&(p.pushLight($),$.castShadow&&p.pushShadow($))}),p.setupLights();let tt=new Set;return C.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Tt=$.material;if(Tt)if(Array.isArray(Tt))for(let Ft=0;Ft<Tt.length;Ft++){let Gt=Tt[Ft];Ce(Gt,Q,$),tt.add(Gt)}else Ce(Tt,Q,$),tt.add(Tt)}),y.pop(),p=null,tt},this.compileAsync=function(C,Y,Q=null){let tt=this.compile(C,Y,Q);return new Promise($=>{function Tt(){if(tt.forEach(function(Ft){Mt.get(Ft).currentProgram.isReady()&&tt.delete(Ft)}),tt.size===0){$(C);return}setTimeout(Tt,10)}ct.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let ei=null;function Li(C){ei&&ei(C)}function Vu(){Ms.stop()}function Gu(){Ms.start()}let Ms=new Af;Ms.setAnimationLoop(Li),typeof self<"u"&&Ms.setContext(self),this.setAnimationLoop=function(C){ei=C,st.setAnimationLoop(C),C===null?Ms.stop():Ms.start()},st.addEventListener("sessionstart",Vu),st.addEventListener("sessionend",Gu),this.render=function(C,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(Y),Y=st.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,Y,P),p=ne.get(C,y.length),p.init(Y),y.push(p),St.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),q.setFromProjectionMatrix(St),yt=this.localClippingEnabled,at=vt.init(this.clippingPlanes,yt),g=Lt.get(C,_.length),g.init(),_.push(g),st.enabled===!0&&st.isPresenting===!0){let Tt=x.xr.getDepthSensingMesh();Tt!==null&&Dl(Tt,Y,-1/0,x.sortObjects)}Dl(C,Y,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(K,nt),Z=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Z&&Ht.addToRenderList(g,C),this.info.render.frame++,at===!0&&vt.beginShadows();let Q=p.state.shadowsArray;Ut.render(Q,C,Y),at===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset();let tt=g.opaque,$=g.transmissive;if(p.setupLights(),Y.isArrayCamera){let Tt=Y.cameras;if($.length>0)for(let Ft=0,Gt=Tt.length;Ft<Gt;Ft++){let Wt=Tt[Ft];Xu(tt,$,C,Wt)}Z&&Ht.render(C);for(let Ft=0,Gt=Tt.length;Ft<Gt;Ft++){let Wt=Tt[Ft];Wu(g,C,Wt,Wt.viewport)}}else $.length>0&&Xu(tt,$,C,Y),Z&&Ht.render(C),Wu(g,C,Y);P!==null&&(U.updateMultisampleRenderTarget(P),U.updateRenderTargetMipmap(P)),C.isScene===!0&&C.onAfterRender(x,C,Y),me.resetDefaultState(),E=-1,S=null,y.pop(),y.length>0?(p=y[y.length-1],at===!0&&vt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function Dl(C,Y,Q,tt){if(C.visible===!1)return;if(C.layers.test(Y.layers)){if(C.isGroup)Q=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Y);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||q.intersectsSprite(C)){tt&&J.setFromMatrixPosition(C.matrixWorld).applyMatrix4(St);let Ft=it.update(C),Gt=C.material;Gt.visible&&g.push(C,Ft,Gt,Q,J.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||q.intersectsObject(C))){let Ft=it.update(C),Gt=C.material;if(tt&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),J.copy(C.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),J.copy(Ft.boundingSphere.center)),J.applyMatrix4(C.matrixWorld).applyMatrix4(St)),Array.isArray(Gt)){let Wt=Ft.groups;for(let se=0,ae=Wt.length;se<ae;se++){let Xt=Wt[se],Me=Gt[Xt.materialIndex];Me&&Me.visible&&g.push(C,Ft,Me,Q,J.z,Xt)}}else Gt.visible&&g.push(C,Ft,Gt,Q,J.z,null)}}let Tt=C.children;for(let Ft=0,Gt=Tt.length;Ft<Gt;Ft++)Dl(Tt[Ft],Y,Q,tt)}function Wu(C,Y,Q,tt){let $=C.opaque,Tt=C.transmissive,Ft=C.transparent;p.setupLightsView(Q),at===!0&&vt.setGlobalState(x.clippingPlanes,Q),tt&&rt.viewport(L.copy(tt)),$.length>0&&qo($,Y,Q),Tt.length>0&&qo(Tt,Y,Q),Ft.length>0&&qo(Ft,Y,Q),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function Xu(C,Y,Q,tt){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[tt.id]===void 0&&(p.state.transmissionRenderTarget[tt.id]=new qe(1,1,{generateMipmaps:!0,type:ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float")?un:ai,minFilter:Is,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xe.workingColorSpace}));let Tt=p.state.transmissionRenderTarget[tt.id],Ft=tt.viewport||L;Tt.setSize(Ft.z,Ft.w);let Gt=x.getRenderTarget();x.setRenderTarget(Tt),x.getClearColor(I),z=x.getClearAlpha(),z<1&&x.setClearColor(16777215,.5),x.clear(),Z&&Ht.render(Q);let Wt=x.toneMapping;x.toneMapping=is;let se=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),p.setupLightsView(tt),at===!0&&vt.setGlobalState(x.clippingPlanes,tt),qo(C,Q,tt),U.updateMultisampleRenderTarget(Tt),U.updateRenderTargetMipmap(Tt),ct.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let Xt=0,Me=Y.length;Xt<Me;Xt++){let Ne=Y[Xt],Oe=Ne.object,Cn=Ne.geometry,Ee=Ne.material,$t=Ne.group;if(Ee.side===Xe&&Oe.layers.test(tt.layers)){let Di=Ee.side;Ee.side=nn,Ee.needsUpdate=!0,qu(Oe,Q,tt,Cn,Ee,$t),Ee.side=Di,Ee.needsUpdate=!0,ae=!0}}ae===!0&&(U.updateMultisampleRenderTarget(Tt),U.updateRenderTargetMipmap(Tt))}x.setRenderTarget(Gt),x.setClearColor(I,z),se!==void 0&&(tt.viewport=se),x.toneMapping=Wt}function qo(C,Y,Q){let tt=Y.isScene===!0?Y.overrideMaterial:null;for(let $=0,Tt=C.length;$<Tt;$++){let Ft=C[$],Gt=Ft.object,Wt=Ft.geometry,se=tt===null?Ft.material:tt,ae=Ft.group;Gt.layers.test(Q.layers)&&qu(Gt,Y,Q,Wt,se,ae)}}function qu(C,Y,Q,tt,$,Tt){C.onBeforeRender(x,Y,Q,tt,$,Tt),C.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),$.onBeforeRender(x,Y,Q,tt,C,Tt),$.transparent===!0&&$.side===Xe&&$.forceSinglePass===!1?($.side=nn,$.needsUpdate=!0,x.renderBufferDirect(Q,Y,tt,$,C,Tt),$.side=rs,$.needsUpdate=!0,x.renderBufferDirect(Q,Y,tt,$,C,Tt),$.side=Xe):x.renderBufferDirect(Q,Y,tt,$,C,Tt),C.onAfterRender(x,Y,Q,tt,$,Tt)}function Yo(C,Y,Q){Y.isScene!==!0&&(Y=dt);let tt=Mt.get(C),$=p.state.lights,Tt=p.state.shadowsArray,Ft=$.state.version,Gt=kt.getParameters(C,$.state,Tt,Y,Q),Wt=kt.getProgramCacheKey(Gt),se=tt.programs;tt.environment=C.isMeshStandardMaterial?Y.environment:null,tt.fog=Y.fog,tt.envMap=(C.isMeshStandardMaterial?G:w).get(C.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&C.envMap===null?Y.environmentRotation:C.envMapRotation,se===void 0&&(C.addEventListener("dispose",oe),se=new Map,tt.programs=se);let ae=se.get(Wt);if(ae!==void 0){if(tt.currentProgram===ae&&tt.lightsStateVersion===Ft)return $u(C,Gt),ae}else Gt.uniforms=kt.getUniforms(C),C.onBeforeCompile(Gt,x),ae=kt.acquireProgram(Gt,Wt),se.set(Wt,ae),tt.uniforms=Gt.uniforms;let Xt=tt.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Xt.clippingPlanes=vt.uniform),$u(C,Gt),tt.needsLights=Ip(C),tt.lightsStateVersion=Ft,tt.needsLights&&(Xt.ambientLightColor.value=$.state.ambient,Xt.lightProbe.value=$.state.probe,Xt.directionalLights.value=$.state.directional,Xt.directionalLightShadows.value=$.state.directionalShadow,Xt.spotLights.value=$.state.spot,Xt.spotLightShadows.value=$.state.spotShadow,Xt.rectAreaLights.value=$.state.rectArea,Xt.ltc_1.value=$.state.rectAreaLTC1,Xt.ltc_2.value=$.state.rectAreaLTC2,Xt.pointLights.value=$.state.point,Xt.pointLightShadows.value=$.state.pointShadow,Xt.hemisphereLights.value=$.state.hemi,Xt.directionalShadowMap.value=$.state.directionalShadowMap,Xt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Xt.spotShadowMap.value=$.state.spotShadowMap,Xt.spotLightMatrix.value=$.state.spotLightMatrix,Xt.spotLightMap.value=$.state.spotLightMap,Xt.pointShadowMap.value=$.state.pointShadowMap,Xt.pointShadowMatrix.value=$.state.pointShadowMatrix),tt.currentProgram=ae,tt.uniformsList=null,ae}function Yu(C){if(C.uniformsList===null){let Y=C.currentProgram.getUniforms();C.uniformsList=br.seqWithValue(Y.seq,C.uniforms)}return C.uniformsList}function $u(C,Y){let Q=Mt.get(C);Q.outputColorSpace=Y.outputColorSpace,Q.batching=Y.batching,Q.batchingColor=Y.batchingColor,Q.instancing=Y.instancing,Q.instancingColor=Y.instancingColor,Q.instancingMorph=Y.instancingMorph,Q.skinning=Y.skinning,Q.morphTargets=Y.morphTargets,Q.morphNormals=Y.morphNormals,Q.morphColors=Y.morphColors,Q.morphTargetsCount=Y.morphTargetsCount,Q.numClippingPlanes=Y.numClippingPlanes,Q.numIntersection=Y.numClipIntersection,Q.vertexAlphas=Y.vertexAlphas,Q.vertexTangents=Y.vertexTangents,Q.toneMapping=Y.toneMapping}function Cp(C,Y,Q,tt,$){Y.isScene!==!0&&(Y=dt),U.resetTextureUnits();let Tt=Y.fog,Ft=tt.isMeshStandardMaterial?Y.environment:null,Gt=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Br,Wt=(tt.isMeshStandardMaterial?G:w).get(tt.envMap||Ft),se=tt.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,ae=!!Q.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Xt=!!Q.morphAttributes.position,Me=!!Q.morphAttributes.normal,Ne=!!Q.morphAttributes.color,Oe=is;tt.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Oe=x.toneMapping);let Cn=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Ee=Cn!==void 0?Cn.length:0,$t=Mt.get(tt),Di=p.state.lights;if(at===!0&&(yt===!0||C!==S)){let Hn=C===S&&tt.id===E;vt.setState(tt,C,Hn)}let be=!1;tt.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==Di.state.version||$t.outputColorSpace!==Gt||$.isBatchedMesh&&$t.batching===!1||!$.isBatchedMesh&&$t.batching===!0||$.isBatchedMesh&&$t.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&$t.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&$t.instancing===!1||!$.isInstancedMesh&&$t.instancing===!0||$.isSkinnedMesh&&$t.skinning===!1||!$.isSkinnedMesh&&$t.skinning===!0||$.isInstancedMesh&&$t.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&$t.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&$t.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&$t.instancingMorph===!1&&$.morphTexture!==null||$t.envMap!==Wt||tt.fog===!0&&$t.fog!==Tt||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==vt.numPlanes||$t.numIntersection!==vt.numIntersection)||$t.vertexAlphas!==se||$t.vertexTangents!==ae||$t.morphTargets!==Xt||$t.morphNormals!==Me||$t.morphColors!==Ne||$t.toneMapping!==Oe||$t.morphTargetsCount!==Ee)&&(be=!0):(be=!0,$t.__version=tt.version);let ni=$t.currentProgram;be===!0&&(ni=Yo(tt,Y,$));let Qs=!1,Un=!1,to=!1,Fe=ni.getUniforms(),gi=$t.uniforms;if(rt.useProgram(ni.program)&&(Qs=!0,Un=!0,to=!0),tt.id!==E&&(E=tt.id,Un=!0),Qs||S!==C){rt.buffers.depth.getReversed()?(ut.copy(C.projectionMatrix),um(ut),dm(ut),Fe.setValue(N,"projectionMatrix",ut)):Fe.setValue(N,"projectionMatrix",C.projectionMatrix),Fe.setValue(N,"viewMatrix",C.matrixWorldInverse);let Yi=Fe.map.cameraPosition;Yi!==void 0&&Yi.setValue(N,W.setFromMatrixPosition(C.matrixWorld)),Pt.logarithmicDepthBuffer&&Fe.setValue(N,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Fe.setValue(N,"isOrthographic",C.isOrthographicCamera===!0),S!==C&&(S=C,Un=!0,to=!0)}if($.isSkinnedMesh){Fe.setOptional(N,$,"bindMatrix"),Fe.setOptional(N,$,"bindMatrixInverse");let Hn=$.skeleton;Hn&&(Hn.boneTexture===null&&Hn.computeBoneTexture(),Fe.setValue(N,"boneTexture",Hn.boneTexture,U))}$.isBatchedMesh&&(Fe.setOptional(N,$,"batchingTexture"),Fe.setValue(N,"batchingTexture",$._matricesTexture,U),Fe.setOptional(N,$,"batchingIdTexture"),Fe.setValue(N,"batchingIdTexture",$._indirectTexture,U),Fe.setOptional(N,$,"batchingColorTexture"),$._colorsTexture!==null&&Fe.setValue(N,"batchingColorTexture",$._colorsTexture,U));let eo=Q.morphAttributes;if((eo.position!==void 0||eo.normal!==void 0||eo.color!==void 0)&&Zt.update($,Q,ni),(Un||$t.receiveShadow!==$.receiveShadow)&&($t.receiveShadow=$.receiveShadow,Fe.setValue(N,"receiveShadow",$.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(gi.envMap.value=Wt,gi.flipEnvMap.value=Wt.isCubeTexture&&Wt.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&Y.environment!==null&&(gi.envMapIntensity.value=Y.environmentIntensity),Un&&(Fe.setValue(N,"toneMappingExposure",x.toneMappingExposure),$t.needsLights&&Pp(gi,to),Tt&&tt.fog===!0&&wt.refreshFogUniforms(gi,Tt),wt.refreshMaterialUniforms(gi,tt,B,H,p.state.transmissionRenderTarget[C.id]),br.upload(N,Yu($t),gi,U)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(br.upload(N,Yu($t),gi,U),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Fe.setValue(N,"center",$.center),Fe.setValue(N,"modelViewMatrix",$.modelViewMatrix),Fe.setValue(N,"normalMatrix",$.normalMatrix),Fe.setValue(N,"modelMatrix",$.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){let Hn=tt.uniformsGroups;for(let Yi=0,$i=Hn.length;Yi<$i;Yi++){let Zu=Hn[Yi];X.update(Zu,ni),X.bind(Zu,ni)}}return ni}function Pp(C,Y){C.ambientLightColor.needsUpdate=Y,C.lightProbe.needsUpdate=Y,C.directionalLights.needsUpdate=Y,C.directionalLightShadows.needsUpdate=Y,C.pointLights.needsUpdate=Y,C.pointLightShadows.needsUpdate=Y,C.spotLights.needsUpdate=Y,C.spotLightShadows.needsUpdate=Y,C.rectAreaLights.needsUpdate=Y,C.hemisphereLights.needsUpdate=Y}function Ip(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(C,Y,Q){Mt.get(C.texture).__webglTexture=Y,Mt.get(C.depthTexture).__webglTexture=Q;let tt=Mt.get(C);tt.__hasExternalTextures=!0,tt.__autoAllocateDepthBuffer=Q===void 0,tt.__autoAllocateDepthBuffer||ct.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),tt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,Y){let Q=Mt.get(C);Q.__webglFramebuffer=Y,Q.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(C,Y=0,Q=0){P=C,b=Y,R=Q;let tt=!0,$=null,Tt=!1,Ft=!1;if(C){let Wt=Mt.get(C);if(Wt.__useDefaultFramebuffer!==void 0)rt.bindFramebuffer(N.FRAMEBUFFER,null),tt=!1;else if(Wt.__webglFramebuffer===void 0)U.setupRenderTarget(C);else if(Wt.__hasExternalTextures)U.rebindTextures(C,Mt.get(C.texture).__webglTexture,Mt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Xt=C.depthTexture;if(Wt.__boundDepthTexture!==Xt){if(Xt!==null&&Mt.has(Xt)&&(C.width!==Xt.image.width||C.height!==Xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(C)}}let se=C.texture;(se.isData3DTexture||se.isDataArrayTexture||se.isCompressedArrayTexture)&&(Ft=!0);let ae=Mt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ae[Y])?$=ae[Y][Q]:$=ae[Y],Tt=!0):C.samples>0&&U.useMultisampledRTT(C)===!1?$=Mt.get(C).__webglMultisampledFramebuffer:Array.isArray(ae)?$=ae[Q]:$=ae,L.copy(C.viewport),O.copy(C.scissor),T=C.scissorTest}else L.copy(pt).multiplyScalar(B).floor(),O.copy(bt).multiplyScalar(B).floor(),T=qt;if(rt.bindFramebuffer(N.FRAMEBUFFER,$)&&tt&&rt.drawBuffers(C,$),rt.viewport(L),rt.scissor(O),rt.setScissorTest(T),Tt){let Wt=Mt.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Wt.__webglTexture,Q)}else if(Ft){let Wt=Mt.get(C.texture),se=Y||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Wt.__webglTexture,Q||0,se)}E=-1},this.readRenderTargetPixels=function(C,Y,Q,tt,$,Tt,Ft){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Gt=Mt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ft!==void 0&&(Gt=Gt[Ft]),Gt){rt.bindFramebuffer(N.FRAMEBUFFER,Gt);try{let Wt=C.texture,se=Wt.format,ae=Wt.type;if(!Pt.textureFormatReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pt.textureTypeReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=C.width-tt&&Q>=0&&Q<=C.height-$&&N.readPixels(Y,Q,tt,$,Yt.convert(se),Yt.convert(ae),Tt)}finally{let Wt=P!==null?Mt.get(P).__webglFramebuffer:null;rt.bindFramebuffer(N.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(C,Y,Q,tt,$,Tt,Ft){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Gt=Mt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ft!==void 0&&(Gt=Gt[Ft]),Gt){let Wt=C.texture,se=Wt.format,ae=Wt.type;if(!Pt.textureFormatReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pt.textureTypeReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=C.width-tt&&Q>=0&&Q<=C.height-$){rt.bindFramebuffer(N.FRAMEBUFFER,Gt);let Xt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Xt),N.bufferData(N.PIXEL_PACK_BUFFER,Tt.byteLength,N.STREAM_READ),N.readPixels(Y,Q,tt,$,Yt.convert(se),Yt.convert(ae),0);let Me=P!==null?Mt.get(P).__webglFramebuffer:null;rt.bindFramebuffer(N.FRAMEBUFFER,Me);let Ne=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await hm(N,Ne,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Xt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Tt),N.deleteBuffer(Xt),N.deleteSync(Ne),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,Y=null,Q=0){C.isTexture!==!0&&(fo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,C=arguments[1]);let tt=Math.pow(2,-Q),$=Math.floor(C.image.width*tt),Tt=Math.floor(C.image.height*tt),Ft=Y!==null?Y.x:0,Gt=Y!==null?Y.y:0;U.setTexture2D(C,0),N.copyTexSubImage2D(N.TEXTURE_2D,Q,0,0,Ft,Gt,$,Tt),rt.unbindTexture()},this.copyTextureToTexture=function(C,Y,Q=null,tt=null,$=0){C.isTexture!==!0&&(fo("WebGLRenderer: copyTextureToTexture function signature has changed."),tt=arguments[0]||null,C=arguments[1],Y=arguments[2],$=arguments[3]||0,Q=null);let Tt,Ft,Gt,Wt,se,ae,Xt,Me,Ne,Oe=C.isCompressedTexture?C.mipmaps[$]:C.image;Q!==null?(Tt=Q.max.x-Q.min.x,Ft=Q.max.y-Q.min.y,Gt=Q.isBox3?Q.max.z-Q.min.z:1,Wt=Q.min.x,se=Q.min.y,ae=Q.isBox3?Q.min.z:0):(Tt=Oe.width,Ft=Oe.height,Gt=Oe.depth||1,Wt=0,se=0,ae=0),tt!==null?(Xt=tt.x,Me=tt.y,Ne=tt.z):(Xt=0,Me=0,Ne=0);let Cn=Yt.convert(Y.format),Ee=Yt.convert(Y.type),$t;Y.isData3DTexture?(U.setTexture3D(Y,0),$t=N.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(U.setTexture2DArray(Y,0),$t=N.TEXTURE_2D_ARRAY):(U.setTexture2D(Y,0),$t=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,Y.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,Y.unpackAlignment);let Di=N.getParameter(N.UNPACK_ROW_LENGTH),be=N.getParameter(N.UNPACK_IMAGE_HEIGHT),ni=N.getParameter(N.UNPACK_SKIP_PIXELS),Qs=N.getParameter(N.UNPACK_SKIP_ROWS),Un=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Oe.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Oe.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Wt),N.pixelStorei(N.UNPACK_SKIP_ROWS,se),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ae);let to=C.isDataArrayTexture||C.isData3DTexture,Fe=Y.isDataArrayTexture||Y.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let gi=Mt.get(C),eo=Mt.get(Y),Hn=Mt.get(gi.__renderTarget),Yi=Mt.get(eo.__renderTarget);rt.bindFramebuffer(N.READ_FRAMEBUFFER,Hn.__webglFramebuffer),rt.bindFramebuffer(N.DRAW_FRAMEBUFFER,Yi.__webglFramebuffer);for(let $i=0;$i<Gt;$i++)to&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Mt.get(C).__webglTexture,$,ae+$i),C.isDepthTexture?(Fe&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Mt.get(Y).__webglTexture,$,Ne+$i),N.blitFramebuffer(Wt,se,Tt,Ft,Xt,Me,Tt,Ft,N.DEPTH_BUFFER_BIT,N.NEAREST)):Fe?N.copyTexSubImage3D($t,$,Xt,Me,Ne+$i,Wt,se,Tt,Ft):N.copyTexSubImage2D($t,$,Xt,Me,Ne+$i,Wt,se,Tt,Ft);rt.bindFramebuffer(N.READ_FRAMEBUFFER,null),rt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Fe?C.isDataTexture||C.isData3DTexture?N.texSubImage3D($t,$,Xt,Me,Ne,Tt,Ft,Gt,Cn,Ee,Oe.data):Y.isCompressedArrayTexture?N.compressedTexSubImage3D($t,$,Xt,Me,Ne,Tt,Ft,Gt,Cn,Oe.data):N.texSubImage3D($t,$,Xt,Me,Ne,Tt,Ft,Gt,Cn,Ee,Oe):C.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,$,Xt,Me,Tt,Ft,Cn,Ee,Oe.data):C.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,$,Xt,Me,Oe.width,Oe.height,Cn,Oe.data):N.texSubImage2D(N.TEXTURE_2D,$,Xt,Me,Tt,Ft,Cn,Ee,Oe);N.pixelStorei(N.UNPACK_ROW_LENGTH,Di),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,be),N.pixelStorei(N.UNPACK_SKIP_PIXELS,ni),N.pixelStorei(N.UNPACK_SKIP_ROWS,Qs),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Un),$===0&&Y.generateMipmaps&&N.generateMipmap($t),rt.unbindTexture()},this.copyTextureToTexture3D=function(C,Y,Q=null,tt=null,$=0){return C.isTexture!==!0&&(fo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Q=arguments[0]||null,tt=arguments[1]||null,C=arguments[2],Y=arguments[3],$=arguments[4]||0),fo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,Y,Q,tt,$)},this.initRenderTarget=function(C){Mt.get(C).__webglFramebuffer===void 0&&U.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?U.setTextureCube(C,0):C.isData3DTexture?U.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?U.setTexture2DArray(C,0):U.setTexture2D(C,0),rt.unbindTexture()},this.resetState=function(){b=0,R=0,P=null,rt.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var ka=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Dt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},us=class extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mi,this.environmentIntensity=1,this.environmentRotation=new Mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},vh=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=eh,this.updateRanges=[],this.version=0,this.uuid=Hi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},En=new D,Ha=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)En.fromBufferAttribute(this,e),En.applyMatrix4(t),this.setXYZ(e,En.x,En.y,En.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)En.fromBufferAttribute(this,e),En.applyNormalMatrix(t),this.setXYZ(e,En.x,En.y,En.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)En.fromBufferAttribute(this,e),En.transformDirection(t),this.setXYZ(e,En.x,En.y,En.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=vi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Pe(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=vi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=vi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=vi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=vi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Pe(e,this.array),i=Pe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Pe(e,this.array),i=Pe(i,this.array),s=Pe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Pe(e,this.array),i=Pe(i,this.array),s=Pe(s,this.array),r=Pe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Mn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Wn=class extends Si{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},pr,oo=new D,mr=new D,gr=new D,xr=new ht,ao=new ht,Lf=new fe,ma=new D,lo=new D,ga=new D,$d=new ht,hc=new ht,Zd=new ht,li=class extends Ye{constructor(t=new Wn){if(super(),this.isSprite=!0,this.type="Sprite",pr===void 0){pr=new Ge;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new vh(e,5);pr.setIndex([0,1,2,0,2,3]),pr.setAttribute("position",new Ha(i,3,0,!1)),pr.setAttribute("uv",new Ha(i,2,3,!1))}this.geometry=pr,this.material=t,this.center=new ht(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),mr.setFromMatrixScale(this.matrixWorld),Lf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),gr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&mr.multiplyScalar(-gr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;xa(ma.set(-.5,-.5,0),gr,o,mr,s,r),xa(lo.set(.5,-.5,0),gr,o,mr,s,r),xa(ga.set(.5,.5,0),gr,o,mr,s,r),$d.set(0,0),hc.set(1,0),Zd.set(1,1);let a=t.ray.intersectTriangle(ma,lo,ga,!1,oo);if(a===null&&(xa(lo.set(-.5,.5,0),gr,o,mr,s,r),hc.set(0,1),a=t.ray.intersectTriangle(ma,ga,lo,!1,oo),a===null))return;let l=t.ray.origin.distanceTo(oo);l<t.near||l>t.far||e.push({distance:l,point:oo.clone(),uv:ns.getInterpolation(oo,ma,lo,ga,$d,hc,Zd,new ht),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function xa(n,t,e,i,s,r){xr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(ao.x=r*xr.x-s*xr.y,ao.y=s*xr.x+r*xr.y):ao.copy(xr),n.copy(t),n.x+=ao.x,n.y+=ao.y,n.applyMatrix4(Lf)}var Us=class extends In{constructor(t=null,e=1,i=1,s,r,o,a,l,c=_n,h=_n,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Va=class extends Mn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},vr=new fe,Jd=new fe,va=[],Kd=new Gi,rv=new fe,co=new ot,ho=new hs,So=class extends ot{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Va(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,rv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,vr),Kd.copy(t.boundingBox).applyMatrix4(vr),this.boundingBox.union(Kd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,vr),ho.copy(t.boundingSphere).applyMatrix4(vr),this.boundingSphere.union(ho)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(co.geometry=this.geometry,co.material=this.material,co.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ho.copy(this.boundingSphere),ho.applyMatrix4(i),t.ray.intersectsSphere(ho)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,vr),Jd.multiplyMatrices(i,vr),co.matrixWorld=Jd,co.raycast(t,va);for(let o=0,a=va.length;o<a;o++){let l=va[o];l.instanceId=r,l.object=this,e.push(l)}va.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Va(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Us(new Float32Array(s*this.count),s,this.count,Qh,_i));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Eo=class extends Si{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},jd=new fe,yh=new yo,ya=new hs,_a=new D,Ga=class extends Ye{constructor(t=new Ge,e=new Eo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ya.copy(i.boundingSphere),ya.applyMatrix4(s),ya.radius+=r,t.ray.intersectsSphere(ya)===!1)return;jd.copy(s).invert(),yh.copy(t.ray).applyMatrix4(jd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=d,v=f;m<v;m++){let g=c.getX(m);_a.fromBufferAttribute(u,g),Qd(_a,g,l,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,v=f;m<v;m++)_a.fromBufferAttribute(u,m),Qd(_a,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Qd(n,t,e,i,s,r,o){let a=yh.distanceSqToPoint(n);if(a<e){let l=new D;yh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Lr=class extends In{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ht:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new D,s=[],r=[],o=[],a=new D,l=new fe;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(cn(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(cn(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},bo=class extends Xn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ht){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},_h=class extends bo{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ru(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Ma=new D,uc=new ru,dc=new ru,fc=new ru,Ei=class extends Xn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new D){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Ma.subVectors(s[0],s[1]).add(s[0]),c=Ma);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ma.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ma),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),uc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,v,g),dc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,v,g),fc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(uc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),dc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),fc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(uc.calc(l),dc.calc(l),fc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function tf(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function ov(n,t){let e=1-n;return e*e*t}function av(n,t){return 2*(1-n)*n*t}function lv(n,t){return n*n*t}function go(n,t,e,i){return ov(n,t)+av(n,e)+lv(n,i)}function cv(n,t){let e=1-n;return e*e*e*t}function hv(n,t){let e=1-n;return 3*e*e*n*t}function uv(n,t){return 3*(1-n)*n*n*t}function dv(n,t){return n*n*n*t}function xo(n,t,e,i,s){return cv(n,t)+hv(n,e)+uv(n,i)+dv(n,s)}var Wa=class extends Xn{constructor(t=new ht,e=new ht,i=new ht,s=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ht){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(xo(t,s.x,r.x,o.x,a.x),xo(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Mh=class extends Xn{constructor(t=new D,e=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(xo(t,s.x,r.x,o.x,a.x),xo(t,s.y,r.y,o.y,a.y),xo(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xa=class extends Xn{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sh=class extends Xn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qa=class extends Xn{constructor(t=new ht,e=new ht,i=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ht){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(go(t,s.x,r.x,o.x),go(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Eh=class extends Xn{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(go(t,s.x,r.x,o.x),go(t,s.y,r.y,o.y),go(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ya=class extends Xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(tf(a,l.x,c.x,h.x,u.x),tf(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new ht().fromArray(s))}return this}},bh=Object.freeze({__proto__:null,ArcCurve:_h,CatmullRomCurve3:Ei,CubicBezierCurve:Wa,CubicBezierCurve3:Mh,EllipseCurve:bo,LineCurve:Xa,LineCurve3:Sh,QuadraticBezierCurve:qa,QuadraticBezierCurve3:Eh,SplineCurve:Ya}),Th=class extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new bh[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new bh[s.type]().fromJSON(s))}return this}},Ns=class extends Th{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Xa(this.currentPoint.clone(),new ht(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new qa(this.currentPoint.clone(),new ht(t,e),new ht(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Wa(this.currentPoint.clone(),new ht(t,e),new ht(i,s),new ht(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ya(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new bo(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},qn=class n extends Ge{constructor(t=[new ht(0,-.5),new ht(.5,0),new ht(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=cn(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new D,d=new ht,f=new D,m=new D,v=new D,g=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,f.x=p*1,f.y=-g,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:g=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(m)}for(let _=0;_<=e;_++){let y=i+_*h*s,x=Math.sin(y),A=Math.cos(y);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*x,u.y=t[b].y,u.z=t[b].x*A,o.push(u.x,u.y,u.z),d.x=_/e,d.y=b/(t.length-1),a.push(d.x,d.y);let R=l[3*b+0]*x,P=l[3*b+1],E=l[3*b+0]*A;c.push(R,P,E)}}for(let _=0;_<e;_++)for(let y=0;y<t.length-1;y++){let x=y+_*t.length,A=x,b=x+t.length,R=x+t.length+1,P=x+1;r.push(A,b,P),r.push(R,P,b)}this.setIndex(r),this.setAttribute("position",new ue(o,3)),this.setAttribute("uv",new ue(a,2)),this.setAttribute("normal",new ue(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var bi=class n extends Ge{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new D,h=new ht;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ue(o,3)),this.setAttribute("normal",new ue(a,3)),this.setAttribute("uv",new ue(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ve=class n extends Ge{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,v=[],g=i/2,p=0;_(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ue(u,3)),this.setAttribute("normal",new ue(d,3)),this.setAttribute("uv",new ue(f,2));function _(){let x=new D,A=new D,b=0,R=(e-t)/i;for(let P=0;P<=r;P++){let E=[],S=P/r,L=S*(e-t)+t;for(let O=0;O<=s;O++){let T=O/s,I=T*l+a,z=Math.sin(I),F=Math.cos(I);A.x=L*z,A.y=-S*i+g,A.z=L*F,u.push(A.x,A.y,A.z),x.set(z,R,F).normalize(),d.push(x.x,x.y,x.z),f.push(T,1-S),E.push(m++)}v.push(E)}for(let P=0;P<s;P++)for(let E=0;E<r;E++){let S=v[E][P],L=v[E+1][P],O=v[E+1][P+1],T=v[E][P+1];(t>0||E!==0)&&(h.push(S,L,T),b+=3),(e>0||E!==r-1)&&(h.push(L,O,T),b+=3)}c.addGroup(p,b,0),p+=b}function y(x){let A=m,b=new ht,R=new D,P=0,E=x===!0?t:e,S=x===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,g*S,0),d.push(0,S,0),f.push(.5,.5),m++;let L=m;for(let O=0;O<=s;O++){let I=O/s*l+a,z=Math.cos(I),F=Math.sin(I);R.x=E*F,R.y=g*S,R.z=E*z,u.push(R.x,R.y,R.z),d.push(0,S,0),b.x=z*.5+.5,b.y=F*.5*S+.5,f.push(b.x,b.y),m++}for(let O=0;O<s;O++){let T=A+O,I=L+O;x===!0?h.push(I,I+1,T):h.push(I+1,I,T),P+=3}c.addGroup(p,P,x===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Os=class n extends ve{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},To=class n extends Ge{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new ue(r,3)),this.setAttribute("normal",new ue(r.slice(),3)),this.setAttribute("uv",new ue(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new D,x=new D,A=new D;for(let b=0;b<e.length;b+=3)f(e[b+0],y),f(e[b+1],x),f(e[b+2],A),l(y,x,A,_)}function l(_,y,x,A){let b=A+1,R=[];for(let P=0;P<=b;P++){R[P]=[];let E=_.clone().lerp(x,P/b),S=y.clone().lerp(x,P/b),L=b-P;for(let O=0;O<=L;O++)O===0&&P===b?R[P][O]=E:R[P][O]=E.clone().lerp(S,O/L)}for(let P=0;P<b;P++)for(let E=0;E<2*(b-P)-1;E++){let S=Math.floor(E/2);E%2===0?(d(R[P][S+1]),d(R[P+1][S]),d(R[P][S])):(d(R[P][S+1]),d(R[P+1][S+1]),d(R[P+1][S]))}}function c(_){let y=new D;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(_),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function h(){let _=new D;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let x=g(_)/2/Math.PI+.5,A=p(_)/Math.PI+.5;o.push(x,1-A)}m(),u()}function u(){for(let _=0;_<o.length;_+=6){let y=o[_+0],x=o[_+2],A=o[_+4],b=Math.max(y,x,A),R=Math.min(y,x,A);b>.9&&R<.1&&(y<.2&&(o[_+0]+=1),x<.2&&(o[_+2]+=1),A<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,y){let x=_*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function m(){let _=new D,y=new D,x=new D,A=new D,b=new ht,R=new ht,P=new ht;for(let E=0,S=0;E<r.length;E+=9,S+=6){_.set(r[E+0],r[E+1],r[E+2]),y.set(r[E+3],r[E+4],r[E+5]),x.set(r[E+6],r[E+7],r[E+8]),b.set(o[S+0],o[S+1]),R.set(o[S+2],o[S+3]),P.set(o[S+4],o[S+5]),A.copy(_).add(y).add(x).divideScalar(3);let L=g(A);v(b,S+0,_,L),v(R,S+2,y,L),v(P,S+4,x,L)}}function v(_,y,x,A){A<0&&_.x===1&&(o[y]=_.x-1),x.x===0&&x.z===0&&(o[y]=A/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},$a=class n extends To{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var ci=class extends Ns{constructor(t){super(t),this.uuid=Hi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Ns().fromJSON(s))}return this}},fv={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Df(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,f;if(i&&(r=vv(n,t,r,e)),n.length>80*e){a=c=n[0],l=h=n[1];for(let m=e;m<s;m+=e)u=n[m],d=n[m+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return wo(r,o,e,a,l,f,0),o}};function Df(n,t,e,i,s){let r,o;if(s===Cv(n,t,e,i)>0)for(r=t;r<e;r+=i)o=ef(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=ef(r,n[r],n[r+1],o);return o&&ol(o,o.next)&&(Ro(o),o=o.next),o}function Fs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ol(e,e.next)||Ve(e.prev,e,e.next)===0)){if(Ro(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function wo(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Ev(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?mv(n,i,s,r):pv(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),Ro(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=gv(Fs(n),t,e),wo(n,t,e,i,s,r,2)):o===2&&xv(n,t,e,i,s,r):wo(Fs(n),t,e,i,s,r,1);break}}}function pv(n){let t=n.prev,e=n,i=n.next;if(Ve(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&_r(s,a,r,l,o,c,m.x,m.y)&&Ve(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function mv(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Ve(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,m=h<u?h<d?h:d:u<d?u:d,v=a>l?a>c?a:c:l>c?l:c,g=h>u?h>d?h:d:u>d?u:d,p=wh(f,m,t,e,i),_=wh(v,g,t,e,i),y=n.prevZ,x=n.nextZ;for(;y&&y.z>=p&&x&&x.z<=_;){if(y.x>=f&&y.x<=v&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&_r(a,h,l,u,c,d,y.x,y.y)&&Ve(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=f&&x.x<=v&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&_r(a,h,l,u,c,d,x.x,x.y)&&Ve(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=v&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&_r(a,h,l,u,c,d,y.x,y.y)&&Ve(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=_;){if(x.x>=f&&x.x<=v&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&_r(a,h,l,u,c,d,x.x,x.y)&&Ve(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function gv(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!ol(s,r)&&Uf(s,i,i.next,r)&&Ao(s,r)&&Ao(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),Ro(i),Ro(i.next),i=n=r),i=i.next}while(i!==n);return Fs(i)}function xv(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&wv(o,a)){let l=Nf(o,a);o=Fs(o,o.next),l=Fs(l,l.next),wo(o,t,e,i,s,r,0),wo(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function vv(n,t,e,i){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Df(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(Tv(c));for(s.sort(yv),r=0;r<s.length;r++)e=_v(s[r],e);return e}function yv(n,t){return n.x-t.x}function _v(n,t){let e=Mv(n,t);if(!e)return t;let i=Nf(e,n);return Fs(i,i.next),Fs(e,e.next)}function Mv(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>i&&(i=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&_r(o<c?r:i,o,l,c,o<c?i:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Ao(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Sv(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function Sv(n,t){return Ve(n.prev,n,t.prev)<0&&Ve(t.next,n,n.next)<0}function Ev(n,t,e,i){let s=n;do s.z===0&&(s.z=wh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,bv(s)}function bv(n){let t,e,i,s,r,o,a,l,c=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(o>1);return n}function wh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Tv(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function _r(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function wv(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Av(n,t)&&(Ao(n,t)&&Ao(t,n)&&Rv(n,t)&&(Ve(n.prev,n,t.prev)||Ve(n,t.prev,t))||ol(n,t)&&Ve(n.prev,n,n.next)>0&&Ve(t.prev,t,t.next)>0)}function Ve(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ol(n,t){return n.x===t.x&&n.y===t.y}function Uf(n,t,e,i){let s=Ea(Ve(n,t,e)),r=Ea(Ve(n,t,i)),o=Ea(Ve(e,i,n)),a=Ea(Ve(e,i,t));return!!(s!==r&&o!==a||s===0&&Sa(n,e,t)||r===0&&Sa(n,i,t)||o===0&&Sa(e,n,i)||a===0&&Sa(e,t,i))}function Sa(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ea(n){return n>0?1:n<0?-1:0}function Av(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Uf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ao(n,t){return Ve(n.prev,n,n.next)<0?Ve(n,t,n.next)>=0&&Ve(n,n.prev,t)>=0:Ve(n,t,n.prev)<0||Ve(n,n.next,t)<0}function Rv(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Nf(n,t){let e=new Ah(n.i,n.x,n.y),i=new Ah(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function ef(n,t,e,i){let s=new Ah(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ro(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ah(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Cv(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var ss=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];nf(t),sf(i,t);let o=t.length;e.forEach(nf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,sf(i,e[l]);let a=fv.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function nf(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function sf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var ds=class n extends Ge{constructor(t=new ci([new ht(.5,.5),new ht(-.5,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ue(s,3)),this.setAttribute("uv",new ue(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Pv,y,x=!1,A,b,R,P;p&&(y=p.getSpacedPoints(h),x=!0,d=!1,A=p.computeFrenetFrames(h,!1),b=new D,R=new D,P=new D),d||(g=0,f=0,m=0,v=0);let E=a.extractPoints(c),S=E.shape,L=E.holes;if(!ss.isClockWise(S)){S=S.reverse();for(let Z=0,k=L.length;Z<k;Z++){let N=L[Z];ss.isClockWise(N)&&(L[Z]=N.reverse())}}let T=ss.triangulateShape(S,L),I=S;for(let Z=0,k=L.length;Z<k;Z++){let N=L[Z];S=S.concat(N)}function z(Z,k,N){return k||console.error("THREE.ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(k,N)}let F=S.length,H=T.length;function B(Z,k,N){let _t,ct,Pt,rt=Z.x-k.x,Et=Z.y-k.y,Mt=N.x-Z.x,U=N.y-Z.y,w=rt*rt+Et*Et,G=rt*U-Et*Mt;if(Math.abs(G)>Number.EPSILON){let j=Math.sqrt(w),lt=Math.sqrt(Mt*Mt+U*U),it=k.x-Et/j,kt=k.y+rt/j,wt=N.x-U/lt,Lt=N.y+Mt/lt,ne=((wt-it)*U-(Lt-kt)*Mt)/(rt*U-Et*Mt);_t=it+rt*ne-Z.x,ct=kt+Et*ne-Z.y;let vt=_t*_t+ct*ct;if(vt<=2)return new ht(_t,ct);Pt=Math.sqrt(vt/2)}else{let j=!1;rt>Number.EPSILON?Mt>Number.EPSILON&&(j=!0):rt<-Number.EPSILON?Mt<-Number.EPSILON&&(j=!0):Math.sign(Et)===Math.sign(U)&&(j=!0),j?(_t=-Et,ct=rt,Pt=Math.sqrt(w)):(_t=rt,ct=Et,Pt=Math.sqrt(w/2))}return new ht(_t/Pt,ct/Pt)}let K=[];for(let Z=0,k=I.length,N=k-1,_t=Z+1;Z<k;Z++,N++,_t++)N===k&&(N=0),_t===k&&(_t=0),K[Z]=B(I[Z],I[N],I[_t]);let nt=[],pt,bt=K.concat();for(let Z=0,k=L.length;Z<k;Z++){let N=L[Z];pt=[];for(let _t=0,ct=N.length,Pt=ct-1,rt=_t+1;_t<ct;_t++,Pt++,rt++)Pt===ct&&(Pt=0),rt===ct&&(rt=0),pt[_t]=B(N[_t],N[Pt],N[rt]);nt.push(pt),bt=bt.concat(pt)}for(let Z=0;Z<g;Z++){let k=Z/g,N=f*Math.cos(k*Math.PI/2),_t=m*Math.sin(k*Math.PI/2)+v;for(let ct=0,Pt=I.length;ct<Pt;ct++){let rt=z(I[ct],K[ct],_t);ut(rt.x,rt.y,-N)}for(let ct=0,Pt=L.length;ct<Pt;ct++){let rt=L[ct];pt=nt[ct];for(let Et=0,Mt=rt.length;Et<Mt;Et++){let U=z(rt[Et],pt[Et],_t);ut(U.x,U.y,-N)}}}let qt=m+v;for(let Z=0;Z<F;Z++){let k=d?z(S[Z],bt[Z],qt):S[Z];x?(R.copy(A.normals[0]).multiplyScalar(k.x),b.copy(A.binormals[0]).multiplyScalar(k.y),P.copy(y[0]).add(R).add(b),ut(P.x,P.y,P.z)):ut(k.x,k.y,0)}for(let Z=1;Z<=h;Z++)for(let k=0;k<F;k++){let N=d?z(S[k],bt[k],qt):S[k];x?(R.copy(A.normals[Z]).multiplyScalar(N.x),b.copy(A.binormals[Z]).multiplyScalar(N.y),P.copy(y[Z]).add(R).add(b),ut(P.x,P.y,P.z)):ut(N.x,N.y,u/h*Z)}for(let Z=g-1;Z>=0;Z--){let k=Z/g,N=f*Math.cos(k*Math.PI/2),_t=m*Math.sin(k*Math.PI/2)+v;for(let ct=0,Pt=I.length;ct<Pt;ct++){let rt=z(I[ct],K[ct],_t);ut(rt.x,rt.y,u+N)}for(let ct=0,Pt=L.length;ct<Pt;ct++){let rt=L[ct];pt=nt[ct];for(let Et=0,Mt=rt.length;Et<Mt;Et++){let U=z(rt[Et],pt[Et],_t);x?ut(U.x,U.y+y[h-1].y,y[h-1].x+N):ut(U.x,U.y,u+N)}}}q(),at();function q(){let Z=s.length/3;if(d){let k=0,N=F*k;for(let _t=0;_t<H;_t++){let ct=T[_t];St(ct[2]+N,ct[1]+N,ct[0]+N)}k=h+g*2,N=F*k;for(let _t=0;_t<H;_t++){let ct=T[_t];St(ct[0]+N,ct[1]+N,ct[2]+N)}}else{for(let k=0;k<H;k++){let N=T[k];St(N[2],N[1],N[0])}for(let k=0;k<H;k++){let N=T[k];St(N[0]+F*h,N[1]+F*h,N[2]+F*h)}}i.addGroup(Z,s.length/3-Z,0)}function at(){let Z=s.length/3,k=0;yt(I,k),k+=I.length;for(let N=0,_t=L.length;N<_t;N++){let ct=L[N];yt(ct,k),k+=ct.length}i.addGroup(Z,s.length/3-Z,1)}function yt(Z,k){let N=Z.length;for(;--N>=0;){let _t=N,ct=N-1;ct<0&&(ct=Z.length-1);for(let Pt=0,rt=h+g*2;Pt<rt;Pt++){let Et=F*Pt,Mt=F*(Pt+1),U=k+_t+Et,w=k+ct+Et,G=k+ct+Mt,j=k+_t+Mt;W(U,w,G,j)}}}function ut(Z,k,N){l.push(Z),l.push(k),l.push(N)}function St(Z,k,N){J(Z),J(k),J(N);let _t=s.length/3,ct=_.generateTopUV(i,s,_t-3,_t-2,_t-1);dt(ct[0]),dt(ct[1]),dt(ct[2])}function W(Z,k,N,_t){J(Z),J(k),J(_t),J(k),J(N),J(_t);let ct=s.length/3,Pt=_.generateSideWallUV(i,s,ct-6,ct-3,ct-2,ct-1);dt(Pt[0]),dt(Pt[1]),dt(Pt[3]),dt(Pt[1]),dt(Pt[2]),dt(Pt[3])}function J(Z){s.push(l[Z*3+0]),s.push(l[Z*3+1]),s.push(l[Z*3+2])}function dt(Z){r.push(Z.x),r.push(Z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Iv(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new bh[s.type]().fromJSON(s)),new n(i,t.options)}},Pv={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new ht(r,o),new ht(a,l),new ht(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],f=t[s*3+1],m=t[s*3+2],v=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ht(o,1-l),new ht(c,1-u),new ht(d,1-m),new ht(v,1-p)]:[new ht(a,1-l),new ht(h,1-u),new ht(f,1-m),new ht(g,1-p)]}};function Iv(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var fs=class n extends To{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Za=class n extends To{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Yn=class n extends Ge{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new D,m=new ht;for(let v=0;v<=s;v++){for(let g=0;g<=i;g++){let p=r+g/i*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let v=0;v<s;v++){let g=v*(i+1);for(let p=0;p<i;p++){let _=p+g,y=_,x=_+i+1,A=_+i+2,b=_+1;a.push(y,x,b),a.push(x,A,b)}}this.setIndex(a),this.setAttribute("position",new ue(l,3)),this.setAttribute("normal",new ue(c,3)),this.setAttribute("uv",new ue(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Dr=class n extends Ge{constructor(t=new ci([new ht(0,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new ue(s,3)),this.setAttribute("normal",new ue(r,3)),this.setAttribute("uv",new ue(o,2));function c(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,m=d.holes;ss.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,p=m.length;g<p;g++){let _=m[g];ss.isClockWise(_)===!0&&(m[g]=_.reverse())}let v=ss.triangulateShape(f,m);for(let g=0,p=m.length;g<p;g++){let _=m[g];f=f.concat(_)}for(let g=0,p=f.length;g<p;g++){let _=f[g];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let g=0,p=v.length;g<p;g++){let _=v[g],y=_[0]+u,x=_[1]+u,A=_[2]+u;i.push(y,x,A),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Lv(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function Lv(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var hn=class n extends Ge{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new D,d=new D,f=[],m=[],v=[],g=[];for(let p=0;p<=i;p++){let _=[],y=p/i,x=0;p===0&&o===0?x=.5/e:p===i&&l===Math.PI&&(x=-.5/e);for(let A=0;A<=e;A++){let b=A/e;u.x=-t*Math.cos(s+b*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(s+b*r)*Math.sin(o+y*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),g.push(b+x,1-y),_.push(c++)}h.push(_)}for(let p=0;p<i;p++)for(let _=0;_<e;_++){let y=h[p][_+1],x=h[p][_],A=h[p+1][_],b=h[p+1][_+1];(p!==0||o>0)&&f.push(y,x,b),(p!==i-1||l<Math.PI)&&f.push(x,A,b)}this.setIndex(f),this.setAttribute("position",new ue(m,3)),this.setAttribute("normal",new ue(v,3)),this.setAttribute("uv",new ue(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ie=class n extends Ge{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new D,u=new D,d=new D;for(let f=0;f<=i;f++)for(let m=0;m<=s;m++){let v=m/s*r,g=f/i*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(v),u.y=(t+e*Math.cos(g))*Math.sin(v),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let m=1;m<=s;m++){let v=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,_=(s+1)*f+m;o.push(v,g,_),o.push(g,p,_)}this.setIndex(o),this.setAttribute("position",new ue(a,3)),this.setAttribute("normal",new ue(l,3)),this.setAttribute("uv",new ue(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ja=class extends De{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},$e=class extends Si{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=iu,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Je=class extends $e{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ht(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return cn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Dt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Dt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Dt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Ka=class extends Si{static get type(){return"MeshNormalMaterial"}constructor(t){super(),this.isMeshNormalMaterial=!0,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=iu,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}};function ba(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Dv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ur=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Rh=class extends Ur{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qu,endingEnd:Qu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case td:r=t,a=2*e-i;break;case ed:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case td:o=t,l=2*i-e;break;case ed:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-e)/(s-e),v=m*m,g=v*m,p=-d*g+2*d*v-d*m,_=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*m+1,y=(-1-f)*g+(1.5+f)*v+.5*m,x=f*g-f*v;for(let A=0;A!==a;++A)r[A]=p*o[h+A]+_*o[c+A]+y*o[l+A]+x*o[u+A];return r}},Ch=class extends Ur{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Ph=class extends Ur{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},hi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ba(e,this.TimeBufferType),this.values=ba(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ba(t.times,Array),values:ba(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ph(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ch(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Rh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Pa:e=this.InterpolantFactoryMethodDiscrete;break;case th:e=this.InterpolantFactoryMethodLinear;break;case Nl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pa;case this.InterpolantFactoryMethodLinear:return th;case this.InterpolantFactoryMethodSmooth:return Nl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Dv(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Nl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let m=0;m!==i;++m){let v=e[u+m];if(v!==e[d+m]||v!==e[f+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};hi.prototype.TimeBufferType=Float32Array;hi.prototype.ValueBufferType=Float32Array;hi.prototype.DefaultInterpolation=th;var zs=class extends hi{constructor(t,e,i){super(t,e,i)}};zs.prototype.ValueTypeName="bool";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=Pa;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ih=class extends hi{};Ih.prototype.ValueTypeName="color";var Lh=class extends hi{};Lh.prototype.ValueTypeName="number";var Dh=class extends Ur{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)cs.slerpFlat(r,0,o,c-a,o,c,l);return r}},ja=class extends hi{InterpolantFactoryMethodLinear(t){return new Dh(this.times,this.values,this.getValueSize(),t)}};ja.prototype.ValueTypeName="quaternion";ja.prototype.InterpolantFactoryMethodSmooth=void 0;var Bs=class extends hi{constructor(t,e,i){super(t,e,i)}};Bs.prototype.ValueTypeName="string";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=Pa;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Uh=class extends hi{};Uh.prototype.ValueTypeName="vector";var Nh=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},Uv=new Nh,Oh=class{constructor(t){this.manager=t!==void 0?t:Uv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Oh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Nr=class extends Ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Or=class extends Nr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},pc=new fe,rf=new D,of=new D,Co=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mo,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;rf.setFromMatrixPosition(t.matrixWorld),e.position.copy(rf),of.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(of),e.updateMatrixWorld(),pc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(pc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Fh=class extends Co{constructor(){super(new Ze(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,i=La*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Qa=class extends Nr{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Fh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},af=new fe,uo=new D,mc=new D,zh=class extends Co{constructor(){super(new Ze(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ht(4,2),this._viewportCount=6,this._viewports=[new Se(2,1,1,1),new Se(0,1,1,1),new Se(3,1,1,1),new Se(1,1,1,1),new Se(3,0,1,1),new Se(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),uo.setFromMatrixPosition(t.matrixWorld),i.position.copy(uo),mc.copy(i.position),mc.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(mc),i.updateMatrixWorld(),s.makeTranslation(-uo.x,-uo.y,-uo.z),af.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(af)}},Fr=class extends Nr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new zh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Bh=class extends Co{constructor(){super(new Cr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ks=class extends Nr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.shadow=new Bh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ps=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=lf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=lf();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function lf(){return performance.now()}var ou="\\[\\]\\.:\\/",Nv=new RegExp("["+ou+"]","g"),au="[^"+ou+"]",Ov="[^"+ou.replace("\\.","")+"]",Fv=/((?:WC+[\/:])*)/.source.replace("WC",au),zv=/(WCOD+)?/.source.replace("WCOD",Ov),Bv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",au),kv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",au),Hv=new RegExp("^"+Fv+zv+Bv+kv+"$"),Vv=["material","materials","bones","map"],kh=class{constructor(t,e,i){let s=i||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ke=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Nv,"")}static parseTrackName(t){let e=Hv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Vv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=kh;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var n_=new Float32Array(1);var cf=new fe,tl=class{constructor(t,e,i=0,s=1/0){this.ray=new yo(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new _o,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return cf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cf),this}intersectObject(t,e=!0,i=[]){return Hh(t,this,i,e),i.sort(hf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Hh(t[s],this,i,e);return i.sort(hf),i}};function hf(n,t){return n.distance-t.distance}function Hh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Hh(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Vh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Vh);var Po=class extends us{constructor(){super();let t=new we;t.deleteAttribute("uv");let e=new $e({side:nn}),i=new $e,s=new Fr(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ot(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new ot(t,i);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new ot(t,i);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new ot(t,i);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new ot(t,i);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new ot(t,i);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new ot(t,i);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let d=new ot(t,Hr(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let f=new ot(t,Hr(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let m=new ot(t,Hr(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let v=new ot(t,Hr(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);let g=new ot(t,Hr(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);let p=new ot(t,Hr(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Hr(n){let t=new re;return t.color.setScalar(n),t}var ms={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var wn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Gv=new Cr(-1,1,1,-1,0,1),cu=class extends Ge{constructor(){super(),this.setAttribute("position",new ue([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ue([0,2,0,0,2,0],2))}},Wv=new cu,Ti=class{constructor(t){this._mesh=new ot(Wv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Gv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Vr=class extends wn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof De?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Sn.clone(t.uniforms),this.material=new De({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Ti(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Io=class extends wn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},al=class extends wn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var ll=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new ht);this._width=i.width,this._height=i.height,e=new qe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:un}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Vr(ms),this.copyPass.material.blending=sn,this.clock=new ps}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Io!==void 0&&(o instanceof Io?i=!0:o instanceof al&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ht);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var cl=class extends wn{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Dt}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var Of={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Dt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Gr=class n extends wn{constructor(t,e,i,s){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new ht(t.x,t.y):new ht(256,256),this.clearColor=new Dt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new qe(r,o,{type:un}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new qe(r,o,{type:un});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new qe(r,o,{type:un});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=Of;this.highPassUniforms=Sn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new De({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ht(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=ms;this.copyUniforms=Sn.clone(h.uniforms),this.blendMaterial=new De({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Tn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Dt,this.oldClearAlpha=1,this.basic=new re,this.fsQuad=new Ti(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ht(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){let e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new De({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ht(.5,.5)},direction:{value:new ht(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new De({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};Gr.BlurDirectionX=new ht(1,0);Gr.BlurDirectionY=new ht(0,1);var Ff={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var hl=class extends wn{constructor(){super();let t=Ff;this.uniforms=Sn.clone(t.uniforms),this.material=new Ja({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Ti(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},xe.getTransfer(this._outputColorSpace)===Te&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Xh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===qh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Yh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Hs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===$h?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Zh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Lo=new D;function $n(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Lo.copy(t),Lo[i]=0,Lo.normalize();let c=.5*o/(o+a),h=1-Lo.angleTo(n)/l;return Math.sign(Lo[e])===1?h*c:a/(o+a)+c+c*(1-h)}var An=class extends we{constructor(t=1,e=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new D,l=new D,c=new D(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=h.length/6,m=new D,v=.5/s;for(let g=0,p=0;g<h.length;g+=3,p+=2)switch(a.fromArray(h,g),l.copy(a),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),h[g+0]=c.x*Math.sign(a.x)+l.x*r,h[g+1]=c.y*Math.sign(a.y)+l.y*r,h[g+2]=c.z*Math.sign(a.z)+l.z*r,u[g+0]=l.x,u[g+1]=l.y,u[g+2]=l.z,Math.floor(g/f)){case 0:m.set(1,0,0),d[p+0]=$n(m,l,"z","y",r,i),d[p+1]=1-$n(m,l,"y","z",r,e);break;case 1:m.set(-1,0,0),d[p+0]=1-$n(m,l,"z","y",r,i),d[p+1]=1-$n(m,l,"y","z",r,e);break;case 2:m.set(0,1,0),d[p+0]=1-$n(m,l,"x","z",r,t),d[p+1]=$n(m,l,"z","x",r,i);break;case 3:m.set(0,-1,0),d[p+0]=1-$n(m,l,"x","z",r,t),d[p+1]=1-$n(m,l,"z","x",r,i);break;case 4:m.set(0,0,1),d[p+0]=1-$n(m,l,"x","y",r,t),d[p+1]=1-$n(m,l,"y","x",r,e);break;case 5:m.set(0,0,-1),d[p+0]=$n(m,l,"x","y",r,t),d[p+1]=1-$n(m,l,"y","x",r,e);break}}};var Do={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ht},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new fe},cameraProjectionMatrixInverse:{value:new fe},cameraWorldMatrix:{value:new fe},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new D(-1,-1,-1)},sceneBoxMax:{value:new D(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;		
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif
		
		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {  
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {   
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}
		
		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif
			
			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {
				
				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w); 
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));
				
				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));
				
				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);	

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}		

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);		
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},Uo={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},ul={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function zf(n=5){let t=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),e=Xv(t),i=e.length,s=new Uint8Array(i*4);for(let o=0;o<i;++o){let a=e[o],l=2*Math.PI*a/i,c=new D(Math.cos(l),Math.sin(l),0).normalize();s[o*4]=(c.x*.5+.5)*255,s[o*4+1]=(c.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new Us(s,t,t);return r.wrapS=Pn,r.wrapT=Pn,r.needsUpdate=!0,r}function Xv(n){let t=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),e=t*t,i=Array(e).fill(0),s=Math.floor(t/2),r=t-1;for(let o=1;o<=e;){if(s===-1&&r===t?(r=t-2,s=0):(r===t&&(r=0),s<0&&(s=t-1)),i[s*t+r]!==0){r-=2,s++;continue}else i[s*t+r]=o++;r++,s--}return i}var No={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:hu(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ht},cameraProjectionMatrixInverse:{value:new fe},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;
		
		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}
		
		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1    
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1    
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);
			
			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;
		
			denoised += w * neighborColor;
			totalWeight += w;
		}
		
		void main() {
			float depth = getDepth(vUv.xy);	
			vec3 viewNormal = getViewNormal(vUv);	
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);
		
			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}
		
			if (totalWeight > 0.) { 
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function hu(n,t,e){let i=qv(n,t,e),s="vec3[SAMPLES](";for(let r=0;r<n;r++){let o=i[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<n-1?",":")"}`}return s}function qv(n,t,e){let i=[];for(let s=0;s<n;s++){let r=2*Math.PI*t*s/n,o=Math.pow(s/(n-1),e);i.push(new D(Math.cos(r),Math.sin(r),o))}return i}var dl=class{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(t,e,i){return t[0]*e+t[1]*i}dot3(t,e,i,s){return t[0]*e+t[1]*i+t[2]*s}dot4(t,e,i,s,r){return t[0]*e+t[1]*i+t[2]*s+t[3]*r}noise(t,e){let i,s,r,o=.5*(Math.sqrt(3)-1),a=(t+e)*o,l=Math.floor(t+a),c=Math.floor(e+a),h=(3-Math.sqrt(3))/6,u=(l+c)*h,d=l-u,f=c-u,m=t-d,v=e-f,g,p;m>v?(g=1,p=0):(g=0,p=1);let _=m-g+h,y=v-p+h,x=m-1+2*h,A=v-1+2*h,b=l&255,R=c&255,P=this.perm[b+this.perm[R]]%12,E=this.perm[b+g+this.perm[R+p]]%12,S=this.perm[b+1+this.perm[R+1]]%12,L=.5-m*m-v*v;L<0?i=0:(L*=L,i=L*L*this.dot(this.grad3[P],m,v));let O=.5-_*_-y*y;O<0?s=0:(O*=O,s=O*O*this.dot(this.grad3[E],_,y));let T=.5-x*x-A*A;return T<0?r=0:(T*=T,r=T*T*this.dot(this.grad3[S],x,A)),70*(i+s+r)}noise3d(t,e,i){let s,r,o,a,c=(t+e+i)*.3333333333333333,h=Math.floor(t+c),u=Math.floor(e+c),d=Math.floor(i+c),f=1/6,m=(h+u+d)*f,v=h-m,g=u-m,p=d-m,_=t-v,y=e-g,x=i-p,A,b,R,P,E,S;_>=y?y>=x?(A=1,b=0,R=0,P=1,E=1,S=0):_>=x?(A=1,b=0,R=0,P=1,E=0,S=1):(A=0,b=0,R=1,P=1,E=0,S=1):y<x?(A=0,b=0,R=1,P=0,E=1,S=1):_<x?(A=0,b=1,R=0,P=0,E=1,S=1):(A=0,b=1,R=0,P=1,E=1,S=0);let L=_-A+f,O=y-b+f,T=x-R+f,I=_-P+2*f,z=y-E+2*f,F=x-S+2*f,H=_-1+3*f,B=y-1+3*f,K=x-1+3*f,nt=h&255,pt=u&255,bt=d&255,qt=this.perm[nt+this.perm[pt+this.perm[bt]]]%12,q=this.perm[nt+A+this.perm[pt+b+this.perm[bt+R]]]%12,at=this.perm[nt+P+this.perm[pt+E+this.perm[bt+S]]]%12,yt=this.perm[nt+1+this.perm[pt+1+this.perm[bt+1]]]%12,ut=.6-_*_-y*y-x*x;ut<0?s=0:(ut*=ut,s=ut*ut*this.dot3(this.grad3[qt],_,y,x));let St=.6-L*L-O*O-T*T;St<0?r=0:(St*=St,r=St*St*this.dot3(this.grad3[q],L,O,T));let W=.6-I*I-z*z-F*F;W<0?o=0:(W*=W,o=W*W*this.dot3(this.grad3[at],I,z,F));let J=.6-H*H-B*B-K*K;return J<0?a=0:(J*=J,a=J*J*this.dot3(this.grad3[yt],H,B,K)),32*(s+r+o+a)}noise4d(t,e,i,s){let r=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,h,u,d,f,m,v=(t+e+i+s)*l,g=Math.floor(t+v),p=Math.floor(e+v),_=Math.floor(i+v),y=Math.floor(s+v),x=(g+p+_+y)*c,A=g-x,b=p-x,R=_-x,P=y-x,E=t-A,S=e-b,L=i-R,O=s-P,T=E>S?32:0,I=E>L?16:0,z=S>L?8:0,F=E>O?4:0,H=S>O?2:0,B=L>O?1:0,K=T+I+z+F+H+B,nt=o[K][0]>=3?1:0,pt=o[K][1]>=3?1:0,bt=o[K][2]>=3?1:0,qt=o[K][3]>=3?1:0,q=o[K][0]>=2?1:0,at=o[K][1]>=2?1:0,yt=o[K][2]>=2?1:0,ut=o[K][3]>=2?1:0,St=o[K][0]>=1?1:0,W=o[K][1]>=1?1:0,J=o[K][2]>=1?1:0,dt=o[K][3]>=1?1:0,Z=E-nt+c,k=S-pt+c,N=L-bt+c,_t=O-qt+c,ct=E-q+2*c,Pt=S-at+2*c,rt=L-yt+2*c,Et=O-ut+2*c,Mt=E-St+3*c,U=S-W+3*c,w=L-J+3*c,G=O-dt+3*c,j=E-1+4*c,lt=S-1+4*c,it=L-1+4*c,kt=O-1+4*c,wt=g&255,Lt=p&255,ne=_&255,vt=y&255,Ut=a[wt+a[Lt+a[ne+a[vt]]]]%32,Ht=a[wt+nt+a[Lt+pt+a[ne+bt+a[vt+qt]]]]%32,Zt=a[wt+q+a[Lt+at+a[ne+yt+a[vt+ut]]]]%32,Bt=a[wt+St+a[Lt+W+a[ne+J+a[vt+dt]]]]%32,ce=a[wt+1+a[Lt+1+a[ne+1+a[vt+1]]]]%32,Yt=.6-E*E-S*S-L*L-O*O;Yt<0?h=0:(Yt*=Yt,h=Yt*Yt*this.dot4(r[Ut],E,S,L,O));let me=.6-Z*Z-k*k-N*N-_t*_t;me<0?u=0:(me*=me,u=me*me*this.dot4(r[Ht],Z,k,N,_t));let X=.6-ct*ct-Pt*Pt-rt*rt-Et*Et;X<0?d=0:(X*=X,d=X*X*this.dot4(r[Zt],ct,Pt,rt,Et));let Rt=.6-Mt*Mt-U*U-w*w-G*G;Rt<0?f=0:(Rt*=Rt,f=Rt*Rt*this.dot4(r[Bt],Mt,U,w,G));let st=.6-j*j-lt*lt-it*it-kt*kt;return st<0?m=0:(st*=st,m=st*st*this.dot4(r[ce],j,lt,it,kt)),27*(h+u+d+f+m)}};var Oo=class n extends wn{constructor(t,e,i,s,r,o,a){super(),this.width=i!==void 0?i:512,this.height=s!==void 0?s:512,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=zf(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new qe(this.width,this.height,{type:un}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new De({defines:Object.assign({},Do.defines),uniforms:Sn.clone(Do.uniforms),vertexShader:Do.vertexShader,fragmentShader:Do.fragmentShader,blending:sn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Ka,this.normalMaterial.blending=sn,this.pdMaterial=new De({defines:Object.assign({},No.defines),uniforms:Sn.clone(No.uniforms),vertexShader:No.vertexShader,fragmentShader:No.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new De({defines:Object.assign({},Uo.defines),uniforms:Sn.clone(Uo.uniforms),vertexShader:Uo.vertexShader,fragmentShader:Uo.fragmentShader,blending:sn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new De({uniforms:Sn.clone(ms.uniforms),vertexShader:ms.vertexShader,fragmentShader:ms.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:nl,blendDst:zr,blendEquation:Gn,blendSrcAlpha:el,blendDstAlpha:zr,blendEquationAlpha:Gn}),this.blendMaterial=new De({uniforms:Sn.clone(ul.uniforms),vertexShader:ul.vertexShader,fragmentShader:ul.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Wh,blendSrc:nl,blendDst:zr,blendEquation:Gn,blendSrcAlpha:el,blendDstAlpha:zr,blendEquationAlpha:Gn}),this.fsQuad=new Ti(null),this.originalClearColor=new Dt,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){t!==void 0?(this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1):(this.depthTexture=new Pr,this.depthTexture.format=as,this.depthTexture.type=os,this.normalRenderTarget=new qe(this.width,this.height,{minFilter:_n,magFilter:_n,type:un,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let i=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=hu(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,i){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case n.OUTPUT.Off:break;case n.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=sn,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case n.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=sn,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case n.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=sn,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case n.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case n.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=sn,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case n.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=sn,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(t,e,i,s,r){t.getClearColor(this.originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.fsQuad.material=e,this.fsQuad.render(t),t.autoClear=a,t.setClearColor(this.originalClearColor),t.setClearAlpha(o)}renderOverride(t,e,i,s,r){t.getClearColor(this.originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,s=e.clearColor||s,r=e.clearAlpha||r,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=a,t.setClearColor(this.originalClearColor),t.setClearAlpha(o)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(i){e.set(i,i.visible),(i.isPoints||i.isLine)&&(i.visible=!1)})}restoreVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(i){let s=e.get(i);i.visible=s}),e.clear()}generateNoise(t=64){let e=new dl,i=t*t*4,s=new Uint8Array(i);for(let o=0;o<t;o++)for(let a=0;a<t;a++){let l=o,c=a;s[(o*t+a)*4]=(e.noise(l,c)*.5+.5)*255,s[(o*t+a)*4+1]=(e.noise(l+t,c)*.5+.5)*255,s[(o*t+a)*4+2]=(e.noise(l,c+t)*.5+.5)*255,s[(o*t+a)*4+3]=(e.noise(l+t,c+t)*.5+.5)*255}let r=new Us(s,t,t,Fn,ai);return r.wrapS=Pn,r.wrapT=Pn,r.needsUpdate=!0,r}};Oo.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var Fo=class n extends ot{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new Ze;let i=this,s=e.color!==void 0?new Dt(e.color):new Dt(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,l=e.shader||n.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,h=new oi,u=new D,d=new D,f=new D,m=new fe,v=new D(0,0,-1),g=new Se,p=new D,_=new D,y=new Se,x=new fe,A=this.camera,b=new qe(r,o,{samples:c,type:un}),R=new De({name:l.name!==void 0?l.name:"unspecified",uniforms:Sn.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});R.uniforms.tDiffuse.value=b.texture,R.uniforms.color.value=s,R.uniforms.textureMatrix.value=x,this.material=R,this.onBeforeRender=function(P,E,S){if(d.setFromMatrixPosition(i.matrixWorld),f.setFromMatrixPosition(S.matrixWorld),m.extractRotation(i.matrixWorld),u.set(0,0,1),u.applyMatrix4(m),p.subVectors(d,f),p.dot(u)>0)return;p.reflect(u).negate(),p.add(d),m.extractRotation(S.matrixWorld),v.set(0,0,-1),v.applyMatrix4(m),v.add(f),_.subVectors(d,v),_.reflect(u).negate(),_.add(d),A.position.copy(p),A.up.set(0,1,0),A.up.applyMatrix4(m),A.up.reflect(u),A.lookAt(_),A.far=S.far,A.updateMatrixWorld(),A.projectionMatrix.copy(S.projectionMatrix),x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(A.projectionMatrix),x.multiply(A.matrixWorldInverse),x.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(A.matrixWorldInverse),g.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let L=A.projectionMatrix;y.x=(Math.sign(g.x)+L.elements[8])/L.elements[0],y.y=(Math.sign(g.y)+L.elements[9])/L.elements[5],y.z=-1,y.w=(1+L.elements[10])/L.elements[14],g.multiplyScalar(2/g.dot(y)),L.elements[2]=g.x,L.elements[6]=g.y,L.elements[10]=g.z+1-a,L.elements[14]=g.w,i.visible=!1;let O=P.getRenderTarget(),T=P.xr.enabled,I=P.shadowMap.autoUpdate;P.xr.enabled=!1,P.shadowMap.autoUpdate=!1,P.setRenderTarget(b),P.state.buffers.depth.setMask(!0),P.autoClear===!1&&P.clear(),P.render(E,A),P.xr.enabled=T,P.shadowMap.autoUpdate=I,P.setRenderTarget(O);let z=S.viewport;z!==void 0&&P.state.viewport(z),i.visible=!0},this.getRenderTarget=function(){return b},this.dispose=function(){b.dispose(),i.material.dispose()}}};Fo.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var Bf="pl_chips";var Kt=(n,t,e)=>{let i=document.createElement(n);return t&&(i.className=t),e!=null&&(i.textContent=e),i},Zn=n=>n.toLocaleString("en-GB");function kf(n,t){let e=+(localStorage.getItem(Bf)||1e4);e>=0||(e=1e4);let i=()=>{try{localStorage.setItem(Bf,String(e))}catch{}a.textContent=Zn(e),l.hidden=e>=100};n.textContent="";let s=Kt("div","cz-head"),r=Kt("div","cz-title");r.append(Kt("small",null,"THE SMOKERS' LOUNGE"),Kt("b",null,"Paragi Casino"));let o=Kt("div","cz-bal");o.append(Kt("small",null,"PLAY CHIPS"));let a=Kt("b");o.append(a);let l=Kt("button","cz-btn ghost","Top up to 10,000");l.type="button",l.addEventListener("click",()=>{e=1e4,i()});let c=Kt("button","cz-x","Stand up \xD7");c.type="button",c.addEventListener("click",t),s.append(r,o,l,c);let h=Kt("div","cz-tabs"),u=Kt("div","cz-body"),d=Kt("p","cz-note","Play chips only, just for fun. No real money, nothing leaves this browser.");n.append(s,h,u,d);let f={blackjack:A,roulette:b},m=null,v=R=>{m=R,h.querySelectorAll("button").forEach(P=>P.classList.toggle("on",P.dataset.k===R)),u.textContent="",f[R](u)};[["blackjack","\u2660 Blackjack"],["roulette","\u25C9 Roulette"]].forEach(([R,P])=>{let E=Kt("button","cz-tab",P);E.type="button",E.dataset.k=R,E.addEventListener("click",()=>v(R)),h.append(E)});let g=[100,500,1e3,5e3],p=R=>R>=1e3?R/1e3+"k":String(R),_=R=>R>=5e3?5e3:R>=1e3?1e3:R>=500?500:100;function y(R,P,E){let S=Kt("div","cz-bet"),L=100,O=Kt("b","cz-betv");S.append(Kt("small",null,"ON THE TABLE"),O);let T=Kt("div","cz-rack");g.forEach(K=>{let nt=Kt("button","cz-chip",p(K));nt.type="button",nt.dataset.v=K,nt.setAttribute("aria-label","Chip "+Zn(K)+": drag onto the table, or tap to pick"),T.append(nt),H(nt,K)});let I=Kt("button","cz-btn ghost sm","Clear bets");I.type="button",I.addEventListener("click",()=>E());let z=Kt("small","cz-tip","Drag a chip onto the table");S.append(T,I,z);let F=K=>{L=K,T.querySelectorAll(".cz-chip").forEach(nt=>nt.classList.toggle("on",+nt.dataset.v===K))};F(100);function H(K,nt){K.addEventListener("pointerdown",pt=>{if(pt.button>0)return;pt.preventDefault();let bt=pt.clientX,qt=pt.clientY,q=null,at=null,yt=St=>{if(!q&&Math.hypot(St.clientX-bt,St.clientY-qt)<6)return;q||(q=Kt("div","cz-chip cz-ghost",p(nt)),q.dataset.v=nt,document.body.append(q),n.classList.add("dragging")),q.style.transform=`translate(${St.clientX-26}px, ${St.clientY-26}px)`;let W=n.getBoundingClientRect();St.clientY<W.top+60?n.scrollTop-=14:St.clientY>W.bottom-60&&(n.scrollTop+=14);let J=document.elementFromPoint(St.clientX,St.clientY),dt=J&&J.closest("[data-drop]");dt!==at&&(at&&at.classList.remove("hot"),at=dt,at&&at.classList.add("hot"))},ut=St=>{if(window.removeEventListener("pointermove",yt),window.removeEventListener("pointerup",ut),window.removeEventListener("pointercancel",ut),n.classList.remove("dragging"),at&&at.classList.remove("hot"),!q){F(nt);return}q.remove(),at&&St.type==="pointerup"&&P(at.dataset.drop,nt)};window.addEventListener("pointermove",yt),window.addEventListener("pointerup",ut),window.addEventListener("pointercancel",ut)})}let B=()=>{O.textContent=Zn(R())};return B(),{el:S,sel:()=>L,refresh:B}}function x(R,P){let E=R.querySelector(".cz-stack");if(!P){E&&E.remove();return}E||(E=Kt("span","cz-stack"),R.append(E)),E.textContent="";let S=P,L=0,O=[];[5e3,1e3,500,100].forEach(I=>{for(;S>=I&&L<6;)O.push(I),S-=I,L++}),O.reverse().forEach((I,z)=>{let F=Kt("i","cz-mini");F.dataset.v=_(I),F.style.setProperty("--k",z),E.append(F)});let T=Kt("b",null,P>=1e3?(P/1e3).toFixed(P%1e3?1:0)+"k":String(P));E.append(T)}function A(R){let P=["\u2660","\u2665","\u2666","\u2663"],E=["A","2","3","4","5","6","7","8","9","10","J","Q","K"],S=[],L=[],O=[],T=0,I=!1,z=!1,F=()=>{S=[];for(let G=0;G<6;G++)for(let j of P)for(let lt of E)S.push({r:lt,s:j});for(let G=S.length-1;G>0;G--){let j=Math.floor(Math.random()*(G+1));[S[G],S[j]]=[S[j],S[G]]}},H=()=>(S.length<60&&F(),S.pop()),B=G=>{let j=0,lt=0;for(G.forEach(it=>{j+=it.r==="A"?11:"JQK".includes(it.r)?10:+it.r,it.r==="A"&&lt++});j>21&&lt;)j-=10,lt--;return j},K=Kt("div","cz-felt bj"),nt=Kt("div","cz-row"),pt=Kt("div","cz-row"),bt=Kt("div","cz-lab"),qt=Kt("div","cz-lab"),q=Kt("div","cz-msg","Drag chips onto the betting spot, then deal."),at=Kt("div","cz-spot");at.dataset.drop="bj",at.append(Kt("small",null,"BET HERE")),K.append(bt,nt,q,pt,qt,at);let yt=0,ut=G=>{if(I){q.textContent="Wait for this hand to finish.";return}if(yt+G>e){q.textContent="Not enough chips for that.";return}yt+=G,x(at,yt),St.refresh(),(!O.length||!I)&&(q.textContent="Bet "+Zn(yt)+". Deal when ready.")};at.addEventListener("click",()=>ut(St.sel()));let St=y(()=>I?T:yt,(G,j)=>ut(j),()=>{I||(yt=0,x(at,0),St.refresh(),q.textContent="Drag chips onto the betting spot, then deal.")}),W=Kt("div","cz-act"),J=(G,j,lt)=>{let it=Kt("button","cz-btn "+(lt||""),G);return it.type="button",it.addEventListener("click",j),W.append(it),it},dt=J("Deal",Pt,"gold"),Z=J("Hit",rt),k=J("Stand",Mt),N=J("Double down",Et);R.append(K,St.el,W);let _t=(G,j)=>{let lt=Kt("div","cz-card"+(j?" back":"")+(G&&(G.s==="\u2665"||G.s==="\u2666")?" red":""));return j||lt.append(Kt("i",null,G.r),Kt("b",null,G.s),Kt("em",null,G.r)),lt};function ct(G){nt.textContent="",pt.textContent="",L.forEach((j,lt)=>nt.append(_t(j,!G&&lt===1&&I))),O.forEach(j=>pt.append(_t(j))),bt.textContent=L.length?"DEALER "+B(G||!I?L:[L[0]]):"DEALER",qt.textContent=O.length?"YOU "+B(O)+(T?" \xB7 BET "+Zn(T):""):"YOU",St.refresh(),dt.disabled=I,Z.disabled=k.disabled=!I,N.disabled=!I||O.length!==2||e<T}function Pt(){if(yt>e&&(yt=0,x(at,0)),T=yt,T<=0){q.textContent=e<100?"Out of chips. Top up to keep playing.":"Drag a chip onto the betting spot first.";return}e-=T,i(),z=!1,L=[H(),H()],O=[H(),H()],I=!0,q.textContent="Hit or stand?";let G=B(O)===21,j=B(L)===21;if(G||j){I=!1,G&&j?(e+=T,q.textContent="Both blackjack. Push."):G?(e+=Math.floor(T*2.5),q.textContent="Blackjack! Paid 3 to 2: +"+Zn(Math.floor(T*1.5))):q.textContent="Dealer has blackjack.",i(),U(),ct(!0);return}ct(!1)}function rt(){if(O.push(H()),B(O)>21){I=!1,q.textContent="Bust. "+B(O)+".",U(),ct(!0);return}if(B(O)===21)return Mt();ct(!1)}function Et(){if(!(e<T)){if(e-=T,T*=2,x(at,T),z=!0,i(),O.push(H()),B(O)>21){I=!1,q.textContent="Bust on the double.",U(),ct(!0);return}Mt()}}function Mt(){I=!1,ct(!0);let G=0,j=()=>{if(B(L)<17){L.push(H()),ct(!0),G++,setTimeout(j,450);return}w()};setTimeout(j,450)}function U(){yt=Math.min(z?T/2:T,e),yt=Math.floor(yt/100)*100,x(at,yt)}function w(){let G=B(O),j=B(L);j>21||G>j?(e+=T*2,q.textContent=(j>21?"Dealer busts. ":"")+"You win +"+Zn(T)+(z?" (doubled)":"")+".",q.className="cz-msg win"):G===j?(e+=T,q.textContent="Push. Bet back.",q.className="cz-msg"):(q.textContent="Dealer wins with "+j+".",q.className="cz-msg lose"),i(),U(),ct(!0),setTimeout(()=>{q.className="cz-msg"},1800)}F(),ct(!0)}function b(R){let P=[0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26],E=new Set([1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36]),S=rt=>rt===0?"green":E.has(rt)?"red":"black",L=Kt("div","cz-felt rl"),O=Kt("canvas","cz-wheel");O.width=O.height=520;let T=Kt("div","cz-msg","Drag chips onto the layout, then spin."),I=Kt("div","cz-wl");I.append(O,T);let z=Kt("div","cz-grid"),F=new Map,H=null,B=!1,K=new Map,nt=()=>{let rt=0;return F.forEach(Et=>{rt+=Et}),rt},pt=rt=>typeof rt=="number"?String(rt):{red:"Red",black:"Black",odd:"Odd",even:"Even",low:"1 to 18",high:"19 to 36"}[rt],bt=()=>{K.forEach((Et,Mt)=>x(Et,F.get(Mt)||0));let rt=F.size;ut.textContent=rt?rt+(rt===1?" BET \xB7 ":" BETS \xB7 ")+Zn(nt()):"NO BETS YET",St&&St.refresh()},qt=(rt,Et)=>{if(B)return;let Mt=/^\d+$/.test(rt)?+rt:rt;if(nt()+Et>e){T.textContent="Not enough chips for that.";return}F.set(Mt,(F.get(Mt)||0)+Et),T.textContent=Zn(Et)+" on "+pt(Mt)+".",T.className="cz-msg",bt()},q=(rt,Et,Mt,U)=>{let w=Kt("button",Et,Mt);w.type="button",w.dataset.drop=String(rt),w.addEventListener("click",()=>qt(String(rt),St.sel())),U.append(w),K.set(rt,w)};q(0,"cz-n green","0",z);for(let rt=1;rt<=36;rt++)q(rt,"cz-n "+S(rt),String(rt),z);let at=Kt("div","cz-outs");[["red","Red"],["black","Black"],["odd","Odd"],["even","Even"],["low","1 to 18"],["high","19 to 36"]].forEach(([rt,Et])=>q(rt,"cz-o "+rt,Et,at)),z.append(at);let yt=Kt("div","cz-wr"),ut=Kt("div","cz-sel","NO BETS YET");yt.append(z,ut),L.append(I,yt);let St=y(nt,qt,()=>{B||(F.clear(),bt(),T.textContent="Bets cleared.")}),W=Kt("div","cz-act"),J=Kt("button","cz-btn gold","Spin");J.type="button",W.append(J);let dt=Kt("button","cz-btn","Same again");dt.type="button",dt.disabled=!0,W.append(dt),dt.addEventListener("click",()=>{if(B||!H)return;let rt=0;if(H.forEach(Et=>{rt+=Et}),rt>e){T.textContent="Not enough chips to repeat that.";return}F.clear(),H.forEach((Et,Mt)=>F.set(Mt,Et)),bt()});let Z=Kt("div","cz-hist");W.append(Z),R.append(L,St.el,W);let k=O.getContext("2d"),N=0,_t=0,ct=205;function Pt(){k.clearRect(0,0,520,520),k.save(),k.translate(260,260),k.fillStyle="#2a170c",k.beginPath(),k.arc(0,0,258,0,7),k.fill(),k.strokeStyle="#d6b16a",k.lineWidth=6,k.stroke(),k.rotate(N);let Et=Math.PI*2/37;P.forEach((Mt,U)=>{let w=U*Et-Math.PI/2-Et/2;k.beginPath(),k.moveTo(0,0),k.arc(0,0,236,w,w+Et),k.closePath(),k.fillStyle=Mt===0?"#0e6b3a":E.has(Mt)?"#a3121e":"#111",k.fill(),k.strokeStyle="rgba(214,177,106,.7)",k.lineWidth=1.5,k.stroke(),k.save(),k.rotate(w+Et/2+Math.PI/2),k.fillStyle="#f3e7cf",k.font="600 18px Inter, sans-serif",k.textAlign="center",k.fillText(String(Mt),0,-210),k.restore()}),k.fillStyle="#1b100a",k.beginPath(),k.arc(0,0,150,0,7),k.fill(),k.strokeStyle="#d6b16a",k.lineWidth=3,k.stroke();for(let Mt=0;Mt<8;Mt++)k.save(),k.rotate(Mt*Math.PI/4),k.fillStyle="#d6b16a",k.fillRect(-4,-140,8,100),k.restore();k.beginPath(),k.arc(0,0,30,0,7),k.fillStyle="#d6b16a",k.fill(),k.restore(),k.save(),k.translate(260,260),k.rotate(_t),k.beginPath(),k.arc(0,-ct,9,0,7),k.fillStyle="#fbfbf8",k.shadowColor="rgba(0,0,0,.6)",k.shadowBlur=6,k.fill(),k.restore()}Pt(),bt(),J.addEventListener("click",()=>{if(B)return;let rt=nt();if(rt<=0){T.textContent=e<100?"Out of chips. Top up to keep playing.":"Drag a chip onto the layout first.";return}if(rt>e){T.textContent="Not enough chips for those bets.";return}e-=rt,i(),B=!0,J.disabled=!0,T.textContent="No more bets\u2026",T.className="cz-msg";let Et=Math.floor(Math.random()*37),Mt=P.indexOf(Et),U=Math.PI*2/37,w=N,G=_t,j=5200,lt=performance.now(),it=w+Math.PI*2*3+Math.random(),wt=it+Mt*U;for(;wt>G-Math.PI*2*5;)wt-=Math.PI*2;let Lt=Ut=>1-Math.pow(1-Ut,3.2),ne=Ut=>{let Ht=Math.min(1,(Ut-lt)/j),Zt=Lt(Ht);N=w+(it-w)*Zt,_t=G+(wt-G)*Zt,ct=205-30*Math.max(0,(Ht-.55)/.45),Pt(),Ht<1?requestAnimationFrame(ne):vt()};requestAnimationFrame(ne);function vt(){let Ut=S(Et),Ht=0;F.forEach((ce,Yt)=>{let me=0;typeof Yt=="number"?me=Yt===Et?36:0:Et!==0&&(me=Yt===Ut||Yt==="odd"&&Et%2||Yt==="even"&&Et%2===0||Yt==="low"&&Et<=18||Yt==="high"&&Et>=19?2:0),Ht+=ce*me}),e+=Ht,i();let Zt=Ht-rt;T.textContent=Et+" "+Ut.toUpperCase()+(Zt>0?" \xB7 You win +"+Zn(Zt):Ht?" \xB7 Back "+Zn(Ht)+" of "+Zn(rt):" \xB7 House wins"),T.className="cz-msg "+(Zt>0?"win":"lose"),K.forEach((ce,Yt)=>ce.classList.toggle("won",Yt===Et)),H=new Map(F),F.clear(),bt(),dt.disabled=!1;let Bt=Kt("span","cz-h "+Ut,String(Et));for(Z.prepend(Bt);Z.children.length>10;)Z.lastChild.remove();B=!1,J.disabled=!1}})}return i(),{show:v,open(R){n.classList.add("on"),n.setAttribute("aria-hidden","false"),v(R||m||"blackjack")},close(){n.classList.remove("on"),n.setAttribute("aria-hidden","true")}}}var Jn={char:[["threepiece","Three-piece suit"],["suit","Suit"],["coat","Long coat"],["uniform","Captain's uniform"],["hoodie","Hoodie"],["tee","T-shirt"],["robot","Android"]],hairstyle:[["slick","Slicked back"],["short","Short"],["quiff","Quiff"],["buzz","Buzz cut"],["long","Long"],["bun","Bun"],["afro","Afro"],["bald","Bald"]],beard:[["none","Clean shaven"],["stubble","Stubble"],["beard","Full beard"],["goatee","Goatee"],["moustache","Moustache"]],hat:[["none","No hat"],["cap","Cap"],["capback","Cap, backwards"],["beanie","Beanie"],["captain","Captain's cap"],["headset","Headset"]],glasses:[["none","No glasses"],["round","Round"],["square","Square"],["shades","Sunglasses"]],tie:[["none","No tie"],["tie","Tie"],["bow","Bow tie"]],shoes:[["formal","Smart shoes"],["trainers","Trainers"],["boots","Boots"]],build:[[0,"Slim"],[1,"Regular"],[2,"Broad"]],height:[[0,"Shorter"],[1,"Average"],[2,"Taller"]]},pl=["#f1c9a5","#d9a47c","#b97a50","#8a5636","#5a3825","#ffe0c4","#e8b58e","#3e271a"],ml=["#17110d","#3a2716","#6b4423","#b98a4e","#cfd2d8","#7a2a1c","#e8d9a8","#8a8d94"],Gf=["#c9a25a","#d9dde6","#7fe0b4","#8fb4ff","#ff7a7a","#cbbcff","#f1cd86","#ff9fd0"],Wf=["#16161b","#1c2a4a","#2c2d33","#efebe2","#6b1e2a","#1f4a3a","#5a4632","#7a7f8c","#c9a25a","#ff9fd0","#8fb4ff","#f2f0ea"],Xf=["#16161b","#1c2a4a","#2e4466","#3a3a40","#5a4632","#c8b89a","#efebe2","#6b1e2a"],Ai=[{id:"chairman",name:"The Chairman",look:{char:"threepiece",top:"#16161b",legs:"#16161b",hairstyle:"slick",hair:0,beard:"none",hat:"none",glasses:"none",tie:"tie",shoes:"formal",skin:0,build:1,height:1,colour:"#c9a25a"}},{id:"trader",name:"The Trader",look:{char:"suit",top:"#1c2a4a",legs:"#1c2a4a",hairstyle:"quiff",hair:2,beard:"stubble",hat:"headset",glasses:"round",tie:"none",shoes:"formal",skin:2,build:1,height:1,colour:"#8fb4ff"}},{id:"strategist",name:"The Strategist",look:{char:"coat",top:"#2c2d33",legs:"#16161b",hairstyle:"quiff",hair:4,beard:"beard",hat:"none",glasses:"square",tie:"none",shoes:"boots",skin:1,build:2,height:2,colour:"#cbbcff"}},{id:"captain",name:"The Captain",look:{char:"uniform",top:"#efebe2",legs:"#16213a",hairstyle:"short",hair:0,beard:"goatee",hat:"captain",glasses:"none",tie:"none",shoes:"formal",skin:3,build:1,height:1,colour:"#7fe0b4"}},{id:"android",name:"The Android",look:{char:"robot",top:"#cdd1d8",legs:"#b8bdc6",hairstyle:"bald",hair:0,beard:"none",hat:"none",glasses:"none",tie:"none",shoes:"boots",skin:0,build:1,height:2,colour:"#7fe0b4"}},{id:"analyst",name:"The Analyst",look:{char:"hoodie",top:"#ff9fd0",legs:"#2e4466",hairstyle:"long",hair:5,beard:"none",hat:"capback",glasses:"none",tie:"none",shoes:"trainers",skin:5,build:0,height:0,colour:"#ff9fd0"}}],fl={chairman:0,trader:1,strategist:2,captain:3,android:4,analyst:5};function Wr(n){n=n&&typeof n=="object"?n:{};let t=fl[n.char]!=null?{...Ai[fl[n.char]].look,skin:n.skin??0,colour:n.colour||Ai[fl[n.char]].look.colour,hair:n.hair??Ai[fl[n.char]].look.hair}:null,e={...Ai[0].look,...t||n};for(let[s,r]of Object.entries(Jn))r.some(([o])=>o===e[s])||(e[s]=Ai[0].look[s]);let i=/^#[0-9a-f]{6}$/i;return["colour","top","legs"].forEach(s=>{i.test(e[s]||"")||(e[s]=Ai[0].look[s]),e[s]=e[s].toLowerCase()}),e.skin=Math.max(0,Math.min(pl.length-1,e.skin|0)),e.hair=Math.max(0,Math.min(ml.length-1,e.hair|0)),e}function Yv(){let n=e=>e[Math.floor(Math.random()*e.length)],t={};for(let[e,i]of Object.entries(Jn))t[e]=n(i)[0];return t.char==="robot"&&Math.random()<.7&&(t.char="suit"),Wr({...t,skin:Math.floor(Math.random()*pl.length),hair:Math.floor(Math.random()*ml.length),top:n(Wf),legs:n(Xf),colour:n(Gf)})}var $v=(n,t)=>new ht(Math.max(0,n),t),uu=new Map;function Jt(n,t={}){let e=n+JSON.stringify(t);if(uu.has(e))return uu.get(e);let i=t.cloth?new Je({color:n,roughness:t.r??.78,metalness:0,sheen:.6,sheenRoughness:.55,sheenColor:new Dt(n).lerp(new Dt("#ffffff"),.35)}):new $e({color:n,roughness:t.r??.55,metalness:t.m??0,emissive:t.e?n:0,emissiveIntensity:t.e||0,transparent:t.a!=null,opacity:t.a??1});return t.ds&&(i.side=Xe),uu.set(e,i),i}var Wi=(n,t)=>new Dt(n).multiplyScalar(t).getStyle(),du=new Map;function Bn(n,t){return du.has(n)||du.set(n,t()),du.get(n)}function mu(n,t=28){return new qn(n.map(([e,i])=>$v(e,i)),t)}function gs(n,t,e){return Bn(`limb${n}|${t}|${e}`,()=>{let i=[];for(let r=6;r>=0;r--){let o=Math.PI/2*r/6;i.push([Math.cos(o)*t,-e-Math.sin(o)*t])}for(let r=0;r<=6;r++){let o=Math.PI/2*r/6;i.push([Math.cos(o)*n,Math.sin(o)*n])}return mu(i,20)})}var pe=new hn(1,32,22),fu=new hn(1,32,16,0,Math.PI*2,0,Math.PI*.56),Qe=new ve(1,1,1,28),wi=new we(1,1,1),pu=new Ie(1,.14,10,32),Hf=new Ie(1,.07,8,28,Math.PI);function gt(n,t,e,i,s,r,o=1,a=o,l=o){let c=new ot(n,t);return c.position.set(e,i,s),c.scale.set(o,a,l),c.castShadow=!0,c.receiveShadow=!0,r.add(c),c}function Vs(n,t=.006){let e=new ci;return n.forEach(([i,s],r)=>r?e.lineTo(i,s):e.moveTo(i,s)),e.closePath(),Bn("sh"+n.join()+t,()=>new ds(e,{depth:t,bevelEnabled:!1}))}var Vf={jacket:[[0,.8],[.168,.8],[.176,.9],[.158,1.03],[.168,1.17],[.19,1.31],[.2,1.4],[.18,1.46],[.11,1.5],[.05,1.52],[0,1.52]],slim:[[0,.83],[.158,.83],[.162,.94],[.148,1.05],[.16,1.18],[.184,1.31],[.196,1.4],[.176,1.46],[.1,1.5],[0,1.51]],coat:[[0,.46],[.235,.46],[.215,.7],[.19,.92],[.172,1.05],[.18,1.18],[.198,1.31],[.208,1.4],[.188,1.47],[.11,1.51],[0,1.52]],hoodie:[[0,.84],[.18,.84],[.19,.92],[.178,1.04],[.186,1.18],[.2,1.31],[.21,1.4],[.19,1.46],[.11,1.5],[0,1.51]],robot:[[0,.86],[.15,.86],[.16,.92],[.13,1.02],[.13,1.08],[.18,1.2],[.205,1.34],[.205,1.42],[.17,1.47],[.08,1.5],[0,1.5]]},Zv={threepiece:"jacket",suit:"jacket",uniform:"jacket",coat:"coat",hoodie:"hoodie",tee:"slim",robot:"robot"};function Xr(n){let t=Wr(n),e=t.char==="robot",i=t.colour,s=pl[t.skin],r=ml[t.hair],o=Jt("#c9ced6",{m:1,r:.18}),a=Jt("#1c1e24",{m:.6,r:.35}),l=Jt("#c9a25a",{m:.9,r:.28}),c=e?o:Jt(s,{r:.5}),h=e?Jt(t.top,{m:1,r:.2}):Jt(t.top,{cloth:!0,r:t.char==="uniform"?.6:.8}),u=e?Jt(t.legs,{m:1,r:.25}):Jt(t.legs,{cloth:!0}),d=Jt("#f2f0ea",{cloth:!0,r:.7}),f=Jt(Wi(t.top,.8),{cloth:!0}),m=Jt(i,{cloth:!0,r:.5}),v=Jt(r,{r:.7}),g=t.shoes==="trainers"?Jt("#ececec",{r:.6}):t.shoes==="boots"?Jt("#3a2617",{r:.45}):Jt("#0c0b0b",{r:.25,m:.2}),p=t.char==="threepiece"||t.char==="suit"||t.char==="uniform",_=new de,y=new de;_.add(y);let x=[.9,1,1.12][t.build];_.scale.setScalar([.94,1,1.06][t.height]),gt(pe,u,0,.9,0,y,.152*x,.085,.1*x);let A=[-1,1].map(T=>{let I=new de;I.position.set(T*.088*x,.9,0),y.add(I),gt(gs(.082,.06,.38),u,0,0,0,I,x,1,x);let z=new de;return z.position.set(0,-.42,0),I.add(z),gt(gs(.058,.043,.37),u,0,0,0,z,x,1,x),e&&(gt(pe,a,0,0,0,z,.06),gt(pu,Jt(i,{e:1.4}),0,-.2,0,z,.05,.05,.05).rotation.x=Math.PI/2),t.shoes==="boots"&&gt(gs(.052,.05,.1),g,0,-.33,0,z),gt(Bn("shoe",()=>new An(.105,.075,.26,3,.035)),g,0,-.44,.045,z),gt(wi,Jt(t.shoes==="trainers"?"#ffffff":"#0a0a0a",{r:.9}),0,-.476,.045,z,.107,.014,.262),t.shoes==="trainers"&&gt(wi,Jt(i,{r:.5}),T*.054,-.435,.04,z,.004,.03,.16),{hip:I,knee:z}}),b=.64,R=Zv[t.char];gt(Bn("t"+R,()=>mu(Vf[R])),h,0,0,0,y,x,1,b*x);let P=T=>(T*b+.002)*x,E=T=>T*x;if(t.char==="coat"&&(gt(Bn("tslim",()=>mu(Vf.slim)),Jt("#101013",{cloth:!0}),0,.02,.005,y,.97*x,1,.62*x),gt(Qe,Jt("#101013",{cloth:!0}),0,1.53,0,y,.068,.07,.066),[-1,1].forEach(T=>{let I=gt(Vs([[0,0],[.05,0],[.02,-.5],[0,-.5]],.01),f,E(T*.06),1.47,P(.21),y);T>0&&(I.scale.x=-1),I.rotation.z=T*.12})),(t.char==="threepiece"||t.char==="suit")&&(gt(Vs([[-.07,1.47],[.07,1.47],[0,1.25]]),t.char==="threepiece"?Jt(Wi(t.top,1.5),{cloth:!0}):d,0,0,P(.2)-.006,y),t.char==="threepiece"&&gt(Vs([[-.045,1.47],[.045,1.47],[0,1.36]]),d,0,0,P(.2)-.001,y),[-1,1].forEach(T=>{let I=gt(Vs([[0,0],[.03,0],[.012,-.24],[-.004,-.24]],.008),f,E(T*.072),1.47,P(.2)-.002,y);I.rotation.z=T*.3,T>0&&(I.scale.x=-1)}),[1.2,1.12].forEach(T=>gt(pe,a,0,T,P(.165)+.006,y,.01)),gt(Vs([[-.03,0],[.03,0],[.02,.03],[0,.018],[-.02,.03]]),Jt(i,{r:.4}),E(-.11),1.33,P(.2)+.004,y)),t.char==="uniform"&&(gt(wi,h,0,1.3,P(.2),y,.2,.34,.01),[-1,1].forEach(T=>{for(let I=0;I<3;I++)gt(pe,l,T*.055,1.36-I*.085,P(.2)+.01,y,.011)}),[-1,1].forEach(T=>{gt(Bn("ep",()=>new An(.11,.02,.1,2,.008)),l,E(T*.19),1.455,0,y).rotation.z=-T*.25;for(let I=0;I<5;I++)gt(Qe,l,E(T*(.15+I*.018)),1.43,.05-I*.008,y,.004,.04,.004)}),gt(Vs([[-.045,1.5],[.045,1.5],[0,1.43]]),d,0,0,P(.19),y),gt(wi,m,E(-.12),1.36,P(.2)+.004,y,.06,.025,.006),gt(wi,l,E(-.12),1.395,P(.2)+.004,y,.06,.01,.006)),t.char==="hoodie"&&(gt(Bn("hood",()=>new hn(1,28,18,0,Math.PI*2,Math.PI*.25,Math.PI*.5)),Jt(t.top,{cloth:!0,ds:!0}),0,1.47,-.085,y,.13*x,.1,.09).rotation.x=-.5,[-1,1].forEach(T=>gt(Qe,Jt("#f2f2f2",{r:.5}),T*.04,1.36,P(.2)+.01,y,.005,.15,.005)),gt(wi,Jt(Wi(t.top,.8),{cloth:!0}),0,1.07,P(.17)+.002,y,.2*x,.09,.01),gt(Qe,Jt(Wi(t.top,.85),{cloth:!0}),0,.86,0,y,.18*x,.04,.115*x)),t.char==="tee"&&(gt(Qe,h,0,1.5,0,y,.07,.03,.066),gt(pe,Jt(i,{cloth:!0}),E(-.1),1.33,P(.19),y,.025,.025,.004)),e&&(gt(Qe,a,0,1.05,0,y,.135,.07,.085),gt(Qe,Jt(i,{e:2.4}),0,1.3,P(.2)+.004,y,.045,.012,.045).rotation.x=Math.PI/2,gt(pu,Jt(i,{e:1.2}),0,1.3,P(.2)+.004,y,.06,.06,.06),[-1,1].forEach(T=>gt(wi,a,E(T*.1),1.2,P(.18),y,.005,.16,.01))),!e&&t.char!=="hoodie"&&t.char!=="coat"&&t.tie!=="none"&&(t.char==="threepiece"||t.char==="suit"||t.char==="tee"||t.char==="uniform")){let T=t.char==="tee"?P(.19)+.004:P(.2);t.tie==="tie"?(gt(Vs([[-.017,1.445],[.017,1.445],[.022,1.27],[0,1.24],[-.022,1.27]],.01),Jt(i,{r:.35,m:.1}),0,0,T,y),gt(pe,Jt(i,{r:.35}),0,1.448,T+.006,y,.02,.016,.012)):[-1,1].forEach(I=>gt(pe,Jt(i,{r:.35}),I*.022,1.45,T+.008,y,.024,.014,.01))}let S=t.char==="tee"?.14:1,L=[-1,1].map(T=>{let I=new de;I.position.set(E(T*.205),1.415,0),I.rotation.z=T*.07,y.add(I),gt(pe,h,0,-.005,0,I,.06*x,.058,.06*x),S<1?(gt(gs(.058,.054,.1),h,0,-.01,0,I,x,1,x),gt(gs(.05,.046,.27),c,0,-.01,0,I,x,1,x)):gt(gs(.056,.046,.27),h,0,-.01,0,I,x,1,x);let z=new de;z.position.set(0,-.3,0),I.add(z),gt(gs(.046,.037,.24),S<1?c:h,0,0,0,z,x,1,x),e&&gt(pe,a,0,0,0,z,.052),(p||t.char==="coat")&&gt(Qe,d,0,-.245,0,z,.039,.02,.039),t.char==="uniform"&&gt(Qe,l,0,-.215,0,z,.049,.012,.049),T<0&&!e&&gt(Qe,Jt(i,{m:.7,r:.3}),0,-.232,0,z,.04,.012,.04);let F=new de;return F.position.set(0,-.27,0),z.add(F),gt(pe,c,0,-.035,0,F,.034,.055,.021),gt(pe,c,0,-.02,.022,F,.012,.03,.012).rotation.x=.5,{sh:I,el:z}});gt(gs(.05,.052,.08),c,0,1.6,0,y),p&&gt(Qe,d,0,1.525,0,y,.066,.05,.062);let O=new de;if(O.position.set(0,1.685,0),O.scale.setScalar(1.1),y.add(O),e)gt(pe,o,0,.005,0,O,.108,.125,.115),gt(Bn("visor",()=>new hn(1,32,8,-Math.PI*.38,Math.PI*.76,Math.PI*.42,Math.PI*.14)),Jt(i,{e:2.6,ds:!0}),0,.01,0,O,.112,.128,.119),[-1,1].forEach(T=>gt(Qe,a,T*.11,0,0,O,.03,.02,.03).rotation.z=Math.PI/2),gt(Qe,o,0,.14,-.02,O,.004,.05,.004),gt(pe,Jt(i,{e:2}),0,.17,-.02,O,.012);else{gt(pe,c,0,.008,0,O,.1,.118,.108),gt(pe,c,0,-.036,.008,O,.078,.07,.082),[-1,1].forEach(F=>{gt(pe,Jt("#f6f3ee",{r:.3}),F*.036,.006,.088,O,.016,.011,.01),gt(pe,Jt(["#3b2416","#2a3b52","#2f4a2c"][t.skin%3],{r:.2}),F*.036,.006,.097,O,.0085),gt(pe,Jt("#050505",{r:.1}),F*.036,.006,.1035,O,.0042),gt(wi,v,F*.037,.03,.097,O,.034,.007,.01).rotation.z=-F*.12,gt(pe,c,F*.1,-.002,-.004,O,.013,.028,.02)}),gt(pe,c,0,-.018,.104,O,.015,.024,.018),gt(pe,Jt(Wi(s,.7),{r:.45}),0,-.052,.093,O,.022,.006,.008),t.beard==="stubble"&&gt(pe,Jt(r,{r:.9,a:.35}),0,-.04,.012,O,.081,.072,.085),t.beard==="beard"&&(gt(pe,v,0,-.05,.01,O,.084,.075,.088),gt(pe,Jt(Wi(s,.7),{r:.45}),0,-.052,.099,O,.022,.006,.006)),t.beard==="goatee"&&gt(pe,v,0,-.086,.07,O,.026,.028,.022),(t.beard==="beard"||t.beard==="goatee"||t.beard==="moustache")&&gt(Bn("stache",()=>new An(1,1,1,2,.3)),v,0,-.039,.1,O,.044,.01,.014);let T=t.hat==="cap"||t.hat==="capback"||t.hat==="beanie"||t.hat==="captain",I=(F,H,B,K,nt=.014,pt=-.006)=>{let bt=gt(fu,v,0,nt,pt,O,F,H,B);return bt.rotation.x=K,bt},z=T&&(t.hairstyle==="afro"||t.hairstyle==="bun"||t.hairstyle==="quiff"||t.hairstyle==="slick")?"short":t.hairstyle;z==="buzz"&&I(.102,.11,.11,-.3),z==="short"&&(I(.106,.114,.114,-.3),T||gt(pe,v,.015,.085,.05,O,.07,.025,.05)),z==="slick"&&(I(.106,.118,.114,-.5),gt(pe,v,0,.045,-.03,O,.103,.09,.1),gt(pe,v,-.025,.088,.04,O,.078,.03,.055).rotation.z=.2),z==="quiff"&&(I(.106,.116,.114,-.34),gt(pe,v,0,.07,.02,O,.1,.06,.1),gt(pe,v,.02,.1,.06,O,.07,.04,.05)),z==="long"&&(I(.108,.118,.116,-.3),gt(pe,v,0,-.06,-.05,O,.108,.16,.075),[-1,1].forEach(F=>gt(pe,v,F*.088,-.03,-.005,O,.03,.1,.06))),z==="bun"&&(I(.106,.116,.114,-.3),gt(pe,v,0,.1,-.07,O,.045)),z==="afro"&&(gt(pe,v,0,.06,-.045,O,.14,.13,.125),[-1,1].forEach(F=>gt(pe,v,F*.085,0,-.03,O,.05,.08,.07)))}if(t.hat==="cap"||t.hat==="capback"){let T=t.hat==="capback";gt(fu,Jt(Wi(t.top,1),{cloth:!0}),0,.03,-.004,O,.112,.1,.118).rotation.x=-.15,gt(Bn("brim",()=>new ve(1,1,1,24,1,!1,-Math.PI/2.4,Math.PI/1.2)),Jt(Wi(t.top,1),{cloth:!0,ds:!0}),0,.045,T?-.06:.06,O,.1,.008,.12).rotation.set(T?-.15:.15,T?Math.PI:0,0),gt(pe,Jt(i,{r:.4}),0,.132,-.004,O,.012)}if(t.hat==="beanie"){let T=gt(fu,Jt(i,{cloth:!0}),0,.02,-.004,O,.116,.13,.122);T.rotation.x=-.2,gt(Qe,Jt(Wi(i,.8),{cloth:!0}),0,.035,-.004,O,.118,.03,.124)}if(t.hat==="captain"&&(gt(Qe,Jt("#141c33",{cloth:!0}),0,.1,-.008,O,.125,.06,.13),gt(Qe,Jt("#ffffff",{r:.5}),0,.135,-.008,O,.13,.012,.135),gt(Qe,l,0,.078,-.008,O,.127,.016,.132),gt(pe,l,0,.1,.118,O,.018,.018,.006),gt(Bn("visor2",()=>new ve(1,1,1,24,1,!1,-Math.PI/3.2,Math.PI/1.6)),Jt("#0b0b0d",{r:.2,m:.3,ds:!0}),0,.075,.035,O,.115,.006,.1).rotation.x=.3),t.hat==="headset"){gt(Hf,a,0,0,-.01,O,.114,.125,.12),[-1,1].forEach(I=>gt(Qe,a,I*.112,-.005,0,O,.03,.02,.03).rotation.z=Math.PI/2);let T=gt(Qe,a,-.09,-.045,.06,O,.004,.1,.004);T.rotation.x=1.2,T.rotation.z=.55,gt(pe,Jt(i,{e:.8}),-.05,-.06,.1,O,.012)}if(t.char==="hoodie"&&t.hat!=="headset"){let T=gt(Hf,a,0,1.53,-.01,y,.085,.07,.085);T.rotation.x=Math.PI/2+.35,T.rotation.z=Math.PI,[-1,1].forEach(I=>gt(Qe,Jt("#26272d",{m:.3,r:.4}),I*.085,1.53,.02,y,.032,.022,.032).rotation.z=Math.PI/2)}if(!e&&t.glasses!=="none"){let T=Jt(t.glasses==="shades"?"#0d0d0f":"#121212",{m:.6,r:.3});[-1,1].forEach(I=>{if(t.glasses==="round"&&gt(pu,T,I*.036,.006,.108,O,.022,.018,.02),t.glasses==="square"){let z=gt(Bn("sq",()=>new Ie(1,.12,4,4)),T,I*.036,.006,.108,O,.028,.022,.02);z.rotation.z=Math.PI/4}t.glasses==="shades"&&gt(Bn("lens",()=>new An(1,1,1,2,.25)),Jt("#08080a",{m:.8,r:.1}),I*.037,.006,.108,O,.036,.024,.006),gt(wi,T,I*.075,.01,.06,O,.004,.004,.08)}),gt(wi,T,0,.01,.108,O,.016,.003,.003)}return _.userData={legs:A,arms:L,body:y,head:O,phase:Math.random()*6},_}function zo(n,t,e){let{legs:i,arms:s,body:r,head:o}=n.userData,a=n.userData.phase,l=e*6.5+a,c=t==="walk"?Math.sin(l)*.5:0;if(o.rotation.y=t==="walk"?0:Math.sin(e*.4+a)*.25,o.rotation.x=t==="sit"?.08:Math.sin(e*.7+a)*.03,t==="sit"){r.position.y=-.4,i.forEach(h=>{h.hip.rotation.x=-Math.PI/2,h.knee.rotation.x=Math.PI/2}),s.forEach((h,u)=>{h.sh.rotation.x=-.45,h.el.rotation.x=-1.05,h.sh.rotation.z=(u?1:-1)*.14});return}r.position.y=t==="walk"?Math.abs(Math.cos(l))*.025:Math.sin(e*1.4+a)*.004,i[0].hip.rotation.x=c,i[1].hip.rotation.x=-c,i.forEach(h=>{h.knee.rotation.x=t==="walk"?Math.max(0,-h.hip.rotation.x)*1.1+.05:.02}),s[0].sh.rotation.x=-c*.65,s[1].sh.rotation.x=c*.65,s.forEach((h,u)=>{h.el.rotation.x=t==="walk"?-.25:-.08,h.sh.rotation.z=(u?1:-1)*.07})}var Jv=[["presets","Start from"],["body","Body"],["hair","Face and hair"],["outfit","Outfit"],["extras","Extras"]];function qf(n,t,e,i){let s=Wr(e||Ai[0].look),r=t("div","pk-wrap");n.append(r);let o=t("div","pk-stage"),a=document.createElement("canvas");a.width=520,a.height=640,o.append(a);let l=t("button","pk-mini","\u2684 Surprise me");l.type="button",o.append(l),r.append(o),o.append(t("small","pk-drag","Drag to turn"));let c=t("div","pk-side");r.append(c);let h=t("div","pk-tabs");h.setAttribute("role","tablist"),c.append(h);let u=t("div","pk-pane");c.append(u);let d=e?"outfit":"presets";Jv.forEach(([F,H])=>{let B=t("button","pk-tab",H);B.type="button",B.setAttribute("role","tab"),B.dataset.k=F,B.addEventListener("click",()=>{d=F,v()}),h.append(B)});let f=(F,H,B)=>{u.append(t("p","pk-lab",F));let K=t("div","pk-chips");B.forEach(([nt,pt])=>{let bt=t("button","pk-chip"+(s[H]===nt?" on":""),pt);bt.type="button",bt.addEventListener("click",()=>{s[H]=nt,I()}),K.append(bt)}),u.append(K)},m=(F,H,B,K)=>{u.append(t("p","pk-lab",F));let nt=t("div","pk-sw");if(B.forEach((pt,bt)=>{let qt=K?bt:pt,q=t("button","pk-dot"+(s[H]===qt?" on":""));q.type="button",q.style.background=pt,q.setAttribute("aria-label",F+" "+(bt+1)),q.addEventListener("click",()=>{s[H]=qt,I()}),nt.append(q)}),!K){let pt=t("label","pk-own");pt.title="Any colour";let bt=document.createElement("input");bt.type="color",bt.value=s[H],bt.setAttribute("aria-label",F+": any colour"),bt.addEventListener("input",()=>{s[H]=bt.value.toLowerCase(),I(!0)}),pt.append(bt,t("span",null,"+")),nt.append(pt)}u.append(nt)};function v(){h.querySelectorAll(".pk-tab").forEach(H=>{let B=H.dataset.k===d;H.classList.toggle("on",B),H.setAttribute("aria-selected",String(B))}),u.textContent="";let F=s.char==="robot";if(d==="presets"){u.append(t("p","pk-lab","Pick a look to start from, then change anything in the other tabs"));let H=t("div","pk-grid");Ai.forEach(B=>{let K=t("button","pk-ch");K.type="button",K.append(t("b",null,B.name),t("small",null,Jn.char.find(([nt])=>nt===B.look.char)[1])),K.addEventListener("click",()=>{Object.assign(s,B.look),d="outfit",I()}),H.append(K)}),u.append(H)}if(d==="body"&&(f("Build","build",Jn.build),f("Height","height",Jn.height),F?u.append(t("p","pk-note","The Android has a chrome body. Pick another outfit to show skin.")):m("Skin tone","skin",pl,!0)),d==="hair"){if(F){u.append(t("p","pk-note","The Android has no hair or face to style. Pick another outfit first."));return}f("Hairstyle","hairstyle",Jn.hairstyle),m("Hair colour","hair",ml,!0),f("Facial hair","beard",Jn.beard),f("Glasses","glasses",Jn.glasses)}d==="outfit"&&(f("Outfit","char",Jn.char),m(F?"Body colour":"Top colour","top",Wf),m(F?"Leg colour":"Trousers","legs",Xf),f("Shoes","shoes",Jn.shoes)),d==="extras"&&(f("Hat","hat",Jn.hat),f("Tie","tie",Jn.tie),m("Your colour (tie, details, name tag)","colour",Gf))}let g=new Ir({canvas:a,antialias:!0,alpha:!0});g.setPixelRatio(Math.min(2,devicePixelRatio)),g.outputColorSpace=en,g.toneMapping=Hs;let p=new us;i&&i.envFor&&(p.environment=i.envFor(g)),p.add(new Or(16774109,2105384,1.4));let _=new ks(16777215,2.4);_.position.set(2,4,3),p.add(_);let y=new ks(13214298,2.2);y.position.set(-3,2,-3),p.add(y);let x=new ot(new ve(.55,.6,.05,48),new $e({color:1381658,metalness:.6,roughness:.3}));x.position.y=-.025,p.add(x);let A=new ot(new Ie(.58,.008,8,64),new re({color:13214298}));A.rotation.x=Math.PI/2,p.add(A);let b=new Ze(30,a.width/a.height,.1,20),R=null,P=0,E=.35,S=!0,L=null,O=new ps,T=new D(0,1.02,0);a.addEventListener("pointerdown",F=>{L=F.clientX,S=!1,a.setPointerCapture(F.pointerId)}),a.addEventListener("pointermove",F=>{L!=null&&(E+=(F.clientX-L)*.012,L=F.clientX)}),a.addEventListener("pointerup",()=>{L=null});function I(F){R&&p.remove(R),R=Xr(s),p.add(R),A.material.color.set(s.colour),F||v()}l.addEventListener("click",()=>{Object.assign(s,Yv()),I()});function z(){P=requestAnimationFrame(z);let F=O.getElapsedTime(),H=d==="hair",B=[.94,1,1.06][s.height];if(H&&L==null){let K=Math.round((E-.35)/(Math.PI*2))*Math.PI*2+.35;E+=(K-E)*.08}else S&&(E+=.004);R&&(R.rotation.y=E,zo(R,"stand",F)),b.position.lerp(new D(0,H?1.74*B:1.15,H?2:4.5),.12),T.lerp(new D(0,H?1.7*B:.96,0),.12),b.lookAt(T),g.render(p,b)}return I(),z(),{look:()=>Wr(s),stop:()=>{cancelAnimationFrame(P),g.dispose()}}}var Kv=["char","top","legs","hairstyle","hair","beard","hat","glasses","tie","shoes","skin","build","height","colour"];function jv(n,t,e){let i=document.createElement("canvas");i.width=512,i.height=128;let s=i.getContext("2d");s.font="600 52px Inter, system-ui, sans-serif";let r=(e?"\u265B ":"")+n,o=Math.min(500,s.measureText(r).width+56);s.fillStyle="rgba(8,8,12,.78)",s.beginPath(),s.roundRect((512-o)/2,22,o,84,42),s.fill(),s.strokeStyle=t,s.lineWidth=4,s.stroke(),s.fillStyle="#f4efe6",s.textAlign="center",s.textBaseline="middle",s.fillText(r,256,66,470);let a=new Lr(i);a.colorSpace=en;let l=new li(new Wn({map:a,transparent:!0,depthWrite:!1}));return l.scale.set(1.5,.375,1),l.position.y=2.15,l.renderOrder=10,l}function Yf(n){let{scene:t,camera:e,cam:i,regionAt:s,seatPose:r,el:o,body:a,toast:l}=n,c={presence:a.dataset.presence,chat:a.dataset.chat,me:a.dataset.me},h=!!(c.presence&&c.me),u=!1,d=null,f=null,m=null,v=null,g=[],p=0,_=0,y=null,x=null,A=null,b=!1,R=new Map,P=new Map,E=()=>"pl_look_"+(d?d.name.toLowerCase():"me"),S=(W,J,dt)=>fetch(W,{method:"POST",credentials:"same-origin",keepalive:!!dt,headers:{"Content-Type":"application/json",Accept:"application/json","X-Requested-With":"paragi"},body:JSON.stringify(J)});async function L(){if(h){try{let W=await fetch(c.me,{credentials:"same-origin",headers:{Accept:"application/json"}});if(!W.ok)return;d=await W.json()}catch{return}try{f=JSON.parse(localStorage.getItem(E())||"null")}catch{f=null}!f||!f.char?(f=null,ut(!0)):f=Wr(f),b=!0,T(),A=setInterval(T,1e3),addEventListener("pagehide",()=>{try{S(c.presence,{leave:!0},!0)}catch{}}),document.addEventListener("visibilitychange",()=>{document.hidden||T()})}}let O=!1;async function T(W){if(!b||O&&!W||document.hidden&&!W)return null;O=!0;let J=e.position,dt=s(J)||"",Z={x:J.x,y:Math.max(0,J.y-1.7),z:J.z,ry:i.yaw,room:dt,sit:m,moving:!!i.moving,...f||{}};try{let k=await S(c.presence,Z);if(k.status===401)return location.href=a.dataset.home||"/hq/",null;if(!k.ok)return null;let N=await k.json();g=N.people||[],I();let _t=N.seat?N.seat:null;return m&&_t&&(!v||v[0]!==_t[0]||v[1]!==_t[1])&&(v=_t,x&&x(_t)),N.chat_seq>p&&(p=N.chat_seq,bt()),nt(),at(),N}catch{return null}finally{O=!1}}function I(){let W=new Set;g.forEach(J=>{let dt=J.name.toLowerCase();W.add(dt);let Z=Kv.map(N=>J[N]).join("|"),k=R.get(dt);if(!J.char){k&&(t.remove(k.g),R.delete(dt));return}if(!k||k.sig!==Z){k&&t.remove(k.g);let N=Xr(J);N.add(jv(J.name,J.colour,J.owner)),N.position.set(J.x,J.y,J.z),t.add(N),k={g:N,sig:Z,pos:new D(J.x,J.y,J.z),ry:J.ry+Math.PI},R.set(dt,k)}if(k.p=J,J.seat&&r){let N=r(J.seat[0],J.seat[1]);k.pos.set(N.x,N.y,N.z),k.ry=N.ry,k.sit=!0}else k.pos.set(J.x,J.y,J.z),k.ry=J.ry+Math.PI,k.sit=!1;P.has(dt)||l&&P.size+1>0&&u&&l(J.name+" walked into the palace"),P.set(dt,J.name)});for(let[J,dt]of R)W.has(J)||(t.remove(dt.g),R.delete(J));for(let[J,dt]of[...P])W.has(J)||(P.delete(J),l&&l(dt+" left the palace"));u=!0}function z(W,J){let dt=1-Math.exp(-W*8);for(let Z of R.values()){let k=Z.g,N=k.position.clone();k.position.lerp(Z.pos,Z.sit?Math.min(1,dt*2):dt);let _t=Z.ry-k.rotation.y;_t=Math.atan2(Math.sin(_t),Math.cos(_t)),k.rotation.y+=_t*dt;let ct=N.distanceTo(k.position)/Math.max(W,.001);zo(k,Z.sit?"sit":ct>.35||Z.p&&Z.p.moving?"walk":"stand",J),k.visible=e.position.distanceTo(k.position)>.5}}async function F(W){if(!b)return null;m=W,v=null;let J=await T(!0);return!J||!J.seat?(m=null,null):(v=J.seat,J.seat)}function H(){m&&(m=null,v=null,T(!0))}function B(W,J){y={box:W,table:J},W.textContent="",W.append(o("h4",null,"At the table"));let dt=o("div","mt-seated");W.append(dt),W.append(o("h4","mt-chat-h","Table talk"));let Z=o("div","mt-chat");Z.setAttribute("role","log"),Z.setAttribute("aria-live","polite"),W.append(Z);let k=o("form","mt-say"),N=o("input");N.maxLength=400,N.placeholder=b?"Say something to the table\u2026":"Table talk needs the live server",N.setAttribute("aria-label","Message to the table"),N.disabled=!b;let _t=o("button","pl-btn","Send");_t.type="submit",_t.disabled=!b,k.append(N,_t),W.append(k),k.addEventListener("submit",async ct=>{ct.preventDefault();let Pt=N.value.trim();if(Pt){N.value="";try{let rt=await S(c.chat,{text:Pt});if(rt.ok){let Et=await rt.json();qt(Et)}}catch{}}}),y.list=dt,y.log=Z,pt.forEach(ct=>q(ct)),Z.scrollTop=Z.scrollHeight,nt()}function K(){y=null}function nt(){if(!y||!y.list)return;let W=y.list;W.textContent="";let J=g.filter(k=>k.seat&&k.seat[0]===y.table),dt=o("span","mt-who me");dt.style.setProperty("--c",f&&f.colour||"#c9a25a"),dt.textContent=(d?d.name:"You")+" (you)"+(v&&v[1]===0&&y.table==="board"?" \xB7 head of the table":""),W.append(dt),J.forEach(k=>{let N=o("span","mt-who",(k.owner?"\u265B ":"")+k.name+(k.seat[1]===0&&y.table==="board"?" \xB7 head of the table":""));N.style.setProperty("--c",k.colour),W.append(N)});let Z=g.filter(k=>!(k.seat&&k.seat[0]===y.table));b?J.length||W.append(o("p","mt-empty",Z.length?Z.length+" more in the palace, not at the table yet.":"Nobody else is here yet. Others see you sitting the moment they walk in.")):W.append(o("p","mt-empty","Live seats need the server; this preview is on its own."))}let pt=[];async function bt(){if(c.chat)try{let W=await fetch(c.chat+"?after="+_,{credentials:"same-origin",headers:{Accept:"application/json"}});W.ok&&qt(await W.json())}catch{}}function qt(W){let J=(W.messages||[]).filter(Z=>Z.id>_);if(!J.length)return;let dt=_===0;_=Math.max(_,...J.map(Z=>Z.id)),p=Math.max(p,W.seq||0),pt=pt.concat(J).slice(-100),J.forEach(Z=>{q(Z),!dt&&!y&&d&&Z.name!==d.name&&l&&l(Z.name+" at the table: "+Z.text)}),y&&y.log&&(y.log.scrollTop=y.log.scrollHeight)}function q(W){if(!y||!y.log)return;let J=o("p","mt-msg"+(d&&W.name===d.name?" me":"")),dt=o("b",null,W.name),Z=g.find(k=>k.name===W.name);dt.style.color=Z?Z.colour:d&&W.name===d.name&&f?f.colour:"",J.append(dt,o("span",null,W.text),o("small",null,new Date(W.at*1e3).toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"}))),y.log.append(J)}function at(){let W=document.getElementById("pl-who");if(!W)return;let J=g.length;W.hidden=!1,W.querySelector("b").textContent=String(J+1),W.title=J?"In the palace: you, "+g.map(Z=>Z.name).join(", "):"Only you are in the palace right now";let dt=document.getElementById("pl-who-list");!dt||dt.hidden||(dt.textContent="",dt.append(o("p","pl-who-row me",(d?d.name:"You")+" (you)")),g.forEach(Z=>{let k=o("button","pl-who-row","");k.type="button",k.style.setProperty("--c",Z.colour),k.append(o("b",null,(Z.owner?"\u265B ":"")+Z.name),o("small",null,Z.seat?"at the table":n.roomName&&n.roomName(Z.room)||"walking about")),k.addEventListener("click",()=>{dt.hidden=!0,n.goTo&&n.goTo(Z)}),dt.append(k)}),J||dt.append(o("p","pl-who-row empty","Nobody else yet.")))}let yt=null;function ut(W){let J=document.getElementById("pl-pick");if(!J)return;J.textContent="";let dt=o("div","pk-card");J.append(dt);let Z=o("div","pk-head");if(Z.append(o("small",null,W?"WELCOME"+(d?", "+d.name.toUpperCase():""):"YOUR CHARACTER"),o("b",null,W?"Make your character":"Customise your character")),!W){let ct=o("button","cz-x pk-x","Close \xD7");ct.type="button",ct.addEventListener("click",St),Z.append(ct)}dt.append(Z);let k=qf(dt,o,f,{envFor:n.envFor}),N=o("div","pk-foot"),_t=o("button","pl-btn pk-go",W?"Enter the palace \u203A":"Save \u203A");_t.type="button",N.append(_t,o("p","pk-note","Everyone signed in sees your character and name. Saved on this device; change it any time with the \u{1F464} button.")),dt.append(N),_t.addEventListener("click",()=>{f=k.look();try{localStorage.setItem(E(),JSON.stringify(f))}catch{}St(),T(!0)}),yt=k,J.classList.add("on"),J.setAttribute("aria-hidden","false"),a.classList.add("picking")}function St(){let W=document.getElementById("pl-pick");yt&&(yt.stop(),yt=null),W&&(W.classList.remove("on"),W.setAttribute("aria-hidden","true"),W.textContent=""),a.classList.remove("picking")}return{start:L,tick:z,claim:F,release:H,mountTable:B,unmountTable:K,openPicker:()=>ut(!1),get ready(){return b},get look(){return f},get me(){return d},get isOwner(){return!d||d.owner},get others(){return g},set onSeat(W){x=W},toggleWho(){let W=document.getElementById("pl-who-list");W&&(W.hidden=!W.hidden,at())}}}var Ue=document.body,Cu=!!Ue.dataset.demo,Ks=Math.min(innerWidth,innerHeight)<700,Ws=matchMedia("(prefers-reduced-motion: reduce)").matches,Be=n=>document.querySelector(n),tn=1.7,_u=!Ks&&!/[?&]lite=1/.test(location.search),Qv={needs:["#ff6a6a","Needs you"],run:["#7fe0b4","Running"],build:["#f1cd86","Testing"],idle:["#8a91a0","No report yet"],working:["#f1cd86","Working"],review:["#b9c8ff","To review"],done:["#6a7080","Done"],sched:["#cbbcff","Scheduled"],plan:["#8a91a0","Planned"]},ys=n=>Qv[n]||["#8a91a0",n||"Unknown"],kn='Cinzel, Cormorant, "Times New Roman", serif',Re="Inter, system-ui, sans-serif",ye="Mono, ui-monospace, monospace",Mu=7,xt=()=>(Mu=Mu*16807%2147483647)/2147483647;function ie(n,t,e){let i=document.createElement("canvas");return i.width=n,i.height=t,e(i.getContext("2d"),n,t),i}function ge(n,t,e=!0){let i=new Lr(n);return e&&(i.colorSpace=en),i.anisotropy=8,t&&(i.wrapS=i.wrapT=Pn,i.repeat.set(1/t,1/t)),i}function Kn(n,t,e,i,s,r){for(let o=0;o<i;o++)n.fillStyle=r||`rgba(${xt()>.5?255:0},${xt()>.5?255:0},${xt()>.5?255:0},${s*xt()})`,n.fillRect(xt()*t,xt()*e,1+xt()*2,1+xt()*2)}function gl(n,t,e,i,s,r){n.strokeStyle=s;for(let o=0;o<i;o++){n.lineWidth=r*(.3+xt()),n.globalAlpha=.15+xt()*.4,n.beginPath();let a=xt()*t,l=xt()*e;n.moveTo(a,l);for(let c=0;c<6;c++){let h=a+(xt()-.3)*t*.5,u=l+(xt()-.5)*e*.4;n.quadraticCurveTo(a+(xt()-.5)*90,l+(xt()-.5)*90,h,u),a=h,l=u}n.stroke()}n.globalAlpha=1}var Nt={};function ty(){Nt.marble=ge(ie(1024,1024,(n,t,e)=>{n.filter="none";let i=t/2;for(let s=0;s<2;s++)for(let r=0;r<2;r++){let o=(s+r)%2;n.fillStyle=o?"#16161a":"#ece8e1",n.fillRect(s*i,r*i,i,i)}n.save(),n.beginPath(),n.rect(0,0,i,i),n.rect(i,i,i,i),n.clip(),gl(n,t,e,26,"#9a948c",3),n.restore(),n.save(),n.beginPath(),n.rect(i,0,i,i),n.rect(0,i,i,i),n.clip(),gl(n,t,e,22,"#c9a25a",2),n.restore(),Kn(n,t,e,9e3,.05),n.fillStyle="#c9a25a",n.fillRect(0,0,t,4),n.fillRect(0,0,4,e),n.fillRect(0,i-2,t,4),n.fillRect(i-2,0,4,e)}),2),Nt.blackMarble=ge(ie(1024,1024,(n,t,e)=>{n.fillStyle="#0d0d10",n.fillRect(0,0,t,e),n.filter="blur(1.2px)",gl(n,t,e,14,"#8a7a5c",1.6),gl(n,t,e,18,"#3a383e",5),n.filter="none",Kn(n,t,e,8e3,.05),n.fillStyle="rgba(201,162,90,.8)",n.fillRect(0,0,t,3),n.fillRect(0,0,3,e)}),3),Nt.wood=ge(ie(512,1024,(n,t,e)=>{let i=t/4;for(let s=0;s<4;s++){let r=20+xt()*10;n.fillStyle=`hsl(24,42%,${r}%)`,n.fillRect(s*i,0,i,e);for(let a=0;a<70;a++){n.strokeStyle=`rgba(${xt()>.5?"255,220,170":"20,8,2"},${.05+xt()*.09})`,n.lineWidth=1+xt()*2,n.beginPath();let l=s*i+xt()*i;n.moveTo(l,0),n.bezierCurveTo(l+(xt()-.5)*20,e*.3,l+(xt()-.5)*20,e*.7,l+(xt()-.5)*14,e),n.stroke()}n.fillStyle="rgba(0,0,0,.5)",n.fillRect(s*i,0,2,e);let o=xt()*e;n.fillRect(s*i,o,i,2)}}),2.4),Nt.herring=ge(ie(1024,1024,(n,t,e)=>{n.fillStyle="#2a1608",n.fillRect(0,0,t,e);let i=160,s=40;for(let r=-i;r<e+i;r+=s*2)for(let o=-i;o<t+i;o+=i)for(let a=0;a<2;a++)n.save(),n.translate(o+(a?i/2:0),r+(a?s:0)),n.rotate(a?-Math.PI/4:Math.PI/4),n.fillStyle=`hsl(26,${40+xt()*10}%,${17+xt()*9}%)`,n.fillRect(0,0,i*.72,s*.95),n.strokeStyle="rgba(0,0,0,.6)",n.strokeRect(0,0,i*.72,s*.95),n.restore();Kn(n,t,e,12e3,.05)}),3),Nt.stone=ge(ie(512,512,(n,t,e)=>{n.fillStyle="#b8ad9a",n.fillRect(0,0,t,e),Kn(n,t,e,16e3,.08),n.fillStyle="rgba(80,70,60,.35)",n.fillRect(0,e-3,t,3),n.fillRect(t-3,0,3,e),n.fillStyle="rgba(255,255,255,.25)",n.fillRect(0,0,t,2)}),3),Nt.ivory=ge(ie(512,1024,(n,t,e)=>{let i=n.createLinearGradient(0,0,0,e);i.addColorStop(0,"#cdbfa6"),i.addColorStop(1,"#ad9e86"),n.fillStyle=i,n.fillRect(0,0,t,e),Kn(n,t,e,9e3,.04),n.strokeStyle="rgba(120,100,70,.35)",n.lineWidth=3,n.strokeRect(30,40,t-60,e-80),n.strokeStyle="rgba(201,162,90,.55)",n.lineWidth=2,n.strokeRect(46,56,t-92,e-112)}),3),Nt.panel=ge(ie(512,1024,(n,t,e)=>{n.fillStyle="#1b120c",n.fillRect(0,0,t,e);for(let i=0;i<120;i++){n.strokeStyle=`rgba(${xt()>.5?"255,200,150":"0,0,0"},${.04+xt()*.07})`,n.beginPath();let s=xt()*t;n.moveTo(s,0),n.lineTo(s+(xt()-.5)*30,e),n.stroke()}n.strokeStyle="rgba(0,0,0,.7)",n.lineWidth=6,n.strokeRect(24,24,t-48,e-48),n.strokeStyle="rgba(201,162,90,.4)",n.lineWidth=2,n.strokeRect(34,34,t-68,e-68)}),2.5),Nt.green=ge(ie(512,512,(n,t,e)=>{n.fillStyle="#123026",n.fillRect(0,0,t,e),n.strokeStyle="rgba(201,162,90,.22)",n.lineWidth=2;for(let i=0;i<e;i+=128)for(let s=0;s<t;s+=128){let r=i/128%2?64:0;n.beginPath(),n.moveTo(s+r+64,i+20),n.quadraticCurveTo(s+r+104,i+64,s+r+64,i+108),n.quadraticCurveTo(s+r+24,i+64,s+r+64,i+20),n.stroke()}Kn(n,t,e,6e3,.05)}),1.6),Nt.acoustic=ge(ie(256,512,(n,t,e)=>{n.fillStyle="#17121a",n.fillRect(0,0,t,e);for(let i=0;i<t;i+=32)n.fillStyle=i%64?"#1f1824":"#130f16",n.fillRect(i,0,30,e);Kn(n,t,e,4e3,.06)}),1.4),Nt.rug=ge(ie(1024,768,(n,t,e)=>{n.fillStyle="#4e1014",n.fillRect(0,0,t,e),n.save(),n.beginPath(),n.rect(96,96,t-192,e-192),n.clip(),n.strokeStyle="rgba(201,162,90,.55)",n.lineWidth=3;for(let s=-e;s<t+e;s+=64)n.beginPath(),n.moveTo(s,96),n.lineTo(s+e,e+96),n.stroke(),n.beginPath(),n.moveTo(s,e-96),n.lineTo(s+e,-96-e+e),n.stroke();for(let s=96;s<e;s+=64)for(let r=96+s/64%2*32;r<t;r+=64)n.fillStyle="#1c2a3a",n.beginPath(),n.arc(r,s,7,0,7),n.fill(),n.fillStyle="#c9a25a",n.beginPath(),n.arc(r,s,3,0,7),n.fill();n.restore();let i=(s,r,o)=>{n.strokeStyle=r,n.lineWidth=o,n.strokeRect(s,s,t-s*2,e-s*2)};i(26,"#c9a25a",10),n.fillStyle="#1c2a3a",n.fillRect(40,40,t-80,46),n.fillRect(40,e-86,t-80,46),n.fillRect(40,40,46,e-80),n.fillRect(t-86,40,46,e-80),n.fillStyle="#c9a25a";for(let s=60;s<t-50;s+=40)n.fillRect(s,58,14,10),n.fillRect(s,e-68,14,10);for(let s=60;s<e-50;s+=40)n.fillRect(58,s,10,14),n.fillRect(t-68,s,10,14);i(92,"#c9a25a",6),n.translate(t/2,e/2),n.fillStyle="#1c2a3a",n.beginPath(),n.ellipse(0,0,230,160,0,0,7),n.fill(),[[230,160,8],[200,138,3],[120,82,5]].forEach(([s,r,o])=>{n.strokeStyle="#c9a25a",n.lineWidth=o,n.beginPath(),n.ellipse(0,0,s,r,0,0,7),n.stroke()}),n.fillStyle="#4e1014",n.beginPath(),n.ellipse(0,0,112,76,0,0,7),n.fill();for(let s=0;s<12;s++)n.save(),n.rotate(s/12*Math.PI*2),n.fillStyle="#c9a25a",n.beginPath(),n.ellipse(0,-46,9,24,0,0,7),n.fill(),n.restore();n.fillStyle="#e6d5b0",n.beginPath(),n.arc(0,0,14,0,7),n.fill()})),Nt.carpet=ge(ie(256,256,(n,t,e)=>{n.fillStyle="#2a0e14",n.fillRect(0,0,t,e),Kn(n,t,e,9e3,.1),n.strokeStyle="rgba(201,162,90,.18)",n.lineWidth=2;for(let i=0;i<t;i+=64)n.beginPath(),n.moveTo(i,0),n.lineTo(i+64,64),n.moveTo(i+64,0),n.lineTo(i,64),n.stroke()}),1.5),Nt.felt=ge(ie(256,256,(n,t,e)=>{n.fillStyle="#0f4a2e",n.fillRect(0,0,t,e),Kn(n,t,e,8e3,.08)})),Nt.leather=ge(ie(256,256,(n,t,e)=>{n.fillStyle="#3b1410",n.fillRect(0,0,t,e),Kn(n,t,e,9e3,.12)}),1),Nt.grass=ge(ie(512,512,(n,t,e)=>{n.fillStyle="#16301b",n.fillRect(0,0,t,e);for(let i=0;i<26e3;i++)n.fillStyle=`hsla(${100+xt()*30},${35+xt()*20}%,${12+xt()*16}%,.6)`,n.fillRect(xt()*t,xt()*e,1,2+xt()*3)}),6),Nt.paving=ge(ie(512,512,(n,t,e)=>{let i=t/4;for(let s=0;s<4;s++)for(let r=0;r<4;r++)n.fillStyle=`hsl(36,14%,${62+xt()*8}%)`,n.fillRect(s*i,r*i,i,i);Kn(n,t,e,2e4,.07),n.fillStyle="rgba(40,30,20,.45)";for(let s=0;s<=4;s++)n.fillRect(s*i-1,0,2,e),n.fillRect(0,s*i-1,t,2)}),4),Nt.sky=ge(ie(16,512,(n,t,e)=>{let i=n.createLinearGradient(0,0,0,e);i.addColorStop(0,"#05070d"),i.addColorStop(.36,"#0d1424"),i.addColorStop(.47,"#2a2a3c"),i.addColorStop(.5,"#8a5a3e"),i.addColorStop(.52,"#2b1d1a"),i.addColorStop(1,"#0a0806"),n.fillStyle=i,n.fillRect(0,0,t,e)})),Nt.city=ge(ie(2048,256,(n,t,e)=>{n.clearRect(0,0,t,e);let i=0;for(;i<t;){let s=20+xt()*60,r=40+xt()*190;n.fillStyle="#07080c",n.fillRect(i,e-r,s,r);for(let o=e-r+6;o<e-4;o+=7)for(let a=i+3;a<i+s-3;a+=6)xt()>.62&&(n.fillStyle=xt()>.85?"rgba(255,214,150,.9)":"rgba(255,190,120,.45)",n.fillRect(a,o,2,3));r>170&&xt()>.5&&(n.fillStyle="#ff4040",n.fillRect(i+s/2,e-r-6,2,2)),i+=s+xt()*6}})),Nt.city.wrapS=Pn,Nt.smoke=ge(ie(128,128,(n,t,e)=>{let i=n.createRadialGradient(64,64,0,64,64,64);i.addColorStop(0,"rgba(230,225,215,.5)"),i.addColorStop(.5,"rgba(200,195,190,.18)"),i.addColorStop(1,"rgba(200,195,190,0)"),n.fillStyle=i,n.fillRect(0,0,t,e)})),Nt.glow=ge(ie(128,128,n=>{let t=n.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,230,190,1)"),t.addColorStop(.25,"rgba(255,200,130,.45)"),t.addColorStop(1,"rgba(255,180,100,0)"),n.fillStyle=t,n.fillRect(0,0,128,128)})),Nt.roomGlow=ge(ie(256,256,(n,t,e)=>{let i=n.createRadialGradient(t*.6,e*.45,10,t*.6,e*.45,t*.8);i.addColorStop(0,"#ffd9a0"),i.addColorStop(.5,"#b0743c"),i.addColorStop(1,"#3a2414"),n.fillStyle=i,n.fillRect(0,0,t,e),n.fillStyle="rgba(30,18,10,.6)";for(let s=0;s<5;s++)n.fillRect(20+s*46,30,30,70)})),Nt.curtain=ge(ie(512,64,(n,t,e)=>{for(let i=0;i<t;i++){let s=.5+.5*Math.sin(i/t*Math.PI*24);n.fillStyle=`rgb(${60+s*70},${8+s*10},${14+s*12})`,n.fillRect(i,0,1,e)}})),Nt.curtain.wrapS=Pn}var pi=null,lp=[],Bo=null,ey=[["c","BTC","1H"],["c","BTC","4H"],["c","BTC","1D"],["c","ETH","1H"],["c","ETH","4H"],["c","ETH","1D"],["q","XAU"],["c","PAXG","4H"],["q","XAG"],["c","SOL","1H"],["c","SOL","4H"],["c","SOL","1D"],["f","GBPUSD"],["f","GBPEUR"],["c","PAXG","1D"],["q","BTC"],["q","ETH"],["i"]],qr={BTC:"BTC/USD",ETH:"ETH/USD",SOL:"SOL/USD",PAXG:"PAXG/USD \xB7 GOLD TOKEN",XAU:"GOLD \xB7 XAU/USD",XAG:"SILVER \xB7 XAG/USD",GBPUSD:"GBP/USD",GBPEUR:"GBP/EUR"};async function cp(){if(!Ue.dataset.markets||Cu)return null;try{let n=await fetch(Ue.dataset.markets+"?charts=1",{credentials:"same-origin",headers:{Accept:"application/json"}});return n.ok?await n.json():null}catch{return null}}var ny=n=>pi&&(pi.quotes||[]).find(t=>t.sym===n),iy=(n,t)=>pi&&(pi.charts||[]).find(e=>e.sym===n&&e.label===t);function Pu(n,t){let e=n>=1e3?0:n>=10?2:4;return(t==="USD"?"$":"")+n.toLocaleString("en-GB",{minimumFractionDigits:e,maximumFractionDigits:e})}function js(n){let t=Date.parse(n);return t?new Date(t).toLocaleString("en-GB",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}):""}function Go(n,t,e){let i=n.createLinearGradient(0,0,0,e);i.addColorStop(0,"#07121a"),i.addColorStop(1,"#03070a"),n.fillStyle=i,n.fillRect(0,0,t,e),n.strokeStyle="rgba(120,180,200,.07)",n.lineWidth=1;for(let s=0;s<t;s+=t/8)n.beginPath(),n.moveTo(s,0),n.lineTo(s,e),n.stroke();for(let s=0;s<e;s+=e/6)n.beginPath(),n.moveTo(0,s),n.lineTo(t,s),n.stroke()}function wl(n,t,e,i,s){let r=Math.round(t/26);n.fillStyle="rgba(0,0,0,.6)",n.fillRect(0,0,t,r*1.7),n.font=`500 ${r}px ${ye}`,n.textAlign="left",n.fillStyle="#e9edf5",n.fillText(e,12,r*1.2),i&&(n.textAlign="right",n.fillStyle=s?"#f3c76b":"rgba(233,237,245,.55)",n.fillText((s?"STALE \xB7 ":"")+i,t-12,r*1.2),n.textAlign="left")}function gu(n,t,e,i,s){Go(n,t,e),i&&wl(n,t,i),n.textAlign="center",n.fillStyle="rgba(233,237,245,.38)",n.font=`600 ${Math.round(t/14)}px ${ye}`,n.fillText("NO LIVE DATA",t/2,e/2+4),n.font=`400 ${Math.round(t/30)}px ${ye}`,n.fillStyle="rgba(233,237,245,.3)",n.fillText(s||"the price source didn't answer",t/2,e/2+t/13),n.textAlign="left"}function sy(n,t,e,i,s){Go(n,t,e);let r=i.candles.slice(-(s?34:48)),o=s?10:t/26*1.7+12,a=e-(s?10:30),l=1/0,c=-1/0;r.forEach(v=>{l=Math.min(l,v[3]),c=Math.max(c,v[2])});let h=(c-l)*.08||c*.01;l-=h,c+=h;let u=v=>a-(v-l)/(c-l)*(a-o),d=(t-(s?8:70))/r.length,f=[];if(r.forEach((v,g)=>{let[,p,_,y,x]=v,A=x>=p;n.strokeStyle=n.fillStyle=A?"#3fe08f":"#ff5a64";let b=4+g*d+d/2;n.lineWidth=Math.max(1,d*.12),n.beginPath(),n.moveTo(b,u(_)),n.lineTo(b,u(y)),n.stroke(),n.fillRect(4+g*d+d*.18,Math.min(u(p),u(x)),d*.64,Math.max(1.5,Math.abs(u(x)-u(p)))),f.push(x)}),n.strokeStyle="#f1cd86",n.lineWidth=2,n.beginPath(),f.forEach((v,g)=>{let p=f.slice(Math.max(0,g-9),g+1).reduce((y,x)=>y+x,0)/Math.min(10,g+1),_=4+g*d+d/2;g?n.lineTo(_,u(p)):n.moveTo(_,u(p))}),n.stroke(),s)return;let m=r[r.length-1][4];n.fillStyle="#e9edf5",n.font=`500 ${Math.round(t/32)}px ${ye}`,n.textAlign="right",n.fillText(Pu(m,"USD"),t-8,Math.max(o+14,Math.min(a,u(m)+6))),n.textAlign="left",n.fillStyle="rgba(233,237,245,.45)",n.font=`400 ${Math.round(t/38)}px ${ye}`,n.fillText("Kraken \xB7 last candle "+js(i.as_of),10,e-9)}function ry(n,t,e,i,s){if(Go(n,t,e),wl(n,t,s,i.source,i.stale),n.textAlign="center",n.fillStyle="#f4efe6",n.font=`600 ${Math.round(t/7.5)}px ${ye}`,n.fillText(Pu(i.price,i.currency),t/2,e*.58),i.change_pct!=null){let r=i.change_pct>=0;n.fillStyle=r?"#3fe08f":"#ff5a64",n.font=`500 ${Math.round(t/16)}px ${ye}`,n.fillText((r?"\u25B2 +":"\u25BC ")+i.change_pct.toFixed(2)+"%  "+(i.change_basis||""),t/2,e*.76)}else n.fillStyle="rgba(233,237,245,.4)",n.font=`400 ${Math.round(t/24)}px ${ye}`,n.fillText("no daily change from this source",t/2,e*.76);n.fillStyle="rgba(233,237,245,.45)",n.font=`400 ${Math.round(t/34)}px ${ye}`,n.fillText("as of "+js(i.as_of),t/2,e*.92),n.textAlign="left"}function oy(n,t,e,i,s){Go(n,t,e),wl(n,t,s+" \xB7 DAILY","ECB",i.stale);let r=(i.daily||[]).map(l=>l[1]),o=t/26*1.7+16,a=e-34;if(r.length>1){let l=Math.min(...r),c=Math.max(...r),h=(c-l)*.15||c*.002;l-=h,c+=h;let u=f=>14+f/(r.length-1)*(t*.5),d=f=>a-(f-l)/(c-l)*(a-o);n.strokeStyle="#9fd0ff",n.lineWidth=3,n.beginPath(),r.forEach((f,m)=>m?n.lineTo(u(m),d(f)):n.moveTo(u(m),d(f))),n.stroke(),n.fillStyle="#9fd0ff",n.beginPath(),n.arc(u(r.length-1),d(r[r.length-1]),5,0,7),n.fill()}if(n.textAlign="right",n.fillStyle="#f4efe6",n.font=`600 ${Math.round(t/11)}px ${ye}`,n.fillText(i.price.toFixed(4),t-14,e*.5),i.change_pct!=null){let l=i.change_pct>=0;n.fillStyle=l?"#3fe08f":"#ff5a64",n.font=`500 ${Math.round(t/20)}px ${ye}`,n.fillText((l?"\u25B2 +":"\u25BC ")+i.change_pct.toFixed(2)+"%",t-14,e*.66)}n.fillStyle="rgba(233,237,245,.45)",n.font=`400 ${Math.round(t/38)}px ${ye}`,n.fillText("ECB reference rate \xB7 "+(i.as_of||"").slice(0,10),t-14,e-10),n.textAlign="left"}function ay(n,t,e){Go(n,t,e),n.fillStyle="#c9a25a",n.font=`500 ${Math.round(t/15)}px ${kn}`,n.fillText("LIVE PRICES",18,e*.26),n.font=`400 ${Math.round(t/30)}px ${ye}`,n.fillStyle="rgba(233,237,245,.75)",(pi&&pi.ok?["Crypto + PAXG: Kraken","Gold, silver: gold-api.com","GBP rates: European Central Bank","Updated "+js(pi.fetched_at)]:["Prices unavailable right now.","Screens say NO LIVE DATA","rather than guess."]).forEach((s,r)=>n.fillText(s,18,e*.42+r*t/20)),n.fillStyle="rgba(243,199,107,.8)",n.fillText("Display only. Not financial advice.",18,e*.9)}function hp(n){let t=n.canvas,e=t.getContext("2d"),i=t.width,s=t.height,[r,o,a]=n.spec;if(e.clearRect(0,0,i,s),r==="i")ay(e,i,s);else if(r==="c"){let l=iy(o,a);l&&l.candles&&l.candles.length>2?(sy(e,i,s,l,n.small),n.small||wl(e,i,qr[o]+" \xB7 "+a,"KRAKEN",l.stale)):n.small?gu(e,i,s,null," "):gu(e,i,s,qr[o]+" \xB7 "+a)}else{let l=ny(o);l?r==="f"?oy(e,i,s,l,qr[o]):ry(e,i,s,l,qr[o]):gu(e,i,s,qr[o])}n.tex&&(n.tex.needsUpdate=!0)}function Iu(n,t,e,i){let s={canvas:ie(n,t,()=>{}),spec:e,small:i};return hp(s),s.tex=ge(s.canvas),lp.push(s),s.tex}function up(){if(!Bo)return;let n=Bo.canvas,t=n.getContext("2d"),e=n.width,i=n.height;t.fillStyle="#050505",t.fillRect(0,0,e,i),t.font=`500 34px ${ye}`;let s=(pi&&pi.quotes||[]).filter(l=>l.sym!=="PAXG"),r=10;if(!s.length){for(t.fillStyle="rgba(233,237,245,.4)";r<e;){let l="LIVE PRICES UNAVAILABLE \xB7 NOTHING SHOWN RATHER THAN GUESSED    ";t.fillText(l,r,44),r+=t.measureText(l).width}Bo.tex.needsUpdate=!0;return}let o=s.map(l=>{let c=(qr[l.sym]||l.sym).split(" \xB7 ").pop(),h=l.sym.startsWith("GBP")?l.price.toFixed(4):Pu(l.price,l.currency),u=l.change_pct!=null&&l.change_pct>=0,d=l.change_pct==null?"":(u?"\u25B2 ":"\u25BC ")+Math.abs(l.change_pct).toFixed(2)+"%";return{name:c,px:h,ch:d,up:u,w:t.measureText(c).width+14+t.measureText(h).width+12+(d?t.measureText(d).width:0)+56}}),a=0;for(;r+o[a%o.length].w<=e;){let l=o[a++%o.length];t.fillStyle="#f1cd86",t.fillText(l.name,r,44),r+=t.measureText(l.name).width+14,t.fillStyle="#e9edf5",t.fillText(l.px,r,44),r+=t.measureText(l.px).width+12,l.ch&&(t.fillStyle=l.up?"#3fe08f":"#ff5a64",t.fillText(l.ch,r,44),r+=t.measureText(l.ch).width),r+=56}Bo.tex.needsUpdate=!0}async function ly(){let n=await cp();n&&(pi=n),lp.forEach(hp),up()}function _s(n,t,e,i,s,r,o){let a=String(t||"").split(/\s+/),l="",c=0;for(let h of a){let u=l?l+" "+h:h;if(n.measureText(u).width>s&&l){if(++c>o-1)return n.fillText(l.replace(/.{0,2}$/,"\u2026"),e,i),i+r;n.fillText(l,e,i),i+=r,l=h}else l=u}return l&&(n.fillText(l,e,i),i+=r),i}function Lu(n,t="glass"){return ie(1024,640,(e,i,s)=>{let[r,o]=ys(n.status);if(t==="poster"){let l=e.createLinearGradient(0,0,0,s);l.addColorStop(0,"#1a0c10"),l.addColorStop(1,"#050304"),e.fillStyle=l}else if(t==="board")e.fillStyle="#0b1410";else{let l=e.createLinearGradient(0,0,i,s);l.addColorStop(0,"rgba(18,22,30,.97)"),l.addColorStop(1,"rgba(6,8,12,.97)"),e.fillStyle=l}e.fillRect(0,0,i,s),e.strokeStyle="#c9a25a",e.lineWidth=6,e.strokeRect(14,14,i-28,s-28),e.strokeStyle="rgba(201,162,90,.35)",e.lineWidth=2,e.strokeRect(30,30,i-60,s-60),e.fillStyle="rgba(201,162,90,.9)",e.font=`500 26px ${ye}`,e.fillText((n._room||"").toUpperCase(),62,92),e.fillStyle="#f4efe6",e.font=`500 ${n.name.length>16?58:72}px ${kn}`,e.fillText(n.name,60,172),e.fillStyle=r,e.beginPath(),e.arc(76,228,13,0,7),e.fill(),e.font=`600 34px ${Re}`,e.fillText(o,102,240),e.fillStyle="rgba(233,237,245,.85)",e.font=`400 30px ${Re}`;let a=300;n.now&&(a=_s(e,n.now,62,a,i-124,40,3)+10),n.next&&(e.fillStyle="#f1cd86",e.font=`600 26px ${Re}`,e.fillText("NEXT",62,a+6),e.fillStyle="rgba(233,237,245,.85)",e.font=`400 30px ${Re}`,_s(e,n.next,150,a+6,i-210,38,2)),e.fillStyle="rgba(201,162,90,.8)",e.font=`500 22px ${ye}`,e.fillText("TAP TO OPEN",i-230,s-56)})}function Zs(n,t,e){return ie(1024,256,(i,s,r)=>{let o=i.createLinearGradient(0,0,0,r);o.addColorStop(0,"#15120d"),o.addColorStop(1,"#070605"),i.fillStyle=o,i.fillRect(0,0,s,r),i.strokeStyle="#c9a25a",i.lineWidth=5,i.strokeRect(10,10,s-20,r-20),i.textAlign="center",i.fillStyle="#f3dfb0",i.font=`500 76px ${kn}`,i.fillText(n,s/2,118),i.fillStyle="rgba(233,225,210,.75)",i.font=`500 32px ${ye}`,i.fillText(t,s/2,176),e&&(i.fillStyle=e.c,i.font=`600 28px ${Re}`,i.fillText(e.t,s/2,220))})}var M={};function cy(){let n=e=>new $e(e),t=(e,i)=>({bumpMap:e,bumpScale:i});M.floorMarble=n({map:Nt.marble,roughness:.1,metalness:.05,envMapIntensity:1.1,...t(Nt.marble,.4)}),M.blackMarble=new Je({map:Nt.blackMarble,roughness:.14,metalness:.1,clearcoat:1,clearcoatRoughness:.05}),M.wood=n({map:Nt.wood,roughness:.32,metalness:0,...t(Nt.wood,1.2)}),M.herring=n({map:Nt.herring,roughness:.3,...t(Nt.herring,1.5)}),M.ivory=n({map:Nt.ivory,roughness:.5,...t(Nt.ivory,2)}),M.panel=n({map:Nt.panel,roughness:.38,...t(Nt.panel,2.2)}),M.green=n({map:Nt.green,roughness:.7,...t(Nt.green,1.4)}),M.acoustic=n({map:Nt.acoustic,roughness:.9,...t(Nt.acoustic,3)}),M.stone=n({map:Nt.stone,roughness:.6,...t(Nt.stone,2)}),M.ceiling=n({color:13616822,roughness:.8}),M.ceilDark=n({color:1118228,roughness:.8}),M.gold=new Je({color:13937506,metalness:1,roughness:.2,clearcoat:.6,clearcoatRoughness:.15}),M.brass=n({color:11043914,metalness:1,roughness:.35}),M.chrome=n({color:14672874,metalness:1,roughness:.12}),M.logo=new Je({color:15264752,metalness:1,roughness:.16,clearcoat:1,clearcoatRoughness:.08}),M.black=new Je({color:723725,metalness:.3,roughness:.2,clearcoat:1,clearcoatRoughness:.08}),M.leather=n({map:Nt.leather,color:8006176,roughness:.42,...t(Nt.leather,1.6)}),M.blackLeather=n({map:Nt.leather,color:2762278,roughness:.38,...t(Nt.leather,1.6)}),M.velvet=new Je({color:6163480,roughness:.8,sheen:1,sheenColor:new Dt(16738938),sheenRoughness:.4}),M.carpet=n({map:Nt.carpet,roughness:1,...t(Nt.carpet,1.5)}),M.felt=n({map:Nt.felt,roughness:.95,...t(Nt.felt,1)}),M.rug=n({map:Nt.rug,roughness:.95,...t(Nt.rug,1.2)}),M.grass=n({map:Nt.grass,roughness:1,...t(Nt.grass,2)}),M.paving=n({map:Nt.paving,roughness:.45,...t(Nt.paving,1.5)}),M.hedge=n({color:1915426,roughness:1}),M.leaf=n({color:2771500,roughness:.85,...t(Nt.grass,4)}),M.trunk=n({color:2891800,roughness:1}),M.white=n({color:14275011,roughness:.45}),M.glass=new $e({color:10467268,metalness:.9,roughness:.05,transparent:!0,opacity:.16,depthWrite:!1,side:Xe}),M.water=n({color:661536,metalness:.9,roughness:.04}),M.led=new re({color:new Dt(1,.78,.48).multiplyScalar(1.5)}),M.ledSoft=new re({color:new Dt(1,.82,.6).multiplyScalar(.9)}),M.ledWhite=new re({color:new Dt(1,.95,.88).multiplyScalar(1.2)}),M.window=new re({map:ge(ie(128,512,(e,i,s)=>{let r=e.createLinearGradient(0,0,0,s);r.addColorStop(0,"#2a1a0e"),r.addColorStop(.55,"#a8743e"),r.addColorStop(1,"#ffcf8e"),e.fillStyle=r,e.fillRect(0,0,i,s),e.fillStyle="rgba(255,240,210,.12)",e.beginPath(),e.moveTo(0,s*.1),e.lineTo(i,0),e.lineTo(i,s*.3),e.lineTo(0,s*.5),e.fill(),e.fillStyle="#1a140c",e.fillRect(0,0,i,6),e.fillRect(0,s-6,i,6),e.fillRect(0,0,6,s),e.fillRect(i-6,0,6,s),e.fillRect(i/2-2,0,4,s);for(let o=s/4;o<s;o+=s/4)e.fillRect(0,o-2,i,4)}))}),M.flame=new re({color:new Dt(1,.5,.15).multiplyScalar(3)}),M.crystal=new $e({color:16777215,emissive:16769712,emissiveIntensity:1.1,metalness:.2,roughness:.05})}var Ii=new Ir({canvas:Be("#pl-gl"),antialias:!Ks,powerPreference:"high-performance"});Ii.setPixelRatio(Math.min(devicePixelRatio,Ks?1.5:1.75));Ii.toneMapping=Hs;Ii.toneMappingExposure=.85;Ii.shadowMap.enabled=!Ks;Ii.shadowMap.type=Gh;Ii.outputColorSpace=en;var mt=new us;mt.fog=new ka(723468,160,520);var Vt=new Ze(Ks?72:62,1,.1,1200),dn=[],Pi=[],Dn=[];function Su(n,t,e,i){let s=n.attributes.uv,r=[[i,e],[i,e],[t,i],[t,i],[t,e],[t,e]];for(let o=0;o<6;o++)for(let a=0;a<4;a++){let l=o*4+a;s.setXY(l,s.getX(l)*r[o][0],s.getY(l)*r[o][1])}return n}function V(n,t,e,i,s,r,o,a=mt,l=0){let c=Su(new we(n,t,e),n,t,e),h=new ot(c,i);return h.position.set(s,r,o),h.rotation.y=l,h.castShadow=h.receiveShadow=!0,a.add(h),h}function Ke(n,t,e,i,s,r,o,a,l=mt,c=0){let h=new ot(new An(n,t,e,3,i),s);return h.position.set(r,o,a),h.rotation.y=c,h.castShadow=h.receiveShadow=!0,l.add(h),h}function jt(n,t,e,i,s,r,o,a=24,l=mt){let c=new ot(new ve(n,t,e,a),i);return c.position.set(s,r,o),c.castShadow=c.receiveShadow=!0,l.add(c),c}function mi(n,t,e,i,s,r,o=0,a=0,l=mt){let c=new zn(n,t),h=new ot(c,e);return h.position.set(i,s,r),h.rotation.set(a,o,0,"YXZ"),l.add(h),h}function Qn(n,t,e,i,s,r){let o=new zn(n,t),a=o.attributes.uv;for(let c=0;c<a.count;c++)a.setXY(c,a.getX(c)*n,a.getY(c)*t);let l=new ot(o,e);return l.rotation.x=-Math.PI/2,l.position.set(i,s,r),l.receiveShadow=!0,mt.add(l),Pi.push(l),l}function dp(n,t,e,i){let s=new ot(new zn(n,t),M.rug);return s.rotation.x=-Math.PI/2,s.position.set(e,.012,i),s.receiveShadow=!0,mt.add(s),Pi.push(s),s}function _e(n,t,e,i=16766624,s=40,r=30){let o=new Fr(i,s*Al,r,1.8);return o.position.set(n,t,e),mt.add(o),o}function fn(n,t,e,i,s=mt,r=.7){let o=new li(new Wn({map:Nt.glow,color:16767400,transparent:!0,opacity:r,depthWrite:!1,blending:Tn}));return o.position.set(n,t,e),o.scale.set(i,i,1),s.add(o),o}function fp(n,t,e){let i=Math.cos(e),s=-Math.sin(e),r=Math.sin(e),o=Math.cos(e);return(a,l)=>[n+i*a+r*l,t+s*a+o*l]}var Vo=new Map;function ze(n,t,e,i,s,r,o=0,a=1,l,c){Vo.has(n)||Vo.set(n,{geo:t,mat:e,list:[]}),Vo.get(n).list.push([i,s,r,o,a,l??a,c??a])}function hy(){let n=new Ye;Vo.forEach(t=>{let e=new So(t.geo,t.mat,t.list.length);t.list.forEach((i,s)=>{n.position.set(i[0],i[1],i[2]),n.rotation.set(0,i[3],0),n.scale.set(i[4],i[5],i[6]),n.updateMatrix(),e.setMatrixAt(s,n.matrix)}),e.castShadow=e.receiveShadow=!0,mt.add(e)}),Vo.clear()}var Ae=.4,Al=.22,pn=5.05,et=10.2,Qt=15.8,ee={hall:{x:0,z:0,w:36,d:30,h:14,name:"Grand Hall",sub:"Paragi Palace"},board:{x:-9,z:-26,w:18,d:16,h:8,name:"The Boardroom",sub:"Paragi HQ",district:"hq"},studio:{x:11,z:-28,w:20,d:20,h:9,name:"Screening Room",sub:"Paragi Studio",district:"studio"},trade:{x:38,z:0,w:34,d:26,h:9,name:"The Trading Den",sub:"FIBY",district:"fiby"},lounge:{x:-33,z:0,w:24,d:20,h:7,name:"The Smokers' Lounge",sub:"Betting",district:"betting"},gallery:{x:0,z:-18.5,w:36,d:7,h:5,y:et,floor:1,name:"The Long Gallery",sub:"Every business \xB7 wins and losses"},study:{x:-10,z:-29,w:16,d:14,h:5,y:et,floor:1,name:"The Owner's Study",sub:"What needs you today"},ustair:{x:0,z:-29,w:4,d:14,h:7.6,y:et,floor:1,name:"The Roof Stair",sub:"Up to the Observatory",windows:!1},vault:{x:10,z:-29,w:16,d:14,h:5,y:et,floor:1,name:"The Vault",sub:"Money in and out"},roof:{x:0,z:-25.5,w:36,d:21,h:9,y:Qt,floor:2,name:"The Observatory",sub:"The whole business at a glance"}},Du=[{x0:-10.8,x1:-7.2,z0:-18,z1:-15,h:4.6,to:"board"},{x0:7.2,x1:10.8,z0:-18,z1:-15,h:4.6,to:"studio"},{x0:18,x1:21,z0:-1.8,z1:1.8,h:4.6,to:"trade"},{x0:-21,x1:-18,z0:-1.8,z1:1.8,h:4.6,to:"lounge"}];function Ln(n,t,e,i,s){let r=n.h,o=n.y||0;for(let[a,l]of Object.entries(t)){let c=a==="n"||a==="s",h=c?n.x-n.w/2-Ae/2:n.z-n.d/2+Ae/2,u=c?n.x+n.w/2+Ae/2:n.z+n.d/2-Ae/2,d=a==="n"?n.z-n.d/2:a==="s"?n.z+n.d/2:a==="w"?n.x-n.w/2:n.x+n.w/2,f=a==="n"||a==="w",m=(b,R,P,E)=>{let S=R-b;if(S<=.01||E-P<=.01)return;let L=(b+R)/2,O=E-P,T=c?[s,s,s,s,f?e:i,f?i:e]:[f?e:i,f?i:e,s,s,s,s],I=c?Su(new we(S,O,Ae),S,O,Ae):Su(new we(Ae,O,S),Ae,O,S),z=new ot(I,T);z.position.set(c?L:d,o+(P+E)/2,c?d:L),z.castShadow=z.receiveShadow=!0,mt.add(z)},v=(l||[]).slice().sort((b,R)=>b.o-R.o),g=h;for(let b of v){let R=b.y0||0;m(g,b.o-b.w/2,0,r),R&&m(b.o-b.w/2,b.o+b.w/2,0,R),m(b.o-b.w/2,b.o+b.w/2,R+b.h,r),g=b.o+b.w/2,b.bare||fy(a,d,b,f,o+R)}m(g,u,0,r);let p=f?1:-1,_=(b,R,P,E,S,L,O)=>{let T=(Ae/2+.02)*(O?-p:p);return mi(E,S,L,c?b:d+T,R,c?d+T:b,c?O?f?Math.PI:0:f?0:Math.PI:O?f?-Math.PI/2:Math.PI/2:f?Math.PI/2:-Math.PI/2)};if(n.windows!==!1&&!(n.noWin||[]).includes(a))for(let b=h+3;b<u-2.5;b+=n.win||4.5)v.some(R=>Math.abs(b-R.o)<R.w/2+1.4)||n.winSkip&&n.winSkip(a,b)||(_(b,o+r*.5,0,1.3,r*.58,M.window,!0),n.innerWin&&_(b,o+r*.5,0,1.1,r*.55,n.innerWin,!1),uy(c?b:d-p*(Ae/2),c?d-p*(Ae/2):b,c?p>0?Math.PI:0:p>0?-Math.PI/2:Math.PI/2,o+r*.5,1.3,r*.58));let y=u-h,x=(h+u)/2,A=(Ae/2+.03)*p;n.cove!==!1&&(V(c?y-.2:.05,.05,c?.05:y-.2,M.led,c?x:d+A,o+r-.35,c?d+A:x),V(c?y-.2:.05,.03,c?.03:y-.2,M.ledSoft,c?x:d+A,o+.06,c?d+A:x))}}var Gs={jamb:new we(.12,1,.16),head:new we(1,.14,.18),sill:new we(1,.1,.34),mull:new we(.035,1,.05),tran:new we(1,.035,.05),keys:new we(.3,.32,.12)};function uy(n,t,e,i,s,r){let o=fp(n,t,e),a=(l,c,h,u,d,f,m,v)=>{let[g,p]=o(u,f);ze(l,c,h,g,d,p,e,m,v,1)};a("wjamb",Gs.jamb,M.stone,-s/2-.06,i,.08,1,r+.2),a("wjamb",Gs.jamb,M.stone,s/2+.06,i,.08,1,r+.2),a("whead",Gs.head,M.stone,0,i+r/2+.13,.09,s+.5,1),a("wsill",Gs.sill,M.stone,0,i-r/2-.1,.14,s+.5,1),a("wkey",Gs.keys,M.gold,0,i+r/2+.22,.12,1,1),a("wmull",Gs.mull,M.gold,0,i,.03,1,r),[-.25,.25].forEach(l=>a("wtran",Gs.tran,M.gold,0,i+r*l,.03,s,1))}function dy(n,t,e,i,s,r,o=0){let a=new de;a.position.set(n,o,t),a.rotation.y=Math.atan2(-i,e),mt.add(a),V(s-.12,r-.2,.03,M.glass,s/2,r/2,0,a).castShadow=!1,V(.07,r,.07,M.gold,.035,r/2,0,a),V(.07,r,.07,M.gold,s-.035,r/2,0,a),V(s,.09,.07,M.gold,s/2,r-.045,0,a),V(s,.22,.07,M.gold,s/2,.11,0,a),V(s,.03,.05,M.gold,s/2,r*.48,0,a);let l=jt(.018,.018,1.1,M.chrome,s-.2,1.15,.09,12,a);jt(.018,.018,1.1,M.chrome,s-.2,1.15,-.09,12,a)}function fy(n,t,e,i,s=0){let r=n==="n"||n==="s",o=Ae+.16,a=.16,l=u=>V(r?a:o,e.h,r?o:a,M.gold,r?u:t,s+e.h/2,r?t:u);if(l(e.o-e.w/2-a/2),l(e.o+e.w/2+a/2),V(r?e.w+a*2:o,a,r?o:e.w+a*2,M.gold,r?e.o:t,s+e.h+a/2,r?t:e.o),V(r?e.w:.04,.04,r?.04:e.w,M.led,r?e.o:t,s+e.h-.06,r?t:e.o),e.open===!1)return;let c=i?1:-1,h=1.75;[-1,1].forEach(u=>{let d=e.o+u*e.w/2,f=-u,m=Math.cos(h),v=Math.sin(h),g=r?[f*m,c*v]:[c*v,f*m],p=r?d:t+c*(Ae/2+.02),_=r?t+c*(Ae/2+.02):d;dy(p,_,g[0],g[1],e.w/2-.02,e.h-.05,s)})}function qs(n,t,e){let i=n.y||0,s=new zn(n.w,n.d),r=new ot(s,t);return r.rotation.x=Math.PI/2,r.position.set(n.x,i+n.h-.02,n.z),mt.add(r),n.slab!==!1&&V(n.w+Ae+.8,.6,n.d+Ae+.8,M.stone,n.x,i+n.h+.32,n.z),n.trim!==!1&&pp(n),r}function pp(n){let t=(n.y||0)+n.h+.62,e=n.w+Ae+.8,i=n.d+Ae+.8;V(e,.06,.06,M.led,n.x,t,n.z-i/2),V(e,.06,.06,M.led,n.x,t,n.z+i/2),V(.06,.06,i,M.led,n.x-e/2,t,n.z),V(.06,.06,i,M.led,n.x+e/2,t,n.z),V(e+.1,.14,.14,M.gold,n.x,t-.12,n.z+i/2)}function py(n,t){let e=n.x1-n.x0,i=n.z1-n.z0,s=(n.x0+n.x1)/2,r=(n.z0+n.z1)/2;Qn(e,i+.5,M.blackMarble,s,.005,r),i>e?(V(Ae,n.h,i,t,n.x0-Ae/2,n.h/2,r),V(Ae,n.h,i,t,n.x1+Ae/2,n.h/2,r),V(.04,.04,i,M.led,n.x0+.05,n.h-.1,r),V(.04,.04,i,M.led,n.x1-.05,n.h-.1,r)):(V(e,n.h,Ae,t,s,n.h/2,n.z0-Ae/2),V(e,n.h,Ae,t,s,n.h/2,n.z1+Ae/2),V(e,.04,.04,M.led,s,n.h-.1,n.z0+.05),V(e,.04,.04,M.led,s,n.h-.1,n.z1-.05)),V(e+Ae*2,.4,i,M.stone,s,n.h+.2,r);let a=mi(e,i,M.ceilDark,s,n.h-.01,r,0,Math.PI/2)}function mp(n){let t=.008333333333333333*n,e=a=>(a-113)*t,i=a=>(120-a)*t,s=a=>{let l=new ci;return a.forEach(([c,h],u)=>u?l.lineTo(e(c),i(h)):l.moveTo(e(c),i(h))),l.closePath(),l},r=[s([[22,100],[46,93],[46,226],[22,233]]),s([[57,56],[81,49],[81,213],[57,220]]),s([[91,30],[114,30],[114,199],[91,206]])],o=new ci;return o.moveTo(e(91),i(5)),o.lineTo(e(148),i(5)),o.bezierCurveTo(e(222),i(5),e(222),i(142),e(150),i(142)),o.lineTo(e(114),i(153)),o.lineTo(e(114),i(124)),o.lineTo(e(146),i(115)),o.bezierCurveTo(e(188),i(112),e(188),i(33),e(146),i(33)),o.lineTo(e(91),i(33)),o.closePath(),[...r,o]}function Jr(n,t,e,i,s,r=mt){let o=new de;o.position.set(n,t,e),o.rotation.y=s,r.add(o);let a=new ot(new ds(mp(i*1.05),{depth:.14*i,bevelEnabled:!0,bevelThickness:.025*i,bevelSize:.018*i,bevelSegments:3,curveSegments:24}),M.logo);a.castShadow=!0,o.add(a);let l=new ot(new Ie(1.45*i,.045*i,8,6),M.gold);l.rotation.z=Math.PI/6,o.add(l);let c=new ot(new Ie(1.62*i,.02*i,6,6),M.led);c.rotation.z=Math.PI/6,o.add(c);let h=new ot(new bi(1.75*i,6),new re({color:new Dt(1,.75,.45).multiplyScalar(.35),transparent:!0,opacity:.55}));return h.rotation.z=Math.PI/6,h.position.z=-.04,o.add(h),o}function an(n,t,e,i,s,r,o,a=!0,l=mt){let c=ge(n),h=a?new re({map:c,transparent:!0,toneMapped:!1}):new $e({map:c,emissive:16777215,emissiveMap:c,emissiveIntensity:.9,roughness:.3}),u=mi(t,e,h,i,s,r,o,0,l);return u.userData.tex=c,u}var gp=[],fi={};function xp(n,t,e){if(!_u)return;let i=Math.min(devicePixelRatio,1.5)*.6,s=new Fo(new zn(n.w,n.d),{textureWidth:innerWidth*i,textureHeight:innerHeight*i,color:10132122,clipBias:.003});s.rotation.x=-Math.PI/2,s.position.set(n.x,-.004,n.z),s.userData.room=n,mt.add(s),gp.push(s);let r=t.clone();return r.transparent=!0,r.opacity=e,r.depthWrite=!0,r}function my(){let n=ee.hall;n.innerWin=M.ledSoft,n.win=4.5,Qn(n.w,n.d,xp(n,M.floorMarble,.8)||M.floorMarble,n.x,0,n.z);let t=new ot(new bi(4.2,64),M.blackMarble);t.rotation.x=-Math.PI/2,t.position.set(0,.01,2),mt.add(t);let e=new ot(new Yn(4.2,4.42,64),M.gold);e.rotation.x=-Math.PI/2,e.position.set(0,.012,2),mt.add(e);let i=new ot(new Yn(4.5,4.54,64),M.led);i.rotation.x=-Math.PI/2,i.position.set(0,.013,2),mt.add(i);let s=new ot(new Dr(mp(1.9),24),M.logo);s.rotation.x=-Math.PI/2,s.position.set(0,.015,2),mt.add(s),[[10.6,4.2],[-5,2.6]].forEach(([T,I])=>{V(3.2,.02,I,M.black,0,.01,T),V(.05,.025,I,M.led,-1.62,.012,T),V(.05,.025,I,M.led,1.62,.012,T)}),V(3.2,.02,7,M.black,0,.011,10.2),n.noWin=["n"],n.winSkip=(T,I)=>(T==="e"||T==="w")&&I<-2,Ln(n,{n:[{o:-9,w:3.6,h:4.6},{o:9,w:3.6,h:4.6},{o:-15,w:2.4,h:3,y0:et},{o:15,w:2.4,h:3,y0:et}],s:[{o:0,w:5,h:8}],e:[{o:0,w:3.6,h:4.6}],w:[{o:0,w:3.6,h:4.6}]},M.ivory,M.stone,M.stone);let r=n.h-1.5,o=new ve(.36,.4,r,64,24);{let T=o.attributes.position;for(let I=0;I<T.count;I++){let z=T.getX(I),F=T.getZ(I),H=Math.atan2(F,z);if(Math.hypot(z,F)<.01)continue;let K=1-.045*Math.max(0,Math.cos(H*20))**2;T.setX(I,z*K),T.setZ(I,F*K)}o.computeVertexNormals()}let a=T=>new qn(T.map(([I,z])=>new ht(I,z)),48),l=a([[0,0],[.42,0],[.46,.06],[.44,.12],[.5,.2],[.62,.38],[.66,.46],[.66,.58],[0,.58]]),c=a([[0,0],[.62,0],[.62,.14],[.56,.2],[.52,.3],[.46,.36],[.42,.46],[0,.46]]),h=new ve(.03,.03,r-.6,8),u=new we(1.5,.2,1.5),d=[];for(let T=-15.75;T<=15.8;T+=4.5)Math.abs(T)>4||d.push([T,-n.d/2+.38,0]);for(let T=-15.75;T<=15.8;T+=4.5)Math.abs(T)<3.5||d.push([T,n.d/2-.38,Math.PI]);for(let T=-12;T<=12.1;T+=4.5)Math.abs(T)<2.6||(d.push([-n.w/2+.38,T,Math.PI/2]),d.push([n.w/2-.38,T,-Math.PI/2]));d.forEach(([T,I,z])=>{let F=Math.sin(z)*.48,H=Math.cos(z)*.48,B=T+F-Math.sin(z)*.38,K=I+H-Math.cos(z)*.38;ze("pil",o,M.white,B,.46+r/2,K,z),ze("capL",l,M.gold,B,.46+r,K,z),ze("baseL",c,M.gold,B,0,K,z),ze("abac",u,M.white,B,n.h-.3,K,z),ze("pled",h,M.led,T+Math.sin(z)*.02,n.h/2,I+Math.cos(z)*.02,z)});let f=new ci;f.moveTo(-n.w/2,-n.d/2),f.lineTo(n.w/2,-n.d/2),f.lineTo(n.w/2,n.d/2),f.lineTo(-n.w/2,n.d/2);let m=new Ns;m.absarc(0,-2,7,0,Math.PI*2,!0),f.holes.push(m);let v=new ot(new Dr(f,48),M.ceiling);v.rotation.x=Math.PI/2,v.position.set(0,n.h-.02,0),mt.add(v);let g=new ot(new ds(f,{depth:.7,bevelEnabled:!1,curveSegments:48}),M.stone);g.rotation.x=-Math.PI/2,g.position.set(0,n.h+.02,0),mt.add(g),pp(n);let p=new we(2.6,.25,2.6);for(let T=-15;T<=15;T+=3.4)for(let I=-12.6;I<=12.6;I+=3.4)Math.hypot(T,I+2)<8.6||(ze("cof",p,M.white,T,n.h-.14,I),ze("cofl",new we(2,.02,2),M.ledSoft,T,n.h-.27,I,0,1));let _=new ot(new Ie(7,.16,10,96),M.gold);_.rotation.x=Math.PI/2,_.position.set(0,n.h-.05,-2),mt.add(_);let y=new ot(new Ie(7.25,.04,6,96),M.led);y.rotation.x=Math.PI/2,y.position.set(0,n.h-.12,-2),mt.add(y);let x=new ot(new hn(7.4,48,20,0,Math.PI*2,0,Math.PI/2),M.glass);x.position.set(0,n.h+.7,-2),mt.add(x);for(let T=0;T<16;T++){let I=T/16*Math.PI*2,z=new ot(new Ie(7.4,.07,6,40,Math.PI/2),M.gold);z.position.set(0,n.h+.7,-2),z.rotation.set(0,I,Math.PI/2,"YXZ"),z.rotation.order="YXZ",mt.add(z)}for(let T=1;T<4;T++){let I=T/4*Math.PI/2,z=7.4*Math.cos(I),F=new ot(new Ie(z,.05,6,64),T===1?M.led:M.gold);F.rotation.x=Math.PI/2,F.position.set(0,n.h+.7+7.4*Math.sin(I),-2),mt.add(F)}jt(.9,1.1,1.6,M.gold,0,n.h+8.6,-2,8),jt(.05,.05,2.6,M.gold,0,n.h+10.4,-2,6);let A=new de;A.position.set(0,n.h+3,-2),mt.add(A);let b=new ve(.035,.035,1,6);[[3.4,7.2,46],[2.5,6,34],[1.6,4.9,24],[.8,3.9,12]].forEach(([T,I,z],F)=>{let H=new ot(new Ie(T,.06,8,64),M.gold);H.rotation.x=Math.PI/2,H.position.y=I-n.h-3+1.2,A.add(H);let B=new So(b,M.crystal,z),K=new Ye;for(let nt=0;nt<z;nt++){let pt=nt/z*Math.PI*2,bt=1.2+nt%3*.5+F*.2;K.position.set(Math.cos(pt)*T,H.position.y-bt/2,Math.sin(pt)*T),K.scale.set(1,bt,1),K.updateMatrix(),B.setMatrixAt(nt,K.matrix)}A.add(B)});let R=new ot(new ve(.06,.06,6,8),M.gold);R.position.y=1.8,A.add(R),fn(0,-1.3,0,7,A,.55),Dn.push(T=>{A.rotation.y=T*.05});let P=ge(ie(64,256,(T,I,z)=>{let F=T.createLinearGradient(0,0,0,z);F.addColorStop(0,"rgba(255,236,200,.0)"),F.addColorStop(.15,"rgba(255,236,200,.55)"),F.addColorStop(1,"rgba(255,220,170,0)"),T.fillStyle=F,T.fillRect(0,0,I,z);let H=T.createLinearGradient(0,0,I,0);H.addColorStop(0,"rgba(0,0,0,1)"),H.addColorStop(.5,"rgba(0,0,0,0)"),H.addColorStop(1,"rgba(0,0,0,1)"),T.globalCompositeOperation="destination-out",T.fillStyle=H,T.fillRect(0,0,I,z)})),E=new re({map:P,transparent:!0,opacity:.16,depthWrite:!1,blending:Tn,side:Xe,fog:!1});for(let T=0;T<7;T++){let I=new ot(new zn(2.4+xt()*2,16),E),z=T/7*Math.PI;I.position.set(Math.cos(z)*2.2-1.5,n.h-6.5,-2+Math.sin(z)*2.2+3),I.rotation.set(-.28,z,.2-xt()*.4,"YXZ"),mt.add(I)}{let I=new Ge,z=new Float32Array(260*3);for(let H=0;H<260;H++)z[H*3]=(xt()-.5)*30,z[H*3+1]=xt()*12,z[H*3+2]=(xt()-.5)*26;I.setAttribute("position",new Mn(z,3));let F=new Ga(I,new Eo({map:Nt.glow,size:.07,transparent:!0,opacity:.55,depthWrite:!1,blending:Tn,color:16769720}));mt.add(F),Dn.push(H=>{F.rotation.y=H*.008,F.position.y=Math.sin(H*.2)*.2})}_e(0,9.5,-2,16768176,260,46),_e(-12,6,8,16765600,60,22),_e(12,6,8,16765600,60,22),_e(0,6,-11,16765600,70,22);let S=12;for(let T=0;T<S;T++){let I=-6.5-T*.52;V(7-T*.05,.42,.54,M.blackMarble,0,.21+T*.42,I),V(7-T*.05,.02,.04,M.led,0,.43+T*.42,I+.26)}V(12,5.05,2.6,M.blackMarble,0,2.52,-13.7),V(12,.04,.04,M.led,0,5.07,-12.4),[-3.6,3.6].forEach(T=>{let F=V(.04,1,6.6,M.glass,T,3.1,-9.4);F.rotation.x=-Math.atan2(5,6.3);let H=V(.08,.08,6.6+.4,M.gold,T,3.65,-9.4);H.rotation.x=F.rotation.x}),[-1,1].forEach(T=>vs([T*3.62,pn,-12.42],[T*6,pn,-12.42])),Jr(0,8.1,-14.72,1.35,0),fn(0,8.1,-14.6,7,mt,.3),gy(),[[-14,11],[14,11],[-14,-11],[14,-11]].forEach(([T,I])=>{jt(.9,.7,1.1,M.gold,T,.55,I,24),jt(.08,.1,2,M.trunk,T,2,I,8);for(let z=0;z<6;z++){let F=new ot(new fs(.8+xt()*.3,3),M.leaf);F.position.set(T+(xt()-.5)*1.1,3.2+xt()*1.1,I+(xt()-.5)*1.1),F.castShadow=!0,mt.add(F)}V(.9,.03,.9,M.led,T,1.1,I)}),[[-8,9],[8,9]].forEach(([T,I])=>{Ke(3,.45,.9,.1,M.blackLeather,T,.5,I),V(3,.25,.9,M.gold,T,.15,I)});let L=ie(640,900,(T,I,z)=>{T.fillStyle="rgba(8,8,10,.85)",T.fillRect(0,0,I,z),T.strokeStyle="#c9a25a",T.lineWidth=4,T.strokeRect(12,12,I-24,z-24),T.textAlign="center",T.fillStyle="#f3dfb0",T.font=`500 54px ${kn}`,T.fillText("PARAGI",I/2,100),T.font=`500 24px ${ye}`,T.fillStyle="rgba(233,225,210,.7)",T.fillText("PALACE DIRECTORY",I/2,140),T.textAlign="left",[["North west","The Boardroom","Paragi HQ"],["North east","Screening Room","Studio"],["East wing","The Trading Den","FIBY"],["West wing","Smokers' Lounge","Betting"],["Up the stairs","Gallery \xB7 Study \xB7 Vault","Wins \xB7 what needs you \xB7 money"],["The roof","The Observatory","The whole business"],["Grounds","The Villages","Webly \xB7 Fiverr"]].forEach((H,B)=>{let K=210+B*98;T.fillStyle="rgba(201,162,90,.9)",T.font=`500 22px ${ye}`,T.fillText(H[0].toUpperCase(),60,K),T.fillStyle="#f4efe6",T.font=`500 40px ${kn}`,T.fillText(H[1],60,K+46),T.fillStyle="rgba(233,237,245,.7)",T.font=`400 24px ${Re}`,T.fillText(H[2],60,K+80)})}),O=new de;O.position.set(5.2,0,11.5),O.rotation.y=-.5,mt.add(O),V(.12,3.6,.12,M.gold,-.95,1.8,0,O),V(.12,3.6,.12,M.gold,.95,1.8,0,O),an(L,1.8,2.5,0,2.2,.02,0,!0,O),V(2.1,.1,.3,M.black,0,.05,0,O),[["board",-9,5.4,-14.77,0],["studio",9,5.4,-14.77,0],["trade",17.77,5.4,0,-Math.PI/2],["lounge",-17.77,5.4,0,Math.PI/2]].forEach(([T,I,z,F,H])=>{let B=ee[T],K=an(Zs(B.name.replace("The ","").toUpperCase(),B.sub.toUpperCase(),B.badge),3.6,.9,I,z,F,H);K.userData.go=T,dn.push(K),B.plaque=K})}function xs(n,t,e,i,s=mt){let r=new D(...n),o=new D(...t),a=new D().subVectors(o,r),l=a.length(),c=new ot(new ve(e,e,l,10),i);return c.position.copy(r).addScaledVector(a,.5),c.quaternion.setFromUnitVectors(new D(0,1,0),a.normalize()),c.castShadow=!0,s.add(c),c}function vs(n,t,e=1.05){let i=new Ge,s=[n[0],n[1]+.1,n[2],t[0],t[1]+.1,t[2],t[0],t[1]+e-.06,t[2],n[0],n[1]+e-.06,n[2]];i.setAttribute("position",new ue(s,3)),i.setIndex([0,1,2,0,2,3]),i.computeVertexNormals();let r=new ot(i,M.glass);mt.add(r);let o=(c,h)=>[c[0],c[1]+h,c[2]];xs(o(n,e),o(t,e),.045,M.gold),xs(o(n,e-.07),o(t,e-.07),.012,M.led),xs(o(n,.06),o(t,.06),.03,M.gold);let a=Math.hypot(t[0]-n[0],t[2]-n[2]),l=Math.max(1,Math.round(a/1.6));for(let c=0;c<=l;c++){let h=c/l,u=[n[0]+(t[0]-n[0])*h,n[1]+(t[1]-n[1])*h,n[2]+(t[2]-n[2])*h];xs(o(u,.06),o(u,e),.022,M.gold)}}function gy(){let e=(et-pn)/12,i=Math.atan2(et-pn,12*.52),s=Math.hypot(et-pn,12*.52);[-1,1].forEach(r=>{for(let h=0;h<12;h++){let u=r*(6+.52*(h+.5)),d=pn+e*(h+1);V(.52+.02,.44,2.4,M.blackMarble,u,d-.22,-13.7),V(.04,.02,2.4,M.led,r*(6+.52*h+.03),d+.005,-13.7)}let o=V(s,.5,2.4,M.blackMarble,r*(6+12*.52/2),(pn+et)/2-.62,-13.7);o.rotation.z=r*i;let a=V(s,.03,.03,M.led,r*(6+12*.52/2),(pn+et)/2-.9,-12.52);a.rotation.z=r*i,vs([r*6,pn,-12.5],[r*12.24,et,-12.5]);let l=(h,u,d,f)=>{let m=Math.abs(u-h),v=Math.abs(f-d),g=(h+u)/2,p=(d+f)/2,_=V(m,.5,v,M.blackMarble,g,et-.25,p);return Pi.push(_),_};l(r*12.24,r*18,-15,-12.2),l(r*15.2,r*18,-12.2,-3.1),V(.06,.14,9.1,M.gold,r*15.18,et-.45,-7.65),V(.03,.03,9.1,M.led,r*15.16,et-.55,-7.65),V(2.9,.14,.06,M.gold,r*16.6,et-.45,-3.08),V(3,.14,.06,M.gold,r*13.72,et-.45,-12.18),V(3,.03,.03,M.led,r*13.72,et-.55,-12.16);for(let h=-11;h<=-4;h+=3.5)V(.3,1.1,.5,M.gold,r*17.65,et-.9,h),fn(r*16.6,et-.6,h,1.2,mt,.45);vs([r*12.24,et,-12.2],[r*15.2,et,-12.2]),vs([r*15.2,et,-12.2],[r*15.2,et,-3.1]),vs([r*15.2,et,-3.1],[r*17.8,et,-3.1]);let c=an(Zs("THE LONG GALLERY","UPPER FLOOR"),2.8,.7,r*15,et+3.55,-14.77,0);c.userData.go="gallery",dn.push(c)}),_e(0,pn+4.5,-11,16768176,70,18)}var Ys={};function vp(n){let t=e=>n.filter(i=>i.status===e).length;return{all:n.length,needs:t("needs"),run:t("run"),build:t("build"),wins:n.filter(e=>e.best),waits:n.filter(e=>e.status==="needs"||e.wait)}}function xy(n,t,e){let i=vp(t);return ie(1024,760,(s,r,o)=>{let a=s.createLinearGradient(0,0,0,o);a.addColorStop(0,"#13151b"),a.addColorStop(1,"#07080b"),s.fillStyle=a,s.fillRect(0,0,r,o),s.strokeStyle="rgba(201,162,90,.5)",s.lineWidth=2,s.strokeRect(22,22,r-44,o-44),s.fillStyle="#f3dfb0",s.font=`500 70px ${kn}`,s.fillText(n.name.toUpperCase(),56,112),s.fillStyle="rgba(201,162,90,.9)",s.font=`500 24px ${ye}`,s.fillText((e||"").toUpperCase()+" \xB7 TAP TO GO THERE",58,150),[[i.needs,"NEED YOU","#ff8a8a"],[i.run,"RUNNING","#7fe0b4"],[i.build,"TESTING","#f1cd86"],[i.all,"PROJECTS","#c9d2e0"]].forEach(([h,u,d],f)=>{let m=56+f*232;s.fillStyle="rgba(255,255,255,.04)",s.fillRect(m,182,210,118),s.fillStyle=d,s.font=`600 58px ${Re}`,s.fillText(String(h),m+20,252),s.font=`500 19px ${ye}`,s.fillStyle="rgba(233,237,245,.7)",s.fillText(u,m+22,284)});let c=356;s.font=`500 22px ${ye}`,s.fillStyle="#7fe0b4",s.fillText("WINS",56,c),c+=38,s.font=`400 26px ${Re}`,s.fillStyle="#e9ecf2",i.wins.length||(s.fillStyle="rgba(233,237,245,.5)",s.fillText("No wins logged yet.",56,c),c+=36),i.wins.slice(0,2).forEach(h=>{s.fillStyle="#e9ecf2",c=_s(s,h.name+": "+h.best,56,c,r-112,32,2)+6}),c=Math.max(c+12,540),s.font=`500 22px ${ye}`,s.fillStyle="#ff8a8a",s.fillText("NEEDS YOU OR BLOCKED",56,c),c+=38,s.font=`400 26px ${Re}`,i.waits.length||(s.fillStyle="rgba(233,237,245,.5)",s.fillText("Nothing waiting on you.",56,c)),i.waits.slice(0,2).forEach(h=>{s.fillStyle="#e9ecf2",c=_s(s,h.name+": "+(h.wait||h.next||"needs a look"),56,c,r-112,32,2)+6})})}function vy(n){return ie(1600,640,(t,e,i)=>{let s=t.createLinearGradient(0,0,0,i);s.addColorStop(0,"#15130f"),s.addColorStop(1,"#08070a"),t.fillStyle=s,t.fillRect(0,0,e,i),t.strokeStyle="#c9a25a",t.lineWidth=4,t.strokeRect(10,10,e-20,i-20),t.textAlign="center",t.fillStyle="#f3dfb0",t.font=`500 64px ${kn}`,t.fillText("WINS AND LOSSES",e/2,96),t.fillStyle="rgba(233,225,210,.7)",t.font=`500 24px ${ye}`,t.fillText(te?"FROM THE SNAPSHOT OF "+js(te.snapshot).toUpperCase()+(te.stale?" \xB7 MAY BE OUT OF DATE":""):"NO DATA LOADED",e/2,136),t.textAlign="left";let r=(o,a,l,c,h)=>{t.fillStyle=l,t.font=`500 26px ${ye}`,t.fillText(a,o,200);let u=250;c.length||(t.fillStyle="rgba(233,237,245,.5)",t.font=`400 28px ${Re}`,t.fillText("Nothing to show.",o,u)),c.slice(0,5).forEach(d=>{t.fillStyle=l,t.beginPath(),t.arc(o+8,u-9,7,0,7),t.fill(),t.fillStyle="#f4efe6",t.font=`600 28px ${Re}`,t.fillText(d.name,o+26,u),t.font=`400 24px ${Re}`,t.fillStyle="rgba(233,237,245,.72)",_s(t,h(d),o+26,u+32,660,28,1),u+=76})};r(70,"WINS","#7fe0b4",n.filter(o=>o.best),o=>o.best),r(830,"LOSSES \xB7 NEEDS YOU \xB7 BLOCKED","#ff8a8a",n.filter(o=>o.status==="needs"||o.wait).sort((o,a)=>(a.status==="needs")-(o.status==="needs")),o=>o.wait||o.next||"Needs a look")})}function $f(n,t,e,i,s,r){let o=new de;o.position.set(n,t,e),o.rotation.y=r,mt.add(o);let a=.14;return V(i+.3,s+.3,.05,M.black,0,0,-.03,o),[[0,s/2+a/2,i+a*2,a],[0,-s/2-a/2,i+a*2,a]].forEach(([l,c,h,u])=>V(h,u,.12,M.gold,l,c,.03,o)),[[-i/2-a/2],[i/2+a/2]].forEach(([l])=>V(a,s,.12,M.gold,l,0,.03,o)),V(i*.5,.05,.07,M.brass,0,s/2+.32,.22,o),V(i*.46,.015,.02,M.ledWhite,0,s/2+.3,.25,o),fn(0,s/2+.1,.3,i*.9,o,.16),o}function yy(){Nt.silk=ge(ie(512,512,(n,t,e)=>{n.fillStyle="#17191f",n.fillRect(0,0,t,e),n.strokeStyle="rgba(201,162,90,.13)",n.lineWidth=2;for(let i=0;i<e;i+=128)for(let s=0;s<t;s+=128){let r=i/128%2?64:0;n.beginPath(),n.ellipse(s+r+64,i+64,26,48,0,0,7),n.stroke(),n.beginPath(),n.moveTo(s+r+64,i+10),n.lineTo(s+r+64,i+118),n.stroke()}Kn(n,t,e,7e3,.05)}),1.4),Nt.steel=ge(ie(512,512,(n,t,e)=>{n.fillStyle="#2a2d33",n.fillRect(0,0,t,e);for(let i=0;i<900;i++){n.strokeStyle=`rgba(${xt()>.5?"255,255,255":"0,0,0"},${.03+xt()*.05})`,n.beginPath();let s=xt()*e;n.moveTo(0,s),n.lineTo(t,s+(xt()-.5)*4),n.stroke()}n.strokeStyle="rgba(0,0,0,.6)",n.lineWidth=4,n.strokeRect(0,0,t,e),n.fillStyle="rgba(201,162,90,.5)",[[18,18],[t-18,18],[18,e-18],[t-18,e-18]].forEach(([i,s])=>{n.beginPath(),n.arc(i,s,5,0,7),n.fill()})}),1.6),Nt.books=ge(ie(1024,256,(n,t,e)=>{n.fillStyle="#0b0806",n.fillRect(0,0,t,e);let i=6,s=["#4a1a14","#1d2a3a","#2a3a22","#3a2a14","#141414","#5a4020","#30202e","#6a5a40"];for(;i<t-10;){let r=14+xt()*22,o=e*(.62+xt()*.34);n.fillStyle=s[Math.floor(xt()*s.length)],n.fillRect(i,e-o,r,o),n.fillStyle="rgba(201,162,90,.7)",n.fillRect(i+2,e-o+14,r-4,3),n.fillRect(i+2,e-26,r-4,3),n.fillStyle="rgba(255,255,255,.06)",n.fillRect(i,e-o,3,o),i+=r+1+(xt()<.08?18:0)}})),Nt.dusk=ge(ie(256,512,(n,t,e)=>{let i=n.createLinearGradient(0,0,0,e);i.addColorStop(0,"#0d1424"),i.addColorStop(.55,"#3a2a3a"),i.addColorStop(.8,"#a8643a"),i.addColorStop(1,"#2a1a12"),n.fillStyle=i,n.fillRect(0,0,t,e);for(let s=0;s<60;s++)n.fillStyle=`rgba(255,${200+xt()*40},150,${.4+xt()*.6})`,n.fillRect(xt()*t,e*.82+xt()*e*.14,2,2);for(let s=0;s<40;s++)n.fillStyle="rgba(255,255,255,.6)",n.fillRect(xt()*t,xt()*e*.4,1,1);n.fillStyle="#16120d",n.fillRect(0,0,t,8),n.fillRect(0,e-8,t,8),n.fillRect(0,0,8,e),n.fillRect(t-8,0,8,e),n.fillRect(t/2-3,0,6,e),n.fillRect(0,e*.3,t,5)})),M.silk=new $e({map:Nt.silk,roughness:.7,bumpMap:Nt.silk,bumpScale:.8}),M.steel=new $e({map:Nt.steel,metalness:.75,roughness:.38}),M.books=new $e({map:Nt.books,roughness:.8}),M.dusk=new re({map:Nt.dusk}),M.slate=new $e({map:Nt.paving,color:6972766,roughness:.55,bumpMap:Nt.paving,bumpScale:1.2}),M.goldBar=new Je({color:14726234,metalness:1,roughness:.18,clearcoat:.8})}function xl(n,t,e,i,s,r){return Qn(n,t,e,i,s,r)}function _y(n,t,e,i,s,r,o){let a=an(n,t,e,i,s,r,o);return V(t+.16,e+.16,.08,M.black,i-Math.sin(o)*.05,s,r-Math.cos(o)*.05,mt,o),a}function My(n,t,e,i){let s=r=>i[r.id]||(Rl.find(o=>o.district===r.id)||{}).k;V(36.8,.6,21.3,M.stone,0,et-.3,-25.85),V(19.2,1,17.2,M.stone,-9,et-1.1,-26);{let r=ee.gallery;r.innerWin=M.dusk,r.slab=!1,r.trim=!1,xl(r.w,r.d,M.herring,r.x,et+.002,r.z);let o=Qn(30,2.2,M.rug,0,et+.012,r.z+.3);o.receiveShadow=!0,Ln(r,{e:[],w:[]},M.silk,M.stone,M.stone),qs(r,M.ceilDark),[[-17.1,1.8],[0,27.6],[17.1,1.8]].forEach(([d,f])=>V(f,5,.06,M.silk,d,et+2.5,-15.24)),[-15,15].forEach(d=>V(2.4,2,.06,M.silk,d,et+4,-15.24));for(let d=-16;d<=16;d+=4)V(.16,.22,r.d,M.gold,d,et+r.h-.14,r.z);V(r.w-.4,.05,.05,M.led,0,et+r.h-.32,r.z-r.d/2+.25),V(r.w-.4,.05,.05,M.led,0,et+r.h-.32,r.z+r.d/2-.3),[[-21.76,[[-17.8,-11.3],[-8.7,-1.7],[1.7,8.7],[11.3,17.8]]],[-15.3,[[-17.8,-16.3],[-13.7,13.7],[16.3,17.8]]]].forEach(([d,f])=>{f.forEach(([m,v])=>{V(v-m,1.1,.05,M.panel,(m+v)/2,et+.55,d),V(v-m,.05,.08,M.gold,(m+v)/2,et+1.12,d)}),V(r.w-.4,.04,.06,M.gold,0,et+3.72,d)});let a=[-14.6,-5.2,5.2,14.6],l=["hq","fiby","betting","studio"],c=e.filter(d=>!i[d.id]),h=[-8.6,8.6,-12,12],u=(d,f,m,v)=>{let g=n[d.id]||[],p=s(d);$f(f,et+2.45,m,3.2,2.38,v);let _=an(xy(d,g,p&&ee[p]?ee[p].name:""),3.2,2.38,f,et+2.45,m+Math.cos(v)*.07,v);p&&(_.userData.go=p,dn.push(_))};l.forEach((d,f)=>{let m=e.find(v=>v.id===d)||{id:d,name:d.toUpperCase()};u(m,a[f],-21.74,0)}),c.slice(0,4).forEach((d,f)=>u(d,h[f],-15.32,Math.PI)),$f(0,et+2.4,-15.32,5.6,2.24,Math.PI),an(vy(t),5.6,2.24,0,et+2.4,-15.39,Math.PI),[[-4,-18.2],[4,-18.2]].forEach(([d,f])=>{Ke(2.6,.42,.8,.1,M.blackLeather,d,et+.48,f),V(2.6,.22,.8,M.gold,d,et+.13,f)}),_e(-9,et+3.8,r.z,16770756,70,16),_e(9,et+3.8,r.z,16770756,70,16)}{let r=ee.study;r.innerWin=M.dusk,r.slab=!1,r.trim=!1,r.win=4.2,r.noWin=["e","s","w"],r.winSkip=(p,_)=>p==="n"&&Math.abs(_-r.x)<1.6,xl(r.w,r.d,M.herring,r.x,et+.002,r.z);let o=Qn(8,6,M.rug,r.x,et+.012,r.z+1.2);o.receiveShadow=!0,Ln(r,{n:[],w:[]},M.panel,M.stone,M.stone),Ln(r,{e:[]},M.panel,M.ivory,M.stone),Ln(r,{s:[{o:r.x,w:2.4,h:3.1}]},M.panel,M.silk,M.stone),qs(r,M.ceilDark);for(let p=r.x-7;p<=r.x+7;p+=1.4)V(.14,.2,r.d-.4,M.wood,p,et+r.h-.1,r.z);let a=_y(Sy(t),5,2.81,r.x,et+2.75,r.z-r.d/2+.3,0);a.userData.act="brief",dn.push(a),Ys.brief=a;let l=r.z-3.4,c=V(3.4,.08,1.5,M.wood,r.x,et+.8,l);c.userData.sit="desk",dn.push(c),V(3.44,.03,1.54,M.gold,r.x,et+.755,l),[-1,1].forEach(p=>V(.9,.74,1.3,M.wood,r.x+p*1.1,et+.37,l)),V(1.4,.5,.05,M.wood,r.x,et+.5,l-.64),jt(.1,.14,.04,M.brass,r.x+1.2,et+.86,l-.3,16),xs([r.x+1.2,et+.86,l-.3],[r.x+1,et+1.4,l-.2],.015,M.brass);let h=jt(.06,.2,.2,M.black,r.x+.98,et+1.42,l-.18,20);h.castShadow=!1,fn(r.x+.98,et+1.3,l-.18,.8,mt,.5),V(.7,.025,.46,M.black,r.x-.4,et+.85,l),V(.66,.02,.42,M.ledSoft,r.x-.4,et+.864,l);let u=l+1.2;V(.8,.14,.8,M.leather,r.x,et+.55,u),V(.84,1,.14,M.leather,r.x,et+1.1,u+.42),V(.9,.06,.2,M.gold,r.x,et+1.62,u+.42),jt(.05,.2,.45,M.chrome,r.x,et+.24,u,12),Ys.desk={pos:[r.x,et+1.32,u-.1],look:[r.x,et+2.5,r.z-r.d/2]};let d=r.x-r.w/2+.45,f=r.z+1;V(.6,1.3,3,M.blackMarble,d,et+.65,f),V(.7,.08,3.3,M.gold,d+.05,et+1.34,f),V(.3,.7,2,new re({color:328707}),d+.2,et+.55,f);let m=ge(ie(64,128,(p,_,y)=>{let x=p.createRadialGradient(32,96,2,32,80,60);x.addColorStop(0,"rgba(255,240,200,1)"),x.addColorStop(.25,"rgba(255,170,60,.9)"),x.addColorStop(.6,"rgba(230,80,20,.5)"),x.addColorStop(1,"rgba(120,20,0,0)"),p.fillStyle=x,p.beginPath(),p.moveTo(32,4),p.bezierCurveTo(60,50,64,100,32,126),p.bezierCurveTo(0,100,4,50,32,4),p.fill()})),v=[];for(let p=0;p<16;p++){let _=new li(new Wn({map:m,transparent:!0,depthWrite:!1,blending:Tn}));_.userData={z:f-.8+p/15*1.6,o:xt()*10,s:.7+xt()*.5},mt.add(_),v.push(_)}Dn.push(p=>v.forEach(_=>{let y=_.userData,x=.75+.25*Math.sin(p*9+y.o)*Math.sin(p*5.3+y.o*2);_.position.set(d+.3,et+.42+.18*x*y.s,y.z),_.scale.set(.22*y.s,.45*x*y.s,1),_.material.opacity=.85*x}));let g=_e(d+1.2,et+1,f,16747066,60,12);Dn.push(p=>{g.intensity=60*Al*(.8+.2*Math.sin(p*11)*Math.sin(p*7.3+1))}),V(.12,2.4,2.6,M.blackMarble,d-.2,et+2.8,f),Jr(d-.12,et+2.8,f,.62,Math.PI/2),[f-3.4,f+3.6].forEach(p=>{V(.5,4.6,2.6,M.wood,d-.05,et+2.3,p);for(let _=.5;_<4.5;_+=.86)V(.44,.04,2.4,M.gold,d+.02,et+_,p),mi(2.36,.72,M.books,d+.2,et+_+.38,p,Math.PI/2),V(.02,.02,2.36,M.ledSoft,d+.24,et+_+.8,p)}),Ke(.9,.45,2.6,.12,M.blackLeather,d+3.4,et+.48,f),Ke(.25,.7,2.6,.1,M.blackLeather,d+3.85,et+.8,f),V(1.1,.4,1.6,M.blackMarble,d+2.1,et+.2,f),V(1.12,.03,1.62,M.gold,d+2.1,et+.41,f),_e(r.x,et+4.4,r.z-1,16773340,70,14)}{let r=ee.ustair,o=13,a=11/o,l=(Qt-et)/o;xl(3.6,1.4,M.blackMarble,0,et+.003,-22.5);for(let c=0;c<o;c++){let h=et+l*(c+1),u=-23-a*(c+.5),d=V(3.6,h-et,a+.01,M.blackMarble,0,(et+h)/2,u);Pi.push(d),V(3.6,.02,.04,M.led,0,h+.005,u+a/2-.02)}V(3.6,Qt-et,1.8,M.blackMarble,0,(et+Qt)/2,-34.9),Ln({...r,h:Qt-et+.1},{n:[]},M.ivory,M.stone,M.stone),Ln({...r,h:5},{s:[{o:0,w:3.2,h:3.4,bare:!0}]},M.ivory,M.silk,M.stone),[-1.72,1.72].forEach(c=>xs([c,et+.95,-23],[c,Qt+.95,-34],.03,M.gold)),[-1.75,1.75].forEach(c=>xs([c,et+.2,-23],[c,Qt+.2,-34],.012,M.led)),_e(0,et+4,-26,16769208,40,12)}{let r=ee.vault;r.slab=!1,r.trim=!1,r.windows=!1,xl(r.w,r.d,M.blackMarble,r.x,et+.002,r.z);let o=new ot(new Yn(2.6,2.7,64),M.gold);o.rotation.x=-Math.PI/2,o.position.set(r.x,et+.01,r.z-.5),mt.add(o),Ln(r,{n:[],e:[]},M.steel,M.stone,M.stone),Ln(r,{w:[]},M.steel,M.ivory,M.stone),Ln(r,{s:[{o:r.x,w:2.6,h:3.1,open:!1}]},M.steel,M.silk,M.stone),qs(r,M.ceilDark);for(let y=r.z-6;y<=r.z+6;y+=2)V(r.w-.4,.05,.3,M.ledWhite,r.x,et+r.h-.04,y);let a=new de;a.position.set(r.x+1.75,et+1.7,-22+.55),a.rotation.y=-1.9,mt.add(a);let l=new ot(new ve(1.6,1.6,.55,48),M.steel);l.rotation.x=Math.PI/2,l.position.x=-1.65,l.castShadow=!0,a.add(l);let c=new ot(new Ie(1.6,.08,10,48),M.gold);c.position.set(-1.65,0,.28),a.add(c);for(let y=0;y<12;y++){let x=y/12*Math.PI*2,A=new ot(new ve(.07,.07,.5,10),M.chrome);A.rotation.z=Math.PI/2+x,A.position.set(-1.65+Math.cos(x)*1.75,Math.sin(x)*1.75,0),a.add(A)}let h=new ot(new Ie(.5,.04,8,32),M.gold);h.position.set(-1.65,0,-.36),a.add(h);for(let y=0;y<3;y++){let x=new ot(new we(1,.05,.05),M.gold);x.rotation.z=y*Math.PI/3,x.position.set(-1.65,0,-.36),a.add(x)}let u=new ot(new Ie(2.1,.14,12,64),M.steel);u.position.set(r.x,et+1.6,-22+.3),mt.add(u);let d=new we(.06,.3,.48),f=new hn(.025,8,6);[[r.x-r.w/2+.23,1],[r.x+r.w/2-.23,-1]].forEach(([y,x])=>{for(let A=r.z-5.8;A<=r.z+4.2;A+=.52)for(let b=.45;b<3.6;b+=.34)ze("dep",d,M.brass,y,et+b,A),ze("depk",f,M.gold,y+x*.05,et+b,A);V(.04,.04,10.4,M.led,y+x*.06,et+3.75,r.z-.8)}),jt(1.1,1.3,.9,M.black,r.x,et+.45,r.z-.5,6),jt(1.14,1.14,.05,M.gold,r.x,et+.92,r.z-.5,6);let m=ie(1400,820,(y,x,A)=>yp(y,x,A,null)),v=an(m,3.4,2,r.x,et+2.25,r.z-.5,0);v.userData.act="money",dn.push(v),Ys.money={c:m,m:v};let g=an(m,3.4,2,r.x,et+2.25,r.z-.52,Math.PI);g.material.map=v.material.map,g.userData.act="money",dn.push(g);let p=new ot(new Os(1,1,6,1,!0),new re({color:16767136,transparent:!0,opacity:.06,blending:Tn,depthWrite:!1,side:Xe}));p.position.set(r.x,et+1.3,r.z-.5),p.rotation.x=Math.PI,mt.add(p),Dn.push(y=>{v.position.y=g.position.y=et+2.25+Math.sin(y*.8)*.03});let _=new ve(.11,.15,.09,4);_.rotateY(Math.PI/4),_.scale(1.9,1,1),[r.x-4.6,r.x+4.6].forEach(y=>{let x=r.z-3.6;V(1.4,.9,1,M.black,y,et+.45,x),V(1.44,.04,1.04,M.gold,y,et+.91,x),V(1.3,.9,.9,M.glass,y,et+1.38,x).castShadow=!1;for(let A=0;A<4;A++)for(let b=0;b<3;b++)ze("gbar",_,M.goldBar,y-.36+b*.36,et+.98+A*.09,x-.15+A%2*.3,0,1);fn(y,et+1.5,x,1.4,mt,.3)}),[["q","XAU"],["c","BTC","1D"],["f","GBPUSD"]].forEach((y,x)=>{let A=r.x-4.4+x*4.4,b=Iu(640,400,y,!0),R=new ot(new zn(3.2,2),new re({map:b,toneMapped:!1}));R.position.set(A,et+2.6,r.z-r.d/2+.3),mt.add(R),V(3.36,2.16,.08,M.black,A,et+2.6,r.z-r.d/2+.24)}),_e(r.x,et+4.3,r.z,16774374,80,14)}{let r=ee.roof,o=new ci;o.moveTo(-18.4,15.2),o.lineTo(18.4,15.2),o.lineTo(18.4,36.4),o.lineTo(-18.4,36.4),o.closePath();let a=new Ns;a.moveTo(-2.15,21.6),a.lineTo(-2.15,34.1),a.lineTo(2.15,34.1),a.lineTo(2.15,21.6),a.closePath(),o.holes.push(a);let l=new ot(new ds(o,{depth:.6,bevelEnabled:!1}),M.stone);l.rotation.x=-Math.PI/2,l.position.y=Qt-.6,l.receiveShadow=l.castShadow=!0,mt.add(l);let c=new Dr(o),h=c.attributes.uv;for(let H=0;H<h.count;H++)h.setXY(H,h.getX(H)*.5,h.getY(H)*.5);let u=new ot(c,M.slate);u.rotation.x=-Math.PI/2,u.position.y=Qt+.004,u.receiveShadow=!0,mt.add(u),Pi.push(u);let d=(H,B,K,nt)=>{V(H,1,B,M.stone,K,Qt+.5,nt),V(H+.06,.08,B+.06,M.gold,K,Qt+1.04,nt)};d(37,.4,0,-36.4),d(37,.4,0,-15.2),d(.4,21.6,-18.4,-25.8),d(.4,21.6,18.4,-25.8),V(36,.03,.03,M.led,0,Qt+.9,-15.42),V(36,.03,.03,M.led,0,Qt+.9,-36.18),vs([-2.15,Qt,-21.6],[2.15,Qt,-21.6]),vs([-2.15,Qt,-21.6],[-2.15,Qt,-34.1]),vs([2.15,Qt,-21.6],[2.15,Qt,-34.1]);let f=-10,m=-28.5,v=3.8,g=new ot(new bi(v+.3,48),M.blackMarble);g.rotation.x=-Math.PI/2,g.position.set(f,Qt+.01,m),mt.add(g),Pi.push(g);let p=new ot(new Yn(v+.3,v+.38,64),M.led);p.rotation.x=-Math.PI/2,p.position.set(f,Qt+.012,m),mt.add(p);for(let H=0;H<10;H++){let B=H/10*Math.PI*2;Math.abs(B-Math.PI/2)<.3||jt(.1,.12,3.4,M.gold,f+Math.cos(B)*v,Qt+1.7,m+Math.sin(B)*v,16)}let _=new ot(new Ie(v,.1,8,64),M.gold);_.rotation.x=Math.PI/2,_.position.set(f,Qt+3.4,m),mt.add(_);let y=new ot(new hn(v,40,14,0,Math.PI*2,0,Math.PI/2),M.glass);y.position.set(f,Qt+3.4,m),mt.add(y);for(let H=0;H<10;H++){let B=new ot(new Ie(v,.045,6,24,Math.PI/2),M.gold);B.position.set(f,Qt+3.4,m),B.rotation.set(0,H/10*Math.PI*2,Math.PI/2,"YXZ"),mt.add(B)}let x=new de;x.position.set(f,Qt,m),mt.add(x),jt(.22,.34,1.2,M.black,0,.6,0,20,x),jt(.36,.36,.06,M.gold,0,1.2,0,20,x);let A=new de;A.position.y=1.55,A.rotation.set(-.75,.5,0,"YXZ"),x.add(A);let b=jt(.22,.3,3,M.brass,0,.6,0,28,A);jt(.32,.32,.16,M.gold,0,2.1,0,28,A),jt(.12,.12,.5,M.black,0,-.95,0,16,A),jt(.07,.07,.6,M.brass,.32,.9,0,12,A);let R=new ot(new bi(.28,28),new re({color:9417983,transparent:!0,opacity:.7}));R.rotation.x=-Math.PI/2,R.position.y=2.19,A.add(R),x.traverse(H=>{H.isMesh&&(H.userData.act="space",dn.push(H))});let P=an(Zs("THE TELESCOPE","TAP TO GO BACK TO SPACE"),2.2,.55,f,Qt+.9,m+v+.6,0);P.userData.act="space",dn.push(P),V(2.3,.9,.12,M.black,f,Qt+.45,m+v+.52),_e(f,Qt+3,m,16768176,60,14);let E=8.5,S=-27.5;jt(2.3,2.3,.12,M.blackMarble,E,Qt+.9,S,64),jt(2.34,2.34,.04,M.gold,E,Qt+.83,S,64),jt(.5,.9,.84,M.black,E,Qt+.42,S,24);let L=new ot(new Ie(2.2,.02,6,96),M.led);L.rotation.x=Math.PI/2,L.position.set(E,Qt+.965,S),mt.add(L);let O=new de;O.position.set(E,Qt+1,S),mt.add(O);let T=new ot(new ve(2.1,2.1,1.8,48,1,!0),new re({color:16767136,transparent:!0,opacity:.022,blending:Tn,depthWrite:!1,side:Xe}));T.position.y=.9,O.add(T);let I=new de;O.add(I),Jr(0,1.05,0,.32,0,I);let z=e.length?e:[];z.forEach((H,B)=>{let K=n[H.id]||[],nt=vp(K),pt=s(H),bt=B/z.length*Math.PI*2,qt=nt.needs?16738922:nt.run?8380596:nt.build?15846790:9081248,q=new ot(new hn(.13,24,16),new re({color:new Dt(qt).multiplyScalar(1.4)}));q.position.set(Math.cos(bt)*1.5,.7+B%2*.25,Math.sin(bt)*1.5),I.add(q);let at=fn(q.position.x,q.position.y,q.position.z,.45,I,.4);at.material=at.material.clone(),at.material.color=new Dt(qt);let yt=ie(512,160,(W,J,dt)=>{W.fillStyle="rgba(8,8,12,.7)",W.beginPath(),W.roundRect(8,8,J-16,dt-16,24),W.fill(),W.strokeStyle="#"+new Dt(qt).getHexString(),W.lineWidth=3,W.stroke(),W.textAlign="center",W.fillStyle="#f4efe6",W.font=`500 50px ${kn}`,W.fillText(H.name.toUpperCase(),J/2,72),W.font=`500 28px ${ye}`,W.fillStyle="rgba(233,237,245,.8)",W.fillText(nt.needs?nt.needs+" NEED YOU":nt.all+" PROJECT"+(nt.all===1?"":"S"),J/2,122)}),ut=new li(new Wn({map:ge(yt),transparent:!0,depthWrite:!1}));ut.scale.set(.78,.24,1),ut.position.set(q.position.x,q.position.y+.3,q.position.z),I.add(ut),pt&&(q.userData.go=pt,ut.userData.go=pt,dn.push(q,ut));let St=xs([q.position.x,0,q.position.z],[q.position.x,q.position.y-.2,q.position.z],.006,new re({color:qt,transparent:!0,opacity:.5}),I);St.castShadow=!1}),Dn.push(H=>{I.rotation.y=H*.08});let F=an(Zs("THE BUSINESS MAP","TAP A BUSINESS TO GO THERE"),2.2,.55,E,Qt+.5,S+2.6,0);V(2.3,.9,.12,M.black,E,Qt+.45,S+2.52),_e(E,Qt+3.2,S,16770756,50,12),[[-16.6,-17],[16.6,-17],[-16.6,-34.6],[16.6,-34.6]].forEach(([H,B])=>{jt(.7,.55,.9,M.gold,H,Qt+.45,B,24);for(let K=0;K<4;K++){let nt=new ot(new fs(.55+xt()*.2,2),M.leaf);nt.position.set(H+(xt()-.5)*.6,Qt+1.4+xt()*.5,B+(xt()-.5)*.6),nt.castShadow=!0,mt.add(nt)}fn(H,Qt+.95,B,1.2,mt,.4)})}}function Sy(n){return ie(1600,900,(t,e,i)=>{let s=t.createLinearGradient(0,0,0,i);s.addColorStop(0,"#10141b"),s.addColorStop(1,"#06080b"),t.fillStyle=s,t.fillRect(0,0,e,i),t.strokeStyle="#c9a25a",t.lineWidth=4,t.strokeRect(10,10,e-20,i-20),t.fillStyle="#f3dfb0",t.font=`500 62px ${kn}`,t.fillText("TODAY'S BRIEF",60,100),t.fillStyle="rgba(201,162,90,.9)",t.font=`500 24px ${ye}`,t.fillText("TAP TO OPEN \xB7 SIT AT THE DESK",62,140),t.textAlign="right",t.fillStyle=te&&te.stale?"#ff9a9a":"rgba(233,237,245,.7)",t.fillText(te?"SNAPSHOT "+js(te.snapshot).toUpperCase()+(te.stale?" \xB7 "+Math.round(te.age_hours/24)+" DAYS OLD":""):"NO DATA",e-60,100),t.textAlign="left";let r=n.filter(c=>c.status==="needs"||c.wait).sort((c,h)=>(h.status==="needs")-(c.status==="needs"));t.fillStyle="#ff8a8a",t.font=`600 32px ${Re}`,t.fillText(r.filter(c=>c.status==="needs").length+" NEED YOU NOW",60,210);let o=270;r.slice(0,7).forEach(c=>{t.fillStyle=c.status==="needs"?"#ff6a6a":"#f1cd86",t.beginPath(),t.arc(70,o-10,9,0,7),t.fill(),t.fillStyle="#f4efe6",t.font=`600 30px ${Re}`,t.fillText(c.name,96,o),t.font=`400 26px ${Re}`,t.fillStyle="rgba(233,237,245,.72)",_s(t,(c._room?c._room+" \xB7 ":"")+(c.wait||c.next||"Needs a look"),96,o+34,900,30,1),o+=84}),r.length||(t.fillStyle="rgba(233,237,245,.6)",t.font=`400 30px ${Re}`,t.fillText("Nothing is waiting on you.",60,o));let a=1110;t.fillStyle="#7fe0b4",t.font=`500 24px ${ye}`,t.fillText("RUNNING",a,210),t.fillStyle="#f1cd86",t.fillText("TESTING",a+220,210),t.font=`600 84px ${Re}`,t.fillStyle="#7fe0b4",t.fillText(String(n.filter(c=>c.status==="run").length),a,300),t.fillStyle="#f1cd86",t.fillText(String(n.filter(c=>c.status==="build").length),a+220,300),t.font=`500 24px ${ye}`,t.fillStyle="rgba(233,237,245,.7)",t.fillText("NEXT UP",a,380);let l=424;n.filter(c=>c.next&&c.status!=="needs").slice(0,5).forEach(c=>{t.fillStyle="#f4efe6",t.font=`600 24px ${Re}`,t.fillText(c.name,a,l),t.fillStyle="rgba(233,237,245,.65)",t.font=`400 22px ${Re}`,_s(t,c.next,a,l+28,420,26,1),l+=76})})}function yp(n,t,e,i){n.clearRect(0,0,t,e);let s=n.createLinearGradient(0,0,0,e);if(s.addColorStop(0,"rgba(16,14,10,.94)"),s.addColorStop(1,"rgba(6,6,8,.94)"),n.fillStyle=s,n.fillRect(0,0,t,e),n.strokeStyle="#c9a25a",n.lineWidth=4,n.strokeRect(8,8,t-16,e-16),n.fillStyle="#f3dfb0",n.font=`500 60px ${kn}`,n.fillText("MONEY THIS WEEK",56,96),n.fillStyle="rgba(201,162,90,.9)",n.font=`500 24px ${ye}`,!Ue.dataset.summary){n.fillText("HIDDEN FOR YOUR LOGIN",58,136),n.fillStyle="rgba(233,237,245,.7)",n.font=`400 34px ${Re}`,n.fillText("Money figures are switched off for this login.",58,260),n.fillText("The owner can change that on the admin logins page.",58,310);return}if(n.fillText(i&&i.demo?"SAMPLE DATA \xB7 TAP FOR THE MONEY DECK":"TAP FOR THE MONEY DECK",58,136),!i){n.fillStyle="rgba(233,237,245,.7)",n.font=`400 34px ${Re}`,n.fillText(i===null?"Loading\u2026":"Couldn't load the numbers.",58,260);return}let r=i.businesses||[],o=r[0]&&r[0].currency||"GBP",a=i.totals&&i.totals.this_week||{},l=i.totals&&i.totals.last_week||{};[["IN",a.money_in,l.money_in,"#7fe0b4"],["OUT",a.money_out,l.money_out,"#ff9a9a"],["NET",a.net,l.net,"#f3dfb0"]].forEach(([h,u,d,f],m)=>{let v=56+m*440;n.fillStyle="rgba(255,255,255,.04)",n.fillRect(v,170,410,170),n.fillStyle="rgba(233,237,245,.7)",n.font=`500 24px ${ye}`,n.fillText(h,v+24,210),n.fillStyle=f,n.font=`600 64px ${Re}`,n.fillText(Zr(u,o),v+24,285),n.fillStyle="rgba(233,237,245,.55)",n.font=`400 24px ${Re}`,n.fillText("last week "+Zr(d,o),v+24,322)});let c=410;r.slice(0,6).forEach(h=>{let u=h.status==="live"||h.status==="demo";n.fillStyle=u?"#7fe0b4":h.status==="stale"?"#f1cd86":"#8a91a0",n.beginPath(),n.arc(70,c-10,9,0,7),n.fill(),n.fillStyle="#f4efe6",n.font=`600 32px ${Re}`,n.fillText(h.name,92,c),n.font=`400 28px ${Re}`,n.fillStyle="rgba(233,237,245,.72)",n.fillText((bp[h.status]||h.status)+(u?" \xB7 net "+Zr((h.this_week||{}).net,h.currency):""),520,c),c+=62}),n.fillStyle="rgba(233,237,245,.45)",n.font=`400 22px ${Re}`,n.fillText("Read-only from each business. Nothing here is financial advice.",56,e-36)}async function Ey(){if(!Ys.money)return;let{c:n,m:t}=Ys.money,e=Ue.dataset.summary,i=null;if(e)try{let s=await fetch(e,{credentials:"same-origin",headers:{Accept:"application/json"}});i=s.ok?await s.json():!1}catch{i=!1}yp(n.getContext("2d"),n.width,n.height,i),t.material.map.needsUpdate=!0}function _p(){let n=Be("#pl-meet");n.textContent="";let t=Sl,e=te&&te.districts||[],i=At("div","mt-head"),s=At("div","mt-title");s.append(At("small",null,"THE OWNER'S STUDY \xB7 TODAY"),At("b",null,"Today's brief"));let r=At("div","mt-when",te?`Snapshot ${js(te.snapshot)}${te.freshness&&te.freshness.level!=="ok"?" \xB7 "+te.freshness.label.toLowerCase():te.stale?" \xB7 "+Math.round(te.age_hours/24)+" days old, may be out of date":""}`:"No data loaded"),o=At("button","cz-x",gn?"Stand up \xD7":"Close \xD7");o.type="button",o.addEventListener("click",()=>{gn?ti():jr()}),i.append(s,r,o),n.append(i);let a=At("div","mt-money");a.append(At("p","mt-foot","Money this week: loading\u2026")),n.append(a),Tp(a);let l=At("div","mt-grid");n.append(l);let c=(p,_)=>{let y=At("section","mt-col "+(_||""));return y.append(At("h4",null,p)),l.append(y),y},h=(p,_,y,x)=>{let A=At("button","mt-item"+(x?" "+x:""));A.type="button",A.append(At("b",null,_.name),At("span",null,(_._room?_._room+" \xB7 ":"")+y)),A.addEventListener("click",()=>{jr(),gn&&ti(),Il(_),_._loc&&Ci(_._loc,_._view)}),p.append(A)},u=t.filter(p=>p.status==="needs"||p.wait).sort((p,_)=>(_.status==="needs")-(p.status==="needs")),d=c("Needs you \xB7 "+u.length,"warn");u.forEach(p=>h(d,p,p.wait||p.next||"Needs a look",p.status==="needs"?"red":"")),u.length||d.append(At("p","mt-empty","Nothing waiting on you."));let f=c("Wins");t.filter(p=>p.best).slice(0,8).forEach(p=>h(f,p,p.best,"green")),t.some(p=>p.best)||f.append(At("p","mt-empty","No wins logged yet."));let m=c("Next up");t.filter(p=>p.next&&p.status!=="needs").slice(0,8).forEach(p=>h(m,p,p.next));let v=c("Quick links into each business","wide"),g=At("div","mt-chips");e.forEach(p=>{let _=t.filter(A=>A.district===p.id),y=[];_.forEach(A=>(A.links||[]).forEach(b=>{/^https:\/\//.test(b.url||"")&&y.length<3&&!y.some(R=>R.url===b.url)&&y.push(b)}));let x=At("span","mt-chip",p.name+":");g.append(x),y.length||g.append(At("span","mt-chip missing","no links yet")),y.forEach(A=>{let b=At("a","mt-chip link",A.label+" \u2197");b.href=A.url,b.target="_blank",b.rel="noopener noreferrer",g.append(b)})}),v.append(g),v.append(At("p","mt-foot",te&&te.note||"Paper money and tests only. Nothing here is financial advice.")),n.classList.add("on"),n.setAttribute("aria-hidden","false")}function by(n){let t=ee.board;t.innerWin=null,t.win=3.6,Qn(t.w,t.d,M.wood,t.x,0,t.z),Ln(t,{s:[{o:-9,w:3.6,h:4.6}],n:[],e:[],w:[]},M.panel,M.stone,M.stone),qs(t,M.ceilDark),V(1,.04,10.5,M.ledWhite,t.x,t.h-.05,t.z);for(let m=t.z-7;m<=t.z+7;m+=1.1)V(t.w-.4,.18,.12,M.wood,t.x,t.h-.1,m);let e=dp(7.5,13,t.x,t.z);e.rotation.z=Math.PI/2,e.scale.set(13/7.5,7.5/13,1);let i=V(3,.1,10.5,M.blackMarble,t.x,.82,t.z);i.userData.sit="meet-board",dn.push(i),fi.board={x:t.x,z:t.z+1.2,y:2.3,ry:Math.PI,seat:[t.x,1.32,t.z-5.7],look:[t.x,2,t.z+1.2]},V(3.06,.04,10.56,M.gold,t.x,.77,t.z),V(.04,.01,9.8,M.ledSoft,t.x,.876,t.z),[-3.4,3.4].forEach(m=>{V(1.2,.76,1.6,M.black,t.x,.38,t.z+m),V(1.22,.03,1.62,M.gold,t.x,.74,t.z+m)});let s=new An(.66,.16,.64,2,.06),r=new An(.6,1.15,.14,2,.06),o=new ve(.05,.2,.45,12),a=new ve(.5,.5,1,24,6,!0,Math.PI-.6,1.2);{let m=a.attributes.position;for(let v=0;v<m.count;v++){let g=m.getY(v);m.setX(v,m.getX(v)*(1-.12*Math.abs(g)))}a.computeVertexNormals()}let l=M.blackLeather.clone();l.side=Xe;let c=new An(.08,.06,.5,2,.03),h=new we(.36,.04,.06),u=new ve(.03,.03,.32,10),d=new hn(.035,8,6),f=new Ie(.38,.012,6,24,1.1);for(let m=0;m<6;m++){let v=t.z-4.2+m*1.68;[[-1,Math.PI/2],[1,-Math.PI/2]].forEach(([g,p])=>{let _=t.x+g*2,y=fp(_,v,p),x=(A,b,R,P,E,S,L=0)=>{let[O,T]=y(P,S);ze(A,b,R,O,E,T,p+L)};x("bseat",s,M.blackLeather,0,.52,0),x("bback",a,l,0,1.12,.2),x("bhead",new An(.42,.2,.1,2,.04),M.blackLeather,0,1.72,-.3),x("barm",c,M.blackLeather,-.36,.74,.02),x("barm",c,M.blackLeather,.36,.74,.02),x("bgas",u,M.chrome,0,.28,0);for(let A=0;A<5;A++){let b=A/5*Math.PI*2;x("bstar",h,M.chrome,Math.cos(b)*.17,.08,Math.sin(b)*.17,-b),x("bwheel",d,M.black,Math.cos(b)*.34,.035,Math.sin(b)*.34)}})}V(.8,.14,.8,M.leather,t.x,.55,t.z-6.1),V(.84,1.7,.14,M.leather,t.x,1.4,t.z-6.55),V(.9,.06,.2,M.gold,t.x,2.27,t.z-6.55),V(6,4.2,.1,M.blackMarble,t.x,3.1,t.z-t.d/2+.26),Jr(t.x,3.2,t.z-t.d/2+.34,.95,0),fn(t.x,3.2,t.z-t.d/2+.5,5,mt,.3),V(6.2,.05,.05,M.led,t.x,1,t.z-t.d/2+.34),V(6.2,.05,.05,M.led,t.x,5.2,t.z-t.d/2+.34),[-1,1].forEach(m=>{let v=t.x+m*6.4,g=t.z-t.d/2+.5;V(2.6,5.2,.6,M.wood,v,2.6,g);for(let p=.8;p<5;p+=.9){V(2.4,.04,.5,M.gold,v,p,g+.05),V(2.4,.02,.02,M.ledSoft,v,p+.82,g+.28);for(let _=0;_<9;_++)V(.14+xt()*.1,.55+xt()*.2,.38,[M.velvet,M.blackLeather,M.leather,M.wood][_%4],v-1.05+_*.26,p+.33,g+.02)}}),_e(t.x,6.5,t.z-2,16773340,110,20),_e(t.x,6.5,t.z+4,16773340,70,18),Ty(t,n,"glass",[[t.x-t.w/2+.26,Math.PI/2],[t.x+t.w/2-.26,-Math.PI/2]],2.8)}function Ty(n,t,e,i,s){let r=Math.ceil(t.length/i.length)||1;t.forEach((o,a)=>{let l=a%i.length,c=Math.floor(a/i.length),[h,u]=i[l],d=n.d-5,f=n.z-d/2+(r===1?d/2:c*d/(r-1));Uu(o,e,h,s,f,u,3.2,2)})}function Uu(n,t,e,i,s,r,o,a){let l=new de;l.position.set(e,i,s),l.rotation.y=r,mt.add(l),V(o+.2,a+.2,.08,M.gold,0,0,-.03,l);let c=an(Lu(n,t),o,a,0,0,.02,0,!0,l),[h]=ys(n.status),u=new ot(new we(o+.2,.04,.04),new re({color:new Dt(h).multiplyScalar(2)}));u.position.set(0,-a/2-.2,.02),l.add(u);let d=new D(Math.sin(r),0,Math.cos(r));return l.updateMatrixWorld(),Nu(n,[c],{pos:new D(e,tn,s).addScaledVector(d,3.6),look:new D(e,i,s)}),l}function Nu(n,t,e){t.forEach(i=>{i.userData.proj=n,dn.push(i)}),n._view=e}var vl=n=>new qn(n.map(([t,e])=>new ht(t,e)),24),wy=[vl([[0,0],[.07,0],[.075,.02],[.075,.26],[.06,.3],[.025,.34],[.022,.44],[.026,.46],[0,.46]]),vl([[0,0],[.09,0],[.09,.2],[.05,.25],[.03,.3],[.03,.38],[0,.38]]),vl([[0,0],[.06,0],[.065,.3],[.03,.36],[.018,.48],[.022,.5],[0,.5]]),vl([[0,0],[.08,0],[.085,.04],[.085,.18],[.05,.2],[.05,.26],[.06,.28],[0,.28]])],Ay=[new Je({color:6961682,roughness:.08,metalness:.1,clearcoat:1,transparent:!0,opacity:.85}),new Je({color:1980962,roughness:.08,clearcoat:1,transparent:!0,opacity:.85}),new Je({color:14214380,roughness:.05,clearcoat:1,transparent:!0,opacity:.55}),new Je({color:9067034,roughness:.1,clearcoat:1,transparent:!0,opacity:.8})];function Ry(n){let t=ee.trade;t.win=3.4,t.innerWin=null,Qn(t.w,t.d,xp(t,M.blackMarble,.82)||M.blackMarble,t.x,0,t.z),Ln(t,{w:[{o:0,w:3.6,h:4.6}],n:[],s:[],e:[]},M.acoustic,M.stone,M.stone),qs(t,M.ceilDark);for(let o=t.x-15;o<=t.x+15;o+=1.2)V(.5,.5,t.d-.6,M.black,o,t.h-.3,t.z);for(let o=t.z-9;o<=t.z+9;o+=6)V(t.w-2,.03,.05,M.ledSoft,t.x,t.h-.56,o);let e=t.x+t.w/2-.3;V(.2,6.4,19,M.black,e,4.4,t.z);for(let o=0;o<6;o++)for(let a=0;a<3;a++){let l=Iu(512,288,ey[o*3+a]);mi(2.95,1.66,new re({map:l,toneMapped:!1}),e-.12,6.4-a*1.75,t.z-7.5+o*3,-Math.PI/2)}{let o=ie(2048,64,()=>{}),a=ge(o);a.wrapS=Pn,Bo={canvas:o,tex:a},up(),mi(18.6,.55,new re({map:a,toneMapped:!1}),e-.12,1.1,t.z,-Math.PI/2),Dn.push(l=>{a.offset.x=l*.03%1})}V(.06,.06,19.2,M.led,e-.14,7.65,t.z),V(.06,.06,19.2,M.led,e-.14,.75,t.z);let i=4,s=Math.max(1,Math.ceil(n.length/i));n.forEach((o,a)=>{let l=Math.floor(a/i),c=a%i,h=t.x-4+l*5.6-(s-1)*2.8+2,u=t.z-8.4+c*5.6;Cy(o,h,u,a)});let r=t.z-t.d/2+.9;V(10,1.1,.9,M.blackMarble,t.x-6,.55,r+1.2),V(10.1,.05,1,M.gold,t.x-6,1.12,r+1.2),V(10,.04,.04,M.led,t.x-6,.08,r+1.66),V(10,3.4,.3,M.black,t.x-6,3,r-.2);for(let o=1.8;o<4.6;o+=.8){V(9.6,.04,.3,M.ledSoft,t.x-6,o,r-.02);for(let a=0;a<16;a++){let l=a%4;ze("bottle"+l,wy[l],Ay[l],t.x-10.5+a*.6,o+.02,r+.02,a)}}for(let o=0;o<6;o++)jt(.25,.25,.08,M.blackLeather,t.x-10+o*1.6,.85,r+2.2,16),jt(.04,.12,.8,M.chrome,t.x-10+o*1.6,.42,r+2.2,10);[[t.x-8,t.z+10.5],[t.x-2,t.z+10.5]].forEach(([o,a])=>{Ke(4,.5,1.1,.14,M.blackLeather,o,.45,a),Ke(4,.9,.3,.12,M.blackLeather,o,.9,a+.5),V(1.4,.4,.8,M.blackMarble,o,.25,a-1.4)});{let o=t.x+11.5,a=t.z+8.4,l=jt(1.7,1.7,.08,M.blackMarble,o,.78,a,64);jt(.5,.8,.74,M.black,o,.37,a,32);let c=new ot(new Ie(1.72,.03,8,64),M.gold);c.rotation.x=Math.PI/2,c.position.set(o,.8,a),mt.add(c);let h=new ot(new Yn(.6,.66,64),M.led);h.rotation.x=-Math.PI/2,h.position.set(o,.83,a),mt.add(h);for(let u=0;u<6;u++){let d=u/6*Math.PI*2+Math.PI/6,f=o+Math.cos(d)*2.4,m=a+Math.sin(d)*2.4,v=new de;v.position.set(f,0,m),v.rotation.y=-d-Math.PI/2,mt.add(v),Ke(.66,.14,.64,.05,M.blackLeather,0,.52,0,v),Ke(.62,.8,.14,.06,M.blackLeather,0,1,.3,v),jt(.04,.2,.45,M.chrome,0,.23,0,12,v)}l.userData.sit="meet-trade",dn.push(l),fi.trade={x:o,z:a,y:2.35,ry:0,seat:[o,1.3,a+3.1],look:[o,2.1,a]}}_e(t.x-6,6,t.z,15266047,90,24),_e(t.x+4,6,t.z,15266047,70,22),_e(t.x+13,4,t.z,8378560,80,18),_e(t.x-10,4,r+1,16763024,50,12)}function Cy(n,t,e,i){let s=new de;s.position.set(t,0,e),mt.add(s),Ke(1.6,.07,3.5,.03,M.black,0,.76,0,s),V(.02,.02,3.5,M.gold,-.8,.76,0,s);for(let h of[-1.6,1.6])V(1.3,.05,.06,M.chrome,0,.05,h,s),V(.06,.72,.06,M.chrome,-.55,.38,h,s),V(.06,.72,.06,M.chrome,.55,.38,h,s);{let[h]=ys(n.status);V(1.4,.02,3.3,new re({color:new Dt(h).multiplyScalar(.9)}),0,.72,0,s)}V(.05,.05,3.4,M.black,.1,4.4,0,s),V(.04,.02,3.3,M.ledWhite,.1,4.36,0,s),V(.01,4.6,.01,M.chrome,.1,6.7,-1.5,s),V(.01,4.6,.01,M.chrome,.1,6.7,1.5,s);let r=[];for(let h=-1;h<=1;h++){let u=Iu(256,150,["c",["BTC","ETH","SOL","PAXG"][(i+h+4)%4],["1H","4H","1D"][(h+1)%3]],!0),d=mi(1.05,.62,new re({map:u,toneMapped:!1}),.25,1.3,h*1.08,Math.PI/2,0,s);d.rotation.y=Math.PI/2-h*.25,V(.04,.66,1.09,M.black,.22,1.3,h*1.08,s).rotation.y=-h*.25,r.push(d)}V(.06,.4,.06,M.chrome,.2,.96,0,s);let o=an(Lu(n,"glass"),1.5,.94,-.79,.42,0,-Math.PI/2,!0,s);o.scale.set(1,1,1),Ke(.62,.12,.62,.05,M.blackLeather,-.6-.55+1.65,.52,0,s),s.children[s.children.length-1].position.set(1.15,.52,0),Ke(.12,.9,.62,.05,M.blackLeather,1.48,1,0,s);let[l]=ys(n.status),c=new ot(new Yn(1.95,2,48),new re({color:new Dt(l).multiplyScalar(1.6),transparent:!0,opacity:.6}));c.rotation.x=-Math.PI/2,c.position.y=.015,s.add(c),Nu(n,[o,...r],{pos:new D(t-3.3,tn,e),look:new D(t,1,e)})}function Py(n){let t=ee.lounge;t.win=3.6,t.innerWin=null,Qn(t.w,t.d,M.herring,t.x,0,t.z),dp(11,8,t.x+2,t.z+1),Ln(t,{e:[{o:0,w:3.6,h:4.6}],n:[],s:[],w:[]},M.green,M.stone,M.stone),qs(t,M.ceilDark),[["n",t.z-t.d/2+.25,0],["s",t.z+t.d/2-.25,Math.PI]].forEach(([,_])=>{V(t.w-.6,1.1,.1,M.wood,t.x,.55,_),V(t.w-.6,.04,.12,M.gold,t.x,1.12,_)}),V(.1,1.1,t.d-.6,M.wood,t.x-t.w/2+.25,.55,t.z),V(.12,.04,t.d-.6,M.gold,t.x-t.w/2+.25,1.12,t.z);let e=t.x-t.w/2+.45;V(.6,1.4,6,M.blackMarble,e,1.4,t.z),V(.62,.06,6.1,M.gold,e,2.12,t.z);let i=new de;mt.add(i),V(.32,.06,5,new re({color:new Dt(1,.35,.08).multiplyScalar(1.6)}),e+.2,.98,t.z);for(let _=0;_<40;_++){let y=new ot(new $a(.05+xt()*.05,0),M.black);y.position.set(e+.1+xt()*.2,1.02,t.z-2.4+xt()*4.8),y.rotation.set(xt()*3,xt()*3,0),mt.add(y)}V(.02,.85,5.2,M.glass,e+.32,1.4,t.z).castShadow=!1;let s=ge(ie(64,128,(_,y,x)=>{let A=_.createRadialGradient(32,96,2,32,80,60);A.addColorStop(0,"rgba(255,240,200,1)"),A.addColorStop(.25,"rgba(255,170,60,.9)"),A.addColorStop(.6,"rgba(230,80,20,.5)"),A.addColorStop(1,"rgba(120,20,0,0)"),_.fillStyle=A,_.beginPath(),_.moveTo(32,4),_.bezierCurveTo(60,50,64,100,32,126),_.bezierCurveTo(0,100,4,50,32,4),_.fill()})),r=[];for(let _=0;_<34;_++){let y=new li(new Wn({map:s,transparent:!0,depthWrite:!1,blending:Tn}));y.userData={z:t.z-2.3+_/33*4.6,o:xt()*10,s:.7+xt()*.5},i.add(y),r.push(y)}Dn.push(_=>r.forEach(y=>{let x=y.userData,A=.75+.25*Math.sin(_*9+x.o)*Math.sin(_*5.3+x.o*2);y.position.set(e+.2,1.05+.22*A*x.s,x.z+Math.sin(_*3+x.o)*.04),y.scale.set(.28*x.s,.55*A*x.s,1),y.material.opacity=.85*A})),V(.2,3,4,M.blackMarble,e-.1,4.1,t.z),Jr(e+.02,4.1,t.z,.7,Math.PI/2);let o=_e(e+1.2,1.4,t.z,16747066,90,16);Dn.push(_=>{let y=.8+.2*Math.sin(_*11)*Math.sin(_*7.3+1)+.08*Math.sin(_*23);o.intensity=90*Al*y,i.scale.y=.8+.35*y});let a=(_,y,x)=>{let A=new de;A.position.set(_,0,y),A.rotation.y=x,mt.add(A),Ke(3.2,.5,1.1,.18,M.leather,0,.38,0,A),Ke(3.2,.7,.3,.14,M.leather,0,.85,-.45,A),Ke(.3,.55,1.1,.14,M.leather,-1.55,.7,0,A),Ke(.3,.55,1.1,.14,M.leather,1.55,.7,0,A);for(let b=-1;b<=1;b++)for(let R=0;R<2;R++){let P=new ot(new hn(.03,6,4),M.brass);P.position.set(b*.9,.7+R*.25,-.29),A.add(P)}};a(t.x-6,t.z-3.4,0),a(t.x-6,t.z+3.4,Math.PI),V(1.8,.4,1.2,M.wood,t.x-6,.2,t.z),V(1.84,.03,1.24,M.gold,t.x-6,.41,t.z);let l=(_,y,x)=>{let A=new de;A.position.set(_,0,y),A.rotation.y=x,mt.add(A),Ke(1,.45,1,.14,M.leather,0,.35,0,A),Ke(1,.9,.25,.12,M.leather,0,.9,-.4,A),Ke(.22,.5,1,.1,M.leather,-.45,.65,0,A),Ke(.22,.5,1,.1,M.leather,.45,.65,0,A),jt(.22,.22,.6,M.wood,.9,.3,0,16,A);let b=jt(.05,.04,.12,M.glass,.9,.66,0,10,A)};l(t.x+7.5,t.z+6.5,Math.PI*.8),l(t.x+4.5,t.z+7.4,Math.PI*1.05),l(t.x-1,t.z-7.4,Math.PI*.1);let c={shell:new ve(.34,.3,.58,40,4,!0,-1.25,2.5),lip:new Ie(.34,.045,10,40,2.5),m:M.blackLeather.clone()};c.m.side=Xe;let h=new de;h.position.set(t.x+3,0,t.z),mt.add(h);let u=jt(1.8,1.8,.1,M.felt,0,.8,0,48,h);u.scale.set(1.4,1,1);let d=new ot(new Ie(1.8,.12,10,64),M.leather);d.rotation.x=Math.PI/2,d.scale.set(1.4,1,1),d.position.y=.86,h.add(d),u.userData.sit="casino",dn.push(u);let f=new ot(new Ie(1.95,.02,6,64),M.led);f.rotation.x=Math.PI/2,f.scale.set(1.4,1,1),f.position.y=.8,h.add(f),jt(.4,.7,.76,M.wood,0,.38,0,24,h);let m=new ve(.045,.045,.02,16),v=[new $e({color:11672874,roughness:.4}),new $e({color:1118481,roughness:.4}),M.gold];for(let _=0;_<6;_++){let y=_/6*Math.PI*2;for(let x=0;x<4+_%3;x++){let A=new ot(m,v[(_+x)%3]);A.position.set(Math.cos(y)*1.85,.87+x*.022,Math.sin(y)*1.15),h.add(A)}}for(let _=0;_<6;_++){let y=_/6*Math.PI*2+.3,x=Math.cos(y)*3.2,A=Math.sin(y)*2.2,b=new de;b.position.set(x,0,A),b.rotation.y=-y-Math.PI/2,h.add(b);let R=new ot(c.shell,c.m);R.position.y=.82,b.add(R);let P=new ot(c.lip,M.blackLeather);P.rotation.x=Math.PI/2,P.rotation.z=Math.PI/2-1.25,P.position.y=1.1,b.add(P),jt(.31,.31,.14,M.blackLeather,0,.6,0,32,b),jt(.33,.33,.03,M.gold,0,.52,0,32,b),jt(.04,.05,.42,M.chrome,0,.3,0,12,b),jt(.26,.3,.04,M.gold,0,.04,0,32,b)}for(let _=0;_<5;_++){let y=mi(.12,.17,M.white,t.x+3-.3+_*.15,.861,t.z-.2,0,-Math.PI/2);y.rotation.z=(_-2)*.1}let g=jt(.6,.6,.3,M.gold,t.x+3,3.6,t.z,32);jt(.01,.01,3.4,M.gold,t.x+3,5.3,t.z,4),fn(t.x+3,3.3,t.z,3,mt,.5),_e(t.x+3,3.2,t.z,16765072,50,9);{let _=t.x+8.5,y=t.z-4.6,x=new de;x.position.set(_,0,y),mt.add(x),Ke(3.4,.9,1.8,.08,M.wood,0,.45,0,x);let A=V(3.2,.03,1.6,M.felt,0,.915,0,x);V(3.44,.04,1.84,M.gold,0,.9,0,x);let b=ge(ie(512,256,(W,J,dt)=>{W.fillStyle="#0f4a2e",W.fillRect(0,0,J,dt),W.strokeStyle="#e8d9b0",W.lineWidth=2;let Z=[1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36];for(let k=0;k<12;k++)for(let N=0;N<3;N++){let _t=k*3+(3-N);W.fillStyle=Z.includes(_t)?"#a3121e":"#111",W.fillRect(150+k*28,30+N*50,26,48),W.fillStyle="#f3e7cf",W.font="600 14px Inter",W.fillText(String(_t),154+k*28,60+N*50)}W.fillStyle="#0e6b3a",W.fillRect(120,30,28,148),W.fillStyle="#f3e7cf",W.fillText("0",129,108),W.strokeRect(118,28,370,152),W.font="500 20px Cinzel, serif",W.fillStyle="#d6b16a",W.fillText("PARAGI",20,230)}));mi(2.2,1.5,new $e({map:b,roughness:.95}),.55,.932,0,0,-Math.PI/2,x);let R=-1.05,P=.93,E=new de;E.position.set(R,P,0),x.add(E);let S=W=>W.map(([J,dt])=>new ht(J,dt)),L=new ot(new qn(S([[0,-.02],[.74,-.02],[.78,.02],[.8,.1],[.76,.13],[.7,.12],[.62,.07],[.5,.03]]),72),M.wood);L.castShadow=L.receiveShadow=!0,E.add(L);let O=new ot(new qn(S([[.68,.118],[.6,.07],[.52,.045]]),72),new Je({color:2758412,roughness:.25,clearcoat:1,clearcoatRoughness:.05}));E.add(O);let T=new ot(new Ie(.785,.018,10,96),M.gold);T.rotation.x=Math.PI/2,T.position.y=.12,E.add(T);for(let W=0;W<8;W++){let J=W/8*Math.PI*2,dt=new ot(new Os(.012,.05,4),M.gold);dt.position.set(Math.cos(J)*.58,.07,Math.sin(J)*.58),dt.rotation.z=Math.PI/2,dt.rotation.y=-J,E.add(dt)}let I=new de;I.position.y=.02,E.add(I);let z=[0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26],F=new Set([1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36]),H={r:new Je({color:10227483,roughness:.3,clearcoat:1}),b:new Je({color:789516,roughness:.3,clearcoat:1}),z:new Je({color:879160,roughness:.3,clearcoat:1})},B=Math.PI*2/37;z.forEach((W,J)=>{let dt=J*B,Z=new ot(new Yn(.36,.5,3,1,dt,B),W===0?H.z:F.has(W)?H.r:H.b);Z.rotation.x=-Math.PI/2,Z.position.y=.015,I.add(Z);let k=new ot(new Yn(.5,.56,3,1,dt,B),W===0?H.z:F.has(W)?H.r:H.b);k.rotation.x=-Math.PI/2,k.position.y=.03,I.add(k);let N=new ot(new we(.14,.035,.006),M.gold),_t=dt;N.position.set(Math.cos(_t)*.43,.032,-Math.sin(_t)*.43),N.rotation.y=_t,I.add(N)});let K=ge(ie(512,512,W=>{W.translate(256,256),W.fillStyle="#f3e7cf",W.font="600 22px Inter",W.textAlign="center",z.forEach((J,dt)=>{W.save(),W.rotate(-(dt+.5)*B+Math.PI/2),W.fillText(String(J),0,-232),W.restore()})})),nt=new ot(new bi(.56,64),new re({map:K,transparent:!0,depthWrite:!1}));nt.rotation.x=-Math.PI/2,nt.rotation.z=Math.PI/2,nt.position.y=.034,I.add(nt);let pt=new ot(new qn(S([[.37,.02],[.34,.05],[.2,.1],[.08,.13],[0,.14]]),64),M.wood);I.add(pt);let bt=new ot(new qn(S([[.2,.1],[.1,.13],[.04,.15],[0,.16]]),48),M.gold);I.add(bt);let qt=new ot(new ve(.018,.025,.14,12),M.gold);qt.position.y=.23,I.add(qt);for(let W=0;W<4;W++){let J=new ot(new ve(.008,.008,.2,8),M.gold);J.rotation.z=Math.PI/2,J.rotation.y=W*Math.PI/2,J.position.y=.27,I.add(J);let dt=new ot(new hn(.02,12,8),M.gold);dt.position.set(Math.cos(W*Math.PI/2)*.1,.27,Math.sin(W*Math.PI/2)*.1),I.add(dt)}let q=new ot(new hn(.03,12,8),M.gold);q.position.y=.31,I.add(q);let at=I,yt=new ot(new hn(.02,16,12),new Je({color:16777215,roughness:.1,clearcoat:1}));E.add(yt),Dn.push(W=>{I.rotation.y=W*.5;let J=-W*1.3;yt.position.set(Math.cos(J)*.64,.1,Math.sin(J)*.64)});let ut=new ot(new ve(.8,.8,.35,24),new re({visible:!1}));ut.position.y=.1,E.add(ut),ut.userData.sit="roulette",A.userData.sit="roulette",dn.push(A,ut);for(let W of[-.6,.6]){let J=new de;J.position.set(W,0,1.5),x.add(J),jt(.25,.25,.08,M.blackLeather,0,.82,0,16,J),jt(.03,.1,.8,M.brass,0,.41,0,8,J)}_e(_,3,y,16765072,40,7);let St=jt(.9,.9,.2,M.gold,_,3.4,y,32);fn(_,3.2,y,2.4,mt,.45)}V(2.4,2.2,.6,M.wood,t.x+8,1.1,t.z-t.d/2+.5),mi(2,1.6,new re({color:new Dt(1,.6,.3).multiplyScalar(.6)}),t.x+8,1.3,t.z-t.d/2+.81,0);let p=[];for(let _=0;_<26;_++){let y=new li(new Wn({map:Nt.smoke,transparent:!0,opacity:0,depthWrite:!1}));y.userData={x:t.x-6+(xt()-.5)*8+(_%2?9:0),z:t.z+(xt()-.5)*6,o:xt()},mt.add(y),p.push(y)}Dn.push(_=>{p.forEach(y=>{let x=(_*.045+y.userData.o)%1;y.position.set(y.userData.x+Math.sin(_*.3+y.userData.o*9)*.6*x,1.2+x*5,y.userData.z+Math.cos(_*.2+y.userData.o*5)*.4*x);let A=.8+x*3.4;y.scale.set(A,A,1),y.material.opacity=.14*Math.sin(x*Math.PI)})}),_e(t.x,5.6,t.z,16763018,70,18),_e(t.x-6,3,t.z,16756848,60,10);for(let _ of[t.x-9,t.x-3,t.x+5])for(let y of[-1,1]){let x=t.z+y*(t.d/2-.3);V(.18,.34,.04,M.gold,_,2.55,x);let A=jt(.015,.015,.3,M.gold,_,2.6,x-y*.15,8);A.rotation.x=Math.PI/2;let b=new ot(new ve(.11,.17,.26,32,1,!0),new $e({color:15783592,emissive:16756832,emissiveIntensity:.9,side:Xe,roughness:.9}));b.position.set(_,2.78,x-y*.3),mt.add(b),fn(_,2.8,x-y*.3,1,mt,.6),_e(_,2.8,x-y*.6,16760960,14,6)}n.forEach((_,y)=>{let x=n.length,A=t.x+2+(y-(x-1)/2)*4.2;Uu(_,"board",A,3.2,t.z-t.d/2+.32,0,3.4,2.1)});for(let _=0;_<4;_++){let y=ie(256,192,(A,b,R)=>{let P=A.createLinearGradient(0,0,b,R);P.addColorStop(0,"#2b2a20"),P.addColorStop(1,"#0e0d09"),A.fillStyle=P,A.fillRect(0,0,b,R),Mu=40+_,A.strokeStyle="#c9a25a",A.lineWidth=3,A.beginPath(),A.moveTo(0,R*.75);for(let E=0;E<=b;E+=16)A.lineTo(E,R*(.62+xt()*.1));A.stroke(),A.fillStyle="rgba(243,223,176,.8)",A.font=`500 22px ${kn}`,A.fillText(["ASCOT","CHELTENHAM","EPSOM","AINTREE"][_],16,36)}),x=t.x-7+_*4.2;V(1.7,1.3,.06,M.gold,x,3.2,t.z+t.d/2-.28),an(y,1.5,1.1,x,3.2,t.z+t.d/2-.32,Math.PI,!1)}}function Iy(n){let t=ee.studio;t.win=4,t.innerWin=null,t.cove=!0,Qn(t.w,t.d,M.carpet,t.x,0,t.z);for(let o=t.x-7;o<=t.x+7;o+=3.5)for(let a=t.z-6;a<=t.z+8;a+=4.5)V(.3,.02,.3,M.ledWhite,o,t.h-.03,a);Ln(t,{s:[{o:9,w:3.6,h:4.6}],n:[],e:[],w:[]},M.acoustic,M.stone,M.stone),qs(t,M.ceilDark);let e=t.z-t.d/2+.35,i=ie(1600,680,(o,a,l)=>{let c=o.createRadialGradient(a/2,l/2,50,a/2,l/2,a*.6);c.addColorStop(0,"#2a2018"),c.addColorStop(1,"#050403"),o.fillStyle=c,o.fillRect(0,0,a,l),o.textAlign="center",o.fillStyle="#f3dfb0",o.font=`500 130px ${kn}`,o.fillText("PARAGI STUDIO",a/2,l/2-10),o.fillStyle="rgba(233,225,210,.7)",o.font=`500 36px ${ye}`,o.fillText("NOW SHOWING \xB7 REELS, CLIPS AND MOTION",a/2,l/2+60);for(let h=0;h<6;h++)o.strokeStyle="rgba(201,162,90,.7)",o.strokeRect(110+h*235,l-170,200,112),o.fillStyle=`hsl(${20+h*30},30%,${16+h*3}%)`,o.fillRect(112+h*235,l-168,196,108)}),s=an(i,13,5.5,t.x,4.6,e+.09,0,!0);V(13.4,5.9,.1,M.black,t.x,4.6,e),[-1,1].forEach(o=>{let a=new zn(2.6,8.4,96,8),l=a.attributes.position;for(let h=0;h<l.count;h++){let u=l.getX(h),d=l.getY(h);l.setZ(h,.14*Math.sin(u*9.5)+.05*Math.sin(u*23+d)+(d<-3.6?.1*(-3.6-d)*Math.sin(u*6):0))}a.computeVertexNormals();let c=new ot(a,new Je({color:6163480,roughness:.75,sheen:1,sheenColor:new Dt(16744592),sheenRoughness:.35,side:Xe}));c.position.set(t.x+o*7.9,4.2,e+.35),c.castShadow=c.receiveShadow=!0,mt.add(c),jt(.04,.04,t.w-1,M.gold,t.x,8.5,e+.35,12).rotation.z=Math.PI/2}),V(t.w-.6,.8,.4,M.velvet,t.x,t.h-.5,e+.2),V(t.w-.6,.04,.04,M.led,t.x,t.h-.92,e+.4);for(let o=0;o<4;o++){let a=t.z-2+o*2.4,l=o*.45;V(t.w-.6,l+.02,2.4,M.carpet,t.x,l/2,a),V(t.w-.6,.03,.03,M.led,t.x,l+.03,a-1.18);for(let c=0;c<6;c++){let h=t.x-6.6+c*2.2+o%2*.4;ze("rseat",new An(.9,.45,.9,2,.12),M.velvet,h,l+.35,a,0),ze("rback",new An(.9,.9,.22,2,.1),M.velvet,h,l+.8,a+.42,0),ze("rarm",new we(1.1,.08,.9),M.blackLeather,h,l+.62,a,0)}}let r=new ot(new Os(4.5,t.d-2,32,1,!0),new re({color:16770752,transparent:!0,opacity:.045,depthWrite:!1,blending:Tn,side:Xe}));r.rotation.x=-Math.PI/2,r.position.set(t.x,5.6,t.z+.2),mt.add(r),V(.8,.5,.8,M.black,t.x,6.6,t.z+t.d/2-.6),fn(t.x,6.6,t.z+t.d/2-1.05,1.4,mt,.9),_e(t.x,4,e+4,16769728,60,16),_e(t.x,7.5,t.z+2,16763024,60,18),_e(t.x-6,6,t.z-2,16763024,30,12),_e(t.x+6,6,t.z-2,16763024,30,12),n.forEach((o,a)=>{let l=a%2?1:-1,c=Math.floor(a/2);Uu(o,"poster",t.x+l*(t.w/2-.26),3.4,t.z-4+c*5.5,-l*Math.PI/2,3.4,2.1)})}function Ly(){let n=new ot(new bi(600,64),M.grass);n.rotation.x=-Math.PI/2,n.position.y=-.02,n.receiveShadow=!0;let t=n.geometry.attributes.uv;for(let u=0;u<t.count;u++)t.setXY(u,t.getX(u)*1200,t.getY(u)*1200);mt.add(n),Pi.push(n),Qn(64,52,M.paving,0,0,41),Qn(10,120,M.paving,0,0,125);for(let u=0;u<3;u++)V(16-u*1.2,.25,2.2,M.stone,0,.125+u*.25,16.4+(2-u)*.8);for(let u=-3;u<=3;u++){if(u===0)continue;let d=u*2.4;jt(.38,.42,10,M.white,d,5,21,24),jt(.5,.5,.3,M.gold,d,.15,21,24),jt(.55,.48,.4,M.gold,d,10,21,24),V(.04,8.6,.04,M.led,d,5,21.42)}V(18,.8,7.4,M.stone,0,10.6,18.7),V(18.1,.06,.06,M.led,0,10.17,22.4),V(18.2,.2,.2,M.gold,0,11.05,22.42),an(Zs("PARAGI","PALACE \xB7 EST. 2026"),7,1.75,0,12.2,15.25,0),Jr(0,16.5,15.3,1.4,0);let e=fn(0,9,19,14,mt,.25);for(let u of[-16.6,-12.2,12.2,16.6])V(.35,13.4,.5,M.gold,u,6.7,15.45),V(.05,12.6,.05,M.led,u,6.7,15.72);for(let u of[-14.4,-6,6,14.4]){let d=new Qa(16765600,260*Al,30,.5,.6,1.6);d.position.set(u,.3,17.2),d.target.position.set(u,12,15),mt.add(d),mt.add(d.target),fn(u,.3,17.2,1.4,mt,.7)}[ee.board,ee.studio,ee.trade,ee.lounge].forEach(u=>{for(let d of[-1,1])V(u.w+Ae+.8,.5,.1,M.white,u.x,u.h+.87,u.z+d*(u.d+Ae+.8)/2)}),Qn(16,7,M.water,0,.06,42),V(16.6,.35,.3,M.stone,0,.17,38.4),V(16.6,.35,.3,M.stone,0,.17,45.6),V(.3,.35,7.5,M.stone,-8.3,.17,42),V(.3,.35,7.5,M.stone,8.3,.17,42),V(16,.04,.04,M.led,0,.36,38.3),V(16,.04,.04,M.led,0,.36,45.7);let i=new re({color:13625087,transparent:!0,opacity:.35,depthWrite:!1,blending:Tn}),s=[];for(let u=0;u<9;u++){let d=jt(.04,.1,1,i,-6.4+u*1.6,.5,42,8);d.castShadow=!1,s.push(d)}Dn.push(u=>s.forEach((d,f)=>{let m=1.6+.9*Math.sin(u*1.6+f*.7);d.scale.y=m,d.position.y=m/2}));for(let u of[-1,1]){V(1,1.1,40,M.hedge,u*31,.55,42);for(let d=20;d<=64;d+=6)ze("lamp",new ve(.05,.07,3.6,8),M.black,u*27,1.8,d),Zf(u*27,d);for(let d=70;d<=180;d+=9)Eu(u*9,d),ze("lamp",new ve(.05,.07,3.6,8),M.black,u*6,1.8,d+4),Zf(u*6,d+4)}for(let u=0;u<70;u++){let d=xt()*Math.PI*2,f=90+xt()*160,m=Math.cos(d)*f,v=Math.sin(d)*f*.9+20;Math.abs(m)<14&&v>60||Eu(m,v)}let r=new ot(new hn(900,32,16),new re({map:Nt.sky,side:nn,fog:!1,depthWrite:!1}));r.renderOrder=-2,mt.add(r);let o=new re({map:Nt.city,transparent:!0,fog:!1,depthWrite:!1});Nt.city.repeat.set(4,1);let a=new ot(new ve(560,560,70,64,1,!0),o);a.material.side=nn,a.position.y=30,a.renderOrder=-1,mt.add(a);let l=ge(ie(256,128,(u,d,f)=>{for(let m=0;m<26;m++){let v=30+xt()*(d-60),g=40+xt()*(f-70),p=18+xt()*34,_=u.createRadialGradient(v,g,0,v,g,p);_.addColorStop(0,"rgba(70,64,78,.35)"),_.addColorStop(1,"rgba(70,64,78,0)"),u.fillStyle=_,u.fillRect(0,0,d,f)}}));for(let u=0;u<26;u++){let d=new li(new Wn({map:l,transparent:!0,opacity:.55+xt()*.3,depthWrite:!1,fog:!1,color:11575464})),f=xt()*Math.PI*2,m=40+xt()*260;d.position.set(Math.cos(f)*m,110+xt()*90,Math.sin(f)*m+60);let v=90+xt()*110;d.scale.set(v,v*.45,1),mt.add(d)}let c=new ks(16761482,.9);c.position.set(-120,60,160),c.target.position.set(0,0,0),c.castShadow=!Ks,c.shadow.mapSize.set(2048,2048);let h=c.shadow.camera;h.left=-90,h.right=90,h.top=90,h.bottom=-90,h.far=400,c.shadow.bias=-5e-4,mt.add(c),mt.add(c.target),mt.add(new Or(9084100,1708556,.3)),_e(0,8,24,16765600,120,34),_e(0,4,42,12574975,40,20)}var xu={cap:new qn([[0,0],[.26,0],[.22,.06],[.05,.2],[.03,.3],[0,.32]].map(([n,t])=>new ht(n,t)),16),glass:new ve(.14,.11,.42,16),base:new ve(.16,.1,.08,16),arm:new Ie(.16,.015,6,16,Math.PI)};function Zf(n,t){ze("lglass",xu.glass,M.ledWhite,n,3.85,t),ze("lcap",xu.cap,M.black,n,4.06,t),ze("lbase",xu.base,M.black,n,3.62,t),ze("lpost",new ve(.09,.12,.3,12),M.black,n,.15,t)}function Eu(n,t){let e=.8+xt()*.7;ze("trunk",new ve(.18,.26,3,7),M.trunk,n,1.5*e,t,0,e),ze("crown",new fs(1.9,3),M.leaf,n,4*e,t,xt()*3,e*1.1,e*1.3),ze("crown2",new fs(1.3,3),M.leaf,n+.5*e,5.3*e,t-.3*e,xt()*3,e)}var Rl=[];function Dy(n,t,e,i,s){let r=n.name,o=Math.atan2(-t,30-e),a={k:"v_"+n.id,x:t,z:e,name:r+" Village",sub:n.tag||r,district:n.id,r:22};Rl.push(a),ee[a.k]=a;let l=new ot(new bi(15,48),M.paving);l.rotation.x=-Math.PI/2,l.position.set(t,.01,e),l.receiveShadow=!0;let c=l.geometry.attributes.uv;for(let m=0;m<c.count;m++)c.setXY(m,c.getX(m)*30,c.getY(m)*30);mt.add(l),Pi.push(l);let h=new ot(new Yn(15,15.15,64),M.led);h.rotation.x=-Math.PI/2,h.position.set(t,.02,e),mt.add(h),jt(.25,.5,9,M.white,t,4.5,e,6),jt(.06,.06,8,M.led,t,4.6,e+.42,6);let u=new ot(new Za(.7),M.gold);u.position.set(t,9.6,e),mt.add(u),fn(t,9.6,e,4,mt,.6),an(Zs(r.toUpperCase(),"VILLAGE"),4,1,t+Math.sin(o)*.8,2.4,e+Math.cos(o)*.8,o),_e(t,6,e,16765600,60,26);let d=Math.max(5,i.length+3),f=0;for(let m=0;m<d;m++){let v=o+Math.PI+m/d*Math.PI*2+Math.PI/d,g=t+Math.sin(v)*10,p=e+Math.cos(v)*10,_=v+Math.PI,y=m%Math.ceil(d/Math.max(1,i.length))===0?i[f++]:null;Jf(g,p,_,y,a)}for(;f<i.length;){let m=o+f,v=t+Math.sin(m)*18,g=e+Math.cos(m)*18;Jf(v,g,m+Math.PI,i[f++],a)}for(let m=0;m<10;m++){let v=xt()*6.28;Eu(t+Math.cos(v)*(19+xt()*6),e+Math.sin(v)*(19+xt()*6))}return a}function Jf(n,t,e,i,s){let r=new de;r.position.set(n,0,t),r.rotation.y=e,mt.add(r);let o=i?5.6:4.4,a=i?4.8:3.8,l=i?3.4:3;V(o+.6,.35,a+.6,M.stone,0,.175,0,r),V(o+.62,.03,.03,M.ledSoft,0,.36,a/2+.31,r),V(.3,l,a,M.white,-o/2+.15,l/2+.35,0,r),V(o,l,.3,M.white,0,l/2+.35,-a/2+.15,r),V(.3,l,a,M.wood,o/2-.15,l/2+.35,0,r),V(.08,l,.08,M.black,-o/2+.3,l/2+.35,a/2-.1,r),V(.08,l,.08,M.black,o/2-.3,l/2+.35,a/2-.1,r),V(.06,l,.06,M.black,o*.1,l/2+.35,a/2-.1,r);let c=V(o-.6,l,.04,M.glass,0,l/2+.35,a/2-.1,r);c.castShadow=!1;let h=V(o+1.4,.28,a+1.6,M.black,0,l+.49,.3,r);V(o+1.4,.05,.05,M.led,0,l+.33,a/2+1.1,r),V(.05,.05,a+1.6,M.led,-o/2-.7,l+.33,.3,r),V(.05,.05,a+1.6,M.led,o/2+.7,l+.33,.3,r),mi(o-.7,l-.1,new re({map:Nt.roomGlow,color:new Dt(1,1,1).multiplyScalar(i?1:.7)}),0,l/2+.35,-a/2+.32,0,0,r),V(o-.6,.02,a-.5,M.wood,0,.37,0,r),Ke(1.8,.4,.7,.1,M.blackLeather,-o/4,.6,-a/2+.9,r),jt(.02,.02,1.6,M.gold,o/3,1.15,-a/2+.7,6,r),fn(o/3,1.95,-a/2+.7,.9,r,.8),jt(.05,.05,1.4,M.black,o/2+.3,.7+.35,a/2+.5,6,r),fn(o/2+.3,1.85,a/2+.5,.7,r,.9),V(.18,.26,.18,M.ledWhite,o/2+.3,1.85,a/2+.5,r),V(1.2,.5,.5,M.stone,-o/2+.7,.6,a/2+.6,r);for(let u=0;u<3;u++){let d=new ot(new fs(.32,1),M.leaf);d.position.set(-o/2+.35+u*.35,1.05,a/2+.6),r.add(d)}if(i){V(1.8,.06,.8,M.blackMarble,o/6,1.1,-.2,r),V(.06,.74,.06,M.chrome,o/6-.8,.73,-.2,r),V(.06,.74,.06,M.chrome,o/6+.8,.73,-.2,r);let u=an(Lu(i,"glass"),2.5,1.56,o/6,2.35,-a/2+.36,0,!0,r),d=an(Zs(i.name.toUpperCase().slice(0,18),ys(i.status)[1].toUpperCase()),2.8,.7,0,l+.49,a/2+1.11,0,!0,r),[f]=ys(i.status);V(o-.6,.05,.05,new re({color:new Dt(f).multiplyScalar(2)}),0,.4,a/2-.05,r);let m=new D(Math.sin(e),0,Math.cos(e));Nu(i,[u,d,c],{pos:new D(n,tn,t).addScaledVector(m,4.8),look:new D(n,1.9,t)}),_e(n+Math.sin(e)*.5,2.6,t+Math.cos(e)*.5,16764822,30,8)}}var Uy=new D(0,tn,3),$s={hall:[0,3],hallS:[0,12.5],porch:[0,18],court:[0,30],poolL:[-11,42],poolR:[11,42],courtS:[0,54],nw:[-9,-11],nw2:[-9,-16.5],ne:[9,-11],ne2:[9,-16.5],e:[13,0],e2:[19.5,0],w:[-13,0],w2:[-19.5,0],st0:[0,-4.6,0],stm:[0,-9.3,2.5],land:[0,-13.3,pn],flW:[-6.6,-13.65,pn+.2],flW2:[-9.3,-13.65,(pn+et)/2],galW:[-13.4,-13.5,et],dW:[-15,-13.9,et],dW2:[-15,-16.4,et],ug:[-6,-18.4,et],ugW:[-10,-20.4,et],ugE:[8,-20.4,et],ug0:[0,-20,et],rs0:[0,-23,et],rs1:[0,-34.9,Qt],rs2:[3.4,-35.3,Qt]},Yr=["st0","stm","land","flW","flW2","galW"],Ny=["st0","stm","land","flE","flE2","galE"];["flW","flW2","galW"].forEach(n=>{let[t,e,i]=$s[n];$s[n.replace("W","E")]=[-t,e,i]});var mn={hall:{via:[],pos:[0,tn,12],look:[0,6,-14]},board:{via:["nw","nw2"],pos:[-7.4,2.5,-19.6],look:[-10.8,1.2,-31]},studio:{via:["ne","ne2"],pos:[12.5,3.7,-20.2],look:[10,3.2,-37]},trade:{via:["e","e2"],pos:[25,2.3,7],look:[55,3.2,-2]},lounge:{via:["w","w2"],pos:[-23,tn,3],look:[-44,1.4,-1]},grounds:{via:["hallS","porch","court","poolL"],pos:[2.5,3.4,64],look:[0,7.5,14]},balcony:{via:Yr,pos:[-16.4,et+tn,-5.5],look:[6,4.5,4],name:"The Balcony",sub:"Over the Grand Hall",floor:1},gallery:{via:[...Yr,"dW","dW2"],pos:[-12.5,et+tn,-17],look:[6,et+1.7,-20.6]},study:{via:[...Yr,"dW","dW2","ug","ugW"],pos:[-4.6,et+tn,-23.4],look:[-12.6,et+1.5,-33.5]},vault:{via:[...Yr,"dW","dW2","ug","ugE"],pos:[10,et+tn,-23.4],look:[10,et+1.2,-35]},roof:{via:[...Yr,"dW","dW2","ug","ug0","rs0","rs1","rs2"],pos:[13.5,Qt+tn,-33.5],look:[-3,Qt+1.2,-21]}};function Oy(n,t){let e=t&&t.find(a=>a._view);if(e){let a=new D().subVectors(e._view.pos,e._view.look).setY(0).normalize(),l=n.x<0?"poolL":"poolR";$s["p_"+n.k]=[n.x*.5,(n.z+54)/2];let c=e._view.pos.clone().addScaledVector(a,4);mn[n.k]={via:["hallS","porch","court",l,"courtS","p_"+n.k],pos:[c.x,2.2,c.z],look:[e._view.look.x,2.2,e._view.look.z]};return}let i=-n.x,s=30-n.z,r=Math.hypot(i,s),o=n.x<0?"poolL":"poolR";$s["p_"+n.k]=[n.x*.5,(n.z+54)/2],mn[n.k]={via:["hallS","porch","court",o,"courtS","p_"+n.k],pos:[n.x+i/r*6.5+s/r*2,2.1,n.z+s/r*6.5-i/r*2],look:[n.x-i/r*10,2,n.z-s/r*10]}}var bu=n=>new D($s[n][0],($s[n][2]||0)+tn,$s[n][1]),Ct={yaw:0,pitch:0,fly:null,vel:new D,here:"grounds",foot:null};function vu(n,t){let e=new D().subVectors(t,n);Ct.yaw=Math.atan2(-e.x,-e.z),Ct.pitch=Math.atan2(e.y,Math.hypot(e.x,e.z))}function Wo(){return new D(-Math.sin(Ct.yaw)*Math.cos(Ct.pitch),Math.sin(Ct.pitch),-Math.cos(Ct.yaw)*Math.cos(Ct.pitch))}function jn(n){for(let[t,e]of Object.entries(ee)){if(t.startsWith("v_")){if(Math.hypot(n.x-e.x,n.z-e.z)<e.r)return t;continue}let i=e.y||0;if(!(n.y<i-.3||n.y>i+e.h)&&Math.abs(n.x-e.x)<e.w/2&&Math.abs(n.z-e.z)<e.d/2)return t}for(let t of Du)if(n.y<6&&n.x>t.x0-.2&&n.x<t.x1+.2&&n.z>t.z0-.2&&n.z<t.z1+.2)return"pass";return n.z>15&&n.y<60?"grounds":null}var Cl=[];function Rn(n,t,e,i,s,r){Cl.push({x0:n,x1:t,z0:e,z1:i,y:typeof s=="function"?s:()=>s,not:r})}var yu=n=>Math.max(0,Math.min(1,n));function Fy(){for(let[s,r]of Object.entries(ee)){if(s.startsWith("v_")||s==="hall"||s==="ustair"||s==="roof")continue;let o=s==="studio"?(a,l)=>Math.max(0,(l-(r.z-3.2))/2.4)*.45:r.y||0;Rn(r.x-r.w/2+.45,r.x+r.w/2-.45,r.z-r.d/2+.45,r.z+r.d/2-.45,o)}Du.forEach(s=>Rn(s.x0,s.x1,s.z0-.2,s.z1+.2,0)),Rn(-2e3,2e3,15.6,2e3,0),Rn(-2e3,-60,-2e3,2e3,0),Rn(60,2e3,-2e3,2e3,0);let t=ee.hall;Rn(-t.w/2+.45,t.w/2-.45,-t.d/2+.45,t.d/2-.45,0,(s,r)=>Math.abs(s)<3.7&&r<-6.15||Math.abs(s)<6.2&&r<-12.3),Rn(-3.3,3.3,-12.45,-6.1,(s,r)=>yu((-6.2-r)/6.24)*pn),Rn(-6,6,-14.55,-12.4,pn);for(let s of[-1,1]){let r=s<0?[-12.5,-6]:[6,12.5];Rn(r[0],r[1],-14.55,-12.75,a=>pn+yu((Math.abs(a)-6)/6.24)*(et-pn));let o=s<0?[-17.55,-12.3]:[12.3,17.55];Rn(o[0],o[1],-14.55,-12.2,et),Rn(s<0?-17.55:15.2,s<0?-15.2:17.55,-12.3,-3.3,et),Rn(s*15-1,s*15+1,-15.8,-14.3,et)}[-10,0,10].forEach(s=>Rn(s-1.2,s+1.2,-22.7,-21.3,et));let e=ee.ustair;Rn(e.x-1.6,e.x+1.6,e.z-e.d/2+.4,e.z+e.d/2-.1,(s,r)=>et+yu((-23-r)/11)*(Qt-et));let i=ee.roof;Rn(i.x-i.w/2+.6,i.x+i.w/2-.6,i.z-i.d/2+.3,i.z+i.d/2-.6,Qt,(s,r)=>Math.abs(s)<2.3&&r>-34.2&&r<-21.4)}function Ou(n,t,e,i=.8){let s=null,r=1e9;for(let o of Cl){if(n<o.x0||n>o.x1||t<o.z0||t>o.z1||o.not&&o.not(n,t))continue;let a=o.y(n,t),l=Math.abs(a-e);l<=i&&l<r&&(r=l,s=a)}return s}function Pl(n){let t=null;for(let e of Cl){if(n.x<e.x0||n.x>e.x1||n.z<e.z0||n.z>e.z1||e.not&&e.not(n.x,n.z))continue;let i=e.y(n.x,n.z);i<=n.y-.4&&(t===null||i>t)&&(t=i)}return t}var Ml=n=>n<3.5?0:n<13.5?1:2;function zy(n){let t=jn(n)||Ct.here;if(t==="ustair"&&(t=n.z>-27?"gallery":"roof"),t==="hall"&&n.y>tn+.5){let e=n.x>.5?Ny:Yr,i=0,s=1e9;return e.forEach((r,o)=>{let a=bu(r).distanceTo(n);a<s&&(s=a,i=o)}),{here:t,a:e.slice(0,i+1)}}return{here:t,a:(mn[t]||mn.hall).via}}function Ci(n,t){let e=Vt.position.clone(),{here:i,a:s}=zy(e),r=mn[n].via,o=0;for(;o<s.length&&o<r.length&&s[o]===r[o];)o++;let a=[e],l=s.slice(o).reverse(),c=r.slice(o);l.forEach(v=>a.push(bu(v))),o===0&&(s.length||r.length)&&!(i==="hall"&&!r.length)&&a.push(Uy.clone()),c.forEach(v=>a.push(bu(v)));let h=t?t.pos.clone():new D(...mn[n].pos),u=t?t.look.clone():new D(...mn[n].look);a.push(h);let d=[a[0]];for(let v=1;v<a.length;v++)a[v].distanceTo(d[d.length-1])>.8&&d.push(a[v]);d.length<2&&d.push(h.clone().add(new D(0,.001,0)));let f=new Ei(d,!1,"centripetal",.5),m=f.getLength();Ct.fly={curve:f,t:0,dur:Ws?.01:Math.max(1.4,Math.min(9,m/6.5)),look:u,yaw0:Ct.yaw,pitch0:Ct.pitch,k:n},Fu(n)}var yl=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2;function By(n){let t=Ct.fly;t.t=Math.min(1,t.t+n/t.dur);let e=yl(t.t),i=t.curve.getPointAt(e);Vt.position.copy(i);let r=t.curve.getPointAt(Math.min(1,e+.04)).sub(i);r.y=0;let o=Math.max(0,Math.min(1,(t.t-.55)/.45)),a=Math.min(1,t.t/.2),l=new D().subVectors(t.look,i),c=Math.atan2(-l.x,-l.z),h=Math.atan2(l.y,Math.hypot(l.x,l.z)),u=r.lengthSq()>1e-6?Math.atan2(-r.x,-r.z):c,d=(f,m,v)=>{let g=m-f;for(;g>Math.PI;)g-=Math.PI*2;for(;g<-Math.PI;)g+=Math.PI*2;return f+g*v};if(t.aim){let f=new D().subVectors(t.aim,i),m=Math.atan2(-f.x,-f.z),v=Math.atan2(f.y,Math.hypot(f.x,f.z)),g=yl(Math.max(0,Math.min(1,(t.t-.78)/.22)));Ct.yaw=d(m,c,g),Ct.pitch=d(v,h,g)}else{let f=d(t.yaw0,u,a);f=d(f,c,yl(o)),Ct.yaw=f,Ct.pitch=d(t.pitch0*(1-a),h,yl(o))}t.t>=1&&(Ct.here=t.k,Ct.fly=null,Ct.foot=null,Hy(t.k),t.then&&t.then())}var te=null,Sl=[],Mp=[],ky=n=>String(n??"");function Xo(n){let t=Be("#pl-toasts");if(!t)return;let e=At("div","pl-toast",n);for(t.append(e),requestAnimationFrame(()=>e.classList.add("on")),setTimeout(()=>{e.classList.remove("on"),setTimeout(()=>e.remove(),600)},4200);t.children.length>4;)t.firstChild.remove()}function At(n,t,e){let i=document.createElement(n);return t&&(i.className=t),e!=null&&(i.textContent=e),i}function Fu(n){let t=ee[n]||(mn[n]&&mn[n].name?mn[n]:null)||(n==="grounds"?{name:"The Grounds",sub:"Paragi Palace"}:null);if(!t)return;let e=Be("#pl-title");e.querySelector("b").textContent=t.name,e.querySelector("small").textContent=t.sub,e.classList.remove("on"),e.offsetWidth,e.classList.add("on"),document.querySelectorAll("#pl-rooms button").forEach(i=>i.classList.toggle("here",i.dataset.go===n))}function Hy(){Ue.classList.add("arrived")}function Tu(n){let t=n.filter(e=>e.status==="needs").length;return t?{t:t+" need"+(t>1?"":"s")+" you",c:"#ff8a8a"}:{t:n.length+" project"+(n.length===1?"":"s"),c:"#c9d2e0"}}function Vy(n){let t=Be("#pl-rooms");t.textContent="";let e=r=>t.append(At("p","pl-floor",r)),i=(r,o,a,l)=>{let c=At("button","pl-room");c.type="button",c.dataset.go=r,c.append(At("b",null,o),At("small",null,a)),l&&c.classList.add("warn"),c.addEventListener("click",()=>{Qr(),jr(),gn&&ti(),Ci(r),Ue.classList.remove("menu-open")}),t.append(c)};e("Ground floor"),i("hall","Grand Hall","The way in to every room"),[["board","hq"],["trade","fiby"],["lounge","betting"],["studio","studio"]].forEach(([r,o])=>{let a=n[o]||[],l=Tu(a);i(r,ee[r].name.replace("The ",""),ee[r].sub+" \xB7 "+l.t,l.c!=="#c9d2e0")});let s=Mp.filter(r=>r.status==="needs").length;e("Upper floor"),i("gallery","Long Gallery","Every business \xB7 wins and losses"),i("study","Owner's Study",s?s+" need you today":"Your desk and today's brief",s>0),i("vault","The Vault",Ue.dataset.summary?"Money in and out":"Money \xB7 hidden for your login"),i("balcony","The Balcony","Over the Grand Hall"),e("Roof"),i("roof","Observatory","Business map \xB7 back to space"),e("Grounds"),i("grounds","The Grounds","Outside the palace"),Rl.forEach(r=>{let o=n[r.district]||[],a=Tu(o);i(r.k,r.name,a.t,a.c!=="#c9d2e0")})}function Il(n){let t=Be("#pl-panel");t.textContent="";let[e,i]=ys(n.status),s=At("button","pl-x","\xD7");s.type="button",s.setAttribute("aria-label","Close"),s.addEventListener("click",Qr);let r=At("div","pl-ph");r.append(At("small",null,n._room),At("h3",null,n.name));let o=At("span","pl-pill",i);o.dataset.s=n.status,r.append(o),t.append(s,r),[["Now",n.now],["Next step",n.next],["Waiting on",n.wait],["Best result",n.best]].forEach(([c,h])=>{if(!h)return;let u=At("div","pl-f");u.append(At("small",null,c),At("p",null,h)),c==="Waiting on"&&u.classList.add("warn"),t.append(u)}),(n.metrics||[]).forEach(c=>{let h=At("div","pl-f");h.append(At("small",null,c.label),At("p",null,ky(c.value)+(c.note?" \xB7 "+c.note:""))),t.append(h)});let a=(n.children||[]).slice(0,14);if(a.length){let c=At("ul","pl-kids");a.forEach(h=>{let u=At("li"),d=At("i");d.dataset.s=h.status,u.append(d,At("span",null,h.name),At("em",null,ys(h.status)[1])),c.append(u)}),t.append(c),(n.children||[]).length>14&&t.append(At("p","pl-more",`${n.children.length-14} more in the full map.`))}let l=(n.links||[]).filter(c=>/^https:\/\//.test(c.url||""));if(l.length){let c=At("div","pl-links");l.forEach(h=>{let u=At("a",null,h.label+" \u2197");u.href=h.url,u.target="_blank",u.rel="noopener noreferrer",c.append(u)}),t.append(c)}n.source&&t.append(At("p","pl-src","Source: "+n.source)),t.classList.add("on"),t.setAttribute("aria-hidden","false")}function Qr(){let n=Be("#pl-panel");n.classList.remove("on"),n.setAttribute("aria-hidden","true")}var ko=Be("#pl-map"),Le=ko.getContext("2d");function Gy(){let n=ko.width=ko.clientWidth*2,t=ko.height=ko.clientHeight*2;Le.clearRect(0,0,n,t);let e=n/2,i=t*.42,s=n/150,r=(c,h)=>[e+c*s,i+h*s],o=Ml(Ct.foot??Pl(Vt.position)??0);o||(Le.strokeStyle="rgba(201,162,90,.35)",Le.lineWidth=2,Rl.forEach(c=>{let[h,u]=r(c.x,c.z);Le.beginPath(),Le.arc(h,u,6*s,0,7),Le.stroke()}));for(let[c,h]of Object.entries(ee)){if(c.startsWith("v_"))continue;let u=h.floor||0;if(c==="hall"?o===2:u!==o)continue;let[d,f]=r(h.x-h.w/2,h.z-h.d/2);Le.fillStyle=Ct.here===c?"rgba(201,162,90,.35)":"rgba(255,255,255,.06)",Le.fillRect(d,f,h.w*s,h.d*s),Le.strokeStyle="rgba(201,162,90,.8)",Le.strokeRect(d,f,h.w*s,h.d*s)}Le.fillStyle="rgba(243,223,176,.85)",Le.font=`500 ${Math.round(n*.055)}px ${ye}`,Le.textAlign="center",Le.fillText(["GROUND FLOOR","UPPER FLOOR","ROOF"][o],e,t*.86),Le.textAlign="left";let[a,l]=r(Vt.position.x,Vt.position.z);Le.save(),Le.translate(a,l),Le.rotate(-Ct.yaw),Le.fillStyle="rgba(255,220,160,.25)",Le.beginPath(),Le.moveTo(0,0),Le.arc(0,0,26,-Math.PI/2-.5,-Math.PI/2+.5),Le.fill(),Le.fillStyle="#ffe2b0",Le.beginPath(),Le.arc(0,0,5,0,7),Le.fill(),Le.restore()}var di={},Xs=null,El=0,Js=Ii.domElement;Js.addEventListener("pointerdown",n=>{Xs={x:n.clientX,y:n.clientY},El=0,Js.setPointerCapture(n.pointerId)});Js.addEventListener("pointermove",n=>{if(!Xs){Wy(n);return}let t=n.clientX-Xs.x,e=n.clientY-Xs.y;El+=Math.abs(t)+Math.abs(e),Xs={x:n.clientX,y:n.clientY},El>4&&(Ct.fly=null,Ct.yaw+=t*.0042,Ct.pitch=Math.max(-1.1,Math.min(1.1,Ct.pitch+e*.0036)))});Js.addEventListener("pointerup",n=>{Xs&&El<6&&Xy(n),Xs=null});Js.addEventListener("wheel",n=>{n.preventDefault(),Ct.fly=null;let t=Wo();t.y=0,t.normalize();let e=-Math.sign(n.deltaY)*1.2;zu(t.multiplyScalar(e))},{passive:!1});addEventListener("keydown",n=>{n.target.closest&&n.target.closest("input,textarea")||(di[n.key.toLowerCase()]=!0,n.key==="Escape"&&(gn?ti():jr(),Qr()),n.key.toLowerCase()==="v"&&!n.metaKey&&!n.ctrlKey&&Ll(!Ri))});addEventListener("keyup",n=>{di[n.key.toLowerCase()]=!1});var Kf=new tl,jf=new ht;function Sp(n,t){let e=Js.getBoundingClientRect();return jf.set((n.clientX-e.left)/e.width*2-1,-((n.clientY-e.top)/e.height)*2+1),Kf.setFromCamera(jf,Vt),Kf.intersectObjects(t,!1)[0]}function Wy(n){let t=Sp(n,dn);Js.style.cursor=t&&t.distance<60?"pointer":"grab"}function Xy(n){let t=Sp(n,[...dn,...Pi]);if(!t)return;let e=t.object;if(e.userData.proj){let i=e.userData.proj;if(Il(i),i._view&&Vt.position.distanceTo(i._view.pos)>1.5){let s=i._loc;if((jn(Vt.position)||Ct.here)===s||s&&s.startsWith("v_")&&jn(Vt.position)===s){let r=new Ei([Vt.position.clone(),i._view.pos.clone()]);Ct.fly={curve:r,t:0,dur:Math.max(.9,r.getLength()/5),look:i._view.look.clone(),yaw0:Ct.yaw,pitch0:Ct.pitch,k:s}}else Ci(s,i._view)}return}if(e.userData.sit){ku(e.userData.sit);return}if(e.userData.act){Qr(),Kr[e.userData.act]&&Kr[e.userData.act]();return}if(e.userData.go){gn&&ti(),Ci(e.userData.go);return}if(Pi.includes(e)&&t.distance<70){let i=t.point.clone(),s=Ou(i.x,i.z,i.y,.9);if(s===null)return;i.y=s;let r=Ct.foot!=null?Ct.foot:Pl(Vt.position)??0,o=jn(Vt.position),a=jn(new D(i.x,s+tn,i.z));if(a&&(a===o||o==="grounds"&&a.startsWith("v_")||a==="grounds"&&o&&o.startsWith("v_")||o==="pass")&&Math.abs(s-r)<1.6){let c=new D(i.x,s+tn,i.z),h=new Ei([Vt.position.clone(),c]),u=c.clone().add(Wo().setY(0).normalize().multiplyScalar(5));Ct.fly={curve:h,t:0,dur:Math.max(.6,h.getLength()/6),look:u,yaw0:Ct.yaw,pitch0:Ct.pitch,k:a}}else if(a&&a!==o&&mn[a])Ci(a);else{let c=Ml(s),h=null,u=1e9;for(let[d,f]of Object.entries(mn)){if(Ml(f.pos[1]-tn)!==c)continue;let m=Math.hypot(f.pos[0]-i.x,f.pos[2]-i.z);m<u&&(u=m,h=d)}h&&Ci(h)}}}function zu(n){Ct.foot==null&&(Ct.foot=Pl(Vt.position)??0);let t=Vt.position;for(let[e,i]of[[n.x,n.z],[n.x,0],[0,n.z]]){if(!e&&!i)continue;let s=Ou(t.x+e,t.z+i,Ct.foot);if(s!==null)return t.x+=e,t.z+=i,Ct.foot=s,!0}return!1}function qy(n){let t=Wo();t.y=0,t.normalize();let e=new D(-t.z,0,t.x),i=new D,s=(di.shift?9:4.5)*n;if((di.w||di.arrowup)&&i.add(t),(di.s||di.arrowdown)&&i.sub(t),di.d&&i.add(e),di.a&&i.sub(e),di.arrowleft&&(Ct.yaw+=1.6*n),di.arrowright&&(Ct.yaw-=1.6*n),i.lengthSq()&&gn&&ti(),i.lengthSq()){Ct.fly=null,i.normalize().multiplyScalar(s),zu(i);let r=jn(Vt.position);r&&r!=="pass"&&r!==Ct.here&&(Ct.here=r,Fu(r))}!Ct.fly&&!gn&&Ct.foot!=null&&(Vt.position.y+=(Ct.foot+tn-Vt.position.y)*Math.min(1,n*12))}var bl=null,gn=null,He=null,Bu={casino:()=>({pos:[ee.lounge.x+3,1.32,ee.lounge.z+2.5],look:[ee.lounge.x+3,.75,ee.lounge.z-.4],room:"lounge"}),roulette:()=>({pos:[ee.lounge.x+8.5,1.4,ee.lounge.z-2.6],look:[ee.lounge.x+8.1,.85,ee.lounge.z-4.8],room:"lounge"}),"meet-trade":()=>({pos:fi.trade.seat,look:fi.trade.look,room:"trade"}),"meet-board":()=>({pos:fi.board.seat,look:fi.board.look,room:"board"}),desk:()=>({pos:Ys.desk.pos,look:Ys.desk.look,room:"study"})};function wu(n,t){if(n==="trade")return{x:fi.trade.seat[0],y:0,z:fi.trade.seat[2]-.25,ry:Math.PI};let e=ee.board;if(!t)return{x:e.x,y:0,z:e.z-6.05,ry:0};let i=Math.floor((t-1)/2),s=(t-1)%2?1:-1;return{x:e.x+s*2.05,y:0,z:e.z-4.2+i*1.68,ry:-s*Math.PI/2}}function Ep(n,t){if(n==="trade"||!t)return Bu[n==="trade"?"meet-trade":"meet-board"]();let e=wu(n,t);return{pos:[e.x,1.32,e.z],look:[ee.board.x,1.25,e.z+(e.z<ee.board.z?1.2:-1.2)],room:"board"}}var $r=null;async function ku(n){if(!Be("#pl-meet")||!Be("#pl-casino"))return;let t=Bu[n]();Qr();let e=n==="meet-board"?"board":n==="meet-trade"?"trade":null;if(e&&He&&He.ready){let o=await He.claim(e);if(!o){Xo(e==="trade"?"Someone is already in that seat. Try the Boardroom.":"Every seat at the table is taken.");return}$r=o,t=Ep(o[0],o[1])}let i={pos:new D(...t.pos),look:new D(...t.look)},s=jn(Vt.position),r=()=>{gn=n,Ue.classList.add("seated"),n==="casino"||n==="roulette"?bl.open(n==="roulette"?"roulette":"blackjack"):n==="desk"?_p():Zy(n==="meet-trade"?"The Trading Den":"The Boardroom",e)};if(s===t.room){let o=new Ei([Vt.position.clone(),i.pos]);Ct.fly={curve:o,t:0,dur:Math.max(.9,o.getLength()/4),look:i.look,yaw0:Ct.yaw,pitch0:Ct.pitch,k:t.room,then:r}}else Ci(t.room,i),Ct.fly.then=r}function ti(){gn==="desk"&&jr(),gn=null,$r=null,Ue.classList.remove("seated"),bl&&bl.close(),jr(),He&&He.release()}function Yy(n){return n==="study"?[["desk","\u2630 Sit at your desk"],["brief","\u25A4 Open today's brief"]]:n==="vault"?Ue.dataset.money?[["money","\xA3 Open the money deck"]]:[]:n==="roof"?[["space","\u25C7 Back to space by telescope"]]:n==="hall"&&Ct.foot!=null&&Ct.foot<1?[["up","\u21E1 Up the grand stair"]]:n==="lounge"?[["casino","\u2660 Sit at the blackjack table"],["roulette","\u25C9 Play roulette"]]:n==="trade"?[["meet-trade","\u2630 Sit down for a meeting"]]:n==="board"?[["meet-board",He&&!He.isOwner?"\u2630 Take a seat at the table":"\u2630 Take your seat at the head of the table"]]:[]}var Qf=null;function $y(){let n=Ct.fly?null:jn(Vt.position),t=n+"|"+!!gn+"|"+(n==="hall"?Ml(Ct.foot??0)+String(Ct.foot==null):"");if(t===Qf)return;Qf=t;let e=Be("#pl-act");e&&(e.textContent="",!gn&&Yy(n).forEach(([i,s])=>{let r=At("button","pl-btn pl-sit",s);r.type="button",r.addEventListener("click",()=>Kr[i]?Kr[i]():ku(i)),e.append(r)}))}var Kr={brief:()=>_p(),money:()=>{Ue.dataset.money?location.href=Ue.dataset.money:Xo("Money is hidden for your login.")},space:()=>Rp(Ue.dataset.home||"/hq/"),up:()=>Ci("gallery")},tp="pl_meeting_notes";function Zy(n,t){let e=Be("#pl-meet");e.textContent="";let i=Sl,s=te&&te.districts||[],r=At("div","mt-head"),o=At("div","mt-title");o.append(At("small",null,n.toUpperCase()+" \xB7 MEETING"),At("b",null,"On the board today"));let a=At("div","mt-when",te?`Snapshot ${new Date(te.snapshot).toLocaleString("en-GB",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}${te.stale?" \xB7 "+Math.round(te.age_hours/24)+" days old, may be out of date":""}`:"No data loaded"),l=At("button","cz-x","Stand up \xD7");l.type="button",l.addEventListener("click",()=>{ti()}),r.append(o,a,l),e.append(r);let c=At("div","mt-money");c.append(At("p","mt-foot","Money this week: loading\u2026")),e.append(c),Tp(c);let h=At("div","mt-grid");e.append(h);let u=(b,R)=>{let P=At("section","mt-col "+(R||""));return P.append(At("h4",null,b)),h.append(P),P},d=(b,R,P,E)=>{let S=At("button","mt-item"+(E?" "+E:""));S.type="button",S.append(At("b",null,R.name),At("span",null,P)),S.addEventListener("click",()=>{Il(R)}),b.append(S)},f=u("1 \xB7 Needs you","warn"),m=i.filter(b=>b.status==="needs"||b.wait);m.sort((b,R)=>(R.status==="needs")-(b.status==="needs")),m.slice(0,8).forEach(b=>d(f,b,b.wait||b.next||"Needs a look",b.status==="needs"?"red":"")),m.length||f.append(At("p","mt-empty","Nothing waiting on you."));let v=u("2 \xB7 Wins");i.filter(b=>b.best).slice(0,7).forEach(b=>d(v,b,b.best,"green"));let g=u("3 \xB7 Next up");i.filter(b=>b.next).slice(0,7).forEach(b=>d(g,b,b.next));let p=u("4 \xB7 How each business stands","wide"),_=At("div","mt-table"),y=At("div","mt-tr th");if(["Business","Projects","Running","Testing","Needs you"].forEach(b=>y.append(At("span",null,b))),_.append(y),s.forEach(b=>{let R=i.filter(S=>S.district===b.id),P=At("div","mt-tr"),E=S=>R.filter(L=>L.status===S).length;[b.name,R.length,E("run"),E("build"),E("needs")].forEach((S,L)=>{let O=At("span",L===4&&S?"red":"",String(S));P.append(O)}),_.append(P)}),p.append(_),p.append(At("p","mt-foot",te&&te.note||"Paper money and tests only. Nothing here is financial advice.")),He&&t){let b=u("","people");h.prepend(b),He.mountTable(b,t)}let x=u("Meeting notes","notes"),A=At("textarea","mt-notes");A.placeholder="Jot down decisions and actions. Saved in this browser only.";try{A.value=localStorage.getItem(tp)||""}catch{}A.addEventListener("input",()=>{try{localStorage.setItem(tp,A.value)}catch{}}),x.append(A),e.classList.add("on"),e.setAttribute("aria-hidden","false")}var bp={live:"Live",stale:"Stale",missing:"Not connected",error:"Error",demo:"Sample"};function Zr(n,t){if(n==null)return"\u2014";let e={GBP:"\xA3",USD:"$",EUR:"\u20AC"}[t]||"",i=Math.abs(n);return(n<0?"\u2212":"")+e+i.toLocaleString("en-GB",{maximumFractionDigits:i>=100?0:2})}async function Tp(n){let t=Ue.dataset.summary;if(!t){n.textContent="";return}let e=null;try{let h=await fetch(t,{credentials:"same-origin",headers:{Accept:"application/json"}});e=h.ok?await h.json():null}catch{}if(n.textContent="",!e){n.append(At("p","mt-foot","Money this week: couldn't load the numbers."));return}let i=e.businesses||[],s=i[0]&&i[0].currency||"GBP",r=e.totals&&e.totals.this_week||{},o=e.totals&&e.totals.last_week||{},a=i.filter(h=>h.status==="live"||h.status==="demo").length,l=At("div","mt-mrow");l.append(At("b",null,"Money this week"+(e.demo?" \xB7 SAMPLE DATA":""))),[["In",r.money_in,o.money_in],["Out",r.money_out,o.money_out],["Net",r.net,o.net]].forEach(([h,u,d])=>{let f=At("span",null,h+" "+Zr(u,s));d!=null&&f.append(At("small",null," (last week "+Zr(d,s)+")")),l.append(f)}),l.append(At("span",a<i.length?"warn":"",a+" of "+i.length+" reporting")),n.append(l);let c=At("div","mt-chips");if(i.forEach(h=>{let u=At("span","mt-chip "+h.status,h.name+": "+(bp[h.status]||h.status)+(h.status==="live"||h.status==="demo"?" \xB7 "+Zr((h.this_week||{}).net,h.currency):""));c.append(u)}),Ue.dataset.money){let h=At("a","mt-chip link","Open the money deck \u203A");h.href=Ue.dataset.money,c.append(h)}n.append(c)}function jr(){He&&He.unmountTable();let n=Be("#pl-meet");n.classList.remove("on"),n.setAttribute("aria-hidden","true")}function Jy(n){return ie(1024,600,(t,e,i)=>{let s=t.createLinearGradient(0,0,0,i);s.addColorStop(0,"rgba(14,20,26,.92)"),s.addColorStop(1,"rgba(6,8,12,.92)"),t.fillStyle=s,t.fillRect(0,0,e,i),t.strokeStyle="#c9a25a",t.lineWidth=4,t.strokeRect(8,8,e-16,i-16),t.fillStyle="#f3dfb0",t.font=`500 54px ${kn}`,t.fillText("TODAY ON THE BOARD",48,86),t.fillStyle="rgba(201,162,90,.9)",t.font=`500 22px ${ye}`,t.fillText("SIT DOWN TO OPEN THE MEETING",50,124);let r=190,o=n.filter(a=>a.status==="needs");t.font=`600 30px ${Re}`,t.fillStyle="#ff8a8a",t.fillText(o.length+" NEED YOU",50,r),t.fillStyle="#7fe0b4",t.fillText(n.filter(a=>a.status==="run").length+" RUNNING",330,r),t.fillStyle="#f1cd86",t.fillText(n.filter(a=>a.status==="build").length+" TESTING",610,r),r+=60,t.font=`400 28px ${Re}`,o.slice(0,6).forEach(a=>{t.fillStyle="#ff6a6a",t.beginPath(),t.arc(60,r-9,8,0,7),t.fill(),t.fillStyle="#f4efe6",t.font=`600 28px ${Re}`,t.fillText(a.name,82,r),t.font=`400 26px ${Re}`,t.fillStyle="rgba(233,237,245,.75)";let l=t.measureText(a.name).width;_s(t," \xB7 "+(a.wait||a.next||""),90+l+120>e?82:92+Math.min(l,360),r,e-140-Math.min(l,360),30,1),r+=52})})}function ep(n,t){let e=an(Jy(t),3.2,1.9,n.x,n.y,n.z,n.ry);e.material.opacity=.92,e.userData.sit=n===fi.trade?"meet-trade":"meet-board",dn.push(e);let i=new ot(new Os(.5,1,32,1,!0),new re({color:16767136,transparent:!0,opacity:.07,blending:Tn,depthWrite:!1,side:Xe}));i.position.set(n.x,1.3,n.z),i.rotation.x=Math.PI,mt.add(i),Dn.push(s=>{e.position.y=n.y+Math.sin(s*.8)*.04})}var qi,np,Tl,Au;function ip(){let n=innerWidth,t=innerHeight;Ii.setSize(n,t,!1),Vt.aspect=n/t,Vt.updateProjectionMatrix(),qi&&qi.setSize(n,t)}async function Ky(){let n=document.getElementById("hq-static");if(n)return JSON.parse(n.textContent).map;try{let t=await fetch(Ue.dataset.api+(Cu?"?demo=1":""),{credentials:"same-origin"});return t.status===401?(location.href=Ue.dataset.home||"/hq/",null):t.ok?await t.json():null}catch{return null}}async function jy(){try{await Promise.all([document.fonts.load("500 40px Cinzel"),document.fonts.load("500 20px Mono"),document.fonts.load("400 20px Inter"),document.fonts.load("600 20px Inter")])}catch{}[te,pi]=await Promise.all([Ky(),cp()]),!Cu&&Ue.dataset.markets&&setInterval(ly,2*60*1e3);let n=te&&te.projects||[],t=te&&te.districts||[],e={};n.forEach(h=>{(e[h.district]=e[h.district]||[]).push(h)});let i={hq:"board",fiby:"trade",betting:"lounge",studio:"studio"};Object.entries(i).forEach(([h,u])=>{let d=e[h]||[];ee[u].badge=Tu(d),d.forEach(f=>{f._room=ee[u].name,f._loc=u})}),ty(),cy(),yy(),Mp=n;let s=new Ds(Ii);mt.environment=s.fromScene(new Po,.04).texture,mt.environmentIntensity=.3,Ly(),my(),by(e.hq||[]),Ry(e.fiby||[]),Py(e.betting||[]),Iy(e.studio||[]),Du.forEach(h=>py(h,M.stone));let r=[[-72,84],[72,84],[-118,46],[118,46],[0,150],[-40,140],[40,140]],o=0;t.filter(h=>!i[h.id]).forEach(h=>{let u=e[h.id]||[],[d,f]=r[o++%r.length],m=Dy(h,d,f,u,o);u.forEach(v=>{v._room=m.name,v._loc=m.k}),Oy(m,u)}),My(e,n,t,i),Fy(),hy(),Vy(e),Sl.push(...n),Ey(),Be("#pl-meet")&&(ep(fi.trade,n),ep(fi.board,n)),Be("#pl-casino")&&(bl=kf(Be("#pl-casino"),()=>ti())),He=Yf({envFor:h=>{let u=new Ds(h),d=u.fromScene(new Po,.04).texture;return u.dispose(),d},scene:mt,camera:Vt,cam:Ct,regionAt:jn,seatPose:wu,el:At,body:Ue,toast:Xo,roomName:h=>ee[h]&&ee[h].name||(h==="grounds"?"The Grounds":""),goTo:h=>{gn&&ti();let u=h.room&&(mn[h.room]?h.room:null);u&&Ci(u)}}),He.onSeat=h=>{if(!gn||!$r||h[0]===$r[0]&&h[1]===$r[1])return;$r=h;let u=Ep(h[0],h[1]);Vt.position.set(...u.pos),vu(Vt.position,new D(...u.look))},He.start();let a=new qe(innerWidth,innerHeight,{type:un,samples:_u?4:2});if(qi=new ll(Ii,a),qi.addPass(new cl(mt,Vt)),_u){let h=new Oo(mt,Vt,innerWidth,innerHeight);h.blendIntensity=.65,h.updateGtaoMaterial({radius:.6,distanceExponent:1.4,thickness:1.2,scale:1,samples:12}),h.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:12}),qi.addPass(h),Au=h;let u=[];mt.traverse(f=>{let m=f.material;(f.isSprite||f.isPoints||m&&!Array.isArray(m)&&m.transparent&&m.opacity<.7)&&u.push(f)});let d=h.render.bind(h);h.render=(...f)=>{let m=u.map(v=>v.visible);u.forEach(v=>{v.visible=!1}),d(...f),u.forEach((v,g)=>{v.visible=m[g]})}}np=new Gr(new ht(innerWidth/2,innerHeight/2),.34,.45,.93),qi.addPass(np),qi.addPass(new hl),Tl=new Vr({uniforms:{tDiffuse:{value:null},uT:{value:0},uV:{value:Ks?.9:1.05}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D tDiffuse;uniform float uT;uniform float uV;varying vec2 vUv;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}void main(){vec4 c=texture2D(tDiffuse,vUv);vec3 col=c.rgb;float l=dot(col,vec3(.2126,.7152,.0722));col=mix(vec3(l),col,1.08);col*=vec3(1.03,1.0,.95);col=mix(col,col*col*(3.-2.*col),.18);vec2 d=vUv-.5;float v=1.-dot(d,d)*uV;col*=v;col+=(h(vUv*vec2(1920.,1080.)+uT)-.5)*.018;gl_FragColor=vec4(col,c.a);}"}),qi.addPass(Tl),ip(),addEventListener("resize",ip);{let h=te?Math.round(te.age_hours/24):0,u=te&&te.freshness||{},d=Be(".pl-state");Be("#pl-state").textContent=te?innerWidth<700&&u.short||u.label||(te.stale?`DATA ${h} ${h===1?"DAY":"DAYS"} OLD`:"LIVE SNAPSHOT"):"NO DATA",d&&(d.classList.toggle("stale",!te||!!te.stale||!!te.source_error),d.classList.toggle("old",!te||u.level==="error"||u.level==="late"||te.stale&&h>=7),te&&(d.title=u.detail||"Project map snapshot "+js(te.snapshot)))}let l=new URL(location.href).searchParams.get("at");if(Vt.position.set(0,3.2,150),vu(Vt.position,new D(0,9,15)),l&&mn[l])Vt.position.set(...mn[l].pos),vu(Vt.position,new D(...mn[l].look)),Ct.here=l,Fu(l);else{Vt.position.set(-40,320,300);let h=new D(0,4,0),u=new Ei([Vt.position.clone(),new D(140,170,190),new D(110,60,120),new D(36,16,84),new D(0,4.5,58),new D(0,2.2,30),new D(0,tn,17),new D(0,tn,11)],!1,"centripetal");Ct.fly={curve:u,t:0,dur:Ws?.01:15,look:new D(0,6,-14),aim:h,yaw0:Ct.yaw,pitch0:Ct.pitch,k:"hall"}}let c=null;try{c=sessionStorage.getItem("pl_via"),sessionStorage.removeItem("pl_via")}catch{}if(c==="map"&&!l&&!Ws){Ue.classList.add("via-map");let h=Ap("gold",90);setTimeout(()=>h.off(1600),1400),Ct.fly&&(Ct.fly.dur=12)}Ue.classList.add("ready"),setTimeout(()=>Ue.classList.add("in"),60),window.__palace={people:()=>He,seatPose:wu,go:Ci,tryMove:zu,floorAt:Ou,regionAt:jn,setView:Ll,act:h=>Kr[h]&&Kr[h](),R:ee,LOC:mn,cam:Ct,camera:Vt,PROJ:Sl,open:Il,sit:ku,stand:ti,SEATS:Bu,skip:()=>{Ct.fly&&(Ct.fly.t=.999)}},requestAnimationFrame(wp)}var Ri=!1,ui=null,sp="",Xi=0;try{Ri=localStorage.getItem("pl_view")==="3"}catch{}function Ll(n,t){Ri=!!n;try{localStorage.setItem("pl_view",Ri?"3":"1")}catch{}document.querySelectorAll("[data-pl=view]").forEach(e=>{e.textContent=Ri?"\u25C9 First person":"\u25CE Third person",e.setAttribute("aria-pressed",String(Ri))}),t||Xo(Ri?"Third person: that is you. Press V or the button to switch back.":"First person view.")}function Qy(){return He&&He.look||{char:"chairman",colour:"#c9a25a"}}var rp=new D,Ho=new D;function t_(n,t,e){for(let i of Cl){if(n<i.x0||n>i.x1||e<i.z0||e>i.z1||i.not&&i.not(n,e))continue;let s=i.y(n,e);if(s<=t-.3&&s>t-7)return!0}return!1}function e_(n,t){let e=Ct.foot??Pl(Vt.position);if(!(Ri&&!gn&&!Ru&&e!=null&&Vt.position.y-e<2.8&&!Ue.classList.contains("picking")))return ui&&(ui.visible=!1),Xi=0,!1;let s=Qy(),r=JSON.stringify(s);if(r!==sp){ui&&mt.remove(ui);try{ui=Xr(s)}catch{ui=Xr({char:"chairman"})}mt.add(ui),sp=r}ui.visible=!0,ui.position.set(Vt.position.x,Vt.position.y-tn,Vt.position.z),ui.rotation.y=Ct.yaw+Math.PI,zo(ui,Ct.moving?"walk":"stand",t);let o=Wo(),a=new D(-o.x,0,-o.z).normalize(),l=jn(Vt.position),c=ee[l],h=c?(c.y||0)+c.h-.35:1e9,u=0;for(let f=.25;f<=3.6;f+=.25){let m=Vt.position.x+a.x*f,v=Vt.position.z+a.z*f,g=Vt.position.y+.45+f*.2;if(g>h||!t_(m,g,v))break;u=f}let d=Math.max(.7,u-.35);return Xi=Xi<=0?d:Xi+(d-Xi)*Math.min(1,n*(d<Xi?14:3)),Ho.copy(Vt.position),rp.set(Vt.position.x+a.x*Xi,Vt.position.y+.45+Xi*.2,Vt.position.z+a.z*Xi),Vt.position.copy(rp),Vt.lookAt(Ho.x+o.x*3,Ho.y-.3+o.y*3,Ho.z+o.z*3),!0}var op=new ps,_l=!1,ap=0;function wp(){if(requestAnimationFrame(wp),document.hidden)return;let n=Math.min(.05,op.getDelta()),t=op.elapsedTime,e=Vt.position.clone();Ct.fly&&By(n),qy(n),$y(),Ct.moving=e.distanceToSquared(Vt.position)>1e-6,He&&He.tick(n,t),Vt.lookAt(Vt.position.clone().add(Wo())),_l||Dn.forEach(r=>r(t)),Tl&&(Tl.uniforms.uT.value=t*60%1e3);let i=jn(Vt.position);gp.forEach(r=>{let o=r.userData.room;r.visible=i===(o===ee.hall?"hall":"trade")||i==="pass"&&Math.abs(Vt.position.x-o.x)<o.w/2+6||i==="grounds"&&o===ee.hall&&Vt.position.z<30}),Au&&(Au.enabled=!!i&&i!=="grounds"&&!i.startsWith("v_"));let s=e_(n,t);if(qi.render(),s&&Vt.position.copy(Ho),t-ap>.1){Gy(),ap=t;let r=Be("#pl-clk");r&&(r.textContent=new Date().toLocaleTimeString("en-GB"))}}var Ap=function(){function n(t,e){var i=document.createElement("div");i.className="warp "+(t||"");for(var s=0;s<(e||90);s++){var r=document.createElement("i");r.style.setProperty("--a",(Math.random()*360).toFixed(1)+"deg"),r.style.setProperty("--d",(Math.random()*1.2).toFixed(2)+"s"),r.style.setProperty("--t",(.55+Math.random()*.6).toFixed(2)+"s"),r.style.setProperty("--w",(8+Math.random()*22).toFixed(1)+"vmax"),i.appendChild(r)}return document.body.appendChild(i),requestAnimationFrame(function(){i.classList.add("on")}),{el:i,off:function(o){i.classList.remove("on"),i.classList.add("out"),setTimeout(function(){i.remove()},o||1200)}}}return n}(),Ru=!1;function Rp(n){if(Ru)return;Ru=!0,ti&&gn&&ti(),Qr(),Ue.classList.add("leaving");let t=Vt.position.clone(),e=Math.max(t.y+18,30),i=new Ei([t,new D(t.x,e,t.z+4),new D(t.x*.5+20,70,t.z*.5+70),new D(110,170,190),new D(-40,330,320),new D(-160,760,720)],!1,"centripetal");Ct.fly={curve:i,t:0,dur:Ws?.01:4.2,look:new D(0,0,0),aim:new D(0,0,0),yaw0:Ct.yaw,pitch0:Ct.pitch,k:Ct.here||"hall"},setTimeout(()=>{Ws||Ap("",100)},700);let s=document.createElement("div");s.className="to-space",s.innerHTML="<div><b>PARAGI</b><small>BACK TO SPACE</small></div>",document.body.append(s),setTimeout(()=>s.classList.add("on"),Ws?0:2600);let r=new URL(n,location.href);r.searchParams.set("from","palace"),setTimeout(()=>{location.href=r.href},Ws?300:4300)}document.querySelectorAll("a[data-leave]").forEach(n=>n.addEventListener("click",t=>{t.metaKey||t.ctrlKey||t.shiftKey||(t.preventDefault(),Rp(n.href))}));Be("#pl-skip")&&Be("#pl-skip").addEventListener("click",()=>{Ct.fly&&(Ct.fly.t=.999)});document.querySelectorAll("[data-pl=fs]").forEach(n=>n.addEventListener("click",()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{})}));document.querySelectorAll("[data-pl=pause]").forEach(n=>n.addEventListener("click",()=>{_l=!_l,n.textContent=_l?"\u25B6 Play":"\u275A\u275A Pause"}));document.querySelectorAll("[data-pl=char]").forEach(n=>n.addEventListener("click",()=>{He&&He.ready?He.openPicker():Xo("Characters need the live server.")}));document.querySelectorAll("[data-pl=view]").forEach(n=>n.addEventListener("click",()=>Ll(!Ri)));Ll(Ri,!0);document.querySelectorAll("[data-pl=who]").forEach(n=>n.addEventListener("click",()=>He&&He.toggleWho()));document.querySelectorAll("[data-pl=rooms]").forEach(n=>n.addEventListener("click",()=>Ue.classList.toggle("menu-open")));function Hu(n){let t=Be("#pl-menu"),e=Be("[data-pl=menu]");t&&(n=n??t.hidden,t.hidden=!n,e&&e.setAttribute("aria-expanded",String(n)))}document.querySelectorAll("[data-pl=menu]").forEach(n=>n.addEventListener("click",()=>Hu()));Be("#pl-menu")&&Be("#pl-menu").addEventListener("click",n=>{n.target.closest("button[data-pl], a")&&Hu(!1)});addEventListener("keydown",n=>{n.key==="Escape"&&Hu(!1)});jy();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
