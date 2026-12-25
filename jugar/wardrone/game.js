(()=>{var Rf=Object.defineProperty;var Cf=(i,t)=>{for(var e in t)Rf(i,e,{get:t[e],enumerable:!0})};var Yl="170";var If=0,Hh=1,Pf=2;var Zu=1,da=2,ii=3,Ci=0,ke=1,Pe=2,Ai=0,Rs=1,kh=2,Vh=3,Gh=4,Lf=5,Vi=100,Df=101,Nf=102,Uf=103,Of=104,Ff=200,Bf=201,zf=202,Hf=203,yc=204,Mc=205,kf=206,Vf=207,Gf=208,Wf=209,Xf=210,qf=211,Yf=212,jf=213,Zf=214,bc=0,Sc=1,Ec=2,Ls=3,Tc=4,wc=5,Ac=6,Rc=7,Ju=0,Jf=1,$f=2,Ri=0,Kf=1,Qf=2,tp=3,fa=4,ep=5,np=6,ip=7;var $u=300,Ds=301,Ns=302,Cc=303,Ic=304,pa=306,Rr=1e3,Wi=1001,Pc=1002,mn=1003,sp=1004;var co=1005;var Vn=1006,za=1007;var Xi=1008;var ci=1009,Ku=1010,Qu=1011,Cr=1012,jl=1013,qi=1014,Gn=1015,Gr=1016,Zl=1017,Jl=1018,Us=1020,td=35902,ed=1021,nd=1022,Pn=1023,id=1024,sd=1025,Cs=1026,Os=1027,$l=1028,Kl=1029,rd=1030,Ql=1031;var th=1033,Bo=33776,zo=33777,Ho=33778,ko=33779,Lc=35840,Dc=35841,Nc=35842,Uc=35843,Oc=36196,Fc=37492,Bc=37496,zc=37808,Hc=37809,kc=37810,Vc=37811,Gc=37812,Wc=37813,Xc=37814,qc=37815,Yc=37816,jc=37817,Zc=37818,Jc=37819,$c=37820,Kc=37821,Vo=36492,Qc=36494,tl=36495,od=36283,el=36284,nl=36285,il=36286;var Go=2300,sl=2301,Ha=2302,Wh=2400,Xh=2401,qh=2402;var rp=3200,op=3201;var ad=0,ap=1,Ti="",Ie="srgb",Vs="srgb-linear",ma="linear",pe="srgb";var as=7680;var Yh=519,cp=512,lp=513,hp=514,cd=515,up=516,dp=517,fp=518,pp=519,rl=35044;var jh="300 es",ri=2e3,Wo=2001,Ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ka=Math.PI/180,ol=180/Math.PI;function oi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function Je(i,t,e){return Math.max(t,Math.min(e,i))}function mp(i,t){return(i%t+t)%t}function Va(i,t,e){return(1-e)*i+e*t}function kn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function me(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var yt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Je(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jt=class i{constructor(t,e,n,s,r,o,a,c,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,h)}set(t,e,n,s,r,o,a,c,h){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],h=n[1],u=n[4],f=n[7],l=n[2],d=n[5],g=n[8],y=s[0],m=s[3],p=s[6],E=s[1],_=s[4],v=s[7],L=s[2],R=s[5],C=s[8];return r[0]=o*y+a*E+c*L,r[3]=o*m+a*_+c*R,r[6]=o*p+a*v+c*C,r[1]=h*y+u*E+f*L,r[4]=h*m+u*_+f*R,r[7]=h*p+u*v+f*C,r[2]=l*y+d*E+g*L,r[5]=l*m+d*_+g*R,r[8]=l*p+d*v+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],u=t[8];return e*o*u-e*a*h-n*r*u+n*a*c+s*r*h-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],u=t[8],f=u*o-a*h,l=a*c-u*r,d=h*r-o*c,g=e*f+n*l+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=f*y,t[1]=(s*h-u*n)*y,t[2]=(a*n-s*o)*y,t[3]=l*y,t[4]=(u*e-s*c)*y,t[5]=(s*r-a*e)*y,t[6]=d*y,t[7]=(n*c-h*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*o+h*a)+o+t,-s*h,s*c,-s*(-h*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ga.makeScale(t,e)),this}rotate(t){return this.premultiply(Ga.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ga.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ga=new Jt;function ld(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Xo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gp(){let i=Xo("canvas");return i.style.display="block",i}var Zh={};function br(i){i in Zh||(Zh[i]=!0,console.warn(i))}function xp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function _p(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function vp(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ie={enabled:!0,workingColorSpace:Vs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===pe&&(i.r=ai(i.r),i.g=ai(i.g),i.b=ai(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===pe&&(i.r=Is(i.r),i.g=Is(i.g),i.b=Is(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ti?ma:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Is(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Jh=[.64,.33,.3,.6,.15,.06],$h=[.2126,.7152,.0722],Kh=[.3127,.329],Qh=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tu=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ie.define({[Vs]:{primaries:Jh,whitePoint:Kh,transfer:ma,toXYZ:Qh,fromXYZ:tu,luminanceCoefficients:$h,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:Jh,whitePoint:Kh,transfer:pe,toXYZ:Qh,fromXYZ:tu,luminanceCoefficients:$h,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}});var cs,al=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{cs===void 0&&(cs=Xo("canvas")),cs.width=t.width,cs.height=t.height;let n=cs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=cs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Xo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ai(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ai(e[n]/255)*255):e[n]=ai(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},yp=0,qo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=oi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Wa(s[o].image)):r.push(Wa(s[o]))}else r=Wa(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Wa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?al.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Mp=0,on=class i extends Ii{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Wi,s=Wi,r=Vn,o=Xi,a=Pn,c=ci,h=i.DEFAULT_ANISOTROPY,u=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=oi(),this.name="",this.source=new qo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$u)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Rr:t.x=t.x-Math.floor(t.x);break;case Wi:t.x=t.x<0?0:1;break;case Pc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Rr:t.y=t.y-Math.floor(t.y);break;case Wi:t.y=t.y<0?0:1;break;case Pc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=$u;on.DEFAULT_ANISOTROPY=1;var Ae=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,h=c[0],u=c[4],f=c[8],l=c[1],d=c[5],g=c[9],y=c[2],m=c[6],p=c[10];if(Math.abs(u-l)<.01&&Math.abs(f-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+l)<.1&&Math.abs(f+y)<.1&&Math.abs(g+m)<.1&&Math.abs(h+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(h+1)/2,v=(d+1)/2,L=(p+1)/2,R=(u+l)/4,C=(f+y)/4,D=(g+m)/4;return _>v&&_>L?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=R/n,r=C/n):v>L?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=R/s,r=D/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=C/r,s=D/r),this.set(n,s,r,e),this}let E=Math.sqrt((m-g)*(m-g)+(f-y)*(f-y)+(l-u)*(l-u));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(f-y)/E,this.z=(l-u)/E,this.w=Math.acos((h+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cl=class extends Ii{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new on(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new qo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},li=class extends cl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Yo=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ll=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ve=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],h=n[s+1],u=n[s+2],f=n[s+3],l=r[o+0],d=r[o+1],g=r[o+2],y=r[o+3];if(a===0){t[e+0]=c,t[e+1]=h,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=l,t[e+1]=d,t[e+2]=g,t[e+3]=y;return}if(f!==y||c!==l||h!==d||u!==g){let m=1-a,p=c*l+h*d+u*g+f*y,E=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let L=Math.sqrt(_),R=Math.atan2(L,p*E);m=Math.sin(m*R)/L,a=Math.sin(a*R)/L}let v=a*E;if(c=c*m+l*v,h=h*m+d*v,u=u*m+g*v,f=f*m+y*v,m===1-a){let L=1/Math.sqrt(c*c+h*h+u*u+f*f);c*=L,h*=L,u*=L,f*=L}}t[e]=c,t[e+1]=h,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o],l=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+u*f+c*d-h*l,t[e+1]=c*g+u*l+h*f-a*d,t[e+2]=h*g+u*d+a*l-c*f,t[e+3]=u*g-a*f-c*l-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,h=a(n/2),u=a(s/2),f=a(r/2),l=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=l*u*f+h*d*g,this._y=h*d*f-l*u*g,this._z=h*u*g+l*d*f,this._w=h*u*f-l*d*g;break;case"YXZ":this._x=l*u*f+h*d*g,this._y=h*d*f-l*u*g,this._z=h*u*g-l*d*f,this._w=h*u*f+l*d*g;break;case"ZXY":this._x=l*u*f-h*d*g,this._y=h*d*f+l*u*g,this._z=h*u*g+l*d*f,this._w=h*u*f-l*d*g;break;case"ZYX":this._x=l*u*f-h*d*g,this._y=h*d*f+l*u*g,this._z=h*u*g-l*d*f,this._w=h*u*f+l*d*g;break;case"YZX":this._x=l*u*f+h*d*g,this._y=h*d*f+l*u*g,this._z=h*u*g-l*d*f,this._w=h*u*f-l*d*g;break;case"XZY":this._x=l*u*f-h*d*g,this._y=h*d*f-l*u*g,this._z=h*u*g+l*d*f,this._w=h*u*f+l*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],h=e[2],u=e[6],f=e[10],l=n+a+f;if(l>0){let d=.5/Math.sqrt(l+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-h)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+h)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-h)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+h)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Je(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,h=e._z,u=e._w;return this._x=n*u+o*a+s*h-r*c,this._y=s*u+o*c+r*a-n*h,this._z=r*u+o*h+n*c-s*a,this._w=o*u-n*a-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let h=Math.sqrt(c),u=Math.atan2(h,a),f=Math.sin((1-e)*u)/h,l=Math.sin(e*u)/h;return this._w=o*f+this._w*l,this._x=n*f+this._x*l,this._y=s*f+this._y*l,this._z=r*f+this._z*l,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(eu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(eu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,h=2*(o*s-a*n),u=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*h+o*f-a*u,this.y=n+c*u+a*h-r*f,this.z=s+c*f+r*u-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xa.copy(this).projectOnVector(t),this.sub(Xa)}reflect(t){return this.sub(Xa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Je(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xa=new U,eu=new Ve,hi=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Rn):Rn.fromBufferAttribute(r,o),Rn.applyMatrix4(t.matrixWorld),this.expandByPoint(Rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),lo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),lo.copy(n.boundingBox)),lo.applyMatrix4(t.matrixWorld),this.union(lo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Rn),Rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(fr),ho.subVectors(this.max,fr),ls.subVectors(t.a,fr),hs.subVectors(t.b,fr),us.subVectors(t.c,fr),vi.subVectors(hs,ls),yi.subVectors(us,hs),Ui.subVectors(ls,us);let e=[0,-vi.z,vi.y,0,-yi.z,yi.y,0,-Ui.z,Ui.y,vi.z,0,-vi.x,yi.z,0,-yi.x,Ui.z,0,-Ui.x,-vi.y,vi.x,0,-yi.y,yi.x,0,-Ui.y,Ui.x,0];return!qa(e,ls,hs,us,ho)||(e=[1,0,0,0,1,0,0,0,1],!qa(e,ls,hs,us,ho))?!1:(uo.crossVectors(vi,yi),e=[uo.x,uo.y,uo.z],qa(e,ls,hs,us,ho))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Kn=[new U,new U,new U,new U,new U,new U,new U,new U],Rn=new U,lo=new hi,ls=new U,hs=new U,us=new U,vi=new U,yi=new U,Ui=new U,fr=new U,ho=new U,uo=new U,Oi=new U;function qa(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Oi.fromArray(i,r);let a=s.x*Math.abs(Oi.x)+s.y*Math.abs(Oi.y)+s.z*Math.abs(Oi.z),c=t.dot(Oi),h=e.dot(Oi),u=n.dot(Oi);if(Math.max(-Math.max(c,h,u),Math.min(c,h,u))>a)return!1}return!0}var bp=new hi,pr=new U,Ya=new U,Yi=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):bp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;pr.subVectors(t,this.center);let e=pr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(pr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ya.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(pr.copy(t.center).add(Ya)),this.expandByPoint(pr.copy(t.center).sub(Ya))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Qn=new U,ja=new U,fo=new U,Mi=new U,Za=new U,po=new U,Ja=new U,hl=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qn.copy(this.origin).addScaledVector(this.direction,e),Qn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ja.copy(t).add(e).multiplyScalar(.5),fo.copy(e).sub(t).normalize(),Mi.copy(this.origin).sub(ja);let r=t.distanceTo(e)*.5,o=-this.direction.dot(fo),a=Mi.dot(this.direction),c=-Mi.dot(fo),h=Mi.lengthSq(),u=Math.abs(1-o*o),f,l,d,g;if(u>0)if(f=o*c-a,l=o*a-c,g=r*u,f>=0)if(l>=-g)if(l<=g){let y=1/u;f*=y,l*=y,d=f*(f+o*l+2*a)+l*(o*f+l+2*c)+h}else l=r,f=Math.max(0,-(o*l+a)),d=-f*f+l*(l+2*c)+h;else l=-r,f=Math.max(0,-(o*l+a)),d=-f*f+l*(l+2*c)+h;else l<=-g?(f=Math.max(0,-(-o*r+a)),l=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+l*(l+2*c)+h):l<=g?(f=0,l=Math.min(Math.max(-r,-c),r),d=l*(l+2*c)+h):(f=Math.max(0,-(o*r+a)),l=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+l*(l+2*c)+h);else l=o>0?-r:r,f=Math.max(0,-(o*l+a)),d=-f*f+l*(l+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ja).addScaledVector(fo,l),d}intersectSphere(t,e){Qn.subVectors(t.center,this.origin);let n=Qn.dot(this.direction),s=Qn.dot(Qn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,h=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,l=this.origin;return h>=0?(n=(t.min.x-l.x)*h,s=(t.max.x-l.x)*h):(n=(t.max.x-l.x)*h,s=(t.min.x-l.x)*h),u>=0?(r=(t.min.y-l.y)*u,o=(t.max.y-l.y)*u):(r=(t.max.y-l.y)*u,o=(t.min.y-l.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-l.z)*f,c=(t.max.z-l.z)*f):(a=(t.max.z-l.z)*f,c=(t.min.z-l.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Qn)!==null}intersectTriangle(t,e,n,s,r){Za.subVectors(e,t),po.subVectors(n,t),Ja.crossVectors(Za,po);let o=this.direction.dot(Ja),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Mi.subVectors(this.origin,t);let c=a*this.direction.dot(po.crossVectors(Mi,po));if(c<0)return null;let h=a*this.direction.dot(Za.cross(Mi));if(h<0||c+h>o)return null;let u=-a*Mi.dot(Ja);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ae=class i{constructor(t,e,n,s,r,o,a,c,h,u,f,l,d,g,y,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,h,u,f,l,d,g,y,m)}set(t,e,n,s,r,o,a,c,h,u,f,l,d,g,y,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=h,p[6]=u,p[10]=f,p[14]=l,p[3]=d,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ds.setFromMatrixColumn(t,0).length(),r=1/ds.setFromMatrixColumn(t,1).length(),o=1/ds.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),h=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let l=o*u,d=o*f,g=a*u,y=a*f;e[0]=c*u,e[4]=-c*f,e[8]=h,e[1]=d+g*h,e[5]=l-y*h,e[9]=-a*c,e[2]=y-l*h,e[6]=g+d*h,e[10]=o*c}else if(t.order==="YXZ"){let l=c*u,d=c*f,g=h*u,y=h*f;e[0]=l+y*a,e[4]=g*a-d,e[8]=o*h,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=d*a-g,e[6]=y+l*a,e[10]=o*c}else if(t.order==="ZXY"){let l=c*u,d=c*f,g=h*u,y=h*f;e[0]=l-y*a,e[4]=-o*f,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*u,e[9]=y-l*a,e[2]=-o*h,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let l=o*u,d=o*f,g=a*u,y=a*f;e[0]=c*u,e[4]=g*h-d,e[8]=l*h+y,e[1]=c*f,e[5]=y*h+l,e[9]=d*h-g,e[2]=-h,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let l=o*c,d=o*h,g=a*c,y=a*h;e[0]=c*u,e[4]=y-l*f,e[8]=g*f+d,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-h*u,e[6]=d*f+g,e[10]=l-y*f}else if(t.order==="XZY"){let l=o*c,d=o*h,g=a*c,y=a*h;e[0]=c*u,e[4]=-f,e[8]=h*u,e[1]=l*f+y,e[5]=o*u,e[9]=d*f-g,e[2]=g*f-d,e[6]=a*u,e[10]=y*f+l}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Sp,t,Ep)}lookAt(t,e,n){let s=this.elements;return fn.subVectors(t,e),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),bi.crossVectors(n,fn),bi.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),bi.crossVectors(n,fn)),bi.normalize(),mo.crossVectors(fn,bi),s[0]=bi.x,s[4]=mo.x,s[8]=fn.x,s[1]=bi.y,s[5]=mo.y,s[9]=fn.y,s[2]=bi.z,s[6]=mo.z,s[10]=fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],h=n[12],u=n[1],f=n[5],l=n[9],d=n[13],g=n[2],y=n[6],m=n[10],p=n[14],E=n[3],_=n[7],v=n[11],L=n[15],R=s[0],C=s[4],D=s[8],x=s[12],M=s[1],N=s[5],q=s[9],G=s[13],j=s[2],ot=s[6],Y=s[10],mt=s[14],V=s[3],ht=s[7],xt=s[11],_t=s[15];return r[0]=o*R+a*M+c*j+h*V,r[4]=o*C+a*N+c*ot+h*ht,r[8]=o*D+a*q+c*Y+h*xt,r[12]=o*x+a*G+c*mt+h*_t,r[1]=u*R+f*M+l*j+d*V,r[5]=u*C+f*N+l*ot+d*ht,r[9]=u*D+f*q+l*Y+d*xt,r[13]=u*x+f*G+l*mt+d*_t,r[2]=g*R+y*M+m*j+p*V,r[6]=g*C+y*N+m*ot+p*ht,r[10]=g*D+y*q+m*Y+p*xt,r[14]=g*x+y*G+m*mt+p*_t,r[3]=E*R+_*M+v*j+L*V,r[7]=E*C+_*N+v*ot+L*ht,r[11]=E*D+_*q+v*Y+L*xt,r[15]=E*x+_*G+v*mt+L*_t,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],h=t[13],u=t[2],f=t[6],l=t[10],d=t[14],g=t[3],y=t[7],m=t[11],p=t[15];return g*(+r*c*f-s*h*f-r*a*l+n*h*l+s*a*d-n*c*d)+y*(+e*c*d-e*h*l+r*o*l-s*o*d+s*h*u-r*c*u)+m*(+e*h*f-e*a*d-r*o*f+n*o*d+r*a*u-n*h*u)+p*(-s*a*u-e*c*f+e*a*l+s*o*f-n*o*l+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],u=t[8],f=t[9],l=t[10],d=t[11],g=t[12],y=t[13],m=t[14],p=t[15],E=f*m*h-y*l*h+y*c*d-a*m*d-f*c*p+a*l*p,_=g*l*h-u*m*h-g*c*d+o*m*d+u*c*p-o*l*p,v=u*y*h-g*f*h+g*a*d-o*y*d-u*a*p+o*f*p,L=g*f*c-u*y*c-g*a*l+o*y*l+u*a*m-o*f*m,R=e*E+n*_+s*v+r*L;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/R;return t[0]=E*C,t[1]=(y*l*r-f*m*r-y*s*d+n*m*d+f*s*p-n*l*p)*C,t[2]=(a*m*r-y*c*r+y*s*h-n*m*h-a*s*p+n*c*p)*C,t[3]=(f*c*r-a*l*r-f*s*h+n*l*h+a*s*d-n*c*d)*C,t[4]=_*C,t[5]=(u*m*r-g*l*r+g*s*d-e*m*d-u*s*p+e*l*p)*C,t[6]=(g*c*r-o*m*r-g*s*h+e*m*h+o*s*p-e*c*p)*C,t[7]=(o*l*r-u*c*r+u*s*h-e*l*h-o*s*d+e*c*d)*C,t[8]=v*C,t[9]=(g*f*r-u*y*r-g*n*d+e*y*d+u*n*p-e*f*p)*C,t[10]=(o*y*r-g*a*r+g*n*h-e*y*h-o*n*p+e*a*p)*C,t[11]=(u*a*r-o*f*r-u*n*h+e*f*h+o*n*d-e*a*d)*C,t[12]=L*C,t[13]=(u*y*s-g*f*s+g*n*l-e*y*l-u*n*m+e*f*m)*C,t[14]=(g*a*s-o*y*s-g*n*c+e*y*c+o*n*m-e*a*m)*C,t[15]=(o*f*s-u*a*s+u*n*c-e*f*c-o*n*l+e*a*l)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,h=r*o,u=r*a;return this.set(h*o+n,h*a-s*c,h*c+s*a,0,h*a+s*c,u*a+n,u*c-s*o,0,h*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,h=r+r,u=o+o,f=a+a,l=r*h,d=r*u,g=r*f,y=o*u,m=o*f,p=a*f,E=c*h,_=c*u,v=c*f,L=n.x,R=n.y,C=n.z;return s[0]=(1-(y+p))*L,s[1]=(d+v)*L,s[2]=(g-_)*L,s[3]=0,s[4]=(d-v)*R,s[5]=(1-(l+p))*R,s[6]=(m+E)*R,s[7]=0,s[8]=(g+_)*C,s[9]=(m-E)*C,s[10]=(1-(l+y))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ds.set(s[0],s[1],s[2]).length(),o=ds.set(s[4],s[5],s[6]).length(),a=ds.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Cn.copy(this);let h=1/r,u=1/o,f=1/a;return Cn.elements[0]*=h,Cn.elements[1]*=h,Cn.elements[2]*=h,Cn.elements[4]*=u,Cn.elements[5]*=u,Cn.elements[6]*=u,Cn.elements[8]*=f,Cn.elements[9]*=f,Cn.elements[10]*=f,e.setFromRotationMatrix(Cn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ri){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),l=(n+s)/(n-s),d,g;if(a===ri)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Wo)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=l,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ri){let c=this.elements,h=1/(e-t),u=1/(n-s),f=1/(o-r),l=(e+t)*h,d=(n+s)*u,g,y;if(a===ri)g=(o+r)*f,y=-2*f;else if(a===Wo)g=r*f,y=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-l,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=y,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ds=new U,Cn=new ae,Sp=new U(0,0,0),Ep=new U(1,1,1),bi=new U,mo=new U,fn=new U,nu=new ae,iu=new Ve,an=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],h=s[5],u=s[9],f=s[2],l=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(l,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Je(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(l,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(l,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return nu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return iu.setFromEuler(this),this.setFromQuaternion(iu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};an.DEFAULT_ORDER="XYZ";var jo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Tp=0,su=new U,fs=new Ve,ti=new ae,go=new U,mr=new U,wp=new U,Ap=new Ve,ru=new U(1,0,0),ou=new U(0,1,0),au=new U(0,0,1),cu={type:"added"},Rp={type:"removed"},ps={type:"childadded",child:null},$a={type:"childremoved",child:null},Ke=class i extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new an,n=new Ve,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ae},normalMatrix:{value:new Jt}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.multiply(fs),this}rotateOnWorldAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.premultiply(fs),this}rotateX(t){return this.rotateOnAxis(ru,t)}rotateY(t){return this.rotateOnAxis(ou,t)}rotateZ(t){return this.rotateOnAxis(au,t)}translateOnAxis(t,e){return su.copy(t).applyQuaternion(this.quaternion),this.position.add(su.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ru,t)}translateY(t){return this.translateOnAxis(ou,t)}translateZ(t){return this.translateOnAxis(au,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?go.copy(t):go.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(mr,go,this.up):ti.lookAt(go,mr,this.up),this.quaternion.setFromRotationMatrix(ti),s&&(ti.extractRotation(s.matrixWorld),fs.setFromRotationMatrix(ti),this.quaternion.premultiply(fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(cu),ps.child=t,this.dispatchEvent(ps),ps.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Rp),$a.child=t,this.dispatchEvent($a),$a.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(cu),ps.child=t,this.dispatchEvent(ps),ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,t,wp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,Ap,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let h=0,u=c.length;h<u;h++){let f=c[h];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),h=o(t.textures),u=o(t.images),f=o(t.shapes),l=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),l.length>0&&(n.skeletons=l),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let h in a){let u=a[h];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ke.DEFAULT_UP=new U(0,1,0);Ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var In=new U,ei=new U,Ka=new U,ni=new U,ms=new U,gs=new U,lu=new U,Qa=new U,tc=new U,ec=new U,nc=new Ae,ic=new Ae,sc=new Ae,wi=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),In.subVectors(t,e),s.cross(In);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){In.subVectors(s,e),ei.subVectors(n,e),Ka.subVectors(t,e);let o=In.dot(In),a=In.dot(ei),c=In.dot(Ka),h=ei.dot(ei),u=ei.dot(Ka),f=o*h-a*a;if(f===0)return r.set(0,0,0),null;let l=1/f,d=(h*c-a*u)*l,g=(o*u-a*c)*l;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,ni)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ni.x),c.addScaledVector(o,ni.y),c.addScaledVector(a,ni.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return nc.setScalar(0),ic.setScalar(0),sc.setScalar(0),nc.fromBufferAttribute(t,e),ic.fromBufferAttribute(t,n),sc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(nc,r.x),o.addScaledVector(ic,r.y),o.addScaledVector(sc,r.z),o}static isFrontFacing(t,e,n,s){return In.subVectors(n,e),ei.subVectors(t,e),In.cross(ei).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),In.cross(ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ms.subVectors(s,n),gs.subVectors(r,n),Qa.subVectors(t,n);let c=ms.dot(Qa),h=gs.dot(Qa);if(c<=0&&h<=0)return e.copy(n);tc.subVectors(t,s);let u=ms.dot(tc),f=gs.dot(tc);if(u>=0&&f<=u)return e.copy(s);let l=c*f-u*h;if(l<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(ms,o);ec.subVectors(t,r);let d=ms.dot(ec),g=gs.dot(ec);if(g>=0&&d<=g)return e.copy(r);let y=d*h-c*g;if(y<=0&&h>=0&&g<=0)return a=h/(h-g),e.copy(n).addScaledVector(gs,a);let m=u*g-d*f;if(m<=0&&f-u>=0&&d-g>=0)return lu.subVectors(r,s),a=(f-u)/(f-u+(d-g)),e.copy(s).addScaledVector(lu,a);let p=1/(m+y+l);return o=y*p,a=l*p,e.copy(n).addScaledVector(ms,o).addScaledVector(gs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},hd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},xo={h:0,s:0,l:0};function rc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ie.workingColorSpace){if(t=mp(t,1),e=Je(e,0,1),n=Je(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=rc(o,r,t+1/3),this.g=rc(o,r,t),this.b=rc(o,r,t-1/3)}return ie.toWorkingColorSpace(this,s),this}setStyle(t,e=Ie){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ie){let n=hd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ai(t.r),this.g=ai(t.g),this.b=ai(t.b),this}copyLinearToSRGB(t){return this.r=Is(t.r),this.g=Is(t.g),this.b=Is(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ie){return ie.fromWorkingColorSpace(Ze.copy(this),t),Math.round(Je(Ze.r*255,0,255))*65536+Math.round(Je(Ze.g*255,0,255))*256+Math.round(Je(Ze.b*255,0,255))}getHexString(t=Ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.fromWorkingColorSpace(Ze.copy(this),e);let n=Ze.r,s=Ze.g,r=Ze.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,h,u=(a+o)/2;if(a===o)c=0,h=0;else{let f=o-a;switch(h=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=h,t.l=u,t}getRGB(t,e=ie.workingColorSpace){return ie.fromWorkingColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=Ie){ie.fromWorkingColorSpace(Ze.copy(this),t);let e=Ze.r,n=Ze.g,s=Ze.b;return t!==Ie?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Si),this.setHSL(Si.h+t,Si.s+e,Si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Si),t.getHSL(xo);let n=Va(Si.h,xo.h,e),s=Va(Si.s,xo.s,e),r=Va(Si.l,xo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ze=new Xt;Xt.NAMES=hd;var Cp=0,Pi=class extends Ii{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=oi(),this.name="",this.blending=Rs,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yc,this.blendDst=Mc,this.blendEquation=Vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=Ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=as,this.stencilZFail=as,this.stencilZPass=as,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Rs&&(n.blending=this.blending),this.side!==Ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==yc&&(n.blendSrc=this.blendSrc),this.blendDst!==Mc&&(n.blendDst=this.blendDst),this.blendEquation!==Vi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ls&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==as&&(n.stencilFail=this.stencilFail),this.stencilZFail!==as&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==as&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ge=class extends Pi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=Ju,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ce=new U,_o=new yt,Be=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=rl,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)_o.fromBufferAttribute(this,e),_o.applyMatrix3(t),this.setXY(e,_o.x,_o.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=kn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=me(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=kn(e,this.array)),e}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=kn(e,this.array)),e}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=kn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=kn(e,this.array)),e}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array),r=me(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==rl&&(t.usage=this.usage),t}};var Zo=class extends Be{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Jo=class extends Be{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ee=class extends Be{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ip=0,yn=new ae,oc=new Ke,xs=new U,pn=new hi,gr=new hi,Fe=new U,Ge=class i extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ld(t)?Jo:Zo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return yn.makeRotationFromQuaternion(t),this.applyMatrix4(yn),this}rotateX(t){return yn.makeRotationX(t),this.applyMatrix4(yn),this}rotateY(t){return yn.makeRotationY(t),this.applyMatrix4(yn),this}rotateZ(t){return yn.makeRotationZ(t),this.applyMatrix4(yn),this}translate(t,e,n){return yn.makeTranslation(t,e,n),this.applyMatrix4(yn),this}scale(t,e,n){return yn.makeScale(t,e,n),this.applyMatrix4(yn),this}lookAt(t){return oc.lookAt(t),oc.updateMatrix(),this.applyMatrix4(oc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ee(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(pn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];gr.setFromBufferAttribute(a),this.morphTargetsRelative?(Fe.addVectors(pn.min,gr.min),pn.expandByPoint(Fe),Fe.addVectors(pn.max,gr.max),pn.expandByPoint(Fe)):(pn.expandByPoint(gr.min),pn.expandByPoint(gr.max))}pn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Fe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Fe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let h=0,u=a.count;h<u;h++)Fe.fromBufferAttribute(a,h),c&&(xs.fromBufferAttribute(t,h),Fe.add(xs)),s=Math.max(s,n.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Be(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let D=0;D<n.count;D++)a[D]=new U,c[D]=new U;let h=new U,u=new U,f=new U,l=new yt,d=new yt,g=new yt,y=new U,m=new U;function p(D,x,M){h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,x),f.fromBufferAttribute(n,M),l.fromBufferAttribute(r,D),d.fromBufferAttribute(r,x),g.fromBufferAttribute(r,M),u.sub(h),f.sub(h),d.sub(l),g.sub(l);let N=1/(d.x*g.y-g.x*d.y);isFinite(N)&&(y.copy(u).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(N),m.copy(f).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(N),a[D].add(y),a[x].add(y),a[M].add(y),c[D].add(m),c[x].add(m),c[M].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let D=0,x=E.length;D<x;++D){let M=E[D],N=M.start,q=M.count;for(let G=N,j=N+q;G<j;G+=3)p(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let _=new U,v=new U,L=new U,R=new U;function C(D){L.fromBufferAttribute(s,D),R.copy(L);let x=a[D];_.copy(x),_.sub(L.multiplyScalar(L.dot(x))).normalize(),v.crossVectors(R,x);let N=v.dot(c[D])<0?-1:1;o.setXYZW(D,_.x,_.y,_.z,N)}for(let D=0,x=E.length;D<x;++D){let M=E[D],N=M.start,q=M.count;for(let G=N,j=N+q;G<j;G+=3)C(t.getX(G+0)),C(t.getX(G+1)),C(t.getX(G+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let l=0,d=n.count;l<d;l++)n.setXYZ(l,0,0,0);let s=new U,r=new U,o=new U,a=new U,c=new U,h=new U,u=new U,f=new U;if(t)for(let l=0,d=t.count;l<d;l+=3){let g=t.getX(l+0),y=t.getX(l+1),m=t.getX(l+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,y),h.fromBufferAttribute(n,m),a.add(u),c.add(u),h.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let l=0,d=e.count;l<d;l+=3)s.fromBufferAttribute(e,l+0),r.fromBufferAttribute(e,l+1),o.fromBufferAttribute(e,l+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(l+0,u.x,u.y,u.z),n.setXYZ(l+1,u.x,u.y,u.z),n.setXYZ(l+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(a,c){let h=a.array,u=a.itemSize,f=a.normalized,l=new h.constructor(c.length*u),d=0,g=0;for(let y=0,m=c.length;y<m;y++){a.isInterleavedBufferAttribute?d=c[y]*a.data.stride+a.offset:d=c[y]*u;for(let p=0;p<u;p++)l[g++]=h[d++]}return new Be(l,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],h=t(c,n);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let c=[],h=r[a];for(let u=0,f=h.length;u<f;u++){let l=h[u],d=t(l,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let h=n[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],u=[];for(let f=0,l=h.length;f<l;f++){let d=h[f];u.push(d.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(e))}let r=t.morphAttributes;for(let h in r){let u=[],f=r[h];for(let l=0,d=f.length;l<d;l++)u.push(f[l].clone(e));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,u=o.length;h<u;h++){let f=o[h];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},hu=new ae,Fi=new hl,vo=new Yi,uu=new U,yo=new U,Mo=new U,bo=new U,ac=new U,So=new U,du=new U,Eo=new U,wt=class extends Ke{constructor(t=new Ge,e=new ge){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){So.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let u=a[c],f=r[c];u!==0&&(ac.fromBufferAttribute(f,t),o?So.addScaledVector(ac,u):So.addScaledVector(ac.sub(e),u))}e.add(So)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(r),Fi.copy(t.ray).recast(t.near),!(vo.containsPoint(Fi.origin)===!1&&(Fi.intersectSphere(vo,uu)===null||Fi.origin.distanceToSquared(uu)>(t.far-t.near)**2))&&(hu.copy(r).invert(),Fi.copy(t.ray).applyMatrix4(hu),!(n.boundingBox!==null&&Fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Fi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,l=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=l.length;g<y;g++){let m=l[g],p=o[m.materialIndex],E=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=E,L=_;v<L;v+=3){let R=a.getX(v),C=a.getX(v+1),D=a.getX(v+2);s=To(this,p,t,n,h,u,f,R,C,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let E=a.getX(m),_=a.getX(m+1),v=a.getX(m+2);s=To(this,o,t,n,h,u,f,E,_,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,y=l.length;g<y;g++){let m=l[g],p=o[m.materialIndex],E=Math.max(m.start,d.start),_=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let v=E,L=_;v<L;v+=3){let R=v,C=v+1,D=v+2;s=To(this,p,t,n,h,u,f,R,C,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(c.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let E=m,_=m+1,v=m+2;s=To(this,o,t,n,h,u,f,E,_,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Pp(i,t,e,n,s,r,o,a){let c;if(t.side===ke?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Ci,a),c===null)return null;Eo.copy(a),Eo.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(Eo);return h<e.near||h>e.far?null:{distance:h,point:Eo.clone(),object:i}}function To(i,t,e,n,s,r,o,a,c,h){i.getVertexPosition(a,yo),i.getVertexPosition(c,Mo),i.getVertexPosition(h,bo);let u=Pp(i,t,e,n,yo,Mo,bo,du);if(u){let f=new U;wi.getBarycoord(du,yo,Mo,bo,f),s&&(u.uv=wi.getInterpolatedAttribute(s,a,c,h,f,new yt)),r&&(u.uv1=wi.getInterpolatedAttribute(r,a,c,h,f,new yt)),o&&(u.normal=wi.getInterpolatedAttribute(o,a,c,h,f,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let l={a,b:c,c:h,normal:new U,materialIndex:0};wi.getNormal(yo,Mo,bo,l.normal),u.face=l,u.barycoord=f}return u}var De=class i extends Ge{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],h=[],u=[],f=[],l=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ee(h,3)),this.setAttribute("normal",new ee(u,3)),this.setAttribute("uv",new ee(f,2));function g(y,m,p,E,_,v,L,R,C,D,x){let M=v/C,N=L/D,q=v/2,G=L/2,j=R/2,ot=C+1,Y=D+1,mt=0,V=0,ht=new U;for(let xt=0;xt<Y;xt++){let _t=xt*N-G;for(let Ot=0;Ot<ot;Ot++){let Wt=Ot*M-q;ht[y]=Wt*E,ht[m]=_t*_,ht[p]=j,h.push(ht.x,ht.y,ht.z),ht[y]=0,ht[m]=0,ht[p]=R>0?1:-1,u.push(ht.x,ht.y,ht.z),f.push(Ot/C),f.push(1-xt/D),mt+=1}}for(let xt=0;xt<D;xt++)for(let _t=0;_t<C;_t++){let Ot=l+_t+ot*xt,Wt=l+_t+ot*(xt+1),et=l+(_t+1)+ot*(xt+1),X=l+(_t+1)+ot*xt;c.push(Ot,Wt,X),c.push(Wt,et,X),V+=6}a.addGroup(d,V,x),d+=V,l+=mt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Fs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function nn(i){let t={};for(let e=0;e<i.length;e++){let n=Fs(i[e]);for(let s in n)t[s]=n[s]}return t}function Lp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ud(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var Dp={clone:Fs,merge:nn},Np=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Up=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gn=class extends Pi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Np,this.fragmentShader=Up,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fs(t.uniforms),this.uniformsGroups=Lp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},$o=class extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=ri}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ei=new U,fu=new yt,pu=new yt,$e=class extends $o{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ol*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ka*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ol*2*Math.atan(Math.tan(ka*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z)}getViewSize(t,e){return this.getViewBounds(t,fu,pu),e.subVectors(pu,fu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ka*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/h,s*=o.width/c,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},_s=-90,vs=1,ul=class extends Ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $e(_s,vs,t,e);s.layers=this.layers,this.add(s);let r=new $e(_s,vs,t,e);r.layers=this.layers,this.add(r);let o=new $e(_s,vs,t,e);o.layers=this.layers,this.add(o);let a=new $e(_s,vs,t,e);a.layers=this.layers,this.add(a);let c=new $e(_s,vs,t,e);c.layers=this.layers,this.add(c);let h=new $e(_s,vs,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let h of e)this.remove(h);if(t===ri)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Wo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,h,u]=this.children,f=t.getRenderTarget(),l=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(f,l,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ko=class extends on{constructor(t,e,n,s,r,o,a,c,h,u){t=t!==void 0?t:[],e=e!==void 0?e:Ds,super(t,e,n,s,r,o,a,c,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},dl=class extends li{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ko(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Vn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new De(5,5,5),r=new gn({name:"CubemapFromEquirect",uniforms:Fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ke,blending:Ai});r.uniforms.tEquirect.value=e;let o=new wt(s,r),a=e.minFilter;return e.minFilter===Xi&&(e.minFilter=Vn),new ul(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},cc=new U,Op=new U,Fp=new Jt,si=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=cc.subVectors(n,e).cross(Op.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(cc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Fp.getNormalMatrix(t),s=this.coplanarPoint(cc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Bi=new Yi,wo=new U,Ir=class{constructor(t=new si,e=new si,n=new si,s=new si,r=new si,o=new si){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ri){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],h=s[4],u=s[5],f=s[6],l=s[7],d=s[8],g=s[9],y=s[10],m=s[11],p=s[12],E=s[13],_=s[14],v=s[15];if(n[0].setComponents(c-r,l-h,m-d,v-p).normalize(),n[1].setComponents(c+r,l+h,m+d,v+p).normalize(),n[2].setComponents(c+o,l+u,m+g,v+E).normalize(),n[3].setComponents(c-o,l-u,m-g,v-E).normalize(),n[4].setComponents(c-a,l-f,m-y,v-_).normalize(),e===ri)n[5].setComponents(c+a,l+f,m+y,v+_).normalize();else if(e===Wo)n[5].setComponents(a,f,y,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bi)}intersectsSprite(t){return Bi.center.set(0,0,0),Bi.radius=.7071067811865476,Bi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(wo.x=s.normal.x>0?t.max.x:t.min.x,wo.y=s.normal.y>0?t.max.y:t.min.y,wo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(wo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function dd(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Bp(i){let t=new WeakMap;function e(a,c){let h=a.array,u=a.usage,f=h.byteLength,l=i.createBuffer();i.bindBuffer(c,l),i.bufferData(c,h,u),a.onUploadCallback();let d;if(h instanceof Float32Array)d=i.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=i.SHORT;else if(h instanceof Uint32Array)d=i.UNSIGNED_INT;else if(h instanceof Int32Array)d=i.INT;else if(h instanceof Int8Array)d=i.BYTE;else if(h instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:l,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,a),f.length===0)i.bufferSubData(h,0,u);else{f.sort((d,g)=>d.start-g.start);let l=0;for(let d=1;d<f.length;d++){let g=f[l],y=f[d];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++l,f[l]=y)}f.length=l+1;for(let d=0,g=f.length;d<g;d++){let y=f[d];i.bufferSubData(h,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,c),h.version=a.version}}return{get:s,remove:r,update:o}}var cn=class i extends Ge{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),h=a+1,u=c+1,f=t/a,l=e/c,d=[],g=[],y=[],m=[];for(let p=0;p<u;p++){let E=p*l-o;for(let _=0;_<h;_++){let v=_*f-r;g.push(v,-E,0),y.push(0,0,1),m.push(_/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let E=0;E<a;E++){let _=E+h*p,v=E+h*(p+1),L=E+1+h*(p+1),R=E+1+h*p;d.push(_,v,R),d.push(v,L,R)}this.setIndex(d),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(y,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},zp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hp=`#ifdef USE_ALPHAHASH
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
#endif`,kp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xp=`#ifdef USE_AOMAP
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
#endif`,qp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yp=`#ifdef USE_BATCHING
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
#endif`,jp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$p=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kp=`#ifdef USE_IRIDESCENCE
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
#endif`,Qp=`#ifdef USE_BUMPMAP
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
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,rm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,om=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,am=`#if defined( USE_COLOR_ALPHA )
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
#endif`,cm=`#define PI 3.141592653589793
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
} // validated`,lm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,hm=`vec3 transformedNormal = objectNormal;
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
#endif`,um=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mm="gl_FragColor = linearToOutputTexel( gl_FragColor );",gm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xm=`#ifdef USE_ENVMAP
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
#endif`,_m=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vm=`#ifdef USE_ENVMAP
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
#endif`,ym=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mm=`#ifdef USE_ENVMAP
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
#endif`,bm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Em=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wm=`#ifdef USE_GRADIENTMAP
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
}`,Am=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Im=`uniform bool receiveShadow;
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
#endif`,Pm=`#ifdef USE_ENVMAP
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
#endif`,Lm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Om=`PhysicalMaterial material;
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
#endif`,Fm=`struct PhysicalMaterial {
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
}`,Bm=`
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
#endif`,zm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,km=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ym=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jm=`#if defined( USE_POINTS_UV )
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
#endif`,Zm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$m=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Km=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tg=`#ifdef USE_MORPHTARGETS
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
#endif`,eg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ng=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ig=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,og=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ag=`#ifdef USE_NORMALMAP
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
#endif`,cg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ug=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_g=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sg=`float getShadowMask() {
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
}`,Eg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tg=`#ifdef USE_SKINNING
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
#endif`,wg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ag=`#ifdef USE_SKINNING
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
#endif`,Rg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ig=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lg=`#ifdef USE_TRANSMISSION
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
#endif`,Dg=`#ifdef USE_TRANSMISSION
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
#endif`,Ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zg=`uniform sampler2D t2D;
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
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wg=`#include <common>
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
}`,Xg=`#if DEPTH_PACKING == 3200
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
}`,qg=`#define DISTANCE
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
}`,Yg=`#define DISTANCE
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
}`,jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jg=`uniform float scale;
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
}`,$g=`uniform vec3 diffuse;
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
}`,Kg=`#include <common>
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
}`,Qg=`uniform vec3 diffuse;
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
}`,t0=`#define LAMBERT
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
}`,e0=`#define LAMBERT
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
}`,n0=`#define MATCAP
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
}`,i0=`#define MATCAP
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
}`,s0=`#define NORMAL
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
}`,r0=`#define NORMAL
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
}`,o0=`#define PHONG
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
}`,a0=`#define PHONG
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
}`,c0=`#define STANDARD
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
}`,l0=`#define STANDARD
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
}`,h0=`#define TOON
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
}`,u0=`#define TOON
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
}`,d0=`uniform float size;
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
}`,f0=`uniform vec3 diffuse;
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
}`,p0=`#include <common>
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
}`,m0=`uniform vec3 color;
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
}`,g0=`uniform float rotation;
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
}`,x0=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:zp,alphahash_pars_fragment:Hp,alphamap_fragment:kp,alphamap_pars_fragment:Vp,alphatest_fragment:Gp,alphatest_pars_fragment:Wp,aomap_fragment:Xp,aomap_pars_fragment:qp,batching_pars_vertex:Yp,batching_vertex:jp,begin_vertex:Zp,beginnormal_vertex:Jp,bsdfs:$p,iridescence_fragment:Kp,bumpmap_pars_fragment:Qp,clipping_planes_fragment:tm,clipping_planes_pars_fragment:em,clipping_planes_pars_vertex:nm,clipping_planes_vertex:im,color_fragment:sm,color_pars_fragment:rm,color_pars_vertex:om,color_vertex:am,common:cm,cube_uv_reflection_fragment:lm,defaultnormal_vertex:hm,displacementmap_pars_vertex:um,displacementmap_vertex:dm,emissivemap_fragment:fm,emissivemap_pars_fragment:pm,colorspace_fragment:mm,colorspace_pars_fragment:gm,envmap_fragment:xm,envmap_common_pars_fragment:_m,envmap_pars_fragment:vm,envmap_pars_vertex:ym,envmap_physical_pars_fragment:Pm,envmap_vertex:Mm,fog_vertex:bm,fog_pars_vertex:Sm,fog_fragment:Em,fog_pars_fragment:Tm,gradientmap_pars_fragment:wm,lightmap_pars_fragment:Am,lights_lambert_fragment:Rm,lights_lambert_pars_fragment:Cm,lights_pars_begin:Im,lights_toon_fragment:Lm,lights_toon_pars_fragment:Dm,lights_phong_fragment:Nm,lights_phong_pars_fragment:Um,lights_physical_fragment:Om,lights_physical_pars_fragment:Fm,lights_fragment_begin:Bm,lights_fragment_maps:zm,lights_fragment_end:Hm,logdepthbuf_fragment:km,logdepthbuf_pars_fragment:Vm,logdepthbuf_pars_vertex:Gm,logdepthbuf_vertex:Wm,map_fragment:Xm,map_pars_fragment:qm,map_particle_fragment:Ym,map_particle_pars_fragment:jm,metalnessmap_fragment:Zm,metalnessmap_pars_fragment:Jm,morphinstance_vertex:$m,morphcolor_vertex:Km,morphnormal_vertex:Qm,morphtarget_pars_vertex:tg,morphtarget_vertex:eg,normal_fragment_begin:ng,normal_fragment_maps:ig,normal_pars_fragment:sg,normal_pars_vertex:rg,normal_vertex:og,normalmap_pars_fragment:ag,clearcoat_normal_fragment_begin:cg,clearcoat_normal_fragment_maps:lg,clearcoat_pars_fragment:hg,iridescence_pars_fragment:ug,opaque_fragment:dg,packing:fg,premultiplied_alpha_fragment:pg,project_vertex:mg,dithering_fragment:gg,dithering_pars_fragment:xg,roughnessmap_fragment:_g,roughnessmap_pars_fragment:vg,shadowmap_pars_fragment:yg,shadowmap_pars_vertex:Mg,shadowmap_vertex:bg,shadowmask_pars_fragment:Sg,skinbase_vertex:Eg,skinning_pars_vertex:Tg,skinning_vertex:wg,skinnormal_vertex:Ag,specularmap_fragment:Rg,specularmap_pars_fragment:Cg,tonemapping_fragment:Ig,tonemapping_pars_fragment:Pg,transmission_fragment:Lg,transmission_pars_fragment:Dg,uv_pars_fragment:Ng,uv_pars_vertex:Ug,uv_vertex:Og,worldpos_vertex:Fg,background_vert:Bg,background_frag:zg,backgroundCube_vert:Hg,backgroundCube_frag:kg,cube_vert:Vg,cube_frag:Gg,depth_vert:Wg,depth_frag:Xg,distanceRGBA_vert:qg,distanceRGBA_frag:Yg,equirect_vert:jg,equirect_frag:Zg,linedashed_vert:Jg,linedashed_frag:$g,meshbasic_vert:Kg,meshbasic_frag:Qg,meshlambert_vert:t0,meshlambert_frag:e0,meshmatcap_vert:n0,meshmatcap_frag:i0,meshnormal_vert:s0,meshnormal_frag:r0,meshphong_vert:o0,meshphong_frag:a0,meshphysical_vert:c0,meshphysical_frag:l0,meshtoon_vert:h0,meshtoon_frag:u0,points_vert:d0,points_frag:f0,shadow_vert:p0,shadow_frag:m0,sprite_vert:g0,sprite_frag:x0},Tt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Hn={basic:{uniforms:nn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:nn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:nn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:nn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:nn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:nn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:nn([Tt.points,Tt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:nn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:nn([Tt.common,Tt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:nn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:nn([Tt.sprite,Tt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:nn([Tt.common,Tt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:nn([Tt.lights,Tt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};Hn.physical={uniforms:nn([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var Ao={r:0,b:0,g:0},zi=new an,_0=new ae;function v0(i,t,e,n,s,r,o){let a=new Xt(0),c=r===!0?0:1,h,u,f=null,l=0,d=null;function g(E){let _=E.isScene===!0?E.background:null;return _&&_.isTexture&&(_=(E.backgroundBlurriness>0?e:t).get(_)),_}function y(E){let _=!1,v=g(E);v===null?p(a,c):v&&v.isColor&&(p(v,1),_=!0);let L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(E,_){let v=g(_);v&&(v.isCubeTexture||v.mapping===pa)?(u===void 0&&(u=new wt(new De(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:Fs(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(L,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),zi.copy(_.backgroundRotation),zi.x*=-1,zi.y*=-1,zi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(zi.y*=-1,zi.z*=-1),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(_0.makeRotationFromEuler(zi)),u.material.toneMapped=ie.getTransfer(v.colorSpace)!==pe,(f!==v||l!==v.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,f=v,l=v.version,d=i.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(h===void 0&&(h=new wt(new cn(2,2),new gn({name:"BackgroundMaterial",uniforms:Fs(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=v,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.toneMapped=ie.getTransfer(v.colorSpace)!==pe,v.matrixAutoUpdate===!0&&v.updateMatrix(),h.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||l!==v.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=v,l=v.version,d=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null))}function p(E,_){E.getRGB(Ao,ud(i)),n.buffers.color.setClear(Ao.r,Ao.g,Ao.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(E,_=1){a.set(E),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,p(a,c)},render:y,addToRenderList:m}}function y0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=l(null),r=s,o=!1;function a(M,N,q,G,j){let ot=!1,Y=f(G,q,N);r!==Y&&(r=Y,h(r.object)),ot=d(M,G,q,j),ot&&g(M,G,q,j),j!==null&&t.update(j,i.ELEMENT_ARRAY_BUFFER),(ot||o)&&(o=!1,v(M,N,q,G),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(j).buffer))}function c(){return i.createVertexArray()}function h(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function f(M,N,q){let G=q.wireframe===!0,j=n[M.id];j===void 0&&(j={},n[M.id]=j);let ot=j[N.id];ot===void 0&&(ot={},j[N.id]=ot);let Y=ot[G];return Y===void 0&&(Y=l(c()),ot[G]=Y),Y}function l(M){let N=[],q=[],G=[];for(let j=0;j<e;j++)N[j]=0,q[j]=0,G[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:q,attributeDivisors:G,object:M,attributes:{},index:null}}function d(M,N,q,G){let j=r.attributes,ot=N.attributes,Y=0,mt=q.getAttributes();for(let V in mt)if(mt[V].location>=0){let xt=j[V],_t=ot[V];if(_t===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(_t=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(_t=M.instanceColor)),xt===void 0||xt.attribute!==_t||_t&&xt.data!==_t.data)return!0;Y++}return r.attributesNum!==Y||r.index!==G}function g(M,N,q,G){let j={},ot=N.attributes,Y=0,mt=q.getAttributes();for(let V in mt)if(mt[V].location>=0){let xt=ot[V];xt===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(xt=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(xt=M.instanceColor));let _t={};_t.attribute=xt,xt&&xt.data&&(_t.data=xt.data),j[V]=_t,Y++}r.attributes=j,r.attributesNum=Y,r.index=G}function y(){let M=r.newAttributes;for(let N=0,q=M.length;N<q;N++)M[N]=0}function m(M){p(M,0)}function p(M,N){let q=r.newAttributes,G=r.enabledAttributes,j=r.attributeDivisors;q[M]=1,G[M]===0&&(i.enableVertexAttribArray(M),G[M]=1),j[M]!==N&&(i.vertexAttribDivisor(M,N),j[M]=N)}function E(){let M=r.newAttributes,N=r.enabledAttributes;for(let q=0,G=N.length;q<G;q++)N[q]!==M[q]&&(i.disableVertexAttribArray(q),N[q]=0)}function _(M,N,q,G,j,ot,Y){Y===!0?i.vertexAttribIPointer(M,N,q,j,ot):i.vertexAttribPointer(M,N,q,G,j,ot)}function v(M,N,q,G){y();let j=G.attributes,ot=q.getAttributes(),Y=N.defaultAttributeValues;for(let mt in ot){let V=ot[mt];if(V.location>=0){let ht=j[mt];if(ht===void 0&&(mt==="instanceMatrix"&&M.instanceMatrix&&(ht=M.instanceMatrix),mt==="instanceColor"&&M.instanceColor&&(ht=M.instanceColor)),ht!==void 0){let xt=ht.normalized,_t=ht.itemSize,Ot=t.get(ht);if(Ot===void 0)continue;let Wt=Ot.buffer,et=Ot.type,X=Ot.bytesPerElement,P=et===i.INT||et===i.UNSIGNED_INT||ht.gpuType===jl;if(ht.isInterleavedBufferAttribute){let O=ht.data,W=O.stride,it=ht.offset;if(O.isInstancedInterleavedBuffer){for(let pt=0;pt<V.locationSize;pt++)p(V.location+pt,O.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let pt=0;pt<V.locationSize;pt++)m(V.location+pt);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let pt=0;pt<V.locationSize;pt++)_(V.location+pt,_t/V.locationSize,et,xt,W*X,(it+_t/V.locationSize*pt)*X,P)}else{if(ht.isInstancedBufferAttribute){for(let O=0;O<V.locationSize;O++)p(V.location+O,ht.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let O=0;O<V.locationSize;O++)m(V.location+O);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let O=0;O<V.locationSize;O++)_(V.location+O,_t/V.locationSize,et,xt,_t*X,_t/V.locationSize*O*X,P)}}else if(Y!==void 0){let xt=Y[mt];if(xt!==void 0)switch(xt.length){case 2:i.vertexAttrib2fv(V.location,xt);break;case 3:i.vertexAttrib3fv(V.location,xt);break;case 4:i.vertexAttrib4fv(V.location,xt);break;default:i.vertexAttrib1fv(V.location,xt)}}}}E()}function L(){D();for(let M in n){let N=n[M];for(let q in N){let G=N[q];for(let j in G)u(G[j].object),delete G[j];delete N[q]}delete n[M]}}function R(M){if(n[M.id]===void 0)return;let N=n[M.id];for(let q in N){let G=N[q];for(let j in G)u(G[j].object),delete G[j];delete N[q]}delete n[M.id]}function C(M){for(let N in n){let q=n[N];if(q[M.id]===void 0)continue;let G=q[M.id];for(let j in G)u(G[j].object),delete G[j];delete q[M.id]}}function D(){x(),o=!0,r!==s&&(r=s,h(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:x,dispose:L,releaseStatesOfGeometry:R,releaseStatesOfProgram:C,initAttributes:y,enableAttribute:m,disableUnusedAttributes:E}}function M0(i,t,e){let n;function s(h){n=h}function r(h,u){i.drawArrays(n,h,u),e.update(u,n,1)}function o(h,u,f){f!==0&&(i.drawArraysInstanced(n,h,u,f),e.update(u,n,f))}function a(h,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,u,0,f);let d=0;for(let g=0;g<f;g++)d+=u[g];e.update(d,n,1)}function c(h,u,f,l){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<h.length;g++)o(h[g],u[g],l[g]);else{d.multiDrawArraysInstancedWEBGL(n,h,0,u,0,l,0,f);let g=0;for(let y=0;y<f;y++)g+=u[y]*l[y];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function b0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==Pn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let D=C===Gr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==ci&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Gn&&!D)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",u=c(h);u!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let f=e.logarithmicDepthBuffer===!0,l=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:f,reverseDepthBuffer:l,maxTextures:d,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:E,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:L,maxSamples:R}}function S0(i){let t=this,e=null,n=0,s=!1,r=!1,o=new si,a=new Jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,l){let d=f.length!==0||l||n!==0||s;return s=l,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,l){e=u(f,l,0)},this.setState=function(f,l,d){let g=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?u(null):h();else{let E=r?0:n,_=E*4,v=p.clippingState||null;c.value=v,v=u(g,l,_,d);for(let L=0;L!==_;++L)v[L]=e[L];p.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=E}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,l,d,g){let y=f!==null?f.length:0,m=null;if(y!==0){if(m=c.value,g!==!0||m===null){let p=d+y*4,E=l.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,v=d;_!==y;++_,v+=4)o.copy(f[_]).applyMatrix4(E,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}function E0(i){let t=new WeakMap;function e(o,a){return a===Cc?o.mapping=Ds:a===Ic&&(o.mapping=Ns),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Cc||a===Ic)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let h=new dl(c.height);return h.fromEquirectangularTexture(i,o),t.set(o,h),o.addEventListener("dispose",s),e(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Qo=class extends $o{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ws=4,mu=[.125,.215,.35,.446,.526,.582],Gi=20,lc=new Qo,gu=new Xt,hc=null,uc=0,dc=0,fc=!1,ki=(1+Math.sqrt(5))/2,ys=1/ki,xu=[new U(-ki,ys,0),new U(ki,ys,0),new U(-ys,0,ki),new U(ys,0,ki),new U(0,ki,-ys),new U(0,ki,ys),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],ta=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){hc=this._renderer.getRenderTarget(),uc=this._renderer.getActiveCubeFace(),dc=this._renderer.getActiveMipmapLevel(),fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(hc,uc,dc),this._renderer.xr.enabled=fc,t.scissorTest=!1,Ro(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ds||t.mapping===Ns?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),hc=this._renderer.getRenderTarget(),uc=this._renderer.getActiveCubeFace(),dc=this._renderer.getActiveMipmapLevel(),fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Vn,minFilter:Vn,generateMipmaps:!1,type:Gr,format:Pn,colorSpace:Vs,depthBuffer:!1},s=_u(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_u(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=T0(r)),this._blurMaterial=w0(r,t,e)}return s}_compileMaterial(t){let e=new wt(this._lodPlanes[0],t);this._renderer.compile(e,lc)}_sceneToCubeUV(t,e,n,s){let a=new $e(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,l=u.toneMapping;u.getClearColor(gu),u.toneMapping=Ri,u.autoClear=!1;let d=new ge({name:"PMREM.Background",side:ke,depthWrite:!1,depthTest:!1}),g=new wt(new De,d),y=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,y=!0):(d.color.copy(gu),y=!0);for(let p=0;p<6;p++){let E=p%3;E===0?(a.up.set(0,c[p],0),a.lookAt(h[p],0,0)):E===1?(a.up.set(0,0,c[p]),a.lookAt(0,h[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,h[p]));let _=this._cubeSize;Ro(s,E*_,p>2?_:0,_,_),u.setRenderTarget(s),y&&u.render(g,a),u.render(t,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=l,u.autoClear=f,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ds||t.mapping===Ns;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=yu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new wt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Ro(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,lc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=xu[(s-r-1)%xu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new wt(this._lodPlanes[s],h),l=h.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Gi-1),y=r/g,m=isFinite(r)?1+Math.floor(u*y):Gi;m>Gi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Gi}`);let p=[],E=0;for(let C=0;C<Gi;++C){let D=C/y,x=Math.exp(-D*D/2);p.push(x),C===0?E+=x:C<m&&(E+=2*x)}for(let C=0;C<p.length;C++)p[C]=p[C]/E;l.envMap.value=t.texture,l.samples.value=m,l.weights.value=p,l.latitudinal.value=o==="latitudinal",a&&(l.poleAxis.value=a);let{_lodMax:_}=this;l.dTheta.value=g,l.mipInt.value=_-n;let v=this._sizeLods[s],L=3*v*(s>_-ws?s-_+ws:0),R=4*(this._cubeSize-v);Ro(e,L,R,3*v,2*v),c.setRenderTarget(e),c.render(f,lc)}};function T0(i){let t=[],e=[],n=[],s=i,r=i-ws+1+mu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-ws?c=mu[o-i+ws-1]:o===0&&(c=0),n.push(c);let h=1/(a-2),u=-h,f=1+h,l=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,g=6,y=3,m=2,p=1,E=new Float32Array(y*g*d),_=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let R=0;R<d;R++){let C=R%3*2/3-1,D=R>2?0:-1,x=[C,D,0,C+2/3,D,0,C+2/3,D+1,0,C,D,0,C+2/3,D+1,0,C,D+1,0];E.set(x,y*g*R),_.set(l,m*g*R);let M=[R,R,R,R,R,R];v.set(M,p*g*R)}let L=new Ge;L.setAttribute("position",new Be(E,y)),L.setAttribute("uv",new Be(_,m)),L.setAttribute("faceIndex",new Be(v,p)),t.push(L),s>ws&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function _u(i,t,e){let n=new li(i,t,e);return n.texture.mapping=pa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ro(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function w0(i,t,e){let n=new Float32Array(Gi),s=new U(0,1,0);return new gn({name:"SphericalGaussianBlur",defines:{n:Gi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:eh(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function vu(){return new gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:eh(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function yu(){return new gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:eh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function eh(){return`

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
	`}function A0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,h=c===Cc||c===Ic,u=c===Ds||c===Ns;if(h||u){let f=t.get(a),l=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==l)return e===null&&(e=new ta(i)),f=h?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return h&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new ta(i)),f=h?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,h=6;for(let u=0;u<h;u++)a[u]!==void 0&&c++;return c===h}function r(a){let c=a.target;c.removeEventListener("dispose",r);let h=t.get(c);h!==void 0&&(t.delete(c),h.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function R0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&br("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function C0(i,t,e,n){let s={},r=new WeakMap;function o(f){let l=f.target;l.index!==null&&t.remove(l.index);for(let g in l.attributes)t.remove(l.attributes[g]);for(let g in l.morphAttributes){let y=l.morphAttributes[g];for(let m=0,p=y.length;m<p;m++)t.remove(y[m])}l.removeEventListener("dispose",o),delete s[l.id];let d=r.get(l);d&&(t.remove(d),r.delete(l)),n.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,e.memory.geometries--}function a(f,l){return s[l.id]===!0||(l.addEventListener("dispose",o),s[l.id]=!0,e.memory.geometries++),l}function c(f){let l=f.attributes;for(let g in l)t.update(l[g],i.ARRAY_BUFFER);let d=f.morphAttributes;for(let g in d){let y=d[g];for(let m=0,p=y.length;m<p;m++)t.update(y[m],i.ARRAY_BUFFER)}}function h(f){let l=[],d=f.index,g=f.attributes.position,y=0;if(d!==null){let E=d.array;y=d.version;for(let _=0,v=E.length;_<v;_+=3){let L=E[_+0],R=E[_+1],C=E[_+2];l.push(L,R,R,C,C,L)}}else if(g!==void 0){let E=g.array;y=g.version;for(let _=0,v=E.length/3-1;_<v;_+=3){let L=_+0,R=_+1,C=_+2;l.push(L,R,R,C,C,L)}}else return;let m=new(ld(l)?Jo:Zo)(l,1);m.version=y;let p=r.get(f);p&&t.remove(p),r.set(f,m)}function u(f){let l=r.get(f);if(l){let d=f.index;d!==null&&l.version<d.version&&h(f)}else h(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function I0(i,t,e){let n;function s(l){n=l}let r,o;function a(l){r=l.type,o=l.bytesPerElement}function c(l,d){i.drawElements(n,d,r,l*o),e.update(d,n,1)}function h(l,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,l*o,g),e.update(d,n,g))}function u(l,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,l,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function f(l,d,g,y){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<l.length;p++)h(l[p]/o,d[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,l,0,y,0,g);let p=0;for(let E=0;E<g;E++)p+=d[E]*y[E];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=h,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function P0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function L0(i,t,e){let n=new WeakMap,s=new Ae;function r(o,a,c){let h=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,l=n.get(a);if(l===void 0||l.count!==f){let x=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",x)};l!==void 0&&l.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],_=0;d===!0&&(_=1),g===!0&&(_=2),y===!0&&(_=3);let v=a.attributes.position.count*_,L=1;v>t.maxTextureSize&&(L=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let R=new Float32Array(v*L*4*f),C=new Yo(R,v,L,f);C.type=Gn,C.needsUpdate=!0;let D=_*4;for(let M=0;M<f;M++){let N=m[M],q=p[M],G=E[M],j=v*L*4*M;for(let ot=0;ot<N.count;ot++){let Y=ot*D;d===!0&&(s.fromBufferAttribute(N,ot),R[j+Y+0]=s.x,R[j+Y+1]=s.y,R[j+Y+2]=s.z,R[j+Y+3]=0),g===!0&&(s.fromBufferAttribute(q,ot),R[j+Y+4]=s.x,R[j+Y+5]=s.y,R[j+Y+6]=s.z,R[j+Y+7]=0),y===!0&&(s.fromBufferAttribute(G,ot),R[j+Y+8]=s.x,R[j+Y+9]=s.y,R[j+Y+10]=s.z,R[j+Y+11]=G.itemSize===4?s.w:1)}}l={count:f,texture:C,size:new yt(v,L)},n.set(a,l),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let y=0;y<h.length;y++)d+=h[y];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",l.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",l.size)}return{update:r}}function D0(i,t,e,n){let s=new WeakMap;function r(c){let h=n.render.frame,u=c.geometry,f=t.get(c,u);if(s.get(f)!==h&&(t.update(f),s.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let l=c.skeleton;s.get(l)!==h&&(l.update(),s.set(l,h))}return f}function o(){s=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}var ea=class extends on{constructor(t,e,n,s,r,o,a,c,h,u=Cs){if(u!==Cs&&u!==Os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Cs&&(n=qi),n===void 0&&u===Os&&(n=Us),super(null,s,r,o,a,c,u,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:mn,this.minFilter=c!==void 0?c:mn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},fd=new on,Mu=new ea(1,1),pd=new Yo,md=new ll,gd=new Ko,bu=[],Su=[],Eu=new Float32Array(16),Tu=new Float32Array(9),wu=new Float32Array(4);function Gs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=bu[s];if(r===void 0&&(r=new Float32Array(s),bu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ne(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ue(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ga(i,t){let e=Su[t];e===void 0&&(e=new Int32Array(t),Su[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function N0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function U0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2fv(this.addr,t),Ue(e,t)}}function O0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;i.uniform3fv(this.addr,t),Ue(e,t)}}function F0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4fv(this.addr,t),Ue(e,t)}}function B0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,n))return;wu.set(n),i.uniformMatrix2fv(this.addr,!1,wu),Ue(e,n)}}function z0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,n))return;Tu.set(n),i.uniformMatrix3fv(this.addr,!1,Tu),Ue(e,n)}}function H0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,n))return;Eu.set(n),i.uniformMatrix4fv(this.addr,!1,Eu),Ue(e,n)}}function k0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function V0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2iv(this.addr,t),Ue(e,t)}}function G0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3iv(this.addr,t),Ue(e,t)}}function W0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4iv(this.addr,t),Ue(e,t)}}function X0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function q0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2uiv(this.addr,t),Ue(e,t)}}function Y0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3uiv(this.addr,t),Ue(e,t)}}function j0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4uiv(this.addr,t),Ue(e,t)}}function Z0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Mu.compareFunction=cd,r=Mu):r=fd,e.setTexture2D(t||r,s)}function J0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||md,s)}function $0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||gd,s)}function K0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||pd,s)}function Q0(i){switch(i){case 5126:return N0;case 35664:return U0;case 35665:return O0;case 35666:return F0;case 35674:return B0;case 35675:return z0;case 35676:return H0;case 5124:case 35670:return k0;case 35667:case 35671:return V0;case 35668:case 35672:return G0;case 35669:case 35673:return W0;case 5125:return X0;case 36294:return q0;case 36295:return Y0;case 36296:return j0;case 35678:case 36198:case 36298:case 36306:case 35682:return Z0;case 35679:case 36299:case 36307:return J0;case 35680:case 36300:case 36308:case 36293:return $0;case 36289:case 36303:case 36311:case 36292:return K0}}function tx(i,t){i.uniform1fv(this.addr,t)}function ex(i,t){let e=Gs(t,this.size,2);i.uniform2fv(this.addr,e)}function nx(i,t){let e=Gs(t,this.size,3);i.uniform3fv(this.addr,e)}function ix(i,t){let e=Gs(t,this.size,4);i.uniform4fv(this.addr,e)}function sx(i,t){let e=Gs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function rx(i,t){let e=Gs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ox(i,t){let e=Gs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ax(i,t){i.uniform1iv(this.addr,t)}function cx(i,t){i.uniform2iv(this.addr,t)}function lx(i,t){i.uniform3iv(this.addr,t)}function hx(i,t){i.uniform4iv(this.addr,t)}function ux(i,t){i.uniform1uiv(this.addr,t)}function dx(i,t){i.uniform2uiv(this.addr,t)}function fx(i,t){i.uniform3uiv(this.addr,t)}function px(i,t){i.uniform4uiv(this.addr,t)}function mx(i,t,e){let n=this.cache,s=t.length,r=ga(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||fd,r[o])}function gx(i,t,e){let n=this.cache,s=t.length,r=ga(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||md,r[o])}function xx(i,t,e){let n=this.cache,s=t.length,r=ga(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||gd,r[o])}function _x(i,t,e){let n=this.cache,s=t.length,r=ga(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||pd,r[o])}function vx(i){switch(i){case 5126:return tx;case 35664:return ex;case 35665:return nx;case 35666:return ix;case 35674:return sx;case 35675:return rx;case 35676:return ox;case 5124:case 35670:return ax;case 35667:case 35671:return cx;case 35668:case 35672:return lx;case 35669:case 35673:return hx;case 5125:return ux;case 36294:return dx;case 36295:return fx;case 36296:return px;case 35678:case 36198:case 36298:case 36306:case 35682:return mx;case 35679:case 36299:case 36307:return gx;case 35680:case 36300:case 36308:case 36293:return xx;case 36289:case 36303:case 36311:case 36292:return _x}}var fl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Q0(e.type)}},pl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=vx(e.type)}},ml=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},pc=/(\w+)(\])?(\[|\.)?/g;function Au(i,t){i.seq.push(t),i.map[t.id]=t}function yx(i,t,e){let n=i.name,s=n.length;for(pc.lastIndex=0;;){let r=pc.exec(n),o=pc.lastIndex,a=r[1],c=r[2]==="]",h=r[3];if(c&&(a=a|0),h===void 0||h==="["&&o+2===s){Au(e,h===void 0?new fl(a,i,t):new pl(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new ml(a),Au(e,f)),e=f}}}var Ps=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);yx(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Ru(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Mx=37297,bx=0;function Sx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Cu=new Jt;function Ex(i){ie._getMatrix(Cu,ie.workingColorSpace,i);let t=`mat3( ${Cu.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(i)){case ma:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Iu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Sx(i.getShaderSource(t),o)}else return s}function Tx(i,t){let e=Ex(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function wx(i,t){let e;switch(t){case Kf:e="Linear";break;case Qf:e="Reinhard";break;case tp:e="Cineon";break;case fa:e="ACESFilmic";break;case np:e="AgX";break;case ip:e="Neutral";break;case ep:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Co=new U;function Ax(){ie.getLuminanceCoefficients(Co);let i=Co.x.toFixed(4),t=Co.y.toFixed(4),e=Co.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sr).join(`
`)}function Cx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ix(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Sr(i){return i!==""}function Pu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Lu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Px=/^[ \t]*#include +<([\w\d./]+)>/gm;function gl(i){return i.replace(Px,Dx)}var Lx=new Map;function Dx(i,t){let e=$t[t];if(e===void 0){let n=Lx.get(t);if(n!==void 0)e=$t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return gl(e)}var Nx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Du(i){return i.replace(Nx,Ux)}function Ux(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nu(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Ox(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Zu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===da?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ii&&(t="SHADOWMAP_TYPE_VSM"),t}function Fx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ds:case Ns:t="ENVMAP_TYPE_CUBE";break;case pa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Bx(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ns:t="ENVMAP_MODE_REFRACTION";break}return t}function zx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ju:t="ENVMAP_BLENDING_MULTIPLY";break;case Jf:t="ENVMAP_BLENDING_MIX";break;case $f:t="ENVMAP_BLENDING_ADD";break}return t}function Hx(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function kx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Ox(e),h=Fx(e),u=Bx(e),f=zx(e),l=Hx(e),d=Rx(e),g=Cx(r),y=s.createProgram(),m,p,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Sr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Sr).join(`
`),p.length>0&&(p+=`
`)):(m=[Nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sr).join(`
`),p=[Nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",l?"#define CUBEUV_TEXEL_WIDTH "+l.texelWidth:"",l?"#define CUBEUV_TEXEL_HEIGHT "+l.texelHeight:"",l?"#define CUBEUV_MAX_MIP "+l.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ri?"#define TONE_MAPPING":"",e.toneMapping!==Ri?$t.tonemapping_pars_fragment:"",e.toneMapping!==Ri?wx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,Tx("linearToOutputTexel",e.outputColorSpace),Ax(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Sr).join(`
`)),o=gl(o),o=Pu(o,e),o=Lu(o,e),a=gl(a),a=Pu(a,e),a=Lu(a,e),o=Du(o),a=Du(a),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===jh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===jh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=E+m+o,v=E+p+a,L=Ru(s,s.VERTEX_SHADER,_),R=Ru(s,s.FRAGMENT_SHADER,v);s.attachShader(y,L),s.attachShader(y,R),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function C(N){if(i.debug.checkShaderErrors){let q=s.getProgramInfoLog(y).trim(),G=s.getShaderInfoLog(L).trim(),j=s.getShaderInfoLog(R).trim(),ot=!0,Y=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(ot=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,L,R);else{let mt=Iu(s,L,"vertex"),V=Iu(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+q+`
`+mt+`
`+V)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(G===""||j==="")&&(Y=!1);Y&&(N.diagnostics={runnable:ot,programLog:q,vertexShader:{log:G,prefix:m},fragmentShader:{log:j,prefix:p}})}s.deleteShader(L),s.deleteShader(R),D=new Ps(s,y),x=Ix(s,y)}let D;this.getUniforms=function(){return D===void 0&&C(this),D};let x;this.getAttributes=function(){return x===void 0&&C(this),x};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(y,Mx)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=bx++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=L,this.fragmentShader=R,this}var Vx=0,xl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new _l(t),e.set(t,n)),n}},_l=class{constructor(t){this.id=Vx++,this.code=t,this.usedTimes=0}};function Gx(i,t,e,n,s,r,o){let a=new jo,c=new xl,h=new Set,u=[],f=s.logarithmicDepthBuffer,l=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(x){return h.add(x),x===0?"uv":`uv${x}`}function m(x,M,N,q,G){let j=q.fog,ot=G.geometry,Y=x.isMeshStandardMaterial?q.environment:null,mt=(x.isMeshStandardMaterial?e:t).get(x.envMap||Y),V=mt&&mt.mapping===pa?mt.image.height:null,ht=g[x.type];x.precision!==null&&(d=s.getMaxPrecision(x.precision),d!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));let xt=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,_t=xt!==void 0?xt.length:0,Ot=0;ot.morphAttributes.position!==void 0&&(Ot=1),ot.morphAttributes.normal!==void 0&&(Ot=2),ot.morphAttributes.color!==void 0&&(Ot=3);let Wt,et,X,P;if(ht){let he=Hn[ht];Wt=he.vertexShader,et=he.fragmentShader}else Wt=x.vertexShader,et=x.fragmentShader,c.update(x),X=c.getVertexShaderID(x),P=c.getFragmentShaderID(x);let O=i.getRenderTarget(),W=i.state.buffers.depth.getReversed(),it=G.isInstancedMesh===!0,pt=G.isBatchedMesh===!0,Mt=!!x.map,Q=!!x.matcap,K=!!mt,I=!!x.aoMap,st=!!x.lightMap,$=!!x.bumpMap,w=!!x.normalMap,k=!!x.displacementMap,ut=!!x.emissiveMap,lt=!!x.metalnessMap,A=!!x.roughnessMap,b=x.anisotropy>0,B=x.clearcoat>0,tt=x.dispersion>0,dt=x.iridescence>0,rt=x.sheen>0,Ut=x.transmission>0,Et=b&&!!x.anisotropyMap,At=B&&!!x.clearcoatMap,Yt=B&&!!x.clearcoatNormalMap,gt=B&&!!x.clearcoatRoughnessMap,Dt=dt&&!!x.iridescenceMap,Vt=dt&&!!x.iridescenceThicknessMap,Ft=rt&&!!x.sheenColorMap,Lt=rt&&!!x.sheenRoughnessMap,Kt=!!x.specularMap,qt=!!x.specularColorMap,fe=!!x.specularIntensityMap,F=Ut&&!!x.transmissionMap,Rt=Ut&&!!x.thicknessMap,nt=!!x.gradientMap,ft=!!x.alphaMap,Pt=x.alphaTest>0,Ct=!!x.alphaHash,jt=!!x.extensions,we=Ri;x.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(we=i.toneMapping);let Ye={shaderID:ht,shaderType:x.type,shaderName:x.name,vertexShader:Wt,fragmentShader:et,defines:x.defines,customVertexShaderID:X,customFragmentShaderID:P,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:pt,batchingColor:pt&&G._colorsTexture!==null,instancing:it,instancingColor:it&&G.instanceColor!==null,instancingMorph:it&&G.morphTexture!==null,supportsVertexTextures:l,outputColorSpace:O===null?i.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Vs,alphaToCoverage:!!x.alphaToCoverage,map:Mt,matcap:Q,envMap:K,envMapMode:K&&mt.mapping,envMapCubeUVHeight:V,aoMap:I,lightMap:st,bumpMap:$,normalMap:w,displacementMap:l&&k,emissiveMap:ut,normalMapObjectSpace:w&&x.normalMapType===ap,normalMapTangentSpace:w&&x.normalMapType===ad,metalnessMap:lt,roughnessMap:A,anisotropy:b,anisotropyMap:Et,clearcoat:B,clearcoatMap:At,clearcoatNormalMap:Yt,clearcoatRoughnessMap:gt,dispersion:tt,iridescence:dt,iridescenceMap:Dt,iridescenceThicknessMap:Vt,sheen:rt,sheenColorMap:Ft,sheenRoughnessMap:Lt,specularMap:Kt,specularColorMap:qt,specularIntensityMap:fe,transmission:Ut,transmissionMap:F,thicknessMap:Rt,gradientMap:nt,opaque:x.transparent===!1&&x.blending===Rs&&x.alphaToCoverage===!1,alphaMap:ft,alphaTest:Pt,alphaHash:Ct,combine:x.combine,mapUv:Mt&&y(x.map.channel),aoMapUv:I&&y(x.aoMap.channel),lightMapUv:st&&y(x.lightMap.channel),bumpMapUv:$&&y(x.bumpMap.channel),normalMapUv:w&&y(x.normalMap.channel),displacementMapUv:k&&y(x.displacementMap.channel),emissiveMapUv:ut&&y(x.emissiveMap.channel),metalnessMapUv:lt&&y(x.metalnessMap.channel),roughnessMapUv:A&&y(x.roughnessMap.channel),anisotropyMapUv:Et&&y(x.anisotropyMap.channel),clearcoatMapUv:At&&y(x.clearcoatMap.channel),clearcoatNormalMapUv:Yt&&y(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:gt&&y(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&y(x.iridescenceMap.channel),iridescenceThicknessMapUv:Vt&&y(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&y(x.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&y(x.sheenRoughnessMap.channel),specularMapUv:Kt&&y(x.specularMap.channel),specularColorMapUv:qt&&y(x.specularColorMap.channel),specularIntensityMapUv:fe&&y(x.specularIntensityMap.channel),transmissionMapUv:F&&y(x.transmissionMap.channel),thicknessMapUv:Rt&&y(x.thicknessMap.channel),alphaMapUv:ft&&y(x.alphaMap.channel),vertexTangents:!!ot.attributes.tangent&&(w||b),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!ot.attributes.uv&&(Mt||ft),fog:!!j,useFog:x.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:W,skinning:G.isSkinnedMesh===!0,morphTargets:ot.morphAttributes.position!==void 0,morphNormals:ot.morphAttributes.normal!==void 0,morphColors:ot.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:Ot,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:we,decodeVideoTexture:Mt&&x.map.isVideoTexture===!0&&ie.getTransfer(x.map.colorSpace)===pe,decodeVideoTextureEmissive:ut&&x.emissiveMap.isVideoTexture===!0&&ie.getTransfer(x.emissiveMap.colorSpace)===pe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Pe,flipSided:x.side===ke,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:jt&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&x.extensions.multiDraw===!0||pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ye.vertexUv1s=h.has(1),Ye.vertexUv2s=h.has(2),Ye.vertexUv3s=h.has(3),h.clear(),Ye}function p(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let N in x.defines)M.push(N),M.push(x.defines[N]);return x.isRawShaderMaterial===!1&&(E(M,x),_(M,x),M.push(i.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function E(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapCubeUVHeight),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.morphAttributeCount),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function _(x,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),x.push(a.mask)}function v(x){let M=g[x.type],N;if(M){let q=Hn[M];N=Dp.clone(q.uniforms)}else N=x.uniforms;return N}function L(x,M){let N;for(let q=0,G=u.length;q<G;q++){let j=u[q];if(j.cacheKey===M){N=j,++N.usedTimes;break}}return N===void 0&&(N=new kx(i,M,x,r),u.push(N)),N}function R(x){if(--x.usedTimes===0){let M=u.indexOf(x);u[M]=u[u.length-1],u.pop(),x.destroy()}}function C(x){c.remove(x)}function D(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:L,releaseProgram:R,releaseShaderCache:C,programs:u,dispose:D}}function Wx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Xx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Uu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ou(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,l,d,g,y,m){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:l,material:d,groupOrder:g,renderOrder:f.renderOrder,z:y,group:m},i[t]=p):(p.id=f.id,p.object=f,p.geometry=l,p.material=d,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=y,p.group=m),t++,p}function a(f,l,d,g,y,m){let p=o(f,l,d,g,y,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(f,l,d,g,y,m){let p=o(f,l,d,g,y,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function h(f,l){e.length>1&&e.sort(f||Xx),n.length>1&&n.sort(l||Uu),s.length>1&&s.sort(l||Uu)}function u(){for(let f=t,l=i.length;f<l;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:h}}function qx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Ou,i.set(n,[o])):s>=r.length?(o=new Ou,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Yx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Xt};break;case"SpotLight":e={position:new U,direction:new U,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function jx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Zx=0;function Jx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function $x(i){let t=new Yx,e=jx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new U);let s=new U,r=new ae,o=new ae;function a(h){let u=0,f=0,l=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let d=0,g=0,y=0,m=0,p=0,E=0,_=0,v=0,L=0,R=0,C=0;h.sort(Jx);for(let x=0,M=h.length;x<M;x++){let N=h[x],q=N.color,G=N.intensity,j=N.distance,ot=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)u+=q.r*G,f+=q.g*G,l+=q.b*G;else if(N.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(N.sh.coefficients[Y],G);C++}else if(N.isDirectionalLight){let Y=t.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let mt=N.shadow,V=e.get(N);V.shadowIntensity=mt.intensity,V.shadowBias=mt.bias,V.shadowNormalBias=mt.normalBias,V.shadowRadius=mt.radius,V.shadowMapSize=mt.mapSize,n.directionalShadow[d]=V,n.directionalShadowMap[d]=ot,n.directionalShadowMatrix[d]=N.shadow.matrix,E++}n.directional[d]=Y,d++}else if(N.isSpotLight){let Y=t.get(N);Y.position.setFromMatrixPosition(N.matrixWorld),Y.color.copy(q).multiplyScalar(G),Y.distance=j,Y.coneCos=Math.cos(N.angle),Y.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Y.decay=N.decay,n.spot[y]=Y;let mt=N.shadow;if(N.map&&(n.spotLightMap[L]=N.map,L++,mt.updateMatrices(N),N.castShadow&&R++),n.spotLightMatrix[y]=mt.matrix,N.castShadow){let V=e.get(N);V.shadowIntensity=mt.intensity,V.shadowBias=mt.bias,V.shadowNormalBias=mt.normalBias,V.shadowRadius=mt.radius,V.shadowMapSize=mt.mapSize,n.spotShadow[y]=V,n.spotShadowMap[y]=ot,v++}y++}else if(N.isRectAreaLight){let Y=t.get(N);Y.color.copy(q).multiplyScalar(G),Y.halfWidth.set(N.width*.5,0,0),Y.halfHeight.set(0,N.height*.5,0),n.rectArea[m]=Y,m++}else if(N.isPointLight){let Y=t.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),Y.distance=N.distance,Y.decay=N.decay,N.castShadow){let mt=N.shadow,V=e.get(N);V.shadowIntensity=mt.intensity,V.shadowBias=mt.bias,V.shadowNormalBias=mt.normalBias,V.shadowRadius=mt.radius,V.shadowMapSize=mt.mapSize,V.shadowCameraNear=mt.camera.near,V.shadowCameraFar=mt.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=ot,n.pointShadowMatrix[g]=N.shadow.matrix,_++}n.point[g]=Y,g++}else if(N.isHemisphereLight){let Y=t.get(N);Y.skyColor.copy(N.color).multiplyScalar(G),Y.groundColor.copy(N.groundColor).multiplyScalar(G),n.hemi[p]=Y,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=l;let D=n.hash;(D.directionalLength!==d||D.pointLength!==g||D.spotLength!==y||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==E||D.numPointShadows!==_||D.numSpotShadows!==v||D.numSpotMaps!==L||D.numLightProbes!==C)&&(n.directional.length=d,n.spot.length=y,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+L-R,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=C,D.directionalLength=d,D.pointLength=g,D.spotLength=y,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=E,D.numPointShadows=_,D.numSpotShadows=v,D.numSpotMaps=L,D.numLightProbes=C,n.version=Zx++)}function c(h,u){let f=0,l=0,d=0,g=0,y=0,m=u.matrixWorldInverse;for(let p=0,E=h.length;p<E;p++){let _=h[p];if(_.isDirectionalLight){let v=n.directional[f];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(_.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(_.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let v=n.point[l];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),l++}else if(_.isHemisphereLight){let v=n.hemi[y];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),y++}}}return{setup:a,setupView:c,state:n}}function Fu(i){let t=new $x(i),e=[],n=[];function s(u){h.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Kx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Fu(i),t.set(s,[a])):r>=o.length?(a=new Fu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var vl=class extends Pi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=rp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},yl=class extends Pi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Qx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t_=`uniform sampler2D shadow_pass;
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
}`;function e_(i,t,e){let n=new Ir,s=new yt,r=new yt,o=new Ae,a=new vl({depthPacking:op}),c=new yl,h={},u=e.maxTextureSize,f={[Ci]:ke,[ke]:Ci,[Pe]:Pe},l=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:Qx,fragmentShader:t_}),d=l.clone();d.defines.HORIZONTAL_PASS=1;let g=new Ge;g.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new wt(g,l),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zu;let p=this.type;this.render=function(R,C,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let x=i.getRenderTarget(),M=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),q=i.state;q.setBlending(Ai),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let G=p!==ii&&this.type===ii,j=p===ii&&this.type!==ii;for(let ot=0,Y=R.length;ot<Y;ot++){let mt=R[ot],V=mt.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",mt,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let ht=V.getFrameExtents();if(s.multiply(ht),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ht.x),s.x=r.x*ht.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ht.y),s.y=r.y*ht.y,V.mapSize.y=r.y)),V.map===null||G===!0||j===!0){let _t=this.type!==ii?{minFilter:mn,magFilter:mn}:{};V.map!==null&&V.map.dispose(),V.map=new li(s.x,s.y,_t),V.map.texture.name=mt.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let xt=V.getViewportCount();for(let _t=0;_t<xt;_t++){let Ot=V.getViewport(_t);o.set(r.x*Ot.x,r.y*Ot.y,r.x*Ot.z,r.y*Ot.w),q.viewport(o),V.updateMatrices(mt,_t),n=V.getFrustum(),v(C,D,V.camera,mt,this.type)}V.isPointLightShadow!==!0&&this.type===ii&&E(V,D),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(x,M,N)};function E(R,C){let D=t.update(y);l.defines.VSM_SAMPLES!==R.blurSamples&&(l.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,l.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new li(s.x,s.y)),l.uniforms.shadow_pass.value=R.map.texture,l.uniforms.resolution.value=R.mapSize,l.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(C,null,D,l,y,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(C,null,D,d,y,null)}function _(R,C,D,x){let M=null,N=D.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(N!==void 0)M=N;else if(M=D.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let q=M.uuid,G=C.uuid,j=h[q];j===void 0&&(j={},h[q]=j);let ot=j[G];ot===void 0&&(ot=M.clone(),j[G]=ot,C.addEventListener("dispose",L)),M=ot}if(M.visible=C.visible,M.wireframe=C.wireframe,x===ii?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:f[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,D.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let q=i.properties.get(M);q.light=D}return M}function v(R,C,D,x,M){if(R.visible===!1)return;if(R.layers.test(C.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&M===ii)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,R.matrixWorld);let G=t.update(R),j=R.material;if(Array.isArray(j)){let ot=G.groups;for(let Y=0,mt=ot.length;Y<mt;Y++){let V=ot[Y],ht=j[V.materialIndex];if(ht&&ht.visible){let xt=_(R,ht,x,M);R.onBeforeShadow(i,R,C,D,G,xt,V),i.renderBufferDirect(D,null,G,xt,R,V),R.onAfterShadow(i,R,C,D,G,xt,V)}}}else if(j.visible){let ot=_(R,j,x,M);R.onBeforeShadow(i,R,C,D,G,ot,null),i.renderBufferDirect(D,null,G,ot,R,null),R.onAfterShadow(i,R,C,D,G,ot,null)}}let q=R.children;for(let G=0,j=q.length;G<j;G++)v(q[G],C,D,x,M)}function L(R){R.target.removeEventListener("dispose",L);for(let D in h){let x=h[D],M=R.target.uuid;M in x&&(x[M].dispose(),delete x[M])}}}var n_={[bc]:Sc,[Ec]:Ac,[Tc]:Rc,[Ls]:wc,[Sc]:bc,[Ac]:Ec,[Rc]:Tc,[wc]:Ls};function i_(i,t){function e(){let F=!1,Rt=new Ae,nt=null,ft=new Ae(0,0,0,0);return{setMask:function(Pt){nt!==Pt&&!F&&(i.colorMask(Pt,Pt,Pt,Pt),nt=Pt)},setLocked:function(Pt){F=Pt},setClear:function(Pt,Ct,jt,we,Ye){Ye===!0&&(Pt*=we,Ct*=we,jt*=we),Rt.set(Pt,Ct,jt,we),ft.equals(Rt)===!1&&(i.clearColor(Pt,Ct,jt,we),ft.copy(Rt))},reset:function(){F=!1,nt=null,ft.set(-1,0,0,0)}}}function n(){let F=!1,Rt=!1,nt=null,ft=null,Pt=null;return{setReversed:function(Ct){if(Rt!==Ct){let jt=t.get("EXT_clip_control");Rt?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT);let we=Pt;Pt=null,this.setClear(we)}Rt=Ct},getReversed:function(){return Rt},setTest:function(Ct){Ct?O(i.DEPTH_TEST):W(i.DEPTH_TEST)},setMask:function(Ct){nt!==Ct&&!F&&(i.depthMask(Ct),nt=Ct)},setFunc:function(Ct){if(Rt&&(Ct=n_[Ct]),ft!==Ct){switch(Ct){case bc:i.depthFunc(i.NEVER);break;case Sc:i.depthFunc(i.ALWAYS);break;case Ec:i.depthFunc(i.LESS);break;case Ls:i.depthFunc(i.LEQUAL);break;case Tc:i.depthFunc(i.EQUAL);break;case wc:i.depthFunc(i.GEQUAL);break;case Ac:i.depthFunc(i.GREATER);break;case Rc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ft=Ct}},setLocked:function(Ct){F=Ct},setClear:function(Ct){Pt!==Ct&&(Rt&&(Ct=1-Ct),i.clearDepth(Ct),Pt=Ct)},reset:function(){F=!1,nt=null,ft=null,Pt=null,Rt=!1}}}function s(){let F=!1,Rt=null,nt=null,ft=null,Pt=null,Ct=null,jt=null,we=null,Ye=null;return{setTest:function(he){F||(he?O(i.STENCIL_TEST):W(i.STENCIL_TEST))},setMask:function(he){Rt!==he&&!F&&(i.stencilMask(he),Rt=he)},setFunc:function(he,wn,Jn){(nt!==he||ft!==wn||Pt!==Jn)&&(i.stencilFunc(he,wn,Jn),nt=he,ft=wn,Pt=Jn)},setOp:function(he,wn,Jn){(Ct!==he||jt!==wn||we!==Jn)&&(i.stencilOp(he,wn,Jn),Ct=he,jt=wn,we=Jn)},setLocked:function(he){F=he},setClear:function(he){Ye!==he&&(i.clearStencil(he),Ye=he)},reset:function(){F=!1,Rt=null,nt=null,ft=null,Pt=null,Ct=null,jt=null,we=null,Ye=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,h=new WeakMap,u={},f={},l=new WeakMap,d=[],g=null,y=!1,m=null,p=null,E=null,_=null,v=null,L=null,R=null,C=new Xt(0,0,0),D=0,x=!1,M=null,N=null,q=null,G=null,j=null,ot=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,mt=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(mt=parseFloat(/^WebGL (\d)/.exec(V)[1]),Y=mt>=1):V.indexOf("OpenGL ES")!==-1&&(mt=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),Y=mt>=2);let ht=null,xt={},_t=i.getParameter(i.SCISSOR_BOX),Ot=i.getParameter(i.VIEWPORT),Wt=new Ae().fromArray(_t),et=new Ae().fromArray(Ot);function X(F,Rt,nt,ft){let Pt=new Uint8Array(4),Ct=i.createTexture();i.bindTexture(F,Ct),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let jt=0;jt<nt;jt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(Rt,0,i.RGBA,1,1,ft,0,i.RGBA,i.UNSIGNED_BYTE,Pt):i.texImage2D(Rt+jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pt);return Ct}let P={};P[i.TEXTURE_2D]=X(i.TEXTURE_2D,i.TEXTURE_2D,1),P[i.TEXTURE_CUBE_MAP]=X(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),P[i.TEXTURE_2D_ARRAY]=X(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),P[i.TEXTURE_3D]=X(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),O(i.DEPTH_TEST),o.setFunc(Ls),$(!1),w(Hh),O(i.CULL_FACE),I(Ai);function O(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function W(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function it(F,Rt){return f[F]!==Rt?(i.bindFramebuffer(F,Rt),f[F]=Rt,F===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Rt),F===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Rt),!0):!1}function pt(F,Rt){let nt=d,ft=!1;if(F){nt=l.get(Rt),nt===void 0&&(nt=[],l.set(Rt,nt));let Pt=F.textures;if(nt.length!==Pt.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let Ct=0,jt=Pt.length;Ct<jt;Ct++)nt[Ct]=i.COLOR_ATTACHMENT0+Ct;nt.length=Pt.length,ft=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,ft=!0);ft&&i.drawBuffers(nt)}function Mt(F){return g!==F?(i.useProgram(F),g=F,!0):!1}let Q={[Vi]:i.FUNC_ADD,[Df]:i.FUNC_SUBTRACT,[Nf]:i.FUNC_REVERSE_SUBTRACT};Q[Uf]=i.MIN,Q[Of]=i.MAX;let K={[Ff]:i.ZERO,[Bf]:i.ONE,[zf]:i.SRC_COLOR,[yc]:i.SRC_ALPHA,[Xf]:i.SRC_ALPHA_SATURATE,[Gf]:i.DST_COLOR,[kf]:i.DST_ALPHA,[Hf]:i.ONE_MINUS_SRC_COLOR,[Mc]:i.ONE_MINUS_SRC_ALPHA,[Wf]:i.ONE_MINUS_DST_COLOR,[Vf]:i.ONE_MINUS_DST_ALPHA,[qf]:i.CONSTANT_COLOR,[Yf]:i.ONE_MINUS_CONSTANT_COLOR,[jf]:i.CONSTANT_ALPHA,[Zf]:i.ONE_MINUS_CONSTANT_ALPHA};function I(F,Rt,nt,ft,Pt,Ct,jt,we,Ye,he){if(F===Ai){y===!0&&(W(i.BLEND),y=!1);return}if(y===!1&&(O(i.BLEND),y=!0),F!==Lf){if(F!==m||he!==x){if((p!==Vi||v!==Vi)&&(i.blendEquation(i.FUNC_ADD),p=Vi,v=Vi),he)switch(F){case Rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kh:i.blendFunc(i.ONE,i.ONE);break;case Vh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kh:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Vh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}E=null,_=null,L=null,R=null,C.set(0,0,0),D=0,m=F,x=he}return}Pt=Pt||Rt,Ct=Ct||nt,jt=jt||ft,(Rt!==p||Pt!==v)&&(i.blendEquationSeparate(Q[Rt],Q[Pt]),p=Rt,v=Pt),(nt!==E||ft!==_||Ct!==L||jt!==R)&&(i.blendFuncSeparate(K[nt],K[ft],K[Ct],K[jt]),E=nt,_=ft,L=Ct,R=jt),(we.equals(C)===!1||Ye!==D)&&(i.blendColor(we.r,we.g,we.b,Ye),C.copy(we),D=Ye),m=F,x=!1}function st(F,Rt){F.side===Pe?W(i.CULL_FACE):O(i.CULL_FACE);let nt=F.side===ke;Rt&&(nt=!nt),$(nt),F.blending===Rs&&F.transparent===!1?I(Ai):I(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let ft=F.stencilWrite;a.setTest(ft),ft&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ut(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?O(i.SAMPLE_ALPHA_TO_COVERAGE):W(i.SAMPLE_ALPHA_TO_COVERAGE)}function $(F){M!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),M=F)}function w(F){F!==If?(O(i.CULL_FACE),F!==N&&(F===Hh?i.cullFace(i.BACK):F===Pf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):W(i.CULL_FACE),N=F}function k(F){F!==q&&(Y&&i.lineWidth(F),q=F)}function ut(F,Rt,nt){F?(O(i.POLYGON_OFFSET_FILL),(G!==Rt||j!==nt)&&(i.polygonOffset(Rt,nt),G=Rt,j=nt)):W(i.POLYGON_OFFSET_FILL)}function lt(F){F?O(i.SCISSOR_TEST):W(i.SCISSOR_TEST)}function A(F){F===void 0&&(F=i.TEXTURE0+ot-1),ht!==F&&(i.activeTexture(F),ht=F)}function b(F,Rt,nt){nt===void 0&&(ht===null?nt=i.TEXTURE0+ot-1:nt=ht);let ft=xt[nt];ft===void 0&&(ft={type:void 0,texture:void 0},xt[nt]=ft),(ft.type!==F||ft.texture!==Rt)&&(ht!==nt&&(i.activeTexture(nt),ht=nt),i.bindTexture(F,Rt||P[F]),ft.type=F,ft.texture=Rt)}function B(){let F=xt[ht];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function tt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function dt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function rt(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ut(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Et(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function At(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Yt(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function gt(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Dt(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Vt(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ft(F){Wt.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Wt.copy(F))}function Lt(F){et.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),et.copy(F))}function Kt(F,Rt){let nt=h.get(Rt);nt===void 0&&(nt=new WeakMap,h.set(Rt,nt));let ft=nt.get(F);ft===void 0&&(ft=i.getUniformBlockIndex(Rt,F.name),nt.set(F,ft))}function qt(F,Rt){let ft=h.get(Rt).get(F);c.get(Rt)!==ft&&(i.uniformBlockBinding(Rt,ft,F.__bindingPointIndex),c.set(Rt,ft))}function fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ht=null,xt={},f={},l=new WeakMap,d=[],g=null,y=!1,m=null,p=null,E=null,_=null,v=null,L=null,R=null,C=new Xt(0,0,0),D=0,x=!1,M=null,N=null,q=null,G=null,j=null,Wt.set(0,0,i.canvas.width,i.canvas.height),et.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:O,disable:W,bindFramebuffer:it,drawBuffers:pt,useProgram:Mt,setBlending:I,setMaterial:st,setFlipSided:$,setCullFace:w,setLineWidth:k,setPolygonOffset:ut,setScissorTest:lt,activeTexture:A,bindTexture:b,unbindTexture:B,compressedTexImage2D:tt,compressedTexImage3D:dt,texImage2D:Dt,texImage3D:Vt,updateUBOMapping:Kt,uniformBlockBinding:qt,texStorage2D:Yt,texStorage3D:gt,texSubImage2D:rt,texSubImage3D:Ut,compressedTexSubImage2D:Et,compressedTexSubImage3D:At,scissor:Ft,viewport:Lt,reset:fe}}function Bu(i,t,e,n){let s=s_(n);switch(e){case ed:return i*t;case id:return i*t;case sd:return i*t*2;case $l:return i*t/s.components*s.byteLength;case Kl:return i*t/s.components*s.byteLength;case rd:return i*t*2/s.components*s.byteLength;case Ql:return i*t*2/s.components*s.byteLength;case nd:return i*t*3/s.components*s.byteLength;case Pn:return i*t*4/s.components*s.byteLength;case th:return i*t*4/s.components*s.byteLength;case Bo:case zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ho:case ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dc:case Uc:return Math.max(i,16)*Math.max(t,8)/4;case Lc:case Nc:return Math.max(i,8)*Math.max(t,8)/2;case Oc:case Fc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Bc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Hc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case kc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Vc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Gc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Wc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Xc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case qc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Yc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case jc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Zc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Jc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case $c:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Kc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Vo:case Qc:case tl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case od:case el:return Math.ceil(i/4)*Math.ceil(t/4)*8;case nl:case il:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function s_(i){switch(i){case ci:case Ku:return{byteLength:1,components:1};case Cr:case Qu:case Gr:return{byteLength:2,components:1};case Zl:case Jl:return{byteLength:2,components:4};case qi:case jl:case Gn:return{byteLength:4,components:1};case td:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function r_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new yt,u=new WeakMap,f,l=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,b){return d?new OffscreenCanvas(A,b):Xo("canvas")}function y(A,b,B){let tt=1,dt=lt(A);if((dt.width>B||dt.height>B)&&(tt=B/Math.max(dt.width,dt.height)),tt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let rt=Math.floor(tt*dt.width),Ut=Math.floor(tt*dt.height);f===void 0&&(f=g(rt,Ut));let Et=b?g(rt,Ut):f;return Et.width=rt,Et.height=Ut,Et.getContext("2d").drawImage(A,0,0,rt,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+rt+"x"+Ut+")."),Et}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){i.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(A,b,B,tt,dt=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let rt=b;if(b===i.RED&&(B===i.FLOAT&&(rt=i.R32F),B===i.HALF_FLOAT&&(rt=i.R16F),B===i.UNSIGNED_BYTE&&(rt=i.R8)),b===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(rt=i.R8UI),B===i.UNSIGNED_SHORT&&(rt=i.R16UI),B===i.UNSIGNED_INT&&(rt=i.R32UI),B===i.BYTE&&(rt=i.R8I),B===i.SHORT&&(rt=i.R16I),B===i.INT&&(rt=i.R32I)),b===i.RG&&(B===i.FLOAT&&(rt=i.RG32F),B===i.HALF_FLOAT&&(rt=i.RG16F),B===i.UNSIGNED_BYTE&&(rt=i.RG8)),b===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(rt=i.RG8UI),B===i.UNSIGNED_SHORT&&(rt=i.RG16UI),B===i.UNSIGNED_INT&&(rt=i.RG32UI),B===i.BYTE&&(rt=i.RG8I),B===i.SHORT&&(rt=i.RG16I),B===i.INT&&(rt=i.RG32I)),b===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(rt=i.RGB8UI),B===i.UNSIGNED_SHORT&&(rt=i.RGB16UI),B===i.UNSIGNED_INT&&(rt=i.RGB32UI),B===i.BYTE&&(rt=i.RGB8I),B===i.SHORT&&(rt=i.RGB16I),B===i.INT&&(rt=i.RGB32I)),b===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(rt=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(rt=i.RGBA16UI),B===i.UNSIGNED_INT&&(rt=i.RGBA32UI),B===i.BYTE&&(rt=i.RGBA8I),B===i.SHORT&&(rt=i.RGBA16I),B===i.INT&&(rt=i.RGBA32I)),b===i.RGB&&B===i.UNSIGNED_INT_5_9_9_9_REV&&(rt=i.RGB9_E5),b===i.RGBA){let Ut=dt?ma:ie.getTransfer(tt);B===i.FLOAT&&(rt=i.RGBA32F),B===i.HALF_FLOAT&&(rt=i.RGBA16F),B===i.UNSIGNED_BYTE&&(rt=Ut===pe?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function v(A,b){let B;return A?b===null||b===qi||b===Us?B=i.DEPTH24_STENCIL8:b===Gn?B=i.DEPTH32F_STENCIL8:b===Cr&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===qi||b===Us?B=i.DEPTH_COMPONENT24:b===Gn?B=i.DEPTH_COMPONENT32F:b===Cr&&(B=i.DEPTH_COMPONENT16),B}function L(A,b){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==mn&&A.minFilter!==Vn?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function R(A){let b=A.target;b.removeEventListener("dispose",R),D(b),b.isVideoTexture&&u.delete(b)}function C(A){let b=A.target;b.removeEventListener("dispose",C),M(b)}function D(A){let b=n.get(A);if(b.__webglInit===void 0)return;let B=A.source,tt=l.get(B);if(tt){let dt=tt[b.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&x(A),Object.keys(tt).length===0&&l.delete(B)}n.remove(A)}function x(A){let b=n.get(A);i.deleteTexture(b.__webglTexture);let B=A.source,tt=l.get(B);delete tt[b.__cacheKey],o.memory.textures--}function M(A){let b=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(b.__webglFramebuffer[tt]))for(let dt=0;dt<b.__webglFramebuffer[tt].length;dt++)i.deleteFramebuffer(b.__webglFramebuffer[tt][dt]);else i.deleteFramebuffer(b.__webglFramebuffer[tt]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[tt])}else{if(Array.isArray(b.__webglFramebuffer))for(let tt=0;tt<b.__webglFramebuffer.length;tt++)i.deleteFramebuffer(b.__webglFramebuffer[tt]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let tt=0;tt<b.__webglColorRenderbuffer.length;tt++)b.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[tt]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let B=A.textures;for(let tt=0,dt=B.length;tt<dt;tt++){let rt=n.get(B[tt]);rt.__webglTexture&&(i.deleteTexture(rt.__webglTexture),o.memory.textures--),n.remove(B[tt])}n.remove(A)}let N=0;function q(){N=0}function G(){let A=N;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),N+=1,A}function j(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function ot(A,b){let B=n.get(A);if(A.isVideoTexture&&k(A),A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){let tt=A.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(B,A,b);return}}e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+b)}function Y(A,b){let B=n.get(A);if(A.version>0&&B.__version!==A.version){et(B,A,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+b)}function mt(A,b){let B=n.get(A);if(A.version>0&&B.__version!==A.version){et(B,A,b);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+b)}function V(A,b){let B=n.get(A);if(A.version>0&&B.__version!==A.version){X(B,A,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+b)}let ht={[Rr]:i.REPEAT,[Wi]:i.CLAMP_TO_EDGE,[Pc]:i.MIRRORED_REPEAT},xt={[mn]:i.NEAREST,[sp]:i.NEAREST_MIPMAP_NEAREST,[co]:i.NEAREST_MIPMAP_LINEAR,[Vn]:i.LINEAR,[za]:i.LINEAR_MIPMAP_NEAREST,[Xi]:i.LINEAR_MIPMAP_LINEAR},_t={[cp]:i.NEVER,[pp]:i.ALWAYS,[lp]:i.LESS,[cd]:i.LEQUAL,[hp]:i.EQUAL,[fp]:i.GEQUAL,[up]:i.GREATER,[dp]:i.NOTEQUAL};function Ot(A,b){if(b.type===Gn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Vn||b.magFilter===za||b.magFilter===co||b.magFilter===Xi||b.minFilter===Vn||b.minFilter===za||b.minFilter===co||b.minFilter===Xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,ht[b.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,ht[b.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,ht[b.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,xt[b.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,xt[b.minFilter]),b.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,_t[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===mn||b.minFilter!==co&&b.minFilter!==Xi||b.type===Gn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Wt(A,b){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",R));let tt=b.source,dt=l.get(tt);dt===void 0&&(dt={},l.set(tt,dt));let rt=j(b);if(rt!==A.__cacheKey){dt[rt]===void 0&&(dt[rt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,B=!0),dt[rt].usedTimes++;let Ut=dt[A.__cacheKey];Ut!==void 0&&(dt[A.__cacheKey].usedTimes--,Ut.usedTimes===0&&x(b)),A.__cacheKey=rt,A.__webglTexture=dt[rt].texture}return B}function et(A,b,B){let tt=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(tt=i.TEXTURE_3D);let dt=Wt(A,b),rt=b.source;e.bindTexture(tt,A.__webglTexture,i.TEXTURE0+B);let Ut=n.get(rt);if(rt.version!==Ut.__version||dt===!0){e.activeTexture(i.TEXTURE0+B);let Et=ie.getPrimaries(ie.workingColorSpace),At=b.colorSpace===Ti?null:ie.getPrimaries(b.colorSpace),Yt=b.colorSpace===Ti||Et===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let gt=y(b.image,!1,s.maxTextureSize);gt=ut(b,gt);let Dt=r.convert(b.format,b.colorSpace),Vt=r.convert(b.type),Ft=_(b.internalFormat,Dt,Vt,b.colorSpace,b.isVideoTexture);Ot(tt,b);let Lt,Kt=b.mipmaps,qt=b.isVideoTexture!==!0,fe=Ut.__version===void 0||dt===!0,F=rt.dataReady,Rt=L(b,gt);if(b.isDepthTexture)Ft=v(b.format===Os,b.type),fe&&(qt?e.texStorage2D(i.TEXTURE_2D,1,Ft,gt.width,gt.height):e.texImage2D(i.TEXTURE_2D,0,Ft,gt.width,gt.height,0,Dt,Vt,null));else if(b.isDataTexture)if(Kt.length>0){qt&&fe&&e.texStorage2D(i.TEXTURE_2D,Rt,Ft,Kt[0].width,Kt[0].height);for(let nt=0,ft=Kt.length;nt<ft;nt++)Lt=Kt[nt],qt?F&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Lt.width,Lt.height,Dt,Vt,Lt.data):e.texImage2D(i.TEXTURE_2D,nt,Ft,Lt.width,Lt.height,0,Dt,Vt,Lt.data);b.generateMipmaps=!1}else qt?(fe&&e.texStorage2D(i.TEXTURE_2D,Rt,Ft,gt.width,gt.height),F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt.width,gt.height,Dt,Vt,gt.data)):e.texImage2D(i.TEXTURE_2D,0,Ft,gt.width,gt.height,0,Dt,Vt,gt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){qt&&fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,Ft,Kt[0].width,Kt[0].height,gt.depth);for(let nt=0,ft=Kt.length;nt<ft;nt++)if(Lt=Kt[nt],b.format!==Pn)if(Dt!==null)if(qt){if(F)if(b.layerUpdates.size>0){let Pt=Bu(Lt.width,Lt.height,b.format,b.type);for(let Ct of b.layerUpdates){let jt=Lt.data.subarray(Ct*Pt/Lt.data.BYTES_PER_ELEMENT,(Ct+1)*Pt/Lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,Ct,Lt.width,Lt.height,1,Dt,jt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,Lt.width,Lt.height,gt.depth,Dt,Lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,Ft,Lt.width,Lt.height,gt.depth,0,Lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qt?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,Lt.width,Lt.height,gt.depth,Dt,Vt,Lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,Ft,Lt.width,Lt.height,gt.depth,0,Dt,Vt,Lt.data)}else{qt&&fe&&e.texStorage2D(i.TEXTURE_2D,Rt,Ft,Kt[0].width,Kt[0].height);for(let nt=0,ft=Kt.length;nt<ft;nt++)Lt=Kt[nt],b.format!==Pn?Dt!==null?qt?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,Lt.width,Lt.height,Dt,Lt.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,Ft,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?F&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Lt.width,Lt.height,Dt,Vt,Lt.data):e.texImage2D(i.TEXTURE_2D,nt,Ft,Lt.width,Lt.height,0,Dt,Vt,Lt.data)}else if(b.isDataArrayTexture)if(qt){if(fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,Ft,gt.width,gt.height,gt.depth),F)if(b.layerUpdates.size>0){let nt=Bu(gt.width,gt.height,b.format,b.type);for(let ft of b.layerUpdates){let Pt=gt.data.subarray(ft*nt/gt.data.BYTES_PER_ELEMENT,(ft+1)*nt/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ft,gt.width,gt.height,1,Dt,Vt,Pt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Dt,Vt,gt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ft,gt.width,gt.height,gt.depth,0,Dt,Vt,gt.data);else if(b.isData3DTexture)qt?(fe&&e.texStorage3D(i.TEXTURE_3D,Rt,Ft,gt.width,gt.height,gt.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Dt,Vt,gt.data)):e.texImage3D(i.TEXTURE_3D,0,Ft,gt.width,gt.height,gt.depth,0,Dt,Vt,gt.data);else if(b.isFramebufferTexture){if(fe)if(qt)e.texStorage2D(i.TEXTURE_2D,Rt,Ft,gt.width,gt.height);else{let nt=gt.width,ft=gt.height;for(let Pt=0;Pt<Rt;Pt++)e.texImage2D(i.TEXTURE_2D,Pt,Ft,nt,ft,0,Dt,Vt,null),nt>>=1,ft>>=1}}else if(Kt.length>0){if(qt&&fe){let nt=lt(Kt[0]);e.texStorage2D(i.TEXTURE_2D,Rt,Ft,nt.width,nt.height)}for(let nt=0,ft=Kt.length;nt<ft;nt++)Lt=Kt[nt],qt?F&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Dt,Vt,Lt):e.texImage2D(i.TEXTURE_2D,nt,Ft,Dt,Vt,Lt);b.generateMipmaps=!1}else if(qt){if(fe){let nt=lt(gt);e.texStorage2D(i.TEXTURE_2D,Rt,Ft,nt.width,nt.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Dt,Vt,gt)}else e.texImage2D(i.TEXTURE_2D,0,Ft,Dt,Vt,gt);m(b)&&p(tt),Ut.__version=rt.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function X(A,b,B){if(b.image.length!==6)return;let tt=Wt(A,b),dt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+B);let rt=n.get(dt);if(dt.version!==rt.__version||tt===!0){e.activeTexture(i.TEXTURE0+B);let Ut=ie.getPrimaries(ie.workingColorSpace),Et=b.colorSpace===Ti?null:ie.getPrimaries(b.colorSpace),At=b.colorSpace===Ti||Ut===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let Yt=b.isCompressedTexture||b.image[0].isCompressedTexture,gt=b.image[0]&&b.image[0].isDataTexture,Dt=[];for(let ft=0;ft<6;ft++)!Yt&&!gt?Dt[ft]=y(b.image[ft],!0,s.maxCubemapSize):Dt[ft]=gt?b.image[ft].image:b.image[ft],Dt[ft]=ut(b,Dt[ft]);let Vt=Dt[0],Ft=r.convert(b.format,b.colorSpace),Lt=r.convert(b.type),Kt=_(b.internalFormat,Ft,Lt,b.colorSpace),qt=b.isVideoTexture!==!0,fe=rt.__version===void 0||tt===!0,F=dt.dataReady,Rt=L(b,Vt);Ot(i.TEXTURE_CUBE_MAP,b);let nt;if(Yt){qt&&fe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,Kt,Vt.width,Vt.height);for(let ft=0;ft<6;ft++){nt=Dt[ft].mipmaps;for(let Pt=0;Pt<nt.length;Pt++){let Ct=nt[Pt];b.format!==Pn?Ft!==null?qt?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Pt,0,0,Ct.width,Ct.height,Ft,Ct.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Pt,Kt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Pt,0,0,Ct.width,Ct.height,Ft,Lt,Ct.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Pt,Kt,Ct.width,Ct.height,0,Ft,Lt,Ct.data)}}}else{if(nt=b.mipmaps,qt&&fe){nt.length>0&&Rt++;let ft=lt(Dt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,Kt,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(gt){qt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Dt[ft].width,Dt[ft].height,Ft,Lt,Dt[ft].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,Kt,Dt[ft].width,Dt[ft].height,0,Ft,Lt,Dt[ft].data);for(let Pt=0;Pt<nt.length;Pt++){let jt=nt[Pt].image[ft].image;qt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Pt+1,0,0,jt.width,jt.height,Ft,Lt,jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Pt+1,Kt,jt.width,jt.height,0,Ft,Lt,jt.data)}}else{qt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Ft,Lt,Dt[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,Kt,Ft,Lt,Dt[ft]);for(let Pt=0;Pt<nt.length;Pt++){let Ct=nt[Pt];qt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Pt+1,0,0,Ft,Lt,Ct.image[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Pt+1,Kt,Ft,Lt,Ct.image[ft])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),rt.__version=dt.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function P(A,b,B,tt,dt,rt){let Ut=r.convert(B.format,B.colorSpace),Et=r.convert(B.type),At=_(B.internalFormat,Ut,Et,B.colorSpace),Yt=n.get(b),gt=n.get(B);if(gt.__renderTarget=b,!Yt.__hasExternalTextures){let Dt=Math.max(1,b.width>>rt),Vt=Math.max(1,b.height>>rt);dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?e.texImage3D(dt,rt,At,Dt,Vt,b.depth,0,Ut,Et,null):e.texImage2D(dt,rt,At,Dt,Vt,0,Ut,Et,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),w(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,dt,gt.__webglTexture,0,$(b)):(dt===i.TEXTURE_2D||dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,dt,gt.__webglTexture,rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function O(A,b,B){if(i.bindRenderbuffer(i.RENDERBUFFER,A),b.depthBuffer){let tt=b.depthTexture,dt=tt&&tt.isDepthTexture?tt.type:null,rt=v(b.stencilBuffer,dt),Ut=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=$(b);w(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et,rt,b.width,b.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,rt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,rt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ut,i.RENDERBUFFER,A)}else{let tt=b.textures;for(let dt=0;dt<tt.length;dt++){let rt=tt[dt],Ut=r.convert(rt.format,rt.colorSpace),Et=r.convert(rt.type),At=_(rt.internalFormat,Ut,Et,rt.colorSpace),Yt=$(b);B&&w(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Yt,At,b.width,b.height):w(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Yt,At,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,At,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function W(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let tt=n.get(b.depthTexture);tt.__renderTarget=b,(!tt.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),ot(b.depthTexture,0);let dt=tt.__webglTexture,rt=$(b);if(b.depthTexture.format===Cs)w(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0);else if(b.depthTexture.format===Os)w(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0);else throw new Error("Unknown depthTexture format")}function it(A){let b=n.get(A),B=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){let tt=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),tt){let dt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,tt.removeEventListener("dispose",dt)};tt.addEventListener("dispose",dt),b.__depthDisposeCallback=dt}b.__boundDepthTexture=tt}if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");W(b.__webglFramebuffer,A)}else if(B){b.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[tt]),b.__webglDepthbuffer[tt]===void 0)b.__webglDepthbuffer[tt]=i.createRenderbuffer(),O(b.__webglDepthbuffer[tt],A,!1);else{let dt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=b.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,rt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),O(b.__webglDepthbuffer,A,!1);else{let tt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(A,b,B){let tt=n.get(A);b!==void 0&&P(tt.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&it(A)}function Mt(A){let b=A.texture,B=n.get(A),tt=n.get(b);A.addEventListener("dispose",C);let dt=A.textures,rt=A.isWebGLCubeRenderTarget===!0,Ut=dt.length>1;if(Ut||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=b.version,o.memory.textures++),rt){B.__webglFramebuffer=[];for(let Et=0;Et<6;Et++)if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer[Et]=[];for(let At=0;At<b.mipmaps.length;At++)B.__webglFramebuffer[Et][At]=i.createFramebuffer()}else B.__webglFramebuffer[Et]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer=[];for(let Et=0;Et<b.mipmaps.length;Et++)B.__webglFramebuffer[Et]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(Ut)for(let Et=0,At=dt.length;Et<At;Et++){let Yt=n.get(dt[Et]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&w(A)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Et=0;Et<dt.length;Et++){let At=dt[Et];B.__webglColorRenderbuffer[Et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[Et]);let Yt=r.convert(At.format,At.colorSpace),gt=r.convert(At.type),Dt=_(At.internalFormat,Yt,gt,At.colorSpace,A.isXRRenderTarget===!0),Vt=$(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt,Dt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,B.__webglColorRenderbuffer[Et])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),O(B.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(rt){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),Ot(i.TEXTURE_CUBE_MAP,b);for(let Et=0;Et<6;Et++)if(b.mipmaps&&b.mipmaps.length>0)for(let At=0;At<b.mipmaps.length;At++)P(B.__webglFramebuffer[Et][At],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,At);else P(B.__webglFramebuffer[Et],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0);m(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let Et=0,At=dt.length;Et<At;Et++){let Yt=dt[Et],gt=n.get(Yt);e.bindTexture(i.TEXTURE_2D,gt.__webglTexture),Ot(i.TEXTURE_2D,Yt),P(B.__webglFramebuffer,A,Yt,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,0),m(Yt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let Et=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Et=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Et,tt.__webglTexture),Ot(Et,b),b.mipmaps&&b.mipmaps.length>0)for(let At=0;At<b.mipmaps.length;At++)P(B.__webglFramebuffer[At],A,b,i.COLOR_ATTACHMENT0,Et,At);else P(B.__webglFramebuffer,A,b,i.COLOR_ATTACHMENT0,Et,0);m(b)&&p(Et),e.unbindTexture()}A.depthBuffer&&it(A)}function Q(A){let b=A.textures;for(let B=0,tt=b.length;B<tt;B++){let dt=b[B];if(m(dt)){let rt=E(A),Ut=n.get(dt).__webglTexture;e.bindTexture(rt,Ut),p(rt),e.unbindTexture()}}}let K=[],I=[];function st(A){if(A.samples>0){if(w(A)===!1){let b=A.textures,B=A.width,tt=A.height,dt=i.COLOR_BUFFER_BIT,rt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=n.get(A),Et=b.length>1;if(Et)for(let At=0;At<b.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let At=0;At<b.length;At++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(dt|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(dt|=i.STENCIL_BUFFER_BIT)),Et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[At]);let Yt=n.get(b[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Yt,0)}i.blitFramebuffer(0,0,B,tt,0,0,B,tt,dt,i.NEAREST),c===!0&&(K.length=0,I.length=0,K.push(i.COLOR_ATTACHMENT0+At),A.depthBuffer&&A.resolveDepthBuffer===!1&&(K.push(rt),I.push(rt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,K))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Et)for(let At=0;At<b.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[At]);let Yt=n.get(b[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,Yt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){let b=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function $(A){return Math.min(s.maxSamples,A.samples)}function w(A){let b=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function k(A){let b=o.render.frame;u.get(A)!==b&&(u.set(A,b),A.update())}function ut(A,b){let B=A.colorSpace,tt=A.format,dt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==Vs&&B!==Ti&&(ie.getTransfer(B)===pe?(tt!==Pn||dt!==ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),b}function lt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(h.width=A.naturalWidth||A.width,h.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(h.width=A.displayWidth,h.height=A.displayHeight):(h.width=A.width,h.height=A.height),h}this.allocateTextureUnit=G,this.resetTextureUnits=q,this.setTexture2D=ot,this.setTexture2DArray=Y,this.setTexture3D=mt,this.setTextureCube=V,this.rebindTextures=pt,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=P,this.useMultisampledRTT=w}function o_(i,t){function e(n,s=Ti){let r,o=ie.getTransfer(s);if(n===ci)return i.UNSIGNED_BYTE;if(n===Zl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Jl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===td)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ku)return i.BYTE;if(n===Qu)return i.SHORT;if(n===Cr)return i.UNSIGNED_SHORT;if(n===jl)return i.INT;if(n===qi)return i.UNSIGNED_INT;if(n===Gn)return i.FLOAT;if(n===Gr)return i.HALF_FLOAT;if(n===ed)return i.ALPHA;if(n===nd)return i.RGB;if(n===Pn)return i.RGBA;if(n===id)return i.LUMINANCE;if(n===sd)return i.LUMINANCE_ALPHA;if(n===Cs)return i.DEPTH_COMPONENT;if(n===Os)return i.DEPTH_STENCIL;if(n===$l)return i.RED;if(n===Kl)return i.RED_INTEGER;if(n===rd)return i.RG;if(n===Ql)return i.RG_INTEGER;if(n===th)return i.RGBA_INTEGER;if(n===Bo||n===zo||n===Ho||n===ko)if(o===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Lc||n===Dc||n===Nc||n===Uc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Lc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Dc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Nc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Uc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Oc||n===Fc||n===Bc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Oc||n===Fc)return o===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Bc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===zc||n===Hc||n===kc||n===Vc||n===Gc||n===Wc||n===Xc||n===qc||n===Yc||n===jc||n===Zc||n===Jc||n===$c||n===Kc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===zc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===kc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Gc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===jc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Jc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$c)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Kc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vo||n===Qc||n===tl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Vo)return o===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===tl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===od||n===el||n===nl||n===il)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Vo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===el)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===nl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===il)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ml=class extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Qt=class extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},a_={type:"move"},Er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),p=this._getHandJoint(h,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],l=u.position.distanceTo(f.position),d=.02,g=.005;h.inputState.pinching&&l>d+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&l<=d-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(a_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Qt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},c_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,l_=`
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

}`,bl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new on,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new gn({vertexShader:c_,fragmentShader:l_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new wt(new cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sl=class extends Ii{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,h=null,u=null,f=null,l=null,d=null,g=null,y=new bl,m=e.getContextAttributes(),p=null,E=null,_=[],v=[],L=new yt,R=null,C=new $e;C.viewport=new Ae;let D=new $e;D.viewport=new Ae;let x=[C,D],M=new Ml,N=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let X=_[et];return X===void 0&&(X=new Er,_[et]=X),X.getTargetRaySpace()},this.getControllerGrip=function(et){let X=_[et];return X===void 0&&(X=new Er,_[et]=X),X.getGripSpace()},this.getHand=function(et){let X=_[et];return X===void 0&&(X=new Er,_[et]=X),X.getHandSpace()};function G(et){let X=v.indexOf(et.inputSource);if(X===-1)return;let P=_[X];P!==void 0&&(P.update(et.inputSource,et.frame,h||o),P.dispatchEvent({type:et.type,data:et.inputSource}))}function j(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",ot);for(let et=0;et<_.length;et++){let X=v[et];X!==null&&(v[et]=null,_[et].disconnect(X))}N=null,q=null,y.reset(),t.setRenderTarget(p),d=null,l=null,f=null,s=null,E=null,Wt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){a=et,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(et){h=et},this.getBaseLayer=function(){return l!==null?l:d},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",j),s.addEventListener("inputsourceschange",ot),m.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(L),s.renderState.layers===void 0){let X={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,X),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),E=new li(d.framebufferWidth,d.framebufferHeight,{format:Pn,type:ci,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let X=null,P=null,O=null;m.depth&&(O=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,X=m.stencil?Os:Cs,P=m.stencil?Us:qi);let W={colorFormat:e.RGBA8,depthFormat:O,scaleFactor:r};f=new XRWebGLBinding(s,e),l=f.createProjectionLayer(W),s.updateRenderState({layers:[l]}),t.setPixelRatio(1),t.setSize(l.textureWidth,l.textureHeight,!1),E=new li(l.textureWidth,l.textureHeight,{format:Pn,type:ci,depthTexture:new ea(l.textureWidth,l.textureHeight,P,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:l.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await s.requestReferenceSpace(a),Wt.setContext(s),Wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function ot(et){for(let X=0;X<et.removed.length;X++){let P=et.removed[X],O=v.indexOf(P);O>=0&&(v[O]=null,_[O].disconnect(P))}for(let X=0;X<et.added.length;X++){let P=et.added[X],O=v.indexOf(P);if(O===-1){for(let it=0;it<_.length;it++)if(it>=v.length){v.push(P),O=it;break}else if(v[it]===null){v[it]=P,O=it;break}if(O===-1)break}let W=_[O];W&&W.connect(P)}}let Y=new U,mt=new U;function V(et,X,P){Y.setFromMatrixPosition(X.matrixWorld),mt.setFromMatrixPosition(P.matrixWorld);let O=Y.distanceTo(mt),W=X.projectionMatrix.elements,it=P.projectionMatrix.elements,pt=W[14]/(W[10]-1),Mt=W[14]/(W[10]+1),Q=(W[9]+1)/W[5],K=(W[9]-1)/W[5],I=(W[8]-1)/W[0],st=(it[8]+1)/it[0],$=pt*I,w=pt*st,k=O/(-I+st),ut=k*-I;if(X.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(ut),et.translateZ(k),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert(),W[10]===-1)et.projectionMatrix.copy(X.projectionMatrix),et.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{let lt=pt+k,A=Mt+k,b=$-ut,B=w+(O-ut),tt=Q*Mt/A*lt,dt=K*Mt/A*lt;et.projectionMatrix.makePerspective(b,B,tt,dt,lt,A),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}}function ht(et,X){X===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(X.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let X=et.near,P=et.far;y.texture!==null&&(y.depthNear>0&&(X=y.depthNear),y.depthFar>0&&(P=y.depthFar)),M.near=D.near=C.near=X,M.far=D.far=C.far=P,(N!==M.near||q!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),N=M.near,q=M.far),C.layers.mask=et.layers.mask|2,D.layers.mask=et.layers.mask|4,M.layers.mask=C.layers.mask|D.layers.mask;let O=et.parent,W=M.cameras;ht(M,O);for(let it=0;it<W.length;it++)ht(W[it],O);W.length===2?V(M,C,D):M.projectionMatrix.copy(C.projectionMatrix),xt(et,M,O)};function xt(et,X,P){P===null?et.matrix.copy(X.matrixWorld):(et.matrix.copy(P.matrixWorld),et.matrix.invert(),et.matrix.multiply(X.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(X.projectionMatrix),et.projectionMatrixInverse.copy(X.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=ol*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(l===null&&d===null))return c},this.setFoveation=function(et){c=et,l!==null&&(l.fixedFoveation=et),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=et)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(M)};let _t=null;function Ot(et,X){if(u=X.getViewerPose(h||o),g=X,u!==null){let P=u.views;d!==null&&(t.setRenderTargetFramebuffer(E,d.framebuffer),t.setRenderTarget(E));let O=!1;P.length!==M.cameras.length&&(M.cameras.length=0,O=!0);for(let it=0;it<P.length;it++){let pt=P[it],Mt=null;if(d!==null)Mt=d.getViewport(pt);else{let K=f.getViewSubImage(l,pt);Mt=K.viewport,it===0&&(t.setRenderTargetTextures(E,K.colorTexture,l.ignoreDepthValues?void 0:K.depthStencilTexture),t.setRenderTarget(E))}let Q=x[it];Q===void 0&&(Q=new $e,Q.layers.enable(it),Q.viewport=new Ae,x[it]=Q),Q.matrix.fromArray(pt.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(pt.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),it===0&&(M.matrix.copy(Q.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),O===!0&&M.cameras.push(Q)}let W=s.enabledFeatures;if(W&&W.includes("depth-sensing")){let it=f.getDepthInformation(P[0]);it&&it.isValid&&it.texture&&y.init(t,it,s.renderState)}}for(let P=0;P<_.length;P++){let O=v[P],W=_[P];O!==null&&W!==void 0&&W.update(O,X,h||o)}_t&&_t(et,X),X.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:X}),g=null}let Wt=new dd;Wt.setAnimationLoop(Ot),this.setAnimationLoop=function(et){_t=et},this.dispose=function(){}}},Hi=new an,h_=new ae;function u_(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,ud(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,E,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),l(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,E,_):p.isSpriteMaterial?h(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ke&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ke&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let E=t.get(p),_=E.envMap,v=E.envMapRotation;_&&(m.envMap.value=_,Hi.copy(v),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),m.envMapRotation.value.setFromMatrix4(h_.makeRotationFromEuler(Hi)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,E,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*E,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function l(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,E){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ke&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let E=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function d_(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,_){let v=_.program;n.uniformBlockBinding(E,v)}function h(E,_){let v=s[E.id];v===void 0&&(g(E),v=u(E),s[E.id]=v,E.addEventListener("dispose",m));let L=_.program;n.updateUBOMapping(E,L);let R=t.render.frame;r[E.id]!==R&&(l(E),r[E.id]=R)}function u(E){let _=f();E.__bindingPointIndex=_;let v=i.createBuffer(),L=E.__size,R=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,L,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function f(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function l(E){let _=s[E.id],v=E.uniforms,L=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let R=0,C=v.length;R<C;R++){let D=Array.isArray(v[R])?v[R]:[v[R]];for(let x=0,M=D.length;x<M;x++){let N=D[x];if(d(N,R,x,L)===!0){let q=N.__offset,G=Array.isArray(N.value)?N.value:[N.value],j=0;for(let ot=0;ot<G.length;ot++){let Y=G[ot],mt=y(Y);typeof Y=="number"||typeof Y=="boolean"?(N.__data[0]=Y,i.bufferSubData(i.UNIFORM_BUFFER,q+j,N.__data)):Y.isMatrix3?(N.__data[0]=Y.elements[0],N.__data[1]=Y.elements[1],N.__data[2]=Y.elements[2],N.__data[3]=0,N.__data[4]=Y.elements[3],N.__data[5]=Y.elements[4],N.__data[6]=Y.elements[5],N.__data[7]=0,N.__data[8]=Y.elements[6],N.__data[9]=Y.elements[7],N.__data[10]=Y.elements[8],N.__data[11]=0):(Y.toArray(N.__data,j),j+=mt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,q,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(E,_,v,L){let R=E.value,C=_+"_"+v;if(L[C]===void 0)return typeof R=="number"||typeof R=="boolean"?L[C]=R:L[C]=R.clone(),!0;{let D=L[C];if(typeof R=="number"||typeof R=="boolean"){if(D!==R)return L[C]=R,!0}else if(D.equals(R)===!1)return D.copy(R),!0}return!1}function g(E){let _=E.uniforms,v=0,L=16;for(let C=0,D=_.length;C<D;C++){let x=Array.isArray(_[C])?_[C]:[_[C]];for(let M=0,N=x.length;M<N;M++){let q=x[M],G=Array.isArray(q.value)?q.value:[q.value];for(let j=0,ot=G.length;j<ot;j++){let Y=G[j],mt=y(Y),V=v%L,ht=V%mt.boundary,xt=V+ht;v+=ht,xt!==0&&L-xt<mt.storage&&(v+=L-xt),q.__data=new Float32Array(mt.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=v,v+=mt.storage}}}let R=v%L;return R>0&&(v+=L-R),E.__size=v,E.__cache={},this}function y(E){let _={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(_.boundary=4,_.storage=4):E.isVector2?(_.boundary=8,_.storage=8):E.isVector3||E.isColor?(_.boundary=16,_.storage=12):E.isVector4?(_.boundary=16,_.storage=16):E.isMatrix3?(_.boundary=48,_.storage=48):E.isMatrix4?(_.boundary=64,_.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),_}function m(E){let _=E.target;_.removeEventListener("dispose",m);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let E in s)i.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:c,update:h,dispose:p}}var Pr=class{constructor(t={}){let{canvas:e=gp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:l=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),y=new Int32Array(4),m=null,p=null,E=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ie,this.toneMapping=Ri,this.toneMappingExposure=1;let v=this,L=!1,R=0,C=0,D=null,x=-1,M=null,N=new Ae,q=new Ae,G=null,j=new Xt(0),ot=0,Y=e.width,mt=e.height,V=1,ht=null,xt=null,_t=new Ae(0,0,Y,mt),Ot=new Ae(0,0,Y,mt),Wt=!1,et=new Ir,X=!1,P=!1,O=new ae,W=new ae,it=new U,pt=new Ae,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Q=!1;function K(){return D===null?V:1}let I=n;function st(T,z){return e.getContext(T,z)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Yl}`),e.addEventListener("webglcontextlost",ft,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),I===null){let z="webgl2";if(I=st(z,T),I===null)throw st(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let $,w,k,ut,lt,A,b,B,tt,dt,rt,Ut,Et,At,Yt,gt,Dt,Vt,Ft,Lt,Kt,qt,fe,F;function Rt(){$=new R0(I),$.init(),qt=new o_(I,$),w=new b0(I,$,t,qt),k=new i_(I,$),w.reverseDepthBuffer&&l&&k.buffers.depth.setReversed(!0),ut=new P0(I),lt=new Wx,A=new r_(I,$,k,lt,w,qt,ut),b=new E0(v),B=new A0(v),tt=new Bp(I),fe=new y0(I,tt),dt=new C0(I,tt,ut,fe),rt=new D0(I,dt,tt,ut),Ft=new L0(I,w,A),gt=new S0(lt),Ut=new Gx(v,b,B,$,w,fe,gt),Et=new u_(v,lt),At=new qx,Yt=new Kx($),Vt=new v0(v,b,B,k,rt,d,c),Dt=new e_(v,rt,w),F=new d_(I,ut,w,k),Lt=new M0(I,$,ut),Kt=new I0(I,$,ut),ut.programs=Ut.programs,v.capabilities=w,v.extensions=$,v.properties=lt,v.renderLists=At,v.shadowMap=Dt,v.state=k,v.info=ut}Rt();let nt=new Sl(v,I);this.xr=nt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let T=$.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=$.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(T){T!==void 0&&(V=T,this.setSize(Y,mt,!1))},this.getSize=function(T){return T.set(Y,mt)},this.setSize=function(T,z,Z=!0){if(nt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=T,mt=z,e.width=Math.floor(T*V),e.height=Math.floor(z*V),Z===!0&&(e.style.width=T+"px",e.style.height=z+"px"),this.setViewport(0,0,T,z)},this.getDrawingBufferSize=function(T){return T.set(Y*V,mt*V).floor()},this.setDrawingBufferSize=function(T,z,Z){Y=T,mt=z,V=Z,e.width=Math.floor(T*Z),e.height=Math.floor(z*Z),this.setViewport(0,0,T,z)},this.getCurrentViewport=function(T){return T.copy(N)},this.getViewport=function(T){return T.copy(_t)},this.setViewport=function(T,z,Z,J){T.isVector4?_t.set(T.x,T.y,T.z,T.w):_t.set(T,z,Z,J),k.viewport(N.copy(_t).multiplyScalar(V).round())},this.getScissor=function(T){return T.copy(Ot)},this.setScissor=function(T,z,Z,J){T.isVector4?Ot.set(T.x,T.y,T.z,T.w):Ot.set(T,z,Z,J),k.scissor(q.copy(Ot).multiplyScalar(V).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(T){k.setScissorTest(Wt=T)},this.setOpaqueSort=function(T){ht=T},this.setTransparentSort=function(T){xt=T},this.getClearColor=function(T){return T.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor.apply(Vt,arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha.apply(Vt,arguments)},this.clear=function(T=!0,z=!0,Z=!0){let J=0;if(T){let H=!1;if(D!==null){let vt=D.texture.format;H=vt===th||vt===Ql||vt===Kl}if(H){let vt=D.texture.type,It=vt===ci||vt===qi||vt===Cr||vt===Us||vt===Zl||vt===Jl,Bt=Vt.getClearColor(),zt=Vt.getClearAlpha(),Gt=Bt.r,Zt=Bt.g,Ht=Bt.b;It?(g[0]=Gt,g[1]=Zt,g[2]=Ht,g[3]=zt,I.clearBufferuiv(I.COLOR,0,g)):(y[0]=Gt,y[1]=Zt,y[2]=Ht,y[3]=zt,I.clearBufferiv(I.COLOR,0,y))}else J|=I.COLOR_BUFFER_BIT}z&&(J|=I.DEPTH_BUFFER_BIT),Z&&(J|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),At.dispose(),Yt.dispose(),lt.dispose(),b.dispose(),B.dispose(),rt.dispose(),fe.dispose(),F.dispose(),Ut.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",Lh),nt.removeEventListener("sessionend",Dh),Ni.stop()};function ft(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function Pt(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let T=ut.autoReset,z=Dt.enabled,Z=Dt.autoUpdate,J=Dt.needsUpdate,H=Dt.type;Rt(),ut.autoReset=T,Dt.enabled=z,Dt.autoUpdate=Z,Dt.needsUpdate=J,Dt.type=H}function Ct(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function jt(T){let z=T.target;z.removeEventListener("dispose",jt),we(z)}function we(T){Ye(T),lt.remove(T)}function Ye(T){let z=lt.get(T).programs;z!==void 0&&(z.forEach(function(Z){Ut.releaseProgram(Z)}),T.isShaderMaterial&&Ut.releaseShaderCache(T))}this.renderBufferDirect=function(T,z,Z,J,H,vt){z===null&&(z=Mt);let It=H.isMesh&&H.matrixWorld.determinant()<0,Bt=Tf(T,z,Z,J,H);k.setMaterial(J,It);let zt=Z.index,Gt=1;if(J.wireframe===!0){if(zt=dt.getWireframeAttribute(Z),zt===void 0)return;Gt=2}let Zt=Z.drawRange,Ht=Z.attributes.position,re=Zt.start*Gt,ve=(Zt.start+Zt.count)*Gt;vt!==null&&(re=Math.max(re,vt.start*Gt),ve=Math.min(ve,(vt.start+vt.count)*Gt)),zt!==null?(re=Math.max(re,0),ve=Math.min(ve,zt.count)):Ht!=null&&(re=Math.max(re,0),ve=Math.min(ve,Ht.count));let ye=ve-re;if(ye<0||ye===1/0)return;fe.setup(H,J,Bt,Z,zt);let rn,ce=Lt;if(zt!==null&&(rn=tt.get(zt),ce=Kt,ce.setIndex(rn)),H.isMesh)J.wireframe===!0?(k.setLineWidth(J.wireframeLinewidth*K()),ce.setMode(I.LINES)):ce.setMode(I.TRIANGLES);else if(H.isLine){let kt=J.linewidth;kt===void 0&&(kt=1),k.setLineWidth(kt*K()),H.isLineSegments?ce.setMode(I.LINES):H.isLineLoop?ce.setMode(I.LINE_LOOP):ce.setMode(I.LINE_STRIP)}else H.isPoints?ce.setMode(I.POINTS):H.isSprite&&ce.setMode(I.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)ce.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if($.get("WEBGL_multi_draw"))ce.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let kt=H._multiDrawStarts,$n=H._multiDrawCounts,le=H._multiDrawCount,An=zt?tt.get(zt).bytesPerElement:1,os=lt.get(J).currentProgram.getUniforms();for(let dn=0;dn<le;dn++)os.setValue(I,"_gl_DrawID",dn),ce.render(kt[dn]/An,$n[dn])}else if(H.isInstancedMesh)ce.renderInstances(re,ye,H.count);else if(Z.isInstancedBufferGeometry){let kt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,$n=Math.min(Z.instanceCount,kt);ce.renderInstances(re,ye,$n)}else ce.render(re,ye)};function he(T,z,Z){T.transparent===!0&&T.side===Pe&&T.forceSinglePass===!1?(T.side=ke,T.needsUpdate=!0,ao(T,z,Z),T.side=Ci,T.needsUpdate=!0,ao(T,z,Z),T.side=Pe):ao(T,z,Z)}this.compile=function(T,z,Z=null){Z===null&&(Z=T),p=Yt.get(Z),p.init(z),_.push(p),Z.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),T!==Z&&T.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();let J=new Set;return T.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let vt=H.material;if(vt)if(Array.isArray(vt))for(let It=0;It<vt.length;It++){let Bt=vt[It];he(Bt,Z,H),J.add(Bt)}else he(vt,Z,H),J.add(vt)}),_.pop(),p=null,J},this.compileAsync=function(T,z,Z=null){let J=this.compile(T,z,Z);return new Promise(H=>{function vt(){if(J.forEach(function(It){lt.get(It).currentProgram.isReady()&&J.delete(It)}),J.size===0){H(T);return}setTimeout(vt,10)}$.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let wn=null;function Jn(T){wn&&wn(T)}function Lh(){Ni.stop()}function Dh(){Ni.start()}let Ni=new dd;Ni.setAnimationLoop(Jn),typeof self<"u"&&Ni.setContext(self),this.setAnimationLoop=function(T){wn=T,nt.setAnimationLoop(T),T===null?Ni.stop():Ni.start()},nt.addEventListener("sessionstart",Lh),nt.addEventListener("sessionend",Dh),this.render=function(T,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(z),z=nt.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,z,D),p=Yt.get(T,_.length),p.init(z),_.push(p),W.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),et.setFromProjectionMatrix(W),P=this.localClippingEnabled,X=gt.init(this.clippingPlanes,P),m=At.get(T,E.length),m.init(),E.push(m),nt.enabled===!0&&nt.isPresenting===!0){let vt=v.xr.getDepthSensingMesh();vt!==null&&Ba(vt,z,-1/0,v.sortObjects)}Ba(T,z,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ht,xt),Q=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,Q&&Vt.addToRenderList(m,T),this.info.render.frame++,X===!0&&gt.beginShadows();let Z=p.state.shadowsArray;Dt.render(Z,T,z),X===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=m.opaque,H=m.transmissive;if(p.setupLights(),z.isArrayCamera){let vt=z.cameras;if(H.length>0)for(let It=0,Bt=vt.length;It<Bt;It++){let zt=vt[It];Uh(J,H,T,zt)}Q&&Vt.render(T);for(let It=0,Bt=vt.length;It<Bt;It++){let zt=vt[It];Nh(m,T,zt,zt.viewport)}}else H.length>0&&Uh(J,H,T,z),Q&&Vt.render(T),Nh(m,T,z);D!==null&&(A.updateMultisampleRenderTarget(D),A.updateRenderTargetMipmap(D)),T.isScene===!0&&T.onAfterRender(v,T,z),fe.resetDefaultState(),x=-1,M=null,_.pop(),_.length>0?(p=_[_.length-1],X===!0&&gt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function Ba(T,z,Z,J){if(T.visible===!1)return;if(T.layers.test(z.layers)){if(T.isGroup)Z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(z);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||et.intersectsSprite(T)){J&&pt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(W);let It=rt.update(T),Bt=T.material;Bt.visible&&m.push(T,It,Bt,Z,pt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||et.intersectsObject(T))){let It=rt.update(T),Bt=T.material;if(J&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),pt.copy(T.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),pt.copy(It.boundingSphere.center)),pt.applyMatrix4(T.matrixWorld).applyMatrix4(W)),Array.isArray(Bt)){let zt=It.groups;for(let Gt=0,Zt=zt.length;Gt<Zt;Gt++){let Ht=zt[Gt],re=Bt[Ht.materialIndex];re&&re.visible&&m.push(T,It,re,Z,pt.z,Ht)}}else Bt.visible&&m.push(T,It,Bt,Z,pt.z,null)}}let vt=T.children;for(let It=0,Bt=vt.length;It<Bt;It++)Ba(vt[It],z,Z,J)}function Nh(T,z,Z,J){let H=T.opaque,vt=T.transmissive,It=T.transparent;p.setupLightsView(Z),X===!0&&gt.setGlobalState(v.clippingPlanes,Z),J&&k.viewport(N.copy(J)),H.length>0&&oo(H,z,Z),vt.length>0&&oo(vt,z,Z),It.length>0&&oo(It,z,Z),k.buffers.depth.setTest(!0),k.buffers.depth.setMask(!0),k.buffers.color.setMask(!0),k.setPolygonOffset(!1)}function Uh(T,z,Z,J){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[J.id]===void 0&&(p.state.transmissionRenderTarget[J.id]=new li(1,1,{generateMipmaps:!0,type:$.has("EXT_color_buffer_half_float")||$.has("EXT_color_buffer_float")?Gr:ci,minFilter:Xi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));let vt=p.state.transmissionRenderTarget[J.id],It=J.viewport||N;vt.setSize(It.z,It.w);let Bt=v.getRenderTarget();v.setRenderTarget(vt),v.getClearColor(j),ot=v.getClearAlpha(),ot<1&&v.setClearColor(16777215,.5),v.clear(),Q&&Vt.render(Z);let zt=v.toneMapping;v.toneMapping=Ri;let Gt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),p.setupLightsView(J),X===!0&&gt.setGlobalState(v.clippingPlanes,J),oo(T,Z,J),A.updateMultisampleRenderTarget(vt),A.updateRenderTargetMipmap(vt),$.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let Ht=0,re=z.length;Ht<re;Ht++){let ve=z[Ht],ye=ve.object,rn=ve.geometry,ce=ve.material,kt=ve.group;if(ce.side===Pe&&ye.layers.test(J.layers)){let $n=ce.side;ce.side=ke,ce.needsUpdate=!0,Oh(ye,Z,J,rn,ce,kt),ce.side=$n,ce.needsUpdate=!0,Zt=!0}}Zt===!0&&(A.updateMultisampleRenderTarget(vt),A.updateRenderTargetMipmap(vt))}v.setRenderTarget(Bt),v.setClearColor(j,ot),Gt!==void 0&&(J.viewport=Gt),v.toneMapping=zt}function oo(T,z,Z){let J=z.isScene===!0?z.overrideMaterial:null;for(let H=0,vt=T.length;H<vt;H++){let It=T[H],Bt=It.object,zt=It.geometry,Gt=J===null?It.material:J,Zt=It.group;Bt.layers.test(Z.layers)&&Oh(Bt,z,Z,zt,Gt,Zt)}}function Oh(T,z,Z,J,H,vt){T.onBeforeRender(v,z,Z,J,H,vt),T.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),H.onBeforeRender(v,z,Z,J,T,vt),H.transparent===!0&&H.side===Pe&&H.forceSinglePass===!1?(H.side=ke,H.needsUpdate=!0,v.renderBufferDirect(Z,z,J,H,T,vt),H.side=Ci,H.needsUpdate=!0,v.renderBufferDirect(Z,z,J,H,T,vt),H.side=Pe):v.renderBufferDirect(Z,z,J,H,T,vt),T.onAfterRender(v,z,Z,J,H,vt)}function ao(T,z,Z){z.isScene!==!0&&(z=Mt);let J=lt.get(T),H=p.state.lights,vt=p.state.shadowsArray,It=H.state.version,Bt=Ut.getParameters(T,H.state,vt,z,Z),zt=Ut.getProgramCacheKey(Bt),Gt=J.programs;J.environment=T.isMeshStandardMaterial?z.environment:null,J.fog=z.fog,J.envMap=(T.isMeshStandardMaterial?B:b).get(T.envMap||J.environment),J.envMapRotation=J.environment!==null&&T.envMap===null?z.environmentRotation:T.envMapRotation,Gt===void 0&&(T.addEventListener("dispose",jt),Gt=new Map,J.programs=Gt);let Zt=Gt.get(zt);if(Zt!==void 0){if(J.currentProgram===Zt&&J.lightsStateVersion===It)return Bh(T,Bt),Zt}else Bt.uniforms=Ut.getUniforms(T),T.onBeforeCompile(Bt,v),Zt=Ut.acquireProgram(Bt,zt),Gt.set(zt,Zt),J.uniforms=Bt.uniforms;let Ht=J.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ht.clippingPlanes=gt.uniform),Bh(T,Bt),J.needsLights=Af(T),J.lightsStateVersion=It,J.needsLights&&(Ht.ambientLightColor.value=H.state.ambient,Ht.lightProbe.value=H.state.probe,Ht.directionalLights.value=H.state.directional,Ht.directionalLightShadows.value=H.state.directionalShadow,Ht.spotLights.value=H.state.spot,Ht.spotLightShadows.value=H.state.spotShadow,Ht.rectAreaLights.value=H.state.rectArea,Ht.ltc_1.value=H.state.rectAreaLTC1,Ht.ltc_2.value=H.state.rectAreaLTC2,Ht.pointLights.value=H.state.point,Ht.pointLightShadows.value=H.state.pointShadow,Ht.hemisphereLights.value=H.state.hemi,Ht.directionalShadowMap.value=H.state.directionalShadowMap,Ht.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ht.spotShadowMap.value=H.state.spotShadowMap,Ht.spotLightMatrix.value=H.state.spotLightMatrix,Ht.spotLightMap.value=H.state.spotLightMap,Ht.pointShadowMap.value=H.state.pointShadowMap,Ht.pointShadowMatrix.value=H.state.pointShadowMatrix),J.currentProgram=Zt,J.uniformsList=null,Zt}function Fh(T){if(T.uniformsList===null){let z=T.currentProgram.getUniforms();T.uniformsList=Ps.seqWithValue(z.seq,T.uniforms)}return T.uniformsList}function Bh(T,z){let Z=lt.get(T);Z.outputColorSpace=z.outputColorSpace,Z.batching=z.batching,Z.batchingColor=z.batchingColor,Z.instancing=z.instancing,Z.instancingColor=z.instancingColor,Z.instancingMorph=z.instancingMorph,Z.skinning=z.skinning,Z.morphTargets=z.morphTargets,Z.morphNormals=z.morphNormals,Z.morphColors=z.morphColors,Z.morphTargetsCount=z.morphTargetsCount,Z.numClippingPlanes=z.numClippingPlanes,Z.numIntersection=z.numClipIntersection,Z.vertexAlphas=z.vertexAlphas,Z.vertexTangents=z.vertexTangents,Z.toneMapping=z.toneMapping}function Tf(T,z,Z,J,H){z.isScene!==!0&&(z=Mt),A.resetTextureUnits();let vt=z.fog,It=J.isMeshStandardMaterial?z.environment:null,Bt=D===null?v.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Vs,zt=(J.isMeshStandardMaterial?B:b).get(J.envMap||It),Gt=J.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Zt=!!Z.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ht=!!Z.morphAttributes.position,re=!!Z.morphAttributes.normal,ve=!!Z.morphAttributes.color,ye=Ri;J.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(ye=v.toneMapping);let rn=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ce=rn!==void 0?rn.length:0,kt=lt.get(J),$n=p.state.lights;if(X===!0&&(P===!0||T!==M)){let vn=T===M&&J.id===x;gt.setState(J,T,vn)}let le=!1;J.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==$n.state.version||kt.outputColorSpace!==Bt||H.isBatchedMesh&&kt.batching===!1||!H.isBatchedMesh&&kt.batching===!0||H.isBatchedMesh&&kt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&kt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&kt.instancing===!1||!H.isInstancedMesh&&kt.instancing===!0||H.isSkinnedMesh&&kt.skinning===!1||!H.isSkinnedMesh&&kt.skinning===!0||H.isInstancedMesh&&kt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&kt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&kt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&kt.instancingMorph===!1&&H.morphTexture!==null||kt.envMap!==zt||J.fog===!0&&kt.fog!==vt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==gt.numPlanes||kt.numIntersection!==gt.numIntersection)||kt.vertexAlphas!==Gt||kt.vertexTangents!==Zt||kt.morphTargets!==Ht||kt.morphNormals!==re||kt.morphColors!==ve||kt.toneMapping!==ye||kt.morphTargetsCount!==ce)&&(le=!0):(le=!0,kt.__version=J.version);let An=kt.currentProgram;le===!0&&(An=ao(J,z,H));let os=!1,dn=!1,ur=!1,Me=An.getUniforms(),zn=kt.uniforms;if(k.useProgram(An.program)&&(os=!0,dn=!0,ur=!0),J.id!==x&&(x=J.id,dn=!0),os||M!==T){k.buffers.depth.getReversed()?(O.copy(T.projectionMatrix),_p(O),vp(O),Me.setValue(I,"projectionMatrix",O)):Me.setValue(I,"projectionMatrix",T.projectionMatrix),Me.setValue(I,"viewMatrix",T.matrixWorldInverse);let xi=Me.map.cameraPosition;xi!==void 0&&xi.setValue(I,it.setFromMatrixPosition(T.matrixWorld)),w.logarithmicDepthBuffer&&Me.setValue(I,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Me.setValue(I,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,dn=!0,ur=!0)}if(H.isSkinnedMesh){Me.setOptional(I,H,"bindMatrix"),Me.setOptional(I,H,"bindMatrixInverse");let vn=H.skeleton;vn&&(vn.boneTexture===null&&vn.computeBoneTexture(),Me.setValue(I,"boneTexture",vn.boneTexture,A))}H.isBatchedMesh&&(Me.setOptional(I,H,"batchingTexture"),Me.setValue(I,"batchingTexture",H._matricesTexture,A),Me.setOptional(I,H,"batchingIdTexture"),Me.setValue(I,"batchingIdTexture",H._indirectTexture,A),Me.setOptional(I,H,"batchingColorTexture"),H._colorsTexture!==null&&Me.setValue(I,"batchingColorTexture",H._colorsTexture,A));let dr=Z.morphAttributes;if((dr.position!==void 0||dr.normal!==void 0||dr.color!==void 0)&&Ft.update(H,Z,An),(dn||kt.receiveShadow!==H.receiveShadow)&&(kt.receiveShadow=H.receiveShadow,Me.setValue(I,"receiveShadow",H.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(zn.envMap.value=zt,zn.flipEnvMap.value=zt.isCubeTexture&&zt.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&z.environment!==null&&(zn.envMapIntensity.value=z.environmentIntensity),dn&&(Me.setValue(I,"toneMappingExposure",v.toneMappingExposure),kt.needsLights&&wf(zn,ur),vt&&J.fog===!0&&Et.refreshFogUniforms(zn,vt),Et.refreshMaterialUniforms(zn,J,V,mt,p.state.transmissionRenderTarget[T.id]),Ps.upload(I,Fh(kt),zn,A)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Ps.upload(I,Fh(kt),zn,A),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Me.setValue(I,"center",H.center),Me.setValue(I,"modelViewMatrix",H.modelViewMatrix),Me.setValue(I,"normalMatrix",H.normalMatrix),Me.setValue(I,"modelMatrix",H.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let vn=J.uniformsGroups;for(let xi=0,_i=vn.length;xi<_i;xi++){let zh=vn[xi];F.update(zh,An),F.bind(zh,An)}}return An}function wf(T,z){T.ambientLightColor.needsUpdate=z,T.lightProbe.needsUpdate=z,T.directionalLights.needsUpdate=z,T.directionalLightShadows.needsUpdate=z,T.pointLights.needsUpdate=z,T.pointLightShadows.needsUpdate=z,T.spotLights.needsUpdate=z,T.spotLightShadows.needsUpdate=z,T.rectAreaLights.needsUpdate=z,T.hemisphereLights.needsUpdate=z}function Af(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(T,z,Z){lt.get(T.texture).__webglTexture=z,lt.get(T.depthTexture).__webglTexture=Z;let J=lt.get(T);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=Z===void 0,J.__autoAllocateDepthBuffer||$.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,z){let Z=lt.get(T);Z.__webglFramebuffer=z,Z.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(T,z=0,Z=0){D=T,R=z,C=Z;let J=!0,H=null,vt=!1,It=!1;if(T){let zt=lt.get(T);if(zt.__useDefaultFramebuffer!==void 0)k.bindFramebuffer(I.FRAMEBUFFER,null),J=!1;else if(zt.__webglFramebuffer===void 0)A.setupRenderTarget(T);else if(zt.__hasExternalTextures)A.rebindTextures(T,lt.get(T.texture).__webglTexture,lt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ht=T.depthTexture;if(zt.__boundDepthTexture!==Ht){if(Ht!==null&&lt.has(Ht)&&(T.width!==Ht.image.width||T.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(T)}}let Gt=T.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(It=!0);let Zt=lt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Zt[z])?H=Zt[z][Z]:H=Zt[z],vt=!0):T.samples>0&&A.useMultisampledRTT(T)===!1?H=lt.get(T).__webglMultisampledFramebuffer:Array.isArray(Zt)?H=Zt[Z]:H=Zt,N.copy(T.viewport),q.copy(T.scissor),G=T.scissorTest}else N.copy(_t).multiplyScalar(V).floor(),q.copy(Ot).multiplyScalar(V).floor(),G=Wt;if(k.bindFramebuffer(I.FRAMEBUFFER,H)&&J&&k.drawBuffers(T,H),k.viewport(N),k.scissor(q),k.setScissorTest(G),vt){let zt=lt.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+z,zt.__webglTexture,Z)}else if(It){let zt=lt.get(T.texture),Gt=z||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,zt.__webglTexture,Z||0,Gt)}x=-1},this.readRenderTargetPixels=function(T,z,Z,J,H,vt,It){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=lt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&It!==void 0&&(Bt=Bt[It]),Bt){k.bindFramebuffer(I.FRAMEBUFFER,Bt);try{let zt=T.texture,Gt=zt.format,Zt=zt.type;if(!w.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!w.textureTypeReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=T.width-J&&Z>=0&&Z<=T.height-H&&I.readPixels(z,Z,J,H,qt.convert(Gt),qt.convert(Zt),vt)}finally{let zt=D!==null?lt.get(D).__webglFramebuffer:null;k.bindFramebuffer(I.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(T,z,Z,J,H,vt,It){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=lt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&It!==void 0&&(Bt=Bt[It]),Bt){let zt=T.texture,Gt=zt.format,Zt=zt.type;if(!w.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!w.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=T.width-J&&Z>=0&&Z<=T.height-H){k.bindFramebuffer(I.FRAMEBUFFER,Bt);let Ht=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ht),I.bufferData(I.PIXEL_PACK_BUFFER,vt.byteLength,I.STREAM_READ),I.readPixels(z,Z,J,H,qt.convert(Gt),qt.convert(Zt),0);let re=D!==null?lt.get(D).__webglFramebuffer:null;k.bindFramebuffer(I.FRAMEBUFFER,re);let ve=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await xp(I,ve,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ht),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,vt),I.deleteBuffer(Ht),I.deleteSync(ve),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,z=null,Z=0){T.isTexture!==!0&&(br("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,T=arguments[1]);let J=Math.pow(2,-Z),H=Math.floor(T.image.width*J),vt=Math.floor(T.image.height*J),It=z!==null?z.x:0,Bt=z!==null?z.y:0;A.setTexture2D(T,0),I.copyTexSubImage2D(I.TEXTURE_2D,Z,0,0,It,Bt,H,vt),k.unbindTexture()},this.copyTextureToTexture=function(T,z,Z=null,J=null,H=0){T.isTexture!==!0&&(br("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,T=arguments[1],z=arguments[2],H=arguments[3]||0,Z=null);let vt,It,Bt,zt,Gt,Zt,Ht,re,ve,ye=T.isCompressedTexture?T.mipmaps[H]:T.image;Z!==null?(vt=Z.max.x-Z.min.x,It=Z.max.y-Z.min.y,Bt=Z.isBox3?Z.max.z-Z.min.z:1,zt=Z.min.x,Gt=Z.min.y,Zt=Z.isBox3?Z.min.z:0):(vt=ye.width,It=ye.height,Bt=ye.depth||1,zt=0,Gt=0,Zt=0),J!==null?(Ht=J.x,re=J.y,ve=J.z):(Ht=0,re=0,ve=0);let rn=qt.convert(z.format),ce=qt.convert(z.type),kt;z.isData3DTexture?(A.setTexture3D(z,0),kt=I.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(A.setTexture2DArray(z,0),kt=I.TEXTURE_2D_ARRAY):(A.setTexture2D(z,0),kt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,z.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,z.unpackAlignment);let $n=I.getParameter(I.UNPACK_ROW_LENGTH),le=I.getParameter(I.UNPACK_IMAGE_HEIGHT),An=I.getParameter(I.UNPACK_SKIP_PIXELS),os=I.getParameter(I.UNPACK_SKIP_ROWS),dn=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ye.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ye.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,zt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Gt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Zt);let ur=T.isDataArrayTexture||T.isData3DTexture,Me=z.isDataArrayTexture||z.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let zn=lt.get(T),dr=lt.get(z),vn=lt.get(zn.__renderTarget),xi=lt.get(dr.__renderTarget);k.bindFramebuffer(I.READ_FRAMEBUFFER,vn.__webglFramebuffer),k.bindFramebuffer(I.DRAW_FRAMEBUFFER,xi.__webglFramebuffer);for(let _i=0;_i<Bt;_i++)ur&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,lt.get(T).__webglTexture,H,Zt+_i),T.isDepthTexture?(Me&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,lt.get(z).__webglTexture,H,ve+_i),I.blitFramebuffer(zt,Gt,vt,It,Ht,re,vt,It,I.DEPTH_BUFFER_BIT,I.NEAREST)):Me?I.copyTexSubImage3D(kt,H,Ht,re,ve+_i,zt,Gt,vt,It):I.copyTexSubImage2D(kt,H,Ht,re,ve+_i,zt,Gt,vt,It);k.bindFramebuffer(I.READ_FRAMEBUFFER,null),k.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Me?T.isDataTexture||T.isData3DTexture?I.texSubImage3D(kt,H,Ht,re,ve,vt,It,Bt,rn,ce,ye.data):z.isCompressedArrayTexture?I.compressedTexSubImage3D(kt,H,Ht,re,ve,vt,It,Bt,rn,ye.data):I.texSubImage3D(kt,H,Ht,re,ve,vt,It,Bt,rn,ce,ye):T.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,H,Ht,re,vt,It,rn,ce,ye.data):T.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,H,Ht,re,ye.width,ye.height,rn,ye.data):I.texSubImage2D(I.TEXTURE_2D,H,Ht,re,vt,It,rn,ce,ye);I.pixelStorei(I.UNPACK_ROW_LENGTH,$n),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,le),I.pixelStorei(I.UNPACK_SKIP_PIXELS,An),I.pixelStorei(I.UNPACK_SKIP_ROWS,os),I.pixelStorei(I.UNPACK_SKIP_IMAGES,dn),H===0&&z.generateMipmaps&&I.generateMipmap(kt),k.unbindTexture()},this.copyTextureToTexture3D=function(T,z,Z=null,J=null,H=0){return T.isTexture!==!0&&(br("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,J=arguments[1]||null,T=arguments[2],z=arguments[3],H=arguments[4]||0),br('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,z,Z,J,H)},this.initRenderTarget=function(T){lt.get(T).__webglFramebuffer===void 0&&A.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?A.setTextureCube(T,0):T.isData3DTexture?A.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?A.setTexture2DArray(T,0):A.setTexture2D(T,0),k.unbindTexture()},this.resetState=function(){R=0,C=0,D=null,k.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};var Lr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Xt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Dr=class extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},na=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=rl,this.updateRanges=[],this.version=0,this.uuid=oi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},en=new U,Nr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=kn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=me(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=kn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=kn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=kn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=kn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array),r=me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Be(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ur=class extends Pi{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ms,xr=new U,bs=new U,Ss=new U,Es=new yt,_r=new yt,xd=new ae,Io=new U,vr=new U,Po=new U,zu=new yt,mc=new yt,Hu=new yt,ia=class extends Ke{constructor(t=new Ur){if(super(),this.isSprite=!0,this.type="Sprite",Ms===void 0){Ms=new Ge;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new na(e,5);Ms.setIndex([0,1,2,0,2,3]),Ms.setAttribute("position",new Nr(n,3,0,!1)),Ms.setAttribute("uv",new Nr(n,2,3,!1))}this.geometry=Ms,this.material=t,this.center=new yt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),bs.setFromMatrixScale(this.matrixWorld),xd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ss.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&bs.multiplyScalar(-Ss.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Lo(Io.set(-.5,-.5,0),Ss,o,bs,s,r),Lo(vr.set(.5,-.5,0),Ss,o,bs,s,r),Lo(Po.set(.5,.5,0),Ss,o,bs,s,r),zu.set(0,0),mc.set(1,0),Hu.set(1,1);let a=t.ray.intersectTriangle(Io,vr,Po,!1,xr);if(a===null&&(Lo(vr.set(-.5,.5,0),Ss,o,bs,s,r),mc.set(0,1),a=t.ray.intersectTriangle(Io,Po,vr,!1,xr),a===null))return;let c=t.ray.origin.distanceTo(xr);c<t.near||c>t.far||e.push({distance:c,point:xr.clone(),uv:wi.getInterpolation(xr,Io,vr,Po,zu,mc,Hu,new yt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Lo(i,t,e,n,s,r){Es.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(_r.x=r*Es.x-s*Es.y,_r.y=s*Es.x+r*Es.y):_r.copy(Es),i.copy(t),i.x+=_r.x,i.y+=_r.y,i.applyMatrix4(xd)}var El=class extends on{constructor(t=null,e=1,n=1,s,r,o,a,c,h=mn,u=mn,f,l){super(null,o,a,c,h,u,s,r,f,l),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Or=class extends Be{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ts=new ae,ku=new ae,Do=[],Vu=new hi,f_=new ae,yr=new wt,Mr=new Yi,sa=class extends wt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Or(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,f_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new hi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ts),Vu.copy(t.boundingBox).applyMatrix4(Ts),this.boundingBox.union(Vu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ts),Mr.copy(t.boundingSphere).applyMatrix4(Ts),this.boundingSphere.union(Mr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(yr.geometry=this.geometry,yr.material=this.material,yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mr.copy(this.boundingSphere),Mr.applyMatrix4(n),t.ray.intersectsSphere(Mr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ts),ku.multiplyMatrices(n,Ts),yr.matrixWorld=ku,yr.raycast(t,Do);for(let o=0,a=Do.length;o<a;o++){let c=Do[o];c.instanceId=r,c.object=this,e.push(c)}Do.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Or(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new El(new Float32Array(s*this.count),s,this.count,$l,Gn));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<n.length;h++)o+=n[h];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Wn=class extends on{constructor(t,e,n,s,r,o,a,c,h){super(t,e,n,s,r,o,a,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,h;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),h=n[s]-o,h<0)a=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],l=n[s+1]-u,d=(o-u)/l;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new yt:new U);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new U,s=[],r=[],o=[],a=new U,c=new ae;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new U)}r[0]=new U,o[0]=new U;let h=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),l=Math.abs(s[0].z);u<=h&&(h=u,n.set(1,0,0)),f<=h&&(h=f,n.set(0,1,0)),l<=h&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Je(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Je(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Fr=class extends Mn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new yt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),l=c-this.aX,d=h-this.aY;c=l*u-d*f+this.aX,h=l*f+d*u+this.aY}return n.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Tl=class extends Fr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function nh(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,h){s(o,a,h*(a-r),h*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,h,u,f){let l=(o-r)/h-(a-r)/(h+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+f)+(c-a)/f;l*=u,d*=u,s(o,a,l,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var No=new U,gc=new nh,xc=new nh,_c=new nh,wl=class extends Mn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let h,u;this.closed||a>0?h=s[(a-1)%r]:(No.subVectors(s[0],s[1]).add(s[0]),h=No);let f=s[a%r],l=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(No.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=No),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(h.distanceToSquared(f),d),y=Math.pow(f.distanceToSquared(l),d),m=Math.pow(l.distanceToSquared(u),d);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),gc.initNonuniformCatmullRom(h.x,f.x,l.x,u.x,g,y,m),xc.initNonuniformCatmullRom(h.y,f.y,l.y,u.y,g,y,m),_c.initNonuniformCatmullRom(h.z,f.z,l.z,u.z,g,y,m)}else this.curveType==="catmullrom"&&(gc.initCatmullRom(h.x,f.x,l.x,u.x,this.tension),xc.initCatmullRom(h.y,f.y,l.y,u.y,this.tension),_c.initCatmullRom(h.z,f.z,l.z,u.z,this.tension));return n.set(gc.calc(c),xc.calc(c),_c.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Gu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function p_(i,t){let e=1-i;return e*e*t}function m_(i,t){return 2*(1-i)*i*t}function g_(i,t){return i*i*t}function Tr(i,t,e,n){return p_(i,t)+m_(i,e)+g_(i,n)}function x_(i,t){let e=1-i;return e*e*e*t}function __(i,t){let e=1-i;return 3*e*e*i*t}function v_(i,t){return 3*(1-i)*i*i*t}function y_(i,t){return i*i*i*t}function wr(i,t,e,n,s){return x_(i,t)+__(i,e)+v_(i,n)+y_(i,s)}var ra=class extends Mn{constructor(t=new yt,e=new yt,n=new yt,s=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new yt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(wr(t,s.x,r.x,o.x,a.x),wr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Al=class extends Mn{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(wr(t,s.x,r.x,o.x,a.x),wr(t,s.y,r.y,o.y,a.y),wr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},oa=class extends Mn{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rl=class extends Mn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},aa=class extends Mn{constructor(t=new yt,e=new yt,n=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new yt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Tr(t,s.x,r.x,o.x),Tr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Cl=class extends Mn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Tr(t,s.x,r.x,o.x),Tr(t,s.y,r.y,o.y),Tr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ca=class extends Mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],h=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Gu(a,c.x,h.x,u.x,f.x),Gu(a,c.y,h.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new yt().fromArray(s))}return this}},Il=Object.freeze({__proto__:null,ArcCurve:Tl,CatmullRomCurve3:wl,CubicBezierCurve:ra,CubicBezierCurve3:Al,EllipseCurve:Fr,LineCurve:oa,LineCurve3:Rl,QuadraticBezierCurve:aa,QuadraticBezierCurve3:Cl,SplineCurve:ca}),Pl=class extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Il[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),h=c===0?0:1-o/c;return a.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let h=0;h<c.length;h++){let u=c[h];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Il[s.type]().fromJSON(s))}return this}},la=class extends Pl{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new oa(this.currentPoint.clone(),new yt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new aa(this.currentPoint.clone(),new yt(t,e),new yt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new ra(this.currentPoint.clone(),new yt(t,e),new yt(n,s),new yt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ca(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let h=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+h,e+u,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let h=new Fr(t,e,n,s,r,o,a,c);if(this.curves.length>0){let f=h.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(h);let u=h.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Bs=class i extends Ge{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],h=new U,u=new yt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,l=3;f<=e;f++,l+=3){let d=n+f/e*s;h.x=t*Math.cos(d),h.y=t*Math.sin(d),o.push(h.x,h.y,h.z),a.push(0,0,1),u.x=(o[l]/t+1)/2,u.y=(o[l+1]/t+1)/2,c.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ee(o,3)),this.setAttribute("normal",new ee(a,3)),this.setAttribute("uv",new ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ze=class i extends Ge{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],l=[],d=[],g=0,y=[],m=n/2,p=0;E(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new ee(f,3)),this.setAttribute("normal",new ee(l,3)),this.setAttribute("uv",new ee(d,2));function E(){let v=new U,L=new U,R=0,C=(e-t)/n;for(let D=0;D<=r;D++){let x=[],M=D/r,N=M*(e-t)+t;for(let q=0;q<=s;q++){let G=q/s,j=G*c+a,ot=Math.sin(j),Y=Math.cos(j);L.x=N*ot,L.y=-M*n+m,L.z=N*Y,f.push(L.x,L.y,L.z),v.set(ot,C,Y).normalize(),l.push(v.x,v.y,v.z),d.push(G,1-M),x.push(g++)}y.push(x)}for(let D=0;D<s;D++)for(let x=0;x<r;x++){let M=y[x][D],N=y[x+1][D],q=y[x+1][D+1],G=y[x][D+1];(t>0||x!==0)&&(u.push(M,N,G),R+=3),(e>0||x!==r-1)&&(u.push(N,q,G),R+=3)}h.addGroup(p,R,0),p+=R}function _(v){let L=g,R=new yt,C=new U,D=0,x=v===!0?t:e,M=v===!0?1:-1;for(let q=1;q<=s;q++)f.push(0,m*M,0),l.push(0,M,0),d.push(.5,.5),g++;let N=g;for(let q=0;q<=s;q++){let j=q/s*c+a,ot=Math.cos(j),Y=Math.sin(j);C.x=x*Y,C.y=m*M,C.z=x*ot,f.push(C.x,C.y,C.z),l.push(0,M,0),R.x=ot*.5+.5,R.y=Y*.5*M+.5,d.push(R.x,R.y),g++}for(let q=0;q<s;q++){let G=L+q,j=N+q;v===!0?u.push(j,j+1,G):u.push(j+1,j,G),D+=3}h.addGroup(p,D,v===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ln=class i extends ze{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ll=class i extends Ge{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),h(n),u(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(E){let _=new U,v=new U,L=new U;for(let R=0;R<e.length;R+=3)d(e[R+0],_),d(e[R+1],v),d(e[R+2],L),c(_,v,L,E)}function c(E,_,v,L){let R=L+1,C=[];for(let D=0;D<=R;D++){C[D]=[];let x=E.clone().lerp(v,D/R),M=_.clone().lerp(v,D/R),N=R-D;for(let q=0;q<=N;q++)q===0&&D===R?C[D][q]=x:C[D][q]=x.clone().lerp(M,q/N)}for(let D=0;D<R;D++)for(let x=0;x<2*(R-D)-1;x++){let M=Math.floor(x/2);x%2===0?(l(C[D][M+1]),l(C[D+1][M]),l(C[D][M])):(l(C[D][M+1]),l(C[D+1][M+1]),l(C[D+1][M]))}}function h(E){let _=new U;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(E),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function u(){let E=new U;for(let _=0;_<r.length;_+=3){E.x=r[_+0],E.y=r[_+1],E.z=r[_+2];let v=m(E)/2/Math.PI+.5,L=p(E)/Math.PI+.5;o.push(v,1-L)}g(),f()}function f(){for(let E=0;E<o.length;E+=6){let _=o[E+0],v=o[E+2],L=o[E+4],R=Math.max(_,v,L),C=Math.min(_,v,L);R>.9&&C<.1&&(_<.2&&(o[E+0]+=1),v<.2&&(o[E+2]+=1),L<.2&&(o[E+4]+=1))}}function l(E){r.push(E.x,E.y,E.z)}function d(E,_){let v=E*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function g(){let E=new U,_=new U,v=new U,L=new U,R=new yt,C=new yt,D=new yt;for(let x=0,M=0;x<r.length;x+=9,M+=6){E.set(r[x+0],r[x+1],r[x+2]),_.set(r[x+3],r[x+4],r[x+5]),v.set(r[x+6],r[x+7],r[x+8]),R.set(o[M+0],o[M+1]),C.set(o[M+2],o[M+3]),D.set(o[M+4],o[M+5]),L.copy(E).add(_).add(v).divideScalar(3);let N=m(L);y(R,M+0,E,N),y(C,M+2,_,N),y(D,M+4,v,N)}}function y(E,_,v,L){L<0&&E.x===1&&(o[_]=E.x-1),v.x===0&&v.z===0&&(o[_]=L/2/Math.PI+.5)}function m(E){return Math.atan2(E.z,-E.x)}function p(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var ji=class extends la{constructor(t){super(t),this.uuid=oi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new la().fromJSON(s))}return this}},M_={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=_d(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,h,u,f,l,d;if(n&&(r=w_(i,t,r,e)),i.length>80*e){a=h=i[0],c=u=i[1];for(let g=e;g<s;g+=e)f=i[g],l=i[g+1],f<a&&(a=f),l<c&&(c=l),f>h&&(h=f),l>u&&(u=l);d=Math.max(h-a,u-c),d=d!==0?32767/d:0}return Br(r,o,e,a,c,d,0),o}};function _d(i,t,e,n,s){let r,o;if(s===F_(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Wu(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Wu(r,i[r],i[r+1],o);return o&&xa(o,o.next)&&(Hr(o),o=o.next),o}function Zi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(xa(e,e.next)||Te(e.prev,e,e.next)===0)){if(Hr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Br(i,t,e,n,s,r,o){if(!i)return;!o&&r&&P_(i,n,s,r);let a=i,c,h;for(;i.prev!==i.next;){if(c=i.prev,h=i.next,r?S_(i,n,s,r):b_(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(h.i/e|0),Hr(i),i=h.next,a=h.next;continue}if(i=h,i===a){o?o===1?(i=E_(Zi(i),t,e),Br(i,t,e,n,s,r,2)):o===2&&T_(i,t,e,n,s,r):Br(Zi(i),t,e,n,s,r,1);break}}}function b_(i){let t=i.prev,e=i,n=i.next;if(Te(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,h=n.y,u=s<r?s<o?s:o:r<o?r:o,f=a<c?a<h?a:h:c<h?c:h,l=s>r?s>o?s:o:r>o?r:o,d=a>c?a>h?a:h:c>h?c:h,g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=l&&g.y>=f&&g.y<=d&&As(s,a,r,c,o,h,g.x,g.y)&&Te(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function S_(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Te(s,r,o)>=0)return!1;let a=s.x,c=r.x,h=o.x,u=s.y,f=r.y,l=o.y,d=a<c?a<h?a:h:c<h?c:h,g=u<f?u<l?u:l:f<l?f:l,y=a>c?a>h?a:h:c>h?c:h,m=u>f?u>l?u:l:f>l?f:l,p=Dl(d,g,t,e,n),E=Dl(y,m,t,e,n),_=i.prevZ,v=i.nextZ;for(;_&&_.z>=p&&v&&v.z<=E;){if(_.x>=d&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&As(a,u,c,f,h,l,_.x,_.y)&&Te(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=d&&v.x<=y&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&As(a,u,c,f,h,l,v.x,v.y)&&Te(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&As(a,u,c,f,h,l,_.x,_.y)&&Te(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=E;){if(v.x>=d&&v.x<=y&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&As(a,u,c,f,h,l,v.x,v.y)&&Te(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function E_(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!xa(s,r)&&vd(s,n,n.next,r)&&zr(s,r)&&zr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Hr(n),Hr(n.next),n=i=r),n=n.next}while(n!==i);return Zi(n)}function T_(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&N_(o,a)){let c=yd(o,a);o=Zi(o,o.next),c=Zi(c,c.next),Br(o,t,e,n,s,r,0),Br(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function w_(i,t,e,n){let s=[],r,o,a,c,h;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,h=_d(i,a,c,n,!1),h===h.next&&(h.steiner=!0),s.push(D_(h));for(s.sort(A_),r=0;r<s.length;r++)e=R_(s[r],e);return e}function A_(i,t){return i.x-t.x}function R_(i,t){let e=C_(i,t);if(!e)return t;let n=yd(e,i);return Zi(n,n.next),Zi(e,e.next)}function C_(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let l=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(l<=r&&l>n&&(n=l,s=e.x<e.next.x?e:e.next,l===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,h=s.y,u=1/0,f;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&As(o<h?r:n,o,c,h,o<h?n:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),zr(e,i)&&(f<u||f===u&&(e.x>s.x||e.x===s.x&&I_(s,e)))&&(s=e,u=f)),e=e.next;while(e!==a);return s}function I_(i,t){return Te(i.prev,i,t.prev)<0&&Te(t.next,i,i.next)<0}function P_(i,t,e,n){let s=i;do s.z===0&&(s.z=Dl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,L_(s)}function L_(i){let t,e,n,s,r,o,a,c,h=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<h&&(a++,n=n.nextZ,!!n);t++);for(c=h;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,h*=2}while(o>1);return i}function Dl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function D_(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function As(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function N_(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!U_(i,t)&&(zr(i,t)&&zr(t,i)&&O_(i,t)&&(Te(i.prev,i,t.prev)||Te(i,t.prev,t))||xa(i,t)&&Te(i.prev,i,i.next)>0&&Te(t.prev,t,t.next)>0)}function Te(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function xa(i,t){return i.x===t.x&&i.y===t.y}function vd(i,t,e,n){let s=Oo(Te(i,t,e)),r=Oo(Te(i,t,n)),o=Oo(Te(e,n,i)),a=Oo(Te(e,n,t));return!!(s!==r&&o!==a||s===0&&Uo(i,e,t)||r===0&&Uo(i,n,t)||o===0&&Uo(e,i,n)||a===0&&Uo(e,t,n))}function Uo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Oo(i){return i>0?1:i<0?-1:0}function U_(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&vd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function zr(i,t){return Te(i.prev,i,i.next)<0?Te(i,t,i.next)>=0&&Te(i,i.prev,t)>=0:Te(i,t,i.prev)<0||Te(i,i.next,t)<0}function O_(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function yd(i,t){let e=new Nl(i.i,i.x,i.y),n=new Nl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Wu(i,t,e,n){let s=new Nl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Hr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Nl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function F_(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Ar=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Xu(t),qu(n,t);let o=t.length;e.forEach(Xu);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,qu(n,e[c]);let a=M_.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Xu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function qu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var zs=class i extends Ge{constructor(t=new ji([new yt(.5,.5),new yt(-.5,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let h=t[a];o(h)}this.setAttribute("position",new ee(s,3)),this.setAttribute("uv",new ee(r,2)),this.computeVertexNormals();function o(a){let c=[],h=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,l=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,E=e.UVGenerator!==void 0?e.UVGenerator:B_,_,v=!1,L,R,C,D;p&&(_=p.getSpacedPoints(u),v=!0,l=!1,L=p.computeFrenetFrames(u,!1),R=new U,C=new U,D=new U),l||(m=0,d=0,g=0,y=0);let x=a.extractPoints(h),M=x.shape,N=x.holes;if(!Ar.isClockWise(M)){M=M.reverse();for(let Q=0,K=N.length;Q<K;Q++){let I=N[Q];Ar.isClockWise(I)&&(N[Q]=I.reverse())}}let G=Ar.triangulateShape(M,N),j=M;for(let Q=0,K=N.length;Q<K;Q++){let I=N[Q];M=M.concat(I)}function ot(Q,K,I){return K||console.error("THREE.ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(K,I)}let Y=M.length,mt=G.length;function V(Q,K,I){let st,$,w,k=Q.x-K.x,ut=Q.y-K.y,lt=I.x-Q.x,A=I.y-Q.y,b=k*k+ut*ut,B=k*A-ut*lt;if(Math.abs(B)>Number.EPSILON){let tt=Math.sqrt(b),dt=Math.sqrt(lt*lt+A*A),rt=K.x-ut/tt,Ut=K.y+k/tt,Et=I.x-A/dt,At=I.y+lt/dt,Yt=((Et-rt)*A-(At-Ut)*lt)/(k*A-ut*lt);st=rt+k*Yt-Q.x,$=Ut+ut*Yt-Q.y;let gt=st*st+$*$;if(gt<=2)return new yt(st,$);w=Math.sqrt(gt/2)}else{let tt=!1;k>Number.EPSILON?lt>Number.EPSILON&&(tt=!0):k<-Number.EPSILON?lt<-Number.EPSILON&&(tt=!0):Math.sign(ut)===Math.sign(A)&&(tt=!0),tt?(st=-ut,$=k,w=Math.sqrt(b)):(st=k,$=ut,w=Math.sqrt(b/2))}return new yt(st/w,$/w)}let ht=[];for(let Q=0,K=j.length,I=K-1,st=Q+1;Q<K;Q++,I++,st++)I===K&&(I=0),st===K&&(st=0),ht[Q]=V(j[Q],j[I],j[st]);let xt=[],_t,Ot=ht.concat();for(let Q=0,K=N.length;Q<K;Q++){let I=N[Q];_t=[];for(let st=0,$=I.length,w=$-1,k=st+1;st<$;st++,w++,k++)w===$&&(w=0),k===$&&(k=0),_t[st]=V(I[st],I[w],I[k]);xt.push(_t),Ot=Ot.concat(_t)}for(let Q=0;Q<m;Q++){let K=Q/m,I=d*Math.cos(K*Math.PI/2),st=g*Math.sin(K*Math.PI/2)+y;for(let $=0,w=j.length;$<w;$++){let k=ot(j[$],ht[$],st);O(k.x,k.y,-I)}for(let $=0,w=N.length;$<w;$++){let k=N[$];_t=xt[$];for(let ut=0,lt=k.length;ut<lt;ut++){let A=ot(k[ut],_t[ut],st);O(A.x,A.y,-I)}}}let Wt=g+y;for(let Q=0;Q<Y;Q++){let K=l?ot(M[Q],Ot[Q],Wt):M[Q];v?(C.copy(L.normals[0]).multiplyScalar(K.x),R.copy(L.binormals[0]).multiplyScalar(K.y),D.copy(_[0]).add(C).add(R),O(D.x,D.y,D.z)):O(K.x,K.y,0)}for(let Q=1;Q<=u;Q++)for(let K=0;K<Y;K++){let I=l?ot(M[K],Ot[K],Wt):M[K];v?(C.copy(L.normals[Q]).multiplyScalar(I.x),R.copy(L.binormals[Q]).multiplyScalar(I.y),D.copy(_[Q]).add(C).add(R),O(D.x,D.y,D.z)):O(I.x,I.y,f/u*Q)}for(let Q=m-1;Q>=0;Q--){let K=Q/m,I=d*Math.cos(K*Math.PI/2),st=g*Math.sin(K*Math.PI/2)+y;for(let $=0,w=j.length;$<w;$++){let k=ot(j[$],ht[$],st);O(k.x,k.y,f+I)}for(let $=0,w=N.length;$<w;$++){let k=N[$];_t=xt[$];for(let ut=0,lt=k.length;ut<lt;ut++){let A=ot(k[ut],_t[ut],st);v?O(A.x,A.y+_[u-1].y,_[u-1].x+I):O(A.x,A.y,f+I)}}}et(),X();function et(){let Q=s.length/3;if(l){let K=0,I=Y*K;for(let st=0;st<mt;st++){let $=G[st];W($[2]+I,$[1]+I,$[0]+I)}K=u+m*2,I=Y*K;for(let st=0;st<mt;st++){let $=G[st];W($[0]+I,$[1]+I,$[2]+I)}}else{for(let K=0;K<mt;K++){let I=G[K];W(I[2],I[1],I[0])}for(let K=0;K<mt;K++){let I=G[K];W(I[0]+Y*u,I[1]+Y*u,I[2]+Y*u)}}n.addGroup(Q,s.length/3-Q,0)}function X(){let Q=s.length/3,K=0;P(j,K),K+=j.length;for(let I=0,st=N.length;I<st;I++){let $=N[I];P($,K),K+=$.length}n.addGroup(Q,s.length/3-Q,1)}function P(Q,K){let I=Q.length;for(;--I>=0;){let st=I,$=I-1;$<0&&($=Q.length-1);for(let w=0,k=u+m*2;w<k;w++){let ut=Y*w,lt=Y*(w+1),A=K+st+ut,b=K+$+ut,B=K+$+lt,tt=K+st+lt;it(A,b,B,tt)}}}function O(Q,K,I){c.push(Q),c.push(K),c.push(I)}function W(Q,K,I){pt(Q),pt(K),pt(I);let st=s.length/3,$=E.generateTopUV(n,s,st-3,st-2,st-1);Mt($[0]),Mt($[1]),Mt($[2])}function it(Q,K,I,st){pt(Q),pt(K),pt(st),pt(K),pt(I),pt(st);let $=s.length/3,w=E.generateSideWallUV(n,s,$-6,$-3,$-2,$-1);Mt(w[0]),Mt(w[1]),Mt(w[3]),Mt(w[1]),Mt(w[2]),Mt(w[3])}function pt(Q){s.push(c[Q*3+0]),s.push(c[Q*3+1]),s.push(c[Q*3+2])}function Mt(Q){r.push(Q.x),r.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return z_(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Il[s.type]().fromJSON(s)),new i(n,t.options)}},B_={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],h=t[s*3],u=t[s*3+1];return[new yt(r,o),new yt(a,c),new yt(h,u)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],h=t[n*3],u=t[n*3+1],f=t[n*3+2],l=t[s*3],d=t[s*3+1],g=t[s*3+2],y=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-u)<Math.abs(o-h)?[new yt(o,1-c),new yt(h,1-f),new yt(l,1-g),new yt(y,1-p)]:[new yt(a,1-c),new yt(u,1-f),new yt(d,1-g),new yt(m,1-p)]}};function z_(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Hs=class i extends Ll{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ui=class i extends Ge{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],h=[],u=[],f=t,l=(e-t)/s,d=new U,g=new yt;for(let y=0;y<=s;y++){for(let m=0;m<=n;m++){let p=r+m/n*o;d.x=f*Math.cos(p),d.y=f*Math.sin(p),c.push(d.x,d.y,d.z),h.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,u.push(g.x,g.y)}f+=l}for(let y=0;y<s;y++){let m=y*(n+1);for(let p=0;p<n;p++){let E=p+m,_=E,v=E+n+1,L=E+n+2,R=E+1;a.push(_,v,R),a.push(v,L,R)}}this.setIndex(a),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ln=class i extends Ge{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),h=0,u=[],f=new U,l=new U,d=[],g=[],y=[],m=[];for(let p=0;p<=n;p++){let E=[],_=p/n,v=0;p===0&&o===0?v=.5/e:p===n&&c===Math.PI&&(v=-.5/e);for(let L=0;L<=e;L++){let R=L/e;f.x=-t*Math.cos(s+R*r)*Math.sin(o+_*a),f.y=t*Math.cos(o+_*a),f.z=t*Math.sin(s+R*r)*Math.sin(o+_*a),g.push(f.x,f.y,f.z),l.copy(f).normalize(),y.push(l.x,l.y,l.z),m.push(R+v,1-_),E.push(h++)}u.push(E)}for(let p=0;p<n;p++)for(let E=0;E<e;E++){let _=u[p][E+1],v=u[p][E],L=u[p+1][E],R=u[p+1][E+1];(p!==0||o>0)&&d.push(_,v,R),(p!==n-1||c<Math.PI)&&d.push(v,L,R)}this.setIndex(d),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(y,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Dn=class i extends Ge{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],h=[],u=new U,f=new U,l=new U;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let y=g/s*r,m=d/n*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(y),f.y=(t+e*Math.cos(m))*Math.sin(y),f.z=e*Math.sin(m),a.push(f.x,f.y,f.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),l.subVectors(f,u).normalize(),c.push(l.x,l.y,l.z),h.push(g/s),h.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let y=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,E=(s+1)*d+g;o.push(y,m,E),o.push(m,p,E)}this.setIndex(o),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(c,3)),this.setAttribute("uv",new ee(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Nn=class extends Pi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ad,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Fo(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function H_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ks=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ul=class extends ks{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wh,endingEnd:Wh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xh:r=t,a=2*e-n;break;case qh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Xh:o=t,c=2*n-e;break;case qh:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let h=(n-e)*.5,u=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,u=this._offsetPrev,f=this._offsetNext,l=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),y=g*g,m=y*g,p=-l*m+2*l*y-l*g,E=(1+l)*m+(-1.5-2*l)*y+(-.5+l)*g+1,_=(-1-d)*m+(1.5+d)*y+.5*g,v=d*m-d*y;for(let L=0;L!==a;++L)r[L]=p*o[u+L]+E*o[h+L]+_*o[c+L]+v*o[f+L];return r}},Ol=class extends ks{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,u=(n-e)/(s-e),f=1-u;for(let l=0;l!==a;++l)r[l]=o[h+l]*f+o[c+l]*u;return r}},Fl=class extends ks{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Un=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fo(e,this.TimeBufferType),this.values=Fo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Fo(t.times,Array),values:Fo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ul(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Go:e=this.InterpolantFactoryMethodDiscrete;break;case sl:e=this.InterpolantFactoryMethodLinear;break;case Ha:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Go;case this.InterpolantFactoryMethodLinear:return sl;case this.InterpolantFactoryMethodSmooth:return Ha}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&H_(s))for(let a=0,c=s.length;a!==c;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ha,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,h=t[a],u=t[a+1];if(h!==u&&(a!==1||h!==t[0]))if(s)c=!0;else{let f=a*n,l=f-n,d=f+n;for(let g=0;g!==n;++g){let y=e[f+g];if(y!==e[l+g]||y!==e[d+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,l=o*n;for(let d=0;d!==n;++d)e[l+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,h=0;h!==n;++h)e[c+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=sl;var Ji=class extends Un{constructor(t,e,n){super(t,e,n)}};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Go;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Bl=class extends Un{};Bl.prototype.ValueTypeName="color";var zl=class extends Un{};zl.prototype.ValueTypeName="number";var Hl=class extends ks{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),h=t*a;for(let u=h+a;h!==u;h+=4)Ve.slerpFlat(r,0,o,h-a,o,h,c);return r}},ha=class extends Un{InterpolantFactoryMethodLinear(t){return new Hl(this.times,this.values,this.getValueSize(),t)}};ha.prototype.ValueTypeName="quaternion";ha.prototype.InterpolantFactoryMethodSmooth=void 0;var $i=class extends Un{constructor(t,e,n){super(t,e,n)}};$i.prototype.ValueTypeName="string";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Go;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var kl=class extends Un{};kl.prototype.ValueTypeName="vector";var Vl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return h.push(u,f),this},this.removeHandler=function(u){let f=h.indexOf(u);return f!==-1&&h.splice(f,2),this},this.getHandler=function(u){for(let f=0,l=h.length;f<l;f+=2){let d=h[f],g=h[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null}}},k_=new Vl,Gl=class{constructor(t){this.manager=t!==void 0?t:k_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Gl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ua=class extends Ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},kr=class extends ua{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},vc=new ae,Yu=new U,ju=new U,Wl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ir,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Yu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Yu),ju.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ju),e.updateMatrixWorld(),vc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(vc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Xl=class extends Wl{constructor(){super(new Qo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vr=class extends ua{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new Xl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ih="\\[\\]\\.:\\/",V_=new RegExp("["+ih+"]","g"),sh="[^"+ih+"]",G_="[^"+ih.replace("\\.","")+"]",W_=/((?:WC+[\/:])*)/.source.replace("WC",sh),X_=/(WCOD+)?/.source.replace("WCOD",G_),q_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sh),Y_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sh),j_=new RegExp("^"+W_+X_+q_+Y_+"$"),Z_=["material","materials","bones","map"],ql=class{constructor(t,e,n){let s=n||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Se=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(V_,"")}static parseTrackName(t){let e=j_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Z_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=ql;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Vv=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Yl);function Xs(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Ge,h=0;for(let u=0;u<i.length;++u){let f=i[u],l=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),l++}if(l!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,d,u),h+=d}}if(e){let u=0,f=[];for(let l=0;l<i.length;++l){let d=i[l].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+u);u+=i[l].attributes.position.count}c.setIndex(f)}for(let u in r){let f=Md(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let l=0;l<f;++l){let d=[];for(let y=0;y<o[u].length;++y)d.push(o[u][y][l]);let g=Md(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Md(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){let u=i[h];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new Be(o,e,n),c=0;for(let h=0;h<i.length;++h){let u=i[h];if(u.isInterleavedBufferAttribute){let f=c/e;for(let l=0,d=u.count;l<d;l++)for(let g=0;g<e;g++){let y=u.getComponent(l,g);a.setComponent(l+f,g,y)}}else o.set(u.array,c);c+=u.count*e}return s!==void 0&&(a.gpuType=s),a}var bt={oliva:5991226,olivaOsc:4147752,arena:13811604,khaki:11048552,gris:7172984,grisOsc:3817284,negro:1908772,naranja:16747039,rojo:15026235,azul:4172277,tierra:9071173,tierraOsc:6178352,pasto:8364618,pastoOsc:6259256,saco:13217914},js={};function ne(i,t={}){let e=i+JSON.stringify(t);return js[e]??(js[e]=new Nn({color:i,roughness:.8,metalness:.1,flatShading:!0,...t}))}var Nt=(i,t,e,n,s)=>new wt(new De(i,t,e),ne(n,s)),Ee=(i,t,e,n,s=8,r)=>new wt(new ze(i,t,e,s),ne(n,r)),On=(i,t,e=8,n)=>new wt(new ln(i,e,Math.max(4,e/2)),ne(t,n)),at=(i,t=0,e=0,n=0)=>(i.position.set(t,e,n),i);function Xn(i){return i.traverse(t=>{t.isMesh&&(t.castShadow=!0,t.receiveShadow=!0)}),i}var rh=3669898,qs=16726843;function Wr(i,t="#1d2024",e="#ff8a1f"){let n="ins"+i+t+e;if(!js[n]){let s=document.createElement("canvas");s.width=128,s.height=64;let r=s.getContext("2d");r.fillStyle=t,r.fillRect(0,0,128,64),r.fillStyle=e,r.font="italic 900 40px Inter, sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillText(i,64,34);let o=new Wn(s);o.colorSpace=Ie,js[n]=new Nn({map:o,roughness:.7})}return new wt(new cn(.5,.25),js[n])}function J_(i,t,e,n,s,r=7,o=1){let a=o,c=()=>(a=(a*9301+49297)%233280)/233280;for(let h=0;h<r;h++){let u=Nt(t*(.18+c()*.25),.012,e*(.12+c()*.2),s[h%s.length]);u.rotation.y=c()*3,i.add(at(u,(c()-.5)*t*.7,n,(c()-.5)*e*.7))}}function Ys(i,t,e,n,s,r={}){i.add(at(Ee(s*.22,s*.26,.2,r.motor??bt.grisOsc,8),t,e,n)),i.add(at(Ee(.03,.03,.1,bt.negro,6),t,e+.14,n));let o=at(Ee(s,s,.01,r.tinte??14673642,24,{transparent:!0,opacity:.2,depthWrite:!1}),t,e+.17,n);i.add(o);let a=at(Nt(s*1.85,.02,s*.16,bt.negro),t,e+.18,n);if(a.rotation.y=t*2.3+n,a.userData.aspa=!0,i.add(a),r.protector){let c=new wt(new Dn(s*1.04,.03,4,24),ne(r.protector));c.rotation.x=Math.PI/2,i.add(at(c,t,e+.17,n))}return r.luz&&i.add(at(On(.04,r.luz,6,{emissive:r.luz,emissiveIntensity:2.5}),t,e-.1,n)),o}function Xr(i,t,e,n,s,r,o,a){let c=Math.hypot(n-t,s-e),h=Nt(o,o*.8,c,a);h.rotation.y=Math.atan2(n-t,s-e),i.add(at(h,(t+n)/2,r,(e+s)/2))}function _a(i,t,e,n,s=.7){i.add(at(Nt(.2,.18,.45,bt.grisOsc),t,e,n));let r=Ee(.045,.045,s,bt.negro,6);r.rotation.x=Math.PI/2,i.add(at(r,t,e-.02,n+.2+s/2))}function $_(i,t,e,n){let s=Ee(.13,.13,.7,bt.grisOsc,8);s.rotation.x=Math.PI/2,i.add(at(s,t,e,n));for(let[r,o]of[[-.05,.04],[.05,.04],[0,-.05]]){let a=Ee(.035,.02,.06,bt.naranja,6);a.rotation.x=Math.PI/2,i.add(at(a,t+r,e+o,n+.37))}}function K_(i,t,e,n){let s=new Qt,r=Ee(.11,.11,.46,bt.olivaOsc,8);r.rotation.x=Math.PI/2,s.add(r);let o=Ee(0,.11,.16,bt.olivaOsc,8);o.rotation.x=Math.PI/2,s.add(at(o,0,0,.31)),s.add(at(Nt(.26,.02,.1,bt.negro),0,0,-.24)),s.add(at(Nt(.02,.26,.1,bt.negro),0,0,-.24)),s.add(at(Nt(.23,.03,.03,bt.naranja),0,0,.08)),i.add(at(s,t,e,n))}function qr(i,t,e){i.add(at(On(.14,bt.negro,10,{metalness:.5,roughness:.3}),0,t,e)),i.add(at(On(.06,2780630,8,{emissive:670352,emissiveIntensity:.6,roughness:.1}),0,t-.01,e+.12))}function Q_(i,t,e,n){for(let s of[-1,1])i.add(at(Nt(.05,e,.05,bt.negro),t*s,-e/2-.1,n*.3)),i.add(at(Nt(.05,e,.05,bt.negro),t*s,-e/2-.1,-n*.3)),i.add(at(Nt(.06,.05,n,bt.negro),t*s,-e-.1,0))}var tv={halcon(i,t){i.add(at(Nt(.38,.2,1,10988979),0,0,0)),i.add(at(Nt(.3,.12,.4,10988979),0,.14,-.1)),i.add(at(Nt(.4,.02,.14,bt.naranja),0,.105,.18));let e=at(new wt(new Ln(.17,.4,4),ne(10988979)),0,0,.68);e.rotation.x=Math.PI/2,e.rotation.y=Math.PI/4,i.add(e);for(let[s,r]of[[1,1],[-1,1],[1,-1],[-1,-1]])Xr(i,0,0,s*1.05,r*1.05,.02,.07,bt.negro),t.push(Ys(i,s*1.05,.06,r*1.05,.5,{luz:r>0?rh:16777215}));i.add(at(Nt(.02,.5,.02,bt.negro),-.1,.4,-.35)),i.add(at(On(.04,bt.naranja,6),-.1,.66,-.35)),qr(i,-.14,.4),_a(i,0,-.18,.05,.5);let n=Wr("H-03","#a7adb3","#1d2024");n.rotation.x=-Math.PI/2,i.add(at(n,0,.21,-.12)),i.scale.setScalar(.85)},avispa(i,t){i.add(at(Nt(.95,.32,1.25,bt.oliva),0,0,0));let e=at(Nt(.95,.22,.5,bt.oliva),0,-.04,.78);e.rotation.x=.35,i.add(e),i.add(at(Nt(.7,.16,.7,bt.oliva),0,.23,-.1)),J_(i,.95,1.25,.165,[bt.olivaOsc,8227406,3028256],8,3),i.add(at(Nt(.97,.05,.12,bt.naranja),0,.17,.42));for(let s of[-1,1]){i.add(at(Nt(.12,.12,2.3,bt.negro),.9*s,.05,0)),Xr(i,.45*s,0,.9*s,0,.05,.12,bt.negro);for(let r of[-1.1,1.1])t.push(Ys(i,.9*s,.12,r,.55,{protector:bt.olivaOsc,luz:r>0?rh:16777215}));$_(i,.62*s,-.16,.25)}qr(i,-.2,.55),_a(i,0,-.25,.1);let n=Wr("A-07");n.rotation.x=-Math.PI/2,i.add(at(n,0,.315,-.2))},toro(i,t){let e=at(Ee(.75,.85,.42,bt.olivaOsc,6),0,0,0);i.add(e),i.add(at(Ee(.55,.7,.2,4937523,6),0,.3,0));for(let s=0;s<6;s++){let r=s/6*Math.PI*2+Math.PI/6,o=Nt(.5,.36,.08,4937523);o.rotation.y=r,i.add(at(o,Math.sin(r)*.74,-.02,Math.cos(r)*.74))}i.add(at(Nt(1.3,.05,.14,bt.naranja),0,.22,.35));for(let s=0;s<6;s++){let r=s/6*Math.PI*2,o=Math.sin(r)*1.55,a=Math.cos(r)*1.55;Xr(i,0,0,o,a,.08,.14,bt.negro),t.push(Ys(i,o,.16,a,.6,{protector:bt.olivaOsc,motor:bt.negro,luz:a>0?rh:16777215}))}qr(i,-.28,.7),_a(i,0,-.32,.25,.5);for(let s of[-.5,-.17,.17,.5])K_(i,s,-.45,-.15);i.add(at(Nt(.05,.65,.05,bt.negro),.35,.6,-.4)),i.add(at(Nt(.05,.45,.05,bt.negro),.45,.5,-.4));let n=Wr("T-12","#2d3520");n.rotation.x=-Math.PI/2,i.add(at(n,0,.41,-.1)),Q_(i,.55,.35,1.4),i.scale.setScalar(1.15)},espectro(i,t){let e=new ji;e.moveTo(0,1.4),e.lineTo(1.7,-.7),e.lineTo(.6,-.45),e.lineTo(0,-.8),e.lineTo(-.6,-.45),e.lineTo(-1.7,-.7),e.closePath();let n=new wt(new zs(e,{depth:.1,bevelEnabled:!0,bevelThickness:.04,bevelSize:.04,bevelSegments:1}),ne(2303530,{roughness:.95}));n.rotation.x=Math.PI/2,n.position.y=.07,i.add(n);let s=at(new wt(new Ln(.32,1.8,4),ne(2895926,{roughness:.9})),0,.12,.15);s.rotation.x=Math.PI/2,s.rotation.y=Math.PI/4,s.scale.y=.45,i.add(s);for(let o of[-1,1]){i.add(at(Nt(.1,.08,1.7,1842979),.9*o,.08,-.1));for(let c of[-.75,.55])t.push(Ys(i,.9*o,.12,c,.38,{motor:1842979,tinte:10133672}));let a=at(Nt(.03,.35,.35,2303530),.55*o,.25,-.6);a.rotation.z=.4*o,i.add(a)}let r=at(Nt(.9,.02,.1,bt.negro),0,.1,-.85);r.rotation.z=Math.PI/2,i.add(r),i.add(at(Nt(.5,.015,.05,3817286),0,.2,.5)),qr(i,-.08,.9)},enemigo(i,t){let e=new ji;e.moveTo(0,.9),e.lineTo(.62,-.5),e.lineTo(-.62,-.5),e.closePath();let n=new wt(new zs(e,{depth:.3,bevelEnabled:!0,bevelThickness:.05,bevelSize:.05,bevelSegments:1}),ne(bt.khaki));n.rotation.x=Math.PI/2,i.add(at(n,0,.15,0)),i.add(at(Nt(.08,.02,1.1,bt.rojo),-.15,.21,.1)),i.add(at(Nt(.08,.02,1.1,bt.rojo),.15,.21,.1));for(let r of[-1,1]){let o=at(Nt(.03,.32,.4,bt.khaki),.4*r,.25,-.35);o.rotation.z=.35*r,i.add(o)}for(let r of[0,2.1,4.2]){let o=Math.sin(r+Math.PI)*1.2,a=Math.cos(r+Math.PI)*1.2+.1;Xr(i,0,.1,o,a,.05,.1,3814184),t.push(Ys(i,o,.12,a,.55,{protector:9075285,motor:3814184,tinte:16763330,luz:qs}))}qr(i,-.2,.6),_a(i,0,-.25,.2,.6);let s=Wr("E-41","#a89668","#e5483b");s.rotation.x=-Math.PI/2,i.add(at(s,0,.21,-.25))},nodriza(i,t){i.add(at(Ee(1.5,1.7,.75,bt.khaki,8),0,0,0)),i.add(at(Ee(1.05,1.4,.4,12101241,8),0,.55,0)),i.add(at(Ee(.5,.7,.25,9075285,8),0,.85,0));for(let n of[-.35,.35])i.add(at(Nt(3.1,.03,.14,bt.rojo),0,.39,n));for(let n=0;n<8;n++){let s=(n+.5)/8*Math.PI*2,r=Math.sin(s)*3,o=Math.cos(s)*3;Xr(i,0,0,r,o,.1,.2,3814184),t.push(Ys(i,r,.2,o,.85,{protector:9075285,motor:3814184,tinte:16763330,luz:qs}))}for(let n of[-1,1]){i.add(at(On(.32,4866868,8),.9*n,-.45,.6));let s=Ee(.07,.07,1.1,bt.negro,6);s.rotation.x=Math.PI/2,i.add(at(s,.9*n,-.5,1.2))}i.add(at(Nt(1.1,.35,1.1,2827808),0,-.5,-.4)),i.add(at(Nt(.8,.05,.8,bt.rojo,{emissive:6950152}),0,-.69,-.4));for(let n of[0,2.1,4.2])i.add(at(On(.09,qs,6,{emissive:qs,emissiveIntensity:3}),Math.sin(n)*1.2,.4,Math.cos(n)*1.2));let e=Wr("N-01","#a89668","#e5483b");e.rotation.x=-Math.PI/2,i.add(at(e,0,.98,0))},kamikaze(i,t){let e=Ee(.2,.16,1.7,bt.grisOsc,8);e.rotation.x=Math.PI/2,i.add(e);let n=at(new wt(new Ln(.2,.5,8),ne(bt.rojo,{emissive:5900805})),0,0,1.1);n.rotation.x=Math.PI/2,i.add(n),i.add(at(Ee(.21,.21,.08,16765514,8),0,0,.8)).rotation.x=Math.PI/2;let s=new ji;s.moveTo(0,.4),s.lineTo(.85,-.5),s.lineTo(-.85,-.5),s.closePath();let r=new wt(new zs(s,{depth:.04,bevelEnabled:!1}),ne(4869973));r.rotation.x=Math.PI/2,i.add(at(r,0,.02,-.2));for(let c of[0,Math.PI/2,Math.PI,Math.PI*1.5]){let h=at(Nt(.03,.3,.3,bt.grisOsc),Math.sin(c)*.25,Math.cos(c)*.25,-.75);h.rotation.z=-c,i.add(h)}let o=at(Ee(.42,.42,.01,16763330,24,{transparent:!0,opacity:.25,depthWrite:!1}),0,0,-.95);o.rotation.x=Math.PI/2,i.add(o),t.push(o);let a=at(Nt(.8,.08,.02,bt.negro),0,0,-.95);a.rotation.z=.6,a.userData.aspa=!0,a.userData.eje="z",i.add(a),i.add(at(On(.05,qs,6,{emissive:qs,emissiveIntensity:3}),0,.2,.4)),i.scale.setScalar(.85)}};function Zs(i="avispa",t={}){let e=new Qt,n=[];return tv[i](e,n),t.escala&&e.scale.multiplyScalar(t.escala),e.userData.rotores=n,Xn(e)}function Yr(i="aliado",t="parado"){let e=new Qt,n=i==="aliado"?5597242:9340006,s=i==="aliado"?4609838:7300942,r=i==="aliado"?bt.azul:bt.rojo,a=t==="agachado"?.32:.55;for(let f of[-1,1])e.add(at(Nt(.16,a,.18,3881523),.1*f,a/2,0));let c=at(Nt(.44,.5,.26,n),0,a+.25,0);e.add(c),e.add(at(Nt(.46,.22,.3,bt.olivaOsc),0,a+.3,0)),e.add(at(Nt(.47,.08,.28,r),0,a+.42,0)),e.add(at(On(.15,14198652,8),0,a+.64,0));let h=new wt(new ln(.19,8,4,0,Math.PI*2,0,Math.PI/2),ne(s));e.add(at(h,0,a+.67,0));for(let f of[-1,1]){let l=at(Nt(.12,.12,.4,n),.22*f,a+.38,.18);e.add(l)}let u=at(Nt(.07,.1,.8,bt.negro),.08,a+.4,.4);return e.add(u),t==="disparando"&&e.add(at(On(.09,16765803,6,{emissive:16752688,emissiveIntensity:3}),.08,a+.4,.85)),Xn(e)}function bd(i="enemigo"){let t=new Qt,e=i==="aliado"?5925692:10127970;t.add(at(Nt(2.2,.7,3.6,e),0,.75,0));for(let r of[-1,1])t.add(at(Nt(.55,.65,3.8,2829099),1.2*r,.35,0));let n=at(Nt(1.5,.55,1.7,e),0,1.35,-.2);t.add(n);let s=Ee(.1,.12,2.4,3881787,8);return s.rotation.x=Math.PI/2,t.add(at(s,0,1.4,1.6)),t.add(at(Nt(.3,.3,.3,3881787),.4,1.75,-.5)),t.add(at(Nt(.6,.05,.6,i==="aliado"?bt.azul:bt.rojo),-.3,1.64,-.6)),Xn(t)}function va(){let i=new Qt;i.add(at(Ee(1.4,1.6,.35,bt.saco,10),0,.17,0)),i.add(at(Ee(.6,.8,.5,bt.grisOsc,8),0,.55,0));let t=new Qt;at(t,0,.9,0),i.add(t),t.add(at(Nt(1.1,.6,1,9146218),0,.2,0));for(let n of[-1,1]){let s=Ee(.07,.09,2,bt.negro,6);s.rotation.x=-Math.PI/4,t.add(at(s,.3*n,.9,.6))}let e=new wt(new ze(.45,.05,.12,10,1,!0),ne(13225158,{side:Pe}));return e.rotation.x=-.9,t.add(at(e,-.2,.9,-.45)),t.add(at(On(.07,bt.rojo,6,{emissive:bt.rojo,emissiveIntensity:3}),.45,.55,-.4)),t.rotation.y=.6,Xn(i)}function Sd(i=14){let t=new Qt;t.add(at(Nt(1.2,.8,1.2,8223326),0,.4,0)),t.add(at(Ee(.08,.12,5,bt.grisOsc,6),0,3.2,0));for(let s=0;s<3;s++){let r=at(Nt(.5,.9,.08,12567224),0,4.2,0);r.rotation.y=s*2.1,r.translateZ(.25),t.add(r)}t.add(at(On(.12,bt.rojo,6,{emissive:bt.rojo,emissiveIntensity:3}),0,5.8,0));let e=new wt(new ln(i,32,12,0,Math.PI*2,0,Math.PI/2),new ge({color:bt.rojo,transparent:!0,opacity:.09,depthWrite:!1,side:Pe}));t.add(e);let n=new wt(new ui(i-.25,i,64),new ge({color:bt.rojo,transparent:!0,opacity:.55,side:Pe}));return n.rotation.x=-Math.PI/2,at(n,0,.06,0),t.add(n),Xn(t)}function Ed(i="enemigo"){let t=new Qt;for(let s=0;s<9;s++){let r=-1.2+s*.3,o=at(Nt(.42,.32,.7,bt.saco),Math.sin(r)*1.3,.17,Math.cos(r)*1.3);o.rotation.y=r,t.add(o)}for(let s=0;s<7;s++){let r=-.95+s*.32,o=at(Nt(.42,.32,.7,12559211),Math.sin(r)*1.3,.49,Math.cos(r)*1.3);o.rotation.y=r,t.add(o)}let e=Ee(.06,.06,1.2,bt.negro,6);e.rotation.x=Math.PI/2,t.add(at(e,0,.8,.8)),t.add(at(Nt(.3,.25,.4,bt.grisOsc),0,.75,.2));let n=Yr(i,"agachado");return t.add(n),Xn(t)}function Td(i=1){let t=new Qt;return t.add(at(Ee(.15,.22,1.4,7031342,6),0,.7,0)),[[1.4,1.6,1.4],[1.1,1.4,2.3],[.7,1.1,3.1]].forEach(([e,n,s],r)=>t.add(at(new wt(new Ln(e,n,7),ne([5208628,6064698,6986306][r])),0,s,0))),t.scale.setScalar(i),Xn(t)}function ya(i=5,t=4,e=5){let n=new Qt,s=12168596;n.add(at(Nt(i,t,.4,s),0,t/2,-e/2)),n.add(at(Nt(.4,t*.7,e,s),-i/2,t*.35,0)),n.add(at(Nt(i*.5,t*.5,.4,s),i*.25,t*.25,e/2));for(let r=0;r<6;r++)n.add(at(Nt(.6+Math.random(),.4,.6+Math.random(),10260858),(Math.random()-.5)*i,.2,(Math.random()-.5)*e));for(let r of[-i/4,i/4])n.add(at(Nt(.9,1,.45,2894374),r,t*.6,-e/2));return Xn(n)}function oh(i=2){let t=new Qt,e=new wt(new Bs(i,12),ne(4864038));e.rotation.x=-Math.PI/2,e.position.y=.03,t.add(e);let n=new wt(new Dn(i,i*.22,4,12),ne(8019004));return n.rotation.x=-Math.PI/2,n.scale.z=.5,t.add(n),t.traverse(s=>s.isMesh&&(s.receiveShadow=!0)),t}function wd(i=10){let t=new Qt;for(let e=-i/2;e<=i/2;e+=1.5){let n=at(Nt(.08,1,.08,5917240),e,.5,0);n.rotation.z=.5,t.add(n);let s=at(Nt(.08,1,.08,5917240),e,.5,0);s.rotation.z=-.5,t.add(s)}for(let e of[.35,.7])t.add(at(Nt(i,.025,.025,9408399),0,e,0));return Xn(t)}function ah(i=60,t="aliado"){let e=new Qt,n=6;for(let r=0;r<i/n;r++){let o=-i/2+r*n+n/2,a=(r%2?1:-1)*.8,c=at(Nt(n+.3,.05,2.2,4930088),o,.03,a);e.add(c);for(let u of[-1,1])e.add(at(Nt(n+.3,.7,.9,bt.tierra),o,.35,a+1.5*u));let h=t==="aliado"?1:-1;for(let u=0;u<6;u++)e.add(at(Nt(.9,.3,.5,u%2?bt.saco:12362863),o-n/2+.5+u,.85,a+1.5*h));for(let u=0;u<5;u++)e.add(at(Nt(.15,.04,1.4,8018488),o-n/2+.6+u*1.2,.08,a))}let s=at(Nt(.08,4,.08,5917240),-i/2+4,2,0);return e.add(s),e.add(at(Nt(1.6,1,.04,t==="aliado"?bt.azul:bt.rojo),-i/2+4.8,3.4,0)),Xn(e)}function Ad(i=1){let t=new Qt,e=new Nn({color:16777215,flatShading:!0,roughness:1,transparent:!0,opacity:.92});return[[0,0,0,3],[3,-.5,.5,2.2],[-3,-.6,0,2.4],[1,1.2,-.5,2],[-1.2,.8,.8,1.8]].forEach(([n,s,r,o])=>t.add(at(new wt(new Hs(o,1),e),n,s,r))),t.scale.setScalar(i),t}function We(i){i.updateMatrixWorld(!0);let t=new ae().copy(i.matrixWorld).invert(),e=new Map,n=[];i.traverse(o=>{if(!o.isMesh)return;if(o.userData.aspa){n.push(o);return}let a=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();for(let c of Object.keys(a.attributes))["position","normal","uv"].includes(c)||a.deleteAttribute(c);a.attributes.uv||a.setAttribute("uv",new ee(new Float32Array(a.attributes.position.count*2),2)),a.applyMatrix4(new ae().multiplyMatrices(t,o.matrixWorld)),e.has(o.material)||e.set(o.material,[]),e.get(o.material).push(a)});let s=new Qt;for(let[o,a]of e){let c=new wt(Xs(a),o);c.castShadow=!o.transparent,c.receiveShadow=!1,s.add(c)}let r=[];for(let o of n){let a=new Qt;a.position.copy(o.getWorldPosition(new U).applyMatrix4(t));let c=new wt(o.geometry,o.material);c.rotation.copy(o.rotation),c.castShadow=!0,a.add(c),a.userData.eje=o.userData.eje||"y",s.add(a),r.push(a)}return s.scale.copy(i.scale),s.userData.aspas=r,s}var xn=150,jr=80;function Rd(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function se(i,t){let e=Math.hypot(i,t);return Math.min(1,Math.max(0,(e-110)/80))*(Math.sin(i*.03)*8+Math.cos(t*.025)*10+6)}function Cd(i,t){let e=Rd(11),n=new wt(new ln(900,24,12),new gn({side:ke,depthWrite:!1,fog:!1,uniforms:{a:{value:new Xt(4165592)},b:{value:new Xt(13625074)}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform vec3 a,b;varying vec3 p;void main(){float t=clamp(normalize(p).y*2.2,0.,1.);gl_FragColor=vec4(mix(b,a,t),1.);}"}));n.renderOrder=-1,i.add(n),i.fog=new Lr(13624042,140,520),i.add(new kr(14676223,8022602,1.5));let s=new Vr(16773590,2.4);s.castShadow=!0,s.shadow.mapSize.set(1024,1024);let r=s.shadow.camera;r.left=-45,r.right=45,r.top=45,r.bottom=-45,r.near=1,r.far=220,s.shadow.bias=-8e-4,i.add(s),i.add(s.target);let o=new U(60,90,40).normalize(),a=new cn(700,700,70,70);a.rotateX(-Math.PI/2);let c=a.attributes.position,h=[],u=new Xt(bt.pasto),f=new Xt(bt.pastoOsc);for(let X=0;X<c.count;X++){c.setY(X,se(c.getX(X),c.getZ(X))+(e()-.5)*.15);let P=u.clone().lerp(f,e()*.5);h.push(P.r,P.g,P.b)}a.setAttribute("color",new ee(h,3)),a.computeVertexNormals();let l=new wt(a,new Nn({vertexColors:!0,flatShading:!0,roughness:1}));l.receiveShadow=!0,i.add(l);let d=[],g=[],y=(X,P,O,W,it,pt)=>{let Mt=new wt(new cn(X,P),ne(O));Mt.rotation.x=-Math.PI/2,Mt.rotation.z=pt,Mt.position.set(W,.06,it),Mt.receiveShadow=!0,i.add(Mt),g.push(Mt)};y(8,220,11901546,10,0,.5),[[-55,-50,40,34,12034906,.2],[-30,60,46,30,10203470,-.3],[55,-30,36,50,12890212,.1],[60,55,30,30,11122266,.4]].forEach(([X,P,O,W,it,pt])=>y(O,W,it,X,P,pt));let m=new wt(new ze(4,4.3,.3,24),ne(4014393));m.position.set(0,.15,0),m.receiveShadow=!0,i.add(m),d.push(m);let p=new wt(new Dn(3.4,.12,4,40),new ge({color:bt.naranja}));p.rotation.x=Math.PI/2,p.position.y=.32,i.add(p),d.push(p);let E=[],_=170,v=[];for(let X=0;X<_;X++){let P,O,W=!1;for(let Mt=0;Mt<20&&!W;Mt++){let Q=e()*6.283,K=14+Math.sqrt(e())*200;P=Math.cos(Q)*K,O=Math.sin(Q)*K,W=Math.abs((P-10)*Math.cos(.5)-O*Math.sin(.5))>6}let it=.8+e()*.8,pt=se(P,O);v.push([P,pt,O,it]),Math.hypot(P,O)<xn+10&&E.push({tipo:"arbol",x:P,z:O,y:pt,s:it,i:v.length-1})}let L=[[new ze(.15,.22,1.4,6),7031342,.7],[new Ln(1.4,1.6,7),5208628,1.4],[new Ln(1.1,1.4,7),6064698,2.3],[new Ln(.7,1.1,7),6986306,3.1]],R=new ae,C=new Ve,D=new U,x=new U,M=[];function N(X){for(let[P,O]of M)v.forEach(([W,it,pt,Mt],Q)=>{let K=X&&X(W,pt)?0:Mt;R.compose(D.set(W,it+O*Mt,pt),C,x.set(K,K,K)),P.setMatrixAt(Q,R)}),P.instanceMatrix.needsUpdate=!0}for(let[X,P,O]of L){let W=new sa(X,ne(P),_);W.castShadow=!0,W.receiveShadow=!0,i.add(W),M.push([W,O])}N(null);for(let[X,P,O,W,it]of[[48,-70,7,5,6],[60,-82,5,4,5],[-70,40,8,6,6],[-35,-95,6,4,5],[85,30,6,5,6]]){let pt=We(ya(O,W,it));pt.position.set(X,0,P),i.add(pt),E.push({tipo:"caja",x0:X-O/2,x1:X+O/2,z0:P-it/2,z1:P+it/2,h:W,malla:pt})}for(let X=0;X<14;X++){let P=Ad(2+e()*2.5),O=e()*6.283,W=60+e()*260;P.position.set(Math.cos(O)*W,55+e()*35,Math.sin(O)*W),i.add(P)}function q(X){s.target.position.copy(X),s.position.copy(X).addScaledVector(o,120)}let G=new Qt;G.visible=!1,i.add(G);let j=[],ot=128,Y=!1;function mt(){Y=!0;let X=Rd(77),P=document.createElement("canvas");P.width=P.height=64;let O=P.getContext("2d");O.fillStyle="#fff",O.fillRect(0,0,64,64),O.fillStyle="#3a4048";for(let[w,k]of[[8,8],[36,8],[8,36],[36,36]])O.fillRect(w,k,20,18);O.fillStyle="#7fa6c4";for(let[w,k]of[[10,10],[38,10],[10,38],[38,38]])O.fillRect(w,k,7,6);O.fillStyle="#fff",O.fillRect(0,56,8,8);let W=new Wn(P);W.wrapS=W.wrapT=Rr,W.colorSpace=Ie;let it=[14208440,12564134,11117722,13081210,12093542,10463149,13812898],pt=[],Mt=[],Q=[],K=40;for(let w=-3;w<=3;w++)for(let k=-3;k<=3;k++){let ut=w*K,lt=k*K;if(Math.hypot(ut,lt)>ot-14)continue;let A=new De(28,.25,28);if(A.translate(ut,.12,lt),Mt.push(A),!(w===0&&k===0)&&!(w===2&&k===-1||w===-2&&k===1))for(let[b,B]of[[-6.5,-6.5],[6.5,-6.5],[-6.5,6.5],[6.5,6.5]]){if(X()<.12)continue;let tt=10+X()*2.5,dt=10+X()*2.5,rt=Math.round(7+X()*14+Math.max(0,1-Math.hypot(ut,lt)/120)*14),Ut=ut+b,Et=lt+B,At=new De(tt,rt,dt),Yt=At.attributes.uv;for(let Ft=0;Ft<6;Ft++)for(let Lt=0;Lt<4;Lt++){let Kt=Ft*4+Lt,qt=Yt.getX(Kt),fe=Yt.getY(Kt);Ft===2||Ft===3?Yt.setXY(Kt,.02,.02):Yt.setXY(Kt,qt*(Ft<2?dt:tt)/4,fe*rt/3.5)}At.translate(Ut,rt/2+.25,Et);let gt=new Xt(it[Math.floor(X()*it.length)]),Dt=At.attributes.position.count,Vt=new Float32Array(Dt*3);for(let Ft=0;Ft<Dt;Ft++)Vt[Ft*3]=gt.r,Vt[Ft*3+1]=gt.g,Vt[Ft*3+2]=gt.b;At.setAttribute("color",new Be(Vt,3)),pt.push(At),j.push({tipo:"caja",x0:Ut-tt/2,x1:Ut+tt/2,z0:Et-dt/2,z1:Et+dt/2,h:rt+.25})}}let I=new wt(Xs(pt),new Nn({map:W,vertexColors:!0,roughness:.85,flatShading:!0}));I.castShadow=!0,I.receiveShadow=!0,G.add(I);let st=new wt(Xs(Mt),ne(10131600));st.receiveShadow=!0,G.add(st);let $=new wt(new Bs(ot+4,48),ne(4869456));$.rotation.x=-Math.PI/2,$.position.y=.05,$.receiveShadow=!0,G.add($);for(let w=-3;w<=3;w++){let k=w*K+K/2;for(let ut=-110;ut<=110;ut+=8){let lt=new De(.3,.02,3);lt.translate(k,.08,ut),Q.push(lt);let A=new De(3,.02,.3);A.translate(ut,.08,k),Q.push(A)}}G.add(new wt(Xs(Q),new ge({color:15262408})));for(let[w,k]of[[2,-1],[-2,1]]){let ut=new wt(new cn(26,26),ne(7313988));ut.rotation.x=-Math.PI/2,ut.position.set(w*K,.27,k*K),G.add(ut);for(let lt=0;lt<5;lt++){let A=We(Td(.9));A.position.set(w*K+(X()-.5)*20,.25,k*K+(X()-.5)*20),G.add(A)}}}let V=(X,P)=>Math.abs(X)<105&&Math.abs(P)<80,ht=(X,P)=>Math.hypot(X,P)<ot+12,xt="campo";function _t(X){if(X===xt)return;xt=X,X==="ciudad"&&!Y&&mt();let P=X==="frente"?V:X==="ciudad"?ht:null;d.forEach(O=>{O.visible=X!=="frente"}),g.forEach(O=>{O.visible=X==="campo"});for(let O of E)O.malla&&(O.malla.visible=!P||!P((O.x0+O.x1)/2,(O.z0+O.z1)/2));N(P),G.visible=X==="ciudad"}let Ot=X=>_t(X?"frente":"campo");function Wt(){let X=xt==="frente"?V:xt==="ciudad"?ht:null,P=X?E.filter(O=>O.tipo==="arbol"?!X(O.x,O.z):!X((O.x0+O.x1)/2,(O.z0+O.z1)/2)):E;return xt==="ciudad"?P.concat(j):P}return{cielo:n,sol:s,obstaculos:E,seguir:q,modoFrente:Ot,ponerModo:_t,obstaculosActivos:Wt,cajas:()=>xt==="ciudad"?j:[],modo:()=>xt}}var Id=1.2,Pd=.6;function Ld(i,t="avispa"){let e=new Qt,n=new Qt;e.add(n);let s=null,r=null;function o(V){V!==r&&(s&&n.remove(s),s=We(Zs(V)),s.rotation.y=Math.PI,n.add(s),r=V)}o(t),i.add(e);let a=document.createElement("canvas");a.width=a.height=64;let c=a.getContext("2d"),h=c.createRadialGradient(32,32,0,32,32,32);h.addColorStop(0,"rgba(0,0,0,.5)"),h.addColorStop(1,"rgba(0,0,0,0)"),c.fillStyle=h,c.fillRect(0,0,64,64);let u=new wt(new cn(3.2,3.2),new ge({map:new Wn(a),transparent:!0,depthWrite:!1}));u.rotation.x=-Math.PI/2,i.add(u);let f={modo:"arcade",vel:1,giro:1,obstaculos:[]},l={pos:new U,vel:new U,yaw:0,q:new Ve,cabeceo:0,alabeo:0,giroHelice:0,apoyo:0},d=new U,g=new U,y=new Ve,m=new an,p=new U,E=new U;function _(){l.cabeceo=0,l.alabeo=0,l.q.setFromEuler(m.set(0,l.yaw,0,"YXZ"))}function v(V=0){l.pos.set(0,V,0),l.vel.set(0,0,0),l.yaw=0,l.apoyo=0,_()}let L=16,R=7,C=2.2,D=9.8,x=.45,M=1.1,N=.6,q=4.2,G=3;function j(V,ht,xt){let _t=L*f.vel;l.yaw-=ht.gira*C*f.giro*V,d.set(-Math.sin(l.yaw),0,-Math.cos(l.yaw)),g.set(Math.cos(l.yaw),0,-Math.sin(l.yaw));let Ot=xt&&ht.sube<=0?0:1,Wt=(d.x*ht.avanza*_t+g.x*ht.lado*_t*.8)*Ot,et=(d.z*ht.avanza*_t+g.z*ht.lado*_t*.8)*Ot,X=1-Math.exp(-2.4*V);l.vel.x+=(Wt-l.vel.x)*X,l.vel.z+=(et-l.vel.z)*X,l.vel.y+=(ht.sube*R-l.vel.y)*(1-Math.exp(-4*V));let P=1-Math.exp(-6*V);l.cabeceo+=(-ht.avanza*.3*Ot-l.cabeceo)*P,l.alabeo+=((-ht.lado*.3-ht.gira*.08)*Ot-l.alabeo)*P}function ot(V,ht,xt,_t){let Ot=xt&&ht.sube<=0;if(_t)Ot?_():l.q.multiply(y.setFromEuler(m.set(-ht.avanza*q*f.vel*V,-ht.gira*G*f.giro*V,-ht.lado*q*f.vel*V,"YXZ"))).normalize();else{l.yaw-=ht.gira*C*f.giro*V;let X=Math.min(.85,N*f.vel),P=1-Math.exp(-7*V);l.cabeceo+=((Ot?0:-ht.avanza*X)-l.cabeceo)*P,l.alabeo+=((Ot?0:-ht.lado*X)-l.alabeo)*P,l.q.setFromEuler(m.set(l.cabeceo,l.yaw,l.alabeo,"YXZ"))}p.set(0,1,0).applyQuaternion(l.q);let Wt=ht.sube>=0?1+ht.sube*(_t?1.3:.9):1+ht.sube*.85;l.vel.addScaledVector(p,Wt*D*V),l.vel.y-=D*V;let et=Math.exp(-x*V);if(l.vel.x*=et,l.vel.z*=et,l.vel.y*=Math.exp(-M*V),xt){let X=Math.exp(-8*V);l.vel.x*=X,l.vel.z*=X}E.set(0,0,-1).applyQuaternion(l.q),Math.abs(E.y)<.97&&(l.yaw=Math.atan2(-E.x,-E.z))}function Y(V,ht,xt){let _t=f.modo==="arcade",Ot=Math.max(se(l.pos.x,l.pos.z),l.apoyo),Wt=l.pos.y-Ot<.05;_t?j(V,ht,Wt):ot(V,ht,Wt,f.modo==="acro");let et=l.vel.y;l.pos.addScaledVector(l.vel,V);let X=!1,P=0,O=se(l.pos.x,l.pos.z);l.pos.y<O&&(l.pos.y=O,l.vel.y<0&&(l.vel.y=0),X=!0),l.pos.y>jr&&(l.pos.y=jr,l.vel.y>0&&(l.vel.y=0));let W=Math.hypot(l.pos.x,l.pos.z);if(W>xn){let st=l.pos.x/W,$=l.pos.z/W;l.pos.x=st*xn,l.pos.z=$*xn;let w=l.vel.x*st+l.vel.z*$;w>0&&(l.vel.x-=w*st,l.vel.z-=w*$)}l.pos.y-O<.05&&(l.apoyo=0);let it=O,pt=l.pos.y+Pd;for(let st of f.obstaculos)if(st.tipo==="arbol"){let $=l.pos.x-st.x,w=l.pos.z-st.z;if($>5||$<-5||w>5||w<-5)continue;let k=st.y+1.2*st.s,ut=st.y+3.7*st.s;if(pt>ut+.5)continue;let lt=(pt<k?.25*st.s:1.4*st.s*Math.max(0,ut-pt)/(ut-k))+Id,A=Math.hypot($,w);if(A>=lt)continue;let b=A>1e-4?$/A:1,B=A>1e-4?w/A:0;l.pos.x=st.x+b*lt,l.pos.z=st.z+B*lt;let tt=l.vel.x*b+l.vel.z*B;tt<0&&(l.vel.x-=1.5*tt*b,l.vel.z-=1.5*tt*B,P=Math.max(P,-tt))}else{let $=Id;if(l.pos.y>=st.h-.01&&st.h>it&&l.pos.x>st.x0&&l.pos.x<st.x1&&l.pos.z>st.z0&&l.pos.z<st.z1&&(it=st.h),l.pos.y>=st.h||l.pos.x<=st.x0-$||l.pos.x>=st.x1+$||l.pos.z<=st.z0-$||l.pos.z>=st.z1+$)continue;let w=l.pos.x-(st.x0-$),k=st.x1+$-l.pos.x,ut=l.pos.z-(st.z0-$),lt=st.z1+$-l.pos.z,A=st.h-l.pos.y,b=Math.min(w,k,ut,lt);if(A<=b||A<.35){l.pos.y=st.h,l.apoyo=st.h,l.vel.y<0&&(l.vel.y=0,X=!0),it=Math.max(it,st.h);continue}let B;b===w?(l.pos.x=st.x0-$,B=l.vel.x,B>0&&(l.vel.x=-.5*B)):b===k?(l.pos.x=st.x1+$,B=-l.vel.x,B>0&&(l.vel.x=.5*B)):b===ut?(l.pos.z=st.z0-$,B=l.vel.z,B>0&&(l.vel.z=-.5*B)):(l.pos.z=st.z1+$,B=-l.vel.z,B>0&&(l.vel.z=.5*B)),B>0&&(P=Math.max(P,B))}X&&-et>7&&(P=Math.max(P,-et)),!_t&&X&&(p.set(0,1,0).applyQuaternion(l.q),p.y<.45&&(P=Math.max(P,6),l.vel.set(0,0,0),_()));let Mt=l.pos.y-it>.02||ht.sube>0;l.giroHelice+=V*(Mt?45+ht.sube*15:20);let Q=_t&&Mt&&l.pos.y-it>.3?Math.sin(xt*2.3)*.05:0;e.position.set(l.pos.x,l.pos.y+Pd+Q,l.pos.z),_t?(e.rotation.set(0,l.yaw,0),e.quaternion.setFromEuler(m.set(0,l.yaw,0,"YXZ")),n.rotation.set(l.cabeceo,0,l.alabeo)):(e.quaternion.copy(l.q),n.rotation.set(0,0,0)),s.userData.aspas.forEach((st,$)=>{st.rotation[st.userData.eje]=l.giroHelice*($%2?1:-1)});let K=l.pos.y-it;u.position.set(l.pos.x,it+.08,l.pos.z);let I=1+K*.03;return u.scale.set(I,I,I),u.material.opacity=Math.max(.1,1-K/40),P}function mt(V){l.yaw-=V,f.modo!=="arcade"&&l.q.premultiply(y.setFromAxisAngle(new U(0,1,0),-V))}return{grupo:e,e:l,cfg:f,paso:Y,reiniciar:v,nivelar:_,girar:mt,sombra:u,cambiarTipo:o,adelante:(V=new U)=>V.set(-Math.sin(l.yaw),0,-Math.cos(l.yaw)),visible(V){e.visible=V,u.visible=V}}}var Qe=()=>new U,Xe=Qe(),qn=Qe(),ey=new U(0,1,0);function Dd(i){let t=new ze(.06,.06,1,4);t.rotateX(Math.PI/2);let e=new ge({color:16765803,fog:!1}),n=new ge({color:16734794,fog:!1}),s=[];function r(c,h,u,f,l){let d=s.find(g=>!g.activa);return d||(d={m:new wt(t,e),pos:Qe(),prev:Qe(),vel:Qe()},i.add(d.m),s.push(d)),d.activa=!0,d.vida=1.6,d.dano=f,d.deJugador=l,d.m.material=l?e:n,d.m.visible=!0,d.pos.copy(c),d.prev.copy(c),d.vel.copy(h).multiplyScalar(u),d.m.scale.set(1,1,l?3.2:2.4),d}function o(c,h){for(let u of s)if(u.activa){if(u.vida-=c,u.prev.copy(u.pos),u.pos.addScaledVector(u.vel,c),u.vida<=0||h(u,u.prev,u.pos)){u.activa=!1,u.m.visible=!1;continue}u.m.position.copy(u.pos),u.m.lookAt(Xe.copy(u.pos).add(u.vel))}}function a(){s.forEach(c=>{c.activa=!1,c.m.visible=!1})}return{disparar:r,paso:o,limpiar:a,lista:s}}function Zr(i,t,e){Xe.subVectors(t,i);let n=Xe.lengthSq(),s=n>0?Math.max(0,Math.min(1,qn.subVectors(e,i).dot(Xe)/n)):0;return qn.copy(i).addScaledVector(Xe,s).distanceTo(e)}function Nd(i){let t=new Hs(1,1),e=[];function n(d,g=1){let y=e.find(m=>!m.activa&&m.color===d);if(!y){let m=new wt(t,new ge({color:d,transparent:!0,depthWrite:!1}));y={m,color:d,vel:Qe()},i.add(m),e.push(y)}return y.activa=!0,y.m.visible=!0,y.m.material.opacity=g,y.vel.set(0,0,0),y.g=0,y}function s(d,g=1.6){let y=n(16769162);y.m.position.copy(d),y.t=0,y.dur=.35,y.r0=g*.4,y.r1=g*1.4,y.o0=1;let m=n(16747039);m.m.position.copy(d),m.t=0,m.dur=.55,m.r0=g*.6,m.r1=g*2.2,m.o0=.85;let p=n(16731423);p.m.position.copy(d),p.t=0,p.dur=.7,p.r0=g,p.r1=g*2.8,p.o0=.4;for(let E=0;E<6;E++)r(Xe.copy(d).add(qn.set(Math.random()-.5,Math.random()*.5,Math.random()-.5).multiplyScalar(g*1.5)),g*.7,1.6+Math.random())}function r(d,g=.8,y=1.5,m=6117973){let p=n(m,.6);p.m.position.copy(d),p.t=0,p.dur=y,p.r0=g*.6,p.r1=g*2.2,p.o0=.55,p.vel.set((Math.random()-.5)*.8,1.2+Math.random(),(Math.random()-.5)*.8)}function o(d,g=16765803){let y=n(g);y.m.position.copy(d),y.t=0,y.dur=.15,y.r0=.15,y.r1=.5,y.o0=1}let a=[],c=new ze(.035,.035,1,4);c.rotateX(Math.PI/2);function h(d,g,y=16765803){let m=a.find(p=>!p.activa&&p.color===y);m||(m={m:new wt(c,new ge({color:y,fog:!1})),color:y},i.add(m.m),a.push(m)),m.activa=!0,m.vida=.07,m.m.visible=!0,m.m.position.copy(d).lerp(g,.5),m.m.scale.set(1,1,d.distanceTo(g)),m.m.lookAt(g)}function u(d){let g=n(11901546,.7);g.m.position.copy(d),g.t=0,g.dur=.6,g.r0=.3,g.r1=1.2,g.o0=.6,g.vel.set(0,1,0)}function f(d){for(let g of a)g.activa&&(g.vida-=d)<=0&&(g.activa=!1,g.m.visible=!1);for(let g of e){if(!g.activa)continue;g.t+=d;let y=g.t/g.dur;if(y>=1){g.activa=!1,g.m.visible=!1;continue}g.m.position.addScaledVector(g.vel,d),g.m.scale.setScalar(g.r0+(g.r1-g.r0)*Math.sqrt(y)),g.m.material.opacity=g.o0*(1-y)}}function l(){e.forEach(d=>{d.activa=!1,d.m.visible=!1}),a.forEach(d=>{d.activa=!1,d.m.visible=!1})}return{explosion:s,humo:r,chispa:o,polvo:u,trazo:h,paso:f,limpiar:l}}var ev={caza:()=>We(Zs("enemigo",{escala:1.35})),kamikaze:()=>We(Zs("kamikaze",{escala:1.4})),nodriza:()=>We(Zs("nodriza",{escala:1.5})),tirador:()=>{let i=Yr("enemigo","disparando");return i.scale.setScalar(1.7),We(i)},antiaereo:()=>{let i=va();return i.scale.setScalar(1.35),We(i)}},ch={};function nv(i){let e=(ch[i]??(ch[i]=ev[i]())).clone(!0);return e.userData.aspas=e.children.filter(n=>n.isGroup),e}var iv={caza:{vida:i=>50+i*6,radio:2.1,creditos:50,aire:!0,nombre:""},kamikaze:{vida:i=>18+i*2,radio:1.8,creditos:30,aire:!0,nombre:"KAMIKAZE"},tirador:{vida:()=>16,radio:1.6,creditos:40,aire:!1,nombre:"TIRADOR"},antiaereo:{vida:i=>110+i*6,radio:2.6,creditos:80,aire:!1,nombre:"ANTIDR\xD3N"},nodriza:{vida:i=>420+i*40,radio:5.5,creditos:500,aire:!0,nombre:"DRON NODRIZA"}};function Ud(i,t,e,n,s){let r=[],o=[];function a(_,v,L){let R=iv[_],C=new Qt,D=nv(_),x={tirador:1.3,antiaereo:1.4}[_]||0;D.position.y=-x,C.add(D),C.position.copy(v),C.position.y+=x,i.add(C);let M={tipo:_,g:C,m:D,pos:C.position,vel:Qe(),yaw:Math.random()*6.28,nivel:L,vida:R.vida(L),vidaMax:R.vida(L),radio:R.radio,creditos:R.creditos,aire:R.aire,nombre:R.nombre,vmax:_==="kamikaze"?Math.min(30,21+L*.5):_==="nodriza"?7:Math.min(19,10+L*.7),orbita:Math.random()*6.28,sentido:Math.random()<.5?-1:1,radioOrbita:_==="nodriza"?38:16+Math.random()*14,altura:_==="nodriza"?9:-3+Math.random()*9,recarga:2.5+Math.random()*2,rafaga:0,cadencia:0,lanzar:_==="nodriza"?8:5,fijando:0,precision:_==="nodriza"?Math.max(.05,.12-L*.004):Math.max(.03,.085-L*.005),golpeado:0};return M.aire||(M.yaw=Math.atan2(-v.x,-v.z)),r.push(M),M}function c(_,v,L){return _.vida<=0?!1:(_.vida-=v,_.golpeado=.12,L&&e.chispa(L),_.vida<=0?(h(_),!0):!1)}function h(_){let v=r.indexOf(_);if(v>=0&&r.splice(v,1),_.tipo==="kamikaze"){s(_.pos.clone(),4,26,_),i.remove(_.g);return}if(e.explosion(_.pos,_.tipo==="nodriza"?4:1.5),!_.aire){for(let L=0;L<4;L++)e.humo(Xe.copy(_.pos).add(qn.set(Math.random()-.5,1,Math.random()-.5)),1.2,3,4078134);i.remove(_.g);return}o.push({g:_.g,grande:_.tipo==="nodriza",vel:_.vel.clone().multiplyScalar(.5).add(Xe.set(0,2,0)),giro:Qe().set(Math.random()*4-2,Math.random()*4-2,Math.random()*4-2),humo:0})}function u(_,v,L,R,C){let D=L.e.pos,x=v.distanceTo(D),N=qn.copy(D).addScaledVector(L.e.vel,x/R).add(Xe.set(0,.6,0)).sub(v).normalize(),q=_.precision;N.x+=(Math.random()-.5)*q*2,N.y+=(Math.random()-.5)*q*2,N.z+=(Math.random()-.5)*q*2,t.disparar(Xe.copy(v).addScaledVector(N,1.6),N.normalize(),R,C,!1),x<70&&n.efecto.disparoEnemigo()}let f=new Ve,l=Qe(),d=Qe();function g(_,v,L,R){let C=L.e.pos,D=0;for(let x of[...r]){let M=x.pos.distanceTo(C);if(x.golpeado>0?(x.golpeado-=_,x.m.visible=Math.floor(x.golpeado*40)%2===0):x.m.visible=!0,x.m.userData.aspas.forEach((O,W)=>{O.rotation[O.userData.eje||"y"]=v*50*(W%2?1:-1)}),x.aturdido>0&&x.aire){if(x.aturdido-=_,x.vel.multiplyScalar(Math.exp(-1.5*_)),x.vel.y-=2.5*_,x.pos.addScaledVector(x.vel,_),x.g.rotation.z=Math.sin(v*9)*.35,x.g.rotation.x=Math.cos(v*7)*.25,x.pos.y<se(x.pos.x,x.pos.z)+.5||p(x.pos,0)){c(x,1e9);continue}continue}if(x.tipo==="kamikaze"){let W=Xe.copy(C).addScaledVector(L.e.vel,Math.min(1.2,M/x.vmax)).add(qn.set(0,.6,0)).sub(x.pos).normalize().multiplyScalar(x.vmax);if(x.vel.lerp(W,1-Math.exp(-2.2*_)),x.pos.addScaledVector(x.vel,_),x.g.lookAt(l.copy(x.pos).add(x.vel)),R&&M<3){c(x,1e9);continue}if(x.pos.y<se(x.pos.x,x.pos.z)+.3||p(x.pos,0)){c(x,1e9);continue}continue}if(!x.aire){let W=Math.atan2(C.x-x.pos.x,C.z-x.pos.z)-x.yaw;if(W=Math.atan2(Math.sin(W),Math.cos(W)),x.yaw+=W*(1-Math.exp(-3*_)),x.g.rotation.set(0,x.yaw,0),!R)continue;let it=C.y-se(C.x,C.z);if(!(x.vio=x.vio||M<90))continue;x.recarga-=_,x.tipo==="tirador"?x.rafaga>0?(x.cadencia-=_,x.cadencia<=0&&(x.cadencia=.22,x.rafaga--,u(x,d.copy(x.pos).add(Xe.set(0,.3,0)),L,60,2.5))):x.recarga<=0&&it<10&&M<50&&(x.rafaga=3,x.recarga=2.4+Math.random()):(M<70&&it>5?x.fijando=Math.min(2.6,x.fijando+_*(L.sigilo?.5:1)):x.fijando=Math.max(0,x.fijando-_*2),D=Math.max(D,x.fijando),x.fijando>=2&&(x.rafaga>0?(x.cadencia-=_,x.cadencia<=0&&(x.cadencia=.1,x.rafaga--,u(x,d.copy(x.pos).add(Xe.set(0,1.8,0)),L,90,5))):x.recarga<=0&&(x.rafaga=6,x.recarga=2.2)));continue}x.orbita+=x.sentido*_*(x.tipo==="nodriza"?.12:.35+x.vmax*.01);let N=Xe.set(C.x+Math.cos(x.orbita)*x.radioOrbita,C.y+x.altura,C.z+Math.sin(x.orbita)*x.radioOrbita);N.y=Math.min(jr-2,Math.max(se(N.x,N.z)+4,N.y));let q=Math.hypot(N.x,N.z);q>xn&&(N.x*=xn/q,N.z*=xn/q);let G=qn.subVectors(N,x.pos),j=G.length();G.multiplyScalar(Math.min(x.vmax,j*1.2)/Math.max(j,.001));for(let O of r){if(O===x||!O.aire)continue;let W=x.pos.x-O.pos.x,it=x.pos.y-O.pos.y,pt=x.pos.z-O.pos.z,Mt=W*W+it*it+pt*pt,Q=x.tipo==="nodriza"||O.tipo==="nodriza"?100:36;if(Mt<Q&&Mt>.01){let K=(Q-Mt)/Q*8/Math.sqrt(Mt);G.x+=W*K,G.y+=it*K,G.z+=pt*K}}let ot=1-Math.exp(-1.6*_),Y=(G.x-x.vel.x)*ot,mt=(G.z-x.vel.z)*ot;x.vel.x+=Y,x.vel.y+=(G.y-x.vel.y)*ot,x.vel.z+=mt,x.pos.addScaledVector(x.vel,_);let V=Math.max(se(x.pos.x,x.pos.z)+2,E(x.pos,x.tipo==="nodriza"?6:2));x.pos.y<V&&(x.pos.y=V,x.vel.y=Math.max(0,x.vel.y));let xt=(M<80&&R?Math.atan2(C.x-x.pos.x,C.z-x.pos.z):Math.atan2(x.vel.x,x.vel.z))-x.yaw;xt=Math.atan2(Math.sin(xt),Math.cos(xt)),x.yaw+=xt*(1-Math.exp(-(x.tipo==="nodriza"?1:3)*_)),x.g.rotation.set(0,0,0),x.g.rotateY(x.yaw);let _t=Math.sin(x.yaw),Ot=Math.cos(x.yaw),Wt=(Y*_t+mt*Ot)/_,et=(Y*Ot-mt*_t)/_;if(x.g.rotateX(Math.max(-.4,Math.min(.4,Wt*.04))),x.g.rotateZ(Math.max(-.4,Math.min(.4,-et*.04))),!R)continue;if(x.recarga-=_,x.tipo==="nodriza"){if(x.rafaga>0){if(x.cadencia-=_,x.cadencia<=0){x.cadencia=.12,x.rafaga--;for(let O of[-1,1])u(x,d.set(O*1.35,-.75,1.8).applyQuaternion(x.g.getWorldQuaternion(f)).add(x.pos),L,70,1.8+x.nivel*.08)}}else x.recarga<=0&&M<70&&(x.rafaga=6,x.recarga=3.4);if(x.lanzar-=_,x.lanzar<=0&&M<110){x.lanzar=Math.max(7,12-(x.nivel-5)*.25);for(let O=0;O<(x.nivel>=15?2:1);O++)a("kamikaze",Xe.copy(x.pos).add(qn.set(O?1.5:-1.5,-1.5,0)),x.nivel).vel.set(0,-4,0);n.efecto.alarma()}continue}let X=Xe.subVectors(C,x.pos).normalize(),P=X.x*_t+X.z*Ot;x.rafaga>0?(x.cadencia-=_,x.cadencia<=0&&(x.cadencia=.09,x.rafaga--,u(x,x.pos,L,70,3))):x.recarga<=0&&M<55&&P>.93&&(x.rafaga=5,x.cadencia=0,x.recarga=Math.max(1.8,3.2-x.nivel*.1)+Math.random()*1.5)}for(let x=o.length-1;x>=0;x--){let M=o[x];M.vel.y-=9.8*_,M.g.position.addScaledVector(M.vel,_),M.g.rotation.x+=M.giro.x*_*(M.grande?.3:1),M.g.rotation.z+=M.giro.z*_*(M.grande?.3:1),M.humo-=_,M.humo<=0&&(M.humo=.06,e.humo(M.g.position,M.grande?1.4:.5,1.2,4078134)),M.g.position.y<=se(M.g.position.x,M.g.position.z)+.3&&(e.explosion(M.g.position,M.grande?4:1.2),i.remove(M.g),o.splice(x,1),n.efecto.explosion(Math.min(1,M.g.position.distanceTo(C)/120)))}return D}function y(){r.forEach(_=>i.remove(_.g)),r.length=0,o.forEach(_=>i.remove(_.g)),o.length=0}let m={cajas:[]};function p(_,v){for(let L of m.cajas)if(_.x>L.x0-v&&_.x<L.x1+v&&_.z>L.z0-v&&_.z<L.z1+v&&_.y<L.h)return!0;return!1}function E(_,v){let L=-1e9;for(let R of m.cajas)_.x>R.x0-v&&_.x<R.x1+v&&_.z>R.z0-v&&_.z<R.z1+v&&R.h+v>L&&(L=R.h+v);return L}return{lista:r,crear:a,danar:c,paso:g,limpiar:y,cfg:m}}function Od(i,t){let e=new ze(.09,.09,.9,6);e.rotateX(Math.PI/2);let n=new Nn({color:3817284,emissive:16747039,emissiveIntensity:.35}),s=new ln(.18,6,4),r=new ge({color:16765803}),o=[],a=Qe();function c(f,l,d,g){let y=new Qt;y.add(new wt(e,n));let m=new wt(s,r);m.position.z=-.5,y.add(m),y.position.copy(l),i.add(y);let p={buscar:null,tipo:f,g:y,pos:y.position,vel:Qe().copy(d).multiplyScalar(60),objetivo:g,vida:5,humo:0};return o.push(p),p}function h(f,l){for(let d=o.length-1;d>=0;d--){let g=o[d];g.vida-=f,(!g.objetivo||g.objetivo.vida<=0)&&g.buscar&&(g.objetivo=g.buscar(g.pos));let y=Math.min(110,g.vel.length()+70*f),m=qn.copy(g.vel).normalize();if(g.objetivo&&g.objetivo.vida>0){let E=g.objetivo,_=E.pos.distanceTo(g.pos),v=Xe.copy(E.pos).addScaledVector(E.vel,Math.min(.6,_/y)).sub(g.pos).normalize(),L=Math.acos(Math.max(-1,Math.min(1,m.dot(v)))),R=L>.001?Math.min(1,9*f/L):1;m.lerp(v,R).normalize()}g.vel.copy(m).multiplyScalar(y);let p=a.copy(g.pos);g.pos.addScaledVector(g.vel,f),g.g.lookAt(qn.copy(g.pos).add(g.vel)),g.humo-=f,g.humo<=0&&(g.humo=.035,t.humo(p,.22,.7,14211288)),(g.vida<=0||l(g,p,g.pos))&&(i.remove(g.g),o.splice(d,1))}}function u(){o.forEach(f=>i.remove(f.g)),o.length=0}return{lanzar:c,paso:h,limpiar:u,lista:o}}var Js={municion:{color:15254855,nombre:"MUNICI\xD3N"},reparacion:{color:9420618,nombre:"REPARACI\xD3N"},bateria:{color:4172277,nombre:"BATER\xCDA"}};function Fd(i){let t=[],e=new De(1,1,1),n=new Dn(1.1,.06,4,24);function s(a){let c=Object.keys(Js),h=c[Math.floor(Math.random()*c.length)],u=new Qt,f=new wt(e,ne(Js[h].color,{emissive:Js[h].color,emissiveIntensity:.25}));f.castShadow=!0,u.add(f);let l=new wt(new De(1.04,.2,1.04),ne(2829099));u.add(l);let d=new wt(n,new ge({color:Js[h].color,transparent:!0,opacity:.6}));d.rotation.x=Math.PI/2,u.add(d),u.position.copy(a),i.add(u),t.push({tipo:h,g:u,pos:u.position,vida:18,nombre:Js[h].nombre,color:Js[h].color})}function r(a,c,h,u){for(let f=t.length-1;f>=0;f--){let l=t[f];l.vida-=a;let d=se(l.pos.x,l.pos.z)+1.2;if(l.pos.y>d&&(l.pos.y=Math.max(d,l.pos.y-2*a)),l.g.rotation.y=c*1.5,l.g.visible=l.vida>4||Math.floor(l.vida*6)%2===0,h&&l.pos.distanceTo(h)<3.2){u(l),i.remove(l.g),t.splice(f,1);continue}l.vida<=0&&(i.remove(l.g),t.splice(f,1))}}function o(){t.forEach(a=>i.remove(a.g)),t.length=0}return{lista:t,soltar:s,paso:r,limpiar:o}}function Bd(i,t=0){for(let n=0;n<20;n++){let s=Math.random()*6.283,r=90+Math.random()*30,o=i.x+Math.cos(s)*r,a=i.z+Math.sin(s)*r;if(Math.hypot(o,a)<xn-5)return Qe().set(o,Math.max(se(o,a)+8,i.y+6+Math.random()*12,t),a)}let e=Math.random()*6.283;return Qe().set(Math.cos(e)*(xn-10),25,Math.sin(e)*(xn-10))}function zd(i,t){for(let e=0;e<40;e++){let n=Math.random()*6.283,s=45+Math.random()*45,r=i.x+Math.cos(n)*s,o=i.z+Math.sin(n)*s;if(!(Math.hypot(r,o)>xn-15)&&!t.some(a=>a.tipo==="arbol"?Math.hypot(a.x-r,a.z-o)<4:r>a.x0-3&&r<a.x1+3&&o>a.z0-3&&o<a.z1+3))return Qe().set(r,se(r,o),o)}return Qe().set(i.x+50,se(i.x+50,i.z),i.z)}function Hd(i,t,e){let n={x:0,y:0},s=null,r=0,o=0,a=1,c={left:"",top:""};function h(f,l){let d=f-r,g=l-o,y=Math.hypot(d,g);y>a&&(d*=a/y,g*=a/y),e.style.transform=`translate(${d}px, ${g}px)`;let m=p=>{let E=Math.abs(p);return E<.08?0:Math.sign(p)*Math.pow((E-.08)/.92,1.3)};n.x=m(d/a),n.y=m(-g/a)}function u(f){f.pointerId===s&&(s=null,n.x=n.y=0,e.style.transform="",t.style.left=c.left,t.style.top=c.top,t.classList.remove("activo"))}return i.addEventListener("pointerdown",f=>{if(s!==null)return;s=f.pointerId,i.setPointerCapture(s);let l=t.getBoundingClientRect(),d=i.getBoundingClientRect();a=l.width/2-8,r=l.left+l.width/2,o=l.top+l.height/2,Math.hypot(f.clientX-r,f.clientY-o)>l.width/2?(c.left=t.style.left,c.top=t.style.top,t.style.left=f.clientX-d.left-l.width/2+"px",t.style.top=f.clientY-d.top-l.height/2+"px",r=f.clientX,o=f.clientY):(c.left=t.style.left,c.top=t.style.top),t.classList.add("activo"),h(f.clientX,f.clientY),f.preventDefault()}),i.addEventListener("pointermove",f=>{f.pointerId===s&&h(f.clientX,f.clientY)}),i.addEventListener("pointerup",u),i.addEventListener("pointercancel",u),n}var $r={};Cf($r,{efecto:()=>te,iniciarSonido:()=>tr,motor:()=>Qi,preferencias:()=>lh,vibrar:()=>Fn});var xe=null,Li,Jr,Ki,Ks,Qs,Vd=!0,Gd=!0;function lh(i,t){Vd=i,Gd=t,Li&&(Li.gain.value=i?.7:0)}function tr(){if(xe){xe.state!=="running"&&xe.resume();return}let i=window.AudioContext||window.webkitAudioContext;i&&(xe=new i,Li=xe.createGain(),Li.gain.value=Vd?.7:0,Li.connect(xe.destination),Ki=xe.createBiquadFilter(),Ki.type="lowpass",Ki.frequency.value=700,Jr=xe.createGain(),Jr.gain.value=0,Ks=xe.createOscillator(),Ks.type="sawtooth",Ks.frequency.value=90,Qs=xe.createOscillator(),Qs.type="sawtooth",Qs.frequency.value=91.5,Ks.connect(Ki),Qs.connect(Ki),Ki.connect(Jr),Jr.connect(Li),Ks.start(),Qs.start())}function Qi(i,t){if(!xe)return;let e=xe.currentTime,n=85+i*120;Ks.frequency.setTargetAtTime(n,e,.06),Qs.frequency.setTargetAtTime(n*1.017,e,.06),Ki.frequency.setTargetAtTime(500+i*1500,e,.06),Jr.gain.setTargetAtTime(t?.035+i*.06:0,e,.08)}function hn(i,t,e="sine",n=.18,s=0){if(!xe)return;let r=xe.currentTime+s,o=xe.createOscillator(),a=xe.createGain();o.type=e,o.frequency.value=i,a.gain.setValueAtTime(0,r),a.gain.linearRampToValueAtTime(n,r+.01),a.gain.exponentialRampToValueAtTime(.001,r+t),o.connect(a),a.connect(Li),o.start(r),o.stop(r+t+.05)}var ba=null;function $s(i,t,e=900,n=0,s="lowpass"){if(!xe)return;if(!ba){let h=xe.sampleRate*1.5;ba=xe.createBuffer(1,h,xe.sampleRate);let u=ba.getChannelData(0);for(let f=0;f<h;f++)u[f]=Math.random()*2-1}let r=xe.currentTime+n,o=xe.createBufferSource(),a=xe.createBiquadFilter(),c=xe.createGain();o.buffer=ba,a.type=s,a.frequency.value=e,c.gain.setValueAtTime(t,r),c.gain.exponentialRampToValueAtTime(.001,r+i),o.connect(a),a.connect(c),c.connect(Li),o.start(r,Math.random()*.5),o.stop(r+i+.05)}var kd=0,te={disparo:()=>{!xe||xe.currentTime-kd<.06||(kd=xe.currentTime,$s(.07,.22,2200,0,"bandpass"),hn(140,.06,"square",.05))},disparoEnemigo:()=>$s(.06,.07,1500,0,"bandpass"),impacto:()=>hn(1700,.05,"square",.04),recibido:()=>{$s(.15,.35,600),hn(90,.15,"sawtooth",.08)},explosion:(i=0)=>{$s(.9,.55*(1-i*.7),320),hn(55,.6,"sine",.25*(1-i*.7))},oleada:()=>[440,660,880].forEach((i,t)=>hn(i,.22,"square",.07,t*.12)),alarma:()=>{hn(880,.12,"square",.06),hn(660,.12,"square",.06,.14)},derrota:()=>[440,370,300,220].forEach((i,t)=>hn(i,.3,"triangle",.14,t*.18)),clic:()=>hn(900,.05,"square",.05),cohete:()=>{$s(.45,.3,700,0,"bandpass"),hn(220,.3,"sawtooth",.05)},laser:()=>{hn(1180+Math.random()*60,.09,"sawtooth",.035)},inhibidor:()=>{[300,500,800,1200].forEach((i,t)=>hn(i,.18,"sine",.1,t*.05)),$s(.4,.15,3e3,0,"highpass")},caja:()=>{hn(660,.1,"triangle",.14),hn(990,.16,"triangle",.14,.08)}};function Fn(i){if(Gd)try{window.Android&&window.Android.vibrar?window.Android.vibrar(Math.round(i)):navigator.vibrate&&navigator.vibrate(Math.round(i))}catch{}}var Kr={halcon:{nombre:"HALC\xD3N",clase:"Ligero \xB7 muy r\xE1pido",precio:1500,rango:0,vel:1.3,giro:1.25,blindaje:70,drenaje:1,ranuras:1,radio:1.2,bombas:3},avispa:{nombre:"AVISPA",clase:"Ataque \xB7 equilibrado",precio:0,rango:0,vel:1,giro:1,blindaje:100,drenaje:1,ranuras:2,radio:1.5,bombas:4},toro:{nombre:"TORO",clase:"Pesado \xB7 6 motores",precio:3e3,rango:0,vel:.8,giro:.8,blindaje:160,drenaje:.77,ranuras:3,radio:1.9,bombas:6},espectro:{nombre:"ESPECTRO",clase:"Sigiloso \xB7 el radar tarda el doble",precio:6e3,rango:5,vel:1.15,giro:1.1,blindaje:80,drenaje:.77,ranuras:2,radio:1.4,sigilo:!0,bombas:4}},hh=["halcon","avispa","toro","espectro"],Wd={motor:{nombre:"Motor (velocidad)"},blindaje:{nombre:"Blindaje"},bateria:{nombre:"Bater\xEDa"},maniobra:{nombre:"Maniobra (giro)"},escudo:{nombre:"Escudo",rango:3}},uh=5,Xd=i=>Math.round(250*Math.pow(1.5,i)/10)*10,qd={canon:{nombre:"Ca\xF1\xF3n 20 mm",detalle:"R\xE1faga r\xE1pida \xB7 siempre equipado",icono:"\u2550",fija:!0},misil:{nombre:"Misil teledirigido",detalle:"Persigue al enemigo fijado o al m\xE1s cercano",icono:"\u25CE",precio:900},bombas:{nombre:"Bombas",detalle:"Incluidas en el Frente de guerra (3 a 6 seg\xFAn el dron)",icono:"\u{1F4A3}",incluida:!0},inhibidor:{nombre:"Inhibidor",detalle:"Pulso de 25 m: drones enemigos sin control 4 s",icono:"\u{1F4E1}",precio:1500,rango:4},laser:{nombre:"L\xE1ser",detalle:"Rayo continuo sin munici\xF3n; se recalienta",icono:"\u26A1",precio:2500,rango:6}},Yd=["canon","misil","bombas","inhibidor","laser"],Sa=[{nombre:"RECLUTA",xp:0},{nombre:"CABO",xp:600},{nombre:"SARGENTO",xp:1800},{nombre:"TENIENTE",xp:4e3},{nombre:"CAPIT\xC1N",xp:8e3},{nombre:"MAYOR",xp:14e3}];function di(i){let t=1;Sa.forEach((n,s)=>{i>=n.xp&&(t=s+1)});let e=Sa[t];return{n:t,nombre:Sa[t-1].nombre,sig:e?e.xp:null,base:Sa[t-1].xp}}var jd="wardrone.progreso",sv=()=>({motor:0,blindaje:0,bateria:0,maniobra:0,escudo:0});function dh(){let i={creditos:0,xp:0,mejorOleada:0,dron:"avispa",drones:{avispa:!0},mejoras:{},armas:{},equipadas:[],frente:{}};try{Object.assign(i,JSON.parse(localStorage.getItem(jd))||{})}catch{}!i.xp&&i.creditos&&(i.xp=i.creditos);for(let t of hh)i.mejoras[t]=Object.assign(sv(),i.mejoras[t]||{});return i.drones[i.dron]||(i.dron="avispa"),i}function fi(i){try{localStorage.setItem(jd,JSON.stringify(i))}catch{}}function fh(i){let t=Kr[i.dron],e=i.mejoras[i.dron],n=di(i.xp).n;return{tipo:i.dron,vel:t.vel*(1+e.motor*.1),giro:t.giro*(1+e.maniobra*.1),blindaje:Math.round(t.blindaje*(1+e.blindaje*.1)),drenaje:t.drenaje/(1+e.bateria*.1),escudo:n>=3?Math.round(50*(1+e.escudo*.1)):0,radio:t.radio,sigilo:!!t.sigilo,misil:!!i.armas.misil&&i.equipadas.includes("misil"),secundarias:["misil","laser","inhibidor"].filter(s=>i.armas[s]&&i.equipadas.includes(s)),bombas:t.bombas}}var bn=i=>document.getElementById(i),er=i=>"\u25C6 "+Math.round(i).toLocaleString("es-CO");function Zd({progreso:i,alCambiarDron:t,sonido:e}){let n=null,s=0;function r(l){return i.creditos<l?(c("Te faltan "+er(l-i.creditos)),e.efecto.recibido(),!1):(i.creditos-=l,fi(i),e.efecto.caja(),!0)}function o(l,d,g){if(n===l&&performance.now()-s<3e3){n=null,r(d)&&g(),u();return}if(i.creditos<d){c("Te faltan "+er(d-i.creditos)),e.efecto.recibido();return}n=l,s=performance.now(),e.efecto.clic(),u()}let a=null;function c(l){let d=bn("hg-aviso");d.textContent=l,d.classList.remove("oculto"),clearTimeout(a),a=setTimeout(()=>d.classList.add("oculto"),1800)}function h(l,d,g,y){let m=document.createElement("button");m.className="hg-b "+(g||"");let p=l&&n===l;return m.textContent=p?"\xBFCOMPRAR?":d,p&&m.classList.add("conf"),y?m.onclick=E=>{E.stopPropagation(),y()}:m.disabled=!0,m}function u(){let l=di(i.xp),d=i.dron,g=Kr[d],y=i.mejoras[d];bn("hg-creditos").textContent=er(i.creditos),bn("hg-rango").textContent="RANGO "+l.n+" \xB7 "+l.nombre,bn("hg-xp").style.width=(l.sig?(i.xp-l.base)/(l.sig-l.base)*100:100)+"%",bn("hg-dron").textContent=g.nombre,bn("hg-clase").textContent=g.clase;let m=bn("hg-mejoras");m.innerHTML="";for(let[_,v]of Object.entries(Wd)){let L=document.createElement("div");L.className="hg-fila";let R=y[_];L.innerHTML=`<div class="hg-nom">${v.nombre}</div><div class="hg-seg">${Array.from({length:uh},(D,x)=>`<i class="${x<R?"on":x===R?"nx":""}"></i>`).join("")}</div>`;let C;if(v.rango&&l.n<v.rango)C=h(null,"\u{1F512} Rango "+v.rango,"bloq");else if(R>=uh)C=h(null,"M\xC1X","max");else{let D=Xd(R);C=h("m-"+_,er(D),"compra",()=>o("m-"+_,D,()=>{y[_]++,fi(i)}))}L.appendChild(C),m.appendChild(L)}bn("hg-ranuras").textContent="ARMAS \xB7 "+g.ranuras+(g.ranuras===1?" ranura secundaria":" ranuras secundarias");let p=bn("hg-armas");p.innerHTML="";for(let _ of Yd){let v=qd[_],L=v.fija||i.armas[_],R=v.fija||v.incluida||i.equipadas.includes(_),C=document.createElement("div");C.className="hg-arma"+(R?" eq":"")+(v.pronto?" pronto":""),C.innerHTML=`<div class="ic">${v.icono}</div><div class="tx"><b>${v.nombre}</b><small>${v.detalle}</small></div>`;let D;v.fija?D=h(null,"FIJA","max"):v.incluida?D=h(null,"EN EL FRENTE","max"):v.pronto?D=h(null,"PR\xD3XIMAMENTE","bloq"):v.rango&&l.n<v.rango?D=h(null,"\u{1F512} Rango "+v.rango,"bloq"):L?R?D=h(null,"EQUIPADA \u2713","eq",()=>{i.equipadas=i.equipadas.filter(x=>x!==_),fi(i),e.efecto.clic(),u()}):D=h(null,"EQUIPAR","usar",()=>{if(i.equipadas.length>=g.ranuras){c("Sin ranuras libres: quita un arma primero");return}i.equipadas.push(_),fi(i),e.efecto.clic(),u()}):D=h("a-"+_,er(v.precio),"compra",()=>o("a-"+_,v.precio,()=>{i.armas[_]=!0,i.equipadas.length<g.ranuras&&i.equipadas.push(_),fi(i)})),C.appendChild(D),p.appendChild(C)}let E=bn("hg-drones");E.innerHTML="";for(let _ of hh){let v=Kr[_],L=i.drones[_],R=document.createElement("div");R.className="hg-dr"+(_===d?" sel":""),R.innerHTML=`<b>${v.nombre}</b><small>${v.clase.split(" \xB7 ")[0]} \xB7 ${v.ranuras} ran.</small>`;let C;_===d?C=h(null,"EN USO","eq"):L?C=h(null,"USAR","usar",()=>f(_)):v.rango&&l.n<v.rango?C=h(null,"\u{1F512} Rango "+v.rango,"bloq"):C=h("d-"+_,er(v.precio),"compra",()=>o("d-"+_,v.precio,()=>{i.drones[_]=!0,f(_)})),R.appendChild(C),R.onclick=()=>{L&&_!==d&&f(_)},E.appendChild(R)}}function f(l){i.dron=l,i.equipadas=i.equipadas.slice(0,Kr[l].ranuras),fi(i),e.efecto.clic(),t(l),u()}return{pintar:u,abrir(){n=null,u(),bn("hangar").classList.remove("oculto")},cerrar(){bn("hangar").classList.add("oculto")}}}var ts=()=>new U,_n=ts(),pi=ts(),Ea=42,Ta=-42,qe=new U(0,0,62),Jd=[["A",-48],["B",0],["C",48]],wa=9,$d=24,mh=600,Aa=18,Kd=9,ph={};function Qr(i,t){return(ph[i]??(ph[i]=We(t()))).clone(!0)}var rv=i=>Qr("sold-"+i,()=>{let t=Yr(i,"disparando");return t.scale.setScalar(1.5),t});function ov(i,t){let e=document.createElement("canvas");e.width=e.height=128;let n=e.getContext("2d");n.fillStyle="rgba(22,27,24,.75)",n.beginPath(),n.arc(64,64,58,0,7),n.fill(),n.lineWidth=8,n.strokeStyle=t,n.stroke(),n.fillStyle="#fff",n.font="italic 900 76px Inter, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(i,64,70);let s=new Wn(e);s.colorSpace=Ie;let r=new ia(new Ur({map:s,depthTest:!1,fog:!1}));return r.scale.set(3.2,3.2,1),r}function Qd(i,t,e){let n=new Qt;n.visible=!1,i.add(n);let s=new Qt;i.add(s);let r=!1,o=Jd.map(([P,O])=>({nombre:P,pos:new U(O,0,0),control:0,dueno:null})),a={barra:50,t:0,bajas:0,defensas:0,perdidas:0,fin:null,olaA:2,olaE:9,tanqueT:0,radarAA:0,sinSenal:!1,nidosCaidos:0,misionTanque:!1,tomoB:!1},c=[],h=[],u=[],f=[],l=[],d=[],g=[];function y(){r=!0;let P=new wt(new cn(220,76),ne(9204560));P.rotation.x=-Math.PI/2,P.position.set(0,.07,0),P.receiveShadow=!0,n.add(P);let O=5,W=()=>(O=(O*9301+49297)%233280)/233280;for(let K=0;K<26;K++){let I=oh(1+W()*1.6);I.position.set(-100+W()*200,.08,-32+W()*64),n.add(I)}for(let K of[-18,18]){let I=new Qt;for(let $=-96;$<=96;$+=12){if(Math.abs($%48)<7)continue;let w=wd(10);w.position.x=$,I.add(w)}let st=We(I);st.position.z=K,n.add(st)}let it=We(ah(210,"aliado"));it.rotation.y=Math.PI,it.position.z=Ea,n.add(it);let pt=We(ah(210,"enemigo"));pt.rotation.y=Math.PI,pt.position.z=Ta,n.add(pt);for(let[K,I,st]of[[-60,-66,7],[-15,-72,6],[30,-68,8],[75,-74,6]]){let $=We(ya(st,4,5));$.position.set(K,0,I),n.add($)}let Mt=new wt(new ze(4,4.3,.3,24),ne(4014393));Mt.position.set(qe.x,.15,qe.z),Mt.receiveShadow=!0,n.add(Mt);let Q=new wt(new Dn(3.4,.12,4,40),new ge({color:bt.azul}));Q.rotation.x=Math.PI/2,Q.position.set(qe.x,.32,qe.z),n.add(Q);for(let[K,I]of[[-7,60],[-8.4,61.5],[7,63],[8.2,61.6]]){let st=new wt(new De(1.2,1.2,1.2),ne(bt.oliva));st.position.set(K,.6,I),st.castShadow=!0,n.add(st)}for(let K of o){let I=new wt(new ui(wa-.4,wa,48),new ge({color:13421772,transparent:!0,opacity:.8,side:Pe}));I.rotation.x=-Math.PI/2,I.position.set(K.pos.x,.15,K.pos.z),n.add(I);let st=new wt(new De(.12,6,.12),ne(5917240));st.position.set(K.pos.x,3,K.pos.z),n.add(st);let $=new wt(new De(2,1.2,.05),ne(13421772));$.position.set(K.pos.x+1.05,5.2,K.pos.z),n.add($);let w=ov(K.nombre,"#cccccc");w.position.set(K.pos.x,8,K.pos.z),n.add(w),Object.assign(K,{anillo:I,bandera:$,letra:w})}}function m(P,O){let W=new Qt,it=rv(P);it.position.y=-1.2,W.add(it);let pt=P==="a"?Ea+(Math.random()-.5)*2:Ta+(Math.random()-.5)*2;W.position.set(O,se(O,pt)+1.2,pt),s.add(W);let Mt={tipo:"soldado",equipo:P,g:W,m:it,pos:W.position,vel:ts(),vida:2,vidaMax:2,radio:1.5,nombre:"",aire:!1,creditos:10,destino:ts(),meta:null,pensar:Math.random()*2,recarga:1+Math.random(),enemigo:null,buscar:0,paso:Math.random()*6};return L(Mt),f.push(Mt),Mt}let p={nido:{alto:1,radio:2.6,vida:150,nombre:"NIDO",creditos:60},tanque:{alto:1.2,radio:3.4,vida:300,nombre:"TANQUE",creditos:120},antiaereo:{alto:1.4,radio:2.8,vida:140,nombre:"ANTIDR\xD3N",creditos:90},inhibidor:{alto:1,radio:2.2,vida:100,nombre:"INHIBIDOR",creditos:80}};function E(P,O,W,it){let pt=p[P],Mt=new Qt,Q=P==="tanque"?Qr("tanque",()=>{let I=bd("enemigo");return I.scale.setScalar(1.3),I}):P==="antiaereo"?Qr("aa",()=>{let I=va();return I.scale.setScalar(1.3),I}):P==="inhibidor"?Qr("inh",()=>Sd(.01)):Qr("nido-"+O,()=>Ed(O==="a"?"aliado":"enemigo"));if(Q.position.y=-pt.alto,Mt.add(Q),P==="inhibidor"){let I=new wt(new ln(Aa,32,12,0,Math.PI*2,0,Math.PI/2),new ge({color:bt.rojo,transparent:!0,opacity:.08,depthWrite:!1,side:Pe}));I.position.y=-pt.alto,Mt.add(I);let st=new wt(new ui(Aa-.3,Aa,64),new ge({color:bt.rojo,transparent:!0,opacity:.6,side:Pe}));st.rotation.x=-Math.PI/2,st.position.y=-pt.alto+.12,Mt.add(st)}Mt.position.set(W,se(W,it)+pt.alto,it),Mt.rotation.y=O==="a"?Math.PI:0,s.add(Mt);let K={tipo:P,equipo:O,g:Mt,pos:Mt.position,vel:ts(),radio:pt.radio,aire:!1,vida:O==="a"?1/0:pt.vida,vidaMax:pt.vida,nombre:pt.nombre,creditos:pt.creditos,rafaga:0,recarga:1+Math.random(),cadencia:0,dir:1,golpeado:0,fijando:0};return l.push(K),K}function _(P){let O=m("e",P);return Object.assign(O,{tirador:!0,nombre:"TIRADOR",creditos:30,meta:null,recarga:2+Math.random()}),O.destino.copy(O.pos),O}let v=P=>c.some(O=>O.t>0&&Math.hypot(P.x-O.pos.x,P.z-O.pos.z)<Kd&&P.y-O.pos.y<14);function L(P){let O=o.filter(Mt=>Mt.dueno!==P.equipo);if(!O.length){P.meta="trinchera",P.destino.set(P.pos.x+(Math.random()-.5)*10,0,P.equipo==="a"?Ta:Ea);return}O.sort((Mt,Q)=>Math.abs(Mt.pos.x-P.pos.x)-Math.abs(Q.pos.x-P.pos.x));let W=Math.random()<.75?O[0]:O[Math.floor(Math.random()*O.length)];P.meta=W;let it=Math.random()*6.283,pt=Math.random()*(wa-3);P.destino.set(W.pos.x+Math.cos(it)*pt,0,W.pos.z+Math.sin(it)*pt)}function R(P,O,W){if(!P.muerto){if(P.muerto=!0,P.vida=0,P.tipo==="soldado"){let it=f.indexOf(P);it>=0&&f.splice(it,1),s.remove(P.g),t.humo(_n.copy(P.pos).setY(P.pos.y-.6),.5,.8,6969928),P.equipo==="e"?a.bajas++:a.perdidas++}else{let it=l.indexOf(P);it>=0&&l.splice(it,1),s.remove(P.g),t.explosion(P.pos,2.4);for(let pt=0;pt<5;pt++)t.humo(_n.copy(P.pos).add(pi.set(Math.random()-.5,.5,Math.random()-.5)),1.4,3.5,4078134);e.efecto.explosion(.3),a.defensas++,P.tipo==="nido"&&P.equipo==="e"&&a.nidosCaidos++}O&&P.equipo==="e"&&W&&W.alMatar(P)}}let C=null;function D(P,O){return P.muerto||P.equipo==="a"?!1:(P.vida-=O,P.golpeado=.12,P.vida<=0?(R(P,!0,C),!0):!1)}let x=new ze(.13,.13,.55,8);x.rotateX(Math.PI/2);let M=ne(bt.olivaOsc);function N(P,O,W){O.y-=9.8*W,O.x*=1-.15*W,O.z*=1-.15*W,P.addScaledVector(O,W)}function q(P,O){let W=new wt(x,M);W.castShadow=!0,W.position.copy(P),i.add(W),d.push({m:W,pos:W.position,vel:O.clone()}),e.efecto.cohete()}let G=ne(13619151);function j(P,O){let W=new wt(x,G);W.position.copy(P),i.add(W),h.push({m:W,pos:W.position,vel:O.clone()})}function ot(P){u.push({obj:P,pos:P.pos.clone(),t:5,disparos:3,bengala:0})}let Y=ts(),mt=ts();function V(P,O,W){Y.copy(P),mt.copy(O);for(let it=0;it<300&&(N(Y,mt,.03),!(Y.y<=se(Y.x,Y.z)));it++);return W.set(Y.x,se(Y.x,Y.z),Y.z)}function ht(P,O){t.explosion(P.clone().setY(P.y+.8),2.6);for(let W=0;W<3;W++)t.humo(_n.copy(P).add(pi.set(Math.random()-.5,.4,Math.random()-.5)),1.6,2.4,6117973);if(e.efecto.explosion(Math.min(1,P.distanceTo(O.jugadorPos)/120)),g.length<24){let W=oh(1.6);W.position.set(P.x,.09,P.z),n.add(W),g.push(W)}for(let W of[...f])W.equipo==="e"&&Math.hypot(W.pos.x-P.x,W.pos.z-P.z)<6&&D(W,99);for(let W of[...l]){let it=Math.hypot(W.pos.x-P.x,W.pos.z-P.z)-W.radio*.5;it<6&&D(W,150*(1-Math.max(0,it)/6*.5))}}function xt(){r||y(),_t(),n.visible=!0,Object.assign(a,{barra:50,t:0,bajas:0,defensas:0,perdidas:0,fin:null,olaA:2,olaE:9,tanqueT:240,radarAA:0,sinSenal:!1,nidosCaidos:0,misionTanque:!1,tomoB:!1});for(let P of o)P.control=0,P.dueno=null;for(let[,P]of Jd)E("nido","e",P+(Math.random()-.5)*8,Ta+6);for(let P of[-26,26])E("nido","a",P,Ea-6);E("tanque","e",-40,-27);for(let P=0;P<6;P++)m("a",-60+P*24+Math.random()*6),m("e",-60+P*24+Math.random()*6);E("antiaereo","e",24,-56),E("inhibidor","e",-34,-58);for(let P of[-52,6,58])_(P)}function _t(){for(let P of f)s.remove(P.g);for(let P of l)s.remove(P.g);for(let P of d)i.remove(P.m);for(let P of g)n.remove(P);for(let P of h)i.remove(P.m);f.length=0,l.length=0,d.length=0,g.length=0,h.length=0,c.length=0,u.length=0}function Ot(P){n.visible=P&&r,s.visible=P}let Wt={a:4172277,e:15026235,null:13421772};function et(P,O,W){C=W,a.t+=P;let it=W.jugadorPos,pt=it.y-se(it.x,it.z);a.olaA-=P,a.olaE-=P;let Mt=w=>f.filter(k=>k.equipo===w).length;if(a.olaA<=0){a.olaA=25;for(let w=0,k=Math.min(6,16-Mt("a"));w<k;w++)m("a",-70+Math.random()*140)}if(a.olaE<=0){a.olaE=34;for(let w=0,k=Math.min(5,16-Mt("e"));w<k;w++)m("e",-70+Math.random()*140)}a.tanqueT-=P,a.tanqueT<=0&&(a.tanqueT=240,l.some(w=>w.tipo==="tanque")||E("tanque","e",60,-27));let Q=v(it);for(let w of[...f]){if(w.muerto)continue;if(w.tirador){w.recarga-=P;let b=w.pos.distanceTo(it);W.vivo&&pt<10&&b<55&&!Q&&(w.g.rotation.y=Math.atan2(it.x-w.pos.x,it.z-w.pos.z),w.recarga<=0&&(w.recarga=2.2,t.trazo(_n.copy(w.pos).add(pi.set(0,.2,0)),it,16734794),Math.random()<.35&&W.danarJugador(3)));continue}if(w.pensar-=P,w.buscar-=P,w.pensar<=0&&(w.pensar=4+Math.random()*2,(w.meta!=="trinchera"&&w.meta&&w.meta.dueno===w.equipo&&o.some(b=>b.dueno!==w.equipo)&&Math.random()<.5||w.meta==="trinchera"&&o.some(b=>b.dueno!==w.equipo))&&L(w)),w.buscar<=0&&(w.buscar=.4,!w.enemigo||w.enemigo.muerto||w.enemigo.pos.distanceTo(w.pos)>$d+2)){w.enemigo=null;let b=$d;for(let B of f){if(B.equipo===w.equipo)continue;let tt=B.pos.distanceTo(w.pos);tt<b&&(b=tt,w.enemigo=B)}}let k=w.equipo==="e"&&!w.enemigo&&W.vivo&&!Q&&pt<14&&w.pos.distanceTo(it)<26;if(w.enemigo||k){let b=w.enemigo?w.enemigo.pos:it;if(w.g.rotation.y=Math.atan2(b.x-w.pos.x,b.z-w.pos.z),w.m.position.y=-1.2,w.recarga-=P,w.recarga<=0){w.recarga=1.1+Math.random()*.6;let B=_n.copy(w.pos).add(pi.set(0,.2,0));t.trazo(B,b,w.equipo==="a"?16765803:16734794),w.enemigo?Math.random()<(v(w.enemigo.pos)?.11:.28)&&(w.enemigo.vida-=1,w.enemigo.vida<=0&&R(w.enemigo,!1)):Math.random()<.2&&W.danarJugador(1.5)}continue}let ut=w.destino.x-w.pos.x,lt=w.destino.z-w.pos.z,A=Math.hypot(ut,lt);if(A>1.5){let b=2.4*P/A;w.pos.x+=ut*b,w.pos.z+=lt*b,w.paso+=P*9,w.m.position.y=-1.2+Math.abs(Math.sin(w.paso))*.12,w.g.rotation.y=Math.atan2(ut,lt),w.pos.y=se(w.pos.x,w.pos.z)+1.2}else w.meta==="trinchera"&&(a.barra+=w.equipo==="a"?3:-3,f.splice(f.indexOf(w),1),s.remove(w.g),w.muerto=!0)}let K=0,I=!1;for(let w of[...l])if(w.golpeado>0?(w.golpeado-=P,w.g.visible=Math.floor(w.golpeado*40)%2===0):w.g.visible=!0,w.recarga-=P,w.tipo==="nido"){if(w.rafaga>0){if(w.cadencia-=P,w.cadencia<=0){w.cadencia=.16,w.rafaga--;let ut=_n.copy(w.pos).add(pi.set(0,.2,0));w.blanco==="dron"?(t.trazo(ut,it,16734794),Math.random()<.2&&W.danarJugador(2.5)):w.blanco&&!w.blanco.muerto&&(t.trazo(ut,w.blanco.pos,w.equipo==="a"?16765803:16734794),Math.random()<(w.equipo==="e"?.14:.16)&&(w.blanco.vida-=1,w.blanco.vida<=0&&R(w.blanco,!1)))}}else if(w.recarga<=0){w.blanco=null;let ut=40;for(let lt of f){if(lt.equipo===w.equipo||v(lt.pos))continue;let A=lt.pos.distanceTo(w.pos);A<ut&&(ut=A,w.blanco=lt)}if(w.equipo==="e"&&W.vivo&&!Q&&pt<18&&w.pos.distanceTo(it)<42&&(!w.blanco||Math.random()<.4)&&(w.blanco="dron"),w.blanco){w.rafaga=6,w.recarga=1.8,w.g.rotation.y=w.equipo==="a"?Math.PI:0;let lt=w.blanco==="dron"?it:w.blanco.pos;w.g.rotation.y=Math.atan2(lt.x-w.pos.x,lt.z-w.pos.z)}else w.recarga=.4}}else if(w.tipo==="antiaereo"){let k=Math.hypot(it.x-w.pos.x,it.z-w.pos.z);W.vivo&&k<55&&pt>5&&!Q?w.fijando=Math.min(2.6,w.fijando+P*(W.sigilo?.5:1)):w.fijando=Math.max(0,w.fijando-P*2),K=Math.max(K,w.fijando),w.fijando>=2&&(w.g.rotation.y=Math.atan2(it.x-w.pos.x,it.z-w.pos.z),w.rafaga>0?(w.cadencia-=P,w.cadencia<=0&&(w.cadencia=.1,w.rafaga--,t.trazo(_n.copy(w.pos).add(pi.set(0,1.6,0)),it,16734794),Math.random()<.3&&W.danarJugador(4))):w.recarga<=0&&(w.rafaga=6,w.recarga=2.2))}else if(w.tipo==="inhibidor")Math.hypot(it.x-w.pos.x,it.z-w.pos.z)<Aa&&pt<40&&(I=!0);else if(w.pos.x+=w.dir*2.5*P,Math.abs(w.pos.x)>62&&(w.dir*=-1),w.g.rotation.y=w.dir>0?Math.PI/2:-Math.PI/2,w.obus){if(w.obus.t-=P,w.obus.t<=0){let k=w.obus.pos;w.obus=null,t.explosion(k.clone().setY(k.y+.6),1.8),e.efecto.explosion(Math.min(1,k.distanceTo(it)/120));for(let ut of[...f])ut.equipo==="a"&&ut.pos.distanceTo(k)<4&&(ut.vida-=3,ut.vida<=0&&R(ut,!1))}}else if(w.recarga<=0){let k=65,ut=null;for(let lt of f){if(lt.equipo!=="a")continue;let A=lt.pos.distanceTo(w.pos);A<k&&(k=A,ut=lt)}ut?(w.recarga=6,w.obus={t:.45,pos:ut.pos.clone()},t.trazo(_n.copy(w.pos).add(pi.set(0,1,0)),ut.pos,16757575),t.chispa(_n.copy(w.pos).add(pi.set(0,1,0)),16765803)):w.recarga=1}a.radarAA=K,a.sinSenal=I;for(let w=h.length-1;w>=0;w--){let k=h[w];N(k.pos,k.vel,P),k.pos.y<=se(k.pos.x,k.pos.z)&&(c.push({pos:k.pos.clone().setY(se(k.pos.x,k.pos.z)),t:22,puff:0}),i.remove(k.m),h.splice(w,1),e.efecto.caja())}for(let w=c.length-1;w>=0;w--){let k=c[w];if(k.t-=P,k.puff-=P,k.t<=0){c.splice(w,1);continue}if(k.puff<=0){k.puff=.1;let ut=Math.random()*6.28,lt=Math.random()*(Kd-2);t.humo(_n.set(k.pos.x+Math.cos(ut)*lt,k.pos.y+.5,k.pos.z+Math.sin(ut)*lt),2.4,3.2,14013904)}}for(let w=u.length-1;w>=0;w--){let k=u[w];if(k.obj.muerto||k.pos.copy(k.obj.pos),k.t-=P,k.bengala-=P,k.bengala<=0&&(k.bengala=.15,t.humo(_n.copy(k.pos).setY(se(k.pos.x,k.pos.z)+.5),.6,1.6,16747039)),k.t>0)continue;k.t=.3,k.disparos--;let ut=_n.copy(k.pos).add(pi.set((Math.random()-.5)*4,0,(Math.random()-.5)*4));ut.y=se(ut.x,ut.z),t.explosion(ut.clone().setY(ut.y+1),3),e.efecto.explosion(Math.min(1,ut.distanceTo(it)/120));for(let lt of[...f])lt.equipo==="e"&&Math.hypot(lt.pos.x-ut.x,lt.pos.z-ut.z)<7&&D(lt,99);for(let lt of[...l]){let A=Math.hypot(lt.pos.x-ut.x,lt.pos.z-ut.z)-lt.radio*.5;A<7&&D(lt,220*(1-Math.max(0,A)/7*.5))}k.disparos<=0&&(k.obj.tipo==="tanque"&&k.obj.muerto&&(a.misionTanque=!0),u.splice(w,1))}for(let w=d.length-1;w>=0;w--){let k=d[w];N(k.pos,k.vel,P),k.m.lookAt(_n.copy(k.pos).add(k.vel)),k.pos.y<=se(k.pos.x,k.pos.z)&&(ht(k.pos,W),i.remove(k.m),d.splice(w,1))}let st=0,$=0;for(let w of o){let k=0,ut=0;for(let b of f)Math.hypot(b.pos.x-w.pos.x,b.pos.z-w.pos.z)<wa&&(b.equipo==="a"?k++:ut++);k&&!ut?w.control=Math.min(100,w.control+P*12*(1+Math.min(k,4)*.25)):ut&&!k&&(w.control=Math.max(-100,w.control-P*12*(1+Math.min(ut,4)*.25)));let lt=w.dueno;w.dueno=w.control>60?"a":w.control<-60?"e":null,w.dueno!==lt&&w.dueno&&W.alTomar&&W.alTomar(w),w.nombre==="B"&&w.dueno==="a"&&(a.tomoB=!0);let A=Wt[w.dueno];w.anillo.material.color.setHex(A),w.bandera.material=ne(A),w.dueno==="a"?st++:w.dueno==="e"&&$++}a.barra+=P*(.12*(st-$)+(st===3?.3:0)-($===3?.3:0)),a.barra=Math.max(0,Math.min(100,a.barra)),a.fin||(a.barra>=100?a.fin="victoria":a.barra<=0?a.fin="derrota":a.t>=mh&&(a.fin=a.barra>=50?"victoria":"derrota"))}return{iniciar:xt,limpiar:_t,visible:Ot,paso:et,danar:D,soltarBomba:q,soltarHumo:j,pedirArtilleria:ot,enHumo:v,prediccion:V,objetivos:()=>f.filter(P=>P.equipo==="e").concat(l.filter(P=>P.equipo==="e")),soldados:f,defensas:l,puntos:o,est:a,bombas:d,artilleria:u}}var tf="wardrone.ajustes",av={autoDisparo:!1,modo:"arcade",giro:1,invertir:!1,asistencia:!0,camara:"tercera",stick:136,opacidad:.8,sonido:!0,vibracion:!0,calidad:"alta"};function ef(){let i={...av};try{Object.assign(i,JSON.parse(localStorage.getItem(tf))||{})}catch{}return i}function gh(i){try{localStorage.setItem(tf,JSON.stringify(i))}catch{}}var cv=[["modo","Modo de vuelo",[["arcade","Arcade"],["realista","Realista"],["acro","Acrob\xE1tico"]],"Arcade: se nivela solo. Realista: conserva la inercia. Acrob\xE1tico: permite volteretas."],["giro","Sensibilidad de giro",[[.75,"Baja"],[1,"Media"],[1.3,"Alta"]]],["invertir","Invertir el avance",[[!1,"No"],[!0,"S\xED"]]],["asistencia","Asistencia de apuntado",[[!0,"S\xED"],[!1,"No"]],"Fija al enemigo m\xE1s cercano a la mira y desv\xEDa un poco las balas hacia \xE9l."],["camara","C\xE1mara al empezar",[["tercera","Tercera persona"],["fpv","FPV"]]],["stick","Tama\xF1o de los joysticks",[[112,"Peque\xF1o"],[136,"Mediano"],[160,"Grande"]]],["opacidad","Visibilidad de los joysticks",[[.45,"Baja"],[.8,"Media"],[1,"Alta"]]],["sonido","Sonido",[[!0,"S\xED"],[!1,"No"]]],["vibracion","Vibraci\xF3n",[[!0,"S\xED"],[!1,"No"]]],["calidad","Calidad gr\xE1fica",[["alta","Alta"],["baja","Baja"]],"Baja: sin sombras y menos resoluci\xF3n (m\xE1s fluido en celulares sencillos)."]];function xh(i,t,e,n){i.innerHTML="";for(let[c,h,u,f]of cv){let l=document.createElement("div");l.className="aj-fila",l.innerHTML=`<div class="aj-nom">${h}${f?`<small>${f}</small>`:""}</div>`;let d=document.createElement("div");d.className="aj-chips";for(let[g,y]of u){let m=document.createElement("button");m.className="chip"+(t[c]===g?" on":""),m.textContent=y,m.onclick=()=>{t[c]=g,gh(t),e(t),xh(i,t,e,n)},d.appendChild(m)}l.appendChild(d),i.appendChild(l)}let s=document.createElement("div");s.className="aj-fila",s.innerHTML='<div class="aj-nom">Borrar progreso<small>Cr\xE9ditos, rango, drones, mejoras, armas y r\xE9cord. No se puede deshacer.</small></div>';let r=document.createElement("button");r.className="chip peligro",r.textContent="Borrar";let o=!1;r.onclick=()=>{if(!o){o=!0,r.textContent="\xBFSeguro? Toca otra vez",setTimeout(()=>{o=!1,r.textContent="Borrar"},3e3);return}n(),r.textContent="Borrado \u2713"};let a=document.createElement("div");a.className="aj-chips",a.appendChild(r),s.appendChild(a),i.appendChild(s)}var ct=i=>document.getElementById(i),io=matchMedia("(hover: hover) and (pointer: fine)").matches&&!("ontouchstart"in window);io&&document.body.classList.add("pc");ct("version").textContent="v0.6.0"+(io?" \xB7 Teclado y mouse":"");var Zn=new Pr({canvas:ct("escena"),antialias:!0,powerPreference:"high-performance"});Zn.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));Zn.shadowMap.enabled=!0;Zn.shadowMap.type=da;Zn.toneMapping=fa;Zn.toneMappingExposure=1.05;Zn.outputColorSpace=Ie;var Tn=new Dr,ue=new $e(65,1,.1,1500),Bn=Cd(Tn,Zn),St=Ld(Tn,"avispa");St.cfg.obstaculos=Bn.obstaculos;var or=Dd(Tn),sn=Nd(Tn),be=Ud(Tn,or,sn,$r,(i,t,e,n)=>Sh(i,t,e,n,!1)),so=Od(Tn,sn),ns=Fd(Tn),de=Qd(Tn,sn,$r),jn=new wt(new ui(1.6,2.1,32),new ge({color:16747039,transparent:!0,opacity:.9,side:Pe,depthTest:!1}));jn.rotation.x=-Math.PI/2;jn.renderOrder=5;jn.visible=!1;Tn.add(jn);var _e=dh(),Eh=()=>fi(_e),Le=ef(),lv=()=>gh(Le),is=i=>"\u25C6 "+Math.round(i).toLocaleString("es-CO");function Th(){ct("m-creditos").textContent=is(_e.creditos),ct("m-rango").textContent="RANGO "+di(_e.xp).nombre,ct("m-record").textContent="MEJOR OLEADA "+(Math.max(_e.mejorOleada||0,_e.mejorOleadaCiudad||0)||"\u2014")}Th();var ss=400,hv=1/12,nf=160,uv=8,no=4,dv=6,He=fh(_e),S={pantalla:"menu",pausa:!1,camara:"tercera",vivo:!0,muerte:0,oleada:0,porSalir:0,maxActivos:0,aparecer:0,entre:0,blindaje:100,municion:ss,recarga:0,reabasto:0,blindajeMax:100,escudo:0,escudoMax:0,sinDano:10,bateria:100,misiles:0,maxMisiles:0,recargaSec:0,radarAA:0,cola:[],jefe:null,causa:"",modo:"aire",bombas:0,maxBombas:0,base:0,terminado:!1,reservas:0,humos:0,marcando:null,recargaMarcar:0,sinSenal:!1,mapa:"campo",secs:[],sel:0,calor:0,sobrecalentado:!1,recargaInh:0,disparos:0,aciertos:0,derribos:0,creditos:0,pitch:0,fijado:null,sacudida:0,marca:0,t:0},un={sube:0,gira:0,avanza:0,lado:0},uf=i=>Hd(ct(i),ct(i).querySelector(".stick"),ct(i).querySelector(".perilla")),sf=uf("zona-izq"),rf=uf("zona-der"),gi=new Set;addEventListener("keydown",i=>{let t=i.key.toLowerCase();gi.add(t),t==="escape"&&S.pantalla==="juego"&&S.vivo&&lr(!S.pausa),t==="c"&&S.pantalla==="juego"&&pf(),t==="v"&&S.pantalla==="juego"&&df(),t==="r"&&S.pantalla==="juego"&&!i.repeat&&(rr=!0),t==="q"&&S.pantalla==="juego"&&pv(),t==="m"&&S.pantalla==="juego"&&bf(),t==="h"&&S.pantalla==="juego"&&Sf(),[" ","arrowup","arrowdown"].includes(t)&&i.preventDefault()});addEventListener("keyup",i=>gi.delete(i.key.toLowerCase()));addEventListener("blur",()=>gi.clear());var to=(i,t)=>(gi.has(i)?1:0)-(gi.has(t)?1:0),ar=!1,yh=new Set;for(let i of["b-disparar","b-disparar2"]){let t=ct(i);t.addEventListener("pointerdown",n=>{yh.add(i),t.classList.add("activo");try{t.setPointerCapture(n.pointerId)}catch{}n.preventDefault()});let e=()=>{yh.delete(i),t.classList.remove("activo")};t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e)}var Mh=ct("b-auto");function wh(){Mh.classList.toggle("on",Le.autoDisparo),Mh.textContent=Le.autoDisparo?"AUTO \u2713":"AUTO"}function df(){Le.autoDisparo=!Le.autoDisparo,lv(),wh(),te.clic()}Mh.addEventListener("pointerdown",i=>{df(),i.preventDefault(),i.stopPropagation()});wh();var rr=!1,Da=!1,Ah=!1,Pa=ct("b-secundaria");Pa.addEventListener("pointerdown",i=>{rr=!0,Da=!0;try{Pa.setPointerCapture(i.pointerId)}catch{}i.preventDefault(),i.stopPropagation()});var ff=()=>{Da=!1};Pa.addEventListener("pointerup",ff);Pa.addEventListener("pointercancel",ff);var fv=()=>Da||Ah||gi.has("r");for(let i of["misil","laser","inhibidor"])ct("h-arma-"+i).addEventListener("pointerdown",t=>{let e=S.secs.indexOf(i);e>=0&&(S.sel=e,te.clic()),t.preventDefault(),t.stopPropagation()});function pv(){S.secs.length>1&&(S.sel=(S.sel+1)%S.secs.length,te.clic())}var sr=()=>S.secs[S.sel];ct("b-marcar").addEventListener("pointerdown",i=>{bf(),i.preventDefault(),i.stopPropagation()});ct("b-humo").addEventListener("pointerdown",i=>{Sf(),i.preventDefault(),i.stopPropagation()});ct("b-camara").addEventListener("pointerdown",i=>{pf(),i.preventDefault(),i.stopPropagation()});var es=ct("escena");es.addEventListener("mousedown",i=>{if(!(S.pantalla!=="juego"||S.pausa)){if(io&&document.pointerLockElement!==es){es.requestPointerLock?.();return}i.button===0&&(ar=!0),i.button===2&&(rr=!0,Ah=!0)}});es.addEventListener("contextmenu",i=>i.preventDefault());addEventListener("mouseup",i=>{i.button===0&&(ar=!1),i.button===2&&(Ah=!1)});addEventListener("mousemove",i=>{document.pointerLockElement!==es||S.pausa||!S.vivo||(St.girar(i.movementX*.0022),S.pitch=Math.max(-.45,Math.min(.5,S.pitch-i.movementY*.0018)))});document.addEventListener("pointerlockchange",()=>{document.pointerLockElement!==es&&(ar=!1,S.pantalla==="juego"&&S.vivo&&!S.pausa&&lr(!0))});function mv(){if(un.sube=sf.y||to(" ","shift"),un.gira=sf.x||to("arrowright","arrowleft"),un.avanza=(rf.y||to("w","s")||to("arrowup","arrowdown"))*(Le.invertir?-1:1),un.lado=rf.x||to("d","a"),S.sinSenal){let i=S.t;un.sube=un.sube*.45+Math.sin(i*2.3)*.25,un.gira=un.gira*.45+Math.sin(i*1.7+1)*.3,un.avanza=un.avanza*.45+Math.sin(i*2.9+2)*.25,un.lado=un.lado*.45+Math.sin(i*2.1+3)*.25}}var gv=()=>Le.autoDisparo&&S.fijado&&S.fijado.pos.distanceTo(St.e.pos)<90,xv=()=>yh.size>0||gv()||ar||gi.has("f")||gi.has("enter");function cr(i){S.pantalla=i,ct("menu").classList.toggle("oculto",i!=="menu"),ct("juego").classList.toggle("oculto",i!=="juego"),i==="hangar"?bh.abrir():bh.cerrar(),ct("resultados").classList.add("oculto"),ct("pausa").classList.add("oculto"),ct("aviso").classList.add("oculto"),ct("ayuda-pc").classList.toggle("oculto",!io||i!=="juego"),i==="menu"&&(Th(),document.pointerLockElement&&document.exitPointerLock()),Fa()}function lr(i){S.pausa=i,ct("pausa").classList.toggle("oculto",!i),i&&(ar=!1,document.pointerLockElement&&document.exitPointerLock()),Qi(0,!i&&S.vivo)}function pf(){S.camara=S.camara==="tercera"?"fpv":"tercera",te.clic()}var Ia=0;function rs(i,t,e=2.4){ct("a-titulo").textContent=i,ct("a-sub").textContent=t,ct("aviso").classList.remove("oculto"),Ia=e}function hr(i=S.modo,t=S.mapa){tr(),be.limpiar(),or.limpiar(),sn.limpiar(),so.limpiar(),ns.limpiar(),ro();let e=i==="frente";Bn.ponerModo(e?"frente":t),be.cfg.cajas=e?[]:Bn.cajas(),St.cfg.obstaculos=Bn.obstaculosActivos(),e&&(St.cfg.obstaculos=St.cfg.obstaculos.concat([{tipo:"caja",x0:qe.x-4,x1:qe.x+4,z0:qe.z-4,z1:qe.z+4,h:.3}])),document.body.classList.toggle("frente",e),e?(de.iniciar(),de.visible(!0)):(de.limpiar(),de.visible(!1)),St.reiniciar(e?0:8),St.visible(!0),e&&St.e.pos.set(qe.x,.3,qe.z);let n=e?[]:He.secundarias,s=n.includes("misil")?no:0;Object.assign(S,{modo:i,mapa:t,secs:n,sel:0,calor:0,sobrecalentado:!1,recargaInh:0,bombas:He.bombas,maxBombas:He.bombas,base:0,terminado:!1,reservas:e?2:0,humos:e?2:0,marcando:null,recargaMarcar:0,sinSenal:!1,pausa:!1,vivo:!0,muerte:0,oleada:0,porSalir:0,aparecer:0,entre:e?0:1.2,blindaje:He.blindaje,blindajeMax:He.blindaje,municion:ss,recarga:0,reabasto:0,escudo:He.escudo,escudoMax:He.escudo,sinDano:10,bateria:100,misiles:s,maxMisiles:s,recargaSec:0,camara:Le.camara,radarAA:0,cola:[],jefe:null,causa:"",disparos:0,aciertos:0,derribos:0,creditos:0,pitch:0,fijado:null,sacudida:0}),ir.forEach(r=>r.remove()),ir.clear(),ct("b-secundaria").classList.toggle("oculto",!n.length&&!e);for(let r of["misil","laser","inhibidor"])ct("h-arma-"+r).classList.toggle("oculto",!n.includes(r));ct("estado").classList.toggle("sin-escudo",!He.escudo),cr("juego"),e&&(S.pitch=-.32),e?rs("COLINA 204","Bombardea los nidos y el tanque para que tu ej\xE9rcito tome A, B y C",3.6):rs("COMBATE A\xC9REO","Prep\xE1rate: llegan drones enemigos",1.6)}function _v(i){let t=[],e=(n,s)=>{for(let r=0;r<s;r++)t.push(n)};i%5===0?(e("nodriza",1),e("caza",Math.floor(i/5))):(e("caza",Math.min(2+Math.ceil(i*.6),10)),i>=3&&e("kamikaze",Math.min(1+Math.floor((i-3)/2),5)),i>=6&&e("tirador",Math.min(1+Math.floor((i-6)/2),4)),i>=8&&e("antiaereo",i>=12?2:1));for(let n=t.length-1;n>0;n--){let s=Math.floor(Math.random()*(n+1));[t[n],t[s]]=[t[s],t[n]]}return t}var of={3:"Nuevo: drones KAMIKAZE. Derr\xEDbalos antes de que te alcancen",6:"Nuevo: TIRADORES en tierra. No vueles bajo sobre ellos",8:"Nuevo: CA\xD1\xD3N ANTIDR\xD3N. Si su radar te fija, al\xE9jate o vuela bajo"};function mf(i){S.oleada=i,S.secs.includes("misil")&&(S.maxMisiles=i%5===0?dv:no,S.misiles=Math.max(S.misiles,S.maxMisiles));let t=_v(i);for(let e of t.filter(n=>n==="tirador"||n==="antiaereo"))be.crear(e,zd(St.e.pos,Bn.obstaculosActivos()),i);S.cola=t.filter(e=>e!=="tirador"&&e!=="antiaereo"),S.maxActivos=Math.min(2+Math.ceil(i/2),7),S.aparecer=0,i%5===0?(rs("OLEADA "+i+" \xB7 JEFE","\xA1Se acerca un DRON NODRIZA! Usa tus 6 misiles y derriba sus kamikazes",3),te.alarma()):rs("OLEADA "+i,of[i]||(i===1?"Derriba a todos los drones enemigos":"Llegan "+t.length+" enemigos"),of[i]?3.4:2.4),te.oleada()}function vv(){let i=100+25*S.oleada;S.creditos+=i,S.municion=ss,S.secs.includes("misil")&&(S.misiles=no,S.maxMisiles=no),S.bateria=100,S.escudo=S.escudoMax,S.blindaje=Math.min(S.blindajeMax,S.blindaje+S.blindajeMax*.25),rs("OLEADA "+S.oleada+" SUPERADA","+"+is(i)+" \xB7 Munici\xF3n y bater\xEDa llenas \xB7 Blindaje +25%",3),S.entre=4,Fn(60)}function Na(i){if(!S.vivo)return;S.sinDano=0;let t=Math.min(S.escudo,i);S.escudo-=t,i-=t,S.blindaje-=i,S.sacudida=Math.min(.5,S.sacudida+.18),ct("vineta").style.opacity=1,setTimeout(()=>{ct("vineta").style.opacity=0},120),te.recibido(),Fn(35),S.blindaje<=0&&gf("DRON DERRIBADO")}function gf(i){S.causa=i,S.vivo=!1,S.muerte=2.2;let t=St.grupo.position;sn.explosion(t,2.2),sn.explosion(t.clone().add(new U(.8,.6,0)),1.4),St.visible(!1),te.explosion(0),Fn(300),Qi(0,!1),setTimeout(()=>te.derrota(),500),ar=!1}function xf(){if(S.modo==="frente")return yv();for(let[s,r]of[["r-l1","Oleada"],["r-l2","Derribos"],["r-l3","Precisi\xF3n"]])ct(s).textContent=r;let i=S.mapa==="ciudad"?"mejorOleadaCiudad":"mejorOleada",t=S.oleada>(_e[i]||0),e=di(_e.xp);_e.creditos+=S.creditos,_e.xp+=S.creditos,t&&(_e[i]=S.oleada),Eh();let n=di(_e.xp);ct("r-ascenso").textContent=n.n>e.n?"\xA1ASCENSO A "+n.nombre+"!"+(n.n===3?" Escudo desbloqueado":n.n===5?" Espectro disponible en el Hangar":""):"",ct("r-ascenso").classList.toggle("oculto",n.n<=e.n),ct("r-xp").textContent="Experiencia +"+Math.round(S.creditos)+" \xB7 "+n.nombre+(n.sig?" \xB7 faltan "+Math.max(0,n.sig-_e.xp)+" para el siguiente rango":" \xB7 rango m\xE1ximo"),n.n>e.n&&te.oleada(),ct("r-titulo").textContent=S.causa||"DRON DERRIBADO",ct("r-oleada").textContent=S.oleada,ct("r-derribos").textContent=S.derribos,ct("r-precision").textContent=(S.disparos?Math.round(S.aciertos/S.disparos*100):0)+"%",ct("r-creditos").textContent=is(S.creditos),ct("r-nuevo").classList.toggle("oculto",!t),ct("resultados").classList.remove("oculto"),document.pointerLockElement&&document.exitPointerLock()}function yv(){var h;let i=S.causa==="VICTORIA",t=Mf(),e=t.filter(u=>u.ok).length,n=(i?800:100)+e*150;S.creditos+=n;let s=di(_e.xp);_e.creditos+=S.creditos,_e.xp+=S.creditos;let r=(h=_e.frente).colina204||(h.colina204={victorias:0,mejorTiempo:0});r.estrellas=Math.max(r.estrellas||0,e);let o=Math.round(de.est.t),a=!1;i&&(r.victorias++,(!r.mejorTiempo||o<r.mejorTiempo)&&(r.mejorTiempo=o,a=!0)),Eh();let c=di(_e.xp);ct("r-ascenso").textContent=c.n>s.n?"\xA1ASCENSO A "+c.nombre+"!":"",ct("r-ascenso").classList.toggle("oculto",c.n<=s.n),ct("r-xp").textContent="\u2605".repeat(e)+"\u2606".repeat(3-e)+" "+t.map(u=>(u.ok?"\u2713 ":"\u2717 ")+u.corto).join(" \xB7 ")+" \xB7 Bono +"+is(n).slice(2)+" \xB7 Experiencia +"+Math.round(S.creditos),ct("r-titulo").textContent=S.causa;for(let[u,f]of[["r-l1","Tiempo"],["r-l2","Bajas enemigas"],["r-l3","Defensas"]])ct(u).textContent=f;ct("r-oleada").textContent=Rh(o),ct("r-derribos").textContent=de.est.bajas,ct("r-precision").textContent=de.est.defensas,ct("r-creditos").textContent=is(S.creditos),ct("r-nuevo").textContent="\xA1MEJOR TIEMPO!",ct("r-nuevo").classList.toggle("oculto",!a),ct("resultados").classList.remove("oculto"),i?te.oleada():te.derrota(),document.pointerLockElement&&document.exitPointerLock()}var Rh=i=>Math.floor(i/60)+":"+String(Math.floor(i%60)).padStart(2,"0");function Mv(){let i=_e.frente.colina204,t=i?"\u2605".repeat(i.estrellas||0)+"\u2606".repeat(3-(i.estrellas||0))+" \xB7 ":"";ct("bt-1").textContent=i&&i.victorias?t+"Ganada \u2713 \xB7 mejor tiempo "+Rh(i.mejorTiempo):t+"Primera batalla \xB7 10 minutos"}ct("b-combate").onclick=()=>{tr(),te.clic(),ct("mp-campo").textContent="Colinas, \xE1rboles y ruinas \xB7 mejor oleada "+(_e.mejorOleada||"\u2014"),ct("mp-ciudad").textContent="Combate entre edificios \xB7 mejor oleada "+(_e.mejorOleadaCiudad||"\u2014"),ct("mapas").classList.remove("oculto")};ct("b-mapa-campo").onclick=()=>{ct("mapas").classList.add("oculto"),hr("aire","campo")};ct("b-mapa-ciudad").onclick=()=>{ct("mapas").classList.add("oculto"),hr("aire","ciudad")};ct("mp-volver").onclick=()=>{ct("mapas").classList.add("oculto"),te.clic()};ct("b-frente").onclick=()=>{tr(),te.clic(),Mv(),ct("batallas").classList.remove("oculto")};ct("b-batalla1").onclick=()=>{ct("batallas").classList.add("oculto"),te.clic(),hr("frente")};ct("bt-volver").onclick=()=>{ct("batallas").classList.add("oculto"),te.clic()};ct("b-hangar").onclick=()=>{tr(),te.clic(),cr("hangar")};ct("hg-volver").onclick=()=>{te.clic(),cr("menu")};ct("b-ajustes").onclick=()=>Ua(!0);ct("b-ajustes2").onclick=()=>Ua(!0);ct("aj-cerrar").onclick=()=>Ua(!1);ct("b-pausa").onclick=()=>lr(!0);ct("b-continuar").onclick=()=>{lr(!1),io&&es.requestPointerLock?.()};ct("b-reiniciar").onclick=()=>hr();ct("b-salir").onclick=()=>{lr(!1),Ch()};ct("b-otra").onclick=()=>hr();ct("b-menu").onclick=()=>Ch();function Ch(){S.vivo&&S.pantalla==="juego"&&S.creditos>0&&(_e.creditos+=S.creditos,_e.xp+=S.creditos,S.creditos=0,Eh()),be.limpiar(),or.limpiar(),sn.limpiar(),so.limpiar(),ns.limpiar(),de.limpiar(),de.visible(!1),Bn.ponerModo("campo"),jn.visible=!1,mi.visible=!1,document.body.classList.remove("frente"),St.reiniciar(0),St.visible(!0),Qi(0,!1),cr("menu")}function ro(){He=fh(_e),St.cambiarTipo(He.tipo),St.cfg.vel=He.vel,St.cfg.giro=He.giro*Le.giro,St.cfg.modo=Le.modo,St.sigilo=He.sigilo}var bh=Zd({progreso:_e,sonido:$r,alCambiarDron:()=>ro()});function _f(){let i=document.documentElement.style;i.setProperty("--stick",Le.stick+"px"),i.setProperty("--stick-op",Le.opacidad),lh(Le.sonido,Le.vibracion);let t=Le.calidad==="alta";Bn.sol.castShadow=t,Zn.setPixelRatio(t?Math.min(window.devicePixelRatio||1,1.5):1),St.cfg.giro=He.giro*Le.giro,St.cfg.modo=Le.modo,wh(),Fa()}function Ua(i){ct("ajustes").classList.toggle("oculto",!i),i&&xh(ct("aj-lista"),Le,_f,()=>{try{localStorage.removeItem("wardrone.progreso")}catch{}Object.assign(_e,dh()),ro(),Th()}),te.clic()}window.onAtras=()=>ct("ajustes").classList.contains("oculto")?ct("batallas").classList.contains("oculto")?ct("mapas").classList.contains("oculto")?S.pantalla==="hangar"?(cr("menu"),!0):S.pantalla!=="juego"?!1:ct("resultados").classList.contains("oculto")?(S.vivo&&lr(!S.pausa),!0):(Ch(),!0):(ct("mapas").classList.add("oculto"),!0):(ct("batallas").classList.add("oculto"),!0):(Ua(!1),!0);var vf=()=>S.modo==="frente"?de.objetivos():be.lista,En=new U,vy=new U(0,1,0),La=new U,tn=new U,Sn=new U,_h=new U,oe=new U,af=new U;function bv(){let i=null,t=1e9;for(let e of vf()){if(oe.copy(e.pos).applyMatrix4(ue.matrixWorldInverse),oe.z>-3)continue;let n=-oe.z;if(n>140)continue;let s=Math.abs(Math.atan2(oe.x,n)),r=Math.abs(Math.atan2(oe.y,n));if(s>.21||r>.49)continue;let o=s+r*.4;o<t&&(t=o,i=e)}return i}function Sv(i){if(S.recarga-=i,!(!xv()||S.recarga>0||!S.vivo)&&!(S.municion<=0)){if(S.recarga=hv,St.adelante(En),tn.copy(St.grupo.position).addScaledVector(En,1.4).add(oe.set(0,-.25,0)),S.fijado){let t=S.fijado,e=tn.distanceTo(t.pos);_h.copy(t.pos).addScaledVector(t.vel,e/nf)}else ue.getWorldDirection(La),_h.copy(ue.position).addScaledVector(La,80);Sn.subVectors(_h,tn).normalize(),Sn.x+=(Math.random()-.5)*.012,Sn.y+=(Math.random()-.5)*.012,Sn.z+=(Math.random()-.5)*.012,or.disparar(tn,Sn.normalize(),nf,uv,!0),sn.chispa(tn,16770976),S.municion--,S.disparos++,te.disparo()}}function Ih(i){if(S.derribos++,S.creditos+=i.creditos,te.explosion(Math.min(1,i.pos.distanceTo(St.e.pos)/120)),Fn(i.tipo==="nodriza"?250:50),S.fijado===i&&(S.fijado=null),i.tipo==="nodriza"){rs("\xA1NODRIZA DERRIBADA!","+"+is(i.creditos),2.6);for(let t=0;t<3;t++)ns.soltar(i.pos.clone().add(oe.set(t*3-3,0,0)))}else Math.random()<.2&&ns.soltar(i.pos.clone().add(oe.set(0,i.aire?0:1,0)))}var Ph=new U;function Sh(i,t,e,n,s){sn.explosion(i,t*.5),te.explosion(Math.min(1,i.distanceTo(St.e.pos)/120));for(let r of[...be.lista]){if(r===n)continue;let o=r.pos.distanceTo(i)-r.radio*.5;o<t&&be.danar(r,e*(1-Math.max(0,o)/t*.5))&&s&&Ih(r)}if(!s&&S.vivo){let r=Ph.copy(St.grupo.position).distanceTo(i);r<t&&Na(e*(1-r/t*.5))}}function Ev(i,t,e){for(let r of be.lista)if(Zr(t,e,r.pos)<r.radio+1.2)return S.aciertos++,Sh(e.clone(),4,120,null,!0),!0;return e.y<se(e.x,e.z)+.1||Oa(e)?(Sh(e.clone(),4,120,null,!0),!0):!1}function yf(i){if(S.fijado)return S.fijado;St.adelante(En);let t=null,e=-1e9;for(let n of be.lista){let s=n.pos.distanceTo(i);if(s>150)continue;let o=oe.subVectors(n.pos,i).normalize().dot(En)*2-s/75;o>e&&(e=o,t=n)}return t}function Oa(i){for(let t of be.cfg.cajas)if(i.x>t.x0&&i.x<t.x1&&i.z>t.z0&&i.z<t.z1&&i.y<t.h)return!0;return!1}var mi=new wt(new ze(.16,.16,1,6).rotateX(Math.PI/2),new ge({color:16726831,transparent:!0,opacity:.9,fog:!1}));mi.visible=!1;Tn.add(mi);var Ra=new U,vh=0;function Tv(i){if(!(S.vivo&&sr()==="laser"&&fv()&&!S.sobrecalentado)){mi.visible=!1,S.calor=Math.max(0,S.calor-30*i),S.calor<=0&&(S.sobrecalentado=!1);return}S.calor+=25*i,S.calor>=100&&(S.calor=100,S.sobrecalentado=!0,Oe("L\xC1SER RECALENTADO","#ffb347")),St.adelante(En),tn.copy(St.grupo.position).addScaledVector(En,1.2).add(oe.set(0,-.3,0)),S.fijado?Sn.subVectors(S.fijado.pos,tn).normalize():ue.getWorldDirection(Sn);let e=null,n=120;for(let s of be.lista){let r=oe.subVectors(s.pos,tn).dot(Sn);r<0||r>n||oe.copy(tn).addScaledVector(Sn,r).distanceTo(s.pos)<s.radio&&(e=s,n=r)}for(let s=2;s<n;s+=2)if(Oa(oe.copy(tn).addScaledVector(Sn,s))||oe.y<se(oe.x,oe.z)){n=s,e=null;break}Ra.copy(tn).addScaledVector(Sn,n),mi.visible=!0,mi.position.copy(tn).lerp(Ra,.5),mi.scale.set(1,1,n),mi.lookAt(Ra),mi.material.opacity=.65+Math.random()*.35,Math.random()<.5&&sn.chispa(Ra,16738890),e&&be.danar(e,30*i,null)&&Ih(e),vh-=i,vh<=0&&(vh=.1,te.laser())}var Di=new wt(new ln(1,24,12),new ge({color:6277375,transparent:!0,opacity:.35,depthWrite:!1,side:Pe}));Di.visible=!1;Tn.add(Di);var nr=0;function wv(){if(S.recargaInh>0){Oe("INHIBIDOR LISTO EN "+Math.ceil(S.recargaInh)+" s");return}let i=0;for(let t of be.lista)t.aire&&t.pos.distanceTo(St.e.pos)<25&&(t.aturdido=t.tipo==="nodriza"?2:4,t.vel.multiplyScalar(.3),i++);S.recargaInh=20,nr=.5,Di.visible=!0,Di.position.copy(St.grupo.position),te.inhibidor(),Fn(60),Oe(i?i+(i===1?" DRON SIN CONTROL":" DRONES SIN CONTROL"):"NING\xDAN DRON EN 25 m","#7cd4ff")}function Av(){if(!rr||(rr=!1,!S.vivo||S.recargaSec>0)||S.modo!=="frente"&&sr()==="laser")return;if(S.modo!=="frente"&&sr()==="inhibidor"){wv();return}if(S.modo!=="frente"&&sr()!=="misil")return;if(S.modo==="frente"){if(S.bombas<=0){Oe("SIN BOMBAS \xB7 ATERRIZA EN TU BASE PARA RECARGAR");return}de.soltarBomba(oe.copy(St.grupo.position).add(Ph.set(0,-.7,0)),St.e.vel),S.bombas--,S.recargaSec=.6,Fn(30);return}if(S.misiles<=0){Oe("SIN MISILES");return}St.adelante(En),tn.copy(St.grupo.position).addScaledVector(En,1.2).add(oe.set(0,-.35,0));let i=yf(tn);ue.getWorldDirection(La);let t=so.lanzar("misil",tn,i?Sn.subVectors(i.pos,tn).normalize():La,i);t.buscar=e=>{let n=null,s=150;for(let r of be.lista){let o=r.pos.distanceTo(e);o<s&&(s=o,n=r)}return n},S.misiles--,S.recargaSec=.5,S.disparos++,te.cohete(),Fn(25)}var eo=0;function Oe(i,t="#fff"){let e=ct("toast");e.textContent=i,e.style.color=t,e.classList.remove("oculto"),eo=1.4}function Rv(i){i.tipo==="municion"?(S.municion=Math.min(ss,S.municion+150),S.secs.includes("misil")&&(S.misiles=Math.max(S.misiles,Math.min(S.maxMisiles||no,S.misiles+2))),Oe("+ MUNICI\xD3N","#ffd36b")):i.tipo==="reparacion"?(S.blindaje=Math.min(S.blindajeMax,S.blindaje+S.blindajeMax*.3),Oe("+30% BLINDAJE","#a9d86a")):(S.bateria=Math.min(100,S.bateria+30),Oe("+30% BATER\xCDA","#7cc4ff")),te.caja(),Fn(30)}function Cv(i,t,e){if(i.deJugador&&S.modo==="frente"){for(let n of de.objetivos())if(Zr(t,e,n.pos)<n.radio)return S.aciertos++,S.marca=.12,te.impacto(),sn.chispa(e),de.danar(n,i.dano*(n.tipo==="soldado"?1:.4)),!0}else if(i.deJugador){for(let n of be.lista)if(Zr(t,e,n.pos)<n.radio)return S.aciertos++,S.marca=.12,te.impacto(),be.danar(n,i.dano,e)&&Ih(n),!0}else if(S.vivo&&(af.copy(St.grupo.position),Zr(t,e,af)<He.radio))return Na(i.dano),sn.chispa(e,16743002),!0;return e.y<se(e.x,e.z)||Oa(e)?(sn.polvo(e),!0):!1}var ir=new Map,Iv=ct("radar").getContext("2d"),cf={};function Re(i,t,e="textContent"){cf[i]!==t&&(cf[i]=t,ct(i)[e]=t)}function Pv(){let i=innerWidth,t=innerHeight,e=Math.max(0,S.blindaje/S.blindajeMax*100);Re("h-blindaje-t",Math.ceil(e)+"%");let n=ct("h-blindaje");n.style.width=e+"%",n.style.background=e>50?"#8fbf4a":e>25?"#e8d25a":"#e5483b";let s=S.escudoMax?S.escudo/S.escudoMax*100:0;Re("h-escudo-t",Math.ceil(s)+"%"),ct("h-escudo").style.width=s+"%";let r=Math.max(0,S.bateria);Re("h-bateria-t",Math.ceil(r)+"%"),ct("h-bateria").style.width=r+"%",ct("h-bateria").style.background=r>20?"#e8d25a":"#e5483b",Re("h-oleada",S.oleada?"OLEADA "+S.oleada:"PREP\xC1RATE"),Re("h-quedan","Enemigos: "+(be.lista.length+S.cola.length)),Re("h-creditos",is(S.creditos)),Re("h-municion",S.municion>0?String(S.municion):"REABASTECIENDO"),Re("h-misiles",String(S.misiles)),ct("h-calor").style.width=S.calor+"%",ct("h-calor").style.background=S.sobrecalentado?"#e5483b":"#ff8a1f",Re("h-inhibidor",S.recargaInh>0?Math.ceil(S.recargaInh)+" s":"LISTO");for(let E of["misil","laser","inhibidor"])ct("h-arma-"+E).classList.toggle("sel",sr()===E);let o=sr(),a=o==="misil"?S.misiles>0&&S.recargaSec<=0&&!!yf(St.grupo.position):o==="inhibidor"?S.recargaInh<=0:o==="laser"&&!S.sobrecalentado;Re("b-secundaria",o==="laser"?S.sobrecalentado?"\u26A1 "+Math.round(S.calor)+"%":"\u26A1":o==="inhibidor"?S.recargaInh>0?"\u{1F4E1}"+Math.ceil(S.recargaInh):"\u{1F4E1}":"\u25CE"+S.misiles),ct("b-secundaria").classList.toggle("listo",!!a),S.modo==="frente"&&Lv();let c=be.lista.find(E=>E.tipo==="nodriza");ct("jefe").classList.toggle("oculto",!c),c&&(ct("h-jefe").style.width=Math.max(0,c.vida/c.vidaMax*100)+"%");let h=S.vivo?S.sinSenal?"\u26A0 SIN SE\xD1AL \xB7 INHIBIDOR":S.radarAA>=2?"\u26A0 CA\xD1\xD3N ANTIDR\xD3N DISPARANDO":S.radarAA>.3?"\u26A0 RADAR ANTIDR\xD3N TE EST\xC1 FIJANDO":r<=20?"BATER\xCDA BAJA":S.municion<=0?"SIN MUNICI\xD3N \xB7 REABASTECIENDO":e<=25?"BLINDAJE BAJO":"":"";Re("alerta",h),ct("alerta").classList.toggle("oculto",!h),ct("mira").classList.toggle("toca",S.marca>0);let u=new Set;for(let E of vf()){if(E.tipo==="soldado"&&!E.tirador&&S.fijado!==E)continue;u.add(E);let _=ir.get(E);_||(_=document.createElement("div"),_.className="etiq",_.innerHTML='<span></span><div class="bar"><i style="background:#e5483b"></i></div>',ct("etiquetas").appendChild(_),ir.set(E,_)),oe.copy(E.pos),oe.y+=1.9,oe.project(ue);let v=E.pos.distanceTo(St.e.pos),L=S.modo!=="frente"||S.fijado===E?160:E.tirador?60:90;if(oe.z>1||v>L){_.style.display="none";continue}_.style.display="",_.style.left=(oe.x+1)/2*i+"px",_.style.top=(1-oe.y)/2*t+"px";let R=S.fijado===E;_.classList.toggle("fij",R),_.classList.toggle("esp",!!E.nombre);let C=E.nombre&&E.tipo!=="nodriza"?E.nombre+" \xB7 ":"";_.firstChild.textContent=R?"FIJADO \xB7 "+Math.round(v)+" m":S.modo==="frente"?E.nombre:C+(v<60&&!C?"":Math.round(v)+" m"),_.querySelector("i").style.width=Math.max(0,E.vida/E.vidaMax*100)+"%"}for(let[E,_]of ir)u.has(E)||(_.remove(),ir.delete(E));let f=ct("fijado");S.fijado?(oe.copy(S.fijado.pos).project(ue),f.classList.toggle("oculto",oe.z>1),f.style.left=(oe.x+1)/2*i+"px",f.style.top=(1-oe.y)/2*t+"px"):f.classList.add("oculto");let l=110,d=Iv;d.clearRect(0,0,220,220),d.strokeStyle="rgba(255,255,255,.18)",d.lineWidth=2,d.beginPath(),d.arc(l,l,l*.66,0,7),d.stroke(),d.beginPath(),d.arc(l,l,l*.33,0,7),d.stroke(),d.beginPath(),d.moveTo(l,0),d.lineTo(l,220),d.moveTo(0,l),d.lineTo(220,l),d.stroke();let g=St.e.yaw,y=Math.cos(g),m=Math.sin(g),p=(E,_)=>{let v=((E-St.e.pos.x)*y-(_-St.e.pos.z)*m)/120*l,L=((E-St.e.pos.x)*m+(_-St.e.pos.z)*y)/120*l,R=Math.hypot(v,L);return R>l-8&&(v*=(l-8)/R,L*=(l-8)/R),[l+v,l+L]};if(S.modo==="frente"){for(let v of de.soldados){let[L,R]=p(v.pos.x,v.pos.z);d.fillStyle=v.equipo==="a"?"#3fa9f5":"#e5483b",d.fillRect(L-3,R-3,6,6)}for(let v of de.defensas){if(v.equipo!=="e")continue;let[L,R]=p(v.pos.x,v.pos.z);d.fillStyle=S.fijado===v?"#ff8a1f":"#e5483b",d.fillRect(L-9,R-9,18,18)}d.font="bold 26px Inter, sans-serif",d.textAlign="center",d.textBaseline="middle";for(let v of de.puntos){let[L,R]=p(v.pos.x,v.pos.z);d.fillStyle=v.dueno==="a"?"#3fa9f5":v.dueno==="e"?"#e5483b":"#ddd",d.fillText(v.nombre,L,R)}let[E,_]=p(qe.x,qe.z);d.strokeStyle="#3fa9f5",d.lineWidth=4,d.strokeRect(E-9,_-9,18,18)}for(let E of S.modo==="frente"?[]:be.lista){let _=E.pos.x-St.e.pos.x,v=E.pos.z-St.e.pos.z,L=_*y-v*m,R=_*m+v*y,C=L/120*l,D=R/120*l,x=Math.hypot(C,D);x>l-8&&(C*=(l-8)/x,D*=(l-8)/x),d.fillStyle=S.fijado===E?"#ff8a1f":E.tipo==="kamikaze"?"#ffb3a8":"#e5483b",E.aire?(d.beginPath(),d.arc(l+C,l+D,E.tipo==="nodriza"?14:8,0,7),d.fill()):d.fillRect(l+C-8,l+D-8,16,16)}for(let E of ns.lista){let _=E.pos.x-St.e.pos.x,v=E.pos.z-St.e.pos.z,L=(_*y-v*m)/120*l,R=(_*m+v*y)/120*l,C=Math.hypot(L,R);C>l-8&&(L*=(l-8)/C,R*=(l-8)/C),d.fillStyle="#"+E.color.toString(16).padStart(6,"0"),d.beginPath(),d.arc(l+L,l+R,6,0,7),d.fill()}d.fillStyle="#ff8a1f",d.beginPath(),d.moveTo(l,l-14),d.lineTo(l+10,l+10),d.lineTo(l-10,l+10),d.fill()}function Lv(){let i=de.est,t=Math.round(i.barra);ct("fh-barra").style.width=i.barra+"%",Re("fh-a",t+"%"),Re("fh-e",100-t+"%"),Re("fh-tiempo",Rh(Math.max(0,mh-i.t)));for(let r of de.puntos){let o=ct("fh-p"+r.nombre),a=!r.dueno&&Math.abs(r.control)>5,c="panel "+(r.dueno==="a"?"a":r.dueno==="e"?"e":a?"d":"");o.className!==c&&(o.className=c),Re("fh-p"+r.nombre,r.nombre+(r.dueno==="a"||r.dueno==="e"?" \u25A0":a?" \u25D0":""))}Re("h-bombas","\u25CF".repeat(Math.max(0,S.bombas))+"\u25CB".repeat(Math.max(0,S.maxBombas-S.bombas))),Re("b-secundaria","\u{1F4A3}"+S.bombas),Re("b-humo","\u2601"+S.humos),Re("fh-reservas","\u2708 "+(S.reservas+(S.vivo?1:0)));let e=ct("b-marcar"),n=S.marcando?Math.min(100,Math.round(S.marcando.t/2*100)):0;Re("b-marcar",S.marcando?n+"%":S.recargaMarcar>0?Math.ceil(S.recargaMarcar)+"s":"\u25CE MARCAR"),e.classList.toggle("listo",!!S.fijado&&S.fijado.tipo!=="soldado"&&S.recargaMarcar<=0),Mf().forEach((r,o)=>{let a=ct("mi-"+o);Re("mi-"+o,(r.ok?"\u2713 ":"\u25A1 ")+r.texto),a.classList.toggle("ok",r.ok)})}var Yn=new U,lf=new U,Dv=new an,Nv=new Ve,Uv=new U(1,0,0);function Ov(i){let t=St.e,e=St.grupo.position;if(St.adelante(En),S.camara==="fpv"&&S.vivo)ue.fov=78,ue.position.copy(e).addScaledVector(En,1.1).add(oe.set(0,.25,0)),St.cfg.modo==="arcade"?ue.quaternion.setFromEuler(Dv.set(t.cabeceo*.4+S.pitch,t.yaw,t.alabeo*.5,"YXZ")):ue.quaternion.copy(t.q).multiply(Nv.setFromAxisAngle(Uv,S.pitch+(St.cfg.modo==="acro"?.3:0)));else{ue.fov=65;let n=Math.cos(S.pitch),s=Math.sin(S.pitch),r=En.x*n,o=s,a=En.z*n;Yn.set(e.x-r*7.5,e.y-o*7.5+2.4,e.z-a*7.5);let c=se(Yn.x,Yn.z)+.8;if(Yn.y<c&&(Yn.y=c),be.cfg.cajas.length){for(let h=1;h<=10;h++)if(oe.copy(e).lerp(Yn,h/10),Oa(oe)){Yn.copy(e).lerp(Yn,Math.max(0,(h-1.5)/10)),Yn.y+=.6;break}}ue.position.lerp(Yn,1-Math.exp(-10*i)),lf.set(e.x+r*25,e.y+o*25+1.2,e.z+a*25),ue.lookAt(lf)}S.sacudida>0&&(ue.position.x+=(Math.random()-.5)*S.sacudida,ue.position.y+=(Math.random()-.5)*S.sacudida,S.sacudida=Math.max(0,S.sacudida-i*1.5)),ue.updateProjectionMatrix()}var Ca={jugadorPos:null,vivo:!0,danarJugador:i=>Na(i),alMatar:i=>{S.derribos++,S.creditos+=i.creditos,i.tipo!=="soldado"&&(Oe("+"+i.creditos+" \xB7 "+i.nombre+" DESTRUIDO","#ffd36b"),Fn(80))},alTomar:i=>{Oe(i.dueno==="a"?"PUNTO "+i.nombre+" TOMADO":"EL ENEMIGO TOM\xD3 "+i.nombre,i.dueno==="a"?"#9fd2fb":"#ffb3a8")}};function Mf(){let i=de.est;return[{texto:"Destruye los 3 nidos ("+Math.min(3,i.nidosCaidos)+"/3)",corto:"nidos",ok:i.nidosCaidos>=3},{texto:"Marca el tanque para la artiller\xEDa",corto:"tanque",ok:i.misionTanque},{texto:"Toma el punto B",corto:"punto B",ok:i.tomoB}]}function bf(){if(!(S.modo!=="frente"||!S.vivo)){if(S.recargaMarcar>0){Oe("ARTILLER\xCDA LISTA EN "+Math.ceil(S.recargaMarcar)+" s");return}if(!S.fijado||S.fijado.tipo==="soldado"){Oe("FIJA UN NIDO, TANQUE O DEFENSA PARA MARCARLO");return}S.marcando={obj:S.fijado,t:0},te.clic()}}function Sf(){if(!(S.modo!=="frente"||!S.vivo)){if(S.humos<=0){Oe("SIN HUMO \xB7 RECARGA EN TU BASE");return}de.soltarHumo(oe.copy(St.grupo.position).add(Ph.set(0,-.7,0)),St.e.vel),S.humos--,te.clic(),Oe("HUMO: cubre a tus soldados y a tu dron","#ddd")}}function Fv(){S.reservas--,St.reiniciar(0),St.e.pos.set(qe.x,.3,qe.z),St.visible(!0),Object.assign(S,{vivo:!0,muerte:0,blindaje:S.blindajeMax,escudo:S.escudoMax,bateria:100,municion:ss,bombas:S.maxBombas,humos:2,marcando:null,causa:""}),rs("DRON DE RESERVA",S.reservas?"Te queda "+S.reservas+" de reserva":"Es tu \xFAltimo dron",2.4),te.oleada()}function Bv(i,t){Ca.jugadorPos=St.grupo.position,Ca.vivo=S.vivo,Ca.sigilo=He.sigilo,de.paso(i,t,Ca);let e=de.est.radarAA;if(e>=.3&&S.radarAA<.3&&te.alarma(),S.radarAA=e,de.est.sinSenal&&!S.sinSenal&&Oe("SIN SE\xD1AL: SAL DE LA ZONA DEL INHIBIDOR","#ffb3a8"),S.sinSenal=de.est.sinSenal&&S.vivo,ct("estatica").classList.toggle("oculto",!S.sinSenal),S.recargaMarcar=Math.max(0,S.recargaMarcar-i),S.marcando){let r=S.marcando;r.obj.muerto||S.fijado!==r.obj?(S.marcando=null,Oe("MARCA PERDIDA: MANT\xC9N LA MIRA SOBRE EL OBJETIVO")):(r.t+=i,r.t>=2&&(de.pedirArtilleria(r.obj),S.marcando=null,S.recargaMarcar=30,Oe("\xA1ARTILLER\xCDA EN 5 s!","#ffd36b"),te.oleada()))}let n=St.e.pos;S.vivo&&Math.hypot(n.x-qe.x,n.z-qe.z)<4.5&&n.y<.8&&St.e.vel.length()<2&&(S.bombas<S.maxBombas||S.humos<2||S.bateria<99||S.municion<ss||S.blindaje<S.blindajeMax)?(S.base+=i,eo<=.2&&Oe("REABASTECIENDO\u2026 "+Math.min(100,Math.round(S.base/2.5*100))+"%","#9fd2fb"),S.base>=2.5&&(S.base=0,S.bombas=S.maxBombas,S.humos=2,S.bateria=100,S.municion=ss,S.blindaje=Math.min(S.blindajeMax,S.blindaje+S.blindajeMax*.5),Oe("LISTO: BOMBAS Y BATER\xCDA LLENAS","#9fd2fb"),te.caja())):S.base=0,jn.visible=S.vivo&&S.bombas>0&&n.y>2,jn.visible&&(de.prediccion(St.grupo.position,St.e.vel,jn.position),jn.position.y+=.25),de.est.fin&&!S.terminado&&(S.causa=de.est.fin==="victoria"?"VICTORIA":"DERROTA",S.terminado=!0,jn.visible=!1,Qi(0,!1),xf())}function Fa(){let i=innerWidth,t=innerHeight;Zn.setSize(i,t,!1),ue.aspect=i/t,S.pantalla==="menu"?ue.setViewOffset(i,t,-i*.2,0,i,t):ue.clearViewOffset(),ue.updateProjectionMatrix()}addEventListener("resize",Fa);Fa();var hf=performance.now(),zv=0,Hv={sube:0,gira:0,avanza:0,lado:0};function Ef(i){let t=Math.min(.05,(i-hf)/1e3);hf=i,S.t+=t;let e=S.t;if(Ia>0&&(Ia-=t,Ia<=0&&ct("aviso").classList.add("oculto")),S.pantalla==="menu"||S.pantalla==="hangar"){let n=S.pantalla==="hangar";St.e.pos.set(0,4+Math.sin(e*.8)*.3,0),St.e.yaw=e*(n?.35:.15),St.paso(t,{sube:.02,gira:0,avanza:0,lado:0},e),St.e.pos.y=4+Math.sin(e*.8)*.3,St.e.vel.set(0,0,0);let s=-.6+Math.sin(e*.1)*.3,r=n?6.2:9;ue.position.set(Math.sin(s)*r,n?6:6.2,Math.cos(s)*r),ue.lookAt(0,n?3.6:4.4,0),ue.fov=45,ue.updateProjectionMatrix(),Bn.seguir(St.e.pos)}else if(!S.pausa&&!S.terminado){if(mv(),S.vivo){let s=St.paso(t,un,e);s>5&&(Na((s-5)*2.5),sn.polvo(St.grupo.position)),Qi(Math.min(1,St.e.vel.length()/16*.7+Math.max(0,un.sube)*.3),!0)}else St.paso(t,Hv,e),S.muerte-=t,S.muerte<=0&&ct("resultados").classList.contains("oculto")&&(S.modo==="frente"&&S.reservas>0?Fv():(S.modo==="frente"&&(S.causa="DERROTA \xB7 "+S.causa,S.terminado=!0),xf()));Ov(t),ue.updateMatrixWorld(),S.fijado=S.vivo&&Le.asistencia?bv():null,Sv(t),S.recargaSec-=t,Av(),S.modo==="aire"&&(Tv(t),S.recargaInh=Math.max(0,S.recargaInh-t)),nr>0&&(nr-=t,Di.scale.setScalar(25*(1-nr/.5)),Di.material.opacity=.35*nr/.5,Di.position.copy(St.grupo.position),nr<=0&&(Di.visible=!1)),or.paso(t,Cv),so.paso(t,Ev);let n=be.paso(t,e,St,S.vivo);if(n>=.3&&S.radarAA<.3&&te.alarma(),S.radarAA=n,sn.paso(t),ns.paso(t,e,S.vivo?St.grupo.position:null,Rv),S.marca>0&&(S.marca-=t),eo>0&&(eo-=t,eo<=0&&ct("toast").classList.add("oculto")),S.vivo&&(S.sinDano+=t,S.sinDano>4&&(S.escudo=Math.min(S.escudoMax,S.escudo+10*t)),(S.modo==="frente"||S.oleada>0&&S.entre<=0)&&(S.bateria-=t*He.drenaje*(.4+.5*Math.min(1,St.e.vel.length()/(16*He.vel)))),S.bateria<=0&&(S.bateria=0,gf("BATER\xCDA AGOTADA"))),S.municion<=0&&S.vivo&&(S.reabasto+=t,S.reabasto>6&&(S.municion=120,S.reabasto=0)),S.modo==="frente"&&Bv(t,e),S.vivo&&S.modo==="aire"){if(S.entre>0)S.entre-=t,S.entre<=0&&mf(S.oleada+1);else if(S.oleada>0){S.aparecer-=t;let s=be.lista.filter(r=>r.aire).length;S.cola.length>0&&s<S.maxActivos&&S.aparecer<=0&&(be.crear(S.cola.shift(),Bd(St.e.pos,S.mapa==="ciudad"?40:0),S.oleada),S.aparecer=1.2),S.cola.length===0&&be.lista.length===0&&vv()}}Bn.seguir(St.e.pos),++zv%2===0&&Pv()}else ue.updateProjectionMatrix();Bn.cielo.position.copy(ue.position),Zn.render(Tn,ue),requestAnimationFrame(Ef)}requestAnimationFrame(Ef);ro();_f();window.__wd={estado:S,jugador:St,enemigos:be,balas:or,proyectiles:so,cajas:ns,progreso:_e,ajustes:Le,empezar:hr,teclas:gi,iniciarOleada:mf,pedir:()=>{rr=!0},mantener:i=>{Da=i},mostrar:cr,hangar:bh,aplicarDron:ro,frente:de,mundo:Bn};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
