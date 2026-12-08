var Dd="170";var xg=0,jf=1,yg=2;var d0=1,Ud=2,Hs=3,lr=0,Bn=1,Mn=2,Hn=0,No=1,Kn=2,Qf=3,tp=4,Nd=5,Yi=100,vg=101,_g=102,Mg=103,bg=104,Ko=200,Eg=201,Sg=202,Tg=203,hu=204,uu=205,Oc=206,wg=207,kc=208,Ag=209,Rg=210,Cg=211,Pg=212,Ig=213,Lg=214,du=0,fu=1,pu=2,Fo=3,mu=4,gu=5,xu=6,yu=7,f0=0,Dg=1,Ug=2,or=0,Od=1,kd=2,zd=3,$r=4,Ng=5,Fd=6,Bd=7;var p0=300,Bo=301,Ho=302,vu=303,_u=304,zc=306,ii=1e3,kr=1001,Mu=1002,ni=1003,Og=1004;var Cl=1005;var Es=1006,Rh=1007;var zr=1008;var ds=1009,m0=1010,g0=1011,Oa=1012,Hd=1013,Fr=1014,Ss=1015,Zn=1016,Gd=1017,Vd=1018,cr=1020,x0=35902,y0=1021,v0=1022,Li=1023,_0=1024,M0=1025,Oo=1026,hr=1027,Wd=1028,Xd=1029,b0=1030,qd=1031;var Yd=1033,oc=33776,ac=33777,lc=33778,cc=33779,bu=35840,Eu=35841,Su=35842,Tu=35843,wu=36196,Au=37492,Ru=37496,Cu=37808,Pu=37809,Iu=37810,Lu=37811,Du=37812,Uu=37813,Nu=37814,Ou=37815,ku=37816,zu=37817,Fu=37818,Bu=37819,Hu=37820,Gu=37821,hc=36492,Vu=36494,Wu=36495,E0=36283,Xu=36284,qu=36285,Yu=36286;var uc=2300,$u=2301,Ch=2302,ep=2400,np=2401,ip=2402;var kg=3200,zg=3201;var $d=0,Fg=1,sr="",Fn="srgb",jo="srgb-linear",Fc="linear",Qe="srgb";var po=7680;var sp=519,Bg=512,Hg=513,Gg=514,S0=515,Vg=516,Wg=517,Xg=518,qg=519,Zu=35044;var rp="300 es",Gs=2e3,dc=2001,ur=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ti=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ph=Math.PI/180,fc=180/Math.PI;function Vs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ti[n&255]+ti[n>>8&255]+ti[n>>16&255]+ti[n>>24&255]+"-"+ti[t&255]+ti[t>>8&255]+"-"+ti[t>>16&15|64]+ti[t>>24&255]+"-"+ti[e&63|128]+ti[e>>8&255]+"-"+ti[e>>16&255]+ti[e>>24&255]+ti[i&255]+ti[i>>8&255]+ti[i>>16&255]+ti[i>>24&255]).toLowerCase()}function Yn(n,t,e){return Math.max(t,Math.min(e,n))}function Yg(n,t){return(n%t+t)%t}function Ih(n,t,e){return(1-e)*n+e*t}function bs(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function rn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Et=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Yn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Le=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],x=s[0],m=s[3],p=s[6],M=s[1],v=s[4],y=s[7],O=s[2],S=s[5],N=s[8];return r[0]=o*x+a*M+l*O,r[3]=o*m+a*v+l*S,r[6]=o*p+a*y+l*N,r[1]=c*x+h*M+u*O,r[4]=c*m+h*v+u*S,r[7]=c*p+h*y+u*N,r[2]=d*x+f*M+g*O,r[5]=d*m+f*v+g*S,r[8]=d*p+f*y+g*N,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Lh.makeScale(t,e)),this}rotate(t){return this.premultiply(Lh.makeRotation(-t)),this}translate(t,e){return this.premultiply(Lh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Lh=new Le;function T0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function pc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function $g(){let n=pc("canvas");return n.style.display="block",n}var op={};function Ia(n){n in op||(op[n]=!0,console.warn(n))}function Zg(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Jg(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Kg(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Ve={enabled:!0,workingColorSpace:jo,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Qe&&(n.r=Ws(n.r),n.g=Ws(n.g),n.b=Ws(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Qe&&(n.r=ko(n.r),n.g=ko(n.g),n.b=ko(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===sr?Fc:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Ws(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ko(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ap=[.64,.33,.3,.6,.15,.06],lp=[.2126,.7152,.0722],cp=[.3127,.329],hp=new Le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),up=new Le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ve.define({[jo]:{primaries:ap,whitePoint:cp,transfer:Fc,toXYZ:hp,fromXYZ:up,luminanceCoefficients:lp,workingColorSpaceConfig:{unpackColorSpace:Fn},outputColorSpaceConfig:{drawingBufferColorSpace:Fn}},[Fn]:{primaries:ap,whitePoint:cp,transfer:Qe,toXYZ:hp,fromXYZ:up,luminanceCoefficients:lp,outputColorSpaceConfig:{drawingBufferColorSpace:Fn}}});var mo,Ju=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{mo===void 0&&(mo=pc("canvas")),mo.width=t.width,mo.height=t.height;let i=mo.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=mo}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=pc("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ws(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ws(e[i]/255)*255):e[i]=Ws(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},jg=0,mc=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jg++}),this.uuid=Vs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Dh(s[o].image)):r.push(Dh(s[o]))}else r=Dh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Dh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ju.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Qg=0,_i=class n extends ur{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=kr,s=kr,r=Es,o=zr,a=Li,l=ds,c=n.DEFAULT_ANISOTROPY,h=sr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qg++}),this.uuid=Vs(),this.name="",this.source=new mc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==p0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ii:t.x=t.x-Math.floor(t.x);break;case kr:t.x=t.x<0?0:1;break;case Mu:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ii:t.y=t.y-Math.floor(t.y);break;case kr:t.y=t.y<0?0:1;break;case Mu:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};_i.DEFAULT_IMAGE=null;_i.DEFAULT_MAPPING=p0;_i.DEFAULT_ANISOTROPY=1;var Je=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,y=(f+1)/2,O=(p+1)/2,S=(h+d)/4,N=(u+x)/4,z=(g+m)/4;return v>y&&v>O?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=S/i,r=N/i):y>O?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=S/s,r=z/s):O<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(O),i=N/r,s=z/r),this.set(i,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-x)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ku=class extends ur{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Je(0,0,t,e),this.scissorTest=!1,this.viewport=new Je(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Es,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new _i(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new mc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends Ku{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},gc=class extends _i{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ni,this.minFilter=ni,this.wrapR=kr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ju=class extends _i{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ni,this.minFilter=ni,this.wrapR=kr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let m=1-a,p=l*d+c*f+h*g+u*x,M=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let O=Math.sqrt(v),S=Math.atan2(O,p*M);m=Math.sin(m*S)/O,a=Math.sin(a*S)/O}let y=a*M;if(l=l*m+d*y,c=c*m+f*y,h=h*m+g*y,u=u*m+x*y,m===1-a){let O=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=O,c*=O,h*=O,u*=O}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(dp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(dp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Uh.copy(this).projectOnVector(t),this.sub(Uh)}reflect(t){return this.sub(Uh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Yn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Uh=new U,dp=new Mi,Xs=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ls.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ls.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ls.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ls):ls.fromBufferAttribute(r,o),ls.applyMatrix4(t.matrixWorld),this.expandByPoint(ls);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Pl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Pl.copy(i.boundingBox)),Pl.applyMatrix4(t.matrixWorld),this.union(Pl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ls),ls.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ma),Il.subVectors(this.max,Ma),go.subVectors(t.a,Ma),xo.subVectors(t.b,Ma),yo.subVectors(t.c,Ma),js.subVectors(xo,go),Qs.subVectors(yo,xo),Cr.subVectors(go,yo);let e=[0,-js.z,js.y,0,-Qs.z,Qs.y,0,-Cr.z,Cr.y,js.z,0,-js.x,Qs.z,0,-Qs.x,Cr.z,0,-Cr.x,-js.y,js.x,0,-Qs.y,Qs.x,0,-Cr.y,Cr.x,0];return!Nh(e,go,xo,yo,Il)||(e=[1,0,0,0,1,0,0,0,1],!Nh(e,go,xo,yo,Il))?!1:(Ll.crossVectors(js,Qs),e=[Ll.x,Ll.y,Ll.z],Nh(e,go,xo,yo,Il))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ls).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ls).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Os[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Os[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Os[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Os[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Os[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Os[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Os[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Os[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Os),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Os=[new U,new U,new U,new U,new U,new U,new U,new U],ls=new U,Pl=new Xs,go=new U,xo=new U,yo=new U,js=new U,Qs=new U,Cr=new U,Ma=new U,Il=new U,Ll=new U,Pr=new U;function Nh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Pr.fromArray(n,r);let a=s.x*Math.abs(Pr.x)+s.y*Math.abs(Pr.y)+s.z*Math.abs(Pr.z),l=t.dot(Pr),c=e.dot(Pr),h=i.dot(Pr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var t1=new Xs,ba=new U,Oh=new U,dr=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):t1.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ba.subVectors(t,this.center);let e=ba.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ba,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Oh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ba.copy(t.center).add(Oh)),this.expandByPoint(ba.copy(t.center).sub(Oh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ks=new U,kh=new U,Dl=new U,tr=new U,zh=new U,Ul=new U,Fh=new U,ka=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ks)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ks.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ks.copy(this.origin).addScaledVector(this.direction,e),ks.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){kh.copy(t).add(e).multiplyScalar(.5),Dl.copy(e).sub(t).normalize(),tr.copy(this.origin).sub(kh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Dl),a=tr.dot(this.direction),l=-tr.dot(Dl),c=tr.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(kh).addScaledVector(Dl,d),f}intersectSphere(t,e){ks.subVectors(t.center,this.origin);let i=ks.dot(this.direction),s=ks.dot(ks)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ks)!==null}intersectTriangle(t,e,i,s,r){zh.subVectors(e,t),Ul.subVectors(i,t),Fh.crossVectors(zh,Ul);let o=this.direction.dot(Fh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;tr.subVectors(this.origin,t);let l=a*this.direction.dot(Ul.crossVectors(tr,Ul));if(l<0)return null;let c=a*this.direction.dot(zh.cross(tr));if(c<0||l+c>o)return null;let h=-a*tr.dot(Fh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ne=class n{constructor(t,e,i,s,r,o,a,l,c,h,u,d,f,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,d,f,g,x,m)}set(t,e,i,s,r,o,a,l,c,h,u,d,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/vo.setFromMatrixColumn(t,0).length(),r=1/vo.setFromMatrixColumn(t,1).length(),o=1/vo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d+x*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(e1,t,n1)}lookAt(t,e,i){let s=this.elements;return Pi.subVectors(t,e),Pi.lengthSq()===0&&(Pi.z=1),Pi.normalize(),er.crossVectors(i,Pi),er.lengthSq()===0&&(Math.abs(i.z)===1?Pi.x+=1e-4:Pi.z+=1e-4,Pi.normalize(),er.crossVectors(i,Pi)),er.normalize(),Nl.crossVectors(Pi,er),s[0]=er.x,s[4]=Nl.x,s[8]=Pi.x,s[1]=er.y,s[5]=Nl.y,s[9]=Pi.y,s[2]=er.z,s[6]=Nl.z,s[10]=Pi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],x=i[6],m=i[10],p=i[14],M=i[3],v=i[7],y=i[11],O=i[15],S=s[0],N=s[4],z=s[8],T=s[12],E=s[1],H=s[5],B=s[9],w=s[13],k=s[2],V=s[6],G=s[10],X=s[14],I=s[3],Z=s[7],xt=s[11],at=s[15];return r[0]=o*S+a*E+l*k+c*I,r[4]=o*N+a*H+l*V+c*Z,r[8]=o*z+a*B+l*G+c*xt,r[12]=o*T+a*w+l*X+c*at,r[1]=h*S+u*E+d*k+f*I,r[5]=h*N+u*H+d*V+f*Z,r[9]=h*z+u*B+d*G+f*xt,r[13]=h*T+u*w+d*X+f*at,r[2]=g*S+x*E+m*k+p*I,r[6]=g*N+x*H+m*V+p*Z,r[10]=g*z+x*B+m*G+p*xt,r[14]=g*T+x*w+m*X+p*at,r[3]=M*S+v*E+y*k+O*I,r[7]=M*N+v*H+y*V+O*Z,r[11]=M*z+v*B+y*G+O*xt,r[15]=M*T+v*w+y*X+O*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*f-i*l*f)+x*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+m*(+e*c*u-e*a*f-r*o*u+i*o*f+r*a*h-i*c*h)+p*(-s*a*h-e*l*u+e*a*d+s*o*u-i*o*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],M=u*m*c-x*d*c+x*l*f-a*m*f-u*l*p+a*d*p,v=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,y=h*x*c-g*u*c+g*a*f-o*x*f-h*a*p+o*u*p,O=g*u*l-h*x*l-g*a*d+o*x*d+h*a*m-o*u*m,S=e*M+i*v+s*y+r*O;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/S;return t[0]=M*N,t[1]=(x*d*r-u*m*r-x*s*f+i*m*f+u*s*p-i*d*p)*N,t[2]=(a*m*r-x*l*r+x*s*c-i*m*c-a*s*p+i*l*p)*N,t[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*f-i*l*f)*N,t[4]=v*N,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*N,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*N,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*N,t[8]=y*N,t[9]=(g*u*r-h*x*r-g*i*f+e*x*f+h*i*p-e*u*p)*N,t[10]=(o*x*r-g*a*r+g*i*c-e*x*c-o*i*p+e*a*p)*N,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*f-e*a*f)*N,t[12]=O*N,t[13]=(h*x*s-g*u*s+g*i*d-e*x*d-h*i*m+e*u*m)*N,t[14]=(g*a*s-o*x*s-g*i*l+e*x*l+o*i*m-e*a*m)*N,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*d+e*a*d)*N,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,x=o*h,m=o*u,p=a*u,M=l*c,v=l*h,y=l*u,O=i.x,S=i.y,N=i.z;return s[0]=(1-(x+p))*O,s[1]=(f+y)*O,s[2]=(g-v)*O,s[3]=0,s[4]=(f-y)*S,s[5]=(1-(d+p))*S,s[6]=(m+M)*S,s[7]=0,s[8]=(g+v)*N,s[9]=(m-M)*N,s[10]=(1-(d+x))*N,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=vo.set(s[0],s[1],s[2]).length(),o=vo.set(s[4],s[5],s[6]).length(),a=vo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],cs.copy(this);let c=1/r,h=1/o,u=1/a;return cs.elements[0]*=c,cs.elements[1]*=c,cs.elements[2]*=c,cs.elements[4]*=h,cs.elements[5]*=h,cs.elements[6]*=h,cs.elements[8]*=u,cs.elements[9]*=u,cs.elements[10]*=u,e.setFromRotationMatrix(cs),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Gs){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),f,g;if(a===Gs)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===dc)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Gs){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(o-r),d=(e+t)*c,f=(i+s)*h,g,x;if(a===Gs)g=(o+r)*u,x=-2*u;else if(a===dc)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},vo=new U,cs=new Ne,e1=new U(0,0,0),n1=new U(1,1,1),er=new U,Nl=new U,Pi=new U,fp=new Ne,pp=new Mi,Nn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Yn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Yn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Yn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Yn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Yn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return fp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(fp,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pp.setFromEuler(this),this.setFromQuaternion(pp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Nn.DEFAULT_ORDER="XYZ";var za=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},i1=0,mp=new U,_o=new Mi,zs=new Ne,Ol=new U,Ea=new U,s1=new U,r1=new Mi,gp=new U(1,0,0),xp=new U(0,1,0),yp=new U(0,0,1),vp={type:"added"},o1={type:"removed"},Mo={type:"childadded",child:null},Bh={type:"childremoved",child:null},Pn=class n extends ur{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:i1++}),this.uuid=Vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new U,e=new Nn,i=new Mi,s=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ne},normalMatrix:{value:new Le}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new za,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _o.setFromAxisAngle(t,e),this.quaternion.multiply(_o),this}rotateOnWorldAxis(t,e){return _o.setFromAxisAngle(t,e),this.quaternion.premultiply(_o),this}rotateX(t){return this.rotateOnAxis(gp,t)}rotateY(t){return this.rotateOnAxis(xp,t)}rotateZ(t){return this.rotateOnAxis(yp,t)}translateOnAxis(t,e){return mp.copy(t).applyQuaternion(this.quaternion),this.position.add(mp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gp,t)}translateY(t){return this.translateOnAxis(xp,t)}translateZ(t){return this.translateOnAxis(yp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ol.copy(t):Ol.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zs.lookAt(Ea,Ol,this.up):zs.lookAt(Ol,Ea,this.up),this.quaternion.setFromRotationMatrix(zs),s&&(zs.extractRotation(s.matrixWorld),_o.setFromRotationMatrix(zs),this.quaternion.premultiply(_o.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vp),Mo.child=t,this.dispatchEvent(Mo),Mo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(o1),Bh.child=t,this.dispatchEvent(Bh),Bh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zs.multiply(t.parent.matrixWorld)),t.applyMatrix4(zs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vp),Mo.child=t,this.dispatchEvent(Mo),Mo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,t,s1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,r1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Pn.DEFAULT_UP=new U(0,1,0);Pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var hs=new U,Fs=new U,Hh=new U,Bs=new U,bo=new U,Eo=new U,_p=new U,Gh=new U,Vh=new U,Wh=new U,Xh=new Je,qh=new Je,Yh=new Je,rr=class n{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),hs.subVectors(t,e),s.cross(hs);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){hs.subVectors(s,e),Fs.subVectors(i,e),Hh.subVectors(t,e);let o=hs.dot(hs),a=hs.dot(Fs),l=hs.dot(Hh),c=Fs.dot(Fs),h=Fs.dot(Hh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Bs)===null?!1:Bs.x>=0&&Bs.y>=0&&Bs.x+Bs.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Bs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bs.x),l.addScaledVector(o,Bs.y),l.addScaledVector(a,Bs.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Xh.setScalar(0),qh.setScalar(0),Yh.setScalar(0),Xh.fromBufferAttribute(t,e),qh.fromBufferAttribute(t,i),Yh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Xh,r.x),o.addScaledVector(qh,r.y),o.addScaledVector(Yh,r.z),o}static isFrontFacing(t,e,i,s){return hs.subVectors(i,e),Fs.subVectors(t,e),hs.cross(Fs).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hs.subVectors(this.c,this.b),Fs.subVectors(this.a,this.b),hs.cross(Fs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;bo.subVectors(s,i),Eo.subVectors(r,i),Gh.subVectors(t,i);let l=bo.dot(Gh),c=Eo.dot(Gh);if(l<=0&&c<=0)return e.copy(i);Vh.subVectors(t,s);let h=bo.dot(Vh),u=Eo.dot(Vh);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(bo,o);Wh.subVectors(t,r);let f=bo.dot(Wh),g=Eo.dot(Wh);if(g>=0&&f<=g)return e.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Eo,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return _p.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(_p,a);let p=1/(m+x+d);return o=x*p,a=d*p,e.copy(i).addScaledVector(bo,o).addScaledVector(Eo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},w0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},nr={h:0,s:0,l:0},kl={h:0,s:0,l:0};function $h(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Zt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ve.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Ve.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ve.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Ve.workingColorSpace){if(t=Yg(t,1),e=Yn(e,0,1),i=Yn(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=$h(o,r,t+1/3),this.g=$h(o,r,t),this.b=$h(o,r,t-1/3)}return Ve.toWorkingColorSpace(this,s),this}setStyle(t,e=Fn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fn){let i=w0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ws(t.r),this.g=Ws(t.g),this.b=Ws(t.b),this}copyLinearToSRGB(t){return this.r=ko(t.r),this.g=ko(t.g),this.b=ko(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fn){return Ve.fromWorkingColorSpace(ei.copy(this),t),Math.round(Yn(ei.r*255,0,255))*65536+Math.round(Yn(ei.g*255,0,255))*256+Math.round(Yn(ei.b*255,0,255))}getHexString(t=Fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ve.workingColorSpace){Ve.fromWorkingColorSpace(ei.copy(this),e);let i=ei.r,s=ei.g,r=ei.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ve.workingColorSpace){return Ve.fromWorkingColorSpace(ei.copy(this),e),t.r=ei.r,t.g=ei.g,t.b=ei.b,t}getStyle(t=Fn){Ve.fromWorkingColorSpace(ei.copy(this),t);let e=ei.r,i=ei.g,s=ei.b;return t!==Fn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(nr),this.setHSL(nr.h+t,nr.s+e,nr.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(nr),t.getHSL(kl);let i=Ih(nr.h,kl.h,e),s=Ih(nr.s,kl.s,e),r=Ih(nr.l,kl.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ei=new Zt;Zt.NAMES=w0;var a1=0,Ts=class extends ur{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:a1++}),this.uuid=Vs(),this.name="",this.blending=No,this.side=lr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hu,this.blendDst=uu,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=Fo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=po,this.stencilZFail=po,this.stencilZPass=po,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==No&&(i.blending=this.blending),this.side!==lr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==hu&&(i.blendSrc=this.blendSrc),this.blendDst!==uu&&(i.blendDst=this.blendDst),this.blendEquation!==Yi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Fo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sp&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==po&&(i.stencilFail=this.stencilFail),this.stencilZFail!==po&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==po&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},xe=class extends Ts{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=f0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Un=new U,zl=new Et,$n=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Zu,this.updateRanges=[],this.gpuType=Ss,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)zl.fromBufferAttribute(this,e),zl.applyMatrix3(t),this.setXY(e,zl.x,zl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Un.fromBufferAttribute(this,e),Un.applyMatrix3(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Un.fromBufferAttribute(this,e),Un.applyMatrix4(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Un.fromBufferAttribute(this,e),Un.applyNormalMatrix(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Un.fromBufferAttribute(this,e),Un.transformDirection(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=bs(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=rn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=bs(e,this.array)),e}setX(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=bs(e,this.array)),e}setY(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=bs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=bs(e,this.array)),e}setW(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=rn(e,this.array),i=rn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=rn(e,this.array),i=rn(i,this.array),s=rn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=rn(e,this.array),i=rn(i,this.array),s=rn(s,this.array),r=rn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Zu&&(t.usage=this.usage),t}};var xc=class extends $n{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var yc=class extends $n{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Pe=class extends $n{constructor(t,e,i){super(new Float32Array(t),e,i)}},l1=0,qi=new Ne,Zh=new Pn,So=new U,Ii=new Xs,Sa=new Xs,qn=new U,pn=class n extends ur{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:l1++}),this.uuid=Vs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(T0(t)?yc:xc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Le().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return qi.makeRotationFromQuaternion(t),this.applyMatrix4(qi),this}rotateX(t){return qi.makeRotationX(t),this.applyMatrix4(qi),this}rotateY(t){return qi.makeRotationY(t),this.applyMatrix4(qi),this}rotateZ(t){return qi.makeRotationZ(t),this.applyMatrix4(qi),this}translate(t,e,i){return qi.makeTranslation(t,e,i),this.applyMatrix4(qi),this}scale(t,e,i){return qi.makeScale(t,e,i),this.applyMatrix4(qi),this}lookAt(t){return Zh.lookAt(t),Zh.updateMatrix(),this.applyMatrix4(Zh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(So).negate(),this.translate(So.x,So.y,So.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Pe(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Ii.setFromBufferAttribute(r),this.morphTargetsRelative?(qn.addVectors(this.boundingBox.min,Ii.min),this.boundingBox.expandByPoint(qn),qn.addVectors(this.boundingBox.max,Ii.max),this.boundingBox.expandByPoint(qn)):(this.boundingBox.expandByPoint(Ii.min),this.boundingBox.expandByPoint(Ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(Ii.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Sa.setFromBufferAttribute(a),this.morphTargetsRelative?(qn.addVectors(Ii.min,Sa.min),Ii.expandByPoint(qn),qn.addVectors(Ii.max,Sa.max),Ii.expandByPoint(qn)):(Ii.expandByPoint(Sa.min),Ii.expandByPoint(Sa.max))}Ii.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)qn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(qn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)qn.fromBufferAttribute(a,c),l&&(So.fromBufferAttribute(t,c),qn.add(So)),s=Math.max(s,i.distanceToSquared(qn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $n(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let z=0;z<i.count;z++)a[z]=new U,l[z]=new U;let c=new U,h=new U,u=new U,d=new Et,f=new Et,g=new Et,x=new U,m=new U;function p(z,T,E){c.fromBufferAttribute(i,z),h.fromBufferAttribute(i,T),u.fromBufferAttribute(i,E),d.fromBufferAttribute(r,z),f.fromBufferAttribute(r,T),g.fromBufferAttribute(r,E),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let H=1/(f.x*g.y-g.x*f.y);isFinite(H)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(H),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(H),a[z].add(x),a[T].add(x),a[E].add(x),l[z].add(m),l[T].add(m),l[E].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let z=0,T=M.length;z<T;++z){let E=M[z],H=E.start,B=E.count;for(let w=H,k=H+B;w<k;w+=3)p(t.getX(w+0),t.getX(w+1),t.getX(w+2))}let v=new U,y=new U,O=new U,S=new U;function N(z){O.fromBufferAttribute(s,z),S.copy(O);let T=a[z];v.copy(T),v.sub(O.multiplyScalar(O.dot(T))).normalize(),y.crossVectors(S,T);let H=y.dot(l[z])<0?-1:1;o.setXYZW(z,v.x,v.y,v.z,H)}for(let z=0,T=M.length;z<T;++z){let E=M[z],H=E.start,B=E.count;for(let w=H,k=H+B;w<k;w+=3)N(t.getX(w+0)),N(t.getX(w+1)),N(t.getX(w+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new $n(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)qn.fromBufferAttribute(t,e),qn.normalize(),t.setXYZ(e,qn.x,qn.y,qn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new $n(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mp=new Ne,Ir=new ka,Fl=new dr,bp=new U,Bl=new U,Hl=new U,Gl=new U,Jh=new U,Vl=new U,Ep=new U,Wl=new U,rt=class extends Pn{constructor(t=new pn,e=new xe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Vl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Jh.fromBufferAttribute(u,t),o?Vl.addScaledVector(Jh,h):Vl.addScaledVector(Jh.sub(e),h))}e.add(Vl)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Fl.copy(i.boundingSphere),Fl.applyMatrix4(r),Ir.copy(t.ray).recast(t.near),!(Fl.containsPoint(Ir.origin)===!1&&(Ir.intersectSphere(Fl,bp)===null||Ir.origin.distanceToSquared(bp)>(t.far-t.near)**2))&&(Mp.copy(r).invert(),Ir.copy(t.ray).applyMatrix4(Mp),!(i.boundingBox!==null&&Ir.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ir)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=M,O=v;y<O;y+=3){let S=a.getX(y),N=a.getX(y+1),z=a.getX(y+2);s=Xl(this,p,t,i,c,h,u,S,N,z),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let M=a.getX(m),v=a.getX(m+1),y=a.getX(m+2);s=Xl(this,o,t,i,c,h,u,M,v,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=M,O=v;y<O;y+=3){let S=y,N=y+1,z=y+2;s=Xl(this,p,t,i,c,h,u,S,N,z),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let M=m,v=m+1,y=m+2;s=Xl(this,o,t,i,c,h,u,M,v,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function c1(n,t,e,i,s,r,o,a){let l;if(t.side===Bn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===lr,a),l===null)return null;Wl.copy(a),Wl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Wl);return c<e.near||c>e.far?null:{distance:c,point:Wl.clone(),object:n}}function Xl(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Bl),n.getVertexPosition(l,Hl),n.getVertexPosition(c,Gl);let h=c1(n,t,e,i,Bl,Hl,Gl,Ep);if(h){let u=new U;rr.getBarycoord(Ep,Bl,Hl,Gl,u),s&&(h.uv=rr.getInterpolatedAttribute(s,a,l,c,u,new Et)),r&&(h.uv1=rr.getInterpolatedAttribute(r,a,l,c,u,new Et)),o&&(h.normal=rr.getInterpolatedAttribute(o,a,l,c,u,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new U,materialIndex:0};rr.getNormal(Bl,Hl,Gl,d.normal),h.face=d,h.barycoord=u}return h}var Ye=class n extends pn{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(h,3)),this.setAttribute("uv",new Pe(u,2));function g(x,m,p,M,v,y,O,S,N,z,T){let E=y/N,H=O/z,B=y/2,w=O/2,k=S/2,V=N+1,G=z+1,X=0,I=0,Z=new U;for(let xt=0;xt<G;xt++){let at=xt*H-w;for(let wt=0;wt<V;wt++){let oe=wt*E-B;Z[x]=oe*M,Z[m]=at*v,Z[p]=k,c.push(Z.x,Z.y,Z.z),Z[x]=0,Z[m]=0,Z[p]=S>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(wt/N),u.push(1-xt/z),X+=1}}for(let xt=0;xt<z;xt++)for(let at=0;at<N;at++){let wt=d+at+V*xt,oe=d+at+V*(xt+1),et=d+(at+1)+V*(xt+1),_t=d+(at+1)+V*xt;l.push(wt,oe,_t),l.push(oe,et,_t),I+=6}a.addGroup(f,I,T),f+=I,d+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Go(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function ui(n){let t={};for(let e=0;e<n.length;e++){let i=Go(n[e]);for(let s in i)t[s]=i[s]}return t}function h1(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function A0(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ve.workingColorSpace}var ri={clone:Go,merge:ui},u1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,d1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hn=class extends Ts{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=u1,this.fragmentShader=d1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Go(t.uniforms),this.uniformsGroups=h1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},vc=class extends Pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=Gs}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ir=new U,Sp=new Et,Tp=new Et,Ln=class extends vc{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=fc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ph*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fc*2*Math.atan(Math.tan(Ph*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ir.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ir.x,ir.y).multiplyScalar(-t/ir.z),ir.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ir.x,ir.y).multiplyScalar(-t/ir.z)}getViewSize(t,e){return this.getViewBounds(t,Sp,Tp),e.subVectors(Tp,Sp)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ph*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},To=-90,wo=1,Qu=class extends Pn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ln(To,wo,t,e);s.layers=this.layers,this.add(s);let r=new Ln(To,wo,t,e);r.layers=this.layers,this.add(r);let o=new Ln(To,wo,t,e);o.layers=this.layers,this.add(o);let a=new Ln(To,wo,t,e);a.layers=this.layers,this.add(a);let l=new Ln(To,wo,t,e);l.layers=this.layers,this.add(l);let c=new Ln(To,wo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Gs)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===dc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},_c=class extends _i{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Bo,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},td=class extends Cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new _c(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Es}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ye(5,5,5),r=new hn({name:"CubemapFromEquirect",uniforms:Go(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Bn,blending:Hn});r.uniforms.tEquirect.value=e;let o=new rt(s,r),a=e.minFilter;return e.minFilter===zr&&(e.minFilter=Es),new Qu(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Kh=new U,f1=new U,p1=new Le,us=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Kh.subVectors(i,e).cross(f1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Kh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||p1.getNormalMatrix(t),s=this.coplanarPoint(Kh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Lr=new dr,ql=new U,Fa=class{constructor(t=new us,e=new us,i=new us,s=new us,r=new us,o=new us){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Gs){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],x=s[10],m=s[11],p=s[12],M=s[13],v=s[14],y=s[15];if(i[0].setComponents(l-r,d-c,m-f,y-p).normalize(),i[1].setComponents(l+r,d+c,m+f,y+p).normalize(),i[2].setComponents(l+o,d+h,m+g,y+M).normalize(),i[3].setComponents(l-o,d-h,m-g,y-M).normalize(),i[4].setComponents(l-a,d-u,m-x,y-v).normalize(),e===Gs)i[5].setComponents(l+a,d+u,m+x,y+v).normalize();else if(e===dc)i[5].setComponents(a,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Lr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Lr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Lr)}intersectsSprite(t){return Lr.center.set(0,0,0),Lr.radius=.7071067811865476,Lr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Lr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ql.x=s.normal.x>0?t.max.x:t.min.x,ql.y=s.normal.y>0?t.max.y:t.min.y,ql.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ql)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function R0(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function m1(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var si=class n extends pn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let M=p*d-o;for(let v=0;v<c;v++){let y=v*u-r;g.push(y,-M,0),x.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){let v=M+c*p,y=M+c*(p+1),O=M+1+c*(p+1),S=M+1+c*p;f.push(v,y,S),f.push(y,O,S)}this.setIndex(f),this.setAttribute("position",new Pe(g,3)),this.setAttribute("normal",new Pe(x,3)),this.setAttribute("uv",new Pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},g1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,x1=`#ifdef USE_ALPHAHASH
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
#endif`,y1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,v1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,M1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,b1=`#ifdef USE_AOMAP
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
#endif`,E1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,S1=`#ifdef USE_BATCHING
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
#endif`,T1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,w1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,A1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,R1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,C1=`#ifdef USE_IRIDESCENCE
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
#endif`,P1=`#ifdef USE_BUMPMAP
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
#endif`,I1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,L1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,D1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,U1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,N1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,O1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,k1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,z1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,F1=`#define PI 3.141592653589793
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
} // validated`,B1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,H1=`vec3 transformedNormal = objectNormal;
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
#endif`,G1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,V1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,W1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,X1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,q1="gl_FragColor = linearToOutputTexel( gl_FragColor );",Y1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$1=`#ifdef USE_ENVMAP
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
#endif`,Z1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,J1=`#ifdef USE_ENVMAP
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
#endif`,K1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,j1=`#ifdef USE_ENVMAP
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
#endif`,Q1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ex=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ix=`#ifdef USE_GRADIENTMAP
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
}`,sx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ox=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ax=`uniform bool receiveShadow;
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
#endif`,lx=`#ifdef USE_ENVMAP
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
#endif`,cx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ux=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fx=`PhysicalMaterial material;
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
#endif`,px=`struct PhysicalMaterial {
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
}`,mx=`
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
#endif`,gx=`#if defined( RE_IndirectDiffuse )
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
#endif`,xx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_x=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ex=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tx=`#if defined( USE_POINTS_UV )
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
#endif`,wx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ax=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Px=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ix=`#ifdef USE_MORPHTARGETS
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
#endif`,Lx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ux=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Nx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ox=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,zx=`#ifdef USE_NORMALMAP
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
#endif`,Fx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$x=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ty=`float getShadowMask() {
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
}`,ey=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ny=`#ifdef USE_SKINNING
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
#endif`,iy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sy=`#ifdef USE_SKINNING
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
#endif`,ry=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,oy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ay=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ly=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cy=`#ifdef USE_TRANSMISSION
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
#endif`,hy=`#ifdef USE_TRANSMISSION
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
#endif`,uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,py=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,my=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gy=`uniform sampler2D t2D;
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
}`,xy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,vy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_y=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,My=`#include <common>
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
}`,by=`#if DEPTH_PACKING == 3200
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
}`,Ey=`#define DISTANCE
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
}`,Sy=`#define DISTANCE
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
}`,Ty=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ay=`uniform float scale;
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
}`,Ry=`uniform vec3 diffuse;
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
}`,Cy=`#include <common>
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
}`,Py=`uniform vec3 diffuse;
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
}`,Iy=`#define LAMBERT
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
}`,Ly=`#define LAMBERT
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
}`,Dy=`#define MATCAP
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
}`,Uy=`#define MATCAP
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
}`,Ny=`#define NORMAL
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
}`,Oy=`#define NORMAL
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
}`,ky=`#define PHONG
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
}`,zy=`#define PHONG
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
}`,Fy=`#define STANDARD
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
}`,By=`#define STANDARD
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
}`,Hy=`#define TOON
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
}`,Gy=`#define TOON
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
}`,Vy=`uniform float size;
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
}`,Wy=`uniform vec3 diffuse;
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
}`,Xy=`#include <common>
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
}`,qy=`uniform vec3 color;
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
}`,Yy=`uniform float rotation;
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
}`,$y=`uniform vec3 diffuse;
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
}`,Ue={alphahash_fragment:g1,alphahash_pars_fragment:x1,alphamap_fragment:y1,alphamap_pars_fragment:v1,alphatest_fragment:_1,alphatest_pars_fragment:M1,aomap_fragment:b1,aomap_pars_fragment:E1,batching_pars_vertex:S1,batching_vertex:T1,begin_vertex:w1,beginnormal_vertex:A1,bsdfs:R1,iridescence_fragment:C1,bumpmap_pars_fragment:P1,clipping_planes_fragment:I1,clipping_planes_pars_fragment:L1,clipping_planes_pars_vertex:D1,clipping_planes_vertex:U1,color_fragment:N1,color_pars_fragment:O1,color_pars_vertex:k1,color_vertex:z1,common:F1,cube_uv_reflection_fragment:B1,defaultnormal_vertex:H1,displacementmap_pars_vertex:G1,displacementmap_vertex:V1,emissivemap_fragment:W1,emissivemap_pars_fragment:X1,colorspace_fragment:q1,colorspace_pars_fragment:Y1,envmap_fragment:$1,envmap_common_pars_fragment:Z1,envmap_pars_fragment:J1,envmap_pars_vertex:K1,envmap_physical_pars_fragment:lx,envmap_vertex:j1,fog_vertex:Q1,fog_pars_vertex:tx,fog_fragment:ex,fog_pars_fragment:nx,gradientmap_pars_fragment:ix,lightmap_pars_fragment:sx,lights_lambert_fragment:rx,lights_lambert_pars_fragment:ox,lights_pars_begin:ax,lights_toon_fragment:cx,lights_toon_pars_fragment:hx,lights_phong_fragment:ux,lights_phong_pars_fragment:dx,lights_physical_fragment:fx,lights_physical_pars_fragment:px,lights_fragment_begin:mx,lights_fragment_maps:gx,lights_fragment_end:xx,logdepthbuf_fragment:yx,logdepthbuf_pars_fragment:vx,logdepthbuf_pars_vertex:_x,logdepthbuf_vertex:Mx,map_fragment:bx,map_pars_fragment:Ex,map_particle_fragment:Sx,map_particle_pars_fragment:Tx,metalnessmap_fragment:wx,metalnessmap_pars_fragment:Ax,morphinstance_vertex:Rx,morphcolor_vertex:Cx,morphnormal_vertex:Px,morphtarget_pars_vertex:Ix,morphtarget_vertex:Lx,normal_fragment_begin:Dx,normal_fragment_maps:Ux,normal_pars_fragment:Nx,normal_pars_vertex:Ox,normal_vertex:kx,normalmap_pars_fragment:zx,clearcoat_normal_fragment_begin:Fx,clearcoat_normal_fragment_maps:Bx,clearcoat_pars_fragment:Hx,iridescence_pars_fragment:Gx,opaque_fragment:Vx,packing:Wx,premultiplied_alpha_fragment:Xx,project_vertex:qx,dithering_fragment:Yx,dithering_pars_fragment:$x,roughnessmap_fragment:Zx,roughnessmap_pars_fragment:Jx,shadowmap_pars_fragment:Kx,shadowmap_pars_vertex:jx,shadowmap_vertex:Qx,shadowmask_pars_fragment:ty,skinbase_vertex:ey,skinning_pars_vertex:ny,skinning_vertex:iy,skinnormal_vertex:sy,specularmap_fragment:ry,specularmap_pars_fragment:oy,tonemapping_fragment:ay,tonemapping_pars_fragment:ly,transmission_fragment:cy,transmission_pars_fragment:hy,uv_pars_fragment:uy,uv_pars_vertex:dy,uv_vertex:fy,worldpos_vertex:py,background_vert:my,background_frag:gy,backgroundCube_vert:xy,backgroundCube_frag:yy,cube_vert:vy,cube_frag:_y,depth_vert:My,depth_frag:by,distanceRGBA_vert:Ey,distanceRGBA_frag:Sy,equirect_vert:Ty,equirect_frag:wy,linedashed_vert:Ay,linedashed_frag:Ry,meshbasic_vert:Cy,meshbasic_frag:Py,meshlambert_vert:Iy,meshlambert_frag:Ly,meshmatcap_vert:Dy,meshmatcap_frag:Uy,meshnormal_vert:Ny,meshnormal_frag:Oy,meshphong_vert:ky,meshphong_frag:zy,meshphysical_vert:Fy,meshphysical_frag:By,meshtoon_vert:Hy,meshtoon_frag:Gy,points_vert:Vy,points_frag:Wy,shadow_vert:Xy,shadow_frag:qy,sprite_vert:Yy,sprite_frag:$y},te={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Le}},envmap:{envMap:{value:null},envMapRotation:{value:new Le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Le},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0},uvTransform:{value:new Le}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}}},Ms={basic:{uniforms:ui([te.common,te.specularmap,te.envmap,te.aomap,te.lightmap,te.fog]),vertexShader:Ue.meshbasic_vert,fragmentShader:Ue.meshbasic_frag},lambert:{uniforms:ui([te.common,te.specularmap,te.envmap,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.fog,te.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Ue.meshlambert_vert,fragmentShader:Ue.meshlambert_frag},phong:{uniforms:ui([te.common,te.specularmap,te.envmap,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.fog,te.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:Ue.meshphong_vert,fragmentShader:Ue.meshphong_frag},standard:{uniforms:ui([te.common,te.envmap,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.roughnessmap,te.metalnessmap,te.fog,te.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag},toon:{uniforms:ui([te.common,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.gradientmap,te.fog,te.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Ue.meshtoon_vert,fragmentShader:Ue.meshtoon_frag},matcap:{uniforms:ui([te.common,te.bumpmap,te.normalmap,te.displacementmap,te.fog,{matcap:{value:null}}]),vertexShader:Ue.meshmatcap_vert,fragmentShader:Ue.meshmatcap_frag},points:{uniforms:ui([te.points,te.fog]),vertexShader:Ue.points_vert,fragmentShader:Ue.points_frag},dashed:{uniforms:ui([te.common,te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ue.linedashed_vert,fragmentShader:Ue.linedashed_frag},depth:{uniforms:ui([te.common,te.displacementmap]),vertexShader:Ue.depth_vert,fragmentShader:Ue.depth_frag},normal:{uniforms:ui([te.common,te.bumpmap,te.normalmap,te.displacementmap,{opacity:{value:1}}]),vertexShader:Ue.meshnormal_vert,fragmentShader:Ue.meshnormal_frag},sprite:{uniforms:ui([te.sprite,te.fog]),vertexShader:Ue.sprite_vert,fragmentShader:Ue.sprite_frag},background:{uniforms:{uvTransform:{value:new Le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ue.background_vert,fragmentShader:Ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Le}},vertexShader:Ue.backgroundCube_vert,fragmentShader:Ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ue.cube_vert,fragmentShader:Ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ue.equirect_vert,fragmentShader:Ue.equirect_frag},distanceRGBA:{uniforms:ui([te.common,te.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ue.distanceRGBA_vert,fragmentShader:Ue.distanceRGBA_frag},shadow:{uniforms:ui([te.lights,te.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:Ue.shadow_vert,fragmentShader:Ue.shadow_frag}};Ms.physical={uniforms:ui([Ms.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Le},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Le},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Le},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Le},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Le},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Le}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag};var Yl={r:0,b:0,g:0},Dr=new Nn,Zy=new Ne;function Jy(n,t,e,i,s,r,o){let a=new Zt(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function x(M){let v=!1,y=g(M);y===null?p(a,l):y&&y.isColor&&(p(y,1),v=!0);let O=n.xr.getEnvironmentBlendMode();O==="additive"?i.buffers.color.setClear(0,0,0,1,o):O==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(M,v){let y=g(v);y&&(y.isCubeTexture||y.mapping===zc)?(h===void 0&&(h=new rt(new Ye(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:Go(Ms.backgroundCube.uniforms),vertexShader:Ms.backgroundCube.vertexShader,fragmentShader:Ms.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(O,S,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Dr.copy(v.backgroundRotation),Dr.x*=-1,Dr.y*=-1,Dr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Dr.y*=-1,Dr.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Zy.makeRotationFromEuler(Dr)),h.material.toneMapped=Ve.getTransfer(y.colorSpace)!==Qe,(u!==y||d!==y.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,f=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new rt(new si(2,2),new hn({name:"BackgroundMaterial",uniforms:Go(Ms.background.uniforms),vertexShader:Ms.background.vertexShader,fragmentShader:Ms.background.fragmentShader,side:lr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Ve.getTransfer(y.colorSpace)!==Qe,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,f=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,v){M.getRGB(Yl,A0(n)),i.buffers.color.setClear(Yl.r,Yl.g,Yl.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:x,addToRenderList:m}}function Ky(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(E,H,B,w,k){let V=!1,G=u(w,B,H);r!==G&&(r=G,c(r.object)),V=f(E,w,B,k),V&&g(E,w,B,k),k!==null&&t.update(k,n.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,y(E,H,B,w),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return n.createVertexArray()}function c(E){return n.bindVertexArray(E)}function h(E){return n.deleteVertexArray(E)}function u(E,H,B){let w=B.wireframe===!0,k=i[E.id];k===void 0&&(k={},i[E.id]=k);let V=k[H.id];V===void 0&&(V={},k[H.id]=V);let G=V[w];return G===void 0&&(G=d(l()),V[w]=G),G}function d(E){let H=[],B=[],w=[];for(let k=0;k<e;k++)H[k]=0,B[k]=0,w[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:B,attributeDivisors:w,object:E,attributes:{},index:null}}function f(E,H,B,w){let k=r.attributes,V=H.attributes,G=0,X=B.getAttributes();for(let I in X)if(X[I].location>=0){let xt=k[I],at=V[I];if(at===void 0&&(I==="instanceMatrix"&&E.instanceMatrix&&(at=E.instanceMatrix),I==="instanceColor"&&E.instanceColor&&(at=E.instanceColor)),xt===void 0||xt.attribute!==at||at&&xt.data!==at.data)return!0;G++}return r.attributesNum!==G||r.index!==w}function g(E,H,B,w){let k={},V=H.attributes,G=0,X=B.getAttributes();for(let I in X)if(X[I].location>=0){let xt=V[I];xt===void 0&&(I==="instanceMatrix"&&E.instanceMatrix&&(xt=E.instanceMatrix),I==="instanceColor"&&E.instanceColor&&(xt=E.instanceColor));let at={};at.attribute=xt,xt&&xt.data&&(at.data=xt.data),k[I]=at,G++}r.attributes=k,r.attributesNum=G,r.index=w}function x(){let E=r.newAttributes;for(let H=0,B=E.length;H<B;H++)E[H]=0}function m(E){p(E,0)}function p(E,H){let B=r.newAttributes,w=r.enabledAttributes,k=r.attributeDivisors;B[E]=1,w[E]===0&&(n.enableVertexAttribArray(E),w[E]=1),k[E]!==H&&(n.vertexAttribDivisor(E,H),k[E]=H)}function M(){let E=r.newAttributes,H=r.enabledAttributes;for(let B=0,w=H.length;B<w;B++)H[B]!==E[B]&&(n.disableVertexAttribArray(B),H[B]=0)}function v(E,H,B,w,k,V,G){G===!0?n.vertexAttribIPointer(E,H,B,k,V):n.vertexAttribPointer(E,H,B,w,k,V)}function y(E,H,B,w){x();let k=w.attributes,V=B.getAttributes(),G=H.defaultAttributeValues;for(let X in V){let I=V[X];if(I.location>=0){let Z=k[X];if(Z===void 0&&(X==="instanceMatrix"&&E.instanceMatrix&&(Z=E.instanceMatrix),X==="instanceColor"&&E.instanceColor&&(Z=E.instanceColor)),Z!==void 0){let xt=Z.normalized,at=Z.itemSize,wt=t.get(Z);if(wt===void 0)continue;let oe=wt.buffer,et=wt.type,_t=wt.bytesPerElement,Ct=et===n.INT||et===n.UNSIGNED_INT||Z.gpuType===Hd;if(Z.isInterleavedBufferAttribute){let bt=Z.data,mt=bt.stride,j=Z.offset;if(bt.isInstancedInterleavedBuffer){for(let Q=0;Q<I.locationSize;Q++)p(I.location+Q,bt.meshPerAttribute);E.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let Q=0;Q<I.locationSize;Q++)m(I.location+Q);n.bindBuffer(n.ARRAY_BUFFER,oe);for(let Q=0;Q<I.locationSize;Q++)v(I.location+Q,at/I.locationSize,et,xt,mt*_t,(j+at/I.locationSize*Q)*_t,Ct)}else{if(Z.isInstancedBufferAttribute){for(let bt=0;bt<I.locationSize;bt++)p(I.location+bt,Z.meshPerAttribute);E.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let bt=0;bt<I.locationSize;bt++)m(I.location+bt);n.bindBuffer(n.ARRAY_BUFFER,oe);for(let bt=0;bt<I.locationSize;bt++)v(I.location+bt,at/I.locationSize,et,xt,at*_t,at/I.locationSize*bt*_t,Ct)}}else if(G!==void 0){let xt=G[X];if(xt!==void 0)switch(xt.length){case 2:n.vertexAttrib2fv(I.location,xt);break;case 3:n.vertexAttrib3fv(I.location,xt);break;case 4:n.vertexAttrib4fv(I.location,xt);break;default:n.vertexAttrib1fv(I.location,xt)}}}}M()}function O(){z();for(let E in i){let H=i[E];for(let B in H){let w=H[B];for(let k in w)h(w[k].object),delete w[k];delete H[B]}delete i[E]}}function S(E){if(i[E.id]===void 0)return;let H=i[E.id];for(let B in H){let w=H[B];for(let k in w)h(w[k].object),delete w[k];delete H[B]}delete i[E.id]}function N(E){for(let H in i){let B=i[H];if(B[E.id]===void 0)continue;let w=B[E.id];for(let k in w)h(w[k].object),delete w[k];delete B[E.id]}}function z(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:z,resetDefaultState:T,dispose:O,releaseStatesOfGeometry:S,releaseStatesOfProgram:N,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function jy(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Qy(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let N=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(N){return!(N!==Li&&i.convert(N)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(N){let z=N===Zn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(N!==ds&&i.convert(N)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==Ss&&!z)}function l(N){if(N==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),O=g>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:O,maxSamples:S}}function tv(n){let t=this,e=null,i=0,s=!1,r=!1,o=new us,a=new Le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let M=r?0:i,v=M*4,y=p.clippingState||null;l.value=y,y=h(g,d,v,f);for(let O=0;O!==v;++O)y[O]=e[O];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,y=f;v!==x;++v,y+=4)o.copy(u[v]).applyMatrix4(M,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function ev(n){let t=new WeakMap;function e(o,a){return a===vu?o.mapping=Bo:a===_u&&(o.mapping=Ho),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===vu||a===_u)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new td(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Vo=class extends vc{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Do=4,wp=[.125,.215,.35,.446,.526,.582],Or=20,jh=new Vo,Ap=new Zt,Qh=null,tu=0,eu=0,nu=!1,Nr=(1+Math.sqrt(5))/2,Ao=1/Nr,Rp=[new U(-Nr,Ao,0),new U(Nr,Ao,0),new U(-Ao,0,Nr),new U(Ao,0,Nr),new U(0,Nr,-Ao),new U(0,Nr,Ao),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Br=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Qh=this._renderer.getRenderTarget(),tu=this._renderer.getActiveCubeFace(),eu=this._renderer.getActiveMipmapLevel(),nu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ip(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Qh,tu,eu),this._renderer.xr.enabled=nu,t.scissorTest=!1,$l(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Bo||t.mapping===Ho?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Qh=this._renderer.getRenderTarget(),tu=this._renderer.getActiveCubeFace(),eu=this._renderer.getActiveMipmapLevel(),nu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Es,minFilter:Es,generateMipmaps:!1,type:Zn,format:Li,colorSpace:jo,depthBuffer:!1},s=Cp(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cp(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=nv(r)),this._blurMaterial=iv(r,t,e)}return s}_compileMaterial(t){let e=new rt(this._lodPlanes[0],t);this._renderer.compile(e,jh)}_sceneToCubeUV(t,e,i,s){let a=new Ln(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Ap),h.toneMapping=or,h.autoClear=!1;let f=new xe({name:"PMREM.Background",side:Bn,depthWrite:!1,depthTest:!1}),g=new rt(new Ye,f),x=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,x=!0):(f.color.copy(Ap),x=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):M===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let v=this._cubeSize;$l(s,M*v,p>2?v:0,v,v),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Bo||t.mapping===Ho;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ip()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new rt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;$l(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,jh)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Rp[(s-r-1)%Rp.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new rt(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Or-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Or;m>Or&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Or}`);let p=[],M=0;for(let N=0;N<Or;++N){let z=N/x,T=Math.exp(-z*z/2);p.push(T),N===0?M+=T:N<m&&(M+=2*T)}for(let N=0;N<p.length;N++)p[N]=p[N]/M;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-i;let y=this._sizeLods[s],O=3*y*(s>v-Do?s-v+Do:0),S=4*(this._cubeSize-y);$l(e,O,S,3*y,2*y),l.setRenderTarget(e),l.render(u,jh)}};function nv(n){let t=[],e=[],i=[],s=n,r=n-Do+1+wp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Do?l=wp[o-n+Do-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,M=new Float32Array(x*g*f),v=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let S=0;S<f;S++){let N=S%3*2/3-1,z=S>2?0:-1,T=[N,z,0,N+2/3,z,0,N+2/3,z+1,0,N,z,0,N+2/3,z+1,0,N,z+1,0];M.set(T,x*g*S),v.set(d,m*g*S);let E=[S,S,S,S,S,S];y.set(E,p*g*S)}let O=new pn;O.setAttribute("position",new $n(M,x)),O.setAttribute("uv",new $n(v,m)),O.setAttribute("faceIndex",new $n(y,p)),t.push(O),s>Do&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Cp(n,t,e){let i=new Cn(n,t,e);return i.texture.mapping=zc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function $l(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function iv(n,t,e){let i=new Float32Array(Or),s=new U(0,1,0);return new hn({name:"SphericalGaussianBlur",defines:{n:Or,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Zd(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function Pp(){return new hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zd(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function Ip(){return new hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function Zd(){return`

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
	`}function sv(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===vu||l===_u,h=l===Bo||l===Ho;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Br(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Br(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function rv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ia("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function ov(n,t,e,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],n.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let x=f[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],n.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let M=f.array;x=f.version;for(let v=0,y=M.length;v<y;v+=3){let O=M[v+0],S=M[v+1],N=M[v+2];d.push(O,S,S,N,N,O)}}else if(g!==void 0){let M=g.array;x=g.version;for(let v=0,y=M.length/3-1;v<y;v+=3){let O=v+0,S=v+1,N=v+2;d.push(O,S,S,N,N,O)}}else return;let m=new(T0(d)?yc:xc)(d,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function av(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*o),e.update(f,i,1)}function c(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*o,g),e.update(f,i,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,i,1)}function u(d,f,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,x,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*x[M];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function lv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function cv(n,t,e){let i=new WeakMap,s=new Je;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let T=function(){N.dispose(),i.delete(a),a.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],v=0;f===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,O=1;y>t.maxTextureSize&&(O=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*O*4*u),N=new gc(S,y,O,u);N.type=Ss,N.needsUpdate=!0;let z=v*4;for(let E=0;E<u;E++){let H=m[E],B=p[E],w=M[E],k=y*O*4*E;for(let V=0;V<H.count;V++){let G=V*z;f===!0&&(s.fromBufferAttribute(H,V),S[k+G+0]=s.x,S[k+G+1]=s.y,S[k+G+2]=s.z,S[k+G+3]=0),g===!0&&(s.fromBufferAttribute(B,V),S[k+G+4]=s.x,S[k+G+5]=s.y,S[k+G+6]=s.z,S[k+G+7]=0),x===!0&&(s.fromBufferAttribute(w,V),S[k+G+8]=s.x,S[k+G+9]=s.y,S[k+G+10]=s.z,S[k+G+11]=w.itemSize===4?s.w:1)}}d={count:u,texture:N,size:new Et(y,O)},i.set(a,d),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function hv(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Wo=class extends _i{constructor(t,e,i,s,r,o,a,l,c,h=Oo){if(h!==Oo&&h!==hr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Oo&&(i=Fr),i===void 0&&h===hr&&(i=cr),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ni,this.minFilter=l!==void 0?l:ni,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},C0=new _i,Lp=new Wo(1,1),P0=new gc,I0=new ju,L0=new _c,Dp=[],Up=[],Np=new Float32Array(16),Op=new Float32Array(9),kp=new Float32Array(4);function Qo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Dp[s];if(r===void 0&&(r=new Float32Array(s),Dp[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Gn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Vn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Bc(n,t){let e=Up[t];e===void 0&&(e=new Int32Array(t),Up[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function uv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function dv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Gn(e,t))return;n.uniform2fv(this.addr,t),Vn(e,t)}}function fv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Gn(e,t))return;n.uniform3fv(this.addr,t),Vn(e,t)}}function pv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Gn(e,t))return;n.uniform4fv(this.addr,t),Vn(e,t)}}function mv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Gn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Vn(e,t)}else{if(Gn(e,i))return;kp.set(i),n.uniformMatrix2fv(this.addr,!1,kp),Vn(e,i)}}function gv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Gn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Vn(e,t)}else{if(Gn(e,i))return;Op.set(i),n.uniformMatrix3fv(this.addr,!1,Op),Vn(e,i)}}function xv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Gn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Vn(e,t)}else{if(Gn(e,i))return;Np.set(i),n.uniformMatrix4fv(this.addr,!1,Np),Vn(e,i)}}function yv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function vv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Gn(e,t))return;n.uniform2iv(this.addr,t),Vn(e,t)}}function _v(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Gn(e,t))return;n.uniform3iv(this.addr,t),Vn(e,t)}}function Mv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Gn(e,t))return;n.uniform4iv(this.addr,t),Vn(e,t)}}function bv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Ev(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Gn(e,t))return;n.uniform2uiv(this.addr,t),Vn(e,t)}}function Sv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Gn(e,t))return;n.uniform3uiv(this.addr,t),Vn(e,t)}}function Tv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Gn(e,t))return;n.uniform4uiv(this.addr,t),Vn(e,t)}}function wv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Lp.compareFunction=S0,r=Lp):r=C0,e.setTexture2D(t||r,s)}function Av(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||I0,s)}function Rv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||L0,s)}function Cv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||P0,s)}function Pv(n){switch(n){case 5126:return uv;case 35664:return dv;case 35665:return fv;case 35666:return pv;case 35674:return mv;case 35675:return gv;case 35676:return xv;case 5124:case 35670:return yv;case 35667:case 35671:return vv;case 35668:case 35672:return _v;case 35669:case 35673:return Mv;case 5125:return bv;case 36294:return Ev;case 36295:return Sv;case 36296:return Tv;case 35678:case 36198:case 36298:case 36306:case 35682:return wv;case 35679:case 36299:case 36307:return Av;case 35680:case 36300:case 36308:case 36293:return Rv;case 36289:case 36303:case 36311:case 36292:return Cv}}function Iv(n,t){n.uniform1fv(this.addr,t)}function Lv(n,t){let e=Qo(t,this.size,2);n.uniform2fv(this.addr,e)}function Dv(n,t){let e=Qo(t,this.size,3);n.uniform3fv(this.addr,e)}function Uv(n,t){let e=Qo(t,this.size,4);n.uniform4fv(this.addr,e)}function Nv(n,t){let e=Qo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Ov(n,t){let e=Qo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function kv(n,t){let e=Qo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function zv(n,t){n.uniform1iv(this.addr,t)}function Fv(n,t){n.uniform2iv(this.addr,t)}function Bv(n,t){n.uniform3iv(this.addr,t)}function Hv(n,t){n.uniform4iv(this.addr,t)}function Gv(n,t){n.uniform1uiv(this.addr,t)}function Vv(n,t){n.uniform2uiv(this.addr,t)}function Wv(n,t){n.uniform3uiv(this.addr,t)}function Xv(n,t){n.uniform4uiv(this.addr,t)}function qv(n,t,e){let i=this.cache,s=t.length,r=Bc(e,s);Gn(i,r)||(n.uniform1iv(this.addr,r),Vn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||C0,r[o])}function Yv(n,t,e){let i=this.cache,s=t.length,r=Bc(e,s);Gn(i,r)||(n.uniform1iv(this.addr,r),Vn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||I0,r[o])}function $v(n,t,e){let i=this.cache,s=t.length,r=Bc(e,s);Gn(i,r)||(n.uniform1iv(this.addr,r),Vn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||L0,r[o])}function Zv(n,t,e){let i=this.cache,s=t.length,r=Bc(e,s);Gn(i,r)||(n.uniform1iv(this.addr,r),Vn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||P0,r[o])}function Jv(n){switch(n){case 5126:return Iv;case 35664:return Lv;case 35665:return Dv;case 35666:return Uv;case 35674:return Nv;case 35675:return Ov;case 35676:return kv;case 5124:case 35670:return zv;case 35667:case 35671:return Fv;case 35668:case 35672:return Bv;case 35669:case 35673:return Hv;case 5125:return Gv;case 36294:return Vv;case 36295:return Wv;case 36296:return Xv;case 35678:case 36198:case 36298:case 36306:case 35682:return qv;case 35679:case 36299:case 36307:return Yv;case 35680:case 36300:case 36308:case 36293:return $v;case 36289:case 36303:case 36311:case 36292:return Zv}}var ed=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Pv(e.type)}},nd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Jv(e.type)}},id=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},iu=/(\w+)(\])?(\[|\.)?/g;function zp(n,t){n.seq.push(t),n.map[t.id]=t}function Kv(n,t,e){let i=n.name,s=i.length;for(iu.lastIndex=0;;){let r=iu.exec(i),o=iu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){zp(e,c===void 0?new ed(a,n,t):new nd(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new id(a),zp(e,u)),e=u}}}var zo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Kv(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Fp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var jv=37297,Qv=0;function t_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Bp=new Le;function e_(n){Ve._getMatrix(Bp,Ve.workingColorSpace,n);let t=`mat3( ${Bp.elements.map(e=>e.toFixed(4))} )`;switch(Ve.getTransfer(n)){case Fc:return[t,"LinearTransferOETF"];case Qe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Hp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+t_(n.getShaderSource(t),o)}else return s}function n_(n,t){let e=e_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function i_(n,t){let e;switch(t){case Od:e="Linear";break;case kd:e="Reinhard";break;case zd:e="Cineon";break;case $r:e="ACESFilmic";break;case Fd:e="AgX";break;case Bd:e="Neutral";break;case Ng:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Zl=new U;function s_(){Ve.getLuminanceCoefficients(Zl);let n=Zl.x.toFixed(4),t=Zl.y.toFixed(4),e=Zl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function r_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(La).join(`
`)}function o_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function a_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function La(n){return n!==""}function Gp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Vp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var l_=/^[ \t]*#include +<([\w\d./]+)>/gm;function sd(n){return n.replace(l_,h_)}var c_=new Map;function h_(n,t){let e=Ue[t];if(e===void 0){let i=c_.get(t);if(i!==void 0)e=Ue[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return sd(e)}var u_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wp(n){return n.replace(u_,d_)}function d_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xp(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function f_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===d0?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ud?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Hs&&(t="SHADOWMAP_TYPE_VSM"),t}function p_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Bo:case Ho:t="ENVMAP_TYPE_CUBE";break;case zc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function m_(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ho:t="ENVMAP_MODE_REFRACTION";break}return t}function g_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case f0:t="ENVMAP_BLENDING_MULTIPLY";break;case Dg:t="ENVMAP_BLENDING_MIX";break;case Ug:t="ENVMAP_BLENDING_ADD";break}return t}function x_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function y_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=f_(e),c=p_(e),h=m_(e),u=g_(e),d=x_(e),f=r_(e),g=o_(r),x=s.createProgram(),m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(La).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(La).join(`
`),p.length>0&&(p+=`
`)):(m=[Xp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(La).join(`
`),p=[Xp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==or?"#define TONE_MAPPING":"",e.toneMapping!==or?Ue.tonemapping_pars_fragment:"",e.toneMapping!==or?i_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ue.colorspace_pars_fragment,n_("linearToOutputTexel",e.outputColorSpace),s_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(La).join(`
`)),o=sd(o),o=Gp(o,e),o=Vp(o,e),a=sd(a),a=Gp(a,e),a=Vp(a,e),o=Wp(o),a=Wp(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===rp?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===rp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=M+m+o,y=M+p+a,O=Fp(s,s.VERTEX_SHADER,v),S=Fp(s,s.FRAGMENT_SHADER,y);s.attachShader(x,O),s.attachShader(x,S),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function N(H){if(n.debug.checkShaderErrors){let B=s.getProgramInfoLog(x).trim(),w=s.getShaderInfoLog(O).trim(),k=s.getShaderInfoLog(S).trim(),V=!0,G=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,O,S);else{let X=Hp(s,O,"vertex"),I=Hp(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+B+`
`+X+`
`+I)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(w===""||k==="")&&(G=!1);G&&(H.diagnostics={runnable:V,programLog:B,vertexShader:{log:w,prefix:m},fragmentShader:{log:k,prefix:p}})}s.deleteShader(O),s.deleteShader(S),z=new zo(s,x),T=a_(s,x)}let z;this.getUniforms=function(){return z===void 0&&N(this),z};let T;this.getAttributes=function(){return T===void 0&&N(this),T};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(x,jv)),E},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=O,this.fragmentShader=S,this}var v_=0,rd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new od(t),e.set(t,i)),i}},od=class{constructor(t){this.id=v_++,this.code=t,this.usedTimes=0}};function __(n,t,e,i,s,r,o){let a=new za,l=new rd,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(T){return c.add(T),T===0?"uv":`uv${T}`}function m(T,E,H,B,w){let k=B.fog,V=w.geometry,G=T.isMeshStandardMaterial?B.environment:null,X=(T.isMeshStandardMaterial?e:t).get(T.envMap||G),I=X&&X.mapping===zc?X.image.height:null,Z=g[T.type];T.precision!==null&&(f=s.getMaxPrecision(T.precision),f!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",f,"instead."));let xt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,at=xt!==void 0?xt.length:0,wt=0;V.morphAttributes.position!==void 0&&(wt=1),V.morphAttributes.normal!==void 0&&(wt=2),V.morphAttributes.color!==void 0&&(wt=3);let oe,et,_t,Ct;if(Z){let me=Ms[Z];oe=me.vertexShader,et=me.fragmentShader}else oe=T.vertexShader,et=T.fragmentShader,l.update(T),_t=l.getVertexShaderID(T),Ct=l.getFragmentShaderID(T);let bt=n.getRenderTarget(),mt=n.state.buffers.depth.getReversed(),j=w.isInstancedMesh===!0,Q=w.isBatchedMesh===!0,Mt=!!T.map,Y=!!T.matcap,tt=!!X,L=!!T.aoMap,Tt=!!T.lightMap,dt=!!T.bumpMap,Lt=!!T.normalMap,ot=!!T.displacementMap,Kt=!!T.emissiveMap,Vt=!!T.metalnessMap,F=!!T.roughnessMap,A=T.anisotropy>0,q=T.clearcoat>0,st=T.dispersion>0,pt=T.iridescence>0,yt=T.sheen>0,qt=T.transmission>0,Dt=A&&!!T.anisotropyMap,Wt=q&&!!T.clearcoatMap,ye=q&&!!T.clearcoatNormalMap,At=q&&!!T.clearcoatRoughnessMap,Rt=pt&&!!T.iridescenceMap,zt=pt&&!!T.iridescenceThicknessMap,Qt=yt&&!!T.sheenColorMap,Yt=yt&&!!T.sheenRoughnessMap,_e=!!T.specularMap,ge=!!T.specularColorMap,we=!!T.specularIntensityMap,$=qt&&!!T.transmissionMap,Xt=qt&&!!T.thicknessMap,ut=!!T.gradientMap,St=!!T.alphaMap,Jt=T.alphaTest>0,ee=!!T.alphaHash,Ce=!!T.extensions,Sn=or;T.toneMapped&&(bt===null||bt.isXRRenderTarget===!0)&&(Sn=n.toneMapping);let Tn={shaderID:Z,shaderType:T.type,shaderName:T.name,vertexShader:oe,fragmentShader:et,defines:T.defines,customVertexShaderID:_t,customFragmentShaderID:Ct,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:f,batching:Q,batchingColor:Q&&w._colorsTexture!==null,instancing:j,instancingColor:j&&w.instanceColor!==null,instancingMorph:j&&w.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:bt===null?n.outputColorSpace:bt.isXRRenderTarget===!0?bt.texture.colorSpace:jo,alphaToCoverage:!!T.alphaToCoverage,map:Mt,matcap:Y,envMap:tt,envMapMode:tt&&X.mapping,envMapCubeUVHeight:I,aoMap:L,lightMap:Tt,bumpMap:dt,normalMap:Lt,displacementMap:d&&ot,emissiveMap:Kt,normalMapObjectSpace:Lt&&T.normalMapType===Fg,normalMapTangentSpace:Lt&&T.normalMapType===$d,metalnessMap:Vt,roughnessMap:F,anisotropy:A,anisotropyMap:Dt,clearcoat:q,clearcoatMap:Wt,clearcoatNormalMap:ye,clearcoatRoughnessMap:At,dispersion:st,iridescence:pt,iridescenceMap:Rt,iridescenceThicknessMap:zt,sheen:yt,sheenColorMap:Qt,sheenRoughnessMap:Yt,specularMap:_e,specularColorMap:ge,specularIntensityMap:we,transmission:qt,transmissionMap:$,thicknessMap:Xt,gradientMap:ut,opaque:T.transparent===!1&&T.blending===No&&T.alphaToCoverage===!1,alphaMap:St,alphaTest:Jt,alphaHash:ee,combine:T.combine,mapUv:Mt&&x(T.map.channel),aoMapUv:L&&x(T.aoMap.channel),lightMapUv:Tt&&x(T.lightMap.channel),bumpMapUv:dt&&x(T.bumpMap.channel),normalMapUv:Lt&&x(T.normalMap.channel),displacementMapUv:ot&&x(T.displacementMap.channel),emissiveMapUv:Kt&&x(T.emissiveMap.channel),metalnessMapUv:Vt&&x(T.metalnessMap.channel),roughnessMapUv:F&&x(T.roughnessMap.channel),anisotropyMapUv:Dt&&x(T.anisotropyMap.channel),clearcoatMapUv:Wt&&x(T.clearcoatMap.channel),clearcoatNormalMapUv:ye&&x(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&x(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&x(T.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&x(T.iridescenceThicknessMap.channel),sheenColorMapUv:Qt&&x(T.sheenColorMap.channel),sheenRoughnessMapUv:Yt&&x(T.sheenRoughnessMap.channel),specularMapUv:_e&&x(T.specularMap.channel),specularColorMapUv:ge&&x(T.specularColorMap.channel),specularIntensityMapUv:we&&x(T.specularIntensityMap.channel),transmissionMapUv:$&&x(T.transmissionMap.channel),thicknessMapUv:Xt&&x(T.thicknessMap.channel),alphaMapUv:St&&x(T.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Lt||A),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!V.attributes.uv&&(Mt||St),fog:!!k,useFog:T.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:mt,skinning:w.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:wt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:n.shadowMap.enabled&&H.length>0,shadowMapType:n.shadowMap.type,toneMapping:Sn,decodeVideoTexture:Mt&&T.map.isVideoTexture===!0&&Ve.getTransfer(T.map.colorSpace)===Qe,decodeVideoTextureEmissive:Kt&&T.emissiveMap.isVideoTexture===!0&&Ve.getTransfer(T.emissiveMap.colorSpace)===Qe,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Mn,flipSided:T.side===Bn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Ce&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&T.extensions.multiDraw===!0||Q)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Tn.vertexUv1s=c.has(1),Tn.vertexUv2s=c.has(2),Tn.vertexUv3s=c.has(3),c.clear(),Tn}function p(T){let E=[];if(T.shaderID?E.push(T.shaderID):(E.push(T.customVertexShaderID),E.push(T.customFragmentShaderID)),T.defines!==void 0)for(let H in T.defines)E.push(H),E.push(T.defines[H]);return T.isRawShaderMaterial===!1&&(M(E,T),v(E,T),E.push(n.outputColorSpace)),E.push(T.customProgramCacheKey),E.join()}function M(T,E){T.push(E.precision),T.push(E.outputColorSpace),T.push(E.envMapMode),T.push(E.envMapCubeUVHeight),T.push(E.mapUv),T.push(E.alphaMapUv),T.push(E.lightMapUv),T.push(E.aoMapUv),T.push(E.bumpMapUv),T.push(E.normalMapUv),T.push(E.displacementMapUv),T.push(E.emissiveMapUv),T.push(E.metalnessMapUv),T.push(E.roughnessMapUv),T.push(E.anisotropyMapUv),T.push(E.clearcoatMapUv),T.push(E.clearcoatNormalMapUv),T.push(E.clearcoatRoughnessMapUv),T.push(E.iridescenceMapUv),T.push(E.iridescenceThicknessMapUv),T.push(E.sheenColorMapUv),T.push(E.sheenRoughnessMapUv),T.push(E.specularMapUv),T.push(E.specularColorMapUv),T.push(E.specularIntensityMapUv),T.push(E.transmissionMapUv),T.push(E.thicknessMapUv),T.push(E.combine),T.push(E.fogExp2),T.push(E.sizeAttenuation),T.push(E.morphTargetsCount),T.push(E.morphAttributeCount),T.push(E.numDirLights),T.push(E.numPointLights),T.push(E.numSpotLights),T.push(E.numSpotLightMaps),T.push(E.numHemiLights),T.push(E.numRectAreaLights),T.push(E.numDirLightShadows),T.push(E.numPointLightShadows),T.push(E.numSpotLightShadows),T.push(E.numSpotLightShadowsWithMaps),T.push(E.numLightProbes),T.push(E.shadowMapType),T.push(E.toneMapping),T.push(E.numClippingPlanes),T.push(E.numClipIntersection),T.push(E.depthPacking)}function v(T,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reverseDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),T.push(a.mask)}function y(T){let E=g[T.type],H;if(E){let B=Ms[E];H=ri.clone(B.uniforms)}else H=T.uniforms;return H}function O(T,E){let H;for(let B=0,w=h.length;B<w;B++){let k=h[B];if(k.cacheKey===E){H=k,++H.usedTimes;break}}return H===void 0&&(H=new y_(n,E,T,r),h.push(H)),H}function S(T){if(--T.usedTimes===0){let E=h.indexOf(T);h[E]=h[h.length-1],h.pop(),T.destroy()}}function N(T){l.remove(T)}function z(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:O,releaseProgram:S,releaseShaderCache:N,programs:h,dispose:z}}function M_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function b_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function qp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Yp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,d,f,g,x,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||b_),i.length>1&&i.sort(d||qp),s.length>1&&s.sort(d||qp)}function h(){for(let u=t,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function E_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Yp,n.set(i,[o])):s>=r.length?(o=new Yp,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function S_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Zt};break;case"SpotLight":e={position:new U,direction:new U,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function T_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var w_=0;function A_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function R_(n){let t=new S_,e=T_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);let s=new U,r=new Ne,o=new Ne;function a(c){let h=0,u=0,d=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,M=0,v=0,y=0,O=0,S=0,N=0;c.sort(A_);for(let T=0,E=c.length;T<E;T++){let H=c[T],B=H.color,w=H.intensity,k=H.distance,V=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)h+=B.r*w,u+=B.g*w,d+=B.b*w;else if(H.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(H.sh.coefficients[G],w);N++}else if(H.isDirectionalLight){let G=t.get(H);if(G.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let X=H.shadow,I=e.get(H);I.shadowIntensity=X.intensity,I.shadowBias=X.bias,I.shadowNormalBias=X.normalBias,I.shadowRadius=X.radius,I.shadowMapSize=X.mapSize,i.directionalShadow[f]=I,i.directionalShadowMap[f]=V,i.directionalShadowMatrix[f]=H.shadow.matrix,M++}i.directional[f]=G,f++}else if(H.isSpotLight){let G=t.get(H);G.position.setFromMatrixPosition(H.matrixWorld),G.color.copy(B).multiplyScalar(w),G.distance=k,G.coneCos=Math.cos(H.angle),G.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),G.decay=H.decay,i.spot[x]=G;let X=H.shadow;if(H.map&&(i.spotLightMap[O]=H.map,O++,X.updateMatrices(H),H.castShadow&&S++),i.spotLightMatrix[x]=X.matrix,H.castShadow){let I=e.get(H);I.shadowIntensity=X.intensity,I.shadowBias=X.bias,I.shadowNormalBias=X.normalBias,I.shadowRadius=X.radius,I.shadowMapSize=X.mapSize,i.spotShadow[x]=I,i.spotShadowMap[x]=V,y++}x++}else if(H.isRectAreaLight){let G=t.get(H);G.color.copy(B).multiplyScalar(w),G.halfWidth.set(H.width*.5,0,0),G.halfHeight.set(0,H.height*.5,0),i.rectArea[m]=G,m++}else if(H.isPointLight){let G=t.get(H);if(G.color.copy(H.color).multiplyScalar(H.intensity),G.distance=H.distance,G.decay=H.decay,H.castShadow){let X=H.shadow,I=e.get(H);I.shadowIntensity=X.intensity,I.shadowBias=X.bias,I.shadowNormalBias=X.normalBias,I.shadowRadius=X.radius,I.shadowMapSize=X.mapSize,I.shadowCameraNear=X.camera.near,I.shadowCameraFar=X.camera.far,i.pointShadow[g]=I,i.pointShadowMap[g]=V,i.pointShadowMatrix[g]=H.shadow.matrix,v++}i.point[g]=G,g++}else if(H.isHemisphereLight){let G=t.get(H);G.skyColor.copy(H.color).multiplyScalar(w),G.groundColor.copy(H.groundColor).multiplyScalar(w),i.hemi[p]=G,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=te.LTC_FLOAT_1,i.rectAreaLTC2=te.LTC_FLOAT_2):(i.rectAreaLTC1=te.LTC_HALF_1,i.rectAreaLTC2=te.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let z=i.hash;(z.directionalLength!==f||z.pointLength!==g||z.spotLength!==x||z.rectAreaLength!==m||z.hemiLength!==p||z.numDirectionalShadows!==M||z.numPointShadows!==v||z.numSpotShadows!==y||z.numSpotMaps!==O||z.numLightProbes!==N)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+O-S,i.spotLightMap.length=O,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=N,z.directionalLength=f,z.pointLength=g,z.spotLength=x,z.rectAreaLength=m,z.hemiLength=p,z.numDirectionalShadows=M,z.numPointShadows=v,z.numSpotShadows=y,z.numSpotMaps=O,z.numLightProbes=N,i.version=w_++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){let v=c[p];if(v.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(v.isSpotLight){let y=i.spot[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(v.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function $p(n){let t=new R_(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function C_(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new $p(n),t.set(s,[a])):r>=o.length?(a=new $p(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var ad=class extends Ts{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=kg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ld=class extends Ts{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},P_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,I_=`uniform sampler2D shadow_pass;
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
}`;function L_(n,t,e){let i=new Fa,s=new Et,r=new Et,o=new Je,a=new ad({depthPacking:zg}),l=new ld,c={},h=e.maxTextureSize,u={[lr]:Bn,[Bn]:lr,[Mn]:Mn},d=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:P_,fragmentShader:I_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new pn;g.setAttribute("position",new $n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new rt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=d0;let p=this.type;this.render=function(S,N,z){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let T=n.getRenderTarget(),E=n.getActiveCubeFace(),H=n.getActiveMipmapLevel(),B=n.state;B.setBlending(Hn),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let w=p!==Hs&&this.type===Hs,k=p===Hs&&this.type!==Hs;for(let V=0,G=S.length;V<G;V++){let X=S[V],I=X.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);let Z=I.getFrameExtents();if(s.multiply(Z),r.copy(I.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,I.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,I.mapSize.y=r.y)),I.map===null||w===!0||k===!0){let at=this.type!==Hs?{minFilter:ni,magFilter:ni}:{};I.map!==null&&I.map.dispose(),I.map=new Cn(s.x,s.y,at),I.map.texture.name=X.name+".shadowMap",I.camera.updateProjectionMatrix()}n.setRenderTarget(I.map),n.clear();let xt=I.getViewportCount();for(let at=0;at<xt;at++){let wt=I.getViewport(at);o.set(r.x*wt.x,r.y*wt.y,r.x*wt.z,r.y*wt.w),B.viewport(o),I.updateMatrices(X,at),i=I.getFrustum(),y(N,z,I.camera,X,this.type)}I.isPointLightShadow!==!0&&this.type===Hs&&M(I,z),I.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(T,E,H)};function M(S,N){let z=t.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Cn(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(N,null,z,d,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(N,null,z,f,x,null)}function v(S,N,z,T){let E=null,H=z.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(H!==void 0)E=H;else if(E=z.isPointLight===!0?l:a,n.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0){let B=E.uuid,w=N.uuid,k=c[B];k===void 0&&(k={},c[B]=k);let V=k[w];V===void 0&&(V=E.clone(),k[w]=V,N.addEventListener("dispose",O)),E=V}if(E.visible=N.visible,E.wireframe=N.wireframe,T===Hs?E.side=N.shadowSide!==null?N.shadowSide:N.side:E.side=N.shadowSide!==null?N.shadowSide:u[N.side],E.alphaMap=N.alphaMap,E.alphaTest=N.alphaTest,E.map=N.map,E.clipShadows=N.clipShadows,E.clippingPlanes=N.clippingPlanes,E.clipIntersection=N.clipIntersection,E.displacementMap=N.displacementMap,E.displacementScale=N.displacementScale,E.displacementBias=N.displacementBias,E.wireframeLinewidth=N.wireframeLinewidth,E.linewidth=N.linewidth,z.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let B=n.properties.get(E);B.light=z}return E}function y(S,N,z,T,E){if(S.visible===!1)return;if(S.layers.test(N.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&E===Hs)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,S.matrixWorld);let w=t.update(S),k=S.material;if(Array.isArray(k)){let V=w.groups;for(let G=0,X=V.length;G<X;G++){let I=V[G],Z=k[I.materialIndex];if(Z&&Z.visible){let xt=v(S,Z,T,E);S.onBeforeShadow(n,S,N,z,w,xt,I),n.renderBufferDirect(z,null,w,xt,S,I),S.onAfterShadow(n,S,N,z,w,xt,I)}}}else if(k.visible){let V=v(S,k,T,E);S.onBeforeShadow(n,S,N,z,w,V,null),n.renderBufferDirect(z,null,w,V,S,null),S.onAfterShadow(n,S,N,z,w,V,null)}}let B=S.children;for(let w=0,k=B.length;w<k;w++)y(B[w],N,z,T,E)}function O(S){S.target.removeEventListener("dispose",O);for(let z in c){let T=c[z],E=S.target.uuid;E in T&&(T[E].dispose(),delete T[E])}}}var D_={[du]:fu,[pu]:xu,[mu]:yu,[Fo]:gu,[fu]:du,[xu]:pu,[yu]:mu,[gu]:Fo};function U_(n,t){function e(){let $=!1,Xt=new Je,ut=null,St=new Je(0,0,0,0);return{setMask:function(Jt){ut!==Jt&&!$&&(n.colorMask(Jt,Jt,Jt,Jt),ut=Jt)},setLocked:function(Jt){$=Jt},setClear:function(Jt,ee,Ce,Sn,Tn){Tn===!0&&(Jt*=Sn,ee*=Sn,Ce*=Sn),Xt.set(Jt,ee,Ce,Sn),St.equals(Xt)===!1&&(n.clearColor(Jt,ee,Ce,Sn),St.copy(Xt))},reset:function(){$=!1,ut=null,St.set(-1,0,0,0)}}}function i(){let $=!1,Xt=!1,ut=null,St=null,Jt=null;return{setReversed:function(ee){if(Xt!==ee){let Ce=t.get("EXT_clip_control");Xt?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT);let Sn=Jt;Jt=null,this.setClear(Sn)}Xt=ee},getReversed:function(){return Xt},setTest:function(ee){ee?bt(n.DEPTH_TEST):mt(n.DEPTH_TEST)},setMask:function(ee){ut!==ee&&!$&&(n.depthMask(ee),ut=ee)},setFunc:function(ee){if(Xt&&(ee=D_[ee]),St!==ee){switch(ee){case du:n.depthFunc(n.NEVER);break;case fu:n.depthFunc(n.ALWAYS);break;case pu:n.depthFunc(n.LESS);break;case Fo:n.depthFunc(n.LEQUAL);break;case mu:n.depthFunc(n.EQUAL);break;case gu:n.depthFunc(n.GEQUAL);break;case xu:n.depthFunc(n.GREATER);break;case yu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}St=ee}},setLocked:function(ee){$=ee},setClear:function(ee){Jt!==ee&&(Xt&&(ee=1-ee),n.clearDepth(ee),Jt=ee)},reset:function(){$=!1,ut=null,St=null,Jt=null,Xt=!1}}}function s(){let $=!1,Xt=null,ut=null,St=null,Jt=null,ee=null,Ce=null,Sn=null,Tn=null;return{setTest:function(me){$||(me?bt(n.STENCIL_TEST):mt(n.STENCIL_TEST))},setMask:function(me){Xt!==me&&!$&&(n.stencilMask(me),Xt=me)},setFunc:function(me,wi,os){(ut!==me||St!==wi||Jt!==os)&&(n.stencilFunc(me,wi,os),ut=me,St=wi,Jt=os)},setOp:function(me,wi,os){(ee!==me||Ce!==wi||Sn!==os)&&(n.stencilOp(me,wi,os),ee=me,Ce=wi,Sn=os)},setLocked:function(me){$=me},setClear:function(me){Tn!==me&&(n.clearStencil(me),Tn=me)},reset:function(){$=!1,Xt=null,ut=null,St=null,Jt=null,ee=null,Ce=null,Sn=null,Tn=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,M=null,v=null,y=null,O=null,S=null,N=new Zt(0,0,0),z=0,T=!1,E=null,H=null,B=null,w=null,k=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,X=0,I=n.getParameter(n.VERSION);I.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(I)[1]),G=X>=1):I.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),G=X>=2);let Z=null,xt={},at=n.getParameter(n.SCISSOR_BOX),wt=n.getParameter(n.VIEWPORT),oe=new Je().fromArray(at),et=new Je().fromArray(wt);function _t($,Xt,ut,St){let Jt=new Uint8Array(4),ee=n.createTexture();n.bindTexture($,ee),n.texParameteri($,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri($,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ce=0;Ce<ut;Ce++)$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?n.texImage3D(Xt,0,n.RGBA,1,1,St,0,n.RGBA,n.UNSIGNED_BYTE,Jt):n.texImage2D(Xt+Ce,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Jt);return ee}let Ct={};Ct[n.TEXTURE_2D]=_t(n.TEXTURE_2D,n.TEXTURE_2D,1),Ct[n.TEXTURE_CUBE_MAP]=_t(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[n.TEXTURE_2D_ARRAY]=_t(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ct[n.TEXTURE_3D]=_t(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),bt(n.DEPTH_TEST),o.setFunc(Fo),dt(!1),Lt(jf),bt(n.CULL_FACE),L(Hn);function bt($){h[$]!==!0&&(n.enable($),h[$]=!0)}function mt($){h[$]!==!1&&(n.disable($),h[$]=!1)}function j($,Xt){return u[$]!==Xt?(n.bindFramebuffer($,Xt),u[$]=Xt,$===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Xt),$===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Xt),!0):!1}function Q($,Xt){let ut=f,St=!1;if($){ut=d.get(Xt),ut===void 0&&(ut=[],d.set(Xt,ut));let Jt=$.textures;if(ut.length!==Jt.length||ut[0]!==n.COLOR_ATTACHMENT0){for(let ee=0,Ce=Jt.length;ee<Ce;ee++)ut[ee]=n.COLOR_ATTACHMENT0+ee;ut.length=Jt.length,St=!0}}else ut[0]!==n.BACK&&(ut[0]=n.BACK,St=!0);St&&n.drawBuffers(ut)}function Mt($){return g!==$?(n.useProgram($),g=$,!0):!1}let Y={[Yi]:n.FUNC_ADD,[vg]:n.FUNC_SUBTRACT,[_g]:n.FUNC_REVERSE_SUBTRACT};Y[Mg]=n.MIN,Y[bg]=n.MAX;let tt={[Ko]:n.ZERO,[Eg]:n.ONE,[Sg]:n.SRC_COLOR,[hu]:n.SRC_ALPHA,[Rg]:n.SRC_ALPHA_SATURATE,[kc]:n.DST_COLOR,[Oc]:n.DST_ALPHA,[Tg]:n.ONE_MINUS_SRC_COLOR,[uu]:n.ONE_MINUS_SRC_ALPHA,[Ag]:n.ONE_MINUS_DST_COLOR,[wg]:n.ONE_MINUS_DST_ALPHA,[Cg]:n.CONSTANT_COLOR,[Pg]:n.ONE_MINUS_CONSTANT_COLOR,[Ig]:n.CONSTANT_ALPHA,[Lg]:n.ONE_MINUS_CONSTANT_ALPHA};function L($,Xt,ut,St,Jt,ee,Ce,Sn,Tn,me){if($===Hn){x===!0&&(mt(n.BLEND),x=!1);return}if(x===!1&&(bt(n.BLEND),x=!0),$!==Nd){if($!==m||me!==T){if((p!==Yi||y!==Yi)&&(n.blendEquation(n.FUNC_ADD),p=Yi,y=Yi),me)switch($){case No:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kn:n.blendFunc(n.ONE,n.ONE);break;case Qf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case tp:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case No:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Qf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case tp:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}M=null,v=null,O=null,S=null,N.set(0,0,0),z=0,m=$,T=me}return}Jt=Jt||Xt,ee=ee||ut,Ce=Ce||St,(Xt!==p||Jt!==y)&&(n.blendEquationSeparate(Y[Xt],Y[Jt]),p=Xt,y=Jt),(ut!==M||St!==v||ee!==O||Ce!==S)&&(n.blendFuncSeparate(tt[ut],tt[St],tt[ee],tt[Ce]),M=ut,v=St,O=ee,S=Ce),(Sn.equals(N)===!1||Tn!==z)&&(n.blendColor(Sn.r,Sn.g,Sn.b,Tn),N.copy(Sn),z=Tn),m=$,T=!1}function Tt($,Xt){$.side===Mn?mt(n.CULL_FACE):bt(n.CULL_FACE);let ut=$.side===Bn;Xt&&(ut=!ut),dt(ut),$.blending===No&&$.transparent===!1?L(Hn):L($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),o.setFunc($.depthFunc),o.setTest($.depthTest),o.setMask($.depthWrite),r.setMask($.colorWrite);let St=$.stencilWrite;a.setTest(St),St&&(a.setMask($.stencilWriteMask),a.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),a.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),Kt($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?bt(n.SAMPLE_ALPHA_TO_COVERAGE):mt(n.SAMPLE_ALPHA_TO_COVERAGE)}function dt($){E!==$&&($?n.frontFace(n.CW):n.frontFace(n.CCW),E=$)}function Lt($){$!==xg?(bt(n.CULL_FACE),$!==H&&($===jf?n.cullFace(n.BACK):$===yg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):mt(n.CULL_FACE),H=$}function ot($){$!==B&&(G&&n.lineWidth($),B=$)}function Kt($,Xt,ut){$?(bt(n.POLYGON_OFFSET_FILL),(w!==Xt||k!==ut)&&(n.polygonOffset(Xt,ut),w=Xt,k=ut)):mt(n.POLYGON_OFFSET_FILL)}function Vt($){$?bt(n.SCISSOR_TEST):mt(n.SCISSOR_TEST)}function F($){$===void 0&&($=n.TEXTURE0+V-1),Z!==$&&(n.activeTexture($),Z=$)}function A($,Xt,ut){ut===void 0&&(Z===null?ut=n.TEXTURE0+V-1:ut=Z);let St=xt[ut];St===void 0&&(St={type:void 0,texture:void 0},xt[ut]=St),(St.type!==$||St.texture!==Xt)&&(Z!==ut&&(n.activeTexture(ut),Z=ut),n.bindTexture($,Xt||Ct[$]),St.type=$,St.texture=Xt)}function q(){let $=xt[Z];$!==void 0&&$.type!==void 0&&(n.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function st(){try{n.compressedTexImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function pt(){try{n.compressedTexImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function yt(){try{n.texSubImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function qt(){try{n.texSubImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Dt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Wt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ye(){try{n.texStorage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function At(){try{n.texStorage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Rt(){try{n.texImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function zt(){try{n.texImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Qt($){oe.equals($)===!1&&(n.scissor($.x,$.y,$.z,$.w),oe.copy($))}function Yt($){et.equals($)===!1&&(n.viewport($.x,$.y,$.z,$.w),et.copy($))}function _e($,Xt){let ut=c.get(Xt);ut===void 0&&(ut=new WeakMap,c.set(Xt,ut));let St=ut.get($);St===void 0&&(St=n.getUniformBlockIndex(Xt,$.name),ut.set($,St))}function ge($,Xt){let St=c.get(Xt).get($);l.get(Xt)!==St&&(n.uniformBlockBinding(Xt,St,$.__bindingPointIndex),l.set(Xt,St))}function we(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},Z=null,xt={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,M=null,v=null,y=null,O=null,S=null,N=new Zt(0,0,0),z=0,T=!1,E=null,H=null,B=null,w=null,k=null,oe.set(0,0,n.canvas.width,n.canvas.height),et.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:bt,disable:mt,bindFramebuffer:j,drawBuffers:Q,useProgram:Mt,setBlending:L,setMaterial:Tt,setFlipSided:dt,setCullFace:Lt,setLineWidth:ot,setPolygonOffset:Kt,setScissorTest:Vt,activeTexture:F,bindTexture:A,unbindTexture:q,compressedTexImage2D:st,compressedTexImage3D:pt,texImage2D:Rt,texImage3D:zt,updateUBOMapping:_e,uniformBlockBinding:ge,texStorage2D:ye,texStorage3D:At,texSubImage2D:yt,texSubImage3D:qt,compressedTexSubImage2D:Dt,compressedTexSubImage3D:Wt,scissor:Qt,viewport:Yt,reset:we}}function Zp(n,t,e,i){let s=N_(i);switch(e){case y0:return n*t;case _0:return n*t;case M0:return n*t*2;case Wd:return n*t/s.components*s.byteLength;case Xd:return n*t/s.components*s.byteLength;case b0:return n*t*2/s.components*s.byteLength;case qd:return n*t*2/s.components*s.byteLength;case v0:return n*t*3/s.components*s.byteLength;case Li:return n*t*4/s.components*s.byteLength;case Yd:return n*t*4/s.components*s.byteLength;case oc:case ac:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case lc:case cc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Eu:case Tu:return Math.max(n,16)*Math.max(t,8)/4;case bu:case Su:return Math.max(n,8)*Math.max(t,8)/2;case wu:case Au:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ru:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Cu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Pu:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Iu:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Lu:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Du:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Uu:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Nu:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ou:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case ku:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case zu:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Fu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Bu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Hu:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Gu:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case hc:case Vu:case Wu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case E0:case Xu:return Math.ceil(n/4)*Math.ceil(t/4)*8;case qu:case Yu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function N_(n){switch(n){case ds:case m0:return{byteLength:1,components:1};case Oa:case g0:case Zn:return{byteLength:2,components:1};case Gd:case Vd:return{byteLength:2,components:4};case Fr:case Hd:case Ss:return{byteLength:4,components:1};case x0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function O_(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Et,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(F,A){return f?new OffscreenCanvas(F,A):pc("canvas")}function x(F,A,q){let st=1,pt=Vt(F);if((pt.width>q||pt.height>q)&&(st=q/Math.max(pt.width,pt.height)),st<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let yt=Math.floor(st*pt.width),qt=Math.floor(st*pt.height);u===void 0&&(u=g(yt,qt));let Dt=A?g(yt,qt):u;return Dt.width=yt,Dt.height=qt,Dt.getContext("2d").drawImage(F,0,0,yt,qt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+yt+"x"+qt+")."),Dt}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),F;return F}function m(F){return F.generateMipmaps}function p(F){n.generateMipmap(F)}function M(F){return F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?n.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(F,A,q,st,pt=!1){if(F!==null){if(n[F]!==void 0)return n[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let yt=A;if(A===n.RED&&(q===n.FLOAT&&(yt=n.R32F),q===n.HALF_FLOAT&&(yt=n.R16F),q===n.UNSIGNED_BYTE&&(yt=n.R8)),A===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(yt=n.R8UI),q===n.UNSIGNED_SHORT&&(yt=n.R16UI),q===n.UNSIGNED_INT&&(yt=n.R32UI),q===n.BYTE&&(yt=n.R8I),q===n.SHORT&&(yt=n.R16I),q===n.INT&&(yt=n.R32I)),A===n.RG&&(q===n.FLOAT&&(yt=n.RG32F),q===n.HALF_FLOAT&&(yt=n.RG16F),q===n.UNSIGNED_BYTE&&(yt=n.RG8)),A===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(yt=n.RG8UI),q===n.UNSIGNED_SHORT&&(yt=n.RG16UI),q===n.UNSIGNED_INT&&(yt=n.RG32UI),q===n.BYTE&&(yt=n.RG8I),q===n.SHORT&&(yt=n.RG16I),q===n.INT&&(yt=n.RG32I)),A===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(yt=n.RGB8UI),q===n.UNSIGNED_SHORT&&(yt=n.RGB16UI),q===n.UNSIGNED_INT&&(yt=n.RGB32UI),q===n.BYTE&&(yt=n.RGB8I),q===n.SHORT&&(yt=n.RGB16I),q===n.INT&&(yt=n.RGB32I)),A===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(yt=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(yt=n.RGBA16UI),q===n.UNSIGNED_INT&&(yt=n.RGBA32UI),q===n.BYTE&&(yt=n.RGBA8I),q===n.SHORT&&(yt=n.RGBA16I),q===n.INT&&(yt=n.RGBA32I)),A===n.RGB&&q===n.UNSIGNED_INT_5_9_9_9_REV&&(yt=n.RGB9_E5),A===n.RGBA){let qt=pt?Fc:Ve.getTransfer(st);q===n.FLOAT&&(yt=n.RGBA32F),q===n.HALF_FLOAT&&(yt=n.RGBA16F),q===n.UNSIGNED_BYTE&&(yt=qt===Qe?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&(yt=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(yt=n.RGB5_A1)}return(yt===n.R16F||yt===n.R32F||yt===n.RG16F||yt===n.RG32F||yt===n.RGBA16F||yt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),yt}function y(F,A){let q;return F?A===null||A===Fr||A===cr?q=n.DEPTH24_STENCIL8:A===Ss?q=n.DEPTH32F_STENCIL8:A===Oa&&(q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Fr||A===cr?q=n.DEPTH_COMPONENT24:A===Ss?q=n.DEPTH_COMPONENT32F:A===Oa&&(q=n.DEPTH_COMPONENT16),q}function O(F,A){return m(F)===!0||F.isFramebufferTexture&&F.minFilter!==ni&&F.minFilter!==Es?Math.log2(Math.max(A.width,A.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?A.mipmaps.length:1}function S(F){let A=F.target;A.removeEventListener("dispose",S),z(A),A.isVideoTexture&&h.delete(A)}function N(F){let A=F.target;A.removeEventListener("dispose",N),E(A)}function z(F){let A=i.get(F);if(A.__webglInit===void 0)return;let q=F.source,st=d.get(q);if(st){let pt=st[A.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&T(F),Object.keys(st).length===0&&d.delete(q)}i.remove(F)}function T(F){let A=i.get(F);n.deleteTexture(A.__webglTexture);let q=F.source,st=d.get(q);delete st[A.__cacheKey],o.memory.textures--}function E(F){let A=i.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),i.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(A.__webglFramebuffer[st]))for(let pt=0;pt<A.__webglFramebuffer[st].length;pt++)n.deleteFramebuffer(A.__webglFramebuffer[st][pt]);else n.deleteFramebuffer(A.__webglFramebuffer[st]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[st])}else{if(Array.isArray(A.__webglFramebuffer))for(let st=0;st<A.__webglFramebuffer.length;st++)n.deleteFramebuffer(A.__webglFramebuffer[st]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let st=0;st<A.__webglColorRenderbuffer.length;st++)A.__webglColorRenderbuffer[st]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[st]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let q=F.textures;for(let st=0,pt=q.length;st<pt;st++){let yt=i.get(q[st]);yt.__webglTexture&&(n.deleteTexture(yt.__webglTexture),o.memory.textures--),i.remove(q[st])}i.remove(F)}let H=0;function B(){H=0}function w(){let F=H;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),H+=1,F}function k(F){let A=[];return A.push(F.wrapS),A.push(F.wrapT),A.push(F.wrapR||0),A.push(F.magFilter),A.push(F.minFilter),A.push(F.anisotropy),A.push(F.internalFormat),A.push(F.format),A.push(F.type),A.push(F.generateMipmaps),A.push(F.premultiplyAlpha),A.push(F.flipY),A.push(F.unpackAlignment),A.push(F.colorSpace),A.join()}function V(F,A){let q=i.get(F);if(F.isVideoTexture&&ot(F),F.isRenderTargetTexture===!1&&F.version>0&&q.__version!==F.version){let st=F.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(q,F,A);return}}e.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+A)}function G(F,A){let q=i.get(F);if(F.version>0&&q.__version!==F.version){et(q,F,A);return}e.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+A)}function X(F,A){let q=i.get(F);if(F.version>0&&q.__version!==F.version){et(q,F,A);return}e.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+A)}function I(F,A){let q=i.get(F);if(F.version>0&&q.__version!==F.version){_t(q,F,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+A)}let Z={[ii]:n.REPEAT,[kr]:n.CLAMP_TO_EDGE,[Mu]:n.MIRRORED_REPEAT},xt={[ni]:n.NEAREST,[Og]:n.NEAREST_MIPMAP_NEAREST,[Cl]:n.NEAREST_MIPMAP_LINEAR,[Es]:n.LINEAR,[Rh]:n.LINEAR_MIPMAP_NEAREST,[zr]:n.LINEAR_MIPMAP_LINEAR},at={[Bg]:n.NEVER,[qg]:n.ALWAYS,[Hg]:n.LESS,[S0]:n.LEQUAL,[Gg]:n.EQUAL,[Xg]:n.GEQUAL,[Vg]:n.GREATER,[Wg]:n.NOTEQUAL};function wt(F,A){if(A.type===Ss&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Es||A.magFilter===Rh||A.magFilter===Cl||A.magFilter===zr||A.minFilter===Es||A.minFilter===Rh||A.minFilter===Cl||A.minFilter===zr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(F,n.TEXTURE_WRAP_S,Z[A.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,Z[A.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,Z[A.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,xt[A.magFilter]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,xt[A.minFilter]),A.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,at[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===ni||A.minFilter!==Cl&&A.minFilter!==zr||A.type===Ss&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");n.texParameterf(F,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function oe(F,A){let q=!1;F.__webglInit===void 0&&(F.__webglInit=!0,A.addEventListener("dispose",S));let st=A.source,pt=d.get(st);pt===void 0&&(pt={},d.set(st,pt));let yt=k(A);if(yt!==F.__cacheKey){pt[yt]===void 0&&(pt[yt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,q=!0),pt[yt].usedTimes++;let qt=pt[F.__cacheKey];qt!==void 0&&(pt[F.__cacheKey].usedTimes--,qt.usedTimes===0&&T(A)),F.__cacheKey=yt,F.__webglTexture=pt[yt].texture}return q}function et(F,A,q){let st=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(st=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(st=n.TEXTURE_3D);let pt=oe(F,A),yt=A.source;e.bindTexture(st,F.__webglTexture,n.TEXTURE0+q);let qt=i.get(yt);if(yt.version!==qt.__version||pt===!0){e.activeTexture(n.TEXTURE0+q);let Dt=Ve.getPrimaries(Ve.workingColorSpace),Wt=A.colorSpace===sr?null:Ve.getPrimaries(A.colorSpace),ye=A.colorSpace===sr||Dt===Wt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let At=x(A.image,!1,s.maxTextureSize);At=Kt(A,At);let Rt=r.convert(A.format,A.colorSpace),zt=r.convert(A.type),Qt=v(A.internalFormat,Rt,zt,A.colorSpace,A.isVideoTexture);wt(st,A);let Yt,_e=A.mipmaps,ge=A.isVideoTexture!==!0,we=qt.__version===void 0||pt===!0,$=yt.dataReady,Xt=O(A,At);if(A.isDepthTexture)Qt=y(A.format===hr,A.type),we&&(ge?e.texStorage2D(n.TEXTURE_2D,1,Qt,At.width,At.height):e.texImage2D(n.TEXTURE_2D,0,Qt,At.width,At.height,0,Rt,zt,null));else if(A.isDataTexture)if(_e.length>0){ge&&we&&e.texStorage2D(n.TEXTURE_2D,Xt,Qt,_e[0].width,_e[0].height);for(let ut=0,St=_e.length;ut<St;ut++)Yt=_e[ut],ge?$&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,Yt.width,Yt.height,Rt,zt,Yt.data):e.texImage2D(n.TEXTURE_2D,ut,Qt,Yt.width,Yt.height,0,Rt,zt,Yt.data);A.generateMipmaps=!1}else ge?(we&&e.texStorage2D(n.TEXTURE_2D,Xt,Qt,At.width,At.height),$&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,At.width,At.height,Rt,zt,At.data)):e.texImage2D(n.TEXTURE_2D,0,Qt,At.width,At.height,0,Rt,zt,At.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ge&&we&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Xt,Qt,_e[0].width,_e[0].height,At.depth);for(let ut=0,St=_e.length;ut<St;ut++)if(Yt=_e[ut],A.format!==Li)if(Rt!==null)if(ge){if($)if(A.layerUpdates.size>0){let Jt=Zp(Yt.width,Yt.height,A.format,A.type);for(let ee of A.layerUpdates){let Ce=Yt.data.subarray(ee*Jt/Yt.data.BYTES_PER_ELEMENT,(ee+1)*Jt/Yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,ee,Yt.width,Yt.height,1,Rt,Ce)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,0,Yt.width,Yt.height,At.depth,Rt,Yt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ut,Qt,Yt.width,Yt.height,At.depth,0,Yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?$&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,0,Yt.width,Yt.height,At.depth,Rt,zt,Yt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ut,Qt,Yt.width,Yt.height,At.depth,0,Rt,zt,Yt.data)}else{ge&&we&&e.texStorage2D(n.TEXTURE_2D,Xt,Qt,_e[0].width,_e[0].height);for(let ut=0,St=_e.length;ut<St;ut++)Yt=_e[ut],A.format!==Li?Rt!==null?ge?$&&e.compressedTexSubImage2D(n.TEXTURE_2D,ut,0,0,Yt.width,Yt.height,Rt,Yt.data):e.compressedTexImage2D(n.TEXTURE_2D,ut,Qt,Yt.width,Yt.height,0,Yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?$&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,Yt.width,Yt.height,Rt,zt,Yt.data):e.texImage2D(n.TEXTURE_2D,ut,Qt,Yt.width,Yt.height,0,Rt,zt,Yt.data)}else if(A.isDataArrayTexture)if(ge){if(we&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Xt,Qt,At.width,At.height,At.depth),$)if(A.layerUpdates.size>0){let ut=Zp(At.width,At.height,A.format,A.type);for(let St of A.layerUpdates){let Jt=At.data.subarray(St*ut/At.data.BYTES_PER_ELEMENT,(St+1)*ut/At.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,St,At.width,At.height,1,Rt,zt,Jt)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,Rt,zt,At.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Qt,At.width,At.height,At.depth,0,Rt,zt,At.data);else if(A.isData3DTexture)ge?(we&&e.texStorage3D(n.TEXTURE_3D,Xt,Qt,At.width,At.height,At.depth),$&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,Rt,zt,At.data)):e.texImage3D(n.TEXTURE_3D,0,Qt,At.width,At.height,At.depth,0,Rt,zt,At.data);else if(A.isFramebufferTexture){if(we)if(ge)e.texStorage2D(n.TEXTURE_2D,Xt,Qt,At.width,At.height);else{let ut=At.width,St=At.height;for(let Jt=0;Jt<Xt;Jt++)e.texImage2D(n.TEXTURE_2D,Jt,Qt,ut,St,0,Rt,zt,null),ut>>=1,St>>=1}}else if(_e.length>0){if(ge&&we){let ut=Vt(_e[0]);e.texStorage2D(n.TEXTURE_2D,Xt,Qt,ut.width,ut.height)}for(let ut=0,St=_e.length;ut<St;ut++)Yt=_e[ut],ge?$&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,Rt,zt,Yt):e.texImage2D(n.TEXTURE_2D,ut,Qt,Rt,zt,Yt);A.generateMipmaps=!1}else if(ge){if(we){let ut=Vt(At);e.texStorage2D(n.TEXTURE_2D,Xt,Qt,ut.width,ut.height)}$&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Rt,zt,At)}else e.texImage2D(n.TEXTURE_2D,0,Qt,Rt,zt,At);m(A)&&p(st),qt.__version=yt.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function _t(F,A,q){if(A.image.length!==6)return;let st=oe(F,A),pt=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+q);let yt=i.get(pt);if(pt.version!==yt.__version||st===!0){e.activeTexture(n.TEXTURE0+q);let qt=Ve.getPrimaries(Ve.workingColorSpace),Dt=A.colorSpace===sr?null:Ve.getPrimaries(A.colorSpace),Wt=A.colorSpace===sr||qt===Dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let ye=A.isCompressedTexture||A.image[0].isCompressedTexture,At=A.image[0]&&A.image[0].isDataTexture,Rt=[];for(let St=0;St<6;St++)!ye&&!At?Rt[St]=x(A.image[St],!0,s.maxCubemapSize):Rt[St]=At?A.image[St].image:A.image[St],Rt[St]=Kt(A,Rt[St]);let zt=Rt[0],Qt=r.convert(A.format,A.colorSpace),Yt=r.convert(A.type),_e=v(A.internalFormat,Qt,Yt,A.colorSpace),ge=A.isVideoTexture!==!0,we=yt.__version===void 0||st===!0,$=pt.dataReady,Xt=O(A,zt);wt(n.TEXTURE_CUBE_MAP,A);let ut;if(ye){ge&&we&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Xt,_e,zt.width,zt.height);for(let St=0;St<6;St++){ut=Rt[St].mipmaps;for(let Jt=0;Jt<ut.length;Jt++){let ee=ut[Jt];A.format!==Li?Qt!==null?ge?$&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Jt,0,0,ee.width,ee.height,Qt,ee.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Jt,_e,ee.width,ee.height,0,ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ge?$&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Jt,0,0,ee.width,ee.height,Qt,Yt,ee.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Jt,_e,ee.width,ee.height,0,Qt,Yt,ee.data)}}}else{if(ut=A.mipmaps,ge&&we){ut.length>0&&Xt++;let St=Vt(Rt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Xt,_e,St.width,St.height)}for(let St=0;St<6;St++)if(At){ge?$&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,Rt[St].width,Rt[St].height,Qt,Yt,Rt[St].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,_e,Rt[St].width,Rt[St].height,0,Qt,Yt,Rt[St].data);for(let Jt=0;Jt<ut.length;Jt++){let Ce=ut[Jt].image[St].image;ge?$&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Jt+1,0,0,Ce.width,Ce.height,Qt,Yt,Ce.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Jt+1,_e,Ce.width,Ce.height,0,Qt,Yt,Ce.data)}}else{ge?$&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,Qt,Yt,Rt[St]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,_e,Qt,Yt,Rt[St]);for(let Jt=0;Jt<ut.length;Jt++){let ee=ut[Jt];ge?$&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Jt+1,0,0,Qt,Yt,ee.image[St]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Jt+1,_e,Qt,Yt,ee.image[St])}}}m(A)&&p(n.TEXTURE_CUBE_MAP),yt.__version=pt.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function Ct(F,A,q,st,pt,yt){let qt=r.convert(q.format,q.colorSpace),Dt=r.convert(q.type),Wt=v(q.internalFormat,qt,Dt,q.colorSpace),ye=i.get(A),At=i.get(q);if(At.__renderTarget=A,!ye.__hasExternalTextures){let Rt=Math.max(1,A.width>>yt),zt=Math.max(1,A.height>>yt);pt===n.TEXTURE_3D||pt===n.TEXTURE_2D_ARRAY?e.texImage3D(pt,yt,Wt,Rt,zt,A.depth,0,qt,Dt,null):e.texImage2D(pt,yt,Wt,Rt,zt,0,qt,Dt,null)}e.bindFramebuffer(n.FRAMEBUFFER,F),Lt(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,st,pt,At.__webglTexture,0,dt(A)):(pt===n.TEXTURE_2D||pt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,st,pt,At.__webglTexture,yt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function bt(F,A,q){if(n.bindRenderbuffer(n.RENDERBUFFER,F),A.depthBuffer){let st=A.depthTexture,pt=st&&st.isDepthTexture?st.type:null,yt=y(A.stencilBuffer,pt),qt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=dt(A);Lt(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Dt,yt,A.width,A.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Dt,yt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,yt,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,qt,n.RENDERBUFFER,F)}else{let st=A.textures;for(let pt=0;pt<st.length;pt++){let yt=st[pt],qt=r.convert(yt.format,yt.colorSpace),Dt=r.convert(yt.type),Wt=v(yt.internalFormat,qt,Dt,yt.colorSpace),ye=dt(A);q&&Lt(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ye,Wt,A.width,A.height):Lt(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ye,Wt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Wt,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function mt(F,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,F),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let st=i.get(A.depthTexture);st.__renderTarget=A,(!st.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),V(A.depthTexture,0);let pt=st.__webglTexture,yt=dt(A);if(A.depthTexture.format===Oo)Lt(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,pt,0,yt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,pt,0);else if(A.depthTexture.format===hr)Lt(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,pt,0,yt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,pt,0);else throw new Error("Unknown depthTexture format")}function j(F){let A=i.get(F),q=F.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==F.depthTexture){let st=F.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),st){let pt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,st.removeEventListener("dispose",pt)};st.addEventListener("dispose",pt),A.__depthDisposeCallback=pt}A.__boundDepthTexture=st}if(F.depthTexture&&!A.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");mt(A.__webglFramebuffer,F)}else if(q){A.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[st]),A.__webglDepthbuffer[st]===void 0)A.__webglDepthbuffer[st]=n.createRenderbuffer(),bt(A.__webglDepthbuffer[st],F,!1);else{let pt=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,yt=A.__webglDepthbuffer[st];n.bindRenderbuffer(n.RENDERBUFFER,yt),n.framebufferRenderbuffer(n.FRAMEBUFFER,pt,n.RENDERBUFFER,yt)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),bt(A.__webglDepthbuffer,F,!1);else{let st=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,pt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Q(F,A,q){let st=i.get(F);A!==void 0&&Ct(st.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&j(F)}function Mt(F){let A=F.texture,q=i.get(F),st=i.get(A);F.addEventListener("dispose",N);let pt=F.textures,yt=F.isWebGLCubeRenderTarget===!0,qt=pt.length>1;if(qt||(st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture()),st.__version=A.version,o.memory.textures++),yt){q.__webglFramebuffer=[];for(let Dt=0;Dt<6;Dt++)if(A.mipmaps&&A.mipmaps.length>0){q.__webglFramebuffer[Dt]=[];for(let Wt=0;Wt<A.mipmaps.length;Wt++)q.__webglFramebuffer[Dt][Wt]=n.createFramebuffer()}else q.__webglFramebuffer[Dt]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){q.__webglFramebuffer=[];for(let Dt=0;Dt<A.mipmaps.length;Dt++)q.__webglFramebuffer[Dt]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(qt)for(let Dt=0,Wt=pt.length;Dt<Wt;Dt++){let ye=i.get(pt[Dt]);ye.__webglTexture===void 0&&(ye.__webglTexture=n.createTexture(),o.memory.textures++)}if(F.samples>0&&Lt(F)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Dt=0;Dt<pt.length;Dt++){let Wt=pt[Dt];q.__webglColorRenderbuffer[Dt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[Dt]);let ye=r.convert(Wt.format,Wt.colorSpace),At=r.convert(Wt.type),Rt=v(Wt.internalFormat,ye,At,Wt.colorSpace,F.isXRRenderTarget===!0),zt=dt(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,zt,Rt,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,q.__webglColorRenderbuffer[Dt])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),bt(q.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(yt){e.bindTexture(n.TEXTURE_CUBE_MAP,st.__webglTexture),wt(n.TEXTURE_CUBE_MAP,A);for(let Dt=0;Dt<6;Dt++)if(A.mipmaps&&A.mipmaps.length>0)for(let Wt=0;Wt<A.mipmaps.length;Wt++)Ct(q.__webglFramebuffer[Dt][Wt],F,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Wt);else Ct(q.__webglFramebuffer[Dt],F,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0);m(A)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(qt){for(let Dt=0,Wt=pt.length;Dt<Wt;Dt++){let ye=pt[Dt],At=i.get(ye);e.bindTexture(n.TEXTURE_2D,At.__webglTexture),wt(n.TEXTURE_2D,ye),Ct(q.__webglFramebuffer,F,ye,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,0),m(ye)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let Dt=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Dt=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Dt,st.__webglTexture),wt(Dt,A),A.mipmaps&&A.mipmaps.length>0)for(let Wt=0;Wt<A.mipmaps.length;Wt++)Ct(q.__webglFramebuffer[Wt],F,A,n.COLOR_ATTACHMENT0,Dt,Wt);else Ct(q.__webglFramebuffer,F,A,n.COLOR_ATTACHMENT0,Dt,0);m(A)&&p(Dt),e.unbindTexture()}F.depthBuffer&&j(F)}function Y(F){let A=F.textures;for(let q=0,st=A.length;q<st;q++){let pt=A[q];if(m(pt)){let yt=M(F),qt=i.get(pt).__webglTexture;e.bindTexture(yt,qt),p(yt),e.unbindTexture()}}}let tt=[],L=[];function Tt(F){if(F.samples>0){if(Lt(F)===!1){let A=F.textures,q=F.width,st=F.height,pt=n.COLOR_BUFFER_BIT,yt=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,qt=i.get(F),Dt=A.length>1;if(Dt)for(let Wt=0;Wt<A.length;Wt++)e.bindFramebuffer(n.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Wt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,qt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Wt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,qt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let Wt=0;Wt<A.length;Wt++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(pt|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(pt|=n.STENCIL_BUFFER_BIT)),Dt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,qt.__webglColorRenderbuffer[Wt]);let ye=i.get(A[Wt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ye,0)}n.blitFramebuffer(0,0,q,st,0,0,q,st,pt,n.NEAREST),l===!0&&(tt.length=0,L.length=0,tt.push(n.COLOR_ATTACHMENT0+Wt),F.depthBuffer&&F.resolveDepthBuffer===!1&&(tt.push(yt),L.push(yt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,L)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,tt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Dt)for(let Wt=0;Wt<A.length;Wt++){e.bindFramebuffer(n.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Wt,n.RENDERBUFFER,qt.__webglColorRenderbuffer[Wt]);let ye=i.get(A[Wt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,qt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Wt,n.TEXTURE_2D,ye,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,qt.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&l){let A=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function dt(F){return Math.min(s.maxSamples,F.samples)}function Lt(F){let A=i.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ot(F){let A=o.render.frame;h.get(F)!==A&&(h.set(F,A),F.update())}function Kt(F,A){let q=F.colorSpace,st=F.format,pt=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||q!==jo&&q!==sr&&(Ve.getTransfer(q)===Qe?(st!==Li||pt!==ds)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),A}function Vt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=w,this.resetTextureUnits=B,this.setTexture2D=V,this.setTexture2DArray=G,this.setTexture3D=X,this.setTextureCube=I,this.rebindTextures=Q,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=j,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=Lt}function k_(n,t){function e(i,s=sr){let r,o=Ve.getTransfer(s);if(i===ds)return n.UNSIGNED_BYTE;if(i===Gd)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Vd)return n.UNSIGNED_SHORT_5_5_5_1;if(i===x0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===m0)return n.BYTE;if(i===g0)return n.SHORT;if(i===Oa)return n.UNSIGNED_SHORT;if(i===Hd)return n.INT;if(i===Fr)return n.UNSIGNED_INT;if(i===Ss)return n.FLOAT;if(i===Zn)return n.HALF_FLOAT;if(i===y0)return n.ALPHA;if(i===v0)return n.RGB;if(i===Li)return n.RGBA;if(i===_0)return n.LUMINANCE;if(i===M0)return n.LUMINANCE_ALPHA;if(i===Oo)return n.DEPTH_COMPONENT;if(i===hr)return n.DEPTH_STENCIL;if(i===Wd)return n.RED;if(i===Xd)return n.RED_INTEGER;if(i===b0)return n.RG;if(i===qd)return n.RG_INTEGER;if(i===Yd)return n.RGBA_INTEGER;if(i===oc||i===ac||i===lc||i===cc)if(o===Qe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===oc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ac)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===lc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===cc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===oc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ac)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===lc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===cc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===bu||i===Eu||i===Su||i===Tu)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===bu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Eu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Su)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Tu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===wu||i===Au||i===Ru)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===wu||i===Au)return o===Qe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ru)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Cu||i===Pu||i===Iu||i===Lu||i===Du||i===Uu||i===Nu||i===Ou||i===ku||i===zu||i===Fu||i===Bu||i===Hu||i===Gu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Cu)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Pu)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Iu)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Lu)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Du)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Uu)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Nu)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ou)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ku)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===zu)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Fu)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Bu)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Hu)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Gu)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===hc||i===Vu||i===Wu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===hc)return o===Qe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Vu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===E0||i===Xu||i===qu||i===Yu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===hc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Xu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===qu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Yu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===cr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var cd=class extends Ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},pe=class extends Pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},z_={type:"move"},Da=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(z_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new pe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},F_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,B_=`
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

}`,hd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new _i,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new hn({vertexShader:F_,fragmentShader:B_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new rt(new si(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ud=class extends ur{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,x=new hd,m=e.getContextAttributes(),p=null,M=null,v=[],y=[],O=new Et,S=null,N=new Ln;N.viewport=new Je;let z=new Ln;z.viewport=new Je;let T=[N,z],E=new cd,H=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let _t=v[et];return _t===void 0&&(_t=new Da,v[et]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(et){let _t=v[et];return _t===void 0&&(_t=new Da,v[et]=_t),_t.getGripSpace()},this.getHand=function(et){let _t=v[et];return _t===void 0&&(_t=new Da,v[et]=_t),_t.getHandSpace()};function w(et){let _t=y.indexOf(et.inputSource);if(_t===-1)return;let Ct=v[_t];Ct!==void 0&&(Ct.update(et.inputSource,et.frame,c||o),Ct.dispatchEvent({type:et.type,data:et.inputSource}))}function k(){s.removeEventListener("select",w),s.removeEventListener("selectstart",w),s.removeEventListener("selectend",w),s.removeEventListener("squeeze",w),s.removeEventListener("squeezestart",w),s.removeEventListener("squeezeend",w),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",V);for(let et=0;et<v.length;et++){let _t=y[et];_t!==null&&(y[et]=null,v[et].disconnect(_t))}H=null,B=null,x.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,M=null,oe.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(O.width,O.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){a=et,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",w),s.addEventListener("selectstart",w),s.addEventListener("selectend",w),s.addEventListener("squeeze",w),s.addEventListener("squeezestart",w),s.addEventListener("squeezeend",w),s.addEventListener("end",k),s.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(O),s.renderState.layers===void 0){let _t={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,_t),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Cn(f.framebufferWidth,f.framebufferHeight,{format:Li,type:ds,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let _t=null,Ct=null,bt=null;m.depth&&(bt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=m.stencil?hr:Oo,Ct=m.stencil?cr:Fr);let mt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(mt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Cn(d.textureWidth,d.textureHeight,{format:Li,type:ds,depthTexture:new Wo(d.textureWidth,d.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),oe.setContext(s),oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function V(et){for(let _t=0;_t<et.removed.length;_t++){let Ct=et.removed[_t],bt=y.indexOf(Ct);bt>=0&&(y[bt]=null,v[bt].disconnect(Ct))}for(let _t=0;_t<et.added.length;_t++){let Ct=et.added[_t],bt=y.indexOf(Ct);if(bt===-1){for(let j=0;j<v.length;j++)if(j>=y.length){y.push(Ct),bt=j;break}else if(y[j]===null){y[j]=Ct,bt=j;break}if(bt===-1)break}let mt=v[bt];mt&&mt.connect(Ct)}}let G=new U,X=new U;function I(et,_t,Ct){G.setFromMatrixPosition(_t.matrixWorld),X.setFromMatrixPosition(Ct.matrixWorld);let bt=G.distanceTo(X),mt=_t.projectionMatrix.elements,j=Ct.projectionMatrix.elements,Q=mt[14]/(mt[10]-1),Mt=mt[14]/(mt[10]+1),Y=(mt[9]+1)/mt[5],tt=(mt[9]-1)/mt[5],L=(mt[8]-1)/mt[0],Tt=(j[8]+1)/j[0],dt=Q*L,Lt=Q*Tt,ot=bt/(-L+Tt),Kt=ot*-L;if(_t.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(Kt),et.translateZ(ot),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert(),mt[10]===-1)et.projectionMatrix.copy(_t.projectionMatrix),et.projectionMatrixInverse.copy(_t.projectionMatrixInverse);else{let Vt=Q+ot,F=Mt+ot,A=dt-Kt,q=Lt+(bt-Kt),st=Y*Mt/F*Vt,pt=tt*Mt/F*Vt;et.projectionMatrix.makePerspective(A,q,st,pt,Vt,F),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}}function Z(et,_t){_t===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(_t.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let _t=et.near,Ct=et.far;x.texture!==null&&(x.depthNear>0&&(_t=x.depthNear),x.depthFar>0&&(Ct=x.depthFar)),E.near=z.near=N.near=_t,E.far=z.far=N.far=Ct,(H!==E.near||B!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),H=E.near,B=E.far),N.layers.mask=et.layers.mask|2,z.layers.mask=et.layers.mask|4,E.layers.mask=N.layers.mask|z.layers.mask;let bt=et.parent,mt=E.cameras;Z(E,bt);for(let j=0;j<mt.length;j++)Z(mt[j],bt);mt.length===2?I(E,N,z):E.projectionMatrix.copy(N.projectionMatrix),xt(et,E,bt)};function xt(et,_t,Ct){Ct===null?et.matrix.copy(_t.matrixWorld):(et.matrix.copy(Ct.matrixWorld),et.matrix.invert(),et.matrix.multiply(_t.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(_t.projectionMatrix),et.projectionMatrixInverse.copy(_t.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=fc*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(et){l=et,d!==null&&(d.fixedFoveation=et),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=et)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(E)};let at=null;function wt(et,_t){if(h=_t.getViewerPose(c||o),g=_t,h!==null){let Ct=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let bt=!1;Ct.length!==E.cameras.length&&(E.cameras.length=0,bt=!0);for(let j=0;j<Ct.length;j++){let Q=Ct[j],Mt=null;if(f!==null)Mt=f.getViewport(Q);else{let tt=u.getViewSubImage(d,Q);Mt=tt.viewport,j===0&&(t.setRenderTargetTextures(M,tt.colorTexture,d.ignoreDepthValues?void 0:tt.depthStencilTexture),t.setRenderTarget(M))}let Y=T[j];Y===void 0&&(Y=new Ln,Y.layers.enable(j),Y.viewport=new Je,T[j]=Y),Y.matrix.fromArray(Q.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),j===0&&(E.matrix.copy(Y.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),bt===!0&&E.cameras.push(Y)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")){let j=u.getDepthInformation(Ct[0]);j&&j.isValid&&j.texture&&x.init(t,j,s.renderState)}}for(let Ct=0;Ct<v.length;Ct++){let bt=y[Ct],mt=v[Ct];bt!==null&&mt!==void 0&&mt.update(bt,_t,c||o)}at&&at(et,_t),_t.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:_t}),g=null}let oe=new R0;oe.setAnimationLoop(wt),this.setAnimationLoop=function(et){at=et},this.dispose=function(){}}},Ur=new Nn,H_=new Ne;function G_(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,A0(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,M,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Bn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Bn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=t.get(p),v=M.envMap,y=M.envMapRotation;v&&(m.envMap.value=v,Ur.copy(y),Ur.x*=-1,Ur.y*=-1,Ur.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ur.y*=-1,Ur.z*=-1),m.envMapRotation.value.setFromMatrix4(H_.makeRotationFromEuler(Ur)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Bn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function V_(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,v){let y=v.program;i.uniformBlockBinding(M,y)}function c(M,v){let y=s[M.id];y===void 0&&(g(M),y=h(M),s[M.id]=y,M.addEventListener("dispose",m));let O=v.program;i.updateUBOMapping(M,O);let S=t.render.frame;r[M.id]!==S&&(d(M),r[M.id]=S)}function h(M){let v=u();M.__bindingPointIndex=v;let y=n.createBuffer(),O=M.__size,S=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,O,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,y),y}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let v=s[M.id],y=M.uniforms,O=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let S=0,N=y.length;S<N;S++){let z=Array.isArray(y[S])?y[S]:[y[S]];for(let T=0,E=z.length;T<E;T++){let H=z[T];if(f(H,S,T,O)===!0){let B=H.__offset,w=Array.isArray(H.value)?H.value:[H.value],k=0;for(let V=0;V<w.length;V++){let G=w[V],X=x(G);typeof G=="number"||typeof G=="boolean"?(H.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,B+k,H.__data)):G.isMatrix3?(H.__data[0]=G.elements[0],H.__data[1]=G.elements[1],H.__data[2]=G.elements[2],H.__data[3]=0,H.__data[4]=G.elements[3],H.__data[5]=G.elements[4],H.__data[6]=G.elements[5],H.__data[7]=0,H.__data[8]=G.elements[6],H.__data[9]=G.elements[7],H.__data[10]=G.elements[8],H.__data[11]=0):(G.toArray(H.__data,k),k+=X.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,B,H.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,v,y,O){let S=M.value,N=v+"_"+y;if(O[N]===void 0)return typeof S=="number"||typeof S=="boolean"?O[N]=S:O[N]=S.clone(),!0;{let z=O[N];if(typeof S=="number"||typeof S=="boolean"){if(z!==S)return O[N]=S,!0}else if(z.equals(S)===!1)return z.copy(S),!0}return!1}function g(M){let v=M.uniforms,y=0,O=16;for(let N=0,z=v.length;N<z;N++){let T=Array.isArray(v[N])?v[N]:[v[N]];for(let E=0,H=T.length;E<H;E++){let B=T[E],w=Array.isArray(B.value)?B.value:[B.value];for(let k=0,V=w.length;k<V;k++){let G=w[k],X=x(G),I=y%O,Z=I%X.boundary,xt=I+Z;y+=Z,xt!==0&&O-xt<X.storage&&(y+=O-xt),B.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=y,y+=X.storage}}}let S=y%O;return S>0&&(y+=O-S),M.__size=y,M.__cache={},this}function x(M){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function m(M){let v=M.target;v.removeEventListener("dispose",m);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Xo=class{constructor(t={}){let{canvas:e=$g(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,M=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Fn,this.toneMapping=or,this.toneMappingExposure=1;let y=this,O=!1,S=0,N=0,z=null,T=-1,E=null,H=new Je,B=new Je,w=null,k=new Zt(0),V=0,G=e.width,X=e.height,I=1,Z=null,xt=null,at=new Je(0,0,G,X),wt=new Je(0,0,G,X),oe=!1,et=new Fa,_t=!1,Ct=!1,bt=new Ne,mt=new Ne,j=new U,Q=new Je,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Y=!1;function tt(){return z===null?I:1}let L=i;function Tt(P,nt){return e.getContext(P,nt)}try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Dd}`),e.addEventListener("webglcontextlost",St,!1),e.addEventListener("webglcontextrestored",Jt,!1),e.addEventListener("webglcontextcreationerror",ee,!1),L===null){let nt="webgl2";if(L=Tt(nt,P),L===null)throw Tt(nt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let dt,Lt,ot,Kt,Vt,F,A,q,st,pt,yt,qt,Dt,Wt,ye,At,Rt,zt,Qt,Yt,_e,ge,we,$;function Xt(){dt=new rv(L),dt.init(),ge=new k_(L,dt),Lt=new Qy(L,dt,t,ge),ot=new U_(L,dt),Lt.reverseDepthBuffer&&d&&ot.buffers.depth.setReversed(!0),Kt=new lv(L),Vt=new M_,F=new O_(L,dt,ot,Vt,Lt,ge,Kt),A=new ev(y),q=new sv(y),st=new m1(L),we=new Ky(L,st),pt=new ov(L,st,Kt,we),yt=new hv(L,pt,st,Kt),Qt=new cv(L,Lt,F),At=new tv(Vt),qt=new __(y,A,q,dt,Lt,we,At),Dt=new G_(y,Vt),Wt=new E_,ye=new C_(dt),zt=new Jy(y,A,q,ot,yt,f,l),Rt=new L_(y,yt,Lt),$=new V_(L,Kt,Lt,ot),Yt=new jy(L,dt,Kt),_e=new av(L,dt,Kt),Kt.programs=qt.programs,y.capabilities=Lt,y.extensions=dt,y.properties=Vt,y.renderLists=Wt,y.shadowMap=Rt,y.state=ot,y.info=Kt}Xt();let ut=new ud(y,L);this.xr=ut,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let P=dt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=dt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(P){P!==void 0&&(I=P,this.setSize(G,X,!1))},this.getSize=function(P){return P.set(G,X)},this.setSize=function(P,nt,ct=!0){if(ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=P,X=nt,e.width=Math.floor(P*I),e.height=Math.floor(nt*I),ct===!0&&(e.style.width=P+"px",e.style.height=nt+"px"),this.setViewport(0,0,P,nt)},this.getDrawingBufferSize=function(P){return P.set(G*I,X*I).floor()},this.setDrawingBufferSize=function(P,nt,ct){G=P,X=nt,I=ct,e.width=Math.floor(P*ct),e.height=Math.floor(nt*ct),this.setViewport(0,0,P,nt)},this.getCurrentViewport=function(P){return P.copy(H)},this.getViewport=function(P){return P.copy(at)},this.setViewport=function(P,nt,ct,ht){P.isVector4?at.set(P.x,P.y,P.z,P.w):at.set(P,nt,ct,ht),ot.viewport(H.copy(at).multiplyScalar(I).round())},this.getScissor=function(P){return P.copy(wt)},this.setScissor=function(P,nt,ct,ht){P.isVector4?wt.set(P.x,P.y,P.z,P.w):wt.set(P,nt,ct,ht),ot.scissor(B.copy(wt).multiplyScalar(I).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(P){ot.setScissorTest(oe=P)},this.setOpaqueSort=function(P){Z=P},this.setTransparentSort=function(P){xt=P},this.getClearColor=function(P){return P.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor.apply(zt,arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha.apply(zt,arguments)},this.clear=function(P=!0,nt=!0,ct=!0){let ht=0;if(P){let K=!1;if(z!==null){let Ut=z.texture.format;K=Ut===Yd||Ut===qd||Ut===Xd}if(K){let Ut=z.texture.type,ie=Ut===ds||Ut===Fr||Ut===Oa||Ut===cr||Ut===Gd||Ut===Vd,fe=zt.getClearColor(),ue=zt.getClearAlpha(),Ae=fe.r,Se=fe.g,jt=fe.b;ie?(g[0]=Ae,g[1]=Se,g[2]=jt,g[3]=ue,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=Ae,x[1]=Se,x[2]=jt,x[3]=ue,L.clearBufferiv(L.COLOR,0,x))}else ht|=L.COLOR_BUFFER_BIT}nt&&(ht|=L.DEPTH_BUFFER_BIT),ct&&(ht|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(ht)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",St,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",ee,!1),Wt.dispose(),ye.dispose(),Vt.dispose(),A.dispose(),q.dispose(),yt.dispose(),we.dispose(),$.dispose(),qt.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",lo),ut.removeEventListener("sessionend",pl),Ls.stop()};function St(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function Jt(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;let P=Kt.autoReset,nt=Rt.enabled,ct=Rt.autoUpdate,ht=Rt.needsUpdate,K=Rt.type;Xt(),Kt.autoReset=P,Rt.enabled=nt,Rt.autoUpdate=ct,Rt.needsUpdate=ht,Rt.type=K}function ee(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Ce(P){let nt=P.target;nt.removeEventListener("dispose",Ce),Sn(nt)}function Sn(P){Tn(P),Vt.remove(P)}function Tn(P){let nt=Vt.get(P).programs;nt!==void 0&&(nt.forEach(function(ct){qt.releaseProgram(ct)}),P.isShaderMaterial&&qt.releaseShaderCache(P))}this.renderBufferDirect=function(P,nt,ct,ht,K,Ut){nt===null&&(nt=Mt);let ie=K.isMesh&&K.matrixWorld.determinant()<0,fe=gh(P,nt,ct,ht,K);ot.setMaterial(ht,ie);let ue=ct.index,Ae=1;if(ht.wireframe===!0){if(ue=pt.getWireframeAttribute(ct),ue===void 0)return;Ae=2}let Se=ct.drawRange,jt=ct.attributes.position,ae=Se.start*Ae,Ze=(Se.start+Se.count)*Ae;Ut!==null&&(ae=Math.max(ae,Ut.start*Ae),Ze=Math.min(Ze,(Ut.start+Ut.count)*Ae)),ue!==null?(ae=Math.max(ae,0),Ze=Math.min(Ze,ue.count)):jt!=null&&(ae=Math.max(ae,0),Ze=Math.min(Ze,jt.count));let cn=Ze-ae;if(cn<0||cn===1/0)return;we.setup(K,ht,fe,ct,ue);let Xn,Be=Yt;if(ue!==null&&(Xn=st.get(ue),Be=_e,Be.setIndex(Xn)),K.isMesh)ht.wireframe===!0?(ot.setLineWidth(ht.wireframeLinewidth*tt()),Be.setMode(L.LINES)):Be.setMode(L.TRIANGLES);else if(K.isLine){let ce=ht.linewidth;ce===void 0&&(ce=1),ot.setLineWidth(ce*tt()),K.isLineSegments?Be.setMode(L.LINES):K.isLineLoop?Be.setMode(L.LINE_LOOP):Be.setMode(L.LINE_STRIP)}else K.isPoints?Be.setMode(L.POINTS):K.isSprite&&Be.setMode(L.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Be.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(dt.get("WEBGL_multi_draw"))Be.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let ce=K._multiDrawStarts,dn=K._multiDrawCounts,He=K._multiDrawCount,Ai=ue?st.get(ue).bytesPerElement:1,Ds=Vt.get(ht).currentProgram.getUniforms();for(let ci=0;ci<He;ci++)Ds.setValue(L,"_gl_DrawID",ci),Be.render(ce[ci]/Ai,dn[ci])}else if(K.isInstancedMesh)Be.renderInstances(ae,cn,K.count);else if(ct.isInstancedBufferGeometry){let ce=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,dn=Math.min(ct.instanceCount,ce);Be.renderInstances(ae,cn,dn)}else Be.render(ae,cn)};function me(P,nt,ct){P.transparent===!0&&P.side===Mn&&P.forceSinglePass===!1?(P.side=Bn,P.needsUpdate=!0,Xe(P,nt,ct),P.side=lr,P.needsUpdate=!0,Xe(P,nt,ct),P.side=Mn):Xe(P,nt,ct)}this.compile=function(P,nt,ct=null){ct===null&&(ct=P),p=ye.get(ct),p.init(nt),v.push(p),ct.traverseVisible(function(K){K.isLight&&K.layers.test(nt.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),P!==ct&&P.traverseVisible(function(K){K.isLight&&K.layers.test(nt.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),p.setupLights();let ht=new Set;return P.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Ut=K.material;if(Ut)if(Array.isArray(Ut))for(let ie=0;ie<Ut.length;ie++){let fe=Ut[ie];me(fe,ct,K),ht.add(fe)}else me(Ut,ct,K),ht.add(Ut)}),v.pop(),p=null,ht},this.compileAsync=function(P,nt,ct=null){let ht=this.compile(P,nt,ct);return new Promise(K=>{function Ut(){if(ht.forEach(function(ie){Vt.get(ie).currentProgram.isReady()&&ht.delete(ie)}),ht.size===0){K(P);return}setTimeout(Ut,10)}dt.get("KHR_parallel_shader_compile")!==null?Ut():setTimeout(Ut,10)})};let wi=null;function os(P){wi&&wi(P)}function lo(){Ls.stop()}function pl(){Ls.start()}let Ls=new R0;Ls.setAnimationLoop(os),typeof self<"u"&&Ls.setContext(self),this.setAnimationLoop=function(P){wi=P,ut.setAnimationLoop(P),P===null?Ls.stop():Ls.start()},ut.addEventListener("sessionstart",lo),ut.addEventListener("sessionend",pl),this.render=function(P,nt){if(nt!==void 0&&nt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),nt.parent===null&&nt.matrixWorldAutoUpdate===!0&&nt.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(nt),nt=ut.getCamera()),P.isScene===!0&&P.onBeforeRender(y,P,nt,z),p=ye.get(P,v.length),p.init(nt),v.push(p),mt.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),et.setFromProjectionMatrix(mt),Ct=this.localClippingEnabled,_t=At.init(this.clippingPlanes,Ct),m=Wt.get(P,M.length),m.init(),M.push(m),ut.enabled===!0&&ut.isPresenting===!0){let Ut=y.xr.getDepthSensingMesh();Ut!==null&&da(Ut,nt,-1/0,y.sortObjects)}da(P,nt,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(Z,xt),Y=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,Y&&zt.addToRenderList(m,P),this.info.render.frame++,_t===!0&&At.beginShadows();let ct=p.state.shadowsArray;Rt.render(ct,P,nt),_t===!0&&At.endShadows(),this.info.autoReset===!0&&this.info.reset();let ht=m.opaque,K=m.transmissive;if(p.setupLights(),nt.isArrayCamera){let Ut=nt.cameras;if(K.length>0)for(let ie=0,fe=Ut.length;ie<fe;ie++){let ue=Ut[ie];ml(ht,K,P,ue)}Y&&zt.render(P);for(let ie=0,fe=Ut.length;ie<fe;ie++){let ue=Ut[ie];fa(m,P,ue,ue.viewport)}}else K.length>0&&ml(ht,K,P,nt),Y&&zt.render(P),fa(m,P,nt);z!==null&&(F.updateMultisampleRenderTarget(z),F.updateRenderTargetMipmap(z)),P.isScene===!0&&P.onAfterRender(y,P,nt),we.resetDefaultState(),T=-1,E=null,v.pop(),v.length>0?(p=v[v.length-1],_t===!0&&At.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function da(P,nt,ct,ht){if(P.visible===!1)return;if(P.layers.test(nt.layers)){if(P.isGroup)ct=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(nt);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||et.intersectsSprite(P)){ht&&Q.setFromMatrixPosition(P.matrixWorld).applyMatrix4(mt);let ie=yt.update(P),fe=P.material;fe.visible&&m.push(P,ie,fe,ct,Q.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||et.intersectsObject(P))){let ie=yt.update(P),fe=P.material;if(ht&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Q.copy(P.boundingSphere.center)):(ie.boundingSphere===null&&ie.computeBoundingSphere(),Q.copy(ie.boundingSphere.center)),Q.applyMatrix4(P.matrixWorld).applyMatrix4(mt)),Array.isArray(fe)){let ue=ie.groups;for(let Ae=0,Se=ue.length;Ae<Se;Ae++){let jt=ue[Ae],ae=fe[jt.materialIndex];ae&&ae.visible&&m.push(P,ie,ae,ct,Q.z,jt)}}else fe.visible&&m.push(P,ie,fe,ct,Q.z,null)}}let Ut=P.children;for(let ie=0,fe=Ut.length;ie<fe;ie++)da(Ut[ie],nt,ct,ht)}function fa(P,nt,ct,ht){let K=P.opaque,Ut=P.transmissive,ie=P.transparent;p.setupLightsView(ct),_t===!0&&At.setGlobalState(y.clippingPlanes,ct),ht&&ot.viewport(H.copy(ht)),K.length>0&&co(K,nt,ct),Ut.length>0&&co(Ut,nt,ct),ie.length>0&&co(ie,nt,ct),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function ml(P,nt,ct,ht){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ht.id]===void 0&&(p.state.transmissionRenderTarget[ht.id]=new Cn(1,1,{generateMipmaps:!0,type:dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float")?Zn:ds,minFilter:zr,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ve.workingColorSpace}));let Ut=p.state.transmissionRenderTarget[ht.id],ie=ht.viewport||H;Ut.setSize(ie.z,ie.w);let fe=y.getRenderTarget();y.setRenderTarget(Ut),y.getClearColor(k),V=y.getClearAlpha(),V<1&&y.setClearColor(16777215,.5),y.clear(),Y&&zt.render(ct);let ue=y.toneMapping;y.toneMapping=or;let Ae=ht.viewport;if(ht.viewport!==void 0&&(ht.viewport=void 0),p.setupLightsView(ht),_t===!0&&At.setGlobalState(y.clippingPlanes,ht),co(P,ct,ht),F.updateMultisampleRenderTarget(Ut),F.updateRenderTargetMipmap(Ut),dt.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let jt=0,ae=nt.length;jt<ae;jt++){let Ze=nt[jt],cn=Ze.object,Xn=Ze.geometry,Be=Ze.material,ce=Ze.group;if(Be.side===Mn&&cn.layers.test(ht.layers)){let dn=Be.side;Be.side=Bn,Be.needsUpdate=!0,gl(cn,ct,ht,Xn,Be,ce),Be.side=dn,Be.needsUpdate=!0,Se=!0}}Se===!0&&(F.updateMultisampleRenderTarget(Ut),F.updateRenderTargetMipmap(Ut))}y.setRenderTarget(fe),y.setClearColor(k,V),Ae!==void 0&&(ht.viewport=Ae),y.toneMapping=ue}function co(P,nt,ct){let ht=nt.isScene===!0?nt.overrideMaterial:null;for(let K=0,Ut=P.length;K<Ut;K++){let ie=P[K],fe=ie.object,ue=ie.geometry,Ae=ht===null?ie.material:ht,Se=ie.group;fe.layers.test(ct.layers)&&gl(fe,nt,ct,ue,Ae,Se)}}function gl(P,nt,ct,ht,K,Ut){P.onBeforeRender(y,nt,ct,ht,K,Ut),P.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),K.onBeforeRender(y,nt,ct,ht,P,Ut),K.transparent===!0&&K.side===Mn&&K.forceSinglePass===!1?(K.side=Bn,K.needsUpdate=!0,y.renderBufferDirect(ct,nt,ht,K,P,Ut),K.side=lr,K.needsUpdate=!0,y.renderBufferDirect(ct,nt,ht,K,P,Ut),K.side=Mn):y.renderBufferDirect(ct,nt,ht,K,P,Ut),P.onAfterRender(y,nt,ct,ht,K,Ut)}function Xe(P,nt,ct){nt.isScene!==!0&&(nt=Mt);let ht=Vt.get(P),K=p.state.lights,Ut=p.state.shadowsArray,ie=K.state.version,fe=qt.getParameters(P,K.state,Ut,nt,ct),ue=qt.getProgramCacheKey(fe),Ae=ht.programs;ht.environment=P.isMeshStandardMaterial?nt.environment:null,ht.fog=nt.fog,ht.envMap=(P.isMeshStandardMaterial?q:A).get(P.envMap||ht.environment),ht.envMapRotation=ht.environment!==null&&P.envMap===null?nt.environmentRotation:P.envMapRotation,Ae===void 0&&(P.addEventListener("dispose",Ce),Ae=new Map,ht.programs=Ae);let Se=Ae.get(ue);if(Se!==void 0){if(ht.currentProgram===Se&&ht.lightsStateVersion===ie)return pa(P,fe),Se}else fe.uniforms=qt.getUniforms(P),P.onBeforeCompile(fe,y),Se=qt.acquireProgram(fe,ue),Ae.set(ue,Se),ht.uniforms=fe.uniforms;let jt=ht.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(jt.clippingPlanes=At.uniform),pa(P,fe),ht.needsLights=xh(P),ht.lightsStateVersion=ie,ht.needsLights&&(jt.ambientLightColor.value=K.state.ambient,jt.lightProbe.value=K.state.probe,jt.directionalLights.value=K.state.directional,jt.directionalLightShadows.value=K.state.directionalShadow,jt.spotLights.value=K.state.spot,jt.spotLightShadows.value=K.state.spotShadow,jt.rectAreaLights.value=K.state.rectArea,jt.ltc_1.value=K.state.rectAreaLTC1,jt.ltc_2.value=K.state.rectAreaLTC2,jt.pointLights.value=K.state.point,jt.pointLightShadows.value=K.state.pointShadow,jt.hemisphereLights.value=K.state.hemi,jt.directionalShadowMap.value=K.state.directionalShadowMap,jt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,jt.spotShadowMap.value=K.state.spotShadowMap,jt.spotLightMatrix.value=K.state.spotLightMatrix,jt.spotLightMap.value=K.state.spotLightMap,jt.pointShadowMap.value=K.state.pointShadowMap,jt.pointShadowMatrix.value=K.state.pointShadowMatrix),ht.currentProgram=Se,ht.uniformsList=null,Se}function xl(P){if(P.uniformsList===null){let nt=P.currentProgram.getUniforms();P.uniformsList=zo.seqWithValue(nt.seq,P.uniforms)}return P.uniformsList}function pa(P,nt){let ct=Vt.get(P);ct.outputColorSpace=nt.outputColorSpace,ct.batching=nt.batching,ct.batchingColor=nt.batchingColor,ct.instancing=nt.instancing,ct.instancingColor=nt.instancingColor,ct.instancingMorph=nt.instancingMorph,ct.skinning=nt.skinning,ct.morphTargets=nt.morphTargets,ct.morphNormals=nt.morphNormals,ct.morphColors=nt.morphColors,ct.morphTargetsCount=nt.morphTargetsCount,ct.numClippingPlanes=nt.numClippingPlanes,ct.numIntersection=nt.numClipIntersection,ct.vertexAlphas=nt.vertexAlphas,ct.vertexTangents=nt.vertexTangents,ct.toneMapping=nt.toneMapping}function gh(P,nt,ct,ht,K){nt.isScene!==!0&&(nt=Mt),F.resetTextureUnits();let Ut=nt.fog,ie=ht.isMeshStandardMaterial?nt.environment:null,fe=z===null?y.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:jo,ue=(ht.isMeshStandardMaterial?q:A).get(ht.envMap||ie),Ae=ht.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,Se=!!ct.attributes.tangent&&(!!ht.normalMap||ht.anisotropy>0),jt=!!ct.morphAttributes.position,ae=!!ct.morphAttributes.normal,Ze=!!ct.morphAttributes.color,cn=or;ht.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(cn=y.toneMapping);let Xn=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,Be=Xn!==void 0?Xn.length:0,ce=Vt.get(ht),dn=p.state.lights;if(_t===!0&&(Ct===!0||P!==E)){let Ge=P===E&&ht.id===T;At.setState(ht,P,Ge)}let He=!1;ht.version===ce.__version?(ce.needsLights&&ce.lightsStateVersion!==dn.state.version||ce.outputColorSpace!==fe||K.isBatchedMesh&&ce.batching===!1||!K.isBatchedMesh&&ce.batching===!0||K.isBatchedMesh&&ce.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&ce.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&ce.instancing===!1||!K.isInstancedMesh&&ce.instancing===!0||K.isSkinnedMesh&&ce.skinning===!1||!K.isSkinnedMesh&&ce.skinning===!0||K.isInstancedMesh&&ce.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&ce.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&ce.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&ce.instancingMorph===!1&&K.morphTexture!==null||ce.envMap!==ue||ht.fog===!0&&ce.fog!==Ut||ce.numClippingPlanes!==void 0&&(ce.numClippingPlanes!==At.numPlanes||ce.numIntersection!==At.numIntersection)||ce.vertexAlphas!==Ae||ce.vertexTangents!==Se||ce.morphTargets!==jt||ce.morphNormals!==ae||ce.morphColors!==Ze||ce.toneMapping!==cn||ce.morphTargetsCount!==Be)&&(He=!0):(He=!0,ce.__version=ht.version);let Ai=ce.currentProgram;He===!0&&(Ai=Xe(ht,nt,K));let Ds=!1,ci=!1,yi=!1,sn=Ai.getUniforms(),Hi=ce.uniforms;if(ot.useProgram(Ai.program)&&(Ds=!0,ci=!0,yi=!0),ht.id!==T&&(T=ht.id,ci=!0),Ds||E!==P){ot.buffers.depth.getReversed()?(bt.copy(P.projectionMatrix),Jg(bt),Kg(bt),sn.setValue(L,"projectionMatrix",bt)):sn.setValue(L,"projectionMatrix",P.projectionMatrix),sn.setValue(L,"viewMatrix",P.matrixWorldInverse);let Gi=sn.map.cameraPosition;Gi!==void 0&&Gi.setValue(L,j.setFromMatrixPosition(P.matrixWorld)),Lt.logarithmicDepthBuffer&&sn.setValue(L,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ht.isMeshPhongMaterial||ht.isMeshToonMaterial||ht.isMeshLambertMaterial||ht.isMeshBasicMaterial||ht.isMeshStandardMaterial||ht.isShaderMaterial)&&sn.setValue(L,"isOrthographic",P.isOrthographicCamera===!0),E!==P&&(E=P,ci=!0,yi=!0)}if(K.isSkinnedMesh){sn.setOptional(L,K,"bindMatrix"),sn.setOptional(L,K,"bindMatrixInverse");let Ge=K.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),sn.setValue(L,"boneTexture",Ge.boneTexture,F))}K.isBatchedMesh&&(sn.setOptional(L,K,"batchingTexture"),sn.setValue(L,"batchingTexture",K._matricesTexture,F),sn.setOptional(L,K,"batchingIdTexture"),sn.setValue(L,"batchingIdTexture",K._indirectTexture,F),sn.setOptional(L,K,"batchingColorTexture"),K._colorsTexture!==null&&sn.setValue(L,"batchingColorTexture",K._colorsTexture,F));let wr=ct.morphAttributes;if((wr.position!==void 0||wr.normal!==void 0||wr.color!==void 0)&&Qt.update(K,ct,Ai),(ci||ce.receiveShadow!==K.receiveShadow)&&(ce.receiveShadow=K.receiveShadow,sn.setValue(L,"receiveShadow",K.receiveShadow)),ht.isMeshGouraudMaterial&&ht.envMap!==null&&(Hi.envMap.value=ue,Hi.flipEnvMap.value=ue.isCubeTexture&&ue.isRenderTargetTexture===!1?-1:1),ht.isMeshStandardMaterial&&ht.envMap===null&&nt.environment!==null&&(Hi.envMapIntensity.value=nt.environmentIntensity),ci&&(sn.setValue(L,"toneMappingExposure",y.toneMappingExposure),ce.needsLights&&yl(Hi,yi),Ut&&ht.fog===!0&&Dt.refreshFogUniforms(Hi,Ut),Dt.refreshMaterialUniforms(Hi,ht,I,X,p.state.transmissionRenderTarget[P.id]),zo.upload(L,xl(ce),Hi,F)),ht.isShaderMaterial&&ht.uniformsNeedUpdate===!0&&(zo.upload(L,xl(ce),Hi,F),ht.uniformsNeedUpdate=!1),ht.isSpriteMaterial&&sn.setValue(L,"center",K.center),sn.setValue(L,"modelViewMatrix",K.modelViewMatrix),sn.setValue(L,"normalMatrix",K.normalMatrix),sn.setValue(L,"modelMatrix",K.matrixWorld),ht.isShaderMaterial||ht.isRawShaderMaterial){let Ge=ht.uniformsGroups;for(let Gi=0,vi=Ge.length;Gi<vi;Gi++){let vl=Ge[Gi];$.update(vl,Ai),$.bind(vl,Ai)}}return Ai}function yl(P,nt){P.ambientLightColor.needsUpdate=nt,P.lightProbe.needsUpdate=nt,P.directionalLights.needsUpdate=nt,P.directionalLightShadows.needsUpdate=nt,P.pointLights.needsUpdate=nt,P.pointLightShadows.needsUpdate=nt,P.spotLights.needsUpdate=nt,P.spotLightShadows.needsUpdate=nt,P.rectAreaLights.needsUpdate=nt,P.hemisphereLights.needsUpdate=nt}function xh(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(P,nt,ct){Vt.get(P.texture).__webglTexture=nt,Vt.get(P.depthTexture).__webglTexture=ct;let ht=Vt.get(P);ht.__hasExternalTextures=!0,ht.__autoAllocateDepthBuffer=ct===void 0,ht.__autoAllocateDepthBuffer||dt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ht.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,nt){let ct=Vt.get(P);ct.__webglFramebuffer=nt,ct.__useDefaultFramebuffer=nt===void 0},this.setRenderTarget=function(P,nt=0,ct=0){z=P,S=nt,N=ct;let ht=!0,K=null,Ut=!1,ie=!1;if(P){let ue=Vt.get(P);if(ue.__useDefaultFramebuffer!==void 0)ot.bindFramebuffer(L.FRAMEBUFFER,null),ht=!1;else if(ue.__webglFramebuffer===void 0)F.setupRenderTarget(P);else if(ue.__hasExternalTextures)F.rebindTextures(P,Vt.get(P.texture).__webglTexture,Vt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let jt=P.depthTexture;if(ue.__boundDepthTexture!==jt){if(jt!==null&&Vt.has(jt)&&(P.width!==jt.image.width||P.height!==jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(P)}}let Ae=P.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(ie=!0);let Se=Vt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Se[nt])?K=Se[nt][ct]:K=Se[nt],Ut=!0):P.samples>0&&F.useMultisampledRTT(P)===!1?K=Vt.get(P).__webglMultisampledFramebuffer:Array.isArray(Se)?K=Se[ct]:K=Se,H.copy(P.viewport),B.copy(P.scissor),w=P.scissorTest}else H.copy(at).multiplyScalar(I).floor(),B.copy(wt).multiplyScalar(I).floor(),w=oe;if(ot.bindFramebuffer(L.FRAMEBUFFER,K)&&ht&&ot.drawBuffers(P,K),ot.viewport(H),ot.scissor(B),ot.setScissorTest(w),Ut){let ue=Vt.get(P.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+nt,ue.__webglTexture,ct)}else if(ie){let ue=Vt.get(P.texture),Ae=nt||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,ue.__webglTexture,ct||0,Ae)}T=-1},this.readRenderTargetPixels=function(P,nt,ct,ht,K,Ut,ie){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let fe=Vt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&ie!==void 0&&(fe=fe[ie]),fe){ot.bindFramebuffer(L.FRAMEBUFFER,fe);try{let ue=P.texture,Ae=ue.format,Se=ue.type;if(!Lt.textureFormatReadable(Ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Lt.textureTypeReadable(Se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}nt>=0&&nt<=P.width-ht&&ct>=0&&ct<=P.height-K&&L.readPixels(nt,ct,ht,K,ge.convert(Ae),ge.convert(Se),Ut)}finally{let ue=z!==null?Vt.get(z).__webglFramebuffer:null;ot.bindFramebuffer(L.FRAMEBUFFER,ue)}}},this.readRenderTargetPixelsAsync=async function(P,nt,ct,ht,K,Ut,ie){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let fe=Vt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&ie!==void 0&&(fe=fe[ie]),fe){let ue=P.texture,Ae=ue.format,Se=ue.type;if(!Lt.textureFormatReadable(Ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Lt.textureTypeReadable(Se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(nt>=0&&nt<=P.width-ht&&ct>=0&&ct<=P.height-K){ot.bindFramebuffer(L.FRAMEBUFFER,fe);let jt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,jt),L.bufferData(L.PIXEL_PACK_BUFFER,Ut.byteLength,L.STREAM_READ),L.readPixels(nt,ct,ht,K,ge.convert(Ae),ge.convert(Se),0);let ae=z!==null?Vt.get(z).__webglFramebuffer:null;ot.bindFramebuffer(L.FRAMEBUFFER,ae);let Ze=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Zg(L,Ze,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,jt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Ut),L.deleteBuffer(jt),L.deleteSync(Ze),Ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,nt=null,ct=0){P.isTexture!==!0&&(Ia("WebGLRenderer: copyFramebufferToTexture function signature has changed."),nt=arguments[0]||null,P=arguments[1]);let ht=Math.pow(2,-ct),K=Math.floor(P.image.width*ht),Ut=Math.floor(P.image.height*ht),ie=nt!==null?nt.x:0,fe=nt!==null?nt.y:0;F.setTexture2D(P,0),L.copyTexSubImage2D(L.TEXTURE_2D,ct,0,0,ie,fe,K,Ut),ot.unbindTexture()},this.copyTextureToTexture=function(P,nt,ct=null,ht=null,K=0){P.isTexture!==!0&&(Ia("WebGLRenderer: copyTextureToTexture function signature has changed."),ht=arguments[0]||null,P=arguments[1],nt=arguments[2],K=arguments[3]||0,ct=null);let Ut,ie,fe,ue,Ae,Se,jt,ae,Ze,cn=P.isCompressedTexture?P.mipmaps[K]:P.image;ct!==null?(Ut=ct.max.x-ct.min.x,ie=ct.max.y-ct.min.y,fe=ct.isBox3?ct.max.z-ct.min.z:1,ue=ct.min.x,Ae=ct.min.y,Se=ct.isBox3?ct.min.z:0):(Ut=cn.width,ie=cn.height,fe=cn.depth||1,ue=0,Ae=0,Se=0),ht!==null?(jt=ht.x,ae=ht.y,Ze=ht.z):(jt=0,ae=0,Ze=0);let Xn=ge.convert(nt.format),Be=ge.convert(nt.type),ce;nt.isData3DTexture?(F.setTexture3D(nt,0),ce=L.TEXTURE_3D):nt.isDataArrayTexture||nt.isCompressedArrayTexture?(F.setTexture2DArray(nt,0),ce=L.TEXTURE_2D_ARRAY):(F.setTexture2D(nt,0),ce=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,nt.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,nt.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,nt.unpackAlignment);let dn=L.getParameter(L.UNPACK_ROW_LENGTH),He=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Ai=L.getParameter(L.UNPACK_SKIP_PIXELS),Ds=L.getParameter(L.UNPACK_SKIP_ROWS),ci=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,cn.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,cn.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ue),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ae),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Se);let yi=P.isDataArrayTexture||P.isData3DTexture,sn=nt.isDataArrayTexture||nt.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){let Hi=Vt.get(P),wr=Vt.get(nt),Ge=Vt.get(Hi.__renderTarget),Gi=Vt.get(wr.__renderTarget);ot.bindFramebuffer(L.READ_FRAMEBUFFER,Ge.__webglFramebuffer),ot.bindFramebuffer(L.DRAW_FRAMEBUFFER,Gi.__webglFramebuffer);for(let vi=0;vi<fe;vi++)yi&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Vt.get(P).__webglTexture,K,Se+vi),P.isDepthTexture?(sn&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Vt.get(nt).__webglTexture,K,Ze+vi),L.blitFramebuffer(ue,Ae,Ut,ie,jt,ae,Ut,ie,L.DEPTH_BUFFER_BIT,L.NEAREST)):sn?L.copyTexSubImage3D(ce,K,jt,ae,Ze+vi,ue,Ae,Ut,ie):L.copyTexSubImage2D(ce,K,jt,ae,Ze+vi,ue,Ae,Ut,ie);ot.bindFramebuffer(L.READ_FRAMEBUFFER,null),ot.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else sn?P.isDataTexture||P.isData3DTexture?L.texSubImage3D(ce,K,jt,ae,Ze,Ut,ie,fe,Xn,Be,cn.data):nt.isCompressedArrayTexture?L.compressedTexSubImage3D(ce,K,jt,ae,Ze,Ut,ie,fe,Xn,cn.data):L.texSubImage3D(ce,K,jt,ae,Ze,Ut,ie,fe,Xn,Be,cn):P.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,K,jt,ae,Ut,ie,Xn,Be,cn.data):P.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,K,jt,ae,cn.width,cn.height,Xn,cn.data):L.texSubImage2D(L.TEXTURE_2D,K,jt,ae,Ut,ie,Xn,Be,cn);L.pixelStorei(L.UNPACK_ROW_LENGTH,dn),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,He),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ai),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ds),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ci),K===0&&nt.generateMipmaps&&L.generateMipmap(ce),ot.unbindTexture()},this.copyTextureToTexture3D=function(P,nt,ct=null,ht=null,K=0){return P.isTexture!==!0&&(Ia("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ct=arguments[0]||null,ht=arguments[1]||null,P=arguments[2],nt=arguments[3],K=arguments[4]||0),Ia('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,nt,ct,ht,K)},this.initRenderTarget=function(P){Vt.get(P).__webglFramebuffer===void 0&&F.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?F.setTextureCube(P,0):P.isData3DTexture?F.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?F.setTexture2DArray(P,0):F.setTexture2D(P,0),ot.unbindTexture()},this.resetState=function(){S=0,N=0,z=null,ot.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ve._getUnpackColorSpace()}};var Mc=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Zt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},fr=class extends Pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},bc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Zu,this.updateRanges=[],this.version=0,this.uuid=Vs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},hi=new U,Ba=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)hi.fromBufferAttribute(this,e),hi.applyMatrix4(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)hi.fromBufferAttribute(this,e),hi.applyNormalMatrix(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)hi.fromBufferAttribute(this,e),hi.transformDirection(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=bs(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=rn(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=rn(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=rn(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=rn(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=rn(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=bs(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=bs(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=bs(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=bs(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=rn(e,this.array),i=rn(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=rn(e,this.array),i=rn(i,this.array),s=rn(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=rn(e,this.array),i=rn(i,this.array),s=rn(s,this.array),r=rn(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new $n(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Di=class extends Ts{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ro,Ta=new U,Co=new U,Po=new U,Io=new Et,wa=new Et,D0=new Ne,Jl=new U,Aa=new U,Kl=new U,Jp=new Et,su=new Et,Kp=new Et,$i=class extends Pn{constructor(t=new Di){if(super(),this.isSprite=!0,this.type="Sprite",Ro===void 0){Ro=new pn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new bc(e,5);Ro.setIndex([0,1,2,0,2,3]),Ro.setAttribute("position",new Ba(i,3,0,!1)),Ro.setAttribute("uv",new Ba(i,2,3,!1))}this.geometry=Ro,this.material=t,this.center=new Et(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Co.setFromMatrixScale(this.matrixWorld),D0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Po.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Co.multiplyScalar(-Po.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;jl(Jl.set(-.5,-.5,0),Po,o,Co,s,r),jl(Aa.set(.5,-.5,0),Po,o,Co,s,r),jl(Kl.set(.5,.5,0),Po,o,Co,s,r),Jp.set(0,0),su.set(1,0),Kp.set(1,1);let a=t.ray.intersectTriangle(Jl,Aa,Kl,!1,Ta);if(a===null&&(jl(Aa.set(-.5,.5,0),Po,o,Co,s,r),su.set(0,1),a=t.ray.intersectTriangle(Jl,Kl,Aa,!1,Ta),a===null))return;let l=t.ray.origin.distanceTo(Ta);l<t.near||l>t.far||e.push({distance:l,point:Ta.clone(),uv:rr.getInterpolation(Ta,Jl,Aa,Kl,Jp,su,Kp,new Et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function jl(n,t,e,i,s,r){Io.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(wa.x=r*Io.x-s*Io.y,wa.y=s*Io.x+r*Io.y):wa.copy(Io),n.copy(t),n.x+=wa.x,n.y+=wa.y,n.applyMatrix4(D0)}var Hr=class extends _i{constructor(t=null,e=1,i=1,s,r,o,a,l,c=ni,h=ni,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ha=class extends $n{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Lo=new Ne,jp=new Ne,Ql=[],Qp=new Xs,W_=new Ne,Ra=new rt,Ca=new dr,Ga=class extends rt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ha(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,W_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Xs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Lo),Qp.copy(t.boundingBox).applyMatrix4(Lo),this.boundingBox.union(Qp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new dr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Lo),Ca.copy(t.boundingSphere).applyMatrix4(Lo),this.boundingSphere.union(Ca)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ra.geometry=this.geometry,Ra.material=this.material,Ra.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ca.copy(this.boundingSphere),Ca.applyMatrix4(i),t.ray.intersectsSphere(Ca)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Lo),jp.multiplyMatrices(i,Lo),Ra.matrixWorld=jp,Ra.raycast(t,Ql);for(let o=0,a=Ql.length;o<a;o++){let l=Ql[o];l.instanceId=r,l.object=this,e.push(l)}Ql.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ha(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Hr(new Float32Array(s*this.count),s,this.count,Wd,Ss));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Va=class extends Ts{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},t0=new Ne,dd=new ka,tc=new dr,ec=new U,Ec=class extends Pn{constructor(t=new pn,e=new Va){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),tc.copy(i.boundingSphere),tc.applyMatrix4(s),tc.radius+=r,t.ray.intersectsSphere(tc)===!1)return;t0.copy(s).invert(),dd.copy(t.ray).applyMatrix4(t0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,x=f;g<x;g++){let m=c.getX(g);ec.fromBufferAttribute(u,m),e0(ec,m,l,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,x=f;g<x;g++)ec.fromBufferAttribute(u,g),e0(ec,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function e0(n,t,e,i,s,r,o){let a=dd.distanceSqToPoint(n);if(a<e){let l=new U;dd.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var qo=class extends _i{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Zi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Et:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new U,s=[],r=[],o=[],a=new U,l=new Ne;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Yn(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Yn(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Gr=class extends Zi{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Et){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},fd=class extends Gr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Jd(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var nc=new U,ru=new Jd,ou=new Jd,au=new Jd,di=class extends Zi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new U){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(nc.subVectors(s[0],s[1]).add(s[0]),c=nc);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(nc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=nc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),ru.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),ou.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),au.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(ru.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),ou.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),au.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(ru.calc(l),ou.calc(l),au.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function n0(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function X_(n,t){let e=1-n;return e*e*t}function q_(n,t){return 2*(1-n)*n*t}function Y_(n,t){return n*n*t}function Ua(n,t,e,i){return X_(n,t)+q_(n,e)+Y_(n,i)}function $_(n,t){let e=1-n;return e*e*e*t}function Z_(n,t){let e=1-n;return 3*e*e*n*t}function J_(n,t){return 3*(1-n)*n*n*t}function K_(n,t){return n*n*n*t}function Na(n,t,e,i,s){return $_(n,t)+Z_(n,e)+J_(n,i)+K_(n,s)}var Sc=class extends Zi{constructor(t=new Et,e=new Et,i=new Et,s=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Et){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Na(t,s.x,r.x,o.x,a.x),Na(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},pd=class extends Zi{constructor(t=new U,e=new U,i=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new U){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Na(t,s.x,r.x,o.x,a.x),Na(t,s.y,r.y,o.y,a.y),Na(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Tc=class extends Zi{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},md=class extends Zi{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wc=class extends Zi{constructor(t=new Et,e=new Et,i=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Et){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ua(t,s.x,r.x,o.x),Ua(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ac=class extends Zi{constructor(t=new U,e=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new U){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ua(t,s.x,r.x,o.x),Ua(t,s.y,r.y,o.y),Ua(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rc=class extends Zi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(n0(a,l.x,c.x,h.x,u.x),n0(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Et().fromArray(s))}return this}},Cc=Object.freeze({__proto__:null,ArcCurve:fd,CatmullRomCurve3:di,CubicBezierCurve:Sc,CubicBezierCurve3:pd,EllipseCurve:Gr,LineCurve:Tc,LineCurve3:md,QuadraticBezierCurve:wc,QuadraticBezierCurve3:Ac,SplineCurve:Rc}),gd=class extends Zi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Cc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Cc[s.type]().fromJSON(s))}return this}},Vr=class extends gd{constructor(t){super(),this.type="Path",this.currentPoint=new Et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Tc(this.currentPoint.clone(),new Et(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new wc(this.currentPoint.clone(),new Et(t,e),new Et(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Sc(this.currentPoint.clone(),new Et(t,e),new Et(i,s),new Et(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Rc(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new Gr(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},bi=class n extends pn{constructor(t=[new Et(0,-.5),new Et(.5,0),new Et(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Yn(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new U,d=new Et,f=new U,g=new U,x=new U,m=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let M=0;M<=e;M++){let v=i+M*h*s,y=Math.sin(v),O=Math.cos(v);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*y,u.y=t[S].y,u.z=t[S].x*O,o.push(u.x,u.y,u.z),d.x=M/e,d.y=S/(t.length-1),a.push(d.x,d.y);let N=l[3*S+0]*y,z=l[3*S+1],T=l[3*S+0]*O;c.push(N,z,T)}}for(let M=0;M<e;M++)for(let v=0;v<t.length-1;v++){let y=v+M*t.length,O=y,S=y+t.length,N=y+t.length+1,z=y+1;r.push(O,S,z),r.push(N,z,S)}this.setIndex(r),this.setAttribute("position",new Pe(o,3)),this.setAttribute("uv",new Pe(a,2)),this.setAttribute("normal",new Pe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Ei=class n extends pn{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new U,h=new Et;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Pe(o,3)),this.setAttribute("normal",new Pe(a,3)),this.setAttribute("uv",new Pe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},be=class n extends pn{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,x=[],m=i/2,p=0;M(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Pe(u,3)),this.setAttribute("normal",new Pe(d,3)),this.setAttribute("uv",new Pe(f,2));function M(){let y=new U,O=new U,S=0,N=(e-t)/i;for(let z=0;z<=r;z++){let T=[],E=z/r,H=E*(e-t)+t;for(let B=0;B<=s;B++){let w=B/s,k=w*l+a,V=Math.sin(k),G=Math.cos(k);O.x=H*V,O.y=-E*i+m,O.z=H*G,u.push(O.x,O.y,O.z),y.set(V,N,G).normalize(),d.push(y.x,y.y,y.z),f.push(w,1-E),T.push(g++)}x.push(T)}for(let z=0;z<s;z++)for(let T=0;T<r;T++){let E=x[T][z],H=x[T+1][z],B=x[T+1][z+1],w=x[T][z+1];(t>0||T!==0)&&(h.push(E,H,w),S+=3),(e>0||T!==r-1)&&(h.push(H,B,w),S+=3)}c.addGroup(p,S,0),p+=S}function v(y){let O=g,S=new Et,N=new U,z=0,T=y===!0?t:e,E=y===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,m*E,0),d.push(0,E,0),f.push(.5,.5),g++;let H=g;for(let B=0;B<=s;B++){let k=B/s*l+a,V=Math.cos(k),G=Math.sin(k);N.x=T*G,N.y=m*E,N.z=T*V,u.push(N.x,N.y,N.z),d.push(0,E,0),S.x=V*.5+.5,S.y=G*.5*E+.5,f.push(S.x,S.y),g++}for(let B=0;B<s;B++){let w=O+B,k=H+B;y===!0?h.push(k,k+1,w):h.push(k+1,k,w),z+=3}c.addGroup(p,z,y===!0?1:2),p+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fs=class n extends be{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Wa=class n extends pn{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Pe(r,3)),this.setAttribute("normal",new Pe(r.slice(),3)),this.setAttribute("uv",new Pe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let v=new U,y=new U,O=new U;for(let S=0;S<e.length;S+=3)f(e[S+0],v),f(e[S+1],y),f(e[S+2],O),l(v,y,O,M)}function l(M,v,y,O){let S=O+1,N=[];for(let z=0;z<=S;z++){N[z]=[];let T=M.clone().lerp(y,z/S),E=v.clone().lerp(y,z/S),H=S-z;for(let B=0;B<=H;B++)B===0&&z===S?N[z][B]=T:N[z][B]=T.clone().lerp(E,B/H)}for(let z=0;z<S;z++)for(let T=0;T<2*(S-z)-1;T++){let E=Math.floor(T/2);T%2===0?(d(N[z][E+1]),d(N[z+1][E]),d(N[z][E])):(d(N[z][E+1]),d(N[z+1][E+1]),d(N[z+1][E]))}}function c(M){let v=new U;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(M),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function h(){let M=new U;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];let y=m(M)/2/Math.PI+.5,O=p(M)/Math.PI+.5;o.push(y,1-O)}g(),u()}function u(){for(let M=0;M<o.length;M+=6){let v=o[M+0],y=o[M+2],O=o[M+4],S=Math.max(v,y,O),N=Math.min(v,y,O);S>.9&&N<.1&&(v<.2&&(o[M+0]+=1),y<.2&&(o[M+2]+=1),O<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,v){let y=M*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function g(){let M=new U,v=new U,y=new U,O=new U,S=new Et,N=new Et,z=new Et;for(let T=0,E=0;T<r.length;T+=9,E+=6){M.set(r[T+0],r[T+1],r[T+2]),v.set(r[T+3],r[T+4],r[T+5]),y.set(r[T+6],r[T+7],r[T+8]),S.set(o[E+0],o[E+1]),N.set(o[E+2],o[E+3]),z.set(o[E+4],o[E+5]),O.copy(M).add(v).add(y).divideScalar(3);let H=m(O);x(S,E+0,M,H),x(N,E+2,v,H),x(z,E+4,y,H)}}function x(M,v,y,O){O<0&&M.x===1&&(o[v]=M.x-1),y.x===0&&y.z===0&&(o[v]=O/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},Pc=class n extends Wa{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Ui=class extends Vr{constructor(t){super(t),this.uuid=Vs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Vr().fromJSON(s))}return this}},j_={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=U0(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,f;if(i&&(r=i2(n,t,r,e)),n.length>80*e){a=c=n[0],l=h=n[1];for(let g=e;g<s;g+=e)u=n[g],d=n[g+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return Xa(r,o,e,a,l,f,0),o}};function U0(n,t,e,i,s){let r,o;if(s===p2(n,t,e,i)>0)for(r=t;r<e;r+=i)o=i0(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=i0(r,n[r],n[r+1],o);return o&&Hc(o,o.next)&&(Ya(o),o=o.next),o}function Wr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Hc(e,e.next)||An(e.prev,e,e.next)===0)){if(Ya(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Xa(n,t,e,i,s,r,o){if(!n)return;!o&&r&&l2(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?t2(n,i,s,r):Q_(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),Ya(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=e2(Wr(n),t,e),Xa(n,t,e,i,s,r,2)):o===2&&n2(n,t,e,i,s,r):Xa(Wr(n),t,e,i,s,r,1);break}}}function Q_(n){let t=n.prev,e=n,i=n.next;if(An(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Uo(s,a,r,l,o,c,g.x,g.y)&&An(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function t2(n,t,e,i){let s=n.prev,r=n,o=n.next;if(An(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,x=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=xd(f,g,t,e,i),M=xd(x,m,t,e,i),v=n.prevZ,y=n.nextZ;for(;v&&v.z>=p&&y&&y.z<=M;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Uo(a,h,l,u,c,d,v.x,v.y)&&An(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Uo(a,h,l,u,c,d,y.x,y.y)&&An(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Uo(a,h,l,u,c,d,v.x,v.y)&&An(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=M;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Uo(a,h,l,u,c,d,y.x,y.y)&&An(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function e2(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!Hc(s,r)&&N0(s,i,i.next,r)&&qa(s,r)&&qa(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),Ya(i),Ya(i.next),i=n=r),i=i.next}while(i!==n);return Wr(i)}function n2(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&u2(o,a)){let l=O0(o,a);o=Wr(o,o.next),l=Wr(l,l.next),Xa(o,t,e,i,s,r,0),Xa(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function i2(n,t,e,i){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=U0(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(h2(c));for(s.sort(s2),r=0;r<s.length;r++)e=r2(s[r],e);return e}function s2(n,t){return n.x-t.x}function r2(n,t){let e=o2(n,t);if(!e)return t;let i=O0(e,n);return Wr(i,i.next),Wr(e,e.next)}function o2(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>i&&(i=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Uo(o<c?r:i,o,l,c,o<c?i:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),qa(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&a2(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function a2(n,t){return An(n.prev,n,t.prev)<0&&An(t.next,n,n.next)<0}function l2(n,t,e,i){let s=n;do s.z===0&&(s.z=xd(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,c2(s)}function c2(n){let t,e,i,s,r,o,a,l,c=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(o>1);return n}function xd(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function h2(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Uo(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function u2(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!d2(n,t)&&(qa(n,t)&&qa(t,n)&&f2(n,t)&&(An(n.prev,n,t.prev)||An(n,t.prev,t))||Hc(n,t)&&An(n.prev,n,n.next)>0&&An(t.prev,t,t.next)>0)}function An(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Hc(n,t){return n.x===t.x&&n.y===t.y}function N0(n,t,e,i){let s=sc(An(n,t,e)),r=sc(An(n,t,i)),o=sc(An(e,i,n)),a=sc(An(e,i,t));return!!(s!==r&&o!==a||s===0&&ic(n,e,t)||r===0&&ic(n,i,t)||o===0&&ic(e,n,i)||a===0&&ic(e,t,i))}function ic(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function sc(n){return n>0?1:n<0?-1:0}function d2(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&N0(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function qa(n,t){return An(n.prev,n,n.next)<0?An(n,t,n.next)>=0&&An(n,n.prev,t)>=0:An(n,t,n.prev)<0||An(n,n.next,t)<0}function f2(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function O0(n,t){let e=new yd(n.i,n.x,n.y),i=new yd(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function i0(n,t,e,i){let s=new yd(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ya(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function yd(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function p2(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var ar=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];s0(t),r0(i,t);let o=t.length;e.forEach(s0);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,r0(i,e[l]);let a=j_.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function s0(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function r0(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var ws=class n extends pn{constructor(t=new Ui([new Et(.5,.5),new Et(-.5,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Pe(s,3)),this.setAttribute("uv",new Pe(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:m2,v,y=!1,O,S,N,z;p&&(v=p.getSpacedPoints(h),y=!0,d=!1,O=p.computeFrenetFrames(h,!1),S=new U,N=new U,z=new U),d||(m=0,f=0,g=0,x=0);let T=a.extractPoints(c),E=T.shape,H=T.holes;if(!ar.isClockWise(E)){E=E.reverse();for(let Y=0,tt=H.length;Y<tt;Y++){let L=H[Y];ar.isClockWise(L)&&(H[Y]=L.reverse())}}let w=ar.triangulateShape(E,H),k=E;for(let Y=0,tt=H.length;Y<tt;Y++){let L=H[Y];E=E.concat(L)}function V(Y,tt,L){return tt||console.error("THREE.ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(tt,L)}let G=E.length,X=w.length;function I(Y,tt,L){let Tt,dt,Lt,ot=Y.x-tt.x,Kt=Y.y-tt.y,Vt=L.x-Y.x,F=L.y-Y.y,A=ot*ot+Kt*Kt,q=ot*F-Kt*Vt;if(Math.abs(q)>Number.EPSILON){let st=Math.sqrt(A),pt=Math.sqrt(Vt*Vt+F*F),yt=tt.x-Kt/st,qt=tt.y+ot/st,Dt=L.x-F/pt,Wt=L.y+Vt/pt,ye=((Dt-yt)*F-(Wt-qt)*Vt)/(ot*F-Kt*Vt);Tt=yt+ot*ye-Y.x,dt=qt+Kt*ye-Y.y;let At=Tt*Tt+dt*dt;if(At<=2)return new Et(Tt,dt);Lt=Math.sqrt(At/2)}else{let st=!1;ot>Number.EPSILON?Vt>Number.EPSILON&&(st=!0):ot<-Number.EPSILON?Vt<-Number.EPSILON&&(st=!0):Math.sign(Kt)===Math.sign(F)&&(st=!0),st?(Tt=-Kt,dt=ot,Lt=Math.sqrt(A)):(Tt=ot,dt=Kt,Lt=Math.sqrt(A/2))}return new Et(Tt/Lt,dt/Lt)}let Z=[];for(let Y=0,tt=k.length,L=tt-1,Tt=Y+1;Y<tt;Y++,L++,Tt++)L===tt&&(L=0),Tt===tt&&(Tt=0),Z[Y]=I(k[Y],k[L],k[Tt]);let xt=[],at,wt=Z.concat();for(let Y=0,tt=H.length;Y<tt;Y++){let L=H[Y];at=[];for(let Tt=0,dt=L.length,Lt=dt-1,ot=Tt+1;Tt<dt;Tt++,Lt++,ot++)Lt===dt&&(Lt=0),ot===dt&&(ot=0),at[Tt]=I(L[Tt],L[Lt],L[ot]);xt.push(at),wt=wt.concat(at)}for(let Y=0;Y<m;Y++){let tt=Y/m,L=f*Math.cos(tt*Math.PI/2),Tt=g*Math.sin(tt*Math.PI/2)+x;for(let dt=0,Lt=k.length;dt<Lt;dt++){let ot=V(k[dt],Z[dt],Tt);bt(ot.x,ot.y,-L)}for(let dt=0,Lt=H.length;dt<Lt;dt++){let ot=H[dt];at=xt[dt];for(let Kt=0,Vt=ot.length;Kt<Vt;Kt++){let F=V(ot[Kt],at[Kt],Tt);bt(F.x,F.y,-L)}}}let oe=g+x;for(let Y=0;Y<G;Y++){let tt=d?V(E[Y],wt[Y],oe):E[Y];y?(N.copy(O.normals[0]).multiplyScalar(tt.x),S.copy(O.binormals[0]).multiplyScalar(tt.y),z.copy(v[0]).add(N).add(S),bt(z.x,z.y,z.z)):bt(tt.x,tt.y,0)}for(let Y=1;Y<=h;Y++)for(let tt=0;tt<G;tt++){let L=d?V(E[tt],wt[tt],oe):E[tt];y?(N.copy(O.normals[Y]).multiplyScalar(L.x),S.copy(O.binormals[Y]).multiplyScalar(L.y),z.copy(v[Y]).add(N).add(S),bt(z.x,z.y,z.z)):bt(L.x,L.y,u/h*Y)}for(let Y=m-1;Y>=0;Y--){let tt=Y/m,L=f*Math.cos(tt*Math.PI/2),Tt=g*Math.sin(tt*Math.PI/2)+x;for(let dt=0,Lt=k.length;dt<Lt;dt++){let ot=V(k[dt],Z[dt],Tt);bt(ot.x,ot.y,u+L)}for(let dt=0,Lt=H.length;dt<Lt;dt++){let ot=H[dt];at=xt[dt];for(let Kt=0,Vt=ot.length;Kt<Vt;Kt++){let F=V(ot[Kt],at[Kt],Tt);y?bt(F.x,F.y+v[h-1].y,v[h-1].x+L):bt(F.x,F.y,u+L)}}}et(),_t();function et(){let Y=s.length/3;if(d){let tt=0,L=G*tt;for(let Tt=0;Tt<X;Tt++){let dt=w[Tt];mt(dt[2]+L,dt[1]+L,dt[0]+L)}tt=h+m*2,L=G*tt;for(let Tt=0;Tt<X;Tt++){let dt=w[Tt];mt(dt[0]+L,dt[1]+L,dt[2]+L)}}else{for(let tt=0;tt<X;tt++){let L=w[tt];mt(L[2],L[1],L[0])}for(let tt=0;tt<X;tt++){let L=w[tt];mt(L[0]+G*h,L[1]+G*h,L[2]+G*h)}}i.addGroup(Y,s.length/3-Y,0)}function _t(){let Y=s.length/3,tt=0;Ct(k,tt),tt+=k.length;for(let L=0,Tt=H.length;L<Tt;L++){let dt=H[L];Ct(dt,tt),tt+=dt.length}i.addGroup(Y,s.length/3-Y,1)}function Ct(Y,tt){let L=Y.length;for(;--L>=0;){let Tt=L,dt=L-1;dt<0&&(dt=Y.length-1);for(let Lt=0,ot=h+m*2;Lt<ot;Lt++){let Kt=G*Lt,Vt=G*(Lt+1),F=tt+Tt+Kt,A=tt+dt+Kt,q=tt+dt+Vt,st=tt+Tt+Vt;j(F,A,q,st)}}}function bt(Y,tt,L){l.push(Y),l.push(tt),l.push(L)}function mt(Y,tt,L){Q(Y),Q(tt),Q(L);let Tt=s.length/3,dt=M.generateTopUV(i,s,Tt-3,Tt-2,Tt-1);Mt(dt[0]),Mt(dt[1]),Mt(dt[2])}function j(Y,tt,L,Tt){Q(Y),Q(tt),Q(Tt),Q(tt),Q(L),Q(Tt);let dt=s.length/3,Lt=M.generateSideWallUV(i,s,dt-6,dt-3,dt-2,dt-1);Mt(Lt[0]),Mt(Lt[1]),Mt(Lt[3]),Mt(Lt[1]),Mt(Lt[2]),Mt(Lt[3])}function Q(Y){s.push(l[Y*3+0]),s.push(l[Y*3+1]),s.push(l[Y*3+2])}function Mt(Y){r.push(Y.x),r.push(Y.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return g2(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Cc[s.type]().fromJSON(s)),new n(i,t.options)}},m2={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new Et(r,o),new Et(a,l),new Et(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Et(o,1-l),new Et(c,1-u),new Et(d,1-g),new Et(x,1-p)]:[new Et(a,1-l),new Et(h,1-u),new Et(f,1-g),new Et(m,1-p)]}};function g2(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var pr=class n extends Wa{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Yo=class n extends Wa{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Ni=class n extends pn{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new U,g=new Et;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let p=r+m/i*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<s;x++){let m=x*(i+1);for(let p=0;p<i;p++){let M=p+m,v=M,y=M+i+1,O=M+i+2,S=M+1;a.push(v,y,S),a.push(y,O,S)}}this.setIndex(a),this.setAttribute("position",new Pe(l,3)),this.setAttribute("normal",new Pe(c,3)),this.setAttribute("uv",new Pe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},mr=class n extends pn{constructor(t=new Ui([new Et(0,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Pe(s,3)),this.setAttribute("normal",new Pe(r,3)),this.setAttribute("uv",new Pe(o,2));function c(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,g=d.holes;ar.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let M=g[m];ar.isClockWise(M)===!0&&(g[m]=M.reverse())}let x=ar.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let M=g[m];f=f.concat(M)}for(let m=0,p=f.length;m<p;m++){let M=f[m];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let m=0,p=x.length;m<p;m++){let M=x[m],v=M[0]+u,y=M[1]+u,O=M[2]+u;i.push(v,y,O),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return x2(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function x2(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var bn=class n extends pn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new U,d=new U,f=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let M=[],v=p/i,y=0;p===0&&o===0?y=.5/e:p===i&&l===Math.PI&&(y=-.5/e);for(let O=0;O<=e;O++){let S=O/e;u.x=-t*Math.cos(s+S*r)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(s+S*r)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(S+y,1-v),M.push(c++)}h.push(M)}for(let p=0;p<i;p++)for(let M=0;M<e;M++){let v=h[p][M+1],y=h[p][M],O=h[p+1][M],S=h[p+1][M+1];(p!==0||o>0)&&f.push(v,y,S),(p!==i-1||l<Math.PI)&&f.push(y,O,S)}this.setIndex(f),this.setAttribute("position",new Pe(g,3)),this.setAttribute("normal",new Pe(x,3)),this.setAttribute("uv",new Pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ke=class n extends pn{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new U,u=new U,d=new U;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){let x=g/s*r,m=f/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){let x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,M=(s+1)*f+g;o.push(x,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new Pe(a,3)),this.setAttribute("normal",new Pe(l,3)),this.setAttribute("uv",new Pe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var $a=class n extends pn{constructor(t=new Ac(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,l=new U,c=new Et,h=new U,u=[],d=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Pe(u,3)),this.setAttribute("normal",new Pe(d,3)),this.setAttribute("uv",new Pe(f,2));function x(){for(let v=0;v<e;v++)m(v);m(r===!1?e:0),M(),p()}function m(v){h=t.getPointAt(v/e,h);let y=o.normals[v],O=o.binormals[v];for(let S=0;S<=s;S++){let N=S/s*Math.PI*2,z=Math.sin(N),T=-Math.cos(N);l.x=T*y.x+z*O.x,l.y=T*y.y+z*O.y,l.z=T*y.z+z*O.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=e;v++)for(let y=1;y<=s;y++){let O=(s+1)*(v-1)+(y-1),S=(s+1)*v+(y-1),N=(s+1)*v+y,z=(s+1)*(v-1)+y;g.push(O,S,z),g.push(S,N,z)}}function M(){for(let v=0;v<=e;v++)for(let y=0;y<=s;y++)c.x=v/e,c.y=y/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Cc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Ic=class extends hn{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},un=class extends Ts{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$d,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},je=class extends un{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Et(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Yn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Lc=class extends Ts{static get type(){return"MeshNormalMaterial"}constructor(t){super(),this.isMeshNormalMaterial=!0,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$d,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}};function rc(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function y2(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var $o=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},vd=class extends $o{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ep,endingEnd:ep}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case np:r=t,a=2*e-i;break;case ip:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case np:o=t,l=2*i-e;break;case ip:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-e)/(s-e),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,M=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,v=(-1-f)*m+(1.5+f)*x+.5*g,y=f*m-f*x;for(let O=0;O!==a;++O)r[O]=p*o[h+O]+M*o[c+O]+v*o[l+O]+y*o[u+O];return r}},_d=class extends $o{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Md=class extends $o{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ps=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=rc(e,this.TimeBufferType),this.values=rc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:rc(t.times,Array),values:rc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Md(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _d(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new vd(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case uc:e=this.InterpolantFactoryMethodDiscrete;break;case $u:e=this.InterpolantFactoryMethodLinear;break;case Ch:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return uc;case this.InterpolantFactoryMethodLinear:return $u;case this.InterpolantFactoryMethodSmooth:return Ch}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&y2(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ch,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ps.prototype.TimeBufferType=Float32Array;ps.prototype.ValueBufferType=Float32Array;ps.prototype.DefaultInterpolation=$u;var Xr=class extends ps{constructor(t,e,i){super(t,e,i)}};Xr.prototype.ValueTypeName="bool";Xr.prototype.ValueBufferType=Array;Xr.prototype.DefaultInterpolation=uc;Xr.prototype.InterpolantFactoryMethodLinear=void 0;Xr.prototype.InterpolantFactoryMethodSmooth=void 0;var bd=class extends ps{};bd.prototype.ValueTypeName="color";var Ed=class extends ps{};Ed.prototype.ValueTypeName="number";var Sd=class extends $o{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Mi.slerpFlat(r,0,o,c-a,o,c,l);return r}},Dc=class extends ps{InterpolantFactoryMethodLinear(t){return new Sd(this.times,this.values,this.getValueSize(),t)}};Dc.prototype.ValueTypeName="quaternion";Dc.prototype.InterpolantFactoryMethodSmooth=void 0;var qr=class extends ps{constructor(t,e,i){super(t,e,i)}};qr.prototype.ValueTypeName="string";qr.prototype.ValueBufferType=Array;qr.prototype.DefaultInterpolation=uc;qr.prototype.InterpolantFactoryMethodLinear=void 0;qr.prototype.InterpolantFactoryMethodSmooth=void 0;var Td=class extends ps{};Td.prototype.ValueTypeName="vector";var wd=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},v2=new wd,Ad=class{constructor(t){this.manager=t!==void 0?t:v2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ad.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zo=class extends Pn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Jo=class extends Zo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},lu=new Ne,o0=new U,a0=new U,Za=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fa,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new Je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;o0.setFromMatrixPosition(t.matrixWorld),e.position.copy(o0),a0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(a0),e.updateMatrixWorld(),lu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lu),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(lu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Rd=class extends Za{constructor(){super(new Ln(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,i=fc*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Uc=class extends Zo{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.target=new Pn,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Rd}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},l0=new Ne,Pa=new U,cu=new U,Cd=class extends Za{constructor(){super(new Ln(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Et(4,2),this._viewportCount=6,this._viewports=[new Je(2,1,1,1),new Je(0,1,1,1),new Je(3,1,1,1),new Je(1,1,1,1),new Je(3,0,1,1),new Je(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Pa.setFromMatrixPosition(t.matrixWorld),i.position.copy(Pa),cu.copy(i.position),cu.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(cu),i.updateMatrixWorld(),s.makeTranslation(-Pa.x,-Pa.y,-Pa.z),l0.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(l0)}},qs=class extends Zo{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Cd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Pd=class extends Za{constructor(){super(new Vo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Yr=class extends Zo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.target=new Pn,this.shadow=new Pd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var gr=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=c0(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=c0();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function c0(){return performance.now()}var Kd="\\[\\]\\.:\\/",_2=new RegExp("["+Kd+"]","g"),jd="[^"+Kd+"]",M2="[^"+Kd.replace("\\.","")+"]",b2=/((?:WC+[\/:])*)/.source.replace("WC",jd),E2=/(WCOD+)?/.source.replace("WCOD",M2),S2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jd),T2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jd),w2=new RegExp("^"+b2+E2+S2+T2+"$"),A2=["material","materials","bones","map"],Id=class{constructor(t,e,i){let s=i||_n.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},_n=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_2,"")}static parseTrackName(t){let e=w2.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);A2.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_n.Composite=Id;_n.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_n.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_n.prototype.GetterByBindingType=[_n.prototype._getValue_direct,_n.prototype._getValue_array,_n.prototype._getValue_arrayElement,_n.prototype._getValue_toArray];_n.prototype.SetterByBindingTypeAndVersioning=[[_n.prototype._setValue_direct,_n.prototype._setValue_direct_setNeedsUpdate,_n.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_n.prototype._setValue_array,_n.prototype._setValue_array_setNeedsUpdate,_n.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_n.prototype._setValue_arrayElement,_n.prototype._setValue_arrayElement_setNeedsUpdate,_n.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_n.prototype._setValue_fromArray,_n.prototype._setValue_fromArray_setNeedsUpdate,_n.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var KM=new Float32Array(1);var h0=new Ne,Nc=class{constructor(t,e,i=0,s=1/0){this.ray=new ka(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new za,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return h0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(h0),this}intersectObject(t,e=!0,i=[]){return Ld(t,this,i,e),i.sort(u0),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Ld(t[s],this,i,e);return i.sort(u0),i}};function u0(n,t){return n.distance-t.distance}function Ld(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Ld(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Dd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Dd);var Ja=class extends fr{constructor(){super();let t=new Ye;t.deleteAttribute("uv");let e=new un({side:Bn}),i=new un,s=new qs(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new rt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new rt(t,i);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new rt(t,i);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new rt(t,i);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new rt(t,i);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new rt(t,i);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new rt(t,i);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let d=new rt(t,ta(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let f=new rt(t,ta(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let g=new rt(t,ta(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let x=new rt(t,ta(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let m=new rt(t,ta(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let p=new rt(t,ta(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function ta(n){let t=new xe;return t.color.setScalar(n),t}var xr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var fi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},R2=new Vo(-1,1,1,-1,0,1),Qd=class extends pn{constructor(){super(),this.setAttribute("position",new Pe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Pe([0,2,0,0,2,0],2))}},C2=new Qd,As=class{constructor(t){this._mesh=new rt(C2,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,R2)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var ea=class extends fi{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof hn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ri.clone(t.uniforms),this.material=new hn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new As(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ka=class extends fi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Vc=class extends fi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Wc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new Et);this._width=i.width,this._height=i.height,e=new Cn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Zn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ea(xr),this.copyPass.material.blending=Hn,this.clock=new gr}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ka!==void 0&&(o instanceof Ka?i=!0:o instanceof Vc&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Et);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Xc=class extends fi{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Zt}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var k0={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Zt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var na=class n extends fi{constructor(t,e,i,s){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new Et(t.x,t.y):new Et(256,256),this.clearColor=new Zt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Cn(r,o,{type:Zn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new Cn(r,o,{type:Zn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new Cn(r,o,{type:Zn});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=k0;this.highPassUniforms=ri.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new hn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Et(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=xr;this.copyUniforms=ri.clone(h.uniforms),this.blendMaterial=new hn({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Kn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Zt,this.oldClearAlpha=1,this.basic=new xe,this.fsQuad=new As(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Et(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){let e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new hn({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Et(.5,.5)},direction:{value:new Et(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new hn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};na.BlurDirectionX=new Et(1,0);na.BlurDirectionY=new Et(0,1);var z0={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var qc=class extends fi{constructor(){super();let t=z0;this.uniforms=ri.clone(t.uniforms),this.material=new Ic({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new As(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Ve.getTransfer(this._outputColorSpace)===Qe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Od?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===kd?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===zd?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===$r?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Fd?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Bd&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var ja=new U;function Ji(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;ja.copy(t),ja[i]=0,ja.normalize();let c=.5*o/(o+a),h=1-ja.angleTo(n)/l;return Math.sign(ja[e])===1?h*c:a/(o+a)+c+c*(1-h)}var jn=class extends Ye{constructor(t=1,e=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new U,l=new U,c=new U(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=h.length/6,g=new U,x=.5/s;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*r,h[m+1]=c.y*Math.sign(a.y)+l.y*r,h[m+2]=c.z*Math.sign(a.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/f)){case 0:g.set(1,0,0),d[p+0]=Ji(g,l,"z","y",r,i),d[p+1]=1-Ji(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),d[p+0]=1-Ji(g,l,"z","y",r,i),d[p+1]=1-Ji(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),d[p+0]=1-Ji(g,l,"x","z",r,t),d[p+1]=Ji(g,l,"z","x",r,i);break;case 3:g.set(0,-1,0),d[p+0]=1-Ji(g,l,"x","z",r,t),d[p+1]=1-Ji(g,l,"z","x",r,i);break;case 4:g.set(0,0,1),d[p+0]=1-Ji(g,l,"x","y",r,t),d[p+1]=1-Ji(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),d[p+0]=Ji(g,l,"x","y",r,t),d[p+1]=1-Ji(g,l,"y","x",r,e);break}}};var Qa={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Et},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Ne},cameraProjectionMatrixInverse:{value:new Ne},cameraWorldMatrix:{value:new Ne},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new U(-1,-1,-1)},sceneBoxMax:{value:new U(1,1,1)}},vertexShader:`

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
		}`},tl={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},Yc={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function F0(n=5){let t=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),e=P2(t),i=e.length,s=new Uint8Array(i*4);for(let o=0;o<i;++o){let a=e[o],l=2*Math.PI*a/i,c=new U(Math.cos(l),Math.sin(l),0).normalize();s[o*4]=(c.x*.5+.5)*255,s[o*4+1]=(c.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new Hr(s,t,t);return r.wrapS=ii,r.wrapT=ii,r.needsUpdate=!0,r}function P2(n){let t=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),e=t*t,i=Array(e).fill(0),s=Math.floor(t/2),r=t-1;for(let o=1;o<=e;){if(s===-1&&r===t?(r=t-2,s=0):(r===t&&(r=0),s<0&&(s=t-1)),i[s*t+r]!==0){r-=2,s++;continue}else i[s*t+r]=o++;r++,s--}return i}var el={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:tf(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Et},cameraProjectionMatrixInverse:{value:new Ne},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function tf(n,t,e){let i=I2(n,t,e),s="vec3[SAMPLES](";for(let r=0;r<n;r++){let o=i[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<n-1?",":")"}`}return s}function I2(n,t,e){let i=[];for(let s=0;s<n;s++){let r=2*Math.PI*t*s/n,o=Math.pow(s/(n-1),e);i.push(new U(Math.cos(r),Math.sin(r),o))}return i}var $c=class{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(t,e,i){return t[0]*e+t[1]*i}dot3(t,e,i,s){return t[0]*e+t[1]*i+t[2]*s}dot4(t,e,i,s,r){return t[0]*e+t[1]*i+t[2]*s+t[3]*r}noise(t,e){let i,s,r,o=.5*(Math.sqrt(3)-1),a=(t+e)*o,l=Math.floor(t+a),c=Math.floor(e+a),h=(3-Math.sqrt(3))/6,u=(l+c)*h,d=l-u,f=c-u,g=t-d,x=e-f,m,p;g>x?(m=1,p=0):(m=0,p=1);let M=g-m+h,v=x-p+h,y=g-1+2*h,O=x-1+2*h,S=l&255,N=c&255,z=this.perm[S+this.perm[N]]%12,T=this.perm[S+m+this.perm[N+p]]%12,E=this.perm[S+1+this.perm[N+1]]%12,H=.5-g*g-x*x;H<0?i=0:(H*=H,i=H*H*this.dot(this.grad3[z],g,x));let B=.5-M*M-v*v;B<0?s=0:(B*=B,s=B*B*this.dot(this.grad3[T],M,v));let w=.5-y*y-O*O;return w<0?r=0:(w*=w,r=w*w*this.dot(this.grad3[E],y,O)),70*(i+s+r)}noise3d(t,e,i){let s,r,o,a,c=(t+e+i)*.3333333333333333,h=Math.floor(t+c),u=Math.floor(e+c),d=Math.floor(i+c),f=1/6,g=(h+u+d)*f,x=h-g,m=u-g,p=d-g,M=t-x,v=e-m,y=i-p,O,S,N,z,T,E;M>=v?v>=y?(O=1,S=0,N=0,z=1,T=1,E=0):M>=y?(O=1,S=0,N=0,z=1,T=0,E=1):(O=0,S=0,N=1,z=1,T=0,E=1):v<y?(O=0,S=0,N=1,z=0,T=1,E=1):M<y?(O=0,S=1,N=0,z=0,T=1,E=1):(O=0,S=1,N=0,z=1,T=1,E=0);let H=M-O+f,B=v-S+f,w=y-N+f,k=M-z+2*f,V=v-T+2*f,G=y-E+2*f,X=M-1+3*f,I=v-1+3*f,Z=y-1+3*f,xt=h&255,at=u&255,wt=d&255,oe=this.perm[xt+this.perm[at+this.perm[wt]]]%12,et=this.perm[xt+O+this.perm[at+S+this.perm[wt+N]]]%12,_t=this.perm[xt+z+this.perm[at+T+this.perm[wt+E]]]%12,Ct=this.perm[xt+1+this.perm[at+1+this.perm[wt+1]]]%12,bt=.6-M*M-v*v-y*y;bt<0?s=0:(bt*=bt,s=bt*bt*this.dot3(this.grad3[oe],M,v,y));let mt=.6-H*H-B*B-w*w;mt<0?r=0:(mt*=mt,r=mt*mt*this.dot3(this.grad3[et],H,B,w));let j=.6-k*k-V*V-G*G;j<0?o=0:(j*=j,o=j*j*this.dot3(this.grad3[_t],k,V,G));let Q=.6-X*X-I*I-Z*Z;return Q<0?a=0:(Q*=Q,a=Q*Q*this.dot3(this.grad3[Ct],X,I,Z)),32*(s+r+o+a)}noise4d(t,e,i,s){let r=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,h,u,d,f,g,x=(t+e+i+s)*l,m=Math.floor(t+x),p=Math.floor(e+x),M=Math.floor(i+x),v=Math.floor(s+x),y=(m+p+M+v)*c,O=m-y,S=p-y,N=M-y,z=v-y,T=t-O,E=e-S,H=i-N,B=s-z,w=T>E?32:0,k=T>H?16:0,V=E>H?8:0,G=T>B?4:0,X=E>B?2:0,I=H>B?1:0,Z=w+k+V+G+X+I,xt=o[Z][0]>=3?1:0,at=o[Z][1]>=3?1:0,wt=o[Z][2]>=3?1:0,oe=o[Z][3]>=3?1:0,et=o[Z][0]>=2?1:0,_t=o[Z][1]>=2?1:0,Ct=o[Z][2]>=2?1:0,bt=o[Z][3]>=2?1:0,mt=o[Z][0]>=1?1:0,j=o[Z][1]>=1?1:0,Q=o[Z][2]>=1?1:0,Mt=o[Z][3]>=1?1:0,Y=T-xt+c,tt=E-at+c,L=H-wt+c,Tt=B-oe+c,dt=T-et+2*c,Lt=E-_t+2*c,ot=H-Ct+2*c,Kt=B-bt+2*c,Vt=T-mt+3*c,F=E-j+3*c,A=H-Q+3*c,q=B-Mt+3*c,st=T-1+4*c,pt=E-1+4*c,yt=H-1+4*c,qt=B-1+4*c,Dt=m&255,Wt=p&255,ye=M&255,At=v&255,Rt=a[Dt+a[Wt+a[ye+a[At]]]]%32,zt=a[Dt+xt+a[Wt+at+a[ye+wt+a[At+oe]]]]%32,Qt=a[Dt+et+a[Wt+_t+a[ye+Ct+a[At+bt]]]]%32,Yt=a[Dt+mt+a[Wt+j+a[ye+Q+a[At+Mt]]]]%32,_e=a[Dt+1+a[Wt+1+a[ye+1+a[At+1]]]]%32,ge=.6-T*T-E*E-H*H-B*B;ge<0?h=0:(ge*=ge,h=ge*ge*this.dot4(r[Rt],T,E,H,B));let we=.6-Y*Y-tt*tt-L*L-Tt*Tt;we<0?u=0:(we*=we,u=we*we*this.dot4(r[zt],Y,tt,L,Tt));let $=.6-dt*dt-Lt*Lt-ot*ot-Kt*Kt;$<0?d=0:($*=$,d=$*$*this.dot4(r[Qt],dt,Lt,ot,Kt));let Xt=.6-Vt*Vt-F*F-A*A-q*q;Xt<0?f=0:(Xt*=Xt,f=Xt*Xt*this.dot4(r[Yt],Vt,F,A,q));let ut=.6-st*st-pt*pt-yt*yt-qt*qt;return ut<0?g=0:(ut*=ut,g=ut*ut*this.dot4(r[_e],st,pt,yt,qt)),27*(h+u+d+f+g)}};var nl=class n extends fi{constructor(t,e,i,s,r,o,a){super(),this.width=i!==void 0?i:512,this.height=s!==void 0?s:512,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=F0(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new Cn(this.width,this.height,{type:Zn}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new hn({defines:Object.assign({},Qa.defines),uniforms:ri.clone(Qa.uniforms),vertexShader:Qa.vertexShader,fragmentShader:Qa.fragmentShader,blending:Hn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Lc,this.normalMaterial.blending=Hn,this.pdMaterial=new hn({defines:Object.assign({},el.defines),uniforms:ri.clone(el.uniforms),vertexShader:el.vertexShader,fragmentShader:el.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new hn({defines:Object.assign({},tl.defines),uniforms:ri.clone(tl.uniforms),vertexShader:tl.vertexShader,fragmentShader:tl.fragmentShader,blending:Hn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new hn({uniforms:ri.clone(xr.uniforms),vertexShader:xr.vertexShader,fragmentShader:xr.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:kc,blendDst:Ko,blendEquation:Yi,blendSrcAlpha:Oc,blendDstAlpha:Ko,blendEquationAlpha:Yi}),this.blendMaterial=new hn({uniforms:ri.clone(Yc.uniforms),vertexShader:Yc.vertexShader,fragmentShader:Yc.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Nd,blendSrc:kc,blendDst:Ko,blendEquation:Yi,blendSrcAlpha:Oc,blendDstAlpha:Ko,blendEquationAlpha:Yi}),this.fsQuad=new As(null),this.originalClearColor=new Zt,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){t!==void 0?(this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1):(this.depthTexture=new Wo,this.depthTexture.format=hr,this.depthTexture.type=cr,this.normalRenderTarget=new Cn(this.width,this.height,{minFilter:ni,magFilter:ni,type:Zn,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let i=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=tf(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,i){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case n.OUTPUT.Off:break;case n.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=Hn,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case n.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Hn,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case n.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Hn,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case n.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case n.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Hn,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case n.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=Hn,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(t,e,i,s,r){t.getClearColor(this.originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.fsQuad.material=e,this.fsQuad.render(t),t.autoClear=a,t.setClearColor(this.originalClearColor),t.setClearAlpha(o)}renderOverride(t,e,i,s,r){t.getClearColor(this.originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,s=e.clearColor||s,r=e.clearAlpha||r,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=a,t.setClearColor(this.originalClearColor),t.setClearAlpha(o)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(i){e.set(i,i.visible),(i.isPoints||i.isLine)&&(i.visible=!1)})}restoreVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(i){let s=e.get(i);i.visible=s}),e.clear()}generateNoise(t=64){let e=new $c,i=t*t*4,s=new Uint8Array(i);for(let o=0;o<t;o++)for(let a=0;a<t;a++){let l=o,c=a;s[(o*t+a)*4]=(e.noise(l,c)*.5+.5)*255,s[(o*t+a)*4+1]=(e.noise(l+t,c)*.5+.5)*255,s[(o*t+a)*4+2]=(e.noise(l,c+t)*.5+.5)*255,s[(o*t+a)*4+3]=(e.noise(l+t,c+t)*.5+.5)*255}let r=new Hr(s,t,t,Li,ds);return r.wrapS=ii,r.wrapT=ii,r.needsUpdate=!0,r}};nl.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};function ef(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new pn,c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=B0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let g=B0(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function B0(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new $n(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){let x=h.getComponent(d,g);a.setComponent(d+u,g,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var il=class n extends rt{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new Ln;let i=this,s=e.color!==void 0?new Zt(e.color):new Zt(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,l=e.shader||n.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,h=new us,u=new U,d=new U,f=new U,g=new Ne,x=new U(0,0,-1),m=new Je,p=new U,M=new U,v=new Je,y=new Ne,O=this.camera,S=new Cn(r,o,{samples:c,type:Zn}),N=new hn({name:l.name!==void 0?l.name:"unspecified",uniforms:ri.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});N.uniforms.tDiffuse.value=S.texture,N.uniforms.color.value=s,N.uniforms.textureMatrix.value=y,this.material=N,this.onBeforeRender=function(z,T,E){if(d.setFromMatrixPosition(i.matrixWorld),f.setFromMatrixPosition(E.matrixWorld),g.extractRotation(i.matrixWorld),u.set(0,0,1),u.applyMatrix4(g),p.subVectors(d,f),p.dot(u)>0)return;p.reflect(u).negate(),p.add(d),g.extractRotation(E.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(f),M.subVectors(d,x),M.reflect(u).negate(),M.add(d),O.position.copy(p),O.up.set(0,1,0),O.up.applyMatrix4(g),O.up.reflect(u),O.lookAt(M),O.far=E.far,O.updateMatrixWorld(),O.projectionMatrix.copy(E.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(O.projectionMatrix),y.multiply(O.matrixWorldInverse),y.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(O.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let H=O.projectionMatrix;v.x=(Math.sign(m.x)+H.elements[8])/H.elements[0],v.y=(Math.sign(m.y)+H.elements[9])/H.elements[5],v.z=-1,v.w=(1+H.elements[10])/H.elements[14],m.multiplyScalar(2/m.dot(v)),H.elements[2]=m.x,H.elements[6]=m.y,H.elements[10]=m.z+1-a,H.elements[14]=m.w,i.visible=!1;let B=z.getRenderTarget(),w=z.xr.enabled,k=z.shadowMap.autoUpdate;z.xr.enabled=!1,z.shadowMap.autoUpdate=!1,z.setRenderTarget(S),z.state.buffers.depth.setMask(!0),z.autoClear===!1&&z.clear(),z.render(T,O),z.xr.enabled=w,z.shadowMap.autoUpdate=k,z.setRenderTarget(B);let V=E.viewport;V!==void 0&&z.state.viewport(V),i.visible=!0},this.getRenderTarget=function(){return S},this.dispose=function(){S.dispose(),i.material.dispose()}}};il.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var H0="pl_chips";var se=(n,t,e)=>{let i=document.createElement(n);return t&&(i.className=t),e!=null&&(i.textContent=e),i},oi=n=>n.toLocaleString("en-GB"),Zr=["seven","bar","cherry","bell","crown","diamond","lemon","shoe"],nf=[1,3,5,4,2,2,5,3],G0={seven:250,diamond:100,crown:60,bar:40,bell:25,shoe:20,lemon:12,cherry:12},V0={seven:"Seven",bar:"Bar",cherry:"Cherry",bell:"Bell",crown:"Crown",diamond:"Diamond",lemon:"Lemon",shoe:"Horseshoe"};function Zc(n,t,e){let i=e/100;if(n.save(),n.lineJoin="round",n.textAlign="center",n.textBaseline="middle",t==="seven"){n.font=`900 ${78*i}px Georgia, serif`,n.lineWidth=7*i,n.strokeStyle="#3a0a0a",n.strokeText("7",0,4*i);let s=n.createLinearGradient(0,-40*i,0,40*i);s.addColorStop(0,"#ff6a5a"),s.addColorStop(1,"#a50f1c"),n.fillStyle=s,n.fillText("7",0,4*i)}if(t==="bar"&&(n.fillStyle="#111",n.strokeStyle="#d6b16a",n.lineWidth=4*i,n.beginPath(),n.roundRect(-40*i,-20*i,80*i,40*i,6*i),n.fill(),n.stroke(),n.fillStyle="#f3e7cf",n.font=`800 ${28*i}px Inter, sans-serif`,n.fillText("BAR",0,2*i)),t==="cherry"&&(n.strokeStyle="#2f6a22",n.lineWidth=5*i,n.beginPath(),n.moveTo(-14*i,14*i),n.quadraticCurveTo(-6*i,-26*i,14*i,-34*i),n.moveTo(16*i,12*i),n.quadraticCurveTo(14*i,-14*i,14*i,-34*i),n.stroke(),[[-16,22],[17,20]].forEach(([s,r])=>{let o=n.createRadialGradient((s-5)*i,(r-6)*i,2*i,s*i,r*i,17*i);o.addColorStop(0,"#ff8a8a"),o.addColorStop(1,"#a00c18"),n.fillStyle=o,n.beginPath(),n.arc(s*i,r*i,16*i,0,7),n.fill()})),t==="bell"){let s=n.createLinearGradient(-30*i,0,30*i,0);s.addColorStop(0,"#9a6a1a"),s.addColorStop(.45,"#ffe08a"),s.addColorStop(1,"#a8741c"),n.fillStyle=s,n.beginPath(),n.moveTo(0,-36*i),n.bezierCurveTo(24*i,-36*i,22*i,4*i,34*i,22*i),n.lineTo(-34*i,22*i),n.bezierCurveTo(-22*i,4*i,-24*i,-36*i,0,-36*i),n.fill(),n.fillStyle="#7a5210",n.beginPath(),n.arc(0,28*i,8*i,0,7),n.fill()}if(t==="crown"){let s=n.createLinearGradient(0,-30*i,0,30*i);s.addColorStop(0,"#ffe7a0"),s.addColorStop(1,"#b8862a"),n.fillStyle=s,n.beginPath(),n.moveTo(-36*i,24*i),n.lineTo(-38*i,-18*i),n.lineTo(-18*i,2*i),n.lineTo(0,-30*i),n.lineTo(18*i,2*i),n.lineTo(38*i,-18*i),n.lineTo(36*i,24*i),n.closePath(),n.fill(),n.fillStyle="#b0121e",[-20,0,20].forEach(r=>{n.beginPath(),n.arc(r*i,14*i,5*i,0,7),n.fill()})}if(t==="diamond"&&(n.fillStyle="#7fd6ff",n.beginPath(),n.moveTo(-34*i,-10*i),n.lineTo(-18*i,-28*i),n.lineTo(18*i,-28*i),n.lineTo(34*i,-10*i),n.lineTo(0,34*i),n.closePath(),n.fill(),n.strokeStyle="rgba(255,255,255,.75)",n.lineWidth=2.5*i,n.beginPath(),n.moveTo(-34*i,-10*i),n.lineTo(34*i,-10*i),n.moveTo(-12*i,-28*i),n.lineTo(-8*i,-10*i),n.lineTo(0,34*i),n.moveTo(12*i,-28*i),n.lineTo(8*i,-10*i),n.lineTo(0,34*i),n.stroke()),t==="lemon"){let s=n.createRadialGradient(-8*i,-8*i,4*i,0,0,36*i);s.addColorStop(0,"#fff7a8"),s.addColorStop(1,"#d9b414"),n.fillStyle=s,n.beginPath(),n.ellipse(0,0,36*i,26*i,-.25,0,7),n.fill(),n.fillStyle="#d9b414",n.beginPath(),n.ellipse(34*i,-9*i,7*i,5*i,-.25,0,7),n.fill()}if(t==="shoe"){n.strokeStyle="#c9ced6",n.lineWidth=13*i,n.lineCap="round",n.beginPath(),n.arc(0,-4*i,26*i,Math.PI*.82,Math.PI*2.18,!1),n.stroke(),n.fillStyle="#4a4f58";for(let s=0;s<7;s++){let r=Math.PI*.9+s/6*Math.PI*1.2;n.beginPath(),n.arc(Math.cos(r)*26*i,-4*i+Math.sin(r)*26*i,2.2*i,0,7),n.fill()}}n.restore()}function W0(n,t,e={}){let i=(B,...w)=>{try{e[B]&&e[B](...w)}catch(k){console.warn(k)}},s=B=>new Promise(w=>setTimeout(w,B)),r=()=>n.classList.contains("cz-dock"),o=+(localStorage.getItem(H0)||1e4);o>=0||(o=1e4);let a=()=>{try{localStorage.setItem(H0,String(o))}catch{}u.textContent=oi(o),d.hidden=o>=100};n.textContent="";let l=se("div","cz-head"),c=se("div","cz-title");c.append(se("small",null,"THE SMOKERS' LOUNGE"),se("b",null,"Paragi Casino"));let h=se("div","cz-bal");h.append(se("small",null,"PLAY CHIPS"));let u=se("b");h.append(u);let d=se("button","cz-btn ghost","Top up to 10,000");d.type="button",d.addEventListener("click",()=>{o=1e4,a()});let f=se("button","cz-x","Stand up \xD7");f.type="button",f.addEventListener("click",t),l.append(c,h,d,f);let g=se("div","cz-tabs"),x=se("div","cz-body"),m=se("p","cz-note","Play chips only, just for fun. No real money, nothing leaves this browser.");n.append(l,g,x,m);let p={blackjack:T,roulette:E,slots:H},M=null,v=B=>{M=B,g.querySelectorAll("button").forEach(w=>w.classList.toggle("on",w.dataset.k===B)),x.textContent="",p[B](x)};[["blackjack","\u2660 Blackjack"],["roulette","\u25C9 Roulette"],["slots","\u2756 Slots"]].forEach(([B,w])=>{let k=se("button","cz-tab",w);k.type="button",k.dataset.k=B,k.addEventListener("click",()=>v(B)),g.append(k)});let y=[100,500,1e3,5e3],O=B=>B>=1e3?B/1e3+"k":String(B),S=B=>B>=5e3?5e3:B>=1e3?1e3:B>=500?500:100;function N(B,w,k){let V=se("div","cz-bet"),G=100,X=se("b","cz-betv");V.append(se("small",null,"ON THE TABLE"),X);let I=se("div","cz-rack");y.forEach(et=>{let _t=se("button","cz-chip",O(et));_t.type="button",_t.dataset.v=et,_t.setAttribute("aria-label","Chip "+oi(et)+": drag onto the table, or tap to pick"),I.append(_t),wt(_t,et)});let Z=se("button","cz-btn ghost sm","Clear bets");Z.type="button",Z.addEventListener("click",()=>k());let xt=se("small","cz-tip","Drag a chip onto the table");V.append(I,Z,xt);let at=et=>{G=et,I.querySelectorAll(".cz-chip").forEach(_t=>_t.classList.toggle("on",+_t.dataset.v===et))};at(100);function wt(et,_t){et.addEventListener("pointerdown",Ct=>{if(Ct.button>0)return;Ct.preventDefault();let bt=Ct.clientX,mt=Ct.clientY,j=null,Q=null,Mt=tt=>{if(!j&&Math.hypot(tt.clientX-bt,tt.clientY-mt)<6)return;j||(j=se("div","cz-chip cz-ghost",O(_t)),j.dataset.v=_t,document.body.append(j),n.classList.add("dragging")),j.style.transform=`translate(${tt.clientX-26}px, ${tt.clientY-26}px)`;let L=n.getBoundingClientRect();tt.clientY<L.top+60?n.scrollTop-=14:tt.clientY>L.bottom-60&&(n.scrollTop+=14);let Tt=document.elementFromPoint(tt.clientX,tt.clientY),dt=Tt&&Tt.closest("[data-drop]");dt!==Q&&(Q&&Q.classList.remove("hot"),Q=dt,Q&&Q.classList.add("hot"))},Y=tt=>{if(window.removeEventListener("pointermove",Mt),window.removeEventListener("pointerup",Y),window.removeEventListener("pointercancel",Y),n.classList.remove("dragging"),Q&&Q.classList.remove("hot"),!j){at(_t);return}j.remove(),Q&&tt.type==="pointerup"&&w(Q.dataset.drop,_t)};window.addEventListener("pointermove",Mt),window.addEventListener("pointerup",Y),window.addEventListener("pointercancel",Y)})}let oe=()=>{X.textContent=oi(B())};return oe(),{el:V,sel:()=>G,refresh:oe}}function z(B,w){let k=B.querySelector(".cz-stack");if(!w){k&&k.remove();return}k||(k=se("span","cz-stack"),B.append(k)),k.textContent="";let V=w,G=0,X=[];[5e3,1e3,500,100].forEach(Z=>{for(;V>=Z&&G<6;)X.push(Z),V-=Z,G++}),X.reverse().forEach((Z,xt)=>{let at=se("i","cz-mini");at.dataset.v=S(Z),at.style.setProperty("--k",xt),k.append(at)});let I=se("b",null,w>=1e3?(w/1e3).toFixed(w%1e3?1:0)+"k":String(w));k.append(I)}function T(B){let w=["\u2660","\u2665","\u2666","\u2663"],k=["A","2","3","4","5","6","7","8","9","10","J","Q","K"],V=[],G=[],X=[],I=0,Z=!1,xt=!1,at=!1,wt=!0,oe=()=>r()?620:300,et=()=>{V=[];for(let Rt=0;Rt<6;Rt++)for(let zt of w)for(let Qt of k)V.push({r:Qt,s:zt});for(let Rt=V.length-1;Rt>0;Rt--){let zt=Math.floor(Math.random()*(Rt+1));[V[Rt],V[zt]]=[V[zt],V[Rt]]}},_t=()=>(V.length<60&&et(),V.pop()),Ct=Rt=>{let zt=0,Qt=0;for(Rt.forEach(Yt=>{zt+=Yt.r==="A"?11:"JQK".includes(Yt.r)?10:+Yt.r,Yt.r==="A"&&Qt++});zt>21&&Qt;)zt-=10,Qt--;return zt},bt=se("div","cz-felt bj"),mt=se("div","cz-row"),j=se("div","cz-row"),Q=se("div","cz-lab"),Mt=se("div","cz-lab"),Y=se("div","cz-msg","Drag chips onto the betting spot, then deal."),tt=se("div","cz-spot");tt.dataset.drop="bj",tt.append(se("small",null,"BET HERE")),bt.append(Q,mt,Y,j,Mt,tt);let L=0,Tt=Rt=>{if(Z||at){Y.textContent="Wait for this hand to finish.";return}if(L+Rt>o){Y.textContent="Not enough chips for that.";return}L+=Rt,z(tt,L),i("bjBet",L),dt.refresh(),(!X.length||!Z)&&(Y.textContent="Bet "+oi(L)+". Deal when ready.")};tt.addEventListener("click",()=>Tt(dt.sel()));let dt=N(()=>Z?I:L,(Rt,zt)=>Tt(zt),()=>{Z||at||(L=0,z(tt,0),i("bjBet",0),dt.refresh(),Y.textContent="Drag chips onto the betting spot, then deal.")}),Lt=se("div","cz-act"),ot=(Rt,zt,Qt)=>{let Yt=se("button","cz-btn "+(Qt||""),Rt);return Yt.type="button",Yt.addEventListener("click",zt),Lt.append(Yt),Yt},Kt=ot("Deal",yt,"gold"),Vt=ot("Hit",qt),F=ot("Stand",Wt),A=ot("Double down",Dt);B.append(bt,dt.el,Lt);let q=(Rt,zt)=>{let Qt=se("div","cz-card"+(zt?" back":"")+(Rt&&(Rt.s==="\u2665"||Rt.s==="\u2666")?" red":""));return zt||Qt.append(se("i",null,Rt.r),se("b",null,Rt.s),se("em",null,Rt.r)),Qt};function st(Rt){mt.textContent="",j.textContent="",G.forEach((zt,Qt)=>mt.append(q(zt,!wt&&Qt===1))),X.forEach(zt=>j.append(q(zt))),Q.textContent=G.length?"DEALER "+Ct(wt?G:[G[0]]):"DEALER",Mt.textContent=X.length?"YOU "+Ct(X)+(I?" \xB7 BET "+oi(I):""):"YOU",dt.refresh(),Kt.disabled=Z||at,Vt.disabled=F.disabled=!Z||at,A.disabled=!Z||at||X.length!==2||o<I}async function pt(Rt,zt){let Qt=_t();return(Rt==="d"?G:X).push(Qt),i("bjCard",Rt,Qt,!!zt),st(),await s(oe()),Qt}async function yt(){if(at)return;if(L>o&&(L=0,z(tt,0)),I=L,I<=0){Y.textContent=o<100?"Out of chips. Top up to keep playing.":"Drag a chip onto the betting spot first.";return}o-=I,a(),xt=!1,G=[],X=[],Z=!0,at=!0,wt=!1,Y.textContent="Dealing\u2026",Y.className="cz-msg",i("bjClear"),i("bjBet",I),st(),await s(r()?700:0),await pt("p"),await pt("d"),await pt("p"),await pt("d",!0),at=!1;let Rt=Ct(X)===21,zt=Ct(G)===21;if(Rt||zt){Z=!1,wt=!0,i("bjReveal",G[1]),await s(oe()),Rt&&zt?(o+=I,Y.textContent="Both blackjack. Push.",i("bjSettle","push",I)):Rt?(o+=Math.floor(I*2.5),Y.textContent="Blackjack! Paid 3 to 2: +"+oi(Math.floor(I*1.5)),i("bjSettle","bj",I)):(Y.textContent="Dealer has blackjack.",i("bjSettle","lose",I)),a(),ye(),st();return}Y.textContent="Hit or stand?",st()}async function qt(){if(!(at||!Z)){if(at=!0,st(),await pt("p"),at=!1,Ct(X)>21){Z=!1,wt=!0,i("bjReveal",G[1]),Y.textContent="Bust. "+Ct(X)+".",Y.className="cz-msg lose",i("bjSettle","lose",I),ye(),st();return}if(Ct(X)===21)return Wt();st()}}async function Dt(){if(!(at||o<I)){if(o-=I,I*=2,z(tt,I),i("bjBet",I),xt=!0,a(),at=!0,st(),await pt("p"),at=!1,Ct(X)>21){Z=!1,wt=!0,i("bjReveal",G[1]),Y.textContent="Bust on the double.",Y.className="cz-msg lose",i("bjSettle","lose",I),ye(),st();return}Wt()}}async function Wt(){if(!at){for(Z=!1,at=!0,wt=!0,i("bjReveal",G[1]),Y.textContent="Dealer shows "+Ct(G)+".",st(),await s(oe());Ct(G)<17;)await pt("d");at=!1,At()}}function ye(){L=Math.min(xt?I/2:I,o),L=Math.floor(L/100)*100,z(tt,L),i("bjBet",L)}function At(){let Rt=Ct(X),zt=Ct(G);zt>21||Rt>zt?(o+=I*2,Y.textContent=(zt>21?"Dealer busts. ":"")+"You win +"+oi(I)+(xt?" (doubled)":"")+".",Y.className="cz-msg win",i("bjSettle","win",I)):Rt===zt?(o+=I,Y.textContent="Push. Bet back.",Y.className="cz-msg",i("bjSettle","push",I)):(Y.textContent="Dealer wins with "+zt+".",Y.className="cz-msg lose",i("bjSettle","lose",I)),a(),ye(),st(),setTimeout(()=>{Y.className="cz-msg"},1800)}et(),st(),L&&i("bjBet",L)}function E(B){let w=[0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26],k=new Set([1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36]),V=q=>q===0?"green":k.has(q)?"red":"black",G=se("div","cz-felt rl"),X=se("canvas","cz-wheel");X.width=X.height=520;let I=se("div","cz-msg","Drag chips onto the layout, then spin."),Z=se("div","cz-wl");Z.append(X,I);let xt=se("div","cz-grid"),at=new Map,wt=null,oe=!1,et=new Map,_t=()=>{let q=0;return at.forEach(st=>{q+=st}),q},Ct=q=>typeof q=="number"?String(q):{red:"Red",black:"Black",odd:"Odd",even:"Even",low:"1 to 18",high:"19 to 36"}[q],bt=()=>{et.forEach((st,pt)=>z(st,at.get(pt)||0)),i("rlBets",[...at]);let q=at.size;Y.textContent=q?q+(q===1?" BET \xB7 ":" BETS \xB7 ")+oi(_t()):"NO BETS YET",tt&&tt.refresh()},mt=(q,st)=>{if(oe)return;let pt=/^\d+$/.test(q)?+q:q;if(_t()+st>o){I.textContent="Not enough chips for that.";return}at.set(pt,(at.get(pt)||0)+st),I.textContent=oi(st)+" on "+Ct(pt)+".",I.className="cz-msg",bt()},j=(q,st,pt,yt)=>{let qt=se("button",st,pt);qt.type="button",qt.dataset.drop=String(q),qt.addEventListener("click",()=>mt(String(q),tt.sel())),yt.append(qt),et.set(q,qt)};j(0,"cz-n green","0",xt);for(let q=1;q<=36;q++)j(q,"cz-n "+V(q),String(q),xt);let Q=se("div","cz-outs");[["red","Red"],["black","Black"],["odd","Odd"],["even","Even"],["low","1 to 18"],["high","19 to 36"]].forEach(([q,st])=>j(q,"cz-o "+q,st,Q)),xt.append(Q);let Mt=se("div","cz-wr"),Y=se("div","cz-sel","NO BETS YET");Mt.append(xt,Y),G.append(Z,Mt);let tt=N(_t,mt,()=>{oe||(at.clear(),bt(),I.textContent="Bets cleared.")}),L=se("div","cz-act"),Tt=se("button","cz-btn gold","Spin");Tt.type="button",L.append(Tt);let dt=se("button","cz-btn","Same again");dt.type="button",dt.disabled=!0,L.append(dt),dt.addEventListener("click",()=>{if(oe||!wt)return;let q=0;if(wt.forEach(st=>{q+=st}),q>o){I.textContent="Not enough chips to repeat that.";return}at.clear(),wt.forEach((st,pt)=>at.set(pt,st)),bt()});let Lt=se("div","cz-hist");L.append(Lt),B.append(G,tt.el,L);let ot=X.getContext("2d"),Kt=0,Vt=0,F=205;function A(){ot.clearRect(0,0,520,520),ot.save(),ot.translate(260,260),ot.fillStyle="#2a170c",ot.beginPath(),ot.arc(0,0,258,0,7),ot.fill(),ot.strokeStyle="#d6b16a",ot.lineWidth=6,ot.stroke(),ot.rotate(Kt);let st=Math.PI*2/37;w.forEach((pt,yt)=>{let qt=yt*st-Math.PI/2-st/2;ot.beginPath(),ot.moveTo(0,0),ot.arc(0,0,236,qt,qt+st),ot.closePath(),ot.fillStyle=pt===0?"#0e6b3a":k.has(pt)?"#a3121e":"#111",ot.fill(),ot.strokeStyle="rgba(214,177,106,.7)",ot.lineWidth=1.5,ot.stroke(),ot.save(),ot.rotate(qt+st/2+Math.PI/2),ot.fillStyle="#f3e7cf",ot.font="600 18px Inter, sans-serif",ot.textAlign="center",ot.fillText(String(pt),0,-210),ot.restore()}),ot.fillStyle="#1b100a",ot.beginPath(),ot.arc(0,0,150,0,7),ot.fill(),ot.strokeStyle="#d6b16a",ot.lineWidth=3,ot.stroke();for(let pt=0;pt<8;pt++)ot.save(),ot.rotate(pt*Math.PI/4),ot.fillStyle="#d6b16a",ot.fillRect(-4,-140,8,100),ot.restore();ot.beginPath(),ot.arc(0,0,30,0,7),ot.fillStyle="#d6b16a",ot.fill(),ot.restore(),ot.save(),ot.translate(260,260),ot.rotate(Vt),ot.beginPath(),ot.arc(0,-F,9,0,7),ot.fillStyle="#fbfbf8",ot.shadowColor="rgba(0,0,0,.6)",ot.shadowBlur=6,ot.fill(),ot.restore()}A(),bt(),Tt.addEventListener("click",()=>{if(oe)return;let q=_t();if(q<=0){I.textContent=o<100?"Out of chips. Top up to keep playing.":"Drag a chip onto the layout first.";return}if(q>o){I.textContent="Not enough chips for those bets.";return}o-=q,a(),oe=!0,Tt.disabled=!0,I.textContent="No more bets\u2026",I.className="cz-msg";let st=Math.floor(Math.random()*37),pt=w.indexOf(st),yt=Math.PI*2/37,qt=Kt,Dt=Vt,Wt=r()?7600:5200,ye=performance.now();i("rlSpin",st,Wt);let At=qt+Math.PI*2*3+Math.random(),zt=At+pt*yt;for(;zt>Dt-Math.PI*2*5;)zt-=Math.PI*2;let Qt=ge=>1-Math.pow(1-ge,3.2),Yt=ge=>{let we=Math.min(1,(ge-ye)/Wt),$=Qt(we);Kt=qt+(At-qt)*$,Vt=Dt+(zt-Dt)*$,F=205-30*Math.max(0,(we-.55)/.45),A(),we<1?requestAnimationFrame(Yt):_e()};requestAnimationFrame(Yt);function _e(){let ge=V(st),we=0;at.forEach((ut,St)=>{let Jt=0;typeof St=="number"?Jt=St===st?36:0:st!==0&&(Jt=St===ge||St==="odd"&&st%2||St==="even"&&st%2===0||St==="low"&&st<=18||St==="high"&&st>=19?2:0),we+=ut*Jt}),o+=we,a();let $=we-q;I.textContent=st+" "+ge.toUpperCase()+($>0?" \xB7 You win +"+oi($):we?" \xB7 Back "+oi(we)+" of "+oi(q):" \xB7 House wins"),I.className="cz-msg "+($>0?"win":"lose"),et.forEach((ut,St)=>ut.classList.toggle("won",St===st)),i("rlResult",st,$),wt=new Map(at),at.clear(),bt(),dt.disabled=!1;let Xt=se("span","cz-h "+ge,String(st));for(Lt.prepend(Xt);Lt.children.length>10;)Lt.lastChild.remove();oe=!1,Tt.disabled=!1}})}function H(B){let w=se("div","cz-felt sl"),k=se("div","cz-reels"),V=[0,1,2].map(()=>{let mt=se("canvas","cz-reel");return mt.width=120,mt.height=180,k.append(mt),mt}),G=se("div","cz-msg","Pick a stake and pull the lever.");w.append(k,G);let X=100,I=!1,Z=[0,3,5],xt=(mt,j)=>{let Q=mt.getContext("2d");Q.clearRect(0,0,120,180);let Mt=Q.createLinearGradient(0,0,0,180);Mt.addColorStop(0,"#d8d2c4"),Mt.addColorStop(.5,"#fffdf6"),Mt.addColorStop(1,"#d8d2c4"),Q.fillStyle=Mt,Q.fillRect(0,0,120,180);let Y=Zr.length;for(let tt=-1;tt<=1;tt++){let L=j+tt,Tt=(Math.round(L)%Y+Y)%Y,dt=90+(tt-(L-Math.round(L)))*64;Q.save(),Q.translate(60,dt),Zc(Q,Zr[Tt],62),Q.restore()}Q.fillStyle="rgba(0,0,0,.28)",Q.fillRect(0,0,120,26),Q.fillRect(0,154,120,26),Q.strokeStyle="rgba(176,18,30,.8)",Q.lineWidth=2,Q.beginPath(),Q.moveTo(0,90),Q.lineTo(120,90),Q.stroke()};V.forEach((mt,j)=>xt(mt,Z[j]));let at=se("div","cz-bet");at.append(se("small",null,"STAKE"));let wt=se("b","cz-betv",oi(X));at.append(wt);let oe=se("div","cz-rack");[100,500,1e3].forEach(mt=>{let j=se("button","cz-chip"+(mt===X?" on":""),O(mt));j.type="button",j.dataset.v=mt,j.addEventListener("click",()=>{I||(X=mt,wt.textContent=oi(mt),oe.querySelectorAll(".cz-chip").forEach(Q=>Q.classList.toggle("on",+Q.dataset.v===mt)))}),oe.append(j)}),at.append(oe);let et=se("div","cz-act"),_t=se("button","cz-btn gold","Pull the lever");_t.type="button",et.append(_t);let Ct=se("div","cz-pay");Object.entries(G0).forEach(([mt,j])=>{let Q=se("span"),Mt=se("canvas");Mt.width=Mt.height=40;let Y=Mt.getContext("2d");Y.translate(20,20),Zc(Y,mt,34),Q.append(Mt,Mt.cloneNode(),se("b",null,"\xD73 pays "+j)),Q.querySelectorAll("canvas")[1].getContext("2d").drawImage(Mt,0,0),Ct.append(Q)});{let mt=se("span");mt.append(se("b",null,"Any two cherries pay 4")),Ct.append(mt)}B.append(w,at,et,Ct);let bt=()=>{let mt=Math.random()*nf.reduce((j,Q)=>j+Q,0);for(let j=0;j<nf.length;j++)if(mt-=nf[j],mt<0)return j;return 0};_t.addEventListener("click",()=>{if(I)return;if(X>o){G.textContent=o<100?"Out of chips. Top up to keep playing.":"Not enough chips for that stake.";return}o-=X,a(),I=!0,_t.disabled=!0,G.textContent="Spinning\u2026",G.className="cz-msg";let mt=[bt(),bt(),bt()],j=r()?[2200,2900,3600]:[1200,1600,2e3];i("slSpin",mt,j);let Q=Zr.length,Mt=Z.slice(),Y=mt.map((dt,Lt)=>{let ot=dt;for(;ot<Mt[Lt]+Q*(3+Lt);)ot+=Q;return ot}),tt=performance.now(),L=dt=>{let Lt=0;V.forEach((ot,Kt)=>{let Vt=Math.min(1,(dt-tt-250)/(j[Kt]-250));Vt>=1&&Lt++;let F=Vt<=0?0:1-Math.pow(1-Vt,3);Z[Kt]=Mt[Kt]+(Y[Kt]-Mt[Kt])*F,xt(ot,Z[Kt])}),Lt<3?requestAnimationFrame(L):Tt()};requestAnimationFrame(L);function Tt(){Z.forEach((Kt,Vt)=>{Z[Vt]=(Math.round(Kt)%Q+Q)%Q});let dt=mt.map(Kt=>Zr[Kt]),Lt=0;dt[0]===dt[1]&&dt[1]===dt[2]?Lt=G0[dt[0]]:dt.filter(Kt=>Kt==="cherry").length===2&&(Lt=4);let ot=X*Lt;o+=ot,a(),G.textContent=Lt?(Lt>=60?"Jackpot! ":"")+"Three "+V0[dt[0]]+(Lt===4?"\u2026 two cherries":"s")+": +"+oi(ot-X):dt.map(Kt=>V0[Kt]).join(" \xB7 ")+". No win.",Lt===4&&(G.textContent="Two cherries: +"+oi(ot-X)),G.className="cz-msg "+(Lt?"win":"lose"),i("slResult",Lt,ot),I=!1,_t.disabled=!1}})}return a(),{show:v,chips:()=>o,topup(){o=Math.max(o,1e4),a()},open(B,w){n.classList.toggle("cz-dock",!!w),n.classList.add("on"),n.setAttribute("aria-hidden","false"),v(B||M||"blackjack")},close(){n.classList.remove("on"),n.setAttribute("aria-hidden","true")}}}var Ki={char:[["threepiece","Three-piece suit"],["suit","Suit"],["coat","Long coat"],["uniform","Captain's uniform"],["hoodie","Hoodie"],["tee","T-shirt"],["robot","Android"]],hairstyle:[["slick","Slicked back"],["short","Short"],["quiff","Quiff"],["buzz","Buzz cut"],["long","Long"],["bun","Bun"],["afro","Afro"],["bald","Bald"]],beard:[["none","Clean shaven"],["stubble","Stubble"],["beard","Full beard"],["goatee","Goatee"],["moustache","Moustache"]],hat:[["none","No hat"],["cap","Cap"],["capback","Cap, backwards"],["beanie","Beanie"],["captain","Captain's cap"],["headset","Headset"]],glasses:[["none","No glasses"],["round","Round"],["square","Square"],["shades","Sunglasses"]],tie:[["none","No tie"],["tie","Tie"],["bow","Bow tie"]],shoes:[["formal","Smart shoes"],["trainers","Trainers"],["boots","Boots"]],build:[[0,"Slim"],[1,"Regular"],[2,"Broad"]],height:[[0,"Shorter"],[1,"Average"],[2,"Taller"]]},Kc=["#f1c9a5","#d9a47c","#b97a50","#8a5636","#5a3825","#ffe0c4","#e8b58e","#3e271a"],jc=["#17110d","#3a2716","#6b4423","#b98a4e","#cfd2d8","#7a2a1c","#e8d9a8","#8a8d94"],Y0=["#c9a25a","#d9dde6","#7fe0b4","#8fb4ff","#ff7a7a","#cbbcff","#f1cd86","#ff9fd0"],$0=["#16161b","#1c2a4a","#2c2d33","#efebe2","#6b1e2a","#1f4a3a","#5a4632","#7a7f8c","#c9a25a","#ff9fd0","#8fb4ff","#f2f0ea"],Z0=["#16161b","#1c2a4a","#2e4466","#3a3a40","#5a4632","#c8b89a","#efebe2","#6b1e2a"],Cs=[{id:"chairman",name:"The Chairman",look:{char:"threepiece",top:"#16161b",legs:"#16161b",hairstyle:"slick",hair:0,beard:"none",hat:"none",glasses:"none",tie:"tie",shoes:"formal",skin:0,build:1,height:1,colour:"#c9a25a"}},{id:"trader",name:"The Trader",look:{char:"suit",top:"#1c2a4a",legs:"#1c2a4a",hairstyle:"quiff",hair:2,beard:"stubble",hat:"headset",glasses:"round",tie:"none",shoes:"formal",skin:2,build:1,height:1,colour:"#8fb4ff"}},{id:"strategist",name:"The Strategist",look:{char:"coat",top:"#2c2d33",legs:"#16161b",hairstyle:"quiff",hair:4,beard:"beard",hat:"none",glasses:"square",tie:"none",shoes:"boots",skin:1,build:2,height:2,colour:"#cbbcff"}},{id:"captain",name:"The Captain",look:{char:"uniform",top:"#efebe2",legs:"#16213a",hairstyle:"short",hair:0,beard:"goatee",hat:"captain",glasses:"none",tie:"none",shoes:"formal",skin:3,build:1,height:1,colour:"#7fe0b4"}},{id:"android",name:"The Android",look:{char:"robot",top:"#cdd1d8",legs:"#b8bdc6",hairstyle:"bald",hair:0,beard:"none",hat:"none",glasses:"none",tie:"none",shoes:"boots",skin:0,build:1,height:2,colour:"#7fe0b4"}},{id:"analyst",name:"The Analyst",look:{char:"hoodie",top:"#ff9fd0",legs:"#2e4466",hairstyle:"long",hair:5,beard:"none",hat:"capback",glasses:"none",tie:"none",shoes:"trainers",skin:5,build:0,height:0,colour:"#ff9fd0"}}],Jc={chairman:0,trader:1,strategist:2,captain:3,android:4,analyst:5};function ia(n){n=n&&typeof n=="object"?n:{};let t=Jc[n.char]!=null?{...Cs[Jc[n.char]].look,skin:n.skin??0,colour:n.colour||Cs[Jc[n.char]].look.colour,hair:n.hair??Cs[Jc[n.char]].look.hair}:null,e={...Cs[0].look,...t||n};for(let[s,r]of Object.entries(Ki))r.some(([o])=>o===e[s])||(e[s]=Cs[0].look[s]);let i=/^#[0-9a-f]{6}$/i;return["colour","top","legs"].forEach(s=>{i.test(e[s]||"")||(e[s]=Cs[0].look[s]),e[s]=e[s].toLowerCase()}),e.skin=Math.max(0,Math.min(Kc.length-1,e.skin|0)),e.hair=Math.max(0,Math.min(jc.length-1,e.hair|0)),e}function L2(){let n=e=>e[Math.floor(Math.random()*e.length)],t={};for(let[e,i]of Object.entries(Ki))t[e]=n(i)[0];return t.char==="robot"&&Math.random()<.7&&(t.char="suit"),ia({...t,skin:Math.floor(Math.random()*Kc.length),hair:Math.floor(Math.random()*jc.length),top:n($0),legs:n(Z0),colour:n(Y0)})}var D2=(n,t)=>new Et(Math.max(0,n),t),sf=new Map;function ve(n,t={}){let e=n+JSON.stringify(t);if(sf.has(e))return sf.get(e);let i=t.cloth?new je({color:n,roughness:t.r??.78,metalness:0,sheen:.6,sheenRoughness:.55,sheenColor:new Zt(n).lerp(new Zt("#ffffff"),.35)}):new un({color:n,roughness:t.r??.55,metalness:t.m??0,emissive:t.e?n:0,emissiveIntensity:t.e||0,transparent:t.a!=null,opacity:t.a??1});return t.ds&&(i.side=Mn),sf.set(e,i),i}var Ys=(n,t)=>new Zt(n).multiplyScalar(t).getStyle(),rf=new Map;function Oi(n,t){return rf.has(n)||rf.set(n,t()),rf.get(n)}function lf(n,t=28){return new bi(n.map(([e,i])=>D2(e,i)),t)}function yr(n,t,e){return Oi(`limb${n}|${t}|${e}`,()=>{let i=[];for(let r=6;r>=0;r--){let o=Math.PI/2*r/6;i.push([Math.cos(o)*t,-e-Math.sin(o)*t])}for(let r=0;r<=6;r++){let o=Math.PI/2*r/6;i.push([Math.cos(o)*n,Math.sin(o)*n])}return lf(i,20)})}var ze=new bn(1,32,22),of=new bn(1,32,16,0,Math.PI*2,0,Math.PI*.56),On=new be(1,1,1,28),Rs=new Ye(1,1,1),af=new Ke(1,.14,10,32),X0=new Ke(1,.07,8,28,Math.PI);function Pt(n,t,e,i,s,r,o=1,a=o,l=o){let c=new rt(n,t);return c.position.set(e,i,s),c.scale.set(o,a,l),c.castShadow=!0,c.receiveShadow=!0,r.add(c),c}function Jr(n,t=.006){let e=new Ui;return n.forEach(([i,s],r)=>r?e.lineTo(i,s):e.moveTo(i,s)),e.closePath(),Oi("sh"+n.join()+t,()=>new ws(e,{depth:t,bevelEnabled:!1}))}var q0={jacket:[[0,.8],[.168,.8],[.176,.9],[.158,1.03],[.168,1.17],[.19,1.31],[.2,1.4],[.18,1.46],[.11,1.5],[.05,1.52],[0,1.52]],slim:[[0,.83],[.158,.83],[.162,.94],[.148,1.05],[.16,1.18],[.184,1.31],[.196,1.4],[.176,1.46],[.1,1.5],[0,1.51]],coat:[[0,.46],[.235,.46],[.215,.7],[.19,.92],[.172,1.05],[.18,1.18],[.198,1.31],[.208,1.4],[.188,1.47],[.11,1.51],[0,1.52]],hoodie:[[0,.84],[.18,.84],[.19,.92],[.178,1.04],[.186,1.18],[.2,1.31],[.21,1.4],[.19,1.46],[.11,1.5],[0,1.51]],robot:[[0,.86],[.15,.86],[.16,.92],[.13,1.02],[.13,1.08],[.18,1.2],[.205,1.34],[.205,1.42],[.17,1.47],[.08,1.5],[0,1.5]]},U2={threepiece:"jacket",suit:"jacket",uniform:"jacket",coat:"coat",hoodie:"hoodie",tee:"slim",robot:"robot"};function Kr(n){let t=ia(n),e=t.char==="robot",i=t.colour,s=Kc[t.skin],r=jc[t.hair],o=ve("#c9ced6",{m:1,r:.18}),a=ve("#1c1e24",{m:.6,r:.35}),l=ve("#c9a25a",{m:.9,r:.28}),c=e?o:ve(s,{r:.5}),h=e?ve(t.top,{m:1,r:.2}):ve(t.top,{cloth:!0,r:t.char==="uniform"?.6:.8}),u=e?ve(t.legs,{m:1,r:.25}):ve(t.legs,{cloth:!0}),d=ve("#f2f0ea",{cloth:!0,r:.7}),f=ve(Ys(t.top,.8),{cloth:!0}),g=ve(i,{cloth:!0,r:.5}),x=ve(r,{r:.7}),m=t.shoes==="trainers"?ve("#ececec",{r:.6}):t.shoes==="boots"?ve("#3a2617",{r:.45}):ve("#0c0b0b",{r:.25,m:.2}),p=t.char==="threepiece"||t.char==="suit"||t.char==="uniform",M=new pe,v=new pe;M.add(v);let y=[.9,1,1.12][t.build];M.scale.setScalar([.94,1,1.06][t.height]),Pt(ze,u,0,.9,0,v,.152*y,.085,.1*y);let O=[-1,1].map(w=>{let k=new pe;k.position.set(w*.088*y,.9,0),v.add(k),Pt(yr(.082,.06,.38),u,0,0,0,k,y,1,y);let V=new pe;return V.position.set(0,-.42,0),k.add(V),Pt(yr(.058,.043,.37),u,0,0,0,V,y,1,y),e&&(Pt(ze,a,0,0,0,V,.06),Pt(af,ve(i,{e:1.4}),0,-.2,0,V,.05,.05,.05).rotation.x=Math.PI/2),t.shoes==="boots"&&Pt(yr(.052,.05,.1),m,0,-.33,0,V),Pt(Oi("shoe",()=>new jn(.105,.075,.26,3,.035)),m,0,-.44,.045,V),Pt(Rs,ve(t.shoes==="trainers"?"#ffffff":"#0a0a0a",{r:.9}),0,-.476,.045,V,.107,.014,.262),t.shoes==="trainers"&&Pt(Rs,ve(i,{r:.5}),w*.054,-.435,.04,V,.004,.03,.16),{hip:k,knee:V}}),S=.64,N=U2[t.char];Pt(Oi("t"+N,()=>lf(q0[N])),h,0,0,0,v,y,1,S*y);let z=w=>(w*S+.002)*y,T=w=>w*y;if(t.char==="coat"&&(Pt(Oi("tslim",()=>lf(q0.slim)),ve("#101013",{cloth:!0}),0,.02,.005,v,.97*y,1,.62*y),Pt(On,ve("#101013",{cloth:!0}),0,1.53,0,v,.068,.07,.066),[-1,1].forEach(w=>{let k=Pt(Jr([[0,0],[.05,0],[.02,-.5],[0,-.5]],.01),f,T(w*.06),1.47,z(.21),v);w>0&&(k.scale.x=-1),k.rotation.z=w*.12})),(t.char==="threepiece"||t.char==="suit")&&(Pt(Jr([[-.07,1.47],[.07,1.47],[0,1.25]]),t.char==="threepiece"?ve(Ys(t.top,1.5),{cloth:!0}):d,0,0,z(.2)-.006,v),t.char==="threepiece"&&Pt(Jr([[-.045,1.47],[.045,1.47],[0,1.36]]),d,0,0,z(.2)-.001,v),[-1,1].forEach(w=>{let k=Pt(Jr([[0,0],[.03,0],[.012,-.24],[-.004,-.24]],.008),f,T(w*.072),1.47,z(.2)-.002,v);k.rotation.z=w*.3,w>0&&(k.scale.x=-1)}),[1.2,1.12].forEach(w=>Pt(ze,a,0,w,z(.165)+.006,v,.01)),Pt(Jr([[-.03,0],[.03,0],[.02,.03],[0,.018],[-.02,.03]]),ve(i,{r:.4}),T(-.11),1.33,z(.2)+.004,v)),t.char==="uniform"&&(Pt(Rs,h,0,1.3,z(.2),v,.2,.34,.01),[-1,1].forEach(w=>{for(let k=0;k<3;k++)Pt(ze,l,w*.055,1.36-k*.085,z(.2)+.01,v,.011)}),[-1,1].forEach(w=>{Pt(Oi("ep",()=>new jn(.11,.02,.1,2,.008)),l,T(w*.19),1.455,0,v).rotation.z=-w*.25;for(let k=0;k<5;k++)Pt(On,l,T(w*(.15+k*.018)),1.43,.05-k*.008,v,.004,.04,.004)}),Pt(Jr([[-.045,1.5],[.045,1.5],[0,1.43]]),d,0,0,z(.19),v),Pt(Rs,g,T(-.12),1.36,z(.2)+.004,v,.06,.025,.006),Pt(Rs,l,T(-.12),1.395,z(.2)+.004,v,.06,.01,.006)),t.char==="hoodie"&&(Pt(Oi("hood",()=>new bn(1,28,18,0,Math.PI*2,Math.PI*.25,Math.PI*.5)),ve(t.top,{cloth:!0,ds:!0}),0,1.47,-.085,v,.13*y,.1,.09).rotation.x=-.5,[-1,1].forEach(w=>Pt(On,ve("#f2f2f2",{r:.5}),w*.04,1.36,z(.2)+.01,v,.005,.15,.005)),Pt(Rs,ve(Ys(t.top,.8),{cloth:!0}),0,1.07,z(.17)+.002,v,.2*y,.09,.01),Pt(On,ve(Ys(t.top,.85),{cloth:!0}),0,.86,0,v,.18*y,.04,.115*y)),t.char==="tee"&&(Pt(On,h,0,1.5,0,v,.07,.03,.066),Pt(ze,ve(i,{cloth:!0}),T(-.1),1.33,z(.19),v,.025,.025,.004)),e&&(Pt(On,a,0,1.05,0,v,.135,.07,.085),Pt(On,ve(i,{e:2.4}),0,1.3,z(.2)+.004,v,.045,.012,.045).rotation.x=Math.PI/2,Pt(af,ve(i,{e:1.2}),0,1.3,z(.2)+.004,v,.06,.06,.06),[-1,1].forEach(w=>Pt(Rs,a,T(w*.1),1.2,z(.18),v,.005,.16,.01))),!e&&t.char!=="hoodie"&&t.char!=="coat"&&t.tie!=="none"&&(t.char==="threepiece"||t.char==="suit"||t.char==="tee"||t.char==="uniform")){let w=t.char==="tee"?z(.19)+.004:z(.2);t.tie==="tie"?(Pt(Jr([[-.017,1.445],[.017,1.445],[.022,1.27],[0,1.24],[-.022,1.27]],.01),ve(i,{r:.35,m:.1}),0,0,w,v),Pt(ze,ve(i,{r:.35}),0,1.448,w+.006,v,.02,.016,.012)):[-1,1].forEach(k=>Pt(ze,ve(i,{r:.35}),k*.022,1.45,w+.008,v,.024,.014,.01))}let E=t.char==="tee"?.14:1,H=[-1,1].map(w=>{let k=new pe;k.position.set(T(w*.205),1.415,0),k.rotation.z=w*.07,v.add(k),Pt(ze,h,0,-.005,0,k,.06*y,.058,.06*y),E<1?(Pt(yr(.058,.054,.1),h,0,-.01,0,k,y,1,y),Pt(yr(.05,.046,.27),c,0,-.01,0,k,y,1,y)):Pt(yr(.056,.046,.27),h,0,-.01,0,k,y,1,y);let V=new pe;V.position.set(0,-.3,0),k.add(V),Pt(yr(.046,.037,.24),E<1?c:h,0,0,0,V,y,1,y),e&&Pt(ze,a,0,0,0,V,.052),(p||t.char==="coat")&&Pt(On,d,0,-.245,0,V,.039,.02,.039),t.char==="uniform"&&Pt(On,l,0,-.215,0,V,.049,.012,.049),w<0&&!e&&Pt(On,ve(i,{m:.7,r:.3}),0,-.232,0,V,.04,.012,.04);let G=new pe;return G.position.set(0,-.27,0),V.add(G),Pt(ze,c,0,-.035,0,G,.034,.055,.021),Pt(ze,c,0,-.02,.022,G,.012,.03,.012).rotation.x=.5,{sh:k,el:V}});Pt(yr(.05,.052,.08),c,0,1.6,0,v),p&&Pt(On,d,0,1.525,0,v,.066,.05,.062);let B=new pe;if(B.position.set(0,1.685,0),B.scale.setScalar(1.1),v.add(B),e)Pt(ze,o,0,.005,0,B,.108,.125,.115),Pt(Oi("visor",()=>new bn(1,32,8,-Math.PI*.38,Math.PI*.76,Math.PI*.42,Math.PI*.14)),ve(i,{e:2.6,ds:!0}),0,.01,0,B,.112,.128,.119),[-1,1].forEach(w=>Pt(On,a,w*.11,0,0,B,.03,.02,.03).rotation.z=Math.PI/2),Pt(On,o,0,.14,-.02,B,.004,.05,.004),Pt(ze,ve(i,{e:2}),0,.17,-.02,B,.012);else{Pt(ze,c,0,.008,0,B,.1,.118,.108),Pt(ze,c,0,-.036,.008,B,.078,.07,.082),[-1,1].forEach(G=>{Pt(ze,ve("#f6f3ee",{r:.3}),G*.036,.006,.088,B,.016,.011,.01),Pt(ze,ve(["#3b2416","#2a3b52","#2f4a2c"][t.skin%3],{r:.2}),G*.036,.006,.097,B,.0085),Pt(ze,ve("#050505",{r:.1}),G*.036,.006,.1035,B,.0042),Pt(Rs,x,G*.037,.03,.097,B,.034,.007,.01).rotation.z=-G*.12,Pt(ze,c,G*.1,-.002,-.004,B,.013,.028,.02)}),Pt(ze,c,0,-.018,.104,B,.015,.024,.018),Pt(ze,ve(Ys(s,.7),{r:.45}),0,-.052,.093,B,.022,.006,.008),t.beard==="stubble"&&Pt(ze,ve(r,{r:.9,a:.35}),0,-.04,.012,B,.081,.072,.085),t.beard==="beard"&&(Pt(ze,x,0,-.05,.01,B,.084,.075,.088),Pt(ze,ve(Ys(s,.7),{r:.45}),0,-.052,.099,B,.022,.006,.006)),t.beard==="goatee"&&Pt(ze,x,0,-.086,.07,B,.026,.028,.022),(t.beard==="beard"||t.beard==="goatee"||t.beard==="moustache")&&Pt(Oi("stache",()=>new jn(1,1,1,2,.3)),x,0,-.039,.1,B,.044,.01,.014);let w=t.hat==="cap"||t.hat==="capback"||t.hat==="beanie"||t.hat==="captain",k=(G,X,I,Z,xt=.014,at=-.006)=>{let wt=Pt(of,x,0,xt,at,B,G,X,I);return wt.rotation.x=Z,wt},V=w&&(t.hairstyle==="afro"||t.hairstyle==="bun"||t.hairstyle==="quiff"||t.hairstyle==="slick")?"short":t.hairstyle;V==="buzz"&&k(.102,.11,.11,-.3),V==="short"&&(k(.106,.114,.114,-.3),w||Pt(ze,x,.015,.085,.05,B,.07,.025,.05)),V==="slick"&&(k(.106,.118,.114,-.5),Pt(ze,x,0,.045,-.03,B,.103,.09,.1),Pt(ze,x,-.025,.088,.04,B,.078,.03,.055).rotation.z=.2),V==="quiff"&&(k(.106,.116,.114,-.34),Pt(ze,x,0,.07,.02,B,.1,.06,.1),Pt(ze,x,.02,.1,.06,B,.07,.04,.05)),V==="long"&&(k(.108,.118,.116,-.3),Pt(ze,x,0,-.06,-.05,B,.108,.16,.075),[-1,1].forEach(G=>Pt(ze,x,G*.088,-.03,-.005,B,.03,.1,.06))),V==="bun"&&(k(.106,.116,.114,-.3),Pt(ze,x,0,.1,-.07,B,.045)),V==="afro"&&(Pt(ze,x,0,.06,-.045,B,.14,.13,.125),[-1,1].forEach(G=>Pt(ze,x,G*.085,0,-.03,B,.05,.08,.07)))}if(t.hat==="cap"||t.hat==="capback"){let w=t.hat==="capback";Pt(of,ve(Ys(t.top,1),{cloth:!0}),0,.03,-.004,B,.112,.1,.118).rotation.x=-.15,Pt(Oi("brim",()=>new be(1,1,1,24,1,!1,-Math.PI/2.4,Math.PI/1.2)),ve(Ys(t.top,1),{cloth:!0,ds:!0}),0,.045,w?-.06:.06,B,.1,.008,.12).rotation.set(w?-.15:.15,w?Math.PI:0,0),Pt(ze,ve(i,{r:.4}),0,.132,-.004,B,.012)}if(t.hat==="beanie"){let w=Pt(of,ve(i,{cloth:!0}),0,.02,-.004,B,.116,.13,.122);w.rotation.x=-.2,Pt(On,ve(Ys(i,.8),{cloth:!0}),0,.035,-.004,B,.118,.03,.124)}if(t.hat==="captain"&&(Pt(On,ve("#141c33",{cloth:!0}),0,.1,-.008,B,.125,.06,.13),Pt(On,ve("#ffffff",{r:.5}),0,.135,-.008,B,.13,.012,.135),Pt(On,l,0,.078,-.008,B,.127,.016,.132),Pt(ze,l,0,.1,.118,B,.018,.018,.006),Pt(Oi("visor2",()=>new be(1,1,1,24,1,!1,-Math.PI/3.2,Math.PI/1.6)),ve("#0b0b0d",{r:.2,m:.3,ds:!0}),0,.075,.035,B,.115,.006,.1).rotation.x=.3),t.hat==="headset"){Pt(X0,a,0,0,-.01,B,.114,.125,.12),[-1,1].forEach(k=>Pt(On,a,k*.112,-.005,0,B,.03,.02,.03).rotation.z=Math.PI/2);let w=Pt(On,a,-.09,-.045,.06,B,.004,.1,.004);w.rotation.x=1.2,w.rotation.z=.55,Pt(ze,ve(i,{e:.8}),-.05,-.06,.1,B,.012)}if(t.char==="hoodie"&&t.hat!=="headset"){let w=Pt(X0,a,0,1.53,-.01,v,.085,.07,.085);w.rotation.x=Math.PI/2+.35,w.rotation.z=Math.PI,[-1,1].forEach(k=>Pt(On,ve("#26272d",{m:.3,r:.4}),k*.085,1.53,.02,v,.032,.022,.032).rotation.z=Math.PI/2)}if(!e&&t.glasses!=="none"){let w=ve(t.glasses==="shades"?"#0d0d0f":"#121212",{m:.6,r:.3});[-1,1].forEach(k=>{if(t.glasses==="round"&&Pt(af,w,k*.036,.006,.108,B,.022,.018,.02),t.glasses==="square"){let V=Pt(Oi("sq",()=>new Ke(1,.12,4,4)),w,k*.036,.006,.108,B,.028,.022,.02);V.rotation.z=Math.PI/4}t.glasses==="shades"&&Pt(Oi("lens",()=>new jn(1,1,1,2,.25)),ve("#08080a",{m:.8,r:.1}),k*.037,.006,.108,B,.036,.024,.006),Pt(Rs,w,k*.075,.01,.06,B,.004,.004,.08)}),Pt(Rs,w,0,.01,.108,B,.016,.003,.003)}return M.userData={legs:O,arms:H,body:v,head:B,phase:Math.random()*6},M}function sa(n,t,e){let{legs:i,arms:s,body:r,head:o}=n.userData,a=n.userData.phase,l=e*6.5+a,c=t==="walk"?Math.sin(l)*.5:0;if(o.rotation.y=t==="walk"?0:Math.sin(e*.4+a)*.25,o.rotation.x=t==="sit"?.08:Math.sin(e*.7+a)*.03,t==="sit"){r.position.y=-.4,i.forEach(h=>{h.hip.rotation.x=-Math.PI/2,h.knee.rotation.x=Math.PI/2}),s.forEach((h,u)=>{h.sh.rotation.x=-.45,h.el.rotation.x=-1.05,h.sh.rotation.z=(u?1:-1)*.14});return}r.position.y=t==="walk"?Math.abs(Math.cos(l))*.025:Math.sin(e*1.4+a)*.004,i[0].hip.rotation.x=c,i[1].hip.rotation.x=-c,i.forEach(h=>{h.knee.rotation.x=t==="walk"?Math.max(0,-h.hip.rotation.x)*1.1+.05:.02}),s[0].sh.rotation.x=-c*.65,s[1].sh.rotation.x=c*.65,s.forEach((h,u)=>{h.el.rotation.x=t==="walk"?-.25:-.08,h.sh.rotation.z=(u?1:-1)*.07})}var N2=[["presets","Start from"],["body","Body"],["hair","Face and hair"],["outfit","Outfit"],["extras","Extras"]];function J0(n,t,e,i){let s=ia(e||Cs[0].look),r=t("div","pk-wrap");n.append(r);let o=t("div","pk-stage"),a=document.createElement("canvas");a.width=520,a.height=640,o.append(a);let l=t("button","pk-mini","\u2684 Surprise me");l.type="button",o.append(l),r.append(o),o.append(t("small","pk-drag","Drag to turn"));let c=t("div","pk-side");r.append(c);let h=t("div","pk-tabs");h.setAttribute("role","tablist"),c.append(h);let u=t("div","pk-pane");c.append(u);let d=e?"outfit":"presets";N2.forEach(([G,X])=>{let I=t("button","pk-tab",X);I.type="button",I.setAttribute("role","tab"),I.dataset.k=G,I.addEventListener("click",()=>{d=G,x()}),h.append(I)});let f=(G,X,I)=>{u.append(t("p","pk-lab",G));let Z=t("div","pk-chips");I.forEach(([xt,at])=>{let wt=t("button","pk-chip"+(s[X]===xt?" on":""),at);wt.type="button",wt.addEventListener("click",()=>{s[X]=xt,k()}),Z.append(wt)}),u.append(Z)},g=(G,X,I,Z)=>{u.append(t("p","pk-lab",G));let xt=t("div","pk-sw");if(I.forEach((at,wt)=>{let oe=Z?wt:at,et=t("button","pk-dot"+(s[X]===oe?" on":""));et.type="button",et.style.background=at,et.setAttribute("aria-label",G+" "+(wt+1)),et.addEventListener("click",()=>{s[X]=oe,k()}),xt.append(et)}),!Z){let at=t("label","pk-own");at.title="Any colour";let wt=document.createElement("input");wt.type="color",wt.value=s[X],wt.setAttribute("aria-label",G+": any colour"),wt.addEventListener("input",()=>{s[X]=wt.value.toLowerCase(),k(!0)}),at.append(wt,t("span",null,"+")),xt.append(at)}u.append(xt)};function x(){h.querySelectorAll(".pk-tab").forEach(X=>{let I=X.dataset.k===d;X.classList.toggle("on",I),X.setAttribute("aria-selected",String(I))}),u.textContent="";let G=s.char==="robot";if(d==="presets"){u.append(t("p","pk-lab","Pick a look to start from, then change anything in the other tabs"));let X=t("div","pk-grid");Cs.forEach(I=>{let Z=t("button","pk-ch");Z.type="button",Z.append(t("b",null,I.name),t("small",null,Ki.char.find(([xt])=>xt===I.look.char)[1])),Z.addEventListener("click",()=>{Object.assign(s,I.look),d="outfit",k()}),X.append(Z)}),u.append(X)}if(d==="body"&&(f("Build","build",Ki.build),f("Height","height",Ki.height),G?u.append(t("p","pk-note","The Android has a chrome body. Pick another outfit to show skin.")):g("Skin tone","skin",Kc,!0)),d==="hair"){if(G){u.append(t("p","pk-note","The Android has no hair or face to style. Pick another outfit first."));return}f("Hairstyle","hairstyle",Ki.hairstyle),g("Hair colour","hair",jc,!0),f("Facial hair","beard",Ki.beard),f("Glasses","glasses",Ki.glasses)}d==="outfit"&&(f("Outfit","char",Ki.char),g(G?"Body colour":"Top colour","top",$0),g(G?"Leg colour":"Trousers","legs",Z0),f("Shoes","shoes",Ki.shoes)),d==="extras"&&(f("Hat","hat",Ki.hat),f("Tie","tie",Ki.tie),g("Your colour (tie, details, name tag)","colour",Y0))}let m=new Xo({canvas:a,antialias:!0,alpha:!0});m.setPixelRatio(Math.min(2,devicePixelRatio)),m.outputColorSpace=Fn,m.toneMapping=$r;let p=new fr;i&&i.envFor&&(p.environment=i.envFor(m)),p.add(new Jo(16774109,2105384,1.4));let M=new Yr(16777215,2.4);M.position.set(2,4,3),p.add(M);let v=new Yr(13214298,2.2);v.position.set(-3,2,-3),p.add(v);let y=new rt(new be(.55,.6,.05,48),new un({color:1381658,metalness:.6,roughness:.3}));y.position.y=-.025,p.add(y);let O=new rt(new Ke(.58,.008,8,64),new xe({color:13214298}));O.rotation.x=Math.PI/2,p.add(O);let S=new Ln(30,a.width/a.height,.1,20),N=null,z=0,T=.35,E=!0,H=null,B=new gr,w=new U(0,1.02,0);a.addEventListener("pointerdown",G=>{H=G.clientX,E=!1,a.setPointerCapture(G.pointerId)}),a.addEventListener("pointermove",G=>{H!=null&&(T+=(G.clientX-H)*.012,H=G.clientX)}),a.addEventListener("pointerup",()=>{H=null});function k(G){N&&p.remove(N),N=Kr(s),p.add(N),O.material.color.set(s.colour),G||x()}l.addEventListener("click",()=>{Object.assign(s,L2()),k()});function V(){z=requestAnimationFrame(V);let G=B.getElapsedTime(),X=d==="hair",I=[.94,1,1.06][s.height];if(X&&H==null){let Z=Math.round((T-.35)/(Math.PI*2))*Math.PI*2+.35;T+=(Z-T)*.08}else E&&(T+=.004);N&&(N.rotation.y=T,sa(N,"stand",G)),S.position.lerp(new U(0,X?1.74*I:1.15,X?2:4.5),.12),w.lerp(new U(0,X?1.7*I:.96,0),.12),S.lookAt(w),m.render(p,S)}return k(),V(),{look:()=>ia(s),stop:()=>{cancelAnimationFrame(z),m.dispose()}}}var O2=["char","top","legs","hairstyle","hair","beard","hat","glasses","tie","shoes","skin","build","height","colour"];function k2(n,t,e){let i=document.createElement("canvas");i.width=512,i.height=128;let s=i.getContext("2d");s.font="600 52px Inter, system-ui, sans-serif";let r=(e?"\u265B ":"")+n,o=Math.min(500,s.measureText(r).width+56);s.fillStyle="rgba(8,8,12,.78)",s.beginPath(),s.roundRect((512-o)/2,22,o,84,42),s.fill(),s.strokeStyle=t,s.lineWidth=4,s.stroke(),s.fillStyle="#f4efe6",s.textAlign="center",s.textBaseline="middle",s.fillText(r,256,66,470);let a=new qo(i);a.colorSpace=Fn;let l=new $i(new Di({map:a,transparent:!0,depthWrite:!1}));return l.scale.set(1.5,.375,1),l.position.y=2.15,l.renderOrder=10,l}function K0(n){let{scene:t,camera:e,cam:i,regionAt:s,seatPose:r,el:o,body:a,toast:l}=n,c={presence:a.dataset.presence,chat:a.dataset.chat,me:a.dataset.me},h=!!(c.presence&&c.me),u=!1,d=null,f=null,g=null,x=null,m=[],p=0,M=0,v=null,y=null,O=null,S=!1,N=new Map,z=new Map,T=()=>"pl_look_"+(d?d.name.toLowerCase():"me"),E=(j,Q,Mt)=>fetch(j,{method:"POST",credentials:"same-origin",keepalive:!!Mt,headers:{"Content-Type":"application/json",Accept:"application/json","X-Requested-With":"paragi"},body:JSON.stringify(Q)});async function H(){if(h){try{let j=await fetch(c.me,{credentials:"same-origin",headers:{Accept:"application/json"}});if(!j.ok)return;d=await j.json()}catch{return}try{f=JSON.parse(localStorage.getItem(T())||"null")}catch{f=null}!f||!f.char?(f=null,bt(!0)):f=ia(f),S=!0,w(),O=setInterval(w,1e3),addEventListener("pagehide",()=>{try{E(c.presence,{leave:!0},!0)}catch{}}),document.addEventListener("visibilitychange",()=>{document.hidden||w()})}}let B=!1;async function w(j){if(!S||B&&!j||document.hidden&&!j)return null;B=!0;let Q=e.position,Mt=s(Q)||"",Y={x:Q.x,y:Math.max(0,Q.y-1.7),z:Q.z,ry:i.yaw,room:Mt,sit:g,moving:!!i.moving,...f||{}};try{let tt=await E(c.presence,Y);if(tt.status===401)return location.href=a.dataset.home||"/hq/",null;if(!tt.ok)return null;let L=await tt.json();m=L.people||[],k();let Tt=L.seat?L.seat:null;return g&&Tt&&(!x||x[0]!==Tt[0]||x[1]!==Tt[1])&&(x=Tt,y&&y(Tt)),L.chat_seq>p&&(p=L.chat_seq,wt()),xt(),_t(),L}catch{return null}finally{B=!1}}function k(){let j=new Set;m.forEach(Q=>{let Mt=Q.name.toLowerCase();j.add(Mt);let Y=O2.map(L=>Q[L]).join("|"),tt=N.get(Mt);if(!Q.char){tt&&(t.remove(tt.g),N.delete(Mt));return}if(!tt||tt.sig!==Y){tt&&t.remove(tt.g);let L=Kr(Q);L.add(k2(Q.name,Q.colour,Q.owner)),L.position.set(Q.x,Q.y,Q.z),t.add(L),tt={g:L,sig:Y,pos:new U(Q.x,Q.y,Q.z),ry:Q.ry+Math.PI},N.set(Mt,tt)}if(tt.p=Q,Q.seat&&r){let L=r(Q.seat[0],Q.seat[1]);tt.pos.set(L.x,L.y,L.z),tt.ry=L.ry,tt.sit=!0}else tt.pos.set(Q.x,Q.y,Q.z),tt.ry=Q.ry+Math.PI,tt.sit=!1;z.has(Mt)||l&&z.size+1>0&&u&&l(Q.name+" walked into the palace"),z.set(Mt,Q.name)});for(let[Q,Mt]of N)j.has(Q)||(t.remove(Mt.g),N.delete(Q));for(let[Q,Mt]of[...z])j.has(Q)||(z.delete(Q),l&&l(Mt+" left the palace"));u=!0}function V(j,Q){let Mt=1-Math.exp(-j*8);for(let Y of N.values()){let tt=Y.g,L=tt.position.clone();tt.position.lerp(Y.pos,Y.sit?Math.min(1,Mt*2):Mt);let Tt=Y.ry-tt.rotation.y;Tt=Math.atan2(Math.sin(Tt),Math.cos(Tt)),tt.rotation.y+=Tt*Mt;let dt=L.distanceTo(tt.position)/Math.max(j,.001);sa(tt,Y.sit?"sit":dt>.35||Y.p&&Y.p.moving?"walk":"stand",Q),tt.visible=e.position.distanceTo(tt.position)>.5}}async function G(j){if(!S)return null;g=j,x=null;let Q=await w(!0);return!Q||!Q.seat?(g=null,null):(x=Q.seat,Q.seat)}function X(){g&&(g=null,x=null,w(!0))}function I(j,Q){v={box:j,table:Q},j.textContent="",j.append(o("h4",null,"At the table"));let Mt=o("div","mt-seated");j.append(Mt),j.append(o("h4","mt-chat-h","Table talk"));let Y=o("div","mt-chat");Y.setAttribute("role","log"),Y.setAttribute("aria-live","polite"),j.append(Y);let tt=o("form","mt-say"),L=o("input");L.maxLength=400,L.placeholder=S?"Say something to the table\u2026":"Table talk needs the live server",L.setAttribute("aria-label","Message to the table"),L.disabled=!S;let Tt=o("button","pl-btn","Send");Tt.type="submit",Tt.disabled=!S,tt.append(L,Tt),j.append(tt),tt.addEventListener("submit",async dt=>{dt.preventDefault();let Lt=L.value.trim();if(Lt){L.value="";try{let ot=await E(c.chat,{text:Lt});if(ot.ok){let Kt=await ot.json();oe(Kt)}}catch{}}}),v.list=Mt,v.log=Y,at.forEach(dt=>et(dt)),Y.scrollTop=Y.scrollHeight,xt()}function Z(){v=null}function xt(){if(!v||!v.list)return;let j=v.list;j.textContent="";let Q=m.filter(tt=>tt.seat&&tt.seat[0]===v.table),Mt=o("span","mt-who me");Mt.style.setProperty("--c",f&&f.colour||"#c9a25a"),Mt.textContent=(d?d.name:"You")+" (you)"+(x&&x[1]===0&&v.table==="board"?" \xB7 head of the table":""),j.append(Mt),Q.forEach(tt=>{let L=o("span","mt-who",(tt.owner?"\u265B ":"")+tt.name+(tt.seat[1]===0&&v.table==="board"?" \xB7 head of the table":""));L.style.setProperty("--c",tt.colour),j.append(L)});let Y=m.filter(tt=>!(tt.seat&&tt.seat[0]===v.table));S?Q.length||j.append(o("p","mt-empty",Y.length?Y.length+" more in the palace, not at the table yet.":"Nobody else is here yet. Others see you sitting the moment they walk in.")):j.append(o("p","mt-empty","Live seats need the server; this preview is on its own."))}let at=[];async function wt(){if(c.chat)try{let j=await fetch(c.chat+"?after="+M,{credentials:"same-origin",headers:{Accept:"application/json"}});j.ok&&oe(await j.json())}catch{}}function oe(j){let Q=(j.messages||[]).filter(Y=>Y.id>M);if(!Q.length)return;let Mt=M===0;M=Math.max(M,...Q.map(Y=>Y.id)),p=Math.max(p,j.seq||0),at=at.concat(Q).slice(-100),Q.forEach(Y=>{et(Y),!Mt&&!v&&d&&Y.name!==d.name&&l&&l(Y.name+" at the table: "+Y.text)}),v&&v.log&&(v.log.scrollTop=v.log.scrollHeight)}function et(j){if(!v||!v.log)return;let Q=o("p","mt-msg"+(d&&j.name===d.name?" me":"")),Mt=o("b",null,j.name),Y=m.find(tt=>tt.name===j.name);Mt.style.color=Y?Y.colour:d&&j.name===d.name&&f?f.colour:"",Q.append(Mt,o("span",null,j.text),o("small",null,new Date(j.at*1e3).toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"}))),v.log.append(Q)}function _t(){let j=document.getElementById("pl-who");if(!j)return;let Q=m.length;j.hidden=!1,j.querySelector("b").textContent=String(Q+1),j.title=Q?"In the palace: you, "+m.map(Y=>Y.name).join(", "):"Only you are in the palace right now";let Mt=document.getElementById("pl-who-list");!Mt||Mt.hidden||(Mt.textContent="",Mt.append(o("p","pl-who-row me",(d?d.name:"You")+" (you)")),m.forEach(Y=>{let tt=o("button","pl-who-row","");tt.type="button",tt.style.setProperty("--c",Y.colour),tt.append(o("b",null,(Y.owner?"\u265B ":"")+Y.name),o("small",null,Y.seat?"at the table":n.roomName&&n.roomName(Y.room)||"walking about")),tt.addEventListener("click",()=>{Mt.hidden=!0,n.goTo&&n.goTo(Y)}),Mt.append(tt)}),Q||Mt.append(o("p","pl-who-row empty","Nobody else yet.")))}let Ct=null;function bt(j){let Q=document.getElementById("pl-pick");if(!Q)return;Q.textContent="";let Mt=o("div","pk-card");Q.append(Mt);let Y=o("div","pk-head");if(Y.append(o("small",null,j?"WELCOME"+(d?", "+d.name.toUpperCase():""):"YOUR CHARACTER"),o("b",null,j?"Make your character":"Customise your character")),!j){let dt=o("button","cz-x pk-x","Close \xD7");dt.type="button",dt.addEventListener("click",mt),Y.append(dt)}Mt.append(Y);let tt=J0(Mt,o,f,{envFor:n.envFor}),L=o("div","pk-foot"),Tt=o("button","pl-btn pk-go",j?"Enter the palace \u203A":"Save \u203A");Tt.type="button",L.append(Tt,o("p","pk-note","Everyone signed in sees your character and name. Saved on this device; change it any time with the \u{1F464} button.")),Mt.append(L),Tt.addEventListener("click",()=>{f=tt.look();try{localStorage.setItem(T(),JSON.stringify(f))}catch{}mt(),w(!0)}),Ct=tt,Q.classList.add("on"),Q.setAttribute("aria-hidden","false"),a.classList.add("picking")}function mt(){let j=document.getElementById("pl-pick");Ct&&(Ct.stop(),Ct=null),j&&(j.classList.remove("on"),j.setAttribute("aria-hidden","true"),j.textContent=""),a.classList.remove("picking")}return{start:H,tick:V,claim:G,release:X,mountTable:I,unmountTable:Z,openPicker:()=>bt(!1),get ready(){return S},get look(){return f},get me(){return d},get isOwner(){return!d||d.owner},get others(){return m},set onSeat(j){y=j},toggleWho(){let j=document.getElementById("pl-who-list");j&&(j.hidden=!j.hidden,_t())}}}var Ot=(n=0,t=0,e=0)=>new U(n,t,e),ji=n=>Math.max(0,Math.min(1,n)),kn=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,cf=n=>1-Math.pow(1-n,3),ai=(n,t,e)=>n+(t-n)*e,hf=[0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26],uf=new Set([1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36]);function j0(n,t){let{scene:e,M:i,T:s,box:r,rbox:o,cyl:a,plane:l,floorPlane:c,light:h,glow:u,walls:d,ceiling:f,crest:g,textPlane:x,canvas:m,tex:p,anim:M,clickables:v,floors:y,projectDisplay:O,SERIF:S,MONO:N,BOTTLE:z,BOTTLE_M:T,buildAvatar:E,pose:H,camera:B,R:w,SMALL:k,toast:V,el:G,body:X}=n,I=w.lounge,Z=I.x-I.w/2,xt=I.x+I.w/2,at=I.z-I.d/2,wt=I.z+I.d/2,oe=91,et=()=>(oe=oe*16807%2147483647)/2147483647;function _t(_){let C=new Map;_.children.slice().forEach(R=>{if(!R.isMesh||Array.isArray(R.material)||R.children.length)return;R.updateMatrix();let D=R.material.uuid;C.has(D)||C.set(D,[]),C.get(D).push(R)}),C.forEach(R=>{if(R.length<2)return;let D=R.map(it=>{let gt=it.geometry.index?it.geometry.toNonIndexed():it.geometry.clone();for(let lt of Object.keys(gt.attributes))["position","normal","uv"].includes(lt)||gt.deleteAttribute(lt);return gt.clearGroups(),gt.applyMatrix4(it.matrix),gt}),W=n.mergeGeometries(D,!1);if(!W)return;let vt=new rt(W,R[0].material);vt.castShadow=R[0].castShadow,_.add(vt),R.forEach(it=>_.remove(it))})}let Ct=[],bt=0,mt=(_,C)=>new Promise(R=>{Ct.push({t:0,dur:Math.max(.001,_),fn:C,res:R})}),j=_=>mt(_,()=>{});function Q(_){for(let C=Ct.length-1;C>=0;C--){let R=Ct[C];R.t+=_;let D=ji(R.t/R.dur);R.fn(D),D>=1&&(Ct.splice(C,1),R.res())}}let Mt=_=>new un(_),Y=p(m(512,512,(_,C,R)=>{_.fillStyle="#2a0b10",_.fillRect(0,0,C,R);for(let D=0;D<9e3;D++)_.fillStyle=`rgba(${et()>.5?255:0},0,0,${.05*et()})`,_.fillRect(et()*C,et()*R,2,2);_.strokeStyle="rgba(201,162,90,.5)",_.lineWidth=3;for(let D=-C;D<C*2;D+=128)_.beginPath(),_.moveTo(D,0),_.lineTo(D+R,R),_.stroke(),_.beginPath(),_.moveTo(D,R),_.lineTo(D+R,0),_.stroke();for(let D=0;D<=R;D+=128)for(let W=0;W<=C;W+=128){_.save(),_.translate(W,D),_.fillStyle="#123a3a",_.beginPath(),_.arc(0,0,22,0,7),_.fill(),_.strokeStyle="#c9a25a",_.lineWidth=3,_.stroke();for(let vt=0;vt<8;vt++)_.rotate(Math.PI/4),_.fillStyle="#c9a25a",_.beginPath(),_.ellipse(0,-12,3,8,0,0,7),_.fill();_.restore()}for(let D=64;D<R;D+=128)for(let W=64;W<C;W+=128)_.fillStyle="#c9a25a",_.beginPath(),_.arc(W,D,5,0,7),_.fill()}),2.2),tt=Mt({map:Y,roughness:1,bumpMap:Y,bumpScale:1.2}),L=Mt({color:1006134,roughness:.95,map:s.felt}),Tt=new je({map:i.wood.map,color:5913126,roughness:.28,clearcoat:1,clearcoatRoughness:.12}),dt=new je({map:i.blackMarble.map,roughness:.32,metalness:.05,clearcoat:.5,clearcoatRoughness:.35}),Lt=new je({color:16777215,metalness:0,roughness:.03,transparent:!0,opacity:.22,clearcoat:1,side:Mn,depthWrite:!1,envMapIntensity:1.6}),ot=new je({color:11032090,emissive:3806212,roughness:.1,transparent:!0,opacity:.82,clearcoat:1}),Kt=new je({color:15398655,roughness:.08,transparent:!0,opacity:.55,clearcoat:1,depthWrite:!1}),Vt=new xe({color:new Zt(1,.35,.08)}),F=Mt({color:9210502,roughness:1,map:s.stone});c(I.w/2,I.d,i.herring,I.x-I.w/4,0,I.z),c(I.w/2,I.d,tt,I.x+I.w/4,0,I.z),r(.08,.02,I.d-.4,i.gold,I.x,.01,I.z),d(I,{e:[{o:0,w:3.6,h:4.6}],n:[],s:[],w:[]},i.green,i.stone,i.stone),f(I,i.ceilDark);for(let _=Z+3;_<xt-1;_+=4)r(.22,.3,I.d-.4,Tt,_,I.h-.17,I.z);for(let _=at+3.25;_<wt-1;_+=6.5)r(I.w-.4,.3,.22,Tt,I.x,I.h-.17,_);r(I.w-.4,.02,.02,i.gold,I.x,I.h-.33,at+3.25),r(I.w-.4,.02,.02,i.gold,I.x,I.h-.33,wt-3.25),[[at+.24,I.w-.5,!0],[wt-.24,I.w-.5,!0]].forEach(([_,C])=>{r(C,1.1,.08,Tt,I.x,.55,_),r(C,.04,.1,i.gold,I.x,1.12,_),r(C,.05,.06,i.gold,I.x,3,_)}),[Z+.24,xt-.24].forEach(_=>{[[at+.4,-2.1],[2.1,wt-.4]].forEach(([C,R])=>{r(.08,1.1,R-C,Tt,_,.55,(C+R)/2),r(.1,.04,R-C,i.gold,_,1.12,(C+R)/2)})}),[-7.5,7.5].forEach(_=>{a(.32,.36,I.h,i.white,I.x,I.h/2,_,24),a(.42,.42,.3,i.gold,I.x,.15,_,24),a(.46,.4,.3,i.gold,I.x,I.h-.15,_,24)}),[[-12.4,-3.2],[3.2,12.4]].forEach(([_,C])=>{r(.12,.9,C-_,Tt,I.x,.45,(_+C)/2),r(.14,.04,C-_+.04,i.gold,I.x,.92,(_+C)/2);let R=r(.02,.7,C-_,i.glass,I.x,1.3,(_+C)/2);R.castShadow=!1,r(.05,.05,C-_,i.gold,I.x,1.66,(_+C)/2)});let A={};A.floor=h(I.x+9,6.6,I.z,16764822,80,22),A.lounge=h(I.x-9,5.6,I.z+2,16756848,60,16),A.bj=h(-30,3.4,5.2,16769200,55,8),A.rl=h(-31,3.4,-6.6,16769200,55,8),A.slots=h(-32.6,2.6,10.2,16767144,45,8),A.bar=h(-48,3.3,-11.9,16757864,30,9);let q=new qs(16742960,0,2.5,2);q.userData.prio=400,n.addLight(q);let st=new Yo(.045,0),pt=new fs(.03,.12,6);function yt(_,C,R,D=1){let W=new pe;W.position.set(_,R,C),e.add(W),a(.008,.008,I.h-R,i.gold,0,(I.h-R)/2,0,6,W),[[.7,0],[.48,-.3],[.26,-.58]].forEach(([it,gt])=>{let lt=new rt(new Ke(it*D,.018,8,48),i.gold);lt.rotation.x=Math.PI/2,lt.position.y=gt,W.add(lt);let $t=Math.round(it*40);for(let Nt=0;Nt<$t;Nt++){let Bt=Nt/$t*Math.PI*2,Ht=new rt(Nt%2?st:pt,i.crystal);Ht.position.set(Math.cos(Bt)*it*D,gt-.09,Math.sin(Bt)*it*D),Nt%2||(Ht.rotation.x=Math.PI),W.add(Ht)}for(let Nt=0;Nt<6;Nt++){let Bt=Nt/6*Math.PI*2,Ht=a(.012,.012,.1,i.ledWhite,Math.cos(Bt)*it*D,gt+.06,Math.sin(Bt)*it*D,6,W);Ht.castShadow=!1}});let vt=new rt(new bn(.12,16,12),i.crystal);return vt.position.y=-.78,W.add(vt),u(_,R-.3,C,3.4*D,e,.5),W}yt(-30,5.2,5.6),yt(-31,-6.6,5.6),yt(I.x-9,I.z,5.4,.9);{let _=Z+.45,C=I.z;r(.6,1.4,6,i.blackMarble,_,1.4,C),r(.62,.06,6.1,i.gold,_,2.12,C);let R=new pe;e.add(R),r(.32,.06,5,new xe({color:new Zt(1,.35,.08).multiplyScalar(1.6)}),_+.2,.98,C);for(let it=0;it<40;it++){let gt=new rt(new Pc(.05+et()*.05,0),i.black);gt.position.set(_+.1+et()*.2,1.02,C-2.4+et()*4.8),gt.rotation.set(et()*3,et()*3,0),e.add(gt)}r(.02,.85,5.2,i.glass,_+.32,1.4,C).castShadow=!1;let D=p(m(64,128,it=>{let gt=it.createRadialGradient(32,96,2,32,80,60);gt.addColorStop(0,"rgba(255,240,200,1)"),gt.addColorStop(.25,"rgba(255,170,60,.9)"),gt.addColorStop(.6,"rgba(230,80,20,.5)"),gt.addColorStop(1,"rgba(120,20,0,0)"),it.fillStyle=gt,it.beginPath(),it.moveTo(32,4),it.bezierCurveTo(60,50,64,100,32,126),it.bezierCurveTo(0,100,4,50,32,4),it.fill()})),W=[];for(let it=0;it<34;it++){let gt=new $i(new Di({map:D,transparent:!0,depthWrite:!1,blending:Kn}));gt.userData={z:C-2.3+it/33*4.6,o:et()*10,s:.7+et()*.5},R.add(gt),W.push(gt)}M.push(it=>W.forEach(gt=>{let lt=gt.userData,$t=.75+.25*Math.sin(it*9+lt.o)*Math.sin(it*5.3+lt.o*2);gt.position.set(_+.2,1.05+.22*$t*lt.s,lt.z+Math.sin(it*3+lt.o)*.04),gt.scale.set(.28*lt.s,.55*$t*lt.s,1),gt.material.opacity=.85*$t})),r(.2,3,4,i.blackMarble,_-.1,4.1,C),g(_+.02,4.3,C,.7,Math.PI/2);let vt=h(_+1.2,1.4,C,16747066,90,16);M.push(it=>{let gt=.8+.2*Math.sin(it*11)*Math.sin(it*7.3+1)+.08*Math.sin(it*23);vt.intensity=90*n.LIGHT_K*gt,R.scale.y=.8+.35*gt})}let qt=(_,C,R)=>{let D=new pe;D.position.set(_,0,C),D.rotation.y=R,e.add(D),o(3.2,.5,1.1,.18,i.leather,0,.38,0,D),o(3.2,.7,.3,.14,i.leather,0,.85,-.45,D),o(.3,.55,1.1,.14,i.leather,-1.55,.7,0,D),o(.3,.55,1.1,.14,i.leather,1.55,.7,0,D);for(let W=-1;W<=1;W++)for(let vt=0;vt<2;vt++){let it=new rt(new bn(.03,6,4),i.brass);it.position.set(W*.9,.7+vt*.25,-.29),D.add(it)}},Dt={x:Z+6,z:I.z};qt(Dt.x,Dt.z-3.2,0),qt(Dt.x,Dt.z+3.2,Math.PI),r(1.9,.42,1.2,Tt,Dt.x,.21,Dt.z),r(1.94,.03,1.24,i.gold,Dt.x,.43,Dt.z),n.rugPlane(10,9,Dt.x+.6,Dt.z);let Wt=(_,C,R)=>{let D=new pe;return D.position.set(_,0,C),D.rotation.y=R,e.add(D),o(1,.45,1,.14,i.leather,0,.35,0,D),o(1,.95,.25,.12,i.leather,0,.9,-.42,D),o(.22,.55,1,.1,i.leather,-.46,.62,0,D),o(.22,.55,1,.1,i.leather,.46,.62,0,D),D},ye=[];function At(_,C,R){let D=new pe;D.position.set(_,C,R),e.add(D);let W=new rt(new be(.09,.08,.035,8),new je({color:6976640,roughness:.08,metalness:.3,transparent:!0,opacity:.6,clearcoat:1}));W.position.y=.018,D.add(W);let vt=new rt(new be(.065,.06,.01,24),i.black);vt.position.y=.03,D.add(vt);for(let it=0;it<4;it++){let gt=new rt(new Ye(.03,.012,.022),i.black),lt=it*Math.PI/2;gt.position.set(Math.cos(lt)*.082,.038,Math.sin(lt)*.082),gt.rotation.y=-lt,D.add(gt)}return ye.push(D.position.clone().setY(C+.04)),D}At(Dt.x+.5,.45,Dt.z+.2);let Rt=[{x:Z+11.4,z:I.z+3.2,ry:-Math.PI/2-.45},{x:Z+11.4,z:I.z-2.6,ry:-Math.PI/2+.45}];Rt.forEach(_=>Wt(_.x,_.z,_.ry)),a(.3,.3,.62,Tt,Z+11.2,.31,I.z+.3,20),a(.31,.31,.02,i.gold,Z+11.2,.625,I.z+.3,20),At(Z+11.05,.63,I.z+.42),Wt(Z+14.6,wt-2.6,Math.PI+.3),Wt(Z+3.4,wt-2.2,Math.PI-.4);for(let _=0;_<4;_++){let C=m(256,192,(D,W,vt)=>{let it=D.createLinearGradient(0,0,W,vt);it.addColorStop(0,"#2b2a20"),it.addColorStop(1,"#0e0d09"),D.fillStyle=it,D.fillRect(0,0,W,vt),D.strokeStyle="#c9a25a",D.lineWidth=3,D.beginPath(),D.moveTo(0,vt*.75);for(let gt=0;gt<=W;gt+=16)D.lineTo(gt,vt*(.62+et()*.1));D.stroke(),D.fillStyle="rgba(243,223,176,.8)",D.font=`500 22px ${S}`,D.fillText(["ASCOT","CHELTENHAM","EPSOM","AINTREE"][_],16,36)}),R=[Z+2.6,Z+5.6,Z+12.4,Z+15.4][_];r(1.7,1.3,.06,i.gold,R,2.2,wt-.28),x(C,1.5,1.1,R,2.2,wt-.32,Math.PI,!1)}t.forEach((_,C)=>{let R=t.length,D=-31+(C-(R-1)/2)*4.3;O(_,"board",D,4.7,at+.32,0,3.4,2.1)});for(let _ of[Z+4.1,Z+13.9]){let C=wt-.3;r(.18,.34,.04,i.gold,_,3.55,C);let R=new rt(new be(.11,.17,.26,24,1,!0),new un({color:15783592,emissive:16756832,emissiveIntensity:.9,side:Mn,roughness:.9}));R.position.set(_,3.78,C-.3),e.add(R),u(_,3.8,C-.3,1,e,.6)}function zt(_,C,R,D){let W;try{W=E(_)}catch{W=E({char:"threepiece"})}W.position.set(C,0,R),W.rotation.y=D,e.add(W),W.traverse(it=>{it.isMesh&&(it.castShadow=!0)});let vt=it=>W.userData.arms[it].el.children.find(gt=>gt.isGroup);return W.userData.hand=vt,W}let Qt=Ot(),Yt=Ot();function _e(_,C,R,D=1){let W=_.userData.arms[C];_.updateMatrixWorld(!0),W.sh.parent.updateMatrixWorld(!0),Yt.setFromMatrixPosition(W.sh.matrixWorld),Qt.copy(R).sub(Yt);let vt=new Mi;_.getWorldQuaternion(vt),Qt.applyQuaternion(vt.invert());let it=_.scale.x||1;Qt.divideScalar(it);let gt=.3,lt=.3,$t=Math.max(.08,Math.min(gt+lt-.002,Qt.length())),Nt=Math.atan2(Qt.x,Math.hypot(Qt.y,Qt.z))*.9,Bt=Math.atan2(Qt.z,-Qt.y),Ht=Math.acos(ji((gt*gt+$t*$t-lt*lt)/(2*gt*$t))),de=Math.PI-Math.acos(Math.max(-1,Math.min(1,(gt*gt+lt*lt-$t*$t)/(2*gt*lt))));W.sh.rotation.x=ai(W.sh.rotation.x,-(Bt-Ht),D),W.sh.rotation.z=ai(W.sh.rotation.z,Nt,D),W.sh.rotation.y=0,W.el.rotation.x=ai(W.el.rotation.x,-de,D)}let ge=(_,C,R=Ot())=>{let D=_.userData.hand(C);return D.updateWorldMatrix(!0,!1),R.setFromMatrixPosition(D.matrixWorld).add(Ot(0,-.04,0).applyQuaternion(D.getWorldQuaternion(new Mi)))},we=(_,C=Ot())=>{let R=_.userData.head;return R.updateWorldMatrix(!0,!1),C.setFromMatrixPosition(R.matrixWorld)},$=_=>Ot(Math.sin(_.rotation.y),0,Math.cos(_.rotation.y)),Xt=[],ut=(_,C,R,D)=>{let W=zt(_,C,R,D);return Xt.push(W),W},St=ut({char:"threepiece",top:"#16161b",legs:"#16161b",hairstyle:"slick",hair:0,tie:"bow",skin:2,colour:"#c9a25a"},-30,4.32,0),Jt=ut({char:"threepiece",top:"#3a0f18",legs:"#16161b",hairstyle:"bun",hair:1,tie:"bow",skin:0,build:0,colour:"#c9a25a"},-32.1,-7.95,0),ee=ut({char:"threepiece",top:"#efebe2",legs:"#16161b",hairstyle:"short",hair:3,beard:"moustache",tie:"bow",skin:1,colour:"#c9a25a"},-48,-11.05,0),Ce=ut({char:"suit",top:"#1c2a4a",legs:"#1c2a4a",hairstyle:"quiff",hair:4,glasses:"round",tie:"tie",skin:3,colour:"#8fb4ff"},-24,-11.7,0);Jt.rotation.y=0;let Sn=new Set,Tn={x:-30,z:5.2},me=new pe;me.position.set(Tn.x,0,Tn.z),e.add(me);{let _=new Ui;_.moveTo(-1.6,.35),_.lineTo(1.6,.35),_.absellipse(0,.35,1.6,1.5,0,Math.PI,!0);let C=new rt(new ws(_,{depth:.1,bevelEnabled:!0,bevelThickness:.02,bevelSize:.03,bevelSegments:2,curveSegments:48}),Tt);C.rotation.x=-Math.PI/2,C.position.y=.8,C.castShadow=C.receiveShadow=!0,me.add(C);let R=m(1024,480,(re,Ee,De)=>{let nn=re.createRadialGradient(Ee/2,De*.2,40,Ee/2,De*.4,Ee*.7);nn.addColorStop(0,"#1b7a4c"),nn.addColorStop(1,"#0a3d25"),re.fillStyle=nn,re.fillRect(0,0,Ee,De);for(let vn=0;vn<12e3;vn++)re.fillStyle=`rgba(0,0,0,${.06*Math.random()})`,re.fillRect(Math.random()*Ee,Math.random()*De,1.5,1.5);let fn=(vn,Ns,_a,Al)=>{re.save(),re.translate(Ee/2,-40),re.font=`600 ${_a}px ${S}`,re.fillStyle=Al,re.textAlign="center";let Kf=_a*.62/Ns,mg=-(vn.length-1)*Kf/2;for(let Rl=0;Rl<vn.length;Rl++){let gg=mg+Rl*Kf;re.save(),re.rotate(-gg),re.translate(0,Ns),re.fillText(vn[Rl],0,0),re.restore()}re.restore()};fn("BLACKJACK PAYS 3 TO 2",250,30,"#e8cf8a"),fn("DEALER MUST STAND ON 17 AND DRAW TO 16",300,19,"rgba(243,231,207,.8)"),re.strokeStyle="rgba(232,207,138,.75)",re.lineWidth=3,re.beginPath(),re.ellipse(Ee/2,-40,340,330,0,0,Math.PI),re.stroke(),re.font=`500 15px ${N}`,re.fillStyle="rgba(232,207,138,.75)",re.textAlign="center";for(let vn=-2;vn<=2;vn++){let Ns=Math.PI/2+vn*.36,_a=Ee/2+Math.cos(Ns)*1.2/3.2*Ee*.92,Al=(.35+Math.sin(Ns)*1.08)/1.5*De;re.strokeStyle=vn?"rgba(243,231,207,.55)":"#e8cf8a",re.lineWidth=vn?3:4,re.beginPath(),re.arc(_a,Al,36,0,7),re.stroke(),vn||(re.beginPath(),re.arc(_a,Al,30,0,7),re.stroke())}re.fillStyle="#e8cf8a",re.font=`500 22px ${S}`,re.fillText("PARAGI",Ee/2,40)}),D=p(R),W=new mr(_,48),vt=W.attributes.uv,it=W.attributes.position;for(let re=0;re<vt.count;re++)vt.setXY(re,(it.getX(re)+1.6)/3.2,(it.getY(re)+1.15)/1.5);let gt=new rt(W,new un({map:D,roughness:.95,bumpMap:s.felt,bumpScale:.6}));gt.rotation.x=-Math.PI/2,gt.position.y=.925,gt.receiveShadow=!0,me.add(gt),gt.userData.sit="casino",v.push(gt);let $t=new Gr(0,.35,1.6,1.5,0,Math.PI,!0).getPoints(64).map(re=>Ot(re.x,.935,-re.y)),Nt=new rt(new $a(new di($t),96,.05,10,!1),i.blackLeather);Nt.castShadow=!0,me.add(Nt);let Bt=new rt(new $a(new di($t.map(re=>re.clone().multiply(Ot(1.035,1,1)).setY(.91))),96,.012,6,!1),i.gold);me.add(Bt),r(3.24,.05,.1,i.gold,0,.93,-.36,me),a(.4,.55,.78,Tt,0,.39,.1,24,me),a(.6,.6,.04,i.gold,0,.02,.1,24,me),r(.86,.02,.2,i.black,0,.93,-.2,me);let Ht=[2777e3,8003466,1184274,11538974,2777e3,8003466,1184274,11538974],de={},yn=new be(.026,.026,.005,16);Ht.forEach((re,Ee)=>{de[re]=de[re]||Mt({color:re,roughness:.4});for(let De=0;De<10;De++){let nn=new rt(yn,de[re]);nn.rotation.z=Math.PI/2,nn.position.set(-.37+Ee*.105+De*.0055,.962,-.2),me.add(nn)}});let wn=new pe;wn.position.set(1.02,.93,-.42),wn.rotation.y=-.5,me.add(wn),o(.16,.1,.3,.02,i.black,0,.05,0,wn),r(.13,.004,.2,Mt({color:5902368,roughness:.6}),0,.1,.02,wn),r(.15,.02,.03,i.gold,0,.06,.15,wn),o(.14,.07,.2,.015,i.glass,-1.04,.965,-.42,me).castShadow=!1;for(let re=-2;re<=2;re++){let Ee=Math.PI/2+re*.36,De=Math.cos(Ee)*2.05,nn=.35+Math.sin(Ee)*1.85-.35,fn=new pe;fn.position.set(De,0,nn+.35),fn.rotation.y=Math.atan2(-De,-(nn+.35))+Math.PI,me.add(fn),a(.3,.3,.12,i.blackLeather,0,.58,0,24,fn);let vn=new rt(new be(.32,.3,.45,24,1,!0,-1.2,2.4),i.blackLeather);vn.material.side=Mn,vn.position.set(0,.86,0),vn.rotation.y=Math.PI,fn.add(vn),a(.04,.05,.5,i.chrome,0,.27,0,10,fn),a(.26,.3,.03,i.gold,0,.02,0,24,fn)}}let wi=.1,os=.14,lo=new Map,pl=p(m(176,248,(_,C,R)=>{_.fillStyle="#fbf8f0",_.beginPath(),_.roundRect(0,0,C,R,14),_.fill(),_.fillStyle="#5a1020",_.beginPath(),_.roundRect(10,10,C-20,R-20,8),_.fill(),_.strokeStyle="rgba(214,177,106,.85)",_.lineWidth=2;for(let D=-R;D<C+R;D+=14)_.beginPath(),_.moveTo(D,10),_.lineTo(D+R,R+10),_.stroke(),_.beginPath(),_.moveTo(D+R,10),_.lineTo(D,R+10),_.stroke();_.strokeStyle="#d6b16a",_.lineWidth=4,_.strokeRect(18,18,C-36,R-36),_.save(),_.translate(C/2,R/2),_.fillStyle="#5a1020",_.beginPath();for(let D=0;D<6;D++){let W=D/6*Math.PI*2+Math.PI/6;_.lineTo(Math.cos(W)*34,Math.sin(W)*34)}_.closePath(),_.fill(),_.strokeStyle="#e8cf8a",_.lineWidth=3,_.stroke(),_.restore()})),Ls=new un({map:pl,roughness:.5,transparent:!0,alphaTest:.5});function da(_){let C=_.r+_.s;if(lo.has(C))return lo.get(C);let R=_.s==="\u2665"||_.s==="\u2666",D=R?"#b0121e":"#141414",W=p(m(176,248,(it,gt,lt)=>{it.fillStyle="#fbf8f0",it.beginPath(),it.roundRect(0,0,gt,lt,14),it.fill(),it.strokeStyle="rgba(0,0,0,.15)",it.lineWidth=2,it.stroke(),it.fillStyle=D,it.textAlign="center";let $t=()=>{it.font="700 44px Georgia, serif",it.fillText(_.r,28,48),it.font="36px Georgia, serif",it.fillText(_.s,28,84)};if($t(),it.save(),it.translate(gt,lt),it.rotate(Math.PI),$t(),it.restore(),"JQK".includes(_.r))it.strokeStyle="#c9a25a",it.lineWidth=3,it.strokeRect(40,36,gt-80,lt-72),it.fillStyle=R?"rgba(176,18,30,.12)":"rgba(20,20,20,.08)",it.fillRect(42,38,gt-84,lt-76),it.fillStyle=D,it.font="700 74px Georgia, serif",it.fillText(_.r,gt/2,lt/2+8),it.font="34px Georgia, serif",it.fillText(_.s,gt/2,lt/2+52);else if(_.r==="A")it.font="110px Georgia, serif",it.fillText(_.s,gt/2,lt/2+32);else{let Nt=+_.r,Bt=Nt<=3?[gt/2]:[gt/2-30,gt/2+30],Ht=Math.ceil(Nt/Bt.length);it.font="40px Georgia, serif";let de=0;Bt.forEach(yn=>{let wn=Math.min(Ht,Nt-de);for(let re=0;re<wn;re++){let Ee=60+(wn===1?72:re*(150/(wn-1)));it.save(),it.translate(yn,Ee+12),Ee>lt/2+4&&it.rotate(Math.PI),it.fillText(_.s,0,0),it.restore(),de++}}),Nt>7&&Nt%2&&it.fillText(_.s,gt/2,lt/2+12)}})),vt=new un({map:W,color:13617856,roughness:.6,alphaTest:.5});return lo.set(C,vt),vt}let fa=new si(wi,os);function ml(_){let C=new pe,R=new rt(fa,da(_));R.rotation.x=-Math.PI/2,R.position.y=5e-4;let D=new rt(fa,Ls);return D.rotation.x=Math.PI/2,D.position.y=-5e-4,R.castShadow=D.castShadow=!0,C.add(R,D),me.add(C),C}let co=Ot(.98,1.03,-.32),gl=Ot(-1.04,1,-.42),Xe={cards:[],pc:0,dc:0,hole:null,bet:null,betAmt:0,keepAmt:0,clearAt:0},xl={5e3:11538974,1e3:1447446,500:6954890,100:2777e3},pa=p(m(128,16,(_,C,R)=>{_.fillStyle="#fff",_.fillRect(0,0,C,R),_.fillStyle="#000";for(let D=0;D<C;D+=16)_.fillRect(D,0,8,R)})),gh=p(m(64,64,_=>{_.fillStyle="#fff",_.beginPath(),_.arc(32,32,32,0,7),_.fill(),_.fillStyle="#000";for(let C=0;C<8;C++)_.save(),_.translate(32,32),_.rotate(C/8*Math.PI*2),_.fillRect(-4,-32,8,9),_.restore();_.strokeStyle="#d6b16a",_.lineWidth=2,_.beginPath(),_.arc(32,32,19,0,7),_.stroke()})),yl={};Object.entries(xl).forEach(([_,C])=>{let R=Mt({color:C,roughness:.35,map:pa}),D=Mt({color:C,roughness:.35,map:gh});R.map=pa.clone(),R.map.needsUpdate=!0,yl[_]=[R,D,D]});let xh=new be(.026,.026,.0055,24);function P(_,C){let R=new pe;C.add(R);let D=_,W=0,vt=0;for(let it of[5e3,1e3,500,100])for(;D>=it&&W<40;){let gt=new rt(xh,yl[it]),lt=W%14;W&&lt===0&&vt++,gt.position.set(vt*.058,.003+lt*.0056,0),gt.rotation.y=Math.random()*6,gt.castShadow=!0,R.add(gt),D-=it,W++}return R}let nt=Ot(0,.928,.8),ct=Ot(0,.95,-.2);function ht(_){Xe.bet&&(me.remove(Xe.bet),Xe.bet=null),Xe.betAmt=_,_>0&&(Xe.bet=P(_,me),Xe.bet.position.copy(nt))}async function K(_,C,R,D=0){let W=_.position.clone();await mt(R,vt=>{let it=kn(vt);_.position.lerpVectors(W,C,it),_.position.y+=Math.sin(vt*Math.PI)*D})}let Ut=null;async function ie(_,C,R){let D=_==="d"?Xe.dc++:Xe.pc++,W=ml(C);W.rotation.z=Math.PI,W.position.copy(co),W.rotation.y=-.5;let vt=_==="d"?Ot(-.14+D*.1,.929+D*.0012,-.02):Ot(-.05+D*.062,.929+D*.0012,.58-D*.03),it=(Math.random()-.5)*.08,gt=!R;Xe.cards.push(W),R&&(Xe.hole=W);let lt=W.position.clone(),$t=1;await mt(.18,Nt=>{Ut={i:$t,target:me.localToWorld(lt.clone().add(Ot(0,.02,0))),w:cf(Nt)}}),await mt(.42,Nt=>{let Bt=cf(Nt);W.position.lerpVectors(lt,vt,Bt),W.position.y+=Math.sin(Nt*Math.PI)*.07,W.rotation.y=ai(-.5,it,Bt),gt&&(W.rotation.z=Math.PI*(1-ji((Nt-.15)/.7))),Ut={i:$t,target:me.localToWorld(W.position.clone().add(Ot(0,.03,0))),w:Nt<.6?1:1-(Nt-.6)/.4}}),W.position.copy(vt),gt&&(W.rotation.z=0),Ut=null}async function fe(){let _=Xe.hole;if(!_)return;Xe.hole=null;let C=_.position.clone();await mt(.45,R=>{let D=kn(R);_.rotation.z=Math.PI*(1-D),_.position.y=C.y+Math.sin(R*Math.PI)*.05,_.position.x=C.x+Math.sin(R*Math.PI)*.03,Ut={i:0,target:me.localToWorld(_.position.clone().add(Ot(0,.02,0))),w:Math.sin(R*Math.PI)}}),_.position.copy(C),_.rotation.z=0,Ut=null}async function ue(){let _=Xe.cards.splice(0);Xe.pc=0,Xe.dc=0,Xe.hole=null,_.length&&(await Promise.all(_.map(async(C,R)=>{await j(R*.05);let D=gl.clone().add(Ot(0,R*.001,0)),W=C.position.clone();await mt(.4,vt=>{let it=kn(vt);C.position.lerpVectors(W,D,it),C.position.y+=Math.sin(vt*Math.PI)*.05,C.rotation.z=C.rotation.z>1?Math.PI:ai(0,Math.PI,it),Ut={i:0,target:me.localToWorld(C.position.clone()),w:Math.sin(vt*Math.PI)}}),me.remove(C)})),Ut=null)}async function Ae(_,C){let R=Xe.bet;if(Xe.clearAt=bt+2.6,_==="lose"&&R&&(await j(.4),await K(R,ct.clone(),.5,.04),me.remove(R),Xe.bet=null),(_==="win"||_==="bj")&&R){let D=P(Math.floor(C*(_==="bj"?1.5:1)),me);D.position.copy(ct),await j(.3),await K(D,nt.clone().add(Ot(.08,0,.02)),.55,.05),await j(.6),await Promise.all([K(D,Ot(.1,.93,1.35),.45),K(R,Ot(0,.93,1.35),.45)]),me.remove(D),me.remove(R),Xe.bet=null}_==="push"&&R&&await j(.9),await j(.3),Xe.clearAt&&ht(Xe.keepAmt)}let Se={x:-31,z:-6.6},jt=new pe;jt.position.set(Se.x,0,Se.z),e.add(jt);let ae={W:0,wv:.5,spin:null,ball:{a:0,r:.43,y:.035},bets:[],chips:[],pending:null,busyUntil:0,dolly:null},Ze={w:2.2,h:1.5,cx:.55},cn=_=>{if(typeof _=="number"){if(_===0)return[134,104];let R=Math.floor((_-1)/3),D=3-(_-R*3);return[163+R*28,54+D*50]}return[178+["red","black","odd","even","low","high"].indexOf(_)*56,206]},Xn=_=>{let[C,R]=cn(_);return Ot(Ze.cx+(C/512-.5)*Ze.w,.935,(R/256-.5)*Ze.h)};{o(3.4,.9,1.8,.08,Tt,0,.45,0,jt),r(3.44,.04,1.84,i.gold,0,.9,0,jt);let _=p(m(512,256,(R,D,W)=>{R.fillStyle="#0f4a2e",R.fillRect(0,0,D,W);for(let vt=0;vt<5e3;vt++)R.fillStyle=`rgba(0,0,0,${.07*Math.random()})`,R.fillRect(Math.random()*D,Math.random()*W,1.5,1.5);R.strokeStyle="#e8d9b0",R.lineWidth=2;for(let vt=0;vt<12;vt++)for(let it=0;it<3;it++){let gt=vt*3+(3-it);R.fillStyle=uf.has(gt)?"#a3121e":"#111",R.fillRect(150+vt*28,30+it*50,26,48),R.fillStyle="#f3e7cf",R.font="600 14px Inter",R.textAlign="center",R.fillText(String(gt),163+vt*28,60+it*50)}R.fillStyle="#0e6b3a",R.fillRect(120,30,28,148),R.fillStyle="#f3e7cf",R.fillText("0",134,108),R.strokeRect(118,28,370,152),["RED","BLACK","ODD","EVEN","1-18","19-36"].forEach((vt,it)=>{R.fillStyle=it===0?"#a3121e":it===1?"#111":"rgba(0,0,0,.15)",R.fillRect(151+it*56,188,54,36),R.strokeRect(151+it*56,188,54,36),R.fillStyle="#f3e7cf",R.font="600 12px Inter",R.fillText(vt,178+it*56,210)}),R.textAlign="left",R.font="500 18px Cinzel, serif",R.fillStyle="#d6b16a",R.fillText("PARAGI",14,236)})),C=l(Ze.w,Ze.h,new un({map:_,roughness:.95,bumpMap:s.felt,bumpScale:.5}),Ze.cx,.925,0,0,-Math.PI/2,jt);C.receiveShadow=!0,r(3.2,.02,1.6,L,0,.912,0,jt),C.userData.sit="roulette",v.push(C);for(let R of[-.2,.9]){let D=new pe;D.position.set(R,0,1.45),jt.add(D),a(.25,.25,.08,i.blackLeather,0,.82,0,16,D),a(.03,.1,.8,i.brass,0,.41,0,8,D)}}let Be=-1.05,ce=new pe;ce.position.set(Be,.93,0),jt.add(ce);let dn=new pe;dn.userData.dyn=1,dn.position.y=.02,ce.add(dn);let He=new rt(new bn(.016,16,12),new je({color:16777215,roughness:.1,clearcoat:1}));He.castShadow=!0,He.userData.dyn=1,ce.add(He);{let _=Nt=>Nt.map(([Bt,Ht])=>new Et(Bt,Ht)),C=new rt(new bi(_([[0,-.02],[.74,-.02],[.78,.02],[.8,.1],[.76,.13],[.7,.12],[.62,.07],[.5,.03]]),72),Tt);C.castShadow=C.receiveShadow=!0,ce.add(C),ce.add(new rt(new bi(_([[.68,.118],[.6,.07],[.52,.045]]),72),new je({color:2758412,roughness:.25,clearcoat:1,clearcoatRoughness:.05})));let R=new rt(new Ke(.785,.018,10,96),i.gold);R.rotation.x=Math.PI/2,R.position.y=.12,ce.add(R);for(let Nt=0;Nt<8;Nt++){let Bt=Nt/8*Math.PI*2,Ht=new rt(new fs(.012,.05,4),i.gold);Ht.position.set(Math.cos(Bt)*.58,.07,Math.sin(Bt)*.58),Ht.rotation.z=Math.PI/2,Ht.rotation.y=-Bt,ce.add(Ht)}let D={r:new je({color:10227483,roughness:.3,clearcoat:1}),b:new je({color:789516,roughness:.3,clearcoat:1}),z:new je({color:879160,roughness:.3,clearcoat:1})},W=Math.PI*2/37;hf.forEach((Nt,Bt)=>{let Ht=Bt*W,de=Nt===0?D.z:uf.has(Nt)?D.r:D.b,yn=new rt(new Ni(.36,.5,3,1,Ht,W),de);yn.rotation.x=-Math.PI/2,yn.position.y=.015,dn.add(yn);let wn=new rt(new Ni(.5,.56,3,1,Ht,W),de);wn.rotation.x=-Math.PI/2,wn.position.y=.03,dn.add(wn);let re=new rt(new Ye(.14,.035,.006),i.gold);re.position.set(Math.cos(Ht)*.43,.032,-Math.sin(Ht)*.43),re.rotation.y=Ht,dn.add(re)});let vt=p(m(512,512,Nt=>{Nt.translate(256,256),Nt.fillStyle="#f3e7cf",Nt.font="600 22px Inter",Nt.textAlign="center",hf.forEach((Bt,Ht)=>{Nt.save(),Nt.rotate(-(Ht+.5)*W+Math.PI/2),Nt.fillText(String(Bt),0,-232),Nt.restore()})})),it=new rt(new Ei(.56,64),new xe({map:vt,transparent:!0,depthWrite:!1}));it.rotation.x=-Math.PI/2,it.rotation.z=Math.PI/2,it.position.y=.034,dn.add(it),dn.add(new rt(new bi(_([[.37,.02],[.34,.05],[.2,.1],[.08,.13],[0,.14]]),64),Tt)),dn.add(new rt(new bi(_([[.2,.1],[.1,.13],[.04,.15],[0,.16]]),48),i.gold));let gt=new rt(new be(.018,.025,.14,12),i.gold);gt.position.y=.23,dn.add(gt);for(let Nt=0;Nt<4;Nt++){let Bt=new rt(new be(.008,.008,.2,8),i.gold);Bt.rotation.z=Math.PI/2,Bt.rotation.y=Nt*Math.PI/2,Bt.position.y=.27,dn.add(Bt);let Ht=new rt(new bn(.02,12,8),i.gold);Ht.position.set(Math.cos(Nt*Math.PI/2)*.1,.27,Math.sin(Nt*Math.PI/2)*.1),dn.add(Ht)}let lt=new rt(new bn(.03,12,8),i.gold);lt.position.y=.31,dn.add(lt);let $t=new rt(new be(.8,.8,.35,24),new xe({visible:!1}));$t.position.y=.1,ce.add($t),$t.userData.sit="roulette",v.push($t)}_t(dn);let Ai=Math.PI*2/37,Ds=_=>(hf.indexOf(_)+.5)*Ai;ae.ball.k=0,ae.last=0;function ci(){let _=ae.ball,C=_.inPocket!=null?ae.W+Ds(_.inPocket):_.a;He.position.set(Math.cos(C)*_.r,_.y,-Math.sin(C)*_.r)}ae.ball.inPocket=0;let yi=new pe;yi.userData.dyn=1;{let _=new rt(new be(.018,.022,.06,12),i.crystal);_.position.y=.03,yi.add(_);let C=new rt(new bn(.02,12,8),i.gold);C.position.y=.065,yi.add(C)}yi.visible=!1,jt.add(yi);function sn(_){ae.chips.forEach(C=>jt.remove(C)),ae.chips=[],ae.bets=_,_.forEach(([C,R])=>{let D=P(R,jt);D.scale.setScalar(.8),D.position.copy(Xn(C)),D.userData.key=C,ae.chips.push(D)})}async function Hi(_,C){let R=C/1e3;ae.busyUntil=bt+R+3.2,yi.visible=!1;let D=ae.ball,W=ae.W,vt=Ds(_);await mt(.5,de=>{Ge.croupier={i:0,target:jt.localToWorld(Ot(Be+.45,1,.35)),w:Math.sin(de*Math.PI)}});let it=7+Math.random()*2,gt=1.6+Math.random()*.6,lt=W+vt+it*Math.PI*2+Math.random()*.6;D.inPocket=null,ae.spin={t:0,dur:R-.5,W0:W,wTurns:gt,A0:lt,pa:vt,win:_},await j(R-.5),ae.spin=null,D.inPocket=_,D.r=.43,D.y=.035,ae.W=W+gt*Math.PI*2,await mt(.6,de=>{Ge.croupier={i:0,target:jt.localToWorld(Xn(_).add(Ot(0,.05,0))),w:Math.sin(de*Math.PI)},de>.5&&(yi.visible=!0,yi.position.copy(Xn(_)).add(Ot(0,-.005,0)))});let $t=_===0?"green":uf.has(_)?"red":"black",Nt=de=>typeof de=="number"?de===_:_!==0&&(de===$t||de==="odd"&&_%2||de==="even"&&_%2===0||de==="low"&&_<=18||de==="high"&&_>=19),Bt=ae.chips.filter(de=>!Nt(de.userData.key)),Ht=ae.chips.filter(de=>Nt(de.userData.key));await Promise.all(Bt.map((de,yn)=>j(yn*.05).then(()=>K(de,Ot(Be+.6,.935,-.55),.5,.02)).then(()=>jt.remove(de)))),await Promise.all(Ht.map(de=>{let yn=P(Math.min(4e4,(ae.bets.find(([wn])=>wn===de.userData.key)||[0,100])[1]*(typeof de.userData.key=="number"?35:1)),jt);return yn.scale.setScalar(.8),yn.position.set(Be+.6,.935,-.55),K(yn,de.position.clone().add(Ot(.05,0,.02)),.6,.04).then(()=>j(.5)).then(()=>Promise.all([K(yn,Ot(de.position.x,.935,1.1),.4),K(de,Ot(de.position.x,.935,1.1),.4)])).then(()=>{jt.remove(yn),jt.remove(de)})})),ae.chips=[],ae.pending&&(sn(ae.pending),ae.pending=null)}function wr(_){let C=ae.spin,R=ae.ball;if(!C){ae.W+=ae.wv*_,ci(),dn.rotation.y=ae.W;return}C.t+=_;let D=ji(C.t/C.dur),W=1-Math.pow(1-D,2.2);ae.W=C.W0+C.wTurns*Math.PI*2*W,dn.rotation.y=ae.W;let vt=1-Math.pow(1-D,1.7),it=(C.A0-(C.W0+C.pa))*(1-vt),gt=ae.W+C.pa+it,lt=ji((D-.62)/.2);R.r=ai(.645,.43,kn(lt)),R.y=ai(.105,.035,kn(lt))+(lt>0&&D<.93?Math.abs(Math.sin(D*70))*.018*(1-D)*4*Math.min(1,lt*3):0),He.position.set(Math.cos(gt)*R.r,R.y,-Math.sin(gt)*R.r)}let Ge={},Gi=[],vi=Zr.length,vl=p(m(vi*128,128,_=>{for(let C=0;C<vi;C++){let R=_.createLinearGradient(C*128,0,C*128+128,0);R.addColorStop(0,"#d9d3c4"),R.addColorStop(.5,"#fffdf6"),R.addColorStop(1,"#d9d3c4"),_.fillStyle=R,_.fillRect(C*128,0,128,128),_.save(),_.translate(C*128+64,64),_.rotate(Math.PI/2),Zc(_,Zr[C],92),_.restore(),_.fillStyle="rgba(0,0,0,.12)",_.fillRect(C*128,0,2,128)}})),Hm=Mt({map:vl,roughness:.5}),Gm=new je({color:16777215,roughness:.05,transparent:!0,opacity:.07,clearcoat:1,depthWrite:!1,envMapIntensity:.5}),Vm=new xe({color:16724016,transparent:!0,opacity:.7}),Hf=[["GOLDEN","SEVENS"],["ROYAL","CROWN"],["DIAMOND","MILE"],["LUCKY","SHOE"],["CHERRY","GOLD"],["THE","JACKPOT"]],Wm=new bn(.014,8,6);function Xm(_,C,R){let D=new pe;D.position.set(_,0,C),D.rotation.y=Math.PI,e.add(D);let W=[5902368,1055283,1321506,2759182,3804952,1118481][R],vt=new je({color:W,roughness:.3,metalness:.4,clearcoat:1,clearcoatRoughness:.1});r(.72,.78,.62,Tt,0,.39,0,D),r(.74,.03,.64,i.gold,0,.79,0,D),o(.66,1.02,.52,.05,vt,0,1.3,-.02,D),r(.62,.1,.3,vt,0,.9,.3,D).rotation.x=-.35,[[-.2,16728128],[-.07,16765024],[.06,4243711],[.19,4259728]].forEach(([Ee,De])=>{let nn=a(.022,.022,.015,new xe({color:new Zt(De).multiplyScalar(1.2)}),Ee,.955,.33,12,D);nn.rotation.x=-.35}),[[0,1.5,.5,.03],[0,1.16,.5,.03],[-.235,1.33,.03,.36],[.235,1.33,.03,.36]].forEach(([Ee,De,nn,fn])=>r(nn,fn,.05,i.gold,Ee,De,.275,D)),r(.48,.34,.02,i.black,0,1.33,.01,D);let it=[];for(let Ee=0;Ee<3;Ee++){let De=new pe;De.userData.dyn=1,De.position.set(-.15+Ee*.15,1.33,.165),D.add(De);let nn=new rt(new be(.11,.11,.135,32,1,!0),Hm);nn.rotation.z=Math.PI/2,De.add(nn),[-1,1].forEach(vn=>{let Ns=new rt(new Ei(.11,24),i.black);Ns.position.x=vn*.068,Ns.rotation.y=vn*Math.PI/2,De.add(Ns)});let fn=Math.floor(Math.random()*vi);De.rotation.x=(fn+.5)/vi*Math.PI*2,it.push({g:De,a:De.rotation.x,spin:null})}let gt=r(.46,.3,.005,Gm,0,1.33,.295,D);gt.castShadow=!1,r(.46,.004,.004,Vm,0,1.33,.299,D);let lt=m(256,128,(Ee,De,nn)=>{let fn=Ee.createLinearGradient(0,0,0,nn);fn.addColorStop(0,"#1a0a04"),fn.addColorStop(1,"#3a1a08"),Ee.fillStyle=fn,Ee.fillRect(0,0,De,nn),Ee.textAlign="center",Ee.fillStyle="#ffd98a",Ee.font=`600 34px ${S}`,Ee.fillText(Hf[R][0],De/2,52),Ee.fillStyle="#ff6a5a",Ee.font=`700 40px ${S}`,Ee.fillText(Hf[R][1],De/2,100)});x(lt,.58,.29,0,2,.2,0,!0,D),r(.66,.37,.2,vt,0,2,.08,D);let $t=new xe({color:16765834}),Nt=new xe({color:16765834});for(let Ee=0;Ee<22;Ee++){let De=Ee/22,nn,fn;De<.3?(nn=-.31+De/.3*.62,fn=2.17):De<.5?(nn=.31,fn=2.17-(De-.3)/.2*.34):De<.8?(nn=.31-(De-.5)/.3*.62,fn=1.83):(nn=-.31,fn=1.83+(De-.8)/.2*.34);let vn=new rt(Wm,Ee%2?$t:Nt);vn.position.set(nn,fn,.19),D.add(vn)}let Bt=new pe;Bt.userData.dyn=1,Bt.position.set(.36,1.28,0),D.add(Bt),a(.05,.05,.06,i.chrome,0,0,0,16,Bt).rotation.z=Math.PI/2;let Ht=new pe;Ht.position.x=.04,Bt.add(Ht),a(.012,.012,.42,i.chrome,0,.21,0,10,Ht);let de=new rt(new bn(.04,16,12),new je({color:11538974,roughness:.15,clearcoat:1}));de.position.y=.43,Ht.add(de),r(.4,.05,.12,i.chrome,0,.82,.3,D);let yn=new pe;yn.position.set(0,0,.85),D.add(yn),a(.2,.2,.08,i.blackLeather,0,.72,0,20,yn),a(.025,.025,.7,i.chrome,0,.36,0,8,yn),a(.18,.2,.03,i.chrome,0,.02,0,20,yn),new rt(new Ke(.15,.01,6,20),i.chrome);let wn=new rt(new Ye(.7,1.9,.6),new xe({visible:!1}));wn.position.y=1.1,D.add(wn),wn.userData.sit="slots",v.push(wn);let re={g:D,reels:it,bA:$t,bB:Nt,stick:Ht,flash:0,x:_,z:C,i:R};return Gi.push(re),re}for(let _=0;_<6;_++)Xm(-36.6+_*1.6,wt-.62,_);let ho=Gi[2];function qm(_,C){Gi.forEach((R,D)=>{let W=R.flash>bt,vt=Math.floor(C*(W?14:3)+D)%2;R.bA.color.setRGB(vt?2.2:.35,vt?1.6:.25,vt?.8:.12),R.bB.color.setRGB(vt?.35:2.2,vt?.25:1.6,vt?.12:.8),R.reels.forEach(it=>{let gt=it.spin;if(gt){if(gt.t+=_,gt.t>=gt.dur)it.a=gt.to,it.spin=null;else{let lt=gt.t/gt.dur,$t=lt<.15?lt*lt/.3:(lt-.075)/.925,Nt=lt>.92?Math.sin((lt-.92)/.08*Math.PI)*.06:0;it.a=gt.from+(gt.to-gt.from)*Math.min(1,$t)+Nt}it.g.rotation.x=it.a}})})}async function Ym(_,C){let R=ho;await mt(.35,D=>{R.stick.rotation.x=Math.sin(D*Math.PI/2)*1.1}),mt(.4,D=>{R.stick.rotation.x=(1-cf(D))*1.1}),R.reels.forEach((D,W)=>{let it=(_[W]+.5)/vi*Math.PI*2;for(;it<D.a+Math.PI*2*(4+W);)it+=Math.PI*2;D.spin={t:0,dur:(C[W]-350)/1e3,from:D.a,to:it}})}{let C=at+2.4;r(3.8,1.1,.7,Tt,-24,.55,C),r(3.9,.05,.8,dt,-24,1.125,C);for(let W=-1.85;W<=1.85;W+=.09){if(Math.abs(W+.8)<.35||Math.abs(W-.8)<.35){a(.008,.008,.5,i.brass,-24+W,2.35,C+.3,6);continue}a(.008,.008,1.5,i.brass,-24+W,1.85,C+.3,6)}r(3.8,.06,.08,i.brass,-24,2.6,C+.3),r(3.8,.06,.08,i.brass,-24,2.1,C+.3),[-.8,.8].forEach(W=>{let vt=new rt(new Ke(.35,.02,8,24,Math.PI),i.brass);vt.position.set(-24+W,1.75,C+.3),e.add(vt)}),r(.05,1.5,2.4,Tt,-24-1.95,1.85,at+1.2);let R=m(512,128,(W,vt,it)=>{W.fillStyle="#0d0b08",W.fillRect(0,0,vt,it),W.strokeStyle="#c9a25a",W.lineWidth=3,W.strokeRect(6,6,vt-12,it-12),W.textAlign="center",W.fillStyle="#f3dfb0",W.font=`600 46px ${S}`,W.fillText("CASHIER",vt/2,62),W.fillStyle="rgba(243,231,207,.75)",W.font=`500 18px ${N}`,W.fillText("PLAY CHIPS ONLY \xB7 NOTHING TO CASH OUT",vt/2,100)});x(R,2.4,.6,-24,3,C+.34,0,!0),r(2.5,.7,.04,i.black,-24,3,C+.31);for(let W=0;W<6;W++)P([5e3,1e3,500,100,1e3,5e3][W]*12,e).position.set(-24-1.2+W*.42,1.15,C-.15);let D=r(3.8,1.6,.3,new xe({visible:!1}),-24,1.6,C+.5);D.userData.act="cashier",v.push(D),r(3.6,.03,.03,i.led,-24,2.66,C+.3)}let Me={x0:Z+3.5,x1:Z+14,front:at+3.6,depth:.95,h:1.12,seatX:-48};{let _=(Me.x0+Me.x1)/2,C=Me.x1-Me.x0,R=Me.front-Me.depth/2;r(C,Me.h-.06,Me.depth-.1,Tt,_,(Me.h-.06)/2,R+.05);for(let $t=Me.x0+.5;$t<Me.x1-.3;$t+=.9)r(.6,.7,.02,i.panel,$t+.2,.55,Me.front+.005);r(C+.1,.06,Me.depth+.08,dt,_,Me.h-.03,R),r(C+.12,.02,.03,i.gold,_,Me.h-.07,Me.front+.05);let D=a(.025,.025,C,i.brass,_,.2,Me.front+.22,12);D.rotation.z=Math.PI/2,r(C,.03,.03,i.led,_,.05,Me.front+.02),r(C-.4,.12,.14,i.chrome,_,.9,R-Me.depth/2+.05);let W=at+.55;r(C,1,.6,Tt,_,.5,W),r(C+.05,.04,.64,dt,_,1.02,W);let vt=new rt(new si(C-.4,1.9),new un({color:9075306,metalness:1,roughness:.08}));vt.position.set(_,2.15,at+.26),e.add(vt);let it=0;for(let $t=0;$t<3;$t++){let Nt=1.3+$t*.55;r(C-.3,.02,.3,i.glass,_,Nt,at+.45).castShadow=!1,r(C-.3,.015,.015,i.led,_,Nt-.02,at+.58);for(let Bt=Me.x0+.35;Bt<Me.x1-.3;Bt+=.2+et()*.06){let Ht=it++%z.length,de=new rt(z[Ht],T[it*7%T.length]);de.position.set(Bt,Nt+.01,at+.42+(et()-.5)*.06),de.scale.setScalar(.85+et()*.25),e.add(de)}}r(C,.3,.4,Tt,_,3,at+.4);let gt=m(512,96,($t,Nt,Bt)=>{$t.fillStyle="#0d0b08",$t.fillRect(0,0,Nt,Bt),$t.textAlign="center",$t.fillStyle="#e8cf8a",$t.font=`600 40px ${S}`,$t.fillText("THE WHISKY BAR",Nt/2,62)});x(gt,2.6,.48,_,3,at+.61,0,!0);for(let $t=Me.seatX-1.2*4;$t<Me.x1-.5;$t+=1.2){let Nt=new pe;Nt.position.set($t,0,Me.front+.55),e.add(Nt),a(.22,.2,.1,i.leather,0,.8,0,20,Nt);let Bt=new rt(new be(.22,.22,.25,20,1,!0,-1,2),i.leather);Bt.material=i.leather,Bt.position.y=.98,Bt.rotation.y=0,Nt.add(Bt),a(.03,.03,.76,i.brass,0,.4,0,10,Nt);let Ht=new rt(new Ke(.17,.012,6,24),i.brass);Ht.rotation.x=Math.PI/2,Ht.position.y=.3,Nt.add(Ht),a(.2,.22,.03,i.brass,0,.015,0,20,Nt)}let lt=r(C,.3,Me.depth,new xe({visible:!1}),_,Me.h,R);lt.userData.sit="bar",v.push(lt),At(Me.seatX-.45,Me.h,Me.front-.25)}let $m=new bi([[0,0],[.04,0],[.042,.004],[.044,.09],[.04,.09],[.038,.016],[0,.016]].map(([_,C])=>new Et(_,C)),32),ke=new pe;ke.userData.dyn=1,e.add(ke),ke.visible=!1;let Zm=new rt($m,Lt);ke.add(Zm);let ma=new rt(new be(.0375,.0365,1,28),ot);ma.position.y=.016,ke.add(ma);let _l=[0,1].map(()=>{let _=new rt(new jn(.026,.026,.026,2,.005),Kt);return ke.add(_),_.visible=!1,_}),qe={level:0,onBar:!1,held:!1,sipping:0,ice:0};function ga(_){qe.level=_,ma.visible=_>.002,ma.scale.y=Math.max(.001,_*.068),ma.position.y=.016+_*.068/2,_l.forEach((C,R)=>{C.userData.drop||C.position.set(R?.012:-.01,.016+Math.max(.013,_*.068-.006),R?-.008:.01)})}let xn=new rt(z[0],T[0]);xn.userData.dyn=1,xn.scale.setScalar(.7),e.add(xn);let yh=Ot(Me.seatX+.32,.97,Me.front-Me.depth+.07);xn.position.copy(yh);let Us=new rt(new be(.003,.004,1,8),new xe({color:new Zt(.9,.45,.12),transparent:!0,opacity:.85}));Us.visible=!1,Us.userData.dyn=1,e.add(Us);let Gf=new rt(new be(.05,.05,.004,24),Mt({color:1314828,roughness:.8}));Gf.position.set(Me.seatX,Me.h+.002,Me.front-.2),e.add(Gf);let Ml=Ot(Me.seatX,Me.h,Me.front-.62),Vf=Ot(Me.seatX,Me.h+.004,Me.front-.2),Ar=!1;async function vh(){if(!Ar){Ar=!0;try{let _=!ke.visible||qe.held;if(qe.held=!1,_){ke.visible=!0,ga(0),_l.forEach(Ht=>{Ht.visible=!1}),ke.position.set(Ml.x-.3,.98,Me.front-Me.depth-.3),ke.rotation.set(0,0,0),ke.quaternion.identity();let Bt=ke.position.clone();await mt(.7,Ht=>{let de=kn(Ht);ke.position.lerpVectors(Bt,Ml,de),ke.position.y+=Math.sin(Ht*Math.PI)*.12,Ge.bartender={i:0,target:ke.position.clone().add(Ot(0,.05,0)),w:Ht<.8?1:(1-Ht)/.2}});for(let[Ht,de]of _l.entries()){de.visible=!0,de.userData.drop=!0;let yn=.028+Ht*.02,wn=Ht?.01:-.008,re=Ht?-.006:.008;await mt(.45,Ee=>{let De=Ee*.45,nn=Math.max(yn,.24-4.9*De*De),fn=nn===yn&&Ee<.9?Math.abs(Math.sin(Ee*30))*.006*(1-Ee):0;de.position.set(wn,nn+fn,re),de.rotation.set(Ee*2.6,Ee*1.7,0),Ge.bartender={i:0,target:ke.position.clone().add(Ot(-.02,.3,0)),w:1}})}await mt(.3,Ht=>{Ge.bartender={i:0,target:ke.position.clone().add(Ot(-.1,.25,0)),w:1-Ht}}),_l.forEach(Ht=>{Ht.userData.drop=!1}),ga(0)}else{let Bt=ke.position.clone();await mt(.6,Ht=>{ke.position.lerpVectors(Bt,Ml,kn(Ht)),Ge.bartender={i:0,target:ke.position.clone().add(Ot(0,.05,0)),w:Math.sin(Ht*Math.PI)}})}let C=Ml.clone().add(Ot(0,.19,0)),R=Bt=>C.clone().sub(Ot(-.322*Math.sin(Bt),.322*Math.cos(Bt),0)),D=()=>Ot(0,.1,0).applyEuler(xn.rotation).add(xn.position),W=xn.position.clone();await mt(.65,Bt=>{let Ht=kn(Bt);xn.rotation.z=Ht*.5,xn.position.lerpVectors(W,R(.5),Ht),xn.position.y+=Math.sin(Bt*Math.PI)*.08,Ge.bartender={i:1,target:D(),w:Math.min(1,Bt*3)}});let vt=qe.level,it=Math.min(.62,vt+.48);await mt(.4,Bt=>{let Ht=.5+kn(Bt)*1.45;xn.rotation.z=Ht,xn.position.copy(R(Ht)),Ge.bartender={i:1,target:D(),w:1}});let gt=Ot(),lt=Ot();await mt(1.7,Bt=>{let Ht=1.95+Math.sin(Bt*Math.PI)*.1;xn.rotation.z=Ht,xn.position.copy(R(Ht)),Ge.bartender={i:1,target:D(),w:1},gt.set(0,.322,0).applyEuler(xn.rotation).add(xn.position),lt.copy(ke.position).add(Ot(0,.016+qe.level*.068,0)),Us.visible=Bt>.04&&Bt<.96;let de=gt.distanceTo(lt);Us.scale.set(1+Math.sin(bt*40)*.15,de,1),Us.position.lerpVectors(gt,lt,.5),Us.lookAt(lt),Us.rotateX(Math.PI/2),ga(ai(vt,it,ji((Bt-.08)/.85)))}),Us.visible=!1,await mt(.35,Bt=>{let Ht=1.95-kn(Bt)*1.45;xn.rotation.z=Ht,xn.position.copy(R(Ht)),Ge.bartender={i:1,target:D(),w:1}});let $t=xn.position.clone();await mt(.55,Bt=>{xn.rotation.z=.5*(1-kn(Bt)),xn.position.lerpVectors($t,yh,kn(Bt)),xn.position.y+=Math.sin(Bt*Math.PI)*.08,Ge.bartender={i:1,target:D(),w:1-Bt*.7}}),xn.rotation.set(0,0,0),xn.position.copy(yh);let Nt=ke.position.clone();await mt(.25,Bt=>{Ge.bartender={i:0,target:Nt.clone().add(Ot(0,.05,.02)),w:Bt}}),await mt(.75,Bt=>{let Ht=1-Math.pow(1-Bt,2.6);ke.position.lerpVectors(Nt,Vf,Ht),ke.rotation.y=Ht*.4,Ge.bartender={i:0,target:ke.position.clone().add(Ot(0,.05,.02)),w:1-ji((Bt-.25)/.4)}}),qe.onBar=!0,_s()}finally{Ar=!1}}}let Js={x:Z+9,z:wt-.5},as=new pe;as.userData.dyn=1;{let _=new pe;_.position.set(Js.x,0,Js.z),_.rotation.y=Math.PI,e.add(_),r(2.6,2.5,.7,Tt,0,1.25,0,_),r(2.3,2.2,.02,Mt({color:6961692,roughness:.7}),0,1.3,-.3,_);let C=[6961692,3810324,9067052,4860436].map(lt=>Mt({color:lt,roughness:.6})),R=[5911576,9067056,3809296].map(lt=>Mt({color:lt,roughness:.7})),D=new un({color:9062946,emissive:16748624,emissiveIntensity:.25,roughness:.7});for(let lt=0;lt<4;lt++){let $t=.55+lt*.48;r(2.2,.025,.5,D,0,$t,0,_);for(let Nt=0;Nt<4;Nt++){let Bt=-.8+Nt*.53;r(.42,.1,.3,C[(lt+Nt)%4],Bt,$t+.06,-.02,_),r(.43,.012,.31,i.gold,Bt,$t+.11,-.02,_);for(let Ht=0;Ht<6;Ht++){let de=a(.014,.014,.26,R[(Ht+lt)%3],Bt-.15+Ht*.06,$t+.13,-.02,8,_);de.rotation.x=Math.PI/2}}}r(2.3,.04,.04,i.led,0,2.38,.2,_),u(Js.x,1.6,Js.z-.45,2.6,e,.3),as.position.set(-1.2,0,.36),_.add(as),r(1.2,2.3,.03,i.glass,.6,1.3,0,as).castShadow=!1,r(1.2,.05,.05,i.gold,.6,2.44,0,as),r(1.2,.05,.05,i.gold,.6,.16,0,as),r(.05,2.3,.05,i.gold,0,1.3,0,as),r(.05,2.3,.05,i.gold,1.2,1.3,0,as),a(.012,.012,.5,i.gold,1.1,1.3,.05,8,as);let W=new pe;W.position.set(.6,0,.36),_.add(W),r(1.2,2.3,.03,i.glass,0,1.3,0,W).castShadow=!1,r(.05,2.3,.05,i.gold,.6,1.3,0,W);let vt=m(128,128,lt=>{lt.fillStyle="#efe6d0",lt.beginPath(),lt.arc(64,64,60,0,7),lt.fill(),lt.strokeStyle="#c9a25a",lt.lineWidth=6,lt.stroke(),lt.fillStyle="#222",lt.font="600 16px Inter",lt.textAlign="center",lt.fillText("70%",64,96),lt.strokeStyle="#a00",lt.lineWidth=3,lt.beginPath(),lt.moveTo(64,64),lt.lineTo(96,34),lt.stroke()});x(vt,.2,.2,.9,2.72,.36,0,!1,_);let it=m(512,96,(lt,$t)=>{lt.fillStyle="#0d0b08",lt.fillRect(0,0,$t,96),lt.textAlign="center",lt.fillStyle="#e8cf8a",lt.font=`600 38px ${S}`,lt.fillText("THE HUMIDOR",$t/2,60)});x(it,1.6,.3,-.1,2.72,.36,0,!0,_);let gt=r(2.6,2.5,.2,new xe({visible:!1}),0,1.25,.4,_);gt.userData.act="humidor",v.push(gt)}let _h=[{id:"robusto",name:"Robusto \xB7 Maduro",note:"Short and rich: cocoa, coffee, a little pepper. About 45 minutes.",len:.127,rad:.0099,col:3875862},{id:"churchill",name:"Churchill \xB7 Connecticut",note:"Long and mellow: cream, cedar and toasted nuts. The slow one.",len:.178,rad:.0093,col:10975562},{id:"corona",name:"Corona \xB7 Habano",note:"Classic Cuban-seed leaf: leather, spice and a sweet finish.",len:.142,rad:.0084,col:7029286}],Wf=p(m(256,32,(_,C,R)=>{let D=_.createLinearGradient(0,0,0,R);D.addColorStop(0,"#a8741c"),D.addColorStop(.5,"#ffe08a"),D.addColorStop(1,"#a8741c"),_.fillStyle=D,_.fillRect(0,0,C,R),_.fillStyle="#5a1020",_.fillRect(0,8,C,16),_.fillStyle="#ffe9b0",_.font=`600 12px ${S}`,_.textAlign="center";for(let W=32;W<C;W+=128)_.fillText("PARAGI RESERVA",W+32,21)}));Wf.wrapS=ii;function Xf(_){let C=new pe,R=Mt({color:_.col,roughness:.75,bumpMap:s.leather,bumpScale:.4}),D=new rt(new be(_.rad,_.rad,1,20,1,!0),R);D.rotation.x=Math.PI/2,C.add(D);let W=new rt(new bn(_.rad,16,8,0,Math.PI*2,0,Math.PI/2),R);W.rotation.x=Math.PI/2,C.add(W);let vt=new rt(new Ei(_.rad*.96,20),Mt({color:6965802,roughness:1}));vt.position.z=1e-4,C.add(vt),vt.visible=!1;let it=new rt(new be(_.rad*1.04,_.rad*1.04,.018,20,1,!0),Mt({map:Wf,roughness:.3,metalness:.4}));it.rotation.x=Math.PI/2,it.position.z=-.03,C.add(it);let gt=new rt(new Ei(_.rad*.98,20),Mt({color:5913116,roughness:1}));gt.rotation.y=Math.PI,C.add(gt);let lt=new rt(new be(_.rad*.99,_.rad,.004,20),Vt.clone());lt.rotation.x=Math.PI/2,C.add(lt),lt.visible=!1;let $t=new rt(new be(_.rad*.97,_.rad*.99,1,14),F);$t.rotation.x=Math.PI/2,C.add($t),$t.visible=!1;let Nt={spec:_,burnt:0,ash:0,heat:0,lit:!1,cut:!1};C.userData={st:Nt,bodyM:D,cap:W,cut:vt,band:it,foot:gt,ember:lt,ash:$t};let Bt=()=>{let Ht=_.len-Nt.burnt;D.scale.y=Ht,D.position.z=-Ht/2,gt.position.z=-Ht-1e-4,lt.position.z=-Ht-.002,lt.visible=Nt.lit,gt.visible=!Nt.lit,$t.visible=Nt.ash>.001,$t.scale.y=Math.max(.001,Nt.ash),$t.position.z=-Ht-.004-Nt.ash/2,W.visible=!Nt.cut,vt.visible=Nt.cut;let de=Nt.heat;lt.material.color.setRGB(.5+de*2.4,.12+de*.7,.03+de*.12)};return C.userData.layout=Bt,Bt(),C}let Ri=new pe;Ri.userData.dyn=1;{let _=Mt({color:1315860,metalness:.8,roughness:.3}),C=o(.07,.03,.006,.005,_,0,.022,0,Ri);C.userData.blade=1;let R=o(.07,.03,.006,.005,i.chrome,0,-.022,.007,Ri);R.userData.blade=-1,[-1,1].forEach(D=>{let W=new rt(new Ke(.014,.004,8,16),_);W.position.set(.05,D*.02,.003),Ri.add(W)})}Ri.visible=!1,e.add(Ri);let Ci=new pe;{o(.035,.075,.02,.006,i.black,0,-.04,0,Ci),o(.036,.02,.021,.005,i.chrome,0,.008,0,Ci);let _=new rt(new fs(.006,.045,12,1,!0),new xe({color:new Zt(.3,.55,2.2),transparent:!0,opacity:.85,blending:Kn,depthWrite:!1}));_.position.y=.04,Ci.add(_);let C=new rt(new fs(.003,.022,8),new xe({color:new Zt(1.2,1.5,3)}));C.position.y=.03,Ci.add(C),Ci.userData.flame=[_,C]}Ci.visible=!1,e.add(Ci);let Ks=new rt(new be(.008,.008,.003,12),Mt({color:3875862}));Ks.visible=!1,Ks.userData.dyn=1,e.add(Ks);let Mh=[],qf=Math.round((k?90:180)*(n.QL?n.QL.smoke:1)),Jm=0,Km=s.smoke;for(let _=0;_<qf;_++){let C=new $i(new Di({map:Km,color:14210252,transparent:!0,opacity:0,depthWrite:!1}));C.visible=!1,C.userData={v:Ot(),age:0,life:0,s0:0,grow:0,a:0,buoy:0,drag:0,rot:0,seed:Math.random()*100},e.add(C),Mh.push(C)}function xa(_,C,R){let D=Mh[Jm++%qf],W=D.userData;D.position.copy(_),W.v.copy(C),W.age=0,W.life=R.life||4,W.s0=R.s0||.03,W.grow=R.grow||.2,W.a=R.a||.25,W.buoy=R.buoy??.12,W.drag=R.drag??1.2,D.material.rotation=Math.random()*6,W.rot=(Math.random()-.5)*.4,D.visible=!0,D.material.color.setScalar(R.tint||.85)}function jm(_,C){for(let R of Mh){if(!R.visible)continue;let D=R.userData;if(D.age+=_,D.age>=D.life){R.visible=!1;continue}D.v.multiplyScalar(Math.max(0,1-D.drag*_)),D.v.y+=D.buoy*_,D.v.x+=Math.sin(C*1.3+D.seed)*.03*_,D.v.z+=Math.cos(C*1.1+D.seed*1.7)*.03*_,R.position.addScaledVector(D.v,_);let W=D.age/D.life,vt=D.s0+D.grow*Math.sqrt(D.age);R.scale.set(vt,vt,1),R.material.rotation+=D.rot*_;let it=R.position.distanceTo(B.position),gt=Math.min(1,Math.max(0,(it-.25)/.6));R.material.opacity=D.a*gt*Math.min(1,D.age/.25)*(1-W)*(1-W)}}let bl=[],Qm=new Ye(.012,.006,.012);function Yf(_,C,R){for(let D=0;D<C;D++){let W=new rt(Qm,F);W.position.copy(_).add(Ot((Math.random()-.5)*.01,0,(Math.random()-.5)*.01)),W.scale.setScalar(D?.6+Math.random()*.4:Math.max(1,R*90)),W.userData={v:Ot((Math.random()-.5)*.2,-.1,(Math.random()-.5)*.2),t:0},e.add(W),bl.push(W)}}function tg(_){for(let C=bl.length-1;C>=0;C--){let R=bl[C],D=R.userData;D.t+=_;let W=.003;for(let vt of ye)Math.hypot(R.position.x-vt.x,R.position.z-vt.z)<.09&&(W=Math.max(W,vt.y));D.v.y-=9.8*_,R.position.addScaledVector(D.v,_),R.rotation.x+=_*4,R.position.y<=W&&(R.position.y=W,D.v.set(0,0,0)),D.t>6&&(e.remove(R),bl.splice(C,1))}}let eg=[{look:{char:"threepiece",top:"#2c2d33",legs:"#2c2d33",hairstyle:"short",hair:4,beard:"beard",tie:"tie",skin:0,build:2,colour:"#c9a25a"},spec:_h[1]},{look:{char:"coat",top:"#5a4632",legs:"#16161b",hairstyle:"slick",hair:1,beard:"stubble",glasses:"square",skin:3,colour:"#c9a25a"},spec:_h[0]}].map((_,C)=>{let R=Rt[C],D=zt(_.look,R.x,R.z,R.ry);D.position.add(Ot(Math.sin(R.ry)*-.1,.08,Math.cos(R.ry)*-.1));let W=Xf(_.spec),vt=W.userData.st;return vt.cut=!0,vt.lit=!0,vt.burnt=.03+C*.02,vt.ash=.012,W.userData.layout(),e.add(W),{av:D,cg:W,next:2+C*5,phase:0,t:0,puff:0}}),bh=Ot(),uo=Ot();function ng(_,C){eg.forEach(R=>{H(R.av,"sit",C);let D=R.cg.userData.st;R.t+=_,R.phase===0&&R.t>R.next&&(R.phase=1,R.t=0),we(R.av,uo);let W=$(R.av);bh.copy(uo).addScaledVector(W,.1).add(Ot(0,-.06,0));let vt=R.av.position.clone().add(Ot(0,.64,0)).addScaledVector(W,.16).add(Ot(-W.z,0,W.x).multiplyScalar(.3)),it=0;R.phase===1?(it=kn(ji(R.t/1.1)),R.t>1.1&&(R.phase=2,R.t=0)):R.phase===2?(it=1,D.heat=Math.min(1,D.heat+_*1.4),R.t>1.4&&(R.phase=3,R.t=0)):R.phase===3&&(it=1-kn(ji(R.t/1.1)),R.t>.35&&R.t<1.4&&Math.random()<_*22&&xa(bh.clone().addScaledVector(W,.03),W.clone().multiplyScalar(.35+Math.random()*.3).add(Ot((Math.random()-.5)*.15,.05,(Math.random()-.5)*.15)),{life:5,s0:.06,grow:.35,a:.22,buoy:.1,drag:1.5}),R.t>1.6&&(R.phase=0,R.t=0,R.next=7+Math.random()*8,D.ash=Math.min(.03,D.ash+.002),D.burnt=Math.min(D.spec.len*.6,D.burnt+.002))),D.heat=Math.max(.18,D.heat-_*.35);let gt=vt.clone().lerp(bh.clone().addScaledVector(W,.07),it);_e(R.av,0,gt,1);let lt=ge(R.av,0),$t=Ot(-W.z,0,W.x),Nt=W.clone().addScaledVector($t,ai(.6,.2,it)).add(Ot(0,ai(.25,-.12,it),0));if(R.cg.position.copy(lt).addScaledVector(Nt,-.02),R.cg.lookAt(lt.clone().sub(Nt)),R.cg.userData.layout(),Math.random()<_*7){let Bt=Ot(0,0,-(D.spec.len-D.burnt)-.004).applyQuaternion(R.cg.quaternion).add(R.cg.position);xa(Bt,Ot(0,.04,0),{life:3.2,s0:.012,grow:.1,a:.22,buoy:.09,drag:.6,tint:.95})}})}let he={cigar:null,phase:"none",drawing:!1,drawT:0,exhale:0,exhaleN:0,pose:0,sip:0,lastWisp:0},ig={p:Ot(.15,-.15,-.4),r:new Nn(-.08,.55,-.12)},sg={p:Ot(.025,-.085,-.13),r:new Nn(.05,.12,0)},ya={p:Ot(.05,-.03,-.3),r:new Nn(.1,Math.PI/2-.55,0)},rg={p:Ot(-.17,-.24,-.42),r:new Nn(0,0,0)},$f={p:Ot(-.01,-.09,-.17),r:new Nn(.95,0,0)},Vi=new Mi,JM=new Mi,Wi=Ot(),El=(_,C,R)=>{C.copy(_.p).applyQuaternion(B.quaternion).add(B.position),R.setFromEuler(_.r).premultiply(B.quaternion)};function Sl(_,C,R){return{p:_.p.clone().lerp(C.p,R),r:new Nn(ai(_.r.x,C.r.x,R),ai(_.r.y,C.r.y,R),ai(_.r.z,C.r.z,R))}}let vs={third:!1,av:null};function Zf(_,C,R,D){let W=vs.av,vt=Ot(-Math.sin(n.cam.yaw),0,-Math.cos(n.cam.yaw));we(W,uo);let it=uo.clone().addScaledVector(vt,.13).add(Ot(0,-.06,0)),gt=Ot(-vt.z,0,vt.x).multiplyScalar(_?-1:1),lt=W.position.clone().add(Ot(0,_?.98:1.02,0)).addScaledVector(vt,.3).addScaledVector(gt,.17);_e(W,_,lt.lerp(it,C),1),ge(W,_,R),_?D.setFromEuler(new Nn(C*.9,n.cam.yaw,0,"YXZ")):D.setFromRotationMatrix(new Ne().lookAt(Ot(),vt.clone().add(Ot(0,ai(.25,-.1,C),0)).addScaledVector(gt,ai(.6,.2,C)),Ot(0,1,0)))}function og(_){let C=he.cigar;if(C&&he.phase!=="light"){let R=kn(he.pose);vs.third&&vs.av?(Zf(0,R,Wi,Vi),C.position.copy(Wi),C.quaternion.copy(Vi)):(El(Sl(ig,sg,R),Wi,Vi),C.position.copy(Wi),C.quaternion.copy(Vi))}if(qe.held){let R=Math.sin(ji(he.sip)*Math.PI);vs.third&&vs.av?(Zf(1,R,Wi,Vi),ke.position.copy(Wi).add(Ot(0,-.05,0)),ke.quaternion.copy(Vi)):(El(Sl(rg,$f,R),Wi,Vi),ke.position.copy(Wi),ke.quaternion.copy(Vi))}else if(qe.onBar&&he.sip>0){let R=Math.sin(ji(he.sip)*Math.PI);El($f,Wi,Vi),ke.position.lerpVectors(Vf,Wi,R),ke.quaternion.slerpQuaternions(new Mi,Vi,R)}}async function ag(_){he.cigar&&Tl(!0);let C=Xf(_);e.add(C),he.cigar=C,he.phase="light",he.pose=0,_s();let R=C.userData.st,D=(lt,$t)=>{El(lt,Wi,Vi),$t.position.copy(Wi),$t.quaternion.copy(Vi)};await mt(.6,lt=>{D(Sl({p:Ot(.3,-.35,-.5),r:new Nn(0,1.2,0)},ya,kn(lt)),C)}),V("Cutting the cap\u2026");let W=lt=>{Ri.quaternion.copy(C.quaternion),Ri.position.copy(Ot(0,0,lt).applyQuaternion(C.quaternion).add(C.position))};Ri.visible=!0,Ri.children.forEach(lt=>{lt.userData.blade&&(lt.position.y=lt.userData.blade*.022)}),await mt(.5,lt=>{D(ya,C),W(.08*(1-kn(lt))-.004)}),await mt(.16,lt=>{D(ya,C),W(-.004),Ri.children.forEach($t=>{$t.userData.blade&&($t.position.y=$t.userData.blade*.022*(1-lt))})}),R.cut=!0,C.userData.layout(),Ks.visible=!0,Ks.position.copy(C.position);let vt=Ot(.25,.4,0).applyQuaternion(B.quaternion);mt(.9,lt=>{Ks.position.addScaledVector(vt,1/60),vt.y-=9.8/60,Ks.rotation.x+=.3,lt>=1&&(Ks.visible=!1)}),await mt(.3,lt=>{D(ya,C),W(-.004+lt*.1),Ri.position.y-=lt*.1}),Ri.visible=!1,V("Toasting the foot with the torch\u2026");let it=Ot();Ci.visible=!0;let gt={p:Ot(.02,-.05,-.3),r:new Nn(0,Math.PI/2+.2,0)};await mt(2.6,lt=>{D(Sl(ya,gt,kn(Math.min(1,lt*3))),C),C.rotateZ(lt*9),it.set(0,0,-(_.len-R.burnt)-.02).applyQuaternion(C.quaternion).add(C.position),Ci.position.copy(it).add(Ot(0,-.045,0)),Ci.quaternion.identity(),Ci.userData.flame[0].scale.set(1,1+Math.sin(bt*50)*.1,1),lt>.3&&(R.lit=!0,R.heat=ji((lt-.3)/.6)*.8),C.userData.layout(),q.color.setRGB(.5,.65,1),q.intensity=1.2,q.position.copy(Ci.position).add(Ot(0,.05,0)),Math.random()<.5&&xa(it.clone(),Ot(0,.1,0),{life:2,s0:.01,grow:.08,a:.2,buoy:.15,drag:.8})}),Ci.visible=!1,q.color.setRGB(1,.45,.15),he.phase="lit",_s(),V("Lit. Hold P (or the Puff button) to draw on it.");for(let lt=0;lt<2;lt++)await lg(.8),await j(.4)}async function lg(_){he.drawing=!0,he.drawT=0,await j(_+.45),he.drawing=!1}function Eh(_){!he.cigar||he.phase!=="lit"||(_&&!he.drawing&&(he.drawing=!0,he.drawT=0),!_&&he.drawing&&(he.drawing=!1))}function cg(_){let C=he.cigar;if(!C){q.intensity=Math.max(0,q.intensity-_*4);return}let R=C.userData.st;if(he.phase==="light"){C.userData.layout();return}if(he.drawing?(he.pose=Math.min(1,he.pose+_*2.6),he.pose>.8&&(he.drawT+=_,R.heat=Math.min(1,R.heat+_*1.6),R.burnt+=_*.0016,R.ash+=_*.0016),he.drawT>3.2&&(he.drawing=!1)):(he.pose>0&&he.drawT>0&&(he.exhale=.45,he.exhaleN=Math.round(8+Math.min(1,he.drawT/2)*16),he.drawT=0),he.pose=Math.max(0,he.pose-_*2.2),R.heat=Math.max(.16,R.heat-_*.5),R.burnt+=_*4e-5,R.ash+=_*4e-5),he.exhale>0)he.exhale-=_;else if(he.exhaleN>0){let vt=Math.min(he.exhaleN,Math.ceil(_*40));he.exhaleN-=vt;let it,gt;vs.third&&vs.av?(we(vs.av,uo),gt=Ot(-Math.sin(n.cam.yaw),0,-Math.cos(n.cam.yaw)),it=uo.clone().addScaledVector(gt,.14).add(Ot(0,-.05,0))):(gt=Ot(0,0,-1).applyQuaternion(B.quaternion),it=B.position.clone().addScaledVector(gt,.4).add(Ot(0,-.1,0)));for(let lt=0;lt<vt;lt++)xa(it.clone(),gt.clone().multiplyScalar(.7+Math.random()*.7).add(Ot((Math.random()-.5)*.45,-.06+Math.random()*.1,(Math.random()-.5)*.25)),{life:4+Math.random()*2,s0:.06,grow:.36,a:.085,buoy:.07,drag:1.3,tint:.78})}let D=R.heat*(.92+Math.random()*.08);R.heat=Math.max(.12,R.heat),C.userData.layout(),C.userData.ember.material.color.multiplyScalar(.9+D*.2);let W=Ot(0,0,-(R.spec.len-R.burnt)-.004).applyQuaternion(C.quaternion).add(C.position);q.position.copy(W),q.intensity=.25+D*1.6,he.lastWisp+=_,he.lastWisp>.07&&(he.lastWisp=0,xa(W.clone().add(Ot(0,.006,0)),Ot(0,.03,0),{life:3.5,s0:.01,grow:.09,a:he.drawing?.3:.2,buoy:.1,drag:.5,tint:.95})),R.ash>.032&&Th(!0),R.burnt>R.spec.len*.7&&(V("That is smoked down to the band. Put it to rest."),Tl()),_s()}function Sh(){let _=B.position;return ye.some(C=>Math.hypot(C.x-_.x,C.z-_.z)<2.2)}function Th(_){let C=he.cigar;if(!C)return;let R=C.userData.st;if(R.ash<.004&&!_)return;let D=Ot(0,0,-(R.spec.len-R.burnt)-.01).applyQuaternion(C.quaternion).add(C.position),W=R.ash;if(R.ash=0,C.userData.layout(),!_&&Sh()){let vt=ye.reduce((it,gt)=>gt.distanceTo(B.position)<it.distanceTo(B.position)?gt:it);Yf(vt.clone().add(Ot(0,.12,0)),4,W)}else Yf(D,5,W);V(_?"The ash fell off on its own. Tap it into an ashtray before it gets that long.":Sh()?"A gentle tap into the ashtray.":"Ash tapped. There are ashtrays on the bar and the tables."),he.flick=.35}function Tl(_){let C=he.cigar;C&&(e.remove(C),he.cigar=null,he.phase="none",he.drawing=!1,q.intensity=0,_||V(Sh()?"Rested in the ashtray to go out on its own, as it should.":"Put out. Grab another at the humidor any time."),_s())}async function Jf(){if(!(qe.held||qe.onBar)||he.sip>0||qe.level<=.003)return;let _=qe.level,C=Math.max(0,_-.12);await mt(1.9,R=>{he.sip=R,R>.35&&R<.65&&ga(ai(_,C,(R-.35)/.3))}),he.sip=0,ga(C),C<=.003&&(V(qe.held?"Finished. The bartender will pour another at the bar.":"Finished. Another one?"),qe.held&&(qe.held=!1,ke.visible=!1)),_s()}let Rr=G("div","pl-hands");Rr.id="pl-hands",Rr.setAttribute("aria-label","What you are holding"),X.append(Rr);let fo=(_,C,R,D)=>{let W=G("button","pl-btn"+(D?" "+D:""),_);return W.type="button",W.title=C,W.addEventListener("click",R),Rr.append(W),W},wl="";function _s(){let _=he.cigar&&he.cigar.userData.st,C=[he.phase,_&&_.ash>.008,qe.held,qe.onBar,qe.level>.003,va,Ar].join("|");if(C!==wl){if(wl=C,Rr.textContent="",he.phase==="lit"){let R=fo("\u25CC Puff \xB7 hold P","Hold to draw on the cigar",()=>{}),D=vt=>{vt.preventDefault(),Eh(!0)},W=()=>Eh(!1);R.addEventListener("pointerdown",D),R.addEventListener("pointerup",W),R.addEventListener("pointerleave",W),R.addEventListener("pointercancel",W),_.ash>.008&&fo("\u2304 Tap the ash","Tap the ash off",()=>Th(!1)),fo("\u2715 Put it out","Rest the cigar",()=>Tl())}(qe.held||qe.onBar)&&qe.level>.003&&fo("\u{1F943} Sip \xB7 K","Take a sip",()=>Jf()),va&&!Ar&&(!ke.visible||qe.level<=.003||!qe.onBar)&&fo(qe.level>.003||ke.visible?"\u21BA Another, please":"\u{1F943} A whisky, please","The bartender pours one",()=>vh()),qe.held&&fo("Leave the glass","Put your glass down",()=>{qe.held=!1,ke.visible=!1,_s()}),Rr.classList.toggle("on",Rr.children.length>0)}}let va=!1,Xi=G("section","pl-humi");Xi.id="pl-humi",Xi.setAttribute("aria-hidden","true"),X.append(Xi);function hg(){Xi.textContent="";let _=G("div","cz-title");_.append(G("small",null,"THE HUMIDOR"),G("b",null,"Choose a cigar")),Xi.append(_),mt(.8,R=>{as.rotation.y=-kn(R)*1.5}),_h.forEach(R=>{let D=G("button","pl-humi-c");D.type="button";let W=G("i");W.style.background="#"+R.col.toString(16).padStart(6,"0"),D.append(W,G("b",null,R.name),G("small",null,R.note)),D.addEventListener("click",()=>{wh(),ag(R)}),Xi.append(D)});let C=G("button","cz-x","Close \xD7");C.type="button",C.addEventListener("click",wh),Xi.append(C,G("p","cz-note","Just for fun in the palace. Nothing to buy.")),Xi.classList.add("on"),Xi.setAttribute("aria-hidden","false")}function wh(){Xi.classList.contains("on")&&(Xi.classList.remove("on"),Xi.setAttribute("aria-hidden","true"),mt(.8,_=>{as.rotation.y=-(1-kn(_))*1.5}))}function ug(_){Xt.forEach(C=>H(C,"stand",_)),_e(St,0,me.localToWorld(Ot(-.25,.98,-.32)),.9),_e(St,1,me.localToWorld(Ot(.3,.98,-.32)),.9),Ut&&_e(St,Ut.i,Ut.target,Ut.w),St.userData.head.rotation.x=.25,_e(Jt,1,jt.localToWorld(Ot(Be+.9,.97,-.6)),.8),Ge.croupier&&_e(Jt,Ge.croupier.i,Ge.croupier.target,Ge.croupier.w),Jt.userData.head.rotation.x=.3,_e(Ce,0,Ot(-24.3,1.16,at+2.3),.8),_e(Ce,1,Ot(-23.6,1.16,at+2.3),.8),_e(ee,1,Ot(Me.seatX+.25,1.13,Me.front-.75),.7),_e(ee,0,Ot(Me.seatX-.3,1.13,Me.front-.75),.7),Ge.bartender&&_e(ee,Ge.bartender.i,Ge.bartender.target,Ge.bartender.w);for(let C in Ge)delete Ge[C]}function dg(_,C,R,D=_){bt+=D,vs=R||vs,Q(D),ug(C),ng(_,C),wr(D),qm(D,C),cg(_),og(_),jm(_,C),tg(_),Xe.clearAt&&bt>Xe.clearAt&&(Xe.clearAt=0,ue()),!ke.visible&&!Ar&&(qe.onBar=!1),_s()}let Ah={bjClear:()=>{Xe.clearAt=0,ue()},bjBet:_=>{Xe.clearAt?Xe.keepAmt=_:ht(_)},bjCard:(_,C,R)=>{ie(_,C,R)},bjReveal:()=>{fe()},bjSettle:(_,C)=>{Ae(_,C)},rlBets:_=>{bt<ae.busyUntil?ae.pending=_:sn(_)},rlSpin:(_,C)=>{Hi(_,C)},rlResult:()=>{},slSpin:(_,C)=>{Ym(_,C)},slResult:_=>{_&&(ho.flash=bt+(_>=60?5:2.2))}},fg=Ah.bjBet;Ah.bjBet=_=>{Xe.keepAmt=_,fg(_)};let pg={casino:{pos:[Tn.x,1.62,Tn.z+1.35],look:[Tn.x,.55,Tn.z+.3]},roulette:{pos:[Se.x-.15,2.05,Se.z+1.85],look:[Se.x-.2,.3,Se.z-.15]},slots:{pos:[ho.x,1.58,ho.z-1.3],look:[ho.x,1.12,ho.z]},bar:{pos:[Me.seatX,1.58,Me.front+.62],look:[Me.seatX,1.18,Me.front-1.3]},humidor:{pos:[Js.x,1.7,Js.z-2.2],look:[Js.x,1.25,Js.z]}};return{tick:dg,hooks:Ah,seats:pg,puff:Eh,sip:Jf,knockAsh:Th,putOut:Tl,openHumidor:hg,closeHumidor:wh,pour:vh,sitBar(){va=!0,wl="",_s(),(!ke.visible||qe.level<=.003)&&vh()},stand(){va&&qe.onBar&&qe.level>.003&&(qe.onBar=!1,qe.held=!0,V("You take your glass with you. K to sip.")),va=!1,wl="",_s()},holding:()=>!!he.cigar||qe.held,state:()=>({cigar:he.cigar?{...he.cigar.userData.st,spec:he.cigar.userData.st.spec.id}:null,phase:he.phase,drink:{...qe,visible:ke.visible},pouring:Ar,roulette:{W:ae.W,inPocket:ae.ball.inPocket}})}}var ln=document.body,Af=!!ln.dataset.demo,ua=Math.min(innerWidth,innerHeight)<700,Qr=matchMedia("(prefers-reduced-motion: reduce)").matches,gn=n=>document.querySelector(n),zn=1.7,gm="pl_quality",Mr="auto";try{Mr=localStorage.getItem(gm)||"auto"}catch{}/[?&]lite=1/.test(location.search)&&(Mr="low");function z2(){try{let n=document.createElement("canvas").getContext("webgl"),t=n&&n.getExtension("WEBGL_debug_renderer_info"),e=t?n.getParameter(t.UNMASKED_RENDERER_WEBGL):"";return/swiftshader|llvmpipe|software|intel.*(hd|uhd) graphics [0-9]{3}\b|mali|adreno [0-5]/i.test(e||"")}catch{return!1}}var hh=Mr!=="auto"?Mr:ua||(navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=4||z2()?"low":"medium",Is={high:{lights:12,ao:!0,msaa:4,pr:1.5,mirrors:!0,bloom:!0,shadow:2048,spots:!0,smoke:1},medium:{lights:8,ao:!1,msaa:2,pr:1.25,mirrors:!1,bloom:!0,shadow:1024,spots:!1,smoke:.7},low:{lights:5,ao:!1,msaa:0,pr:1,mirrors:!1,bloom:!1,shadow:0,spots:!1,smoke:.4}}[hh]||{lights:8,ao:!1,msaa:2,pr:1.25,mirrors:!1,bloom:!0,shadow:1024,spots:!1,smoke:.7},xm=hh==="high",F2={needs:["#ff6a6a","Needs you"],run:["#7fe0b4","Running"],build:["#f1cd86","Testing"],idle:["#8a91a0","No report yet"],working:["#f1cd86","Working"],review:["#b9c8ff","To review"],done:["#6a7080","Done"],sched:["#cbbcff","Scheduled"],plan:["#8a91a0","Planned"]},rs=n=>F2[n]||["#8a91a0",n||"Unknown"],Bi='Cinzel, Cormorant, "Times New Roman", serif',en="Inter, system-ui, sans-serif",We="Mono, ui-monospace, monospace",Q0=7,kt=()=>(Q0=Q0*16807%2147483647)/2147483647;function Ie(n,t,e){let i=document.createElement("canvas");return i.width=n,i.height=t,e(i.getContext("2d"),n,t),i}function $e(n,t,e=!0){let i=new qo(n);return e&&(i.colorSpace=Fn),i.anisotropy=8,t&&(i.wrapS=i.wrapT=ii,i.repeat.set(1/t,1/t)),i}function Qi(n,t,e,i,s,r){for(let o=0;o<i;o++)n.fillStyle=r||`rgba(${kt()>.5?255:0},${kt()>.5?255:0},${kt()>.5?255:0},${s*kt()})`,n.fillRect(kt()*t,kt()*e,1+kt()*2,1+kt()*2)}function Qc(n,t,e,i,s,r){n.strokeStyle=s;for(let o=0;o<i;o++){n.lineWidth=r*(.3+kt()),n.globalAlpha=.15+kt()*.4,n.beginPath();let a=kt()*t,l=kt()*e;n.moveTo(a,l);for(let c=0;c<6;c++){let h=a+(kt()-.3)*t*.5,u=l+(kt()-.5)*e*.4;n.quadraticCurveTo(a+(kt()-.5)*90,l+(kt()-.5)*90,h,u),a=h,l=u}n.stroke()}n.globalAlpha=1}var ne={};function B2(){ne.marble=$e(Ie(1024,1024,(n,t,e)=>{n.filter="none";let i=t/2;for(let s=0;s<2;s++)for(let r=0;r<2;r++){let o=(s+r)%2;n.fillStyle=o?"#16161a":"#ece8e1",n.fillRect(s*i,r*i,i,i)}n.save(),n.beginPath(),n.rect(0,0,i,i),n.rect(i,i,i,i),n.clip(),Qc(n,t,e,26,"#9a948c",3),n.restore(),n.save(),n.beginPath(),n.rect(i,0,i,i),n.rect(0,i,i,i),n.clip(),Qc(n,t,e,22,"#c9a25a",2),n.restore(),Qi(n,t,e,9e3,.05),n.fillStyle="#c9a25a",n.fillRect(0,0,t,4),n.fillRect(0,0,4,e),n.fillRect(0,i-2,t,4),n.fillRect(i-2,0,4,e)}),2),ne.blackMarble=$e(Ie(1024,1024,(n,t,e)=>{n.fillStyle="#0d0d10",n.fillRect(0,0,t,e),n.filter="blur(1.2px)",Qc(n,t,e,14,"#8a7a5c",1.6),Qc(n,t,e,18,"#3a383e",5),n.filter="none",Qi(n,t,e,8e3,.05),n.fillStyle="rgba(201,162,90,.8)",n.fillRect(0,0,t,3),n.fillRect(0,0,3,e)}),3),ne.wood=$e(Ie(512,1024,(n,t,e)=>{let i=t/4;for(let s=0;s<4;s++){let r=20+kt()*10;n.fillStyle=`hsl(24,42%,${r}%)`,n.fillRect(s*i,0,i,e);for(let a=0;a<70;a++){n.strokeStyle=`rgba(${kt()>.5?"255,220,170":"20,8,2"},${.05+kt()*.09})`,n.lineWidth=1+kt()*2,n.beginPath();let l=s*i+kt()*i;n.moveTo(l,0),n.bezierCurveTo(l+(kt()-.5)*20,e*.3,l+(kt()-.5)*20,e*.7,l+(kt()-.5)*14,e),n.stroke()}n.fillStyle="rgba(0,0,0,.5)",n.fillRect(s*i,0,2,e);let o=kt()*e;n.fillRect(s*i,o,i,2)}}),2.4),ne.herring=$e(Ie(1024,1024,(n,t,e)=>{n.fillStyle="#2a1608",n.fillRect(0,0,t,e);let i=160,s=40;for(let r=-i;r<e+i;r+=s*2)for(let o=-i;o<t+i;o+=i)for(let a=0;a<2;a++)n.save(),n.translate(o+(a?i/2:0),r+(a?s:0)),n.rotate(a?-Math.PI/4:Math.PI/4),n.fillStyle=`hsl(26,${40+kt()*10}%,${17+kt()*9}%)`,n.fillRect(0,0,i*.72,s*.95),n.strokeStyle="rgba(0,0,0,.6)",n.strokeRect(0,0,i*.72,s*.95),n.restore();Qi(n,t,e,12e3,.05)}),3),ne.stone=$e(Ie(512,512,(n,t,e)=>{n.fillStyle="#b8ad9a",n.fillRect(0,0,t,e),Qi(n,t,e,16e3,.08),n.fillStyle="rgba(80,70,60,.35)",n.fillRect(0,e-3,t,3),n.fillRect(t-3,0,3,e),n.fillStyle="rgba(255,255,255,.25)",n.fillRect(0,0,t,2)}),3),ne.ivory=$e(Ie(512,1024,(n,t,e)=>{let i=n.createLinearGradient(0,0,0,e);i.addColorStop(0,"#cdbfa6"),i.addColorStop(1,"#ad9e86"),n.fillStyle=i,n.fillRect(0,0,t,e),Qi(n,t,e,9e3,.04),n.strokeStyle="rgba(120,100,70,.35)",n.lineWidth=3,n.strokeRect(30,40,t-60,e-80),n.strokeStyle="rgba(201,162,90,.55)",n.lineWidth=2,n.strokeRect(46,56,t-92,e-112)}),3),ne.panel=$e(Ie(512,1024,(n,t,e)=>{n.fillStyle="#1b120c",n.fillRect(0,0,t,e);for(let i=0;i<120;i++){n.strokeStyle=`rgba(${kt()>.5?"255,200,150":"0,0,0"},${.04+kt()*.07})`,n.beginPath();let s=kt()*t;n.moveTo(s,0),n.lineTo(s+(kt()-.5)*30,e),n.stroke()}n.strokeStyle="rgba(0,0,0,.7)",n.lineWidth=6,n.strokeRect(24,24,t-48,e-48),n.strokeStyle="rgba(201,162,90,.4)",n.lineWidth=2,n.strokeRect(34,34,t-68,e-68)}),2.5),ne.green=$e(Ie(512,512,(n,t,e)=>{n.fillStyle="#123026",n.fillRect(0,0,t,e),n.strokeStyle="rgba(201,162,90,.22)",n.lineWidth=2;for(let i=0;i<e;i+=128)for(let s=0;s<t;s+=128){let r=i/128%2?64:0;n.beginPath(),n.moveTo(s+r+64,i+20),n.quadraticCurveTo(s+r+104,i+64,s+r+64,i+108),n.quadraticCurveTo(s+r+24,i+64,s+r+64,i+20),n.stroke()}Qi(n,t,e,6e3,.05)}),1.6),ne.acoustic=$e(Ie(256,512,(n,t,e)=>{n.fillStyle="#17121a",n.fillRect(0,0,t,e);for(let i=0;i<t;i+=32)n.fillStyle=i%64?"#1f1824":"#130f16",n.fillRect(i,0,30,e);Qi(n,t,e,4e3,.06)}),1.4),ne.rug=$e(Ie(1024,768,(n,t,e)=>{n.fillStyle="#4e1014",n.fillRect(0,0,t,e),n.save(),n.beginPath(),n.rect(96,96,t-192,e-192),n.clip(),n.strokeStyle="rgba(201,162,90,.55)",n.lineWidth=3;for(let s=-e;s<t+e;s+=64)n.beginPath(),n.moveTo(s,96),n.lineTo(s+e,e+96),n.stroke(),n.beginPath(),n.moveTo(s,e-96),n.lineTo(s+e,-96-e+e),n.stroke();for(let s=96;s<e;s+=64)for(let r=96+s/64%2*32;r<t;r+=64)n.fillStyle="#1c2a3a",n.beginPath(),n.arc(r,s,7,0,7),n.fill(),n.fillStyle="#c9a25a",n.beginPath(),n.arc(r,s,3,0,7),n.fill();n.restore();let i=(s,r,o)=>{n.strokeStyle=r,n.lineWidth=o,n.strokeRect(s,s,t-s*2,e-s*2)};i(26,"#c9a25a",10),n.fillStyle="#1c2a3a",n.fillRect(40,40,t-80,46),n.fillRect(40,e-86,t-80,46),n.fillRect(40,40,46,e-80),n.fillRect(t-86,40,46,e-80),n.fillStyle="#c9a25a";for(let s=60;s<t-50;s+=40)n.fillRect(s,58,14,10),n.fillRect(s,e-68,14,10);for(let s=60;s<e-50;s+=40)n.fillRect(58,s,10,14),n.fillRect(t-68,s,10,14);i(92,"#c9a25a",6),n.translate(t/2,e/2),n.fillStyle="#1c2a3a",n.beginPath(),n.ellipse(0,0,230,160,0,0,7),n.fill(),[[230,160,8],[200,138,3],[120,82,5]].forEach(([s,r,o])=>{n.strokeStyle="#c9a25a",n.lineWidth=o,n.beginPath(),n.ellipse(0,0,s,r,0,0,7),n.stroke()}),n.fillStyle="#4e1014",n.beginPath(),n.ellipse(0,0,112,76,0,0,7),n.fill();for(let s=0;s<12;s++)n.save(),n.rotate(s/12*Math.PI*2),n.fillStyle="#c9a25a",n.beginPath(),n.ellipse(0,-46,9,24,0,0,7),n.fill(),n.restore();n.fillStyle="#e6d5b0",n.beginPath(),n.arc(0,0,14,0,7),n.fill()})),ne.carpet=$e(Ie(256,256,(n,t,e)=>{n.fillStyle="#2a0e14",n.fillRect(0,0,t,e),Qi(n,t,e,9e3,.1),n.strokeStyle="rgba(201,162,90,.18)",n.lineWidth=2;for(let i=0;i<t;i+=64)n.beginPath(),n.moveTo(i,0),n.lineTo(i+64,64),n.moveTo(i+64,0),n.lineTo(i,64),n.stroke()}),1.5),ne.felt=$e(Ie(256,256,(n,t,e)=>{n.fillStyle="#0f4a2e",n.fillRect(0,0,t,e),Qi(n,t,e,8e3,.08)})),ne.leather=$e(Ie(256,256,(n,t,e)=>{n.fillStyle="#3b1410",n.fillRect(0,0,t,e),Qi(n,t,e,9e3,.12)}),1),ne.grass=$e(Ie(512,512,(n,t,e)=>{n.fillStyle="#16301b",n.fillRect(0,0,t,e);for(let i=0;i<26e3;i++)n.fillStyle=`hsla(${100+kt()*30},${35+kt()*20}%,${12+kt()*16}%,.6)`,n.fillRect(kt()*t,kt()*e,1,2+kt()*3)}),6),ne.paving=$e(Ie(512,512,(n,t,e)=>{let i=t/4;for(let s=0;s<4;s++)for(let r=0;r<4;r++)n.fillStyle=`hsl(36,14%,${62+kt()*8}%)`,n.fillRect(s*i,r*i,i,i);Qi(n,t,e,2e4,.07),n.fillStyle="rgba(40,30,20,.45)";for(let s=0;s<=4;s++)n.fillRect(s*i-1,0,2,e),n.fillRect(0,s*i-1,t,2)}),4),ne.sky=$e(Ie(16,512,(n,t,e)=>{let i=n.createLinearGradient(0,0,0,e);i.addColorStop(0,"#05070d"),i.addColorStop(.36,"#0d1424"),i.addColorStop(.47,"#2a2a3c"),i.addColorStop(.5,"#8a5a3e"),i.addColorStop(.52,"#2b1d1a"),i.addColorStop(1,"#0a0806"),n.fillStyle=i,n.fillRect(0,0,t,e)})),ne.city=$e(Ie(2048,256,(n,t,e)=>{n.clearRect(0,0,t,e);let i=0;for(;i<t;){let s=20+kt()*60,r=40+kt()*190;n.fillStyle="#07080c",n.fillRect(i,e-r,s,r);for(let o=e-r+6;o<e-4;o+=7)for(let a=i+3;a<i+s-3;a+=6)kt()>.62&&(n.fillStyle=kt()>.85?"rgba(255,214,150,.9)":"rgba(255,190,120,.45)",n.fillRect(a,o,2,3));r>170&&kt()>.5&&(n.fillStyle="#ff4040",n.fillRect(i+s/2,e-r-6,2,2)),i+=s+kt()*6}})),ne.city.wrapS=ii,ne.smoke=$e(Ie(128,128,(n,t,e)=>{let i=n.createRadialGradient(64,64,0,64,64,64);i.addColorStop(0,"rgba(230,225,215,.5)"),i.addColorStop(.5,"rgba(200,195,190,.18)"),i.addColorStop(1,"rgba(200,195,190,0)"),n.fillStyle=i,n.fillRect(0,0,t,e)})),ne.glow=$e(Ie(128,128,n=>{let t=n.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,230,190,1)"),t.addColorStop(.25,"rgba(255,200,130,.45)"),t.addColorStop(1,"rgba(255,180,100,0)"),n.fillStyle=t,n.fillRect(0,0,128,128)})),ne.roomGlow=$e(Ie(256,256,(n,t,e)=>{let i=n.createRadialGradient(t*.6,e*.45,10,t*.6,e*.45,t*.8);i.addColorStop(0,"#ffd9a0"),i.addColorStop(.5,"#b0743c"),i.addColorStop(1,"#3a2414"),n.fillStyle=i,n.fillRect(0,0,t,e),n.fillStyle="rgba(30,18,10,.6)";for(let s=0;s<5;s++)n.fillRect(20+s*46,30,30,70)})),ne.curtain=$e(Ie(512,64,(n,t,e)=>{for(let i=0;i<t;i++){let s=.5+.5*Math.sin(i/t*Math.PI*24);n.fillStyle=`rgb(${60+s*70},${8+s*10},${14+s*12})`,n.fillRect(i,0,1,e)}})),ne.curtain.wrapS=ii}var ys=null,ym=[],sl=null,H2=[["c","BTC","1H"],["c","BTC","4H"],["c","BTC","1D"],["c","ETH","1H"],["c","ETH","4H"],["c","ETH","1D"],["q","XAU"],["c","PAXG","4H"],["q","XAG"],["c","SOL","1H"],["c","SOL","4H"],["c","SOL","1D"],["f","GBPUSD"],["f","GBPEUR"],["c","PAXG","1D"],["q","BTC"],["q","ETH"],["i"]],ra={BTC:"BTC/USD",ETH:"ETH/USD",SOL:"SOL/USD",PAXG:"PAXG/USD \xB7 GOLD TOKEN",XAU:"GOLD \xB7 XAU/USD",XAG:"SILVER \xB7 XAG/USD",GBPUSD:"GBP/USD",GBPEUR:"GBP/EUR"};async function vm(){if(!ln.dataset.markets||Af)return null;try{let n=await fetch(ln.dataset.markets+"?charts=1",{credentials:"same-origin",headers:{Accept:"application/json"}});return n.ok?await n.json():null}catch{return null}}var G2=n=>ys&&(ys.quotes||[]).find(t=>t.sym===n),V2=(n,t)=>ys&&(ys.charts||[]).find(e=>e.sym===n&&e.label===t);function Rf(n,t){let e=n>=1e3?0:n>=10?2:4;return(t==="USD"?"$":"")+n.toLocaleString("en-GB",{minimumFractionDigits:e,maximumFractionDigits:e})}function Tr(n){let t=Date.parse(n);return t?new Date(t).toLocaleString("en-GB",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}):""}function cl(n,t,e){let i=n.createLinearGradient(0,0,0,e);i.addColorStop(0,"#07121a"),i.addColorStop(1,"#03070a"),n.fillStyle=i,n.fillRect(0,0,t,e),n.strokeStyle="rgba(120,180,200,.07)",n.lineWidth=1;for(let s=0;s<t;s+=t/8)n.beginPath(),n.moveTo(s,0),n.lineTo(s,e),n.stroke();for(let s=0;s<e;s+=e/6)n.beginPath(),n.moveTo(0,s),n.lineTo(t,s),n.stroke()}function uh(n,t,e,i,s){let r=Math.round(t/26);n.fillStyle="rgba(0,0,0,.6)",n.fillRect(0,0,t,r*1.7),n.font=`500 ${r}px ${We}`,n.textAlign="left",n.fillStyle="#e9edf5",n.fillText(e,12,r*1.2),i&&(n.textAlign="right",n.fillStyle=s?"#f3c76b":"rgba(233,237,245,.55)",n.fillText((s?"STALE \xB7 ":"")+i,t-12,r*1.2),n.textAlign="left")}function df(n,t,e,i,s){cl(n,t,e),i&&uh(n,t,i),n.textAlign="center",n.fillStyle="rgba(233,237,245,.38)",n.font=`600 ${Math.round(t/14)}px ${We}`,n.fillText("NO LIVE DATA",t/2,e/2+4),n.font=`400 ${Math.round(t/30)}px ${We}`,n.fillStyle="rgba(233,237,245,.3)",n.fillText(s||"the price source didn't answer",t/2,e/2+t/13),n.textAlign="left"}function W2(n,t,e,i,s){cl(n,t,e);let r=i.candles.slice(-(s?34:48)),o=s?10:t/26*1.7+12,a=e-(s?10:30),l=1/0,c=-1/0;r.forEach(x=>{l=Math.min(l,x[3]),c=Math.max(c,x[2])});let h=(c-l)*.08||c*.01;l-=h,c+=h;let u=x=>a-(x-l)/(c-l)*(a-o),d=(t-(s?8:70))/r.length,f=[];if(r.forEach((x,m)=>{let[,p,M,v,y]=x,O=y>=p;n.strokeStyle=n.fillStyle=O?"#3fe08f":"#ff5a64";let S=4+m*d+d/2;n.lineWidth=Math.max(1,d*.12),n.beginPath(),n.moveTo(S,u(M)),n.lineTo(S,u(v)),n.stroke(),n.fillRect(4+m*d+d*.18,Math.min(u(p),u(y)),d*.64,Math.max(1.5,Math.abs(u(y)-u(p)))),f.push(y)}),n.strokeStyle="#f1cd86",n.lineWidth=2,n.beginPath(),f.forEach((x,m)=>{let p=f.slice(Math.max(0,m-9),m+1).reduce((v,y)=>v+y,0)/Math.min(10,m+1),M=4+m*d+d/2;m?n.lineTo(M,u(p)):n.moveTo(M,u(p))}),n.stroke(),s)return;let g=r[r.length-1][4];n.fillStyle="#e9edf5",n.font=`500 ${Math.round(t/32)}px ${We}`,n.textAlign="right",n.fillText(Rf(g,"USD"),t-8,Math.max(o+14,Math.min(a,u(g)+6))),n.textAlign="left",n.fillStyle="rgba(233,237,245,.45)",n.font=`400 ${Math.round(t/38)}px ${We}`,n.fillText("Kraken \xB7 last candle "+Tr(i.as_of),10,e-9)}function X2(n,t,e,i,s){if(cl(n,t,e),uh(n,t,s,i.source,i.stale),n.textAlign="center",n.fillStyle="#f4efe6",n.font=`600 ${Math.round(t/7.5)}px ${We}`,n.fillText(Rf(i.price,i.currency),t/2,e*.58),i.change_pct!=null){let r=i.change_pct>=0;n.fillStyle=r?"#3fe08f":"#ff5a64",n.font=`500 ${Math.round(t/16)}px ${We}`,n.fillText((r?"\u25B2 +":"\u25BC ")+i.change_pct.toFixed(2)+"%  "+(i.change_basis||""),t/2,e*.76)}else n.fillStyle="rgba(233,237,245,.4)",n.font=`400 ${Math.round(t/24)}px ${We}`,n.fillText("no daily change from this source",t/2,e*.76);n.fillStyle="rgba(233,237,245,.45)",n.font=`400 ${Math.round(t/34)}px ${We}`,n.fillText("as of "+Tr(i.as_of),t/2,e*.92),n.textAlign="left"}function q2(n,t,e,i,s){cl(n,t,e),uh(n,t,s+" \xB7 DAILY","ECB",i.stale);let r=(i.daily||[]).map(l=>l[1]),o=t/26*1.7+16,a=e-34;if(r.length>1){let l=Math.min(...r),c=Math.max(...r),h=(c-l)*.15||c*.002;l-=h,c+=h;let u=f=>14+f/(r.length-1)*(t*.5),d=f=>a-(f-l)/(c-l)*(a-o);n.strokeStyle="#9fd0ff",n.lineWidth=3,n.beginPath(),r.forEach((f,g)=>g?n.lineTo(u(g),d(f)):n.moveTo(u(g),d(f))),n.stroke(),n.fillStyle="#9fd0ff",n.beginPath(),n.arc(u(r.length-1),d(r[r.length-1]),5,0,7),n.fill()}if(n.textAlign="right",n.fillStyle="#f4efe6",n.font=`600 ${Math.round(t/11)}px ${We}`,n.fillText(i.price.toFixed(4),t-14,e*.5),i.change_pct!=null){let l=i.change_pct>=0;n.fillStyle=l?"#3fe08f":"#ff5a64",n.font=`500 ${Math.round(t/20)}px ${We}`,n.fillText((l?"\u25B2 +":"\u25BC ")+i.change_pct.toFixed(2)+"%",t-14,e*.66)}n.fillStyle="rgba(233,237,245,.45)",n.font=`400 ${Math.round(t/38)}px ${We}`,n.fillText("ECB reference rate \xB7 "+(i.as_of||"").slice(0,10),t-14,e-10),n.textAlign="left"}function Y2(n,t,e){cl(n,t,e),n.fillStyle="#c9a25a",n.font=`500 ${Math.round(t/15)}px ${Bi}`,n.fillText("LIVE PRICES",18,e*.26),n.font=`400 ${Math.round(t/30)}px ${We}`,n.fillStyle="rgba(233,237,245,.75)",(ys&&ys.ok?["Crypto + PAXG: Kraken","Gold, silver: gold-api.com","GBP rates: European Central Bank","Updated "+Tr(ys.fetched_at)]:["Prices unavailable right now.","Screens say NO LIVE DATA","rather than guess."]).forEach((s,r)=>n.fillText(s,18,e*.42+r*t/20)),n.fillStyle="rgba(243,199,107,.8)",n.fillText("Display only. Not financial advice.",18,e*.9)}function _m(n){let t=n.canvas,e=t.getContext("2d"),i=t.width,s=t.height,[r,o,a]=n.spec;if(e.clearRect(0,0,i,s),r==="i")Y2(e,i,s);else if(r==="c"){let l=V2(o,a);l&&l.candles&&l.candles.length>2?(W2(e,i,s,l,n.small),n.small||uh(e,i,ra[o]+" \xB7 "+a,"KRAKEN",l.stale)):n.small?df(e,i,s,null," "):df(e,i,s,ra[o]+" \xB7 "+a)}else{let l=G2(o);l?r==="f"?q2(e,i,s,l,ra[o]):X2(e,i,s,l,ra[o]):df(e,i,s,ra[o])}n.tex&&(n.tex.needsUpdate=!0)}function Cf(n,t,e,i){let s={canvas:Ie(n,t,()=>{}),spec:e,small:i};return _m(s),s.tex=$e(s.canvas),ym.push(s),s.tex}function Mm(){if(!sl)return;let n=sl.canvas,t=n.getContext("2d"),e=n.width,i=n.height;t.fillStyle="#050505",t.fillRect(0,0,e,i),t.font=`500 34px ${We}`;let s=(ys&&ys.quotes||[]).filter(l=>l.sym!=="PAXG"),r=10;if(!s.length){for(t.fillStyle="rgba(233,237,245,.4)";r<e;){let l="LIVE PRICES UNAVAILABLE \xB7 NOTHING SHOWN RATHER THAN GUESSED    ";t.fillText(l,r,44),r+=t.measureText(l).width}sl.tex.needsUpdate=!0;return}let o=s.map(l=>{let c=(ra[l.sym]||l.sym).split(" \xB7 ").pop(),h=l.sym.startsWith("GBP")?l.price.toFixed(4):Rf(l.price,l.currency),u=l.change_pct!=null&&l.change_pct>=0,d=l.change_pct==null?"":(u?"\u25B2 ":"\u25BC ")+Math.abs(l.change_pct).toFixed(2)+"%";return{name:c,px:h,ch:d,up:u,w:t.measureText(c).width+14+t.measureText(h).width+12+(d?t.measureText(d).width:0)+56}}),a=0;for(;r+o[a%o.length].w<=e;){let l=o[a++%o.length];t.fillStyle="#f1cd86",t.fillText(l.name,r,44),r+=t.measureText(l.name).width+14,t.fillStyle="#e9edf5",t.fillText(l.px,r,44),r+=t.measureText(l.px).width+12,l.ch&&(t.fillStyle=l.up?"#3fe08f":"#ff5a64",t.fillText(l.ch,r,44),r+=t.measureText(l.ch).width),r+=56}sl.tex.needsUpdate=!0}async function $2(){let n=await vm();n&&(ys=n),ym.forEach(_m),Mm()}function Er(n,t,e,i,s,r,o){let a=String(t||"").split(/\s+/),l="",c=0;for(let h of a){let u=l?l+" "+h:h;if(n.measureText(u).width>s&&l){if(++c>o-1)return n.fillText(l.replace(/.{0,2}$/,"\u2026"),e,i),i+r;n.fillText(l,e,i),i+=r,l=h}else l=u}return l&&(n.fillText(l,e,i),i+=r),i}function Pf(n,t="glass"){return Ie(1024,640,(e,i,s)=>{let[r,o]=rs(n.status);if(t==="poster"){let l=e.createLinearGradient(0,0,0,s);l.addColorStop(0,"#1a0c10"),l.addColorStop(1,"#050304"),e.fillStyle=l}else if(t==="board")e.fillStyle="#0b1410";else{let l=e.createLinearGradient(0,0,i,s);l.addColorStop(0,"rgba(18,22,30,.97)"),l.addColorStop(1,"rgba(6,8,12,.97)"),e.fillStyle=l}e.fillRect(0,0,i,s),e.strokeStyle="#c9a25a",e.lineWidth=6,e.strokeRect(14,14,i-28,s-28),e.strokeStyle="rgba(201,162,90,.35)",e.lineWidth=2,e.strokeRect(30,30,i-60,s-60),e.fillStyle="rgba(201,162,90,.9)",e.font=`500 26px ${We}`,e.fillText((n._room||"").toUpperCase(),62,92),e.fillStyle="#f4efe6",e.font=`500 ${n.name.length>16?58:72}px ${Bi}`,e.fillText(n.name,60,172),e.fillStyle=r,e.beginPath(),e.arc(76,228,13,0,7),e.fill(),e.font=`600 34px ${en}`,e.fillText(o,102,240),e.fillStyle="rgba(233,237,245,.85)",e.font=`400 30px ${en}`;let a=300;n.now&&(a=Er(e,n.now,62,a,i-124,40,3)+10),n.next&&(e.fillStyle="#f1cd86",e.font=`600 26px ${en}`,e.fillText("NEXT",62,a+6),e.fillStyle="rgba(233,237,245,.85)",e.font=`400 30px ${en}`,Er(e,n.next,150,a+6,i-210,38,2)),e.fillStyle="rgba(201,162,90,.8)",e.font=`500 22px ${We}`,e.fillText("TAP TO OPEN",i-230,s-56)})}function ro(n,t,e){return Ie(1024,256,(i,s,r)=>{let o=i.createLinearGradient(0,0,0,r);o.addColorStop(0,"#15120d"),o.addColorStop(1,"#070605"),i.fillStyle=o,i.fillRect(0,0,s,r),i.strokeStyle="#c9a25a",i.lineWidth=5,i.strokeRect(10,10,s-20,r-20),i.textAlign="center",i.fillStyle="#f3dfb0",i.font=`500 76px ${Bi}`,i.fillText(n,s/2,118),i.fillStyle="rgba(233,225,210,.75)",i.font=`500 32px ${We}`,i.fillText(t,s/2,176),e&&(i.fillStyle=e.c,i.font=`600 28px ${en}`,i.fillText(e.t,s/2,220))})}var b={};function Z2(){let n=e=>new un(e),t=(e,i)=>({bumpMap:e,bumpScale:i});b.floorMarble=n({map:ne.marble,roughness:.1,metalness:.05,envMapIntensity:1.1,...t(ne.marble,.4)}),b.blackMarble=new je({map:ne.blackMarble,roughness:.14,metalness:.1,clearcoat:1,clearcoatRoughness:.05}),b.wood=n({map:ne.wood,roughness:.32,metalness:0,...t(ne.wood,1.2)}),b.herring=n({map:ne.herring,roughness:.3,...t(ne.herring,1.5)}),b.ivory=n({map:ne.ivory,roughness:.5,...t(ne.ivory,2)}),b.panel=n({map:ne.panel,roughness:.38,...t(ne.panel,2.2)}),b.green=n({map:ne.green,roughness:.7,...t(ne.green,1.4)}),b.acoustic=n({map:ne.acoustic,roughness:.9,...t(ne.acoustic,3)}),b.stone=n({map:ne.stone,roughness:.6,...t(ne.stone,2)}),b.ceiling=n({color:13616822,roughness:.8}),b.ceilDark=n({color:1118228,roughness:.8}),b.gold=new je({color:13937506,metalness:1,roughness:.2,clearcoat:.6,clearcoatRoughness:.15}),b.brass=n({color:11043914,metalness:1,roughness:.35}),b.chrome=n({color:14672874,metalness:1,roughness:.12}),b.logo=new je({color:15264752,metalness:1,roughness:.16,clearcoat:1,clearcoatRoughness:.08}),b.black=new je({color:723725,metalness:.3,roughness:.2,clearcoat:1,clearcoatRoughness:.08}),b.leather=n({map:ne.leather,color:8006176,roughness:.42,...t(ne.leather,1.6)}),b.blackLeather=n({map:ne.leather,color:2762278,roughness:.38,...t(ne.leather,1.6)}),b.velvet=new je({color:6163480,roughness:.8,sheen:1,sheenColor:new Zt(16738938),sheenRoughness:.4}),b.carpet=n({map:ne.carpet,roughness:1,...t(ne.carpet,1.5)}),b.felt=n({map:ne.felt,roughness:.95,...t(ne.felt,1)}),b.rug=n({map:ne.rug,roughness:.95,...t(ne.rug,1.2)}),b.grass=n({map:ne.grass,roughness:1,...t(ne.grass,2)}),b.paving=n({map:ne.paving,roughness:.45,...t(ne.paving,1.5)}),b.hedge=n({color:1915426,roughness:1}),b.leaf=n({color:2771500,roughness:.85,...t(ne.grass,4)}),b.trunk=n({color:2891800,roughness:1}),b.white=n({color:14275011,roughness:.45}),b.glass=new un({color:10467268,metalness:.9,roughness:.05,transparent:!0,opacity:.16,depthWrite:!1,side:Mn}),b.water=n({color:661536,metalness:.9,roughness:.04}),b.led=new xe({color:new Zt(1,.78,.48).multiplyScalar(1.5)}),b.ledSoft=new xe({color:new Zt(1,.82,.6).multiplyScalar(.9)}),b.ledWhite=new xe({color:new Zt(1,.95,.88).multiplyScalar(1.2)}),b.window=new xe({map:$e(Ie(128,512,(e,i,s)=>{let r=e.createLinearGradient(0,0,0,s);r.addColorStop(0,"#2a1a0e"),r.addColorStop(.55,"#a8743e"),r.addColorStop(1,"#ffcf8e"),e.fillStyle=r,e.fillRect(0,0,i,s),e.fillStyle="rgba(255,240,210,.12)",e.beginPath(),e.moveTo(0,s*.1),e.lineTo(i,0),e.lineTo(i,s*.3),e.lineTo(0,s*.5),e.fill(),e.fillStyle="#1a140c",e.fillRect(0,0,i,6),e.fillRect(0,s-6,i,6),e.fillRect(0,0,6,s),e.fillRect(i-6,0,6,s),e.fillRect(i/2-2,0,4,s);for(let o=s/4;o<s;o+=s/4)e.fillRect(0,o-2,i,4)}))}),b.flame=new xe({color:new Zt(1,.5,.15).multiplyScalar(3)}),b.crystal=new un({color:16777215,emissive:16769712,emissiveIntensity:1.1,metalness:.2,roughness:.05})}var mi=new Xo({canvas:gn("#pl-gl"),antialias:!ua,powerPreference:"high-performance"}),yf=Math.min(devicePixelRatio,Is.pr),ff=1;mi.setPixelRatio(yf);mi.toneMapping=$r;mi.toneMappingExposure=.85;mi.shadowMap.enabled=!ua&&Is.shadow>0;mi.shadowMap.autoUpdate=!1;mi.shadowMap.type=Ud;mi.outputColorSpace=Fn;var It=new fr;It.fog=new Mc(723468,160,520);var le=new Ln(ua?72:62,1,.1,1200),Jn=[],is=[],gs=[];function vf(n,t,e,i){let s=n.attributes.uv,r=[[i,e],[i,e],[t,i],[t,i],[t,e],[t,e]];for(let o=0;o<6;o++)for(let a=0;a<4;a++){let l=o*4+a;s.setXY(l,s.getX(l)*r[o][0],s.getY(l)*r[o][1])}return n}function J(n,t,e,i,s,r,o,a=It,l=0){let c=vf(new Ye(n,t,e),n,t,e),h=new rt(c,i);return h.position.set(s,r,o),h.rotation.y=l,h.castShadow=h.receiveShadow=!0,a.add(h),h}function ki(n,t,e,i,s,r,o,a,l=It,c=0){let h=new rt(new jn(n,t,e,3,i),s);return h.position.set(r,o,a),h.rotation.y=c,h.castShadow=h.receiveShadow=!0,l.add(h),h}function Fe(n,t,e,i,s,r,o,a=24,l=It){let c=new rt(new be(n,t,e,a),i);return c.position.set(s,r,o),c.castShadow=c.receiveShadow=!0,l.add(c),c}function Zs(n,t,e,i,s,r,o=0,a=0,l=It){let c=new si(n,t),h=new rt(c,e);return h.position.set(i,s,r),h.rotation.set(a,o,0,"YXZ"),l.add(h),h}function ss(n,t,e,i,s,r){let o=new si(n,t),a=o.attributes.uv;for(let c=0;c<a.count;c++)a.setXY(c,a.getX(c)*n,a.getY(c)*t);let l=new rt(o,e);return l.rotation.x=-Math.PI/2,l.position.set(i,s,r),l.receiveShadow=!0,It.add(l),is.push(l),l}function bm(n,t,e,i){let s=new rt(new si(n,t),b.rug);return s.rotation.x=-Math.PI/2,s.position.set(e,.012,i),s.receiveShadow=!0,It.add(s),is.push(s),s}var If=[],th=[];function an(n,t,e,i=16766624,s=40,r=30){let o=new qs(i,s*dh,r,1.8);return o.position.set(n,t,e),If.push(o),o}function J2(n){return If.push(n),n}var tm=[],em=0,pf=new U;function K2(){if(!th.length)for(let n=0;n<Is.lights;n++){let t=new qs(16777215,0,1,1.8);It.add(t),th.push(t)}if(pf.copy(le.position),em--<=0){em=6;let n=[];for(let t of If){if(t.intensity<=0)continue;let e=t.position.distanceTo(pf),i=t.distance+4;if(e>i)continue;let s=1-e/i;n.push([(t.userData.prio||1)*t.intensity*s*s*(Math.abs(t.position.y-pf.y)>6?.25:1),t])}n.sort((t,e)=>e[0]-t[0]),tm=n.slice(0,th.length).map(t=>t[1])}th.forEach((n,t)=>{let e=tm[t];if(!e){n.intensity=0;return}n.position.copy(e.position),n.color.copy(e.color),n.intensity=e.intensity,n.distance=e.distance,n.decay=e.decay})}function j2(){let n=new Set([...Jn,...is]),t=new Map,e=0;It.updateMatrixWorld(!0);let i=s=>{for(let r=s.parent;r&&r!==It;r=r.parent)if(Object.keys(r.userData).length||!r.visible)return!1;return!0};It.traverse(s=>{if(!s.isMesh||s.type!=="Mesh"||n.has(s)||Object.keys(s.userData).length||Array.isArray(s.material)||!s.material.visible||s.material.transparent||!s.visible||s.children.length||!i(s))return;let r=s.geometry;if(!r.attributes.position||!r.attributes.normal||!r.attributes.uv)return;let o=new U().setFromMatrixPosition(s.matrixWorld),a=s.material.uuid+(s.castShadow?"s":"")+(s.receiveShadow?"r":"")+"|"+Math.floor(o.x/20)+","+Math.floor(o.z/20)+","+Math.floor(o.y/8);t.has(a)||t.set(a,[]),t.get(a).push(s)});for(let s of t.values()){if(s.length<2)continue;let r=s.map(l=>{let c=l.geometry.index?l.geometry.toNonIndexed():l.geometry.clone();for(let h of Object.keys(c.attributes))h!=="position"&&h!=="normal"&&h!=="uv"&&c.deleteAttribute(h);return c.morphAttributes={},c.clearGroups(),c.applyMatrix4(l.matrixWorld),c}),o=null;try{o=ef(r,!1)}catch{o=null}if(!o)continue;let a=new rt(o,s[0].material);a.castShadow=s[0].castShadow,a.receiveShadow=s[0].receiveShadow,a.matrixAutoUpdate=!1,It.add(a),s.forEach(l=>l.parent.remove(l)),r.forEach(l=>l.dispose()),e+=s.length}return e}function li(n,t,e,i,s=It,r=.7){let o=new $i(new Di({map:ne.glow,color:16767400,transparent:!0,opacity:r,depthWrite:!1,blending:Kn}));return o.position.set(n,t,e),o.scale.set(i,i,1),s.add(o),o}function Em(n,t,e){let i=Math.cos(e),s=-Math.sin(e),r=Math.sin(e),o=Math.cos(e);return(a,l)=>[n+i*a+r*l,t+s*a+o*l]}var ll=new Map;function mn(n,t,e,i,s,r,o=0,a=1,l,c){ll.has(n)||ll.set(n,{geo:t,mat:e,list:[]}),ll.get(n).list.push([i,s,r,o,a,l??a,c??a])}function Q2(){let n=new Pn;ll.forEach(t=>{let e=new Ga(t.geo,t.mat,t.list.length);t.list.forEach((i,s)=>{n.position.set(i[0],i[1],i[2]),n.rotation.set(0,i[3],0),n.scale.set(i[4],i[5],i[6]),n.updateMatrix(),e.setMatrixAt(s,n.matrix)}),e.castShadow=e.receiveShadow=!0,It.add(e)}),ll.clear()}var tn=.4,dh=.22,Qn=5.05,ft=10.2,Re=15.8,Oe={hall:{x:0,z:0,w:36,d:30,h:14,name:"Grand Hall",sub:"Paragi Palace"},board:{x:-9,z:-26,w:18,d:16,h:8,name:"The Boardroom",sub:"Paragi HQ",district:"hq"},studio:{x:11,z:-28,w:20,d:20,h:9,name:"Screening Room",sub:"Paragi Studio",district:"studio"},trade:{x:38,z:0,w:34,d:26,h:9,name:"The Trading Den",sub:"FIBY",district:"fiby"},lounge:{x:-39,z:0,w:36,d:26,h:8,name:"The Smokers' Lounge",sub:"Betting",district:"betting"},gallery:{x:0,z:-18.5,w:36,d:7,h:5,y:ft,floor:1,name:"The Long Gallery",sub:"Every business \xB7 wins and losses"},study:{x:-10,z:-29,w:16,d:14,h:5,y:ft,floor:1,name:"The Owner's Study",sub:"What needs you today"},ustair:{x:0,z:-29,w:4,d:14,h:7.6,y:ft,floor:1,name:"The Roof Stair",sub:"Up to the Observatory",windows:!1},vault:{x:10,z:-29,w:16,d:14,h:5,y:ft,floor:1,name:"The Vault",sub:"Money in and out"},roof:{x:0,z:-25.5,w:36,d:21,h:9,y:Re,floor:2,name:"The Observatory",sub:"The whole business at a glance"}},Lf=[{x0:-10.8,x1:-7.2,z0:-18,z1:-15,h:4.6,to:"board"},{x0:7.2,x1:10.8,z0:-18,z1:-15,h:4.6,to:"studio"},{x0:18,x1:21,z0:-1.8,z1:1.8,h:4.6,to:"trade"},{x0:-21,x1:-18,z0:-1.8,z1:1.8,h:4.6,to:"lounge"}];function Ti(n,t,e,i,s){let r=n.h,o=n.y||0;for(let[a,l]of Object.entries(t)){let c=a==="n"||a==="s",h=c?n.x-n.w/2-tn/2:n.z-n.d/2+tn/2,u=c?n.x+n.w/2+tn/2:n.z+n.d/2-tn/2,d=a==="n"?n.z-n.d/2:a==="s"?n.z+n.d/2:a==="w"?n.x-n.w/2:n.x+n.w/2,f=a==="n"||a==="w",g=(S,N,z,T)=>{let E=N-S;if(E<=.01||T-z<=.01)return;let H=(S+N)/2,B=T-z,w=c?[s,s,s,s,f?e:i,f?i:e]:[f?e:i,f?i:e,s,s,s,s],k=c?vf(new Ye(E,B,tn),E,B,tn):vf(new Ye(tn,B,E),tn,B,E),V=new rt(k,w);V.position.set(c?H:d,o+(z+T)/2,c?d:H),V.castShadow=V.receiveShadow=!0,It.add(V)},x=(l||[]).slice().sort((S,N)=>S.o-N.o),m=h;for(let S of x){let N=S.y0||0;g(m,S.o-S.w/2,0,r),N&&g(S.o-S.w/2,S.o+S.w/2,0,N),g(S.o-S.w/2,S.o+S.w/2,N+S.h,r),m=S.o+S.w/2,S.bare||nM(a,d,S,f,o+N)}g(m,u,0,r);let p=f?1:-1,M=(S,N,z,T,E,H,B)=>{let w=(tn/2+.02)*(B?-p:p);return Zs(T,E,H,c?S:d+w,N,c?d+w:S,c?B?f?Math.PI:0:f?0:Math.PI:B?f?-Math.PI/2:Math.PI/2:f?Math.PI/2:-Math.PI/2)};if(n.windows!==!1&&!(n.noWin||[]).includes(a))for(let S=h+3;S<u-2.5;S+=n.win||4.5)x.some(N=>Math.abs(S-N.o)<N.w/2+1.4)||n.winSkip&&n.winSkip(a,S)||(M(S,o+r*.5,0,1.3,r*.58,b.window,!0),n.innerWin&&M(S,o+r*.5,0,1.1,r*.55,n.innerWin,!1),tM(c?S:d-p*(tn/2),c?d-p*(tn/2):S,c?p>0?Math.PI:0:p>0?-Math.PI/2:Math.PI/2,o+r*.5,1.3,r*.58));let v=u-h,y=(h+u)/2,O=(tn/2+.03)*p;n.cove!==!1&&(J(c?v-.2:.05,.05,c?.05:v-.2,b.led,c?y:d+O,o+r-.35,c?d+O:y),J(c?v-.2:.05,.03,c?.03:v-.2,b.ledSoft,c?y:d+O,o+.06,c?d+O:y))}}var jr={jamb:new Ye(.12,1,.16),head:new Ye(1,.14,.18),sill:new Ye(1,.1,.34),mull:new Ye(.035,1,.05),tran:new Ye(1,.035,.05),keys:new Ye(.3,.32,.12)};function tM(n,t,e,i,s,r){let o=Em(n,t,e),a=(l,c,h,u,d,f,g,x)=>{let[m,p]=o(u,f);mn(l,c,h,m,d,p,e,g,x,1)};a("wjamb",jr.jamb,b.stone,-s/2-.06,i,.08,1,r+.2),a("wjamb",jr.jamb,b.stone,s/2+.06,i,.08,1,r+.2),a("whead",jr.head,b.stone,0,i+r/2+.13,.09,s+.5,1),a("wsill",jr.sill,b.stone,0,i-r/2-.1,.14,s+.5,1),a("wkey",jr.keys,b.gold,0,i+r/2+.22,.12,1,1),a("wmull",jr.mull,b.gold,0,i,.03,1,r),[-.25,.25].forEach(l=>a("wtran",jr.tran,b.gold,0,i+r*l,.03,s,1))}function eM(n,t,e,i,s,r,o=0){let a=new pe;a.position.set(n,o,t),a.rotation.y=Math.atan2(-i,e),It.add(a),J(s-.12,r-.2,.03,b.glass,s/2,r/2,0,a).castShadow=!1,J(.07,r,.07,b.gold,.035,r/2,0,a),J(.07,r,.07,b.gold,s-.035,r/2,0,a),J(s,.09,.07,b.gold,s/2,r-.045,0,a),J(s,.22,.07,b.gold,s/2,.11,0,a),J(s,.03,.05,b.gold,s/2,r*.48,0,a);let l=Fe(.018,.018,1.1,b.chrome,s-.2,1.15,.09,12,a);Fe(.018,.018,1.1,b.chrome,s-.2,1.15,-.09,12,a)}function nM(n,t,e,i,s=0){let r=n==="n"||n==="s",o=tn+.16,a=.16,l=u=>J(r?a:o,e.h,r?o:a,b.gold,r?u:t,s+e.h/2,r?t:u);if(l(e.o-e.w/2-a/2),l(e.o+e.w/2+a/2),J(r?e.w+a*2:o,a,r?o:e.w+a*2,b.gold,r?e.o:t,s+e.h+a/2,r?t:e.o),J(r?e.w:.04,.04,r?.04:e.w,b.led,r?e.o:t,s+e.h-.06,r?t:e.o),e.open===!1)return;let c=i?1:-1,h=1.75;[-1,1].forEach(u=>{let d=e.o+u*e.w/2,f=-u,g=Math.cos(h),x=Math.sin(h),m=r?[f*g,c*x]:[c*x,f*g],p=r?d:t+c*(tn/2+.02),M=r?t+c*(tn/2+.02):d;eM(p,M,m[0],m[1],e.w/2-.02,e.h-.05,s)})}function no(n,t,e){let i=n.y||0,s=new si(n.w,n.d),r=new rt(s,t);return r.rotation.x=Math.PI/2,r.position.set(n.x,i+n.h-.02,n.z),It.add(r),n.slab!==!1&&J(n.w+tn+.8,.6,n.d+tn+.8,b.stone,n.x,i+n.h+.32,n.z),n.trim!==!1&&Sm(n),r}function Sm(n){let t=(n.y||0)+n.h+.62,e=n.w+tn+.8,i=n.d+tn+.8;J(e,.06,.06,b.led,n.x,t,n.z-i/2),J(e,.06,.06,b.led,n.x,t,n.z+i/2),J(.06,.06,i,b.led,n.x-e/2,t,n.z),J(.06,.06,i,b.led,n.x+e/2,t,n.z),J(e+.1,.14,.14,b.gold,n.x,t-.12,n.z+i/2)}function iM(n,t){let e=n.x1-n.x0,i=n.z1-n.z0,s=(n.x0+n.x1)/2,r=(n.z0+n.z1)/2;ss(e,i+.5,b.blackMarble,s,.005,r),i>e?(J(tn,n.h,i,t,n.x0-tn/2,n.h/2,r),J(tn,n.h,i,t,n.x1+tn/2,n.h/2,r),J(.04,.04,i,b.led,n.x0+.05,n.h-.1,r),J(.04,.04,i,b.led,n.x1-.05,n.h-.1,r)):(J(e,n.h,tn,t,s,n.h/2,n.z0-tn/2),J(e,n.h,tn,t,s,n.h/2,n.z1+tn/2),J(e,.04,.04,b.led,s,n.h-.1,n.z0+.05),J(e,.04,.04,b.led,s,n.h-.1,n.z1-.05)),J(e+tn*2,.4,i,b.stone,s,n.h+.2,r);let a=Zs(e,i,b.ceilDark,s,n.h-.01,r,0,Math.PI/2)}function Tm(n){let t=.008333333333333333*n,e=a=>(a-113)*t,i=a=>(120-a)*t,s=a=>{let l=new Ui;return a.forEach(([c,h],u)=>u?l.lineTo(e(c),i(h)):l.moveTo(e(c),i(h))),l.closePath(),l},r=[s([[22,100],[46,93],[46,226],[22,233]]),s([[57,56],[81,49],[81,213],[57,220]]),s([[91,30],[114,30],[114,199],[91,206]])],o=new Ui;return o.moveTo(e(91),i(5)),o.lineTo(e(148),i(5)),o.bezierCurveTo(e(222),i(5),e(222),i(142),e(150),i(142)),o.lineTo(e(114),i(153)),o.lineTo(e(114),i(124)),o.lineTo(e(146),i(115)),o.bezierCurveTo(e(188),i(112),e(188),i(33),e(146),i(33)),o.lineTo(e(91),i(33)),o.closePath(),[...r,o]}function ca(n,t,e,i,s,r=It){let o=new pe;o.position.set(n,t,e),o.rotation.y=s,r.add(o);let a=new rt(new ws(Tm(i*1.05),{depth:.14*i,bevelEnabled:!0,bevelThickness:.025*i,bevelSize:.018*i,bevelSegments:3,curveSegments:24}),b.logo);a.castShadow=!0,o.add(a);let l=new rt(new Ke(1.45*i,.045*i,8,6),b.gold);l.rotation.z=Math.PI/6,o.add(l);let c=new rt(new Ke(1.62*i,.02*i,6,6),b.led);c.rotation.z=Math.PI/6,o.add(c);let h=new rt(new Ei(1.75*i,6),new xe({color:new Zt(1,.75,.45).multiplyScalar(.35),transparent:!0,opacity:.55}));return h.rotation.z=Math.PI/6,h.position.z=-.04,o.add(h),o}function Wn(n,t,e,i,s,r,o,a=!0,l=It){let c=$e(n),h=a?new xe({map:c,transparent:!0,toneMapped:!1}):new un({map:c,emissive:16777215,emissiveMap:c,emissiveIntensity:.9,roughness:.3}),u=Zs(t,e,h,i,s,r,o,0,l);return u.userData.tex=c,u}var wm=[],xs={};function Am(n,t,e){if(!xm||!Is.mirrors)return;let i=Math.min(devicePixelRatio,1.5)*.6,s=new il(new si(n.w,n.d),{textureWidth:innerWidth*i,textureHeight:innerHeight*i,color:10132122,clipBias:.003});s.rotation.x=-Math.PI/2,s.position.set(n.x,-.004,n.z),s.userData.room=n,It.add(s),wm.push(s);let r=t.clone();return r.transparent=!0,r.opacity=e,r.depthWrite=!0,r}function sM(){let n=Oe.hall;n.innerWin=b.ledSoft,n.win=4.5,ss(n.w,n.d,Am(n,b.floorMarble,.8)||b.floorMarble,n.x,0,n.z);let t=new rt(new Ei(4.2,64),b.blackMarble);t.rotation.x=-Math.PI/2,t.position.set(0,.01,2),It.add(t);let e=new rt(new Ni(4.2,4.42,64),b.gold);e.rotation.x=-Math.PI/2,e.position.set(0,.012,2),It.add(e);let i=new rt(new Ni(4.5,4.54,64),b.led);i.rotation.x=-Math.PI/2,i.position.set(0,.013,2),It.add(i);let s=new rt(new mr(Tm(1.9),24),b.logo);s.rotation.x=-Math.PI/2,s.position.set(0,.015,2),It.add(s),[[10.6,4.2],[-5,2.6]].forEach(([w,k])=>{J(3.2,.02,k,b.black,0,.01,w),J(.05,.025,k,b.led,-1.62,.012,w),J(.05,.025,k,b.led,1.62,.012,w)}),J(3.2,.02,7,b.black,0,.011,10.2),n.noWin=["n"],n.winSkip=(w,k)=>(w==="e"||w==="w")&&k<-2,Ti(n,{n:[{o:-9,w:3.6,h:4.6},{o:9,w:3.6,h:4.6},{o:-15,w:2.4,h:3,y0:ft},{o:15,w:2.4,h:3,y0:ft}],s:[{o:0,w:5,h:8}],e:[{o:0,w:3.6,h:4.6}],w:[{o:0,w:3.6,h:4.6}]},b.ivory,b.stone,b.stone);let r=n.h-1.5,o=new be(.36,.4,r,64,24);{let w=o.attributes.position;for(let k=0;k<w.count;k++){let V=w.getX(k),G=w.getZ(k),X=Math.atan2(G,V);if(Math.hypot(V,G)<.01)continue;let Z=1-.045*Math.max(0,Math.cos(X*20))**2;w.setX(k,V*Z),w.setZ(k,G*Z)}o.computeVertexNormals()}let a=w=>new bi(w.map(([k,V])=>new Et(k,V)),48),l=a([[0,0],[.42,0],[.46,.06],[.44,.12],[.5,.2],[.62,.38],[.66,.46],[.66,.58],[0,.58]]),c=a([[0,0],[.62,0],[.62,.14],[.56,.2],[.52,.3],[.46,.36],[.42,.46],[0,.46]]),h=new be(.03,.03,r-.6,8),u=new Ye(1.5,.2,1.5),d=[];for(let w=-15.75;w<=15.8;w+=4.5)Math.abs(w)>4||d.push([w,-n.d/2+.38,0]);for(let w=-15.75;w<=15.8;w+=4.5)Math.abs(w)<3.5||d.push([w,n.d/2-.38,Math.PI]);for(let w=-12;w<=12.1;w+=4.5)Math.abs(w)<2.6||(d.push([-n.w/2+.38,w,Math.PI/2]),d.push([n.w/2-.38,w,-Math.PI/2]));d.forEach(([w,k,V])=>{let G=Math.sin(V)*.48,X=Math.cos(V)*.48,I=w+G-Math.sin(V)*.38,Z=k+X-Math.cos(V)*.38;mn("pil",o,b.white,I,.46+r/2,Z,V),mn("capL",l,b.gold,I,.46+r,Z,V),mn("baseL",c,b.gold,I,0,Z,V),mn("abac",u,b.white,I,n.h-.3,Z,V),mn("pled",h,b.led,w+Math.sin(V)*.02,n.h/2,k+Math.cos(V)*.02,V)});let f=new Ui;f.moveTo(-n.w/2,-n.d/2),f.lineTo(n.w/2,-n.d/2),f.lineTo(n.w/2,n.d/2),f.lineTo(-n.w/2,n.d/2);let g=new Vr;g.absarc(0,-2,7,0,Math.PI*2,!0),f.holes.push(g);let x=new rt(new mr(f,48),b.ceiling);x.rotation.x=Math.PI/2,x.position.set(0,n.h-.02,0),It.add(x);let m=new rt(new ws(f,{depth:.7,bevelEnabled:!1,curveSegments:48}),b.stone);m.rotation.x=-Math.PI/2,m.position.set(0,n.h+.02,0),It.add(m),Sm(n);let p=new Ye(2.6,.25,2.6);for(let w=-15;w<=15;w+=3.4)for(let k=-12.6;k<=12.6;k+=3.4)Math.hypot(w,k+2)<8.6||(mn("cof",p,b.white,w,n.h-.14,k),mn("cofl",new Ye(2,.02,2),b.ledSoft,w,n.h-.27,k,0,1));let M=new rt(new Ke(7,.16,10,96),b.gold);M.rotation.x=Math.PI/2,M.position.set(0,n.h-.05,-2),It.add(M);let v=new rt(new Ke(7.25,.04,6,96),b.led);v.rotation.x=Math.PI/2,v.position.set(0,n.h-.12,-2),It.add(v);let y=new rt(new bn(7.4,48,20,0,Math.PI*2,0,Math.PI/2),b.glass);y.position.set(0,n.h+.7,-2),It.add(y);for(let w=0;w<16;w++){let k=w/16*Math.PI*2,V=new rt(new Ke(7.4,.07,6,40,Math.PI/2),b.gold);V.position.set(0,n.h+.7,-2),V.rotation.set(0,k,Math.PI/2,"YXZ"),V.rotation.order="YXZ",It.add(V)}for(let w=1;w<4;w++){let k=w/4*Math.PI/2,V=7.4*Math.cos(k),G=new rt(new Ke(V,.05,6,64),w===1?b.led:b.gold);G.rotation.x=Math.PI/2,G.position.set(0,n.h+.7+7.4*Math.sin(k),-2),It.add(G)}Fe(.9,1.1,1.6,b.gold,0,n.h+8.6,-2,8),Fe(.05,.05,2.6,b.gold,0,n.h+10.4,-2,6);let O=new pe;O.userData.dyn=1,O.position.set(0,n.h+3,-2),It.add(O);let S=new be(.035,.035,1,6);[[3.4,7.2,46],[2.5,6,34],[1.6,4.9,24],[.8,3.9,12]].forEach(([w,k,V],G)=>{let X=new rt(new Ke(w,.06,8,64),b.gold);X.rotation.x=Math.PI/2,X.position.y=k-n.h-3+1.2,O.add(X);let I=new Ga(S,b.crystal,V),Z=new Pn;for(let xt=0;xt<V;xt++){let at=xt/V*Math.PI*2,wt=1.2+xt%3*.5+G*.2;Z.position.set(Math.cos(at)*w,X.position.y-wt/2,Math.sin(at)*w),Z.scale.set(1,wt,1),Z.updateMatrix(),I.setMatrixAt(xt,Z.matrix)}O.add(I)});let N=new rt(new be(.06,.06,6,8),b.gold);N.position.y=1.8,O.add(N),li(0,-1.3,0,7,O,.55),gs.push(w=>{O.rotation.y=w*.05});let z=$e(Ie(64,256,(w,k,V)=>{let G=w.createLinearGradient(0,0,0,V);G.addColorStop(0,"rgba(255,236,200,.0)"),G.addColorStop(.15,"rgba(255,236,200,.55)"),G.addColorStop(1,"rgba(255,220,170,0)"),w.fillStyle=G,w.fillRect(0,0,k,V);let X=w.createLinearGradient(0,0,k,0);X.addColorStop(0,"rgba(0,0,0,1)"),X.addColorStop(.5,"rgba(0,0,0,0)"),X.addColorStop(1,"rgba(0,0,0,1)"),w.globalCompositeOperation="destination-out",w.fillStyle=X,w.fillRect(0,0,k,V)})),T=new xe({map:z,transparent:!0,opacity:.16,depthWrite:!1,blending:Kn,side:Mn,fog:!1});for(let w=0;w<7;w++){let k=new rt(new si(2.4+kt()*2,16),T),V=w/7*Math.PI;k.position.set(Math.cos(V)*2.2-1.5,n.h-6.5,-2+Math.sin(V)*2.2+3),k.rotation.set(-.28,V,.2-kt()*.4,"YXZ"),It.add(k)}{let k=new pn,V=new Float32Array(260*3);for(let X=0;X<260;X++)V[X*3]=(kt()-.5)*30,V[X*3+1]=kt()*12,V[X*3+2]=(kt()-.5)*26;k.setAttribute("position",new $n(V,3));let G=new Ec(k,new Va({map:ne.glow,size:.07,transparent:!0,opacity:.55,depthWrite:!1,blending:Kn,color:16769720}));It.add(G),gs.push(X=>{G.rotation.y=X*.008,G.position.y=Math.sin(X*.2)*.2})}an(0,9.5,-2,16768176,260,46),an(-12,6,8,16765600,60,22),an(12,6,8,16765600,60,22),an(0,6,-11,16765600,70,22);let E=12;for(let w=0;w<E;w++){let k=-6.5-w*.52;J(7-w*.05,.42,.54,b.blackMarble,0,.21+w*.42,k),J(7-w*.05,.02,.04,b.led,0,.43+w*.42,k+.26)}J(12,5.05,2.6,b.blackMarble,0,2.52,-13.7),J(12,.04,.04,b.led,0,5.07,-12.4),[-3.6,3.6].forEach(w=>{let G=J(.04,1,6.6,b.glass,w,3.1,-9.4);G.rotation.x=-Math.atan2(5,6.3);let X=J(.08,.08,6.6+.4,b.gold,w,3.65,-9.4);X.rotation.x=G.rotation.x}),[-1,1].forEach(w=>_r([w*3.62,Qn,-12.42],[w*6,Qn,-12.42])),ca(0,8.1,-14.72,1.35,0),li(0,8.1,-14.6,7,It,.3),rM(),[[-14,11],[14,11],[-14,-11],[14,-11]].forEach(([w,k])=>{Fe(.9,.7,1.1,b.gold,w,.55,k,24),Fe(.08,.1,2,b.trunk,w,2,k,8);for(let V=0;V<6;V++){let G=new rt(new pr(.8+kt()*.3,3),b.leaf);G.position.set(w+(kt()-.5)*1.1,3.2+kt()*1.1,k+(kt()-.5)*1.1),G.castShadow=!0,It.add(G)}J(.9,.03,.9,b.led,w,1.1,k)}),[[-8,9],[8,9]].forEach(([w,k])=>{ki(3,.45,.9,.1,b.blackLeather,w,.5,k),J(3,.25,.9,b.gold,w,.15,k)});let H=Ie(640,900,(w,k,V)=>{w.fillStyle="rgba(8,8,10,.85)",w.fillRect(0,0,k,V),w.strokeStyle="#c9a25a",w.lineWidth=4,w.strokeRect(12,12,k-24,V-24),w.textAlign="center",w.fillStyle="#f3dfb0",w.font=`500 54px ${Bi}`,w.fillText("PARAGI",k/2,100),w.font=`500 24px ${We}`,w.fillStyle="rgba(233,225,210,.7)",w.fillText("PALACE DIRECTORY",k/2,140),w.textAlign="left",[["North west","The Boardroom","Paragi HQ"],["North east","Screening Room","Studio"],["East wing","The Trading Den","FIBY"],["West wing","Smokers' Lounge","Betting"],["Up the stairs","Gallery \xB7 Study \xB7 Vault","Wins \xB7 what needs you \xB7 money"],["The roof","The Observatory","The whole business"],["Grounds","The Villages","Webly \xB7 Fiverr"]].forEach((X,I)=>{let Z=210+I*98;w.fillStyle="rgba(201,162,90,.9)",w.font=`500 22px ${We}`,w.fillText(X[0].toUpperCase(),60,Z),w.fillStyle="#f4efe6",w.font=`500 40px ${Bi}`,w.fillText(X[1],60,Z+46),w.fillStyle="rgba(233,237,245,.7)",w.font=`400 24px ${en}`,w.fillText(X[2],60,Z+80)})}),B=new pe;B.position.set(5.2,0,11.5),B.rotation.y=-.5,It.add(B),J(.12,3.6,.12,b.gold,-.95,1.8,0,B),J(.12,3.6,.12,b.gold,.95,1.8,0,B),Wn(H,1.8,2.5,0,2.2,.02,0,!0,B),J(2.1,.1,.3,b.black,0,.05,0,B),[["board",-9,5.4,-14.77,0],["studio",9,5.4,-14.77,0],["trade",17.77,5.4,0,-Math.PI/2],["lounge",-17.77,5.4,0,Math.PI/2]].forEach(([w,k,V,G,X])=>{let I=Oe[w],Z=Wn(ro(I.name.replace("The ","").toUpperCase(),I.sub.toUpperCase(),I.badge),3.6,.9,k,V,G,X);Z.userData.go=w,Jn.push(Z),I.plaque=Z})}function vr(n,t,e,i,s=It){let r=new U(...n),o=new U(...t),a=new U().subVectors(o,r),l=a.length(),c=new rt(new be(e,e,l,10),i);return c.position.copy(r).addScaledVector(a,.5),c.quaternion.setFromUnitVectors(new U(0,1,0),a.normalize()),c.castShadow=!0,s.add(c),c}function _r(n,t,e=1.05){let i=new pn,s=[n[0],n[1]+.1,n[2],t[0],t[1]+.1,t[2],t[0],t[1]+e-.06,t[2],n[0],n[1]+e-.06,n[2]];i.setAttribute("position",new Pe(s,3)),i.setIndex([0,1,2,0,2,3]),i.computeVertexNormals();let r=new rt(i,b.glass);It.add(r);let o=(c,h)=>[c[0],c[1]+h,c[2]];vr(o(n,e),o(t,e),.045,b.gold),vr(o(n,e-.07),o(t,e-.07),.012,b.led),vr(o(n,.06),o(t,.06),.03,b.gold);let a=Math.hypot(t[0]-n[0],t[2]-n[2]),l=Math.max(1,Math.round(a/1.6));for(let c=0;c<=l;c++){let h=c/l,u=[n[0]+(t[0]-n[0])*h,n[1]+(t[1]-n[1])*h,n[2]+(t[2]-n[2])*h];vr(o(u,.06),o(u,e),.022,b.gold)}}function rM(){let e=(ft-Qn)/12,i=Math.atan2(ft-Qn,12*.52),s=Math.hypot(ft-Qn,12*.52);[-1,1].forEach(r=>{for(let h=0;h<12;h++){let u=r*(6+.52*(h+.5)),d=Qn+e*(h+1);J(.52+.02,.44,2.4,b.blackMarble,u,d-.22,-13.7),J(.04,.02,2.4,b.led,r*(6+.52*h+.03),d+.005,-13.7)}let o=J(s,.5,2.4,b.blackMarble,r*(6+12*.52/2),(Qn+ft)/2-.62,-13.7);o.rotation.z=r*i;let a=J(s,.03,.03,b.led,r*(6+12*.52/2),(Qn+ft)/2-.9,-12.52);a.rotation.z=r*i,_r([r*6,Qn,-12.5],[r*12.24,ft,-12.5]);let l=(h,u,d,f)=>{let g=Math.abs(u-h),x=Math.abs(f-d),m=(h+u)/2,p=(d+f)/2,M=J(g,.5,x,b.blackMarble,m,ft-.25,p);return is.push(M),M};l(r*12.24,r*18,-15,-12.2),l(r*15.2,r*18,-12.2,-3.1),J(.06,.14,9.1,b.gold,r*15.18,ft-.45,-7.65),J(.03,.03,9.1,b.led,r*15.16,ft-.55,-7.65),J(2.9,.14,.06,b.gold,r*16.6,ft-.45,-3.08),J(3,.14,.06,b.gold,r*13.72,ft-.45,-12.18),J(3,.03,.03,b.led,r*13.72,ft-.55,-12.16);for(let h=-11;h<=-4;h+=3.5)J(.3,1.1,.5,b.gold,r*17.65,ft-.9,h),li(r*16.6,ft-.6,h,1.2,It,.45);_r([r*12.24,ft,-12.2],[r*15.2,ft,-12.2]),_r([r*15.2,ft,-12.2],[r*15.2,ft,-3.1]),_r([r*15.2,ft,-3.1],[r*17.8,ft,-3.1]);let c=Wn(ro("THE LONG GALLERY","UPPER FLOOR"),2.8,.7,r*15,ft+3.55,-14.77,0);c.userData.go="gallery",Jn.push(c)}),an(0,Qn+4.5,-11,16768176,70,18)}var io={};function Rm(n){let t=e=>n.filter(i=>i.status===e).length;return{all:n.length,needs:t("needs"),run:t("run"),build:t("build"),wins:n.filter(e=>e.best),waits:n.filter(e=>e.status==="needs"||e.wait)}}function oM(n,t,e){let i=Rm(t);return Ie(1024,760,(s,r,o)=>{let a=s.createLinearGradient(0,0,0,o);a.addColorStop(0,"#13151b"),a.addColorStop(1,"#07080b"),s.fillStyle=a,s.fillRect(0,0,r,o),s.strokeStyle="rgba(201,162,90,.5)",s.lineWidth=2,s.strokeRect(22,22,r-44,o-44),s.fillStyle="#f3dfb0",s.font=`500 70px ${Bi}`,s.fillText(n.name.toUpperCase(),56,112),s.fillStyle="rgba(201,162,90,.9)",s.font=`500 24px ${We}`,s.fillText((e||"").toUpperCase()+" \xB7 TAP TO GO THERE",58,150),[[i.needs,"NEED YOU","#ff8a8a"],[i.run,"RUNNING","#7fe0b4"],[i.build,"TESTING","#f1cd86"],[i.all,"PROJECTS","#c9d2e0"]].forEach(([h,u,d],f)=>{let g=56+f*232;s.fillStyle="rgba(255,255,255,.04)",s.fillRect(g,182,210,118),s.fillStyle=d,s.font=`600 58px ${en}`,s.fillText(String(h),g+20,252),s.font=`500 19px ${We}`,s.fillStyle="rgba(233,237,245,.7)",s.fillText(u,g+22,284)});let c=356;s.font=`500 22px ${We}`,s.fillStyle="#7fe0b4",s.fillText("WINS",56,c),c+=38,s.font=`400 26px ${en}`,s.fillStyle="#e9ecf2",i.wins.length||(s.fillStyle="rgba(233,237,245,.5)",s.fillText("No wins logged yet.",56,c),c+=36),i.wins.slice(0,2).forEach(h=>{s.fillStyle="#e9ecf2",c=Er(s,h.name+": "+h.best,56,c,r-112,32,2)+6}),c=Math.max(c+12,540),s.font=`500 22px ${We}`,s.fillStyle="#ff8a8a",s.fillText("NEEDS YOU OR BLOCKED",56,c),c+=38,s.font=`400 26px ${en}`,i.waits.length||(s.fillStyle="rgba(233,237,245,.5)",s.fillText("Nothing waiting on you.",56,c)),i.waits.slice(0,2).forEach(h=>{s.fillStyle="#e9ecf2",c=Er(s,h.name+": "+(h.wait||h.next||"needs a look"),56,c,r-112,32,2)+6})})}function aM(n){return Ie(1600,640,(t,e,i)=>{let s=t.createLinearGradient(0,0,0,i);s.addColorStop(0,"#15130f"),s.addColorStop(1,"#08070a"),t.fillStyle=s,t.fillRect(0,0,e,i),t.strokeStyle="#c9a25a",t.lineWidth=4,t.strokeRect(10,10,e-20,i-20),t.textAlign="center",t.fillStyle="#f3dfb0",t.font=`500 64px ${Bi}`,t.fillText("WINS AND LOSSES",e/2,96),t.fillStyle="rgba(233,225,210,.7)",t.font=`500 24px ${We}`,t.fillText(Te?"FROM THE SNAPSHOT OF "+Tr(Te.snapshot).toUpperCase()+(Te.stale?" \xB7 MAY BE OUT OF DATE":""):"NO DATA LOADED",e/2,136),t.textAlign="left";let r=(o,a,l,c,h)=>{t.fillStyle=l,t.font=`500 26px ${We}`,t.fillText(a,o,200);let u=250;c.length||(t.fillStyle="rgba(233,237,245,.5)",t.font=`400 28px ${en}`,t.fillText("Nothing to show.",o,u)),c.slice(0,5).forEach(d=>{t.fillStyle=l,t.beginPath(),t.arc(o+8,u-9,7,0,7),t.fill(),t.fillStyle="#f4efe6",t.font=`600 28px ${en}`,t.fillText(d.name,o+26,u),t.font=`400 24px ${en}`,t.fillStyle="rgba(233,237,245,.72)",Er(t,h(d),o+26,u+32,660,28,1),u+=76})};r(70,"WINS","#7fe0b4",n.filter(o=>o.best),o=>o.best),r(830,"LOSSES \xB7 NEEDS YOU \xB7 BLOCKED","#ff8a8a",n.filter(o=>o.status==="needs"||o.wait).sort((o,a)=>(a.status==="needs")-(o.status==="needs")),o=>o.wait||o.next||"Needs a look")})}function nm(n,t,e,i,s,r){let o=new pe;o.position.set(n,t,e),o.rotation.y=r,It.add(o);let a=.14;return J(i+.3,s+.3,.05,b.black,0,0,-.03,o),[[0,s/2+a/2,i+a*2,a],[0,-s/2-a/2,i+a*2,a]].forEach(([l,c,h,u])=>J(h,u,.12,b.gold,l,c,.03,o)),[[-i/2-a/2],[i/2+a/2]].forEach(([l])=>J(a,s,.12,b.gold,l,0,.03,o)),J(i*.5,.05,.07,b.brass,0,s/2+.32,.22,o),J(i*.46,.015,.02,b.ledWhite,0,s/2+.3,.25,o),li(0,s/2+.1,.3,i*.9,o,.16),o}function lM(){ne.silk=$e(Ie(512,512,(n,t,e)=>{n.fillStyle="#17191f",n.fillRect(0,0,t,e),n.strokeStyle="rgba(201,162,90,.13)",n.lineWidth=2;for(let i=0;i<e;i+=128)for(let s=0;s<t;s+=128){let r=i/128%2?64:0;n.beginPath(),n.ellipse(s+r+64,i+64,26,48,0,0,7),n.stroke(),n.beginPath(),n.moveTo(s+r+64,i+10),n.lineTo(s+r+64,i+118),n.stroke()}Qi(n,t,e,7e3,.05)}),1.4),ne.steel=$e(Ie(512,512,(n,t,e)=>{n.fillStyle="#2a2d33",n.fillRect(0,0,t,e);for(let i=0;i<900;i++){n.strokeStyle=`rgba(${kt()>.5?"255,255,255":"0,0,0"},${.03+kt()*.05})`,n.beginPath();let s=kt()*e;n.moveTo(0,s),n.lineTo(t,s+(kt()-.5)*4),n.stroke()}n.strokeStyle="rgba(0,0,0,.6)",n.lineWidth=4,n.strokeRect(0,0,t,e),n.fillStyle="rgba(201,162,90,.5)",[[18,18],[t-18,18],[18,e-18],[t-18,e-18]].forEach(([i,s])=>{n.beginPath(),n.arc(i,s,5,0,7),n.fill()})}),1.6),ne.books=$e(Ie(1024,256,(n,t,e)=>{n.fillStyle="#0b0806",n.fillRect(0,0,t,e);let i=6,s=["#4a1a14","#1d2a3a","#2a3a22","#3a2a14","#141414","#5a4020","#30202e","#6a5a40"];for(;i<t-10;){let r=14+kt()*22,o=e*(.62+kt()*.34);n.fillStyle=s[Math.floor(kt()*s.length)],n.fillRect(i,e-o,r,o),n.fillStyle="rgba(201,162,90,.7)",n.fillRect(i+2,e-o+14,r-4,3),n.fillRect(i+2,e-26,r-4,3),n.fillStyle="rgba(255,255,255,.06)",n.fillRect(i,e-o,3,o),i+=r+1+(kt()<.08?18:0)}})),ne.dusk=$e(Ie(256,512,(n,t,e)=>{let i=n.createLinearGradient(0,0,0,e);i.addColorStop(0,"#0d1424"),i.addColorStop(.55,"#3a2a3a"),i.addColorStop(.8,"#a8643a"),i.addColorStop(1,"#2a1a12"),n.fillStyle=i,n.fillRect(0,0,t,e);for(let s=0;s<60;s++)n.fillStyle=`rgba(255,${200+kt()*40},150,${.4+kt()*.6})`,n.fillRect(kt()*t,e*.82+kt()*e*.14,2,2);for(let s=0;s<40;s++)n.fillStyle="rgba(255,255,255,.6)",n.fillRect(kt()*t,kt()*e*.4,1,1);n.fillStyle="#16120d",n.fillRect(0,0,t,8),n.fillRect(0,e-8,t,8),n.fillRect(0,0,8,e),n.fillRect(t-8,0,8,e),n.fillRect(t/2-3,0,6,e),n.fillRect(0,e*.3,t,5)})),b.silk=new un({map:ne.silk,roughness:.7,bumpMap:ne.silk,bumpScale:.8}),b.steel=new un({map:ne.steel,metalness:.75,roughness:.38}),b.books=new un({map:ne.books,roughness:.8}),b.dusk=new xe({map:ne.dusk}),b.slate=new un({map:ne.paving,color:6972766,roughness:.55,bumpMap:ne.paving,bumpScale:1.2}),b.goldBar=new je({color:14726234,metalness:1,roughness:.18,clearcoat:.8})}function eh(n,t,e,i,s,r){return ss(n,t,e,i,s,r)}function cM(n,t,e,i,s,r,o){let a=Wn(n,t,e,i,s,r,o);return J(t+.16,e+.16,.08,b.black,i-Math.sin(o)*.05,s,r-Math.cos(o)*.05,It,o),a}function hM(n,t,e,i){let s=r=>i[r.id]||(fh.find(o=>o.district===r.id)||{}).k;J(36.8,.6,21.3,b.stone,0,ft-.3,-25.85),J(19.2,1,17.2,b.stone,-9,ft-1.1,-26);{let r=Oe.gallery;r.innerWin=b.dusk,r.slab=!1,r.trim=!1,eh(r.w,r.d,b.herring,r.x,ft+.002,r.z);let o=ss(30,2.2,b.rug,0,ft+.012,r.z+.3);o.receiveShadow=!0,Ti(r,{e:[],w:[]},b.silk,b.stone,b.stone),no(r,b.ceilDark),[[-17.1,1.8],[0,27.6],[17.1,1.8]].forEach(([d,f])=>J(f,5,.06,b.silk,d,ft+2.5,-15.24)),[-15,15].forEach(d=>J(2.4,2,.06,b.silk,d,ft+4,-15.24));for(let d=-16;d<=16;d+=4)J(.16,.22,r.d,b.gold,d,ft+r.h-.14,r.z);J(r.w-.4,.05,.05,b.led,0,ft+r.h-.32,r.z-r.d/2+.25),J(r.w-.4,.05,.05,b.led,0,ft+r.h-.32,r.z+r.d/2-.3),[[-21.76,[[-17.8,-11.3],[-8.7,-1.7],[1.7,8.7],[11.3,17.8]]],[-15.3,[[-17.8,-16.3],[-13.7,13.7],[16.3,17.8]]]].forEach(([d,f])=>{f.forEach(([g,x])=>{J(x-g,1.1,.05,b.panel,(g+x)/2,ft+.55,d),J(x-g,.05,.08,b.gold,(g+x)/2,ft+1.12,d)}),J(r.w-.4,.04,.06,b.gold,0,ft+3.72,d)});let a=[-14.6,-5.2,5.2,14.6],l=["hq","fiby","betting","studio"],c=e.filter(d=>!i[d.id]),h=[-8.6,8.6,-12,12],u=(d,f,g,x)=>{let m=n[d.id]||[],p=s(d);nm(f,ft+2.45,g,3.2,2.38,x);let M=Wn(oM(d,m,p&&Oe[p]?Oe[p].name:""),3.2,2.38,f,ft+2.45,g+Math.cos(x)*.07,x);p&&(M.userData.go=p,Jn.push(M))};l.forEach((d,f)=>{let g=e.find(x=>x.id===d)||{id:d,name:d.toUpperCase()};u(g,a[f],-21.74,0)}),c.slice(0,4).forEach((d,f)=>u(d,h[f],-15.32,Math.PI)),nm(0,ft+2.4,-15.32,5.6,2.24,Math.PI),Wn(aM(t),5.6,2.24,0,ft+2.4,-15.39,Math.PI),[[-4,-18.2],[4,-18.2]].forEach(([d,f])=>{ki(2.6,.42,.8,.1,b.blackLeather,d,ft+.48,f),J(2.6,.22,.8,b.gold,d,ft+.13,f)}),an(-9,ft+3.8,r.z,16770756,70,16),an(9,ft+3.8,r.z,16770756,70,16)}{let r=Oe.study;r.innerWin=b.dusk,r.slab=!1,r.trim=!1,r.win=4.2,r.noWin=["e","s","w"],r.winSkip=(p,M)=>p==="n"&&Math.abs(M-r.x)<1.6,eh(r.w,r.d,b.herring,r.x,ft+.002,r.z);let o=ss(8,6,b.rug,r.x,ft+.012,r.z+1.2);o.receiveShadow=!0,Ti(r,{n:[],w:[]},b.panel,b.stone,b.stone),Ti(r,{e:[]},b.panel,b.ivory,b.stone),Ti(r,{s:[{o:r.x,w:2.4,h:3.1}]},b.panel,b.silk,b.stone),no(r,b.ceilDark);for(let p=r.x-7;p<=r.x+7;p+=1.4)J(.14,.2,r.d-.4,b.wood,p,ft+r.h-.1,r.z);let a=cM(uM(t),5,2.81,r.x,ft+2.75,r.z-r.d/2+.3,0);a.userData.act="brief",Jn.push(a),io.brief=a;let l=r.z-3.4,c=J(3.4,.08,1.5,b.wood,r.x,ft+.8,l);c.userData.sit="desk",Jn.push(c),J(3.44,.03,1.54,b.gold,r.x,ft+.755,l),[-1,1].forEach(p=>J(.9,.74,1.3,b.wood,r.x+p*1.1,ft+.37,l)),J(1.4,.5,.05,b.wood,r.x,ft+.5,l-.64),Fe(.1,.14,.04,b.brass,r.x+1.2,ft+.86,l-.3,16),vr([r.x+1.2,ft+.86,l-.3],[r.x+1,ft+1.4,l-.2],.015,b.brass);let h=Fe(.06,.2,.2,b.black,r.x+.98,ft+1.42,l-.18,20);h.castShadow=!1,li(r.x+.98,ft+1.3,l-.18,.8,It,.5),J(.7,.025,.46,b.black,r.x-.4,ft+.85,l),J(.66,.02,.42,b.ledSoft,r.x-.4,ft+.864,l);let u=l+1.2;J(.8,.14,.8,b.leather,r.x,ft+.55,u),J(.84,1,.14,b.leather,r.x,ft+1.1,u+.42),J(.9,.06,.2,b.gold,r.x,ft+1.62,u+.42),Fe(.05,.2,.45,b.chrome,r.x,ft+.24,u,12),io.desk={pos:[r.x,ft+1.32,u-.1],look:[r.x,ft+2.5,r.z-r.d/2]};let d=r.x-r.w/2+.45,f=r.z+1;J(.6,1.3,3,b.blackMarble,d,ft+.65,f),J(.7,.08,3.3,b.gold,d+.05,ft+1.34,f),J(.3,.7,2,new xe({color:328707}),d+.2,ft+.55,f);let g=$e(Ie(64,128,(p,M,v)=>{let y=p.createRadialGradient(32,96,2,32,80,60);y.addColorStop(0,"rgba(255,240,200,1)"),y.addColorStop(.25,"rgba(255,170,60,.9)"),y.addColorStop(.6,"rgba(230,80,20,.5)"),y.addColorStop(1,"rgba(120,20,0,0)"),p.fillStyle=y,p.beginPath(),p.moveTo(32,4),p.bezierCurveTo(60,50,64,100,32,126),p.bezierCurveTo(0,100,4,50,32,4),p.fill()})),x=[];for(let p=0;p<16;p++){let M=new $i(new Di({map:g,transparent:!0,depthWrite:!1,blending:Kn}));M.userData={z:f-.8+p/15*1.6,o:kt()*10,s:.7+kt()*.5},It.add(M),x.push(M)}gs.push(p=>x.forEach(M=>{let v=M.userData,y=.75+.25*Math.sin(p*9+v.o)*Math.sin(p*5.3+v.o*2);M.position.set(d+.3,ft+.42+.18*y*v.s,v.z),M.scale.set(.22*v.s,.45*y*v.s,1),M.material.opacity=.85*y}));let m=an(d+1.2,ft+1,f,16747066,60,12);gs.push(p=>{m.intensity=60*dh*(.8+.2*Math.sin(p*11)*Math.sin(p*7.3+1))}),J(.12,2.4,2.6,b.blackMarble,d-.2,ft+2.8,f),ca(d-.12,ft+2.8,f,.62,Math.PI/2),[f-3.4,f+3.6].forEach(p=>{J(.5,4.6,2.6,b.wood,d-.05,ft+2.3,p);for(let M=.5;M<4.5;M+=.86)J(.44,.04,2.4,b.gold,d+.02,ft+M,p),Zs(2.36,.72,b.books,d+.2,ft+M+.38,p,Math.PI/2),J(.02,.02,2.36,b.ledSoft,d+.24,ft+M+.8,p)}),ki(.9,.45,2.6,.12,b.blackLeather,d+3.4,ft+.48,f),ki(.25,.7,2.6,.1,b.blackLeather,d+3.85,ft+.8,f),J(1.1,.4,1.6,b.blackMarble,d+2.1,ft+.2,f),J(1.12,.03,1.62,b.gold,d+2.1,ft+.41,f),an(r.x,ft+4.4,r.z-1,16773340,70,14)}{let r=Oe.ustair,o=13,a=11/o,l=(Re-ft)/o;eh(3.6,1.4,b.blackMarble,0,ft+.003,-22.5);for(let c=0;c<o;c++){let h=ft+l*(c+1),u=-23-a*(c+.5),d=J(3.6,h-ft,a+.01,b.blackMarble,0,(ft+h)/2,u);is.push(d),J(3.6,.02,.04,b.led,0,h+.005,u+a/2-.02)}J(3.6,Re-ft,1.8,b.blackMarble,0,(ft+Re)/2,-34.9),Ti({...r,h:Re-ft+.1},{n:[]},b.ivory,b.stone,b.stone),Ti({...r,h:5},{s:[{o:0,w:3.2,h:3.4,bare:!0}]},b.ivory,b.silk,b.stone),[-1.72,1.72].forEach(c=>vr([c,ft+.95,-23],[c,Re+.95,-34],.03,b.gold)),[-1.75,1.75].forEach(c=>vr([c,ft+.2,-23],[c,Re+.2,-34],.012,b.led)),an(0,ft+4,-26,16769208,40,12)}{let r=Oe.vault;r.slab=!1,r.trim=!1,r.windows=!1,eh(r.w,r.d,b.blackMarble,r.x,ft+.002,r.z);let o=new rt(new Ni(2.6,2.7,64),b.gold);o.rotation.x=-Math.PI/2,o.position.set(r.x,ft+.01,r.z-.5),It.add(o),Ti(r,{n:[],e:[]},b.steel,b.stone,b.stone),Ti(r,{w:[]},b.steel,b.ivory,b.stone),Ti(r,{s:[{o:r.x,w:2.6,h:3.1,open:!1}]},b.steel,b.silk,b.stone),no(r,b.ceilDark);for(let v=r.z-6;v<=r.z+6;v+=2)J(r.w-.4,.05,.3,b.ledWhite,r.x,ft+r.h-.04,v);let a=new pe;a.position.set(r.x+1.75,ft+1.7,-22+.55),a.rotation.y=-1.9,It.add(a);let l=new rt(new be(1.6,1.6,.55,48),b.steel);l.rotation.x=Math.PI/2,l.position.x=-1.65,l.castShadow=!0,a.add(l);let c=new rt(new Ke(1.6,.08,10,48),b.gold);c.position.set(-1.65,0,.28),a.add(c);for(let v=0;v<12;v++){let y=v/12*Math.PI*2,O=new rt(new be(.07,.07,.5,10),b.chrome);O.rotation.z=Math.PI/2+y,O.position.set(-1.65+Math.cos(y)*1.75,Math.sin(y)*1.75,0),a.add(O)}let h=new rt(new Ke(.5,.04,8,32),b.gold);h.position.set(-1.65,0,-.36),a.add(h);for(let v=0;v<3;v++){let y=new rt(new Ye(1,.05,.05),b.gold);y.rotation.z=v*Math.PI/3,y.position.set(-1.65,0,-.36),a.add(y)}let u=new rt(new Ke(2.1,.14,12,64),b.steel);u.position.set(r.x,ft+1.6,-22+.3),It.add(u);let d=new Ye(.06,.3,.48),f=new bn(.025,8,6);[[r.x-r.w/2+.23,1],[r.x+r.w/2-.23,-1]].forEach(([v,y])=>{for(let O=r.z-5.8;O<=r.z+4.2;O+=.52)for(let S=.45;S<3.6;S+=.34)mn("dep",d,b.brass,v,ft+S,O),mn("depk",f,b.gold,v+y*.05,ft+S,O);J(.04,.04,10.4,b.led,v+y*.06,ft+3.75,r.z-.8)}),Fe(1.1,1.3,.9,b.black,r.x,ft+.45,r.z-.5,6),Fe(1.14,1.14,.05,b.gold,r.x,ft+.92,r.z-.5,6);let g=Ie(1400,820,(v,y,O)=>Cm(v,y,O,null)),x=Wn(g,3.4,2,r.x,ft+2.25,r.z-.5,0);x.userData.act="money",Jn.push(x),io.money={c:g,m:x};let m=Wn(g,3.4,2,r.x,ft+2.25,r.z-.52,Math.PI);m.material.map=x.material.map,m.userData.act="money",Jn.push(m);let p=new rt(new fs(1,1,6,1,!0),new xe({color:16767136,transparent:!0,opacity:.06,blending:Kn,depthWrite:!1,side:Mn}));p.position.set(r.x,ft+1.3,r.z-.5),p.rotation.x=Math.PI,It.add(p),gs.push(v=>{x.position.y=m.position.y=ft+2.25+Math.sin(v*.8)*.03});let M=new be(.11,.15,.09,4);M.rotateY(Math.PI/4),M.scale(1.9,1,1),[r.x-4.6,r.x+4.6].forEach(v=>{let y=r.z-3.6;J(1.4,.9,1,b.black,v,ft+.45,y),J(1.44,.04,1.04,b.gold,v,ft+.91,y),J(1.3,.9,.9,b.glass,v,ft+1.38,y).castShadow=!1;for(let O=0;O<4;O++)for(let S=0;S<3;S++)mn("gbar",M,b.goldBar,v-.36+S*.36,ft+.98+O*.09,y-.15+O%2*.3,0,1);li(v,ft+1.5,y,1.4,It,.3)}),[["q","XAU"],["c","BTC","1D"],["f","GBPUSD"]].forEach((v,y)=>{let O=r.x-4.4+y*4.4,S=Cf(640,400,v,!0),N=new rt(new si(3.2,2),new xe({map:S,toneMapped:!1}));N.position.set(O,ft+2.6,r.z-r.d/2+.3),It.add(N),J(3.36,2.16,.08,b.black,O,ft+2.6,r.z-r.d/2+.24)}),an(r.x,ft+4.3,r.z,16774374,80,14)}{let r=Oe.roof,o=new Ui;o.moveTo(-18.4,15.2),o.lineTo(18.4,15.2),o.lineTo(18.4,36.4),o.lineTo(-18.4,36.4),o.closePath();let a=new Vr;a.moveTo(-2.15,21.6),a.lineTo(-2.15,34.1),a.lineTo(2.15,34.1),a.lineTo(2.15,21.6),a.closePath(),o.holes.push(a);let l=new rt(new ws(o,{depth:.6,bevelEnabled:!1}),b.stone);l.rotation.x=-Math.PI/2,l.position.y=Re-.6,l.receiveShadow=l.castShadow=!0,It.add(l);let c=new mr(o),h=c.attributes.uv;for(let X=0;X<h.count;X++)h.setXY(X,h.getX(X)*.5,h.getY(X)*.5);let u=new rt(c,b.slate);u.rotation.x=-Math.PI/2,u.position.y=Re+.004,u.receiveShadow=!0,It.add(u),is.push(u);let d=(X,I,Z,xt)=>{J(X,1,I,b.stone,Z,Re+.5,xt),J(X+.06,.08,I+.06,b.gold,Z,Re+1.04,xt)};d(37,.4,0,-36.4),d(37,.4,0,-15.2),d(.4,21.6,-18.4,-25.8),d(.4,21.6,18.4,-25.8),J(36,.03,.03,b.led,0,Re+.9,-15.42),J(36,.03,.03,b.led,0,Re+.9,-36.18),_r([-2.15,Re,-21.6],[2.15,Re,-21.6]),_r([-2.15,Re,-21.6],[-2.15,Re,-34.1]),_r([2.15,Re,-21.6],[2.15,Re,-34.1]);let f=-10,g=-28.5,x=3.8,m=new rt(new Ei(x+.3,48),b.blackMarble);m.rotation.x=-Math.PI/2,m.position.set(f,Re+.01,g),It.add(m),is.push(m);let p=new rt(new Ni(x+.3,x+.38,64),b.led);p.rotation.x=-Math.PI/2,p.position.set(f,Re+.012,g),It.add(p);for(let X=0;X<10;X++){let I=X/10*Math.PI*2;Math.abs(I-Math.PI/2)<.3||Fe(.1,.12,3.4,b.gold,f+Math.cos(I)*x,Re+1.7,g+Math.sin(I)*x,16)}let M=new rt(new Ke(x,.1,8,64),b.gold);M.rotation.x=Math.PI/2,M.position.set(f,Re+3.4,g),It.add(M);let v=new rt(new bn(x,40,14,0,Math.PI*2,0,Math.PI/2),b.glass);v.position.set(f,Re+3.4,g),It.add(v);for(let X=0;X<10;X++){let I=new rt(new Ke(x,.045,6,24,Math.PI/2),b.gold);I.position.set(f,Re+3.4,g),I.rotation.set(0,X/10*Math.PI*2,Math.PI/2,"YXZ"),It.add(I)}let y=new pe;y.position.set(f,Re,g),It.add(y),Fe(.22,.34,1.2,b.black,0,.6,0,20,y),Fe(.36,.36,.06,b.gold,0,1.2,0,20,y);let O=new pe;O.position.y=1.55,O.rotation.set(-.75,.5,0,"YXZ"),y.add(O);let S=Fe(.22,.3,3,b.brass,0,.6,0,28,O);Fe(.32,.32,.16,b.gold,0,2.1,0,28,O),Fe(.12,.12,.5,b.black,0,-.95,0,16,O),Fe(.07,.07,.6,b.brass,.32,.9,0,12,O);let N=new rt(new Ei(.28,28),new xe({color:9417983,transparent:!0,opacity:.7}));N.rotation.x=-Math.PI/2,N.position.y=2.19,O.add(N),y.traverse(X=>{X.isMesh&&(X.userData.act="space",Jn.push(X))});let z=Wn(ro("THE TELESCOPE","TAP TO GO BACK TO SPACE"),2.2,.55,f,Re+.9,g+x+.6,0);z.userData.act="space",Jn.push(z),J(2.3,.9,.12,b.black,f,Re+.45,g+x+.52),an(f,Re+3,g,16768176,60,14);let T=8.5,E=-27.5;Fe(2.3,2.3,.12,b.blackMarble,T,Re+.9,E,64),Fe(2.34,2.34,.04,b.gold,T,Re+.83,E,64),Fe(.5,.9,.84,b.black,T,Re+.42,E,24);let H=new rt(new Ke(2.2,.02,6,96),b.led);H.rotation.x=Math.PI/2,H.position.set(T,Re+.965,E),It.add(H);let B=new pe;B.position.set(T,Re+1,E),It.add(B);let w=new rt(new be(2.1,2.1,1.8,48,1,!0),new xe({color:16767136,transparent:!0,opacity:.022,blending:Kn,depthWrite:!1,side:Mn}));w.position.y=.9,B.add(w);let k=new pe;k.userData.dyn=1,B.add(k),ca(0,1.05,0,.32,0,k);let V=e.length?e:[];V.forEach((X,I)=>{let Z=n[X.id]||[],xt=Rm(Z),at=s(X),wt=I/V.length*Math.PI*2,oe=xt.needs?16738922:xt.run?8380596:xt.build?15846790:9081248,et=new rt(new bn(.13,24,16),new xe({color:new Zt(oe).multiplyScalar(1.4)}));et.position.set(Math.cos(wt)*1.5,.7+I%2*.25,Math.sin(wt)*1.5),k.add(et);let _t=li(et.position.x,et.position.y,et.position.z,.45,k,.4);_t.material=_t.material.clone(),_t.material.color=new Zt(oe);let Ct=Ie(512,160,(j,Q,Mt)=>{j.fillStyle="rgba(8,8,12,.7)",j.beginPath(),j.roundRect(8,8,Q-16,Mt-16,24),j.fill(),j.strokeStyle="#"+new Zt(oe).getHexString(),j.lineWidth=3,j.stroke(),j.textAlign="center",j.fillStyle="#f4efe6",j.font=`500 50px ${Bi}`,j.fillText(X.name.toUpperCase(),Q/2,72),j.font=`500 28px ${We}`,j.fillStyle="rgba(233,237,245,.8)",j.fillText(xt.needs?xt.needs+" NEED YOU":xt.all+" PROJECT"+(xt.all===1?"":"S"),Q/2,122)}),bt=new $i(new Di({map:$e(Ct),transparent:!0,depthWrite:!1}));bt.scale.set(.78,.24,1),bt.position.set(et.position.x,et.position.y+.3,et.position.z),k.add(bt),at&&(et.userData.go=at,bt.userData.go=at,Jn.push(et,bt));let mt=vr([et.position.x,0,et.position.z],[et.position.x,et.position.y-.2,et.position.z],.006,new xe({color:oe,transparent:!0,opacity:.5}),k);mt.castShadow=!1}),gs.push(X=>{k.rotation.y=X*.08});let G=Wn(ro("THE BUSINESS MAP","TAP A BUSINESS TO GO THERE"),2.2,.55,T,Re+.5,E+2.6,0);J(2.3,.9,.12,b.black,T,Re+.45,E+2.52),an(T,Re+3.2,E,16770756,50,12),[[-16.6,-17],[16.6,-17],[-16.6,-34.6],[16.6,-34.6]].forEach(([X,I])=>{Fe(.7,.55,.9,b.gold,X,Re+.45,I,24);for(let Z=0;Z<4;Z++){let xt=new rt(new pr(.55+kt()*.2,2),b.leaf);xt.position.set(X+(kt()-.5)*.6,Re+1.4+kt()*.5,I+(kt()-.5)*.6),xt.castShadow=!0,It.add(xt)}li(X,Re+.95,I,1.2,It,.4)})}}function uM(n){return Ie(1600,900,(t,e,i)=>{let s=t.createLinearGradient(0,0,0,i);s.addColorStop(0,"#10141b"),s.addColorStop(1,"#06080b"),t.fillStyle=s,t.fillRect(0,0,e,i),t.strokeStyle="#c9a25a",t.lineWidth=4,t.strokeRect(10,10,e-20,i-20),t.fillStyle="#f3dfb0",t.font=`500 62px ${Bi}`,t.fillText("TODAY'S BRIEF",60,100),t.fillStyle="rgba(201,162,90,.9)",t.font=`500 24px ${We}`,t.fillText("TAP TO OPEN \xB7 SIT AT THE DESK",62,140),t.textAlign="right",t.fillStyle=Te&&Te.stale?"#ff9a9a":"rgba(233,237,245,.7)",t.fillText(Te?"SNAPSHOT "+Tr(Te.snapshot).toUpperCase()+(Te.stale?" \xB7 "+Math.round(Te.age_hours/24)+" DAYS OLD":""):"NO DATA",e-60,100),t.textAlign="left";let r=n.filter(c=>c.status==="needs"||c.wait).sort((c,h)=>(h.status==="needs")-(c.status==="needs"));t.fillStyle="#ff8a8a",t.font=`600 32px ${en}`,t.fillText(r.filter(c=>c.status==="needs").length+" NEED YOU NOW",60,210);let o=270;r.slice(0,7).forEach(c=>{t.fillStyle=c.status==="needs"?"#ff6a6a":"#f1cd86",t.beginPath(),t.arc(70,o-10,9,0,7),t.fill(),t.fillStyle="#f4efe6",t.font=`600 30px ${en}`,t.fillText(c.name,96,o),t.font=`400 26px ${en}`,t.fillStyle="rgba(233,237,245,.72)",Er(t,(c._room?c._room+" \xB7 ":"")+(c.wait||c.next||"Needs a look"),96,o+34,900,30,1),o+=84}),r.length||(t.fillStyle="rgba(233,237,245,.6)",t.font=`400 30px ${en}`,t.fillText("Nothing is waiting on you.",60,o));let a=1110;t.fillStyle="#7fe0b4",t.font=`500 24px ${We}`,t.fillText("RUNNING",a,210),t.fillStyle="#f1cd86",t.fillText("TESTING",a+220,210),t.font=`600 84px ${en}`,t.fillStyle="#7fe0b4",t.fillText(String(n.filter(c=>c.status==="run").length),a,300),t.fillStyle="#f1cd86",t.fillText(String(n.filter(c=>c.status==="build").length),a+220,300),t.font=`500 24px ${We}`,t.fillStyle="rgba(233,237,245,.7)",t.fillText("NEXT UP",a,380);let l=424;n.filter(c=>c.next&&c.status!=="needs").slice(0,5).forEach(c=>{t.fillStyle="#f4efe6",t.font=`600 24px ${en}`,t.fillText(c.name,a,l),t.fillStyle="rgba(233,237,245,.65)",t.font=`400 22px ${en}`,Er(t,c.next,a,l+28,420,26,1),l+=76})})}function Cm(n,t,e,i){n.clearRect(0,0,t,e);let s=n.createLinearGradient(0,0,0,e);if(s.addColorStop(0,"rgba(16,14,10,.94)"),s.addColorStop(1,"rgba(6,6,8,.94)"),n.fillStyle=s,n.fillRect(0,0,t,e),n.strokeStyle="#c9a25a",n.lineWidth=4,n.strokeRect(8,8,t-16,e-16),n.fillStyle="#f3dfb0",n.font=`500 60px ${Bi}`,n.fillText("MONEY THIS WEEK",56,96),n.fillStyle="rgba(201,162,90,.9)",n.font=`500 24px ${We}`,!ln.dataset.summary){n.fillText("HIDDEN FOR YOUR LOGIN",58,136),n.fillStyle="rgba(233,237,245,.7)",n.font=`400 34px ${en}`,n.fillText("Money figures are switched off for this login.",58,260),n.fillText("The owner can change that on the admin logins page.",58,310);return}if(n.fillText(i&&i.demo?"SAMPLE DATA \xB7 TAP FOR THE MONEY DECK":"TAP FOR THE MONEY DECK",58,136),!i){n.fillStyle="rgba(233,237,245,.7)",n.font=`400 34px ${en}`,n.fillText(i===null?"Loading\u2026":"Couldn't load the numbers.",58,260);return}let r=i.businesses||[],o=r[0]&&r[0].currency||"GBP",a=i.totals&&i.totals.this_week||{},l=i.totals&&i.totals.last_week||{};[["IN",a.money_in,l.money_in,"#7fe0b4"],["OUT",a.money_out,l.money_out,"#ff9a9a"],["NET",a.net,l.net,"#f3dfb0"]].forEach(([h,u,d,f],g)=>{let x=56+g*440;n.fillStyle="rgba(255,255,255,.04)",n.fillRect(x,170,410,170),n.fillStyle="rgba(233,237,245,.7)",n.font=`500 24px ${We}`,n.fillText(h,x+24,210),n.fillStyle=f,n.font=`600 64px ${en}`,n.fillText(la(u,o),x+24,285),n.fillStyle="rgba(233,237,245,.55)",n.font=`400 24px ${en}`,n.fillText("last week "+la(d,o),x+24,322)});let c=410;r.slice(0,6).forEach(h=>{let u=h.status==="live"||h.status==="demo";n.fillStyle=u?"#7fe0b4":h.status==="stale"?"#f1cd86":"#8a91a0",n.beginPath(),n.arc(70,c-10,9,0,7),n.fill(),n.fillStyle="#f4efe6",n.font=`600 32px ${en}`,n.fillText(h.name,92,c),n.font=`400 28px ${en}`,n.fillStyle="rgba(233,237,245,.72)",n.fillText((Om[h.status]||h.status)+(u?" \xB7 net "+la((h.this_week||{}).net,h.currency):""),520,c),c+=62}),n.fillStyle="rgba(233,237,245,.45)",n.font=`400 22px ${en}`,n.fillText("Read-only from each business. Nothing here is financial advice.",56,e-36)}async function dM(){if(!io.money)return;let{c:n,m:t}=io.money,e=ln.dataset.summary,i=null;if(e)try{let s=await fetch(e,{credentials:"same-origin",headers:{Accept:"application/json"}});i=s.ok?await s.json():!1}catch{i=!1}Cm(n.getContext("2d"),n.width,n.height,i),t.material.map.needsUpdate=!0}function Df(){let n=gn("#pl-meet");n.textContent="";let t=ah,e=Te&&Te.districts||[],i=Ft("div","mt-head"),s=Ft("div","mt-title");s.append(Ft("small",null,"THE OWNER'S STUDY \xB7 TODAY"),Ft("b",null,"Today's brief"));let r=Ft("div","mt-when",Te?`Snapshot ${Tr(Te.snapshot)}${Te.freshness&&Te.freshness.level!=="ok"?" \xB7 "+Te.freshness.label.toLowerCase():Te.stale?" \xB7 "+Math.round(Te.age_hours/24)+" days old, may be out of date":""}`:"No data loaded"),o=Ft("button","cz-x",Dn?"Stand up \xD7":"Close \xD7");o.type="button",o.addEventListener("click",()=>{Dn?xi():ha()}),i.append(s,r,o),n.append(i);let a=Ft("div","mt-money");a.append(Ft("p","mt-foot","Money this week: loading\u2026")),n.append(a),km(a);let l=Ft("div","mt-grid");n.append(l);let c=(p,M)=>{let v=Ft("section","mt-col "+(M||""));return v.append(Ft("h4",null,p)),l.append(v),v},h=(p,M,v,y)=>{let O=Ft("button","mt-item"+(y?" "+y:""));O.type="button",O.append(Ft("b",null,M.name),Ft("span",null,(M._room?M._room+" \xB7 ":"")+v)),O.addEventListener("click",()=>{ha(),Dn&&xi(),dl(M),M._loc&&zi(M._loc,M._view)}),p.append(O)},u=t.filter(p=>p.status==="needs"||p.wait).sort((p,M)=>(M.status==="needs")-(p.status==="needs")),d=c("Needs you \xB7 "+u.length,"warn");u.forEach(p=>h(d,p,p.wait||p.next||"Needs a look",p.status==="needs"?"red":"")),u.length||d.append(Ft("p","mt-empty","Nothing waiting on you."));let f=c("Wins");t.filter(p=>p.best).slice(0,8).forEach(p=>h(f,p,p.best,"green")),t.some(p=>p.best)||f.append(Ft("p","mt-empty","No wins logged yet."));let g=c("Next up");t.filter(p=>p.next&&p.status!=="needs").slice(0,8).forEach(p=>h(g,p,p.next));let x=c("Quick links into each business","wide"),m=Ft("div","mt-chips");e.forEach(p=>{let M=t.filter(O=>O.district===p.id),v=[];M.forEach(O=>(O.links||[]).forEach(S=>{/^https:\/\//.test(S.url||"")&&v.length<3&&!v.some(N=>N.url===S.url)&&v.push(S)}));let y=Ft("span","mt-chip",p.name+":");m.append(y),v.length||m.append(Ft("span","mt-chip missing","no links yet")),v.forEach(O=>{let S=Ft("a","mt-chip link",O.label+" \u2197");S.href=O.url,S.target="_blank",S.rel="noopener noreferrer",m.append(S)})}),x.append(m),x.append(Ft("p","mt-foot",Te&&Te.note||"Paper money and tests only. Nothing here is financial advice.")),n.classList.add("on"),n.setAttribute("aria-hidden","false")}function fM(n){let t=Oe.board;t.innerWin=null,t.win=3.6,ss(t.w,t.d,b.wood,t.x,0,t.z),Ti(t,{s:[{o:-9,w:3.6,h:4.6}],n:[],e:[],w:[]},b.panel,b.stone,b.stone),no(t,b.ceilDark),J(1,.04,10.5,b.ledWhite,t.x,t.h-.05,t.z);for(let g=t.z-7;g<=t.z+7;g+=1.1)J(t.w-.4,.18,.12,b.wood,t.x,t.h-.1,g);let e=bm(7.5,13,t.x,t.z);e.rotation.z=Math.PI/2,e.scale.set(13/7.5,7.5/13,1);let i=J(3,.1,10.5,b.blackMarble,t.x,.82,t.z);i.userData.sit="meet-board",Jn.push(i),xs.board={x:t.x,z:t.z+1.2,y:2.3,ry:Math.PI,seat:[t.x,1.32,t.z-5.7],look:[t.x,2,t.z+1.2]},J(3.06,.04,10.56,b.gold,t.x,.77,t.z),J(.04,.01,9.8,b.ledSoft,t.x,.876,t.z),[-3.4,3.4].forEach(g=>{J(1.2,.76,1.6,b.black,t.x,.38,t.z+g),J(1.22,.03,1.62,b.gold,t.x,.74,t.z+g)});let s=new jn(.66,.16,.64,2,.06),r=new jn(.6,1.15,.14,2,.06),o=new be(.05,.2,.45,12),a=new be(.5,.5,1,24,6,!0,Math.PI-.6,1.2);{let g=a.attributes.position;for(let x=0;x<g.count;x++){let m=g.getY(x);g.setX(x,g.getX(x)*(1-.12*Math.abs(m)))}a.computeVertexNormals()}let l=b.blackLeather.clone();l.side=Mn;let c=new jn(.08,.06,.5,2,.03),h=new Ye(.36,.04,.06),u=new be(.03,.03,.32,10),d=new bn(.035,8,6),f=new Ke(.38,.012,6,24,1.1);for(let g=0;g<6;g++){let x=t.z-4.2+g*1.68;[[-1,Math.PI/2],[1,-Math.PI/2]].forEach(([m,p])=>{let M=t.x+m*2,v=Em(M,x,p),y=(O,S,N,z,T,E,H=0)=>{let[B,w]=v(z,E);mn(O,S,N,B,T,w,p+H)};y("bseat",s,b.blackLeather,0,.52,0),y("bback",a,l,0,1.12,.2),y("bhead",new jn(.42,.2,.1,2,.04),b.blackLeather,0,1.72,-.3),y("barm",c,b.blackLeather,-.36,.74,.02),y("barm",c,b.blackLeather,.36,.74,.02),y("bgas",u,b.chrome,0,.28,0);for(let O=0;O<5;O++){let S=O/5*Math.PI*2;y("bstar",h,b.chrome,Math.cos(S)*.17,.08,Math.sin(S)*.17,-S),y("bwheel",d,b.black,Math.cos(S)*.34,.035,Math.sin(S)*.34)}})}J(.8,.14,.8,b.leather,t.x,.55,t.z-6.1),J(.84,1.7,.14,b.leather,t.x,1.4,t.z-6.55),J(.9,.06,.2,b.gold,t.x,2.27,t.z-6.55),J(6,4.2,.1,b.blackMarble,t.x,3.1,t.z-t.d/2+.26),ca(t.x,3.2,t.z-t.d/2+.34,.95,0),li(t.x,3.2,t.z-t.d/2+.5,5,It,.3),J(6.2,.05,.05,b.led,t.x,1,t.z-t.d/2+.34),J(6.2,.05,.05,b.led,t.x,5.2,t.z-t.d/2+.34),[-1,1].forEach(g=>{let x=t.x+g*6.4,m=t.z-t.d/2+.5;J(2.6,5.2,.6,b.wood,x,2.6,m);for(let p=.8;p<5;p+=.9){J(2.4,.04,.5,b.gold,x,p,m+.05),J(2.4,.02,.02,b.ledSoft,x,p+.82,m+.28);for(let M=0;M<9;M++)J(.14+kt()*.1,.55+kt()*.2,.38,[b.velvet,b.blackLeather,b.leather,b.wood][M%4],x-1.05+M*.26,p+.33,m+.02)}}),an(t.x,6.5,t.z-2,16773340,110,20),an(t.x,6.5,t.z+4,16773340,70,18),pM(t,n,"glass",[[t.x-t.w/2+.26,Math.PI/2],[t.x+t.w/2-.26,-Math.PI/2]],2.8)}function pM(n,t,e,i,s){let r=Math.ceil(t.length/i.length)||1;t.forEach((o,a)=>{let l=a%i.length,c=Math.floor(a/i.length),[h,u]=i[l],d=n.d-5,f=n.z-d/2+(r===1?d/2:c*d/(r-1));Uf(o,e,h,s,f,u,3.2,2)})}function Uf(n,t,e,i,s,r,o,a){let l=new pe;l.position.set(e,i,s),l.rotation.y=r,It.add(l),J(o+.2,a+.2,.08,b.gold,0,0,-.03,l);let c=Wn(Pf(n,t),o,a,0,0,.02,0,!0,l),[h]=rs(n.status),u=new rt(new Ye(o+.2,.04,.04),new xe({color:new Zt(h).multiplyScalar(2)}));u.position.set(0,-a/2-.2,.02),l.add(u);let d=new U(Math.sin(r),0,Math.cos(r));return l.updateMatrixWorld(),Nf(n,[c],{pos:new U(e,zn,s).addScaledVector(d,3.6),look:new U(e,i,s)}),l}function Nf(n,t,e){t.forEach(i=>{i.userData.proj=n,Jn.push(i)}),n._view=e}var nh=n=>new bi(n.map(([t,e])=>new Et(t,e)),24),Pm=[nh([[0,0],[.07,0],[.075,.02],[.075,.26],[.06,.3],[.025,.34],[.022,.44],[.026,.46],[0,.46]]),nh([[0,0],[.09,0],[.09,.2],[.05,.25],[.03,.3],[.03,.38],[0,.38]]),nh([[0,0],[.06,0],[.065,.3],[.03,.36],[.018,.48],[.022,.5],[0,.5]]),nh([[0,0],[.08,0],[.085,.04],[.085,.18],[.05,.2],[.05,.26],[.06,.28],[0,.28]])],Im=[new je({color:6961682,roughness:.08,metalness:.1,clearcoat:1,transparent:!0,opacity:.85}),new je({color:1980962,roughness:.08,clearcoat:1,transparent:!0,opacity:.85}),new je({color:14214380,roughness:.05,clearcoat:1,transparent:!0,opacity:.55}),new je({color:9067034,roughness:.1,clearcoat:1,transparent:!0,opacity:.8})];function mM(n){let t=Oe.trade;t.win=3.4,t.innerWin=null,ss(t.w,t.d,Am(t,b.blackMarble,.82)||b.blackMarble,t.x,0,t.z),Ti(t,{w:[{o:0,w:3.6,h:4.6}],n:[],s:[],e:[]},b.acoustic,b.stone,b.stone),no(t,b.ceilDark);for(let o=t.x-15;o<=t.x+15;o+=1.2)J(.5,.5,t.d-.6,b.black,o,t.h-.3,t.z);for(let o=t.z-9;o<=t.z+9;o+=6)J(t.w-2,.03,.05,b.ledSoft,t.x,t.h-.56,o);let e=t.x+t.w/2-.3;J(.2,6.4,19,b.black,e,4.4,t.z);for(let o=0;o<6;o++)for(let a=0;a<3;a++){let l=Cf(512,288,H2[o*3+a]);Zs(2.95,1.66,new xe({map:l,toneMapped:!1}),e-.12,6.4-a*1.75,t.z-7.5+o*3,-Math.PI/2)}{let o=Ie(2048,64,()=>{}),a=$e(o);a.wrapS=ii,sl={canvas:o,tex:a},Mm(),Zs(18.6,.55,new xe({map:a,toneMapped:!1}),e-.12,1.1,t.z,-Math.PI/2),gs.push(l=>{a.offset.x=l*.03%1})}J(.06,.06,19.2,b.led,e-.14,7.65,t.z),J(.06,.06,19.2,b.led,e-.14,.75,t.z);let i=4,s=Math.max(1,Math.ceil(n.length/i));n.forEach((o,a)=>{let l=Math.floor(a/i),c=a%i,h=t.x-4+l*5.6-(s-1)*2.8+2,u=t.z-8.4+c*5.6;gM(o,h,u,a)});let r=t.z-t.d/2+.9;J(10,1.1,.9,b.blackMarble,t.x-6,.55,r+1.2),J(10.1,.05,1,b.gold,t.x-6,1.12,r+1.2),J(10,.04,.04,b.led,t.x-6,.08,r+1.66),J(10,3.4,.3,b.black,t.x-6,3,r-.2);for(let o=1.8;o<4.6;o+=.8){J(9.6,.04,.3,b.ledSoft,t.x-6,o,r-.02);for(let a=0;a<16;a++){let l=a%4;mn("bottle"+l,Pm[l],Im[l],t.x-10.5+a*.6,o+.02,r+.02,a)}}for(let o=0;o<6;o++)Fe(.25,.25,.08,b.blackLeather,t.x-10+o*1.6,.85,r+2.2,16),Fe(.04,.12,.8,b.chrome,t.x-10+o*1.6,.42,r+2.2,10);[[t.x-8,t.z+10.5],[t.x-2,t.z+10.5]].forEach(([o,a])=>{ki(4,.5,1.1,.14,b.blackLeather,o,.45,a),ki(4,.9,.3,.12,b.blackLeather,o,.9,a+.5),J(1.4,.4,.8,b.blackMarble,o,.25,a-1.4)});{let o=t.x+11.5,a=t.z+8.4,l=Fe(1.7,1.7,.08,b.blackMarble,o,.78,a,64);Fe(.5,.8,.74,b.black,o,.37,a,32);let c=new rt(new Ke(1.72,.03,8,64),b.gold);c.rotation.x=Math.PI/2,c.position.set(o,.8,a),It.add(c);let h=new rt(new Ni(.6,.66,64),b.led);h.rotation.x=-Math.PI/2,h.position.set(o,.83,a),It.add(h);for(let u=0;u<6;u++){let d=u/6*Math.PI*2+Math.PI/6,f=o+Math.cos(d)*2.4,g=a+Math.sin(d)*2.4,x=new pe;x.position.set(f,0,g),x.rotation.y=-d-Math.PI/2,It.add(x),ki(.66,.14,.64,.05,b.blackLeather,0,.52,0,x),ki(.62,.8,.14,.06,b.blackLeather,0,1,.3,x),Fe(.04,.2,.45,b.chrome,0,.23,0,12,x)}l.userData.sit="meet-trade",Jn.push(l),xs.trade={x:o,z:a,y:2.35,ry:0,seat:[o,1.3,a+3.1],look:[o,2.1,a]}}an(t.x-6,6,t.z,15266047,90,24),an(t.x+4,6,t.z,15266047,70,22),an(t.x+13,4,t.z,8378560,80,18),an(t.x-10,4,r+1,16763024,50,12)}function gM(n,t,e,i){let s=new pe;s.position.set(t,0,e),It.add(s),ki(1.6,.07,3.5,.03,b.black,0,.76,0,s),J(.02,.02,3.5,b.gold,-.8,.76,0,s);for(let h of[-1.6,1.6])J(1.3,.05,.06,b.chrome,0,.05,h,s),J(.06,.72,.06,b.chrome,-.55,.38,h,s),J(.06,.72,.06,b.chrome,.55,.38,h,s);{let[h]=rs(n.status);J(1.4,.02,3.3,new xe({color:new Zt(h).multiplyScalar(.9)}),0,.72,0,s)}J(.05,.05,3.4,b.black,.1,4.4,0,s),J(.04,.02,3.3,b.ledWhite,.1,4.36,0,s),J(.01,4.6,.01,b.chrome,.1,6.7,-1.5,s),J(.01,4.6,.01,b.chrome,.1,6.7,1.5,s);let r=[];for(let h=-1;h<=1;h++){let u=Cf(256,150,["c",["BTC","ETH","SOL","PAXG"][(i+h+4)%4],["1H","4H","1D"][(h+1)%3]],!0),d=Zs(1.05,.62,new xe({map:u,toneMapped:!1}),.25,1.3,h*1.08,Math.PI/2,0,s);d.rotation.y=Math.PI/2-h*.25,J(.04,.66,1.09,b.black,.22,1.3,h*1.08,s).rotation.y=-h*.25,r.push(d)}J(.06,.4,.06,b.chrome,.2,.96,0,s);let o=Wn(Pf(n,"glass"),1.5,.94,-.79,.42,0,-Math.PI/2,!0,s);o.scale.set(1,1,1),ki(.62,.12,.62,.05,b.blackLeather,-.6-.55+1.65,.52,0,s),s.children[s.children.length-1].position.set(1.15,.52,0),ki(.12,.9,.62,.05,b.blackLeather,1.48,1,0,s);let[l]=rs(n.status),c=new rt(new Ni(1.95,2,48),new xe({color:new Zt(l).multiplyScalar(1.6),transparent:!0,opacity:.6}));c.rotation.x=-Math.PI/2,c.position.y=.015,s.add(c),Nf(n,[o,...r],{pos:new U(t-3.3,zn,e),look:new U(t,1,e)})}var Rn=null;function xM(n){Rn=j0({addLight:J2,QL:Is,mergeGeometries:ef,scene:It,M:b,T:ne,box:J,rbox:ki,cyl:Fe,plane:Zs,floorPlane:ss,rugPlane:bm,light:an,glow:li,walls:Ti,ceiling:no,crest:ca,textPlane:Wn,canvas:Ie,tex:$e,anim:gs,clickables:Jn,floors:is,projectDisplay:Uf,SERIF:Bi,MONO:We,BOTTLE:Pm,BOTTLE_M:Im,buildAvatar:Kr,pose:sa,camera:le,cam:Gt,R:Oe,SMALL:ua,toast:Fi,el:Ft,body:ln,LIGHT_K:dh},n)}function yM(n){let t=Oe.studio;t.win=4,t.innerWin=null,t.cove=!0,ss(t.w,t.d,b.carpet,t.x,0,t.z);for(let o=t.x-7;o<=t.x+7;o+=3.5)for(let a=t.z-6;a<=t.z+8;a+=4.5)J(.3,.02,.3,b.ledWhite,o,t.h-.03,a);Ti(t,{s:[{o:9,w:3.6,h:4.6}],n:[],e:[],w:[]},b.acoustic,b.stone,b.stone),no(t,b.ceilDark);let e=t.z-t.d/2+.35,i=Ie(1600,680,(o,a,l)=>{let c=o.createRadialGradient(a/2,l/2,50,a/2,l/2,a*.6);c.addColorStop(0,"#2a2018"),c.addColorStop(1,"#050403"),o.fillStyle=c,o.fillRect(0,0,a,l),o.textAlign="center",o.fillStyle="#f3dfb0",o.font=`500 130px ${Bi}`,o.fillText("PARAGI STUDIO",a/2,l/2-10),o.fillStyle="rgba(233,225,210,.7)",o.font=`500 36px ${We}`,o.fillText("NOW SHOWING \xB7 REELS, CLIPS AND MOTION",a/2,l/2+60);for(let h=0;h<6;h++)o.strokeStyle="rgba(201,162,90,.7)",o.strokeRect(110+h*235,l-170,200,112),o.fillStyle=`hsl(${20+h*30},30%,${16+h*3}%)`,o.fillRect(112+h*235,l-168,196,108)}),s=Wn(i,13,5.5,t.x,4.6,e+.09,0,!0);J(13.4,5.9,.1,b.black,t.x,4.6,e),[-1,1].forEach(o=>{let a=new si(2.6,8.4,96,8),l=a.attributes.position;for(let h=0;h<l.count;h++){let u=l.getX(h),d=l.getY(h);l.setZ(h,.14*Math.sin(u*9.5)+.05*Math.sin(u*23+d)+(d<-3.6?.1*(-3.6-d)*Math.sin(u*6):0))}a.computeVertexNormals();let c=new rt(a,new je({color:6163480,roughness:.75,sheen:1,sheenColor:new Zt(16744592),sheenRoughness:.35,side:Mn}));c.position.set(t.x+o*7.9,4.2,e+.35),c.castShadow=c.receiveShadow=!0,It.add(c),Fe(.04,.04,t.w-1,b.gold,t.x,8.5,e+.35,12).rotation.z=Math.PI/2}),J(t.w-.6,.8,.4,b.velvet,t.x,t.h-.5,e+.2),J(t.w-.6,.04,.04,b.led,t.x,t.h-.92,e+.4);for(let o=0;o<4;o++){let a=t.z-2+o*2.4,l=o*.45;J(t.w-.6,l+.02,2.4,b.carpet,t.x,l/2,a),J(t.w-.6,.03,.03,b.led,t.x,l+.03,a-1.18);for(let c=0;c<6;c++){let h=t.x-6.6+c*2.2+o%2*.4;mn("rseat",new jn(.9,.45,.9,2,.12),b.velvet,h,l+.35,a,0),mn("rback",new jn(.9,.9,.22,2,.1),b.velvet,h,l+.8,a+.42,0),mn("rarm",new Ye(1.1,.08,.9),b.blackLeather,h,l+.62,a,0)}}let r=new rt(new fs(4.5,t.d-2,32,1,!0),new xe({color:16770752,transparent:!0,opacity:.045,depthWrite:!1,blending:Kn,side:Mn}));r.rotation.x=-Math.PI/2,r.position.set(t.x,5.6,t.z+.2),It.add(r),J(.8,.5,.8,b.black,t.x,6.6,t.z+t.d/2-.6),li(t.x,6.6,t.z+t.d/2-1.05,1.4,It,.9),an(t.x,4,e+4,16769728,60,16),an(t.x,7.5,t.z+2,16763024,60,18),an(t.x-6,6,t.z-2,16763024,30,12),an(t.x+6,6,t.z-2,16763024,30,12),n.forEach((o,a)=>{let l=a%2?1:-1,c=Math.floor(a/2);Uf(o,"poster",t.x+l*(t.w/2-.26),3.4,t.z-4+c*5.5,-l*Math.PI/2,3.4,2.1)})}function vM(){let n=new rt(new Ei(600,64),b.grass);n.rotation.x=-Math.PI/2,n.position.y=-.02,n.receiveShadow=!0;let t=n.geometry.attributes.uv;for(let u=0;u<t.count;u++)t.setXY(u,t.getX(u)*1200,t.getY(u)*1200);It.add(n),is.push(n),ss(64,52,b.paving,0,0,41),ss(10,120,b.paving,0,0,125);for(let u=0;u<3;u++)J(16-u*1.2,.25,2.2,b.stone,0,.125+u*.25,16.4+(2-u)*.8);for(let u=-3;u<=3;u++){if(u===0)continue;let d=u*2.4;Fe(.38,.42,10,b.white,d,5,21,24),Fe(.5,.5,.3,b.gold,d,.15,21,24),Fe(.55,.48,.4,b.gold,d,10,21,24),J(.04,8.6,.04,b.led,d,5,21.42)}J(18,.8,7.4,b.stone,0,10.6,18.7),J(18.1,.06,.06,b.led,0,10.17,22.4),J(18.2,.2,.2,b.gold,0,11.05,22.42),Wn(ro("PARAGI","PALACE \xB7 EST. 2026"),7,1.75,0,12.2,15.25,0),ca(0,16.5,15.3,1.4,0);let e=li(0,9,19,14,It,.25);for(let u of[-16.6,-12.2,12.2,16.6])J(.35,13.4,.5,b.gold,u,6.7,15.45),J(.05,12.6,.05,b.led,u,6.7,15.72);for(let u of[-14.4,-6,6,14.4]){let d=new Uc(16765600,260*dh,30,.5,.6,1.6);d.position.set(u,.3,17.2),d.target.position.set(u,12,15),It.add(d),It.add(d.target),li(u,.3,17.2,1.4,It,.7)}[Oe.board,Oe.studio,Oe.trade,Oe.lounge].forEach(u=>{for(let d of[-1,1])J(u.w+tn+.8,.5,.1,b.white,u.x,u.h+.87,u.z+d*(u.d+tn+.8)/2)}),ss(16,7,b.water,0,.06,42),J(16.6,.35,.3,b.stone,0,.17,38.4),J(16.6,.35,.3,b.stone,0,.17,45.6),J(.3,.35,7.5,b.stone,-8.3,.17,42),J(.3,.35,7.5,b.stone,8.3,.17,42),J(16,.04,.04,b.led,0,.36,38.3),J(16,.04,.04,b.led,0,.36,45.7);let i=new xe({color:13625087,transparent:!0,opacity:.35,depthWrite:!1,blending:Kn}),s=[];for(let u=0;u<9;u++){let d=Fe(.04,.1,1,i,-6.4+u*1.6,.5,42,8);d.castShadow=!1,s.push(d)}gs.push(u=>s.forEach((d,f)=>{let g=1.6+.9*Math.sin(u*1.6+f*.7);d.scale.y=g,d.position.y=g/2}));for(let u of[-1,1]){J(1,1.1,40,b.hedge,u*31,.55,42);for(let d=20;d<=64;d+=6)mn("lamp",new be(.05,.07,3.6,8),b.black,u*27,1.8,d),im(u*27,d);for(let d=70;d<=180;d+=9)_f(u*9,d),mn("lamp",new be(.05,.07,3.6,8),b.black,u*6,1.8,d+4),im(u*6,d+4)}for(let u=0;u<70;u++){let d=kt()*Math.PI*2,f=90+kt()*160,g=Math.cos(d)*f,x=Math.sin(d)*f*.9+20;Math.abs(g)<14&&x>60||_f(g,x)}let r=new rt(new bn(900,32,16),new xe({map:ne.sky,side:Bn,fog:!1,depthWrite:!1}));r.renderOrder=-2,It.add(r);let o=new xe({map:ne.city,transparent:!0,fog:!1,depthWrite:!1});ne.city.repeat.set(4,1);let a=new rt(new be(560,560,70,64,1,!0),o);a.material.side=Bn,a.position.y=30,a.renderOrder=-1,It.add(a);let l=$e(Ie(256,128,(u,d,f)=>{for(let g=0;g<26;g++){let x=30+kt()*(d-60),m=40+kt()*(f-70),p=18+kt()*34,M=u.createRadialGradient(x,m,0,x,m,p);M.addColorStop(0,"rgba(70,64,78,.35)"),M.addColorStop(1,"rgba(70,64,78,0)"),u.fillStyle=M,u.fillRect(0,0,d,f)}}));for(let u=0;u<26;u++){let d=new $i(new Di({map:l,transparent:!0,opacity:.55+kt()*.3,depthWrite:!1,fog:!1,color:11575464})),f=kt()*Math.PI*2,g=40+kt()*260;d.position.set(Math.cos(f)*g,110+kt()*90,Math.sin(f)*g+60);let x=90+kt()*110;d.scale.set(x,x*.45,1),It.add(d)}let c=new Yr(16761482,.9);c.position.set(-120,60,160),c.target.position.set(0,0,0),c.castShadow=mi.shadowMap.enabled,c.shadow.mapSize.set(Is.shadow||512,Is.shadow||512);let h=c.shadow.camera;h.left=-90,h.right=90,h.top=90,h.bottom=-90,h.far=400,c.shadow.bias=-5e-4,It.add(c),It.add(c.target),It.add(new Jo(9084100,1708556,.3)),an(0,8,24,16765600,120,34),an(0,4,42,12574975,40,20)}var mf={cap:new bi([[0,0],[.26,0],[.22,.06],[.05,.2],[.03,.3],[0,.32]].map(([n,t])=>new Et(n,t)),16),glass:new be(.14,.11,.42,16),base:new be(.16,.1,.08,16),arm:new Ke(.16,.015,6,16,Math.PI)};function im(n,t){mn("lglass",mf.glass,b.ledWhite,n,3.85,t),mn("lcap",mf.cap,b.black,n,4.06,t),mn("lbase",mf.base,b.black,n,3.62,t),mn("lpost",new be(.09,.12,.3,12),b.black,n,.15,t)}function _f(n,t){let e=.8+kt()*.7;mn("trunk",new be(.18,.26,3,7),b.trunk,n,1.5*e,t,0,e),mn("crown",new pr(1.9,3),b.leaf,n,4*e,t,kt()*3,e*1.1,e*1.3),mn("crown2",new pr(1.3,3),b.leaf,n+.5*e,5.3*e,t-.3*e,kt()*3,e)}var fh=[];function _M(n,t,e,i,s){let r=n.name,o=Math.atan2(-t,30-e),a={k:"v_"+n.id,x:t,z:e,name:r+" Village",sub:n.tag||r,district:n.id,r:22};fh.push(a),Oe[a.k]=a;let l=new rt(new Ei(15,48),b.paving);l.rotation.x=-Math.PI/2,l.position.set(t,.01,e),l.receiveShadow=!0;let c=l.geometry.attributes.uv;for(let g=0;g<c.count;g++)c.setXY(g,c.getX(g)*30,c.getY(g)*30);It.add(l),is.push(l);let h=new rt(new Ni(15,15.15,64),b.led);h.rotation.x=-Math.PI/2,h.position.set(t,.02,e),It.add(h),Fe(.25,.5,9,b.white,t,4.5,e,6),Fe(.06,.06,8,b.led,t,4.6,e+.42,6);let u=new rt(new Yo(.7),b.gold);u.position.set(t,9.6,e),It.add(u),li(t,9.6,e,4,It,.6),Wn(ro(r.toUpperCase(),"VILLAGE"),4,1,t+Math.sin(o)*.8,2.4,e+Math.cos(o)*.8,o),an(t,6,e,16765600,60,26);let d=Math.max(5,i.length+3),f=0;for(let g=0;g<d;g++){let x=o+Math.PI+g/d*Math.PI*2+Math.PI/d,m=t+Math.sin(x)*10,p=e+Math.cos(x)*10,M=x+Math.PI,v=g%Math.ceil(d/Math.max(1,i.length))===0?i[f++]:null;sm(m,p,M,v,a)}for(;f<i.length;){let g=o+f,x=t+Math.sin(g)*18,m=e+Math.cos(g)*18;sm(x,m,g+Math.PI,i[f++],a)}for(let g=0;g<10;g++){let x=kt()*6.28;_f(t+Math.cos(x)*(19+kt()*6),e+Math.sin(x)*(19+kt()*6))}return a}function sm(n,t,e,i,s){let r=new pe;r.position.set(n,0,t),r.rotation.y=e,It.add(r);let o=i?5.6:4.4,a=i?4.8:3.8,l=i?3.4:3;J(o+.6,.35,a+.6,b.stone,0,.175,0,r),J(o+.62,.03,.03,b.ledSoft,0,.36,a/2+.31,r),J(.3,l,a,b.white,-o/2+.15,l/2+.35,0,r),J(o,l,.3,b.white,0,l/2+.35,-a/2+.15,r),J(.3,l,a,b.wood,o/2-.15,l/2+.35,0,r),J(.08,l,.08,b.black,-o/2+.3,l/2+.35,a/2-.1,r),J(.08,l,.08,b.black,o/2-.3,l/2+.35,a/2-.1,r),J(.06,l,.06,b.black,o*.1,l/2+.35,a/2-.1,r);let c=J(o-.6,l,.04,b.glass,0,l/2+.35,a/2-.1,r);c.castShadow=!1;let h=J(o+1.4,.28,a+1.6,b.black,0,l+.49,.3,r);J(o+1.4,.05,.05,b.led,0,l+.33,a/2+1.1,r),J(.05,.05,a+1.6,b.led,-o/2-.7,l+.33,.3,r),J(.05,.05,a+1.6,b.led,o/2+.7,l+.33,.3,r),Zs(o-.7,l-.1,new xe({map:ne.roomGlow,color:new Zt(1,1,1).multiplyScalar(i?1:.7)}),0,l/2+.35,-a/2+.32,0,0,r),J(o-.6,.02,a-.5,b.wood,0,.37,0,r),ki(1.8,.4,.7,.1,b.blackLeather,-o/4,.6,-a/2+.9,r),Fe(.02,.02,1.6,b.gold,o/3,1.15,-a/2+.7,6,r),li(o/3,1.95,-a/2+.7,.9,r,.8),Fe(.05,.05,1.4,b.black,o/2+.3,.7+.35,a/2+.5,6,r),li(o/2+.3,1.85,a/2+.5,.7,r,.9),J(.18,.26,.18,b.ledWhite,o/2+.3,1.85,a/2+.5,r),J(1.2,.5,.5,b.stone,-o/2+.7,.6,a/2+.6,r);for(let u=0;u<3;u++){let d=new rt(new pr(.32,1),b.leaf);d.position.set(-o/2+.35+u*.35,1.05,a/2+.6),r.add(d)}if(i){J(1.8,.06,.8,b.blackMarble,o/6,1.1,-.2,r),J(.06,.74,.06,b.chrome,o/6-.8,.73,-.2,r),J(.06,.74,.06,b.chrome,o/6+.8,.73,-.2,r);let u=Wn(Pf(i,"glass"),2.5,1.56,o/6,2.35,-a/2+.36,0,!0,r),d=Wn(ro(i.name.toUpperCase().slice(0,18),rs(i.status)[1].toUpperCase()),2.8,.7,0,l+.49,a/2+1.11,0,!0,r),[f]=rs(i.status);J(o-.6,.05,.05,new xe({color:new Zt(f).multiplyScalar(2)}),0,.4,a/2-.05,r);let g=new U(Math.sin(e),0,Math.cos(e));Nf(i,[u,d,c],{pos:new U(n,zn,t).addScaledVector(g,4.8),look:new U(n,1.9,t)}),an(n+Math.sin(e)*.5,2.6,t+Math.cos(e)*.5,16764822,30,8)}}var MM=new U(0,zn,3),so={hall:[0,3],hallS:[0,12.5],porch:[0,18],court:[0,30],poolL:[-11,42],poolR:[11,42],courtS:[0,54],nw:[-9,-11],nw2:[-9,-16.5],ne:[9,-11],ne2:[9,-16.5],e:[13,0],e2:[19.5,0],w:[-13,0],w2:[-19.5,0],st0:[0,-4.6,0],stm:[0,-9.3,2.5],land:[0,-13.3,Qn],flW:[-6.6,-13.65,Qn+.2],flW2:[-9.3,-13.65,(Qn+ft)/2],galW:[-13.4,-13.5,ft],dW:[-15,-13.9,ft],dW2:[-15,-16.4,ft],ug:[-6,-18.4,ft],ugW:[-10,-20.4,ft],ugE:[8,-20.4,ft],ug0:[0,-20,ft],rs0:[0,-23,ft],rs1:[0,-34.9,Re],rs2:[3.4,-35.3,Re]},oa=["st0","stm","land","flW","flW2","galW"],bM=["st0","stm","land","flE","flE2","galE"];["flW","flW2","galW"].forEach(n=>{let[t,e,i]=so[n];so[n.replace("W","E")]=[-t,e,i]});var In={hall:{via:[],pos:[0,zn,12],look:[0,6,-14]},board:{via:["nw","nw2"],pos:[-7.4,2.5,-19.6],look:[-10.8,1.2,-31]},studio:{via:["ne","ne2"],pos:[12.5,3.7,-20.2],look:[10,3.2,-37]},trade:{via:["e","e2"],pos:[25,2.3,7],look:[55,3.2,-2]},lounge:{via:["w","w2"],pos:[-23.2,zn,4.2],look:[-46,1.5,-2.5]},grounds:{via:["hallS","porch","court","poolL"],pos:[2.5,3.4,64],look:[0,7.5,14]},balcony:{via:oa,pos:[-16.4,ft+zn,-5.5],look:[6,4.5,4],name:"The Balcony",sub:"Over the Grand Hall",floor:1},gallery:{via:[...oa,"dW","dW2"],pos:[-12.5,ft+zn,-17],look:[6,ft+1.7,-20.6]},study:{via:[...oa,"dW","dW2","ug","ugW"],pos:[-4.6,ft+zn,-23.4],look:[-12.6,ft+1.5,-33.5]},vault:{via:[...oa,"dW","dW2","ug","ugE"],pos:[10,ft+zn,-23.4],look:[10,ft+1.2,-35]},roof:{via:[...oa,"dW","dW2","ug","ug0","rs0","rs1","rs2"],pos:[13.5,Re+zn,-33.5],look:[-3,Re+1.2,-21]}};function EM(n,t){let e=t&&t.find(a=>a._view);if(e){let a=new U().subVectors(e._view.pos,e._view.look).setY(0).normalize(),l=n.x<0?"poolL":"poolR";so["p_"+n.k]=[n.x*.5,(n.z+54)/2];let c=e._view.pos.clone().addScaledVector(a,4);In[n.k]={via:["hallS","porch","court",l,"courtS","p_"+n.k],pos:[c.x,2.2,c.z],look:[e._view.look.x,2.2,e._view.look.z]};return}let i=-n.x,s=30-n.z,r=Math.hypot(i,s),o=n.x<0?"poolL":"poolR";so["p_"+n.k]=[n.x*.5,(n.z+54)/2],In[n.k]={via:["hallS","porch","court",o,"courtS","p_"+n.k],pos:[n.x+i/r*6.5+s/r*2,2.1,n.z+s/r*6.5-i/r*2],look:[n.x-i/r*10,2,n.z-s/r*10]}}var Mf=n=>new U(so[n][0],(so[n][2]||0)+zn,so[n][1]),Gt={yaw:0,pitch:0,fly:null,vel:new U,here:"grounds",foot:null};function gf(n,t){let e=new U().subVectors(t,n);Gt.yaw=Math.atan2(-e.x,-e.z),Gt.pitch=Math.atan2(e.y,Math.hypot(e.x,e.z))}function hl(){return new U(-Math.sin(Gt.yaw)*Math.cos(Gt.pitch),Math.sin(Gt.pitch),-Math.cos(Gt.yaw)*Math.cos(Gt.pitch))}function gi(n){for(let[t,e]of Object.entries(Oe)){if(t.startsWith("v_")){if(Math.hypot(n.x-e.x,n.z-e.z)<e.r)return t;continue}let i=e.y||0;if(!(n.y<i-.3||n.y>i+e.h)&&Math.abs(n.x-e.x)<e.w/2&&Math.abs(n.z-e.z)<e.d/2)return t}for(let t of Lf)if(n.y<6&&n.x>t.x0-.2&&n.x<t.x1+.2&&n.z>t.z0-.2&&n.z<t.z1+.2)return"pass";return n.z>15&&n.y<60?"grounds":null}var ph=[];function pi(n,t,e,i,s,r){ph.push({x0:n,x1:t,z0:e,z1:i,y:typeof s=="function"?s:()=>s,not:r})}var xf=n=>Math.max(0,Math.min(1,n));function SM(){for(let[s,r]of Object.entries(Oe)){if(s.startsWith("v_")||s==="hall"||s==="ustair"||s==="roof")continue;let o=s==="studio"?(a,l)=>Math.max(0,(l-(r.z-3.2))/2.4)*.45:r.y||0;pi(r.x-r.w/2+.45,r.x+r.w/2-.45,r.z-r.d/2+.45,r.z+r.d/2-.45,o)}Lf.forEach(s=>pi(s.x0,s.x1,s.z0-.2,s.z1+.2,0)),pi(-2e3,2e3,15.6,2e3,0),pi(-2e3,-60,-2e3,2e3,0),pi(60,2e3,-2e3,2e3,0);let t=Oe.hall;pi(-t.w/2+.45,t.w/2-.45,-t.d/2+.45,t.d/2-.45,0,(s,r)=>Math.abs(s)<3.7&&r<-6.15||Math.abs(s)<6.2&&r<-12.3),pi(-3.3,3.3,-12.45,-6.1,(s,r)=>xf((-6.2-r)/6.24)*Qn),pi(-6,6,-14.55,-12.4,Qn);for(let s of[-1,1]){let r=s<0?[-12.5,-6]:[6,12.5];pi(r[0],r[1],-14.55,-12.75,a=>Qn+xf((Math.abs(a)-6)/6.24)*(ft-Qn));let o=s<0?[-17.55,-12.3]:[12.3,17.55];pi(o[0],o[1],-14.55,-12.2,ft),pi(s<0?-17.55:15.2,s<0?-15.2:17.55,-12.3,-3.3,ft),pi(s*15-1,s*15+1,-15.8,-14.3,ft)}[-10,0,10].forEach(s=>pi(s-1.2,s+1.2,-22.7,-21.3,ft));let e=Oe.ustair;pi(e.x-1.6,e.x+1.6,e.z-e.d/2+.4,e.z+e.d/2-.1,(s,r)=>ft+xf((-23-r)/11)*(Re-ft));let i=Oe.roof;pi(i.x-i.w/2+.6,i.x+i.w/2-.6,i.z-i.d/2+.3,i.z+i.d/2-.6,Re,(s,r)=>Math.abs(s)<2.3&&r>-34.2&&r<-21.4)}function Of(n,t,e,i=.8){let s=null,r=1e9;for(let o of ph){if(n<o.x0||n>o.x1||t<o.z0||t>o.z1||o.not&&o.not(n,t))continue;let a=o.y(n,t),l=Math.abs(a-e);l<=i&&l<r&&(r=l,s=a)}return s}function mh(n){let t=null;for(let e of ph){if(n.x<e.x0||n.x>e.x1||n.z<e.z0||n.z>e.z1||e.not&&e.not(n.x,n.z))continue;let i=e.y(n.x,n.z);i<=n.y-.4&&(t===null||i>t)&&(t=i)}return t}var oh=n=>n<3.5?0:n<13.5?1:2;function TM(n){let t=gi(n)||Gt.here;if(t==="ustair"&&(t=n.z>-27?"gallery":"roof"),t==="hall"&&n.y>zn+.5){let e=n.x>.5?bM:oa,i=0,s=1e9;return e.forEach((r,o)=>{let a=Mf(r).distanceTo(n);a<s&&(s=a,i=o)}),{here:t,a:e.slice(0,i+1)}}return{here:t,a:(In[t]||In.hall).via}}function zi(n,t){let e=le.position.clone(),{here:i,a:s}=TM(e),r=In[n].via,o=0;for(;o<s.length&&o<r.length&&s[o]===r[o];)o++;let a=[e],l=s.slice(o).reverse(),c=r.slice(o);l.forEach(x=>a.push(Mf(x))),o===0&&(s.length||r.length)&&!(i==="hall"&&!r.length)&&a.push(MM.clone()),c.forEach(x=>a.push(Mf(x)));let h=t?t.pos.clone():new U(...In[n].pos),u=t?t.look.clone():new U(...In[n].look);a.push(h);let d=[a[0]];for(let x=1;x<a.length;x++)a[x].distanceTo(d[d.length-1])>.8&&d.push(a[x]);d.length<2&&d.push(h.clone().add(new U(0,.001,0)));let f=new di(d,!1,"centripetal",.5),g=f.getLength();Gt.fly={curve:f,t:0,dur:Qr?.01:Math.max(1.4,Math.min(9,g/6.5)),look:u,yaw0:Gt.yaw,pitch0:Gt.pitch,k:n},kf(n)}var ih=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2;function wM(n){let t=Gt.fly;t.t=Math.min(1,t.t+n/t.dur);let e=ih(t.t),i=t.curve.getPointAt(e);le.position.copy(i);let r=t.curve.getPointAt(Math.min(1,e+.04)).sub(i);r.y=0;let o=Math.max(0,Math.min(1,(t.t-.55)/.45)),a=Math.min(1,t.t/.2),l=new U().subVectors(t.look,i),c=Math.atan2(-l.x,-l.z),h=Math.atan2(l.y,Math.hypot(l.x,l.z)),u=r.lengthSq()>1e-6?Math.atan2(-r.x,-r.z):c,d=(f,g,x)=>{let m=g-f;for(;m>Math.PI;)m-=Math.PI*2;for(;m<-Math.PI;)m+=Math.PI*2;return f+m*x};if(t.aim){let f=new U().subVectors(t.aim,i),g=Math.atan2(-f.x,-f.z),x=Math.atan2(f.y,Math.hypot(f.x,f.z)),m=ih(Math.max(0,Math.min(1,(t.t-.78)/.22)));Gt.yaw=d(g,c,m),Gt.pitch=d(x,h,m)}else{let f=d(t.yaw0,u,a);f=d(f,c,ih(o)),Gt.yaw=f,Gt.pitch=d(t.pitch0*(1-a),h,ih(o))}t.t>=1&&(Gt.here=t.k,Gt.fly=null,Gt.foot=null,RM(t.k),t.then&&t.then())}var Te=null,ah=[],ul=[],AM=n=>String(n??"");function Fi(n){let t=gn("#pl-toasts");if(!t)return;let e=Ft("div","pl-toast",n);for(t.append(e),requestAnimationFrame(()=>e.classList.add("on")),setTimeout(()=>{e.classList.remove("on"),setTimeout(()=>e.remove(),600)},4200);t.children.length>4;)t.firstChild.remove()}function Ft(n,t,e){let i=document.createElement(n);return t&&(i.className=t),e!=null&&(i.textContent=e),i}function kf(n){let t=Oe[n]||(In[n]&&In[n].name?In[n]:null)||(n==="grounds"?{name:"The Grounds",sub:"Paragi Palace"}:null);if(!t)return;let e=gn("#pl-title");e.querySelector("b").textContent=t.name,e.querySelector("small").textContent=t.sub,e.classList.remove("on"),e.offsetWidth,e.classList.add("on"),document.querySelectorAll("#pl-rooms button").forEach(i=>i.classList.toggle("here",i.dataset.go===n))}function RM(){ln.classList.add("arrived")}function bf(n){let t=n.filter(e=>e.status==="needs").length;return t?{t:t+" need"+(t>1?"":"s")+" you",c:"#ff8a8a"}:{t:n.length+" project"+(n.length===1?"":"s"),c:"#c9d2e0"}}function CM(n){let t=gn("#pl-rooms");t.textContent="";let e=r=>t.append(Ft("p","pl-floor",r)),i=(r,o,a,l)=>{let c=Ft("button","pl-room");c.type="button",c.dataset.go=r,c.append(Ft("b",null,o),Ft("small",null,a)),l&&c.classList.add("warn"),c.addEventListener("click",()=>{ao(),ha(),Dn&&xi(),zi(r),ln.classList.remove("menu-open")}),t.append(c)};e("Ground floor"),i("hall","Grand Hall","The way in to every room"),[["board","hq"],["trade","fiby"],["lounge","betting"],["studio","studio"]].forEach(([r,o])=>{let a=n[o]||[],l=bf(a);i(r,Oe[r].name.replace("The ",""),Oe[r].sub+" \xB7 "+l.t,l.c!=="#c9d2e0")});let s=ul.filter(r=>r.status==="needs").length;e("Upper floor"),i("gallery","Long Gallery","Every business \xB7 wins and losses"),i("study","Owner's Study",s?s+" need you today":"Your desk and today's brief",s>0),i("vault","The Vault",ln.dataset.summary?"Money in and out":"Money \xB7 hidden for your login"),i("balcony","The Balcony","Over the Grand Hall"),e("Roof"),i("roof","Observatory","Business map \xB7 back to space"),e("Grounds"),i("grounds","The Grounds","Outside the palace"),fh.forEach(r=>{let o=n[r.district]||[],a=bf(o);i(r.k,r.name,a.t,a.c!=="#c9d2e0")})}function dl(n){let t=gn("#pl-panel");t.textContent="";let[e,i]=rs(n.status),s=Ft("button","pl-x","\xD7");s.type="button",s.setAttribute("aria-label","Close"),s.addEventListener("click",ao);let r=Ft("div","pl-ph");r.append(Ft("small",null,n._room),Ft("h3",null,n.name));let o=Ft("span","pl-pill",i);o.dataset.s=n.status,r.append(o),t.append(s,r),[["Now",n.now],["Next step",n.next],["Waiting on",n.wait],["Best result",n.best]].forEach(([c,h])=>{if(!h)return;let u=Ft("div","pl-f");u.append(Ft("small",null,c),Ft("p",null,h)),c==="Waiting on"&&u.classList.add("warn"),t.append(u)}),(n.metrics||[]).forEach(c=>{let h=Ft("div","pl-f");h.append(Ft("small",null,c.label),Ft("p",null,AM(c.value)+(c.note?" \xB7 "+c.note:""))),t.append(h)});let a=(n.children||[]).slice(0,14);if(a.length){let c=Ft("ul","pl-kids");a.forEach(h=>{let u=Ft("li"),d=Ft("i");d.dataset.s=h.status,u.append(d,Ft("span",null,h.name),Ft("em",null,rs(h.status)[1])),c.append(u)}),t.append(c),(n.children||[]).length>14&&t.append(Ft("p","pl-more",`${n.children.length-14} more in the full map.`))}let l=(n.links||[]).filter(c=>/^https:\/\//.test(c.url||""));if(l.length){let c=Ft("div","pl-links");l.forEach(h=>{let u=Ft("a",null,h.label+" \u2197");u.href=h.url,u.target="_blank",u.rel="noopener noreferrer",c.append(u)}),t.append(c)}n.source&&t.append(Ft("p","pl-src","Source: "+n.source)),t.classList.add("on"),t.setAttribute("aria-hidden","false")}function Lm(n){if(Dn&&xi(),dl(n),!n._view||!n._loc||!In[n._loc]||le.position.distanceTo(n._view.pos)<1.5)return;if((gi(le.position)||Gt.here)===n._loc){let e=new di([le.position.clone(),n._view.pos.clone()]);Gt.fly={curve:e,t:0,dur:Math.max(.9,e.getLength()/5),look:n._view.look.clone(),yaw0:Gt.yaw,pitch0:Gt.pitch,k:n._loc}}else zi(n._loc,n._view)}var Si=null;function PM(){let n=[];Object.keys(In).forEach(e=>{let i=Oe[e],s=i&&i.name||In[e].name||(e==="grounds"?"The Grounds":null);s&&n.push({kind:"Room",name:s,sub:i&&i.sub||In[e].sub||"",go:()=>{Dn&&xi(),ao(),zi(e)}})}),ul.forEach(e=>n.push({kind:rs(e.status)[1],name:e.name,sub:e._room||"",dot:rs(e.status)[0],go:()=>Lm(e)}));let t=(e,i,s)=>n.push({kind:"Do",name:e,sub:i,go:s});return t("Play blackjack","The Smokers' Lounge \xB7 play chips",()=>eo("casino")),t("Play roulette","The Smokers' Lounge \xB7 play chips",()=>eo("roulette")),t("Play the slots","The Smokers' Lounge \xB7 play chips",()=>eo("slots")),t("A whisky at the bar","The Smokers' Lounge",()=>eo("bar")),t("Choose a cigar","The Smokers' Lounge \xB7 the humidor",()=>Sr.humidor()),t("Today's brief","The Owner's Study",()=>Df()),t("Back to space","The Paragi HQ map",()=>Sr.space()),t(ns?"First person view":"Third person view","Switch view (V)",()=>fl(!ns)),n}function Dm(){if(!Si){Si=Ft("section","pl-find"),Si.id="pl-find",Si.setAttribute("role","dialog"),Si.setAttribute("aria-label","Find a room or a project");let n=Ft("input");n.type="search",n.placeholder="Find a room, a project or something to do\u2026",n.setAttribute("aria-label","Search the palace"),n.autocomplete="off";let t=Ft("ul");t.setAttribute("role","listbox"),Si.append(n,t,Ft("small",null,"\u2191 \u2193 to pick \xB7 Enter to go \xB7 Esc to close")),document.body.append(Si);let e=[],i=0,s=()=>{t.textContent="",e.slice(0,9).forEach((o,a)=>{let l=Ft("li");l.setAttribute("role","option"),l.setAttribute("aria-selected",String(a===i));let c=Ft("i");o.dot&&(c.style.background=o.dot),l.append(c,Ft("b",null,o.name),Ft("span",null,o.sub),Ft("em",null,o.kind)),l.addEventListener("click",()=>{rl(),o.go()}),t.append(l)})},r=()=>{let o=n.value.trim().toLowerCase(),a=PM();e=o?a.map(l=>{let c=(l.name+" "+l.sub+" "+l.kind).toLowerCase();return[l.name.toLowerCase().startsWith(o)?3:c.includes(o)?2:o.split(/\s+/).every(u=>c.includes(u))?1:0,l]}).filter(([l])=>l).sort((l,c)=>c[0]-l[0]).map(([,l])=>l):a.filter(l=>l.kind!=="Do"||/blackjack|whisky|brief/i.test(l.name)).sort((l,c)=>(c.kind==="Needs you")-(l.kind==="Needs you")),i=0,s()};n.addEventListener("input",r),n.addEventListener("keydown",o=>{if(o.key==="Escape")o.preventDefault(),rl();else if(o.key==="ArrowDown")o.preventDefault(),i=Math.min(Math.min(8,e.length-1),i+1),s();else if(o.key==="ArrowUp")o.preventDefault(),i=Math.max(0,i-1),s();else if(o.key==="Enter"&&e[i]){o.preventDefault();let a=e[i];rl(),a.go()}}),Si.addEventListener("pointerdown",o=>{o.target===Si&&rl()}),Si._open=()=>{n.value="",r(),setTimeout(()=>n.focus(),30)}}Si.classList.add("on"),Si._open()}function rl(){Si&&Si.classList.remove("on")}var sh=-1;function IM(){let n=ul.filter(e=>e.status==="needs");if(!n.length){Fi("Nothing needs you right now.");return}sh=(sh+1)%n.length;let t=n[sh];Fi(sh+1+" of "+n.length+" needing you: "+t.name),Lm(t)}function LM(){let n=ul.filter(t=>t.status==="needs").length;document.querySelectorAll("[data-pl=needs]").forEach(t=>{t.hidden=!n;let e=t.querySelector("b");e&&(e.textContent=String(n)),t.addEventListener("click",IM)})}function DM(n,t){let e=null;try{e=JSON.parse(localStorage.getItem("pl_seen")||"null")}catch{}let i={snap:Te&&Te.snapshot,s:Object.fromEntries(n.map(l=>[l.id,l.status])),at:Date.now()};try{localStorage.setItem("pl_seen",JSON.stringify(i))}catch{}if(!e||!e.s||e.snap===i.snap)return;let s=n.filter(l=>!(l.id in e.s)),r=n.filter(l=>l.id in e.s&&e.s[l.id]!==l.status),o=Object.keys(e.s).filter(l=>!i.s[l]).length,a=s.length+r.length+o;a&&setTimeout(()=>{Fi("Since your last visit: "+a+(a===1?" change":" changes")+" (snapshot "+Tr(i.snap)+")."),r.sort((l,c)=>(c.status==="needs")-(l.status==="needs")).slice(0,3).forEach((l,c)=>setTimeout(()=>Fi(l.name+": "+rs(e.s[l.id])[1]+" \u2192 "+rs(l.status)[1]),900*(c+1))),s.length&&setTimeout(()=>Fi("New: "+s.slice(0,3).map(l=>l.name).join(", ")+(s.length>3?" and "+(s.length-3)+" more":"")),3200)},t)}function ao(){let n=gn("#pl-panel");n.classList.remove("on"),n.setAttribute("aria-hidden","true")}var ol=gn("#pl-map"),on=ol.getContext("2d");function UM(){let n=ol.width=ol.clientWidth*2,t=ol.height=ol.clientHeight*2;on.clearRect(0,0,n,t);let e=n/2,i=t*.42,s=n/150,r=(c,h)=>[e+c*s,i+h*s],o=oh(Gt.foot??mh(le.position)??0);o||(on.strokeStyle="rgba(201,162,90,.35)",on.lineWidth=2,fh.forEach(c=>{let[h,u]=r(c.x,c.z);on.beginPath(),on.arc(h,u,6*s,0,7),on.stroke()}));for(let[c,h]of Object.entries(Oe)){if(c.startsWith("v_"))continue;let u=h.floor||0;if(c==="hall"?o===2:u!==o)continue;let[d,f]=r(h.x-h.w/2,h.z-h.d/2);on.fillStyle=Gt.here===c?"rgba(201,162,90,.35)":"rgba(255,255,255,.06)",on.fillRect(d,f,h.w*s,h.d*s),on.strokeStyle="rgba(201,162,90,.8)",on.strokeRect(d,f,h.w*s,h.d*s)}on.fillStyle="rgba(243,223,176,.85)",on.font=`500 ${Math.round(n*.055)}px ${We}`,on.textAlign="center",on.fillText(["GROUND FLOOR","UPPER FLOOR","ROOF"][o],e,t*.86),on.textAlign="left";let[a,l]=r(le.position.x,le.position.z);on.save(),on.translate(a,l),on.rotate(-Gt.yaw),on.fillStyle="rgba(255,220,160,.25)",on.beginPath(),on.moveTo(0,0),on.arc(0,0,26,-Math.PI/2-.5,-Math.PI/2+.5),on.fill(),on.fillStyle="#ffe2b0",on.beginPath(),on.arc(0,0,5,0,7),on.fill(),on.restore()}var es={},to=null,lh=0,oo=mi.domElement;oo.addEventListener("pointerdown",n=>{to={x:n.clientX,y:n.clientY},lh=0,oo.setPointerCapture(n.pointerId)});oo.addEventListener("pointermove",n=>{if(!to){NM(n);return}let t=n.clientX-to.x,e=n.clientY-to.y;lh+=Math.abs(t)+Math.abs(e),to={x:n.clientX,y:n.clientY},lh>4&&(Gt.fly=null,Gt.yaw+=t*.0042,Gt.pitch=Math.max(-1.1,Math.min(1.1,Gt.pitch+e*.0036)))});oo.addEventListener("pointerup",n=>{to&&lh<6&&OM(n),to=null});oo.addEventListener("wheel",n=>{n.preventDefault(),Gt.fly=null;let t=hl();t.y=0,t.normalize();let e=-Math.sign(n.deltaY)*1.2;zf(t.multiplyScalar(e))},{passive:!1});addEventListener("keydown",n=>{if(n.target.closest&&n.target.closest("input,textarea"))return;es[n.key.toLowerCase()]=!0,n.key==="Escape"&&(Dn?xi():ha(),ao(),Rn&&Rn.closeHumidor(),rl());let t=n.key.toLowerCase();if(t==="k"&&(n.metaKey||n.ctrlKey)||n.key==="/"&&!n.metaKey&&!n.ctrlKey){n.preventDefault(),es[t]=!1,Dm();return}n.metaKey||n.ctrlKey||n.altKey||(t==="v"&&fl(!ns),t==="p"&&Rn&&!n.repeat&&Rn.puff(!0),t==="k"&&Rn&&Rn.sip())});addEventListener("keyup",n=>{es[n.key.toLowerCase()]=!1,n.key.toLowerCase()==="p"&&Rn&&Rn.puff(!1)});var rm=new Nc,om=new Et;function Um(n,t){let e=oo.getBoundingClientRect();return om.set((n.clientX-e.left)/e.width*2-1,-((n.clientY-e.top)/e.height)*2+1),rm.setFromCamera(om,le),rm.intersectObjects(t,!1)[0]}function NM(n){let t=Um(n,Jn);oo.style.cursor=t&&t.distance<60?"pointer":"grab"}function OM(n){let t=Um(n,[...Jn,...is]);if(!t)return;let e=t.object;if(e.userData.proj){let i=e.userData.proj;if(dl(i),i._view&&le.position.distanceTo(i._view.pos)>1.5){let s=i._loc;if((gi(le.position)||Gt.here)===s||s&&s.startsWith("v_")&&gi(le.position)===s){let r=new di([le.position.clone(),i._view.pos.clone()]);Gt.fly={curve:r,t:0,dur:Math.max(.9,r.getLength()/5),look:i._view.look.clone(),yaw0:Gt.yaw,pitch0:Gt.pitch,k:s}}else zi(s,i._view)}return}if(e.userData.sit){eo(e.userData.sit);return}if(e.userData.act){ao(),Sr[e.userData.act]&&Sr[e.userData.act]();return}if(e.userData.go){Dn&&xi(),zi(e.userData.go);return}if(is.includes(e)&&t.distance<70){let i=t.point.clone(),s=Of(i.x,i.z,i.y,.9);if(s===null)return;i.y=s;let r=Gt.foot!=null?Gt.foot:mh(le.position)??0,o=gi(le.position),a=gi(new U(i.x,s+zn,i.z));if(a&&(a===o||o==="grounds"&&a.startsWith("v_")||a==="grounds"&&o&&o.startsWith("v_")||o==="pass")&&Math.abs(s-r)<1.6){let c=new U(i.x,s+zn,i.z),h=new di([le.position.clone(),c]),u=c.clone().add(hl().setY(0).normalize().multiplyScalar(5));Gt.fly={curve:h,t:0,dur:Math.max(.6,h.getLength()/6),look:u,yaw0:Gt.yaw,pitch0:Gt.pitch,k:a}}else if(a&&a!==o&&In[a])zi(a);else{let c=oh(s),h=null,u=1e9;for(let[d,f]of Object.entries(In)){if(oh(f.pos[1]-zn)!==c)continue;let g=Math.hypot(f.pos[0]-i.x,f.pos[2]-i.z);g<u&&(u=g,h=d)}h&&zi(h)}}}function zf(n){Gt.foot==null&&(Gt.foot=mh(le.position)??0);let t=le.position;for(let[e,i]of[[n.x,n.z],[n.x,0],[0,n.z]]){if(!e&&!i)continue;let s=Of(t.x+e,t.z+i,Gt.foot);if(s!==null)return t.x+=e,t.z+=i,Gt.foot=s,!0}return!1}function kM(n){let t=hl();t.y=0,t.normalize();let e=new U(-t.z,0,t.x),i=new U,s=(es.shift?9:4.5)*n;if((es.w||es.arrowup)&&i.add(t),(es.s||es.arrowdown)&&i.sub(t),es.d&&i.add(e),es.a&&i.sub(e),es.arrowleft&&(Gt.yaw+=1.6*n),es.arrowright&&(Gt.yaw-=1.6*n),i.lengthSq()&&Dn&&xi(),i.lengthSq()){Gt.fly=null,i.normalize().multiplyScalar(s),zf(i);let r=gi(le.position);r&&r!=="pass"&&r!==Gt.here&&(Gt.here=r,kf(r))}!Gt.fly&&!Dn&&Gt.foot!=null&&(le.position.y+=(Gt.foot+zn-le.position.y)*Math.min(1,n*12))}var br=null,Dn=null,En=null,Ff={casino:()=>({...Rn.seats.casino,room:"lounge"}),roulette:()=>({...Rn.seats.roulette,room:"lounge"}),slots:()=>({...Rn.seats.slots,room:"lounge"}),bar:()=>({...Rn.seats.bar,room:"lounge"}),"meet-trade":()=>({pos:xs.trade.seat,look:xs.trade.look,room:"trade"}),"meet-board":()=>({pos:xs.board.seat,look:xs.board.look,room:"board"}),desk:()=>({pos:io.desk.pos,look:io.desk.look,room:"study"})};function Ef(n,t){if(n==="trade")return{x:xs.trade.seat[0],y:0,z:xs.trade.seat[2]-.25,ry:Math.PI};let e=Oe.board;if(!t)return{x:e.x,y:0,z:e.z-6.05,ry:0};let i=Math.floor((t-1)/2),s=(t-1)%2?1:-1;return{x:e.x+s*2.05,y:0,z:e.z-4.2+i*1.68,ry:-s*Math.PI/2}}function Nm(n,t){if(n==="trade"||!t)return Ff[n==="trade"?"meet-trade":"meet-board"]();let e=Ef(n,t);return{pos:[e.x,1.32,e.z],look:[Oe.board.x,1.25,e.z+(e.z<Oe.board.z?1.2:-1.2)],room:"board"}}var aa=null;async function eo(n){if(!gn("#pl-meet")||!gn("#pl-casino"))return;let t=Ff[n]();ao();let e=n==="meet-board"?"board":n==="meet-trade"?"trade":null;if(e&&En&&En.ready){let o=await En.claim(e);if(!o){Fi(e==="trade"?"Someone is already in that seat. Try the Boardroom.":"Every seat at the table is taken.");return}aa=o,t=Nm(o[0],o[1])}let i={pos:new U(...t.pos),look:new U(...t.look)},s=gi(le.position),r=()=>{Dn=n,ln.classList.add("seated"),n==="casino"||n==="roulette"||n==="slots"?br.open(n==="roulette"?"roulette":n==="slots"?"slots":"blackjack",!0):n==="bar"?Rn.sitBar():n==="desk"?Df():HM(n==="meet-trade"?"The Trading Den":"The Boardroom",e)};if(s===t.room){let o=new di([le.position.clone(),i.pos]);Gt.fly={curve:o,t:0,dur:Math.max(.9,o.getLength()/4),look:i.look,yaw0:Gt.yaw,pitch0:Gt.pitch,k:t.room,then:r}}else zi(t.room,i),Gt.fly.then=r}function xi(){Dn==="desk"&&ha(),Dn==="bar"&&Rn&&Rn.stand(),Dn=null,aa=null,ln.classList.remove("seated"),br&&br.close(),ha(),En&&En.release()}function zM(n){return n==="study"?[["desk","\u2630 Sit at your desk"],["brief","\u25A4 Open today's brief"]]:n==="vault"?ln.dataset.money?[["money","\xA3 Open the money deck"]]:[]:n==="roof"?[["space","\u25C7 Back to space by telescope"]]:n==="hall"&&Gt.foot!=null&&Gt.foot<1?[["up","\u21E1 Up the grand stair"]]:n==="lounge"?[["casino","\u2660 Blackjack"],["roulette","\u25C9 Roulette"],["slots","\u2756 Slots"],["bar","\u{1F943} Whisky at the bar"],["humidor","\u2726 Choose a cigar"]]:n==="trade"?[["meet-trade","\u2630 Sit down for a meeting"]]:n==="board"?[["meet-board",En&&!En.isOwner?"\u2630 Take a seat at the table":"\u2630 Take your seat at the head of the table"]]:[]}var am=null;function FM(){let n=Gt.fly?null:gi(le.position),t=n+"|"+!!Dn+"|"+(n==="hall"?oh(Gt.foot??0)+String(Gt.foot==null):"");if(t===am)return;am=t;let e=gn("#pl-act");e&&(e.textContent="",!Dn&&zM(n).forEach(([i,s])=>{let r=Ft("button","pl-btn pl-sit",s);r.type="button",r.addEventListener("click",()=>Sr[i]?Sr[i]():eo(i)),e.append(r)}))}var Sr={brief:()=>Df(),money:()=>{ln.dataset.money?location.href=ln.dataset.money:Fi("Money is hidden for your login.")},space:()=>Bm(ln.dataset.home||"/hq/"),up:()=>zi("gallery"),humidor:()=>{Dn&&xi(),BM("lounge",Rn.seats.humidor,()=>Rn.openHumidor())},cashier:()=>{if(!br)return;let n=br.chips();n<1e4?(br.topup(),Fi("The cashier tops you back up to 10,000 play chips. Play chips only: nothing to cash out.")):Fi("You have "+n.toLocaleString("en-GB")+" play chips. Play chips only: nothing to cash out.")}};function BM(n,t,e){let i={pos:new U(...t.pos),look:new U(...t.look)};if(gi(le.position)===n){let s=new di([le.position.clone(),i.pos]);Gt.fly={curve:s,t:0,dur:Math.max(.9,s.getLength()/4),look:i.look,yaw0:Gt.yaw,pitch0:Gt.pitch,k:n,then:e}}else zi(n,i),Gt.fly.then=e}var lm="pl_meeting_notes";function HM(n,t){let e=gn("#pl-meet");e.textContent="";let i=ah,s=Te&&Te.districts||[],r=Ft("div","mt-head"),o=Ft("div","mt-title");o.append(Ft("small",null,n.toUpperCase()+" \xB7 MEETING"),Ft("b",null,"On the board today"));let a=Ft("div","mt-when",Te?`Snapshot ${new Date(Te.snapshot).toLocaleString("en-GB",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}${Te.stale?" \xB7 "+Math.round(Te.age_hours/24)+" days old, may be out of date":""}`:"No data loaded"),l=Ft("button","cz-x","Stand up \xD7");l.type="button",l.addEventListener("click",()=>{xi()}),r.append(o,a,l),e.append(r);let c=Ft("div","mt-money");c.append(Ft("p","mt-foot","Money this week: loading\u2026")),e.append(c),km(c);let h=Ft("div","mt-grid");e.append(h);let u=(S,N)=>{let z=Ft("section","mt-col "+(N||""));return z.append(Ft("h4",null,S)),h.append(z),z},d=(S,N,z,T)=>{let E=Ft("button","mt-item"+(T?" "+T:""));E.type="button",E.append(Ft("b",null,N.name),Ft("span",null,z)),E.addEventListener("click",()=>{dl(N)}),S.append(E)},f=u("1 \xB7 Needs you","warn"),g=i.filter(S=>S.status==="needs"||S.wait);g.sort((S,N)=>(N.status==="needs")-(S.status==="needs")),g.slice(0,8).forEach(S=>d(f,S,S.wait||S.next||"Needs a look",S.status==="needs"?"red":"")),g.length||f.append(Ft("p","mt-empty","Nothing waiting on you."));let x=u("2 \xB7 Wins");i.filter(S=>S.best).slice(0,7).forEach(S=>d(x,S,S.best,"green"));let m=u("3 \xB7 Next up");i.filter(S=>S.next).slice(0,7).forEach(S=>d(m,S,S.next));let p=u("4 \xB7 How each business stands","wide"),M=Ft("div","mt-table"),v=Ft("div","mt-tr th");if(["Business","Projects","Running","Testing","Needs you"].forEach(S=>v.append(Ft("span",null,S))),M.append(v),s.forEach(S=>{let N=i.filter(E=>E.district===S.id),z=Ft("div","mt-tr"),T=E=>N.filter(H=>H.status===E).length;[S.name,N.length,T("run"),T("build"),T("needs")].forEach((E,H)=>{let B=Ft("span",H===4&&E?"red":"",String(E));z.append(B)}),M.append(z)}),p.append(M),p.append(Ft("p","mt-foot",Te&&Te.note||"Paper money and tests only. Nothing here is financial advice.")),En&&t){let S=u("","people");h.prepend(S),En.mountTable(S,t)}let y=u("Meeting notes","notes"),O=Ft("textarea","mt-notes");O.placeholder="Jot down decisions and actions. Saved in this browser only.";try{O.value=localStorage.getItem(lm)||""}catch{}O.addEventListener("input",()=>{try{localStorage.setItem(lm,O.value)}catch{}}),y.append(O),e.classList.add("on"),e.setAttribute("aria-hidden","false")}var Om={live:"Live",stale:"Stale",missing:"Not connected",error:"Error",demo:"Sample"};function la(n,t){if(n==null)return"\u2014";let e={GBP:"\xA3",USD:"$",EUR:"\u20AC"}[t]||"",i=Math.abs(n);return(n<0?"\u2212":"")+e+i.toLocaleString("en-GB",{maximumFractionDigits:i>=100?0:2})}async function km(n){let t=ln.dataset.summary;if(!t){n.textContent="";return}let e=null;try{let h=await fetch(t,{credentials:"same-origin",headers:{Accept:"application/json"}});e=h.ok?await h.json():null}catch{}if(n.textContent="",!e){n.append(Ft("p","mt-foot","Money this week: couldn't load the numbers."));return}let i=e.businesses||[],s=i[0]&&i[0].currency||"GBP",r=e.totals&&e.totals.this_week||{},o=e.totals&&e.totals.last_week||{},a=i.filter(h=>h.status==="live"||h.status==="demo").length,l=Ft("div","mt-mrow");l.append(Ft("b",null,"Money this week"+(e.demo?" \xB7 SAMPLE DATA":""))),[["In",r.money_in,o.money_in],["Out",r.money_out,o.money_out],["Net",r.net,o.net]].forEach(([h,u,d])=>{let f=Ft("span",null,h+" "+la(u,s));d!=null&&f.append(Ft("small",null," (last week "+la(d,s)+")")),l.append(f)}),l.append(Ft("span",a<i.length?"warn":"",a+" of "+i.length+" reporting")),n.append(l);let c=Ft("div","mt-chips");if(i.forEach(h=>{let u=Ft("span","mt-chip "+h.status,h.name+": "+(Om[h.status]||h.status)+(h.status==="live"||h.status==="demo"?" \xB7 "+la((h.this_week||{}).net,h.currency):""));c.append(u)}),ln.dataset.money){let h=Ft("a","mt-chip link","Open the money deck \u203A");h.href=ln.dataset.money,c.append(h)}n.append(c)}function ha(){En&&En.unmountTable();let n=gn("#pl-meet");n.classList.remove("on"),n.setAttribute("aria-hidden","true")}function GM(n){return Ie(1024,600,(t,e,i)=>{let s=t.createLinearGradient(0,0,0,i);s.addColorStop(0,"rgba(14,20,26,.92)"),s.addColorStop(1,"rgba(6,8,12,.92)"),t.fillStyle=s,t.fillRect(0,0,e,i),t.strokeStyle="#c9a25a",t.lineWidth=4,t.strokeRect(8,8,e-16,i-16),t.fillStyle="#f3dfb0",t.font=`500 54px ${Bi}`,t.fillText("TODAY ON THE BOARD",48,86),t.fillStyle="rgba(201,162,90,.9)",t.font=`500 22px ${We}`,t.fillText("SIT DOWN TO OPEN THE MEETING",50,124);let r=190,o=n.filter(a=>a.status==="needs");t.font=`600 30px ${en}`,t.fillStyle="#ff8a8a",t.fillText(o.length+" NEED YOU",50,r),t.fillStyle="#7fe0b4",t.fillText(n.filter(a=>a.status==="run").length+" RUNNING",330,r),t.fillStyle="#f1cd86",t.fillText(n.filter(a=>a.status==="build").length+" TESTING",610,r),r+=60,t.font=`400 28px ${en}`,o.slice(0,6).forEach(a=>{t.fillStyle="#ff6a6a",t.beginPath(),t.arc(60,r-9,8,0,7),t.fill(),t.fillStyle="#f4efe6",t.font=`600 28px ${en}`,t.fillText(a.name,82,r),t.font=`400 26px ${en}`,t.fillStyle="rgba(233,237,245,.75)";let l=t.measureText(a.name).width;Er(t," \xB7 "+(a.wait||a.next||""),90+l+120>e?82:92+Math.min(l,360),r,e-140-Math.min(l,360),30,1),r+=52})})}function cm(n,t){let e=Wn(GM(t),3.2,1.9,n.x,n.y,n.z,n.ry);e.material.opacity=.92,e.userData.sit=n===xs.trade?"meet-trade":"meet-board",Jn.push(e);let i=new rt(new fs(.5,1,32,1,!0),new xe({color:16767136,transparent:!0,opacity:.07,blending:Kn,depthWrite:!1,side:Mn}));i.position.set(n.x,1.3,n.z),i.rotation.x=Math.PI,It.add(i),gs.push(s=>{e.position.y=n.y+Math.sin(s*.8)*.04})}var ms,hm,ch,Sf;function Tf(){let n=innerWidth,t=innerHeight;mi.setSize(n,t,!1),le.aspect=n/t,le.updateProjectionMatrix(),ms&&ms.setSize(n,t)}async function VM(){let n=document.getElementById("hq-static");if(n)return JSON.parse(n.textContent).map;try{let t=await fetch(ln.dataset.api+(Af?"?demo=1":""),{credentials:"same-origin"});return t.status===401?(location.href=ln.dataset.home||"/hq/",null):t.ok?await t.json():null}catch{return null}}async function WM(){try{await Promise.all([document.fonts.load("500 40px Cinzel"),document.fonts.load("500 20px Mono"),document.fonts.load("400 20px Inter"),document.fonts.load("600 20px Inter")])}catch{}[Te,ys]=await Promise.all([VM(),vm()]),!Af&&ln.dataset.markets&&setInterval($2,2*60*1e3);let n=Te&&Te.projects||[],t=Te&&Te.districts||[],e={};n.forEach(u=>{(e[u.district]=e[u.district]||[]).push(u)});let i={hq:"board",fiby:"trade",betting:"lounge",studio:"studio"};Object.entries(i).forEach(([u,d])=>{let f=e[u]||[];Oe[d].badge=bf(f),f.forEach(g=>{g._room=Oe[d].name,g._loc=d})}),B2(),Z2(),lM(),ul=n;let s=new Br(mi);It.environment=s.fromScene(new Ja,.04).texture,It.environmentIntensity=.3,vM(),sM(),fM(e.hq||[]),mM(e.fiby||[]),xM(e.betting||[]),yM(e.studio||[]),Lf.forEach(u=>iM(u,b.stone));let r=[[-72,84],[72,84],[-118,46],[118,46],[0,150],[-40,140],[40,140]],o=0;if(t.filter(u=>!i[u.id]).forEach(u=>{let d=e[u.id]||[],[f,g]=r[o++%r.length],x=_M(u,f,g,d,o);d.forEach(m=>{m._room=x.name,m._loc=x.k}),EM(x,d)}),hM(e,n,t,i),SM(),Q2(),CM(e),ah.push(...n),dM(),LM(),!Is.spots){let u=[];It.traverse(d=>{d.isSpotLight&&u.push(d)}),u.forEach(d=>{It.remove(d),d.target&&It.remove(d.target)})}gn("#pl-meet")&&(cm(xs.trade,n),cm(xs.board,n)),gn("#pl-casino")&&(br=W0(gn("#pl-casino"),()=>xi(),Rn?Rn.hooks:{})),En=K0({envFor:u=>{let d=new Br(u),f=d.fromScene(new Ja,.04).texture;return d.dispose(),f},scene:It,camera:le,cam:Gt,regionAt:gi,seatPose:Ef,el:Ft,body:ln,toast:Fi,roomName:u=>Oe[u]&&Oe[u].name||(u==="grounds"?"The Grounds":""),goTo:u=>{Dn&&xi();let d=u.room&&(In[u.room]?u.room:null);d&&zi(d)}}),En.onSeat=u=>{if(!Dn||!aa||u[0]===aa[0]&&u[1]===aa[1])return;aa=u;let d=Nm(u[0],u[1]);le.position.set(...d.pos),gf(le.position,new U(...d.look))},En.start();let a=j2();mi.shadowMap.needsUpdate=!0,/[?&]debug=1/.test(location.search)&&console.log("merged",a,"meshes; quality",hh);let l=new Cn(innerWidth,innerHeight,{type:Zn,samples:Is.msaa});if(ms=new Wc(mi,l),ms.addPass(new Xc(It,le)),xm){let u=new nl(It,le,innerWidth,innerHeight);u.blendIntensity=.65,u.updateGtaoMaterial({radius:.6,distanceExponent:1.4,thickness:1.2,scale:1,samples:12}),u.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:12}),ms.addPass(u),Sf=u;let d=[];It.traverse(g=>{let x=g.material;(g.isSprite||g.isPoints||x&&!Array.isArray(x)&&x.transparent&&x.opacity<.7)&&d.push(g)});let f=u.render.bind(u);u.render=(...g)=>{let x=d.map(m=>m.visible);d.forEach(m=>{m.visible=!1}),f(...g),d.forEach((m,p)=>{m.visible=x[p]})}}Is.bloom&&(hm=new na(new Et(innerWidth/2,innerHeight/2),.34,.45,.93),ms.addPass(hm)),ms.addPass(new qc),ch=new ea({uniforms:{tDiffuse:{value:null},uT:{value:0},uV:{value:ua?.9:1.05}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D tDiffuse;uniform float uT;uniform float uV;varying vec2 vUv;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}void main(){vec4 c=texture2D(tDiffuse,vUv);vec3 col=c.rgb;float l=dot(col,vec3(.2126,.7152,.0722));col=mix(vec3(l),col,1.08);col*=vec3(1.03,1.0,.95);col=mix(col,col*col*(3.-2.*col),.18);vec2 d=vUv-.5;float v=1.-dot(d,d)*uV;col*=v;col+=(h(vUv*vec2(1920.,1080.)+uT)-.5)*.018;gl_FragColor=vec4(col,c.a);}"}),ms.addPass(ch),Tf(),addEventListener("resize",Tf);{let u=Te?Math.round(Te.age_hours/24):0,d=Te&&Te.freshness||{},f=gn(".pl-state");gn("#pl-state").textContent=Te?innerWidth<700&&d.short||d.label||(Te.stale?`DATA ${u} ${u===1?"DAY":"DAYS"} OLD`:"LIVE SNAPSHOT"):"NO DATA",f&&(f.classList.toggle("stale",!Te||!!Te.stale||!!Te.source_error),f.classList.toggle("old",!Te||d.level==="error"||d.level==="late"||Te.stale&&u>=7),Te&&(f.title=d.detail||"Project map snapshot "+Tr(Te.snapshot)))}let c=new URL(location.href).searchParams.get("at");if(le.position.set(0,3.2,150),gf(le.position,new U(0,9,15)),c&&In[c])le.position.set(...In[c].pos),gf(le.position,new U(...In[c].look)),Gt.here=c,kf(c);else{le.position.set(-40,320,300);let u=new U(0,4,0),d=new di([le.position.clone(),new U(140,170,190),new U(110,60,120),new U(36,16,84),new U(0,4.5,58),new U(0,2.2,30),new U(0,zn,17),new U(0,zn,11)],!1,"centripetal");Gt.fly={curve:d,t:0,dur:Qr?.01:15,look:new U(0,6,-14),aim:u,yaw0:Gt.yaw,pitch0:Gt.pitch,k:"hall"}}let h=null;try{h=sessionStorage.getItem("pl_via"),sessionStorage.removeItem("pl_via")}catch{}if(h==="map"&&!c&&!Qr){ln.classList.add("via-map");let u=Fm("gold",90);setTimeout(()=>u.off(1600),1400),Gt.fly&&(Gt.fly.dur=12)}DM(n,c?2500:16e3),ln.classList.add("ready"),setTimeout(()=>ln.classList.add("in"),60),window.__palace={scene:It,renderer:mi,LG:()=>Rn,casino:()=>br,people:()=>En,seatPose:Ef,go:zi,tryMove:zf,floorAt:Of,regionAt:gi,setView:fl,act:u=>Sr[u]&&Sr[u](),R:Oe,LOC:In,cam:Gt,camera:le,PROJ:ah,open:dl,sit:eo,stand:xi,SEATS:Ff,skip:()=>{Gt.fly&&(Gt.fly.t=.999)}},requestAnimationFrame(zm)}var ns=!1,ts=null,um="",$s=0;try{ns=localStorage.getItem("pl_view")==="3"}catch{}function fl(n,t){ns=!!n;try{localStorage.setItem("pl_view",ns?"3":"1")}catch{}document.querySelectorAll("[data-pl=view]").forEach(e=>{e.textContent=ns?"\u25C9 First person":"\u25CE Third person",e.setAttribute("aria-pressed",String(ns))}),t||Fi(ns?"Third person: that is you. Press V or the button to switch back.":"First person view.")}function XM(){return En&&En.look||{char:"chairman",colour:"#c9a25a"}}var dm=new U,al=new U;function qM(n,t,e){for(let i of ph){if(n<i.x0||n>i.x1||e<i.z0||e>i.z1||i.not&&i.not(n,e))continue;let s=i.y(n,e);if(s<=t-.3&&s>t-7)return!0}return!1}function YM(n,t){let e=Gt.foot??mh(le.position);if(!(ns&&!Dn&&!wf&&e!=null&&le.position.y-e<2.8&&!ln.classList.contains("picking")))return ts&&(ts.visible=!1),$s=0,!1;let s=XM(),r=JSON.stringify(s);if(r!==um){ts&&It.remove(ts);try{ts=Kr(s)}catch{ts=Kr({char:"chairman"})}It.add(ts),um=r}ts.visible=!0,ts.position.set(le.position.x,le.position.y-zn,le.position.z),ts.rotation.y=Gt.yaw+Math.PI,sa(ts,Gt.moving?"walk":"stand",t);let o=hl(),a=new U(-o.x,0,-o.z).normalize(),l=gi(le.position),c=Oe[l],h=c?(c.y||0)+c.h-.35:1e9,u=0;for(let f=.25;f<=3.6;f+=.25){let g=le.position.x+a.x*f,x=le.position.z+a.z*f,m=le.position.y+.45+f*.2;if(m>h||!qM(g,m,x))break;u=f}let d=Math.max(.7,u-.35);return $s=$s<=0?d:$s+(d-$s)*Math.min(1,n*(d<$s?14:3)),al.copy(le.position),dm.set(le.position.x+a.x*$s,le.position.y+.45+$s*.2,le.position.z+a.z*$s),le.position.copy(dm),le.lookAt(al.x+o.x*3,al.y-.3+o.y*3,al.z+o.z*3),!0}var fm=new gr,rh=!1,pm=0,Ps={n:0,t:0,cool:3};function $M(n){if(Mr!=="auto"||n>.5||(Ps.n++,Ps.t+=n,Ps.cool-=n,Ps.t<1.5))return;let t=Ps.n/Ps.t;if(Ps.n=0,Ps.t=0,Ps.cool>0)return;let e=ff;t<38?e=Math.max(.5,e-.15):t<50?e=Math.max(.5,e-.07):t>58&&e<1&&(e=Math.min(1,e+.05)),e!==ff&&(ff=e,mi.setPixelRatio(yf*e),ms&&ms.setPixelRatio(yf*e),Tf(),Ps.cool=1.5)}function ZM(n){try{localStorage.setItem(gm,n)}catch{}let t=new URL(location.href),e=gi(le.position);e&&In[e]&&t.searchParams.set("at",e),location.href=t.toString()}var mm={auto:"Auto",high:"High",medium:"Medium",low:"Low"};function zm(){if(requestAnimationFrame(zm),document.hidden)return;let n=fm.getDelta(),t=Math.min(.05,n),e=fm.elapsedTime,i=le.position.clone();Gt.fly&&wM(t),kM(t),FM(),Gt.moving=i.distanceToSquared(le.position)>1e-6,En&&En.tick(t,e),le.lookAt(le.position.clone().add(hl())),K2(),$M(n),rh||gs.forEach(o=>o(e)),ch&&(ch.uniforms.uT.value=e*60%1e3);let s=gi(le.position);wm.forEach(o=>{let a=o.userData.room;o.visible=s===(a===Oe.hall?"hall":"trade")||s==="pass"&&Math.abs(le.position.x-a.x)<a.w/2+6||s==="grounds"&&a===Oe.hall&&le.position.z<30}),Sf&&(Sf.enabled=!!s&&s!=="grounds"&&!s.startsWith("v_"));let r=YM(t,e);if(Rn&&Rn.tick(t,e,{third:r,av:r?ts:null},Math.min(.25,n)),ms.render(),r&&le.position.copy(al),e-pm>.1){UM(),pm=e;let o=gn("#pl-clk");o&&(o.textContent=new Date().toLocaleTimeString("en-GB"))}}var Fm=function(){function n(t,e){var i=document.createElement("div");i.className="warp "+(t||"");for(var s=0;s<(e||90);s++){var r=document.createElement("i");r.style.setProperty("--a",(Math.random()*360).toFixed(1)+"deg"),r.style.setProperty("--d",(Math.random()*1.2).toFixed(2)+"s"),r.style.setProperty("--t",(.55+Math.random()*.6).toFixed(2)+"s"),r.style.setProperty("--w",(8+Math.random()*22).toFixed(1)+"vmax"),i.appendChild(r)}return document.body.appendChild(i),requestAnimationFrame(function(){i.classList.add("on")}),{el:i,off:function(o){i.classList.remove("on"),i.classList.add("out"),setTimeout(function(){i.remove()},o||1200)}}}return n}(),wf=!1;function Bm(n){if(wf)return;wf=!0,xi&&Dn&&xi(),ao(),ln.classList.add("leaving");let t=le.position.clone(),e=Math.max(t.y+18,30),i=new di([t,new U(t.x,e,t.z+4),new U(t.x*.5+20,70,t.z*.5+70),new U(110,170,190),new U(-40,330,320),new U(-160,760,720)],!1,"centripetal");Gt.fly={curve:i,t:0,dur:Qr?.01:4.2,look:new U(0,0,0),aim:new U(0,0,0),yaw0:Gt.yaw,pitch0:Gt.pitch,k:Gt.here||"hall"},setTimeout(()=>{Qr||Fm("",100)},700);let s=document.createElement("div");s.className="to-space",s.innerHTML="<div><b>PARAGI</b><small>BACK TO SPACE</small></div>",document.body.append(s),setTimeout(()=>s.classList.add("on"),Qr?0:2600);let r=new URL(n,location.href);r.searchParams.set("from","palace"),setTimeout(()=>{location.href=r.href},Qr?300:4300)}document.querySelectorAll("a[data-leave]").forEach(n=>n.addEventListener("click",t=>{t.metaKey||t.ctrlKey||t.shiftKey||(t.preventDefault(),Bm(n.href))}));gn("#pl-skip")&&gn("#pl-skip").addEventListener("click",()=>{Gt.fly&&(Gt.fly.t=.999)});document.querySelectorAll("[data-pl=fs]").forEach(n=>n.addEventListener("click",()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{})}));document.querySelectorAll("[data-pl=pause]").forEach(n=>n.addEventListener("click",()=>{rh=!rh,n.textContent=rh?"\u25B6 Play":"\u275A\u275A Pause"}));document.querySelectorAll("[data-pl=char]").forEach(n=>n.addEventListener("click",()=>{En&&En.ready?En.openPicker():Fi("Characters need the live server.")}));document.querySelectorAll("[data-pl=view]").forEach(n=>n.addEventListener("click",()=>fl(!ns)));document.querySelectorAll("[data-pl=find]").forEach(n=>n.addEventListener("click",()=>Dm()));document.querySelectorAll("[data-pl=quality]").forEach(n=>{n.textContent="\u2699 "+mm[Mr]+(Mr==="auto"?" \xB7 "+mm[hh]:""),n.title="Graphics quality. Auto adjusts to keep it smooth. Click to change.",n.addEventListener("click",()=>{let t=["auto","high","medium","low"];ZM(t[(t.indexOf(Mr)+1)%4])})});fl(ns,!0);document.querySelectorAll("[data-pl=who]").forEach(n=>n.addEventListener("click",()=>En&&En.toggleWho()));document.querySelectorAll("[data-pl=rooms]").forEach(n=>n.addEventListener("click",()=>ln.classList.toggle("menu-open")));function Bf(n){let t=gn("#pl-menu"),e=gn("[data-pl=menu]");t&&(n=n??t.hidden,t.hidden=!n,e&&e.setAttribute("aria-expanded",String(n)))}document.querySelectorAll("[data-pl=menu]").forEach(n=>n.addEventListener("click",()=>Bf()));gn("#pl-menu")&&gn("#pl-menu").addEventListener("click",n=>{n.target.closest("button[data-pl], a")&&Bf(!1)});addEventListener("keydown",n=>{n.key==="Escape"&&Bf(!1)});WM();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
