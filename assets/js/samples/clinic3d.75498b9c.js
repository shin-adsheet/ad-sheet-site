var LP3D=(()=>{var wo=Object.defineProperty;var rd=Object.getOwnPropertyDescriptor;var ad=Object.getOwnPropertyNames;var od=Object.prototype.hasOwnProperty;var cd=(s,e)=>{for(var t in e)wo(s,t,{get:e[t],enumerable:!0})},ld=(s,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of ad(e))!od.call(s,i)&&i!==t&&wo(s,i,{get:()=>e[i],enumerable:!(n=rd(e,i))||n.enumerable});return s};var hd=s=>ld(wo({},"__esModule",{value:!0}),s);var Dl=(()=>{for(var s=new Uint8Array(128),e=0;e<64;e++)s[e<26?e+65:e<52?e+71:e<62?e-4:e*4-205]=e;return t=>{for(var n=t.length,i=new Uint8Array((n-(t[n-1]=="=")-(t[n-2]=="="))*3/4|0),r=0,a=0;r<n;){var o=s[t.charCodeAt(r++)],c=s[t.charCodeAt(r++)],l=s[t.charCodeAt(r++)],u=s[t.charCodeAt(r++)];i[a++]=o<<2|c>>4,i[a++]=c<<4|l>>2,i[a++]=l<<6|u}return i}})();var rg={};cd(rg,{clinicHead:()=>Ku,clinicSkin:()=>Ju,ok:()=>Lu});var pa="181";var mh=0,lc=1,xh=2;var hc=1,ma=2,Cn=3,gn=0,At=1,yt=2,Pn=0,_i=1,uc=2,dc=3,fc=4,gh=5,si=100,bh=101,_h=102,vh=103,yh=104,Mh=200,Sh=201,wh=202,Ah=203,Yr=204,Kr=205,Th=206,Eh=207,Rh=208,Ch=209,Ph=210,Ih=211,Dh=212,Lh=213,Oh=214,xa=0,ga=1,ba=2,vi=3,_a=4,va=5,ya=6,Ma=7,Sa=0,Fh=1,Uh=2,qn=0,Nh=1,Bh=2,Hh=3,wa=4,Gh=5,kh=6,ms=7,Zo="attached",zh="detached",pc=300,Ci=301,Pi=302,Aa=303,Ta=304,ur=306,ri=1e3,qt=1001,es=1002,Mt=1003,Ea=1004;var Ii=1005;var It=1006,xs=1007;var _n=1008;var vn=1009,mc=1010,xc=1011,gs=1012,Ra=1013,ci=1014,jt=1015,Di=1016,Ca=1017,Pa=1018,bs=1020,gc=35902,bc=35899,_c=1021,vc=1022,Vt=1023,ts=1026,_s=1027,Ia=1028,Da=1029,La=1030,Oa=1031;var Fa=1033,dr=33776,fr=33777,pr=33778,mr=33779,Ua=35840,Na=35841,Ba=35842,Ha=35843,Ga=36196,ka=37492,za=37496,Va=37808,Wa=37809,Xa=37810,qa=37811,$a=37812,ja=37813,Ya=37814,Ka=37815,Ja=37816,Za=37817,Qa=37818,eo=37819,to=37820,no=37821,io=36492,so=36494,ro=36495,ao=36283,oo=36284,co=36285,lo=36286;var yi=2300,Mi=2301,jr=2302,Qo=2400,ec=2401,tc=2402,Vh=2500;var yc=0,xr=1,vs=2,Wh=3200,Xh=3201;var ho=0,qh=1,$n="",gt="srgb",Dt="srgb-linear",Hs="linear",it="srgb";var bi=7680;var nc=519,$h=512,jh=513,Yh=514,Mc=515,Kh=516,Jh=517,Zh=518,Qh=519,Jr=35044;var Sc="300 es",mn=2e3,Gs=2001;function wc(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function ns(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function eu(){let s=ns("canvas");return s.style.display="block",s}var Ll={},is=null;function ks(...s){let e="THREE."+s.shift();is?is("log",e,...s):console.log(e,...s)}function Se(...s){let e="THREE."+s.shift();is?is("warn",e,...s):console.warn(e,...s)}function Xe(...s){let e="THREE."+s.shift();is?is("error",e,...s):console.error(e,...s)}function ss(...s){let e=s.join(" ");e in Ll||(Ll[e]=!0,Se(...s))}function tu(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Gn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},Ft=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ol=1234567,Ns=Math.PI/180,Si=180/Math.PI;function xn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ft[s&255]+Ft[s>>8&255]+Ft[s>>16&255]+Ft[s>>24&255]+"-"+Ft[e&255]+Ft[e>>8&255]+"-"+Ft[e>>16&15|64]+Ft[e>>24&255]+"-"+Ft[t&63|128]+Ft[t>>8&255]+"-"+Ft[t>>16&255]+Ft[t>>24&255]+Ft[n&255]+Ft[n>>8&255]+Ft[n>>16&255]+Ft[n>>24&255]).toLowerCase()}function $e(s,e,t){return Math.max(e,Math.min(t,s))}function Ac(s,e){return(s%e+e)%e}function ud(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function dd(s,e,t){return s!==e?(t-s)/(e-s):0}function Bs(s,e,t){return(1-t)*s+t*e}function fd(s,e,t,n){return Bs(s,e,1-Math.exp(-t*n))}function pd(s,e=1){return e-Math.abs(Ac(s,e*2)-e)}function md(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function xd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function gd(s,e){return s+Math.floor(Math.random()*(e-s+1))}function bd(s,e){return s+Math.random()*(e-s)}function _d(s){return s*(.5-Math.random())}function vd(s){s!==void 0&&(Ol=s);let e=Ol+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function yd(s){return s*Ns}function Md(s){return s*Si}function Sd(s){return(s&s-1)===0&&s!==0}function wd(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Ad(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Td(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),d=a((e-n)/2),p=r((n-e)/2),x=a((n-e)/2);switch(i){case"XYX":s.set(o*u,c*h,c*d,o*l);break;case"YZY":s.set(c*d,o*u,c*h,o*l);break;case"ZXZ":s.set(c*h,c*d,o*u,o*l);break;case"XZX":s.set(o*u,c*x,c*p,o*l);break;case"YXY":s.set(c*p,o*u,c*x,o*l);break;case"ZYZ":s.set(c*x,c*p,o*u,o*l);break;default:Se("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function pn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function nt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Tc={DEG2RAD:Ns,RAD2DEG:Si,generateUUID:xn,clamp:$e,euclideanModulo:Ac,mapLinear:ud,inverseLerp:dd,lerp:Bs,damp:fd,pingpong:pd,smoothstep:md,smootherstep:xd,randInt:gd,randFloat:bd,randFloatSpread:_d,seededRandom:vd,degToRad:yd,radToDeg:Md,isPowerOfTwo:Sd,ceilPowerOfTwo:wd,floorPowerOfTwo:Ad,setQuaternionFromProperEuler:Td,normalize:nt,denormalize:pn},qe=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},on=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let c=n[i+0],l=n[i+1],u=n[i+2],h=n[i+3],d=r[a+0],p=r[a+1],x=r[a+2],g=r[a+3];if(o<=0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(o>=1){e[t+0]=d,e[t+1]=p,e[t+2]=x,e[t+3]=g;return}if(h!==g||c!==d||l!==p||u!==x){let m=c*d+l*p+u*x+h*g;m<0&&(d=-d,p=-p,x=-x,g=-g,m=-m);let f=1-o;if(m<.9995){let M=Math.acos(m),v=Math.sin(M);f=Math.sin(f*M)/v,o=Math.sin(o*M)/v,c=c*f+d*o,l=l*f+p*o,u=u*f+x*o,h=h*f+g*o}else{c=c*f+d*o,l=l*f+p*o,u=u*f+x*o,h=h*f+g*o;let M=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=M,l*=M,u*=M,h*=M}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],c=n[i+1],l=n[i+2],u=n[i+3],h=r[a],d=r[a+1],p=r[a+2],x=r[a+3];return e[t]=o*x+u*h+c*p-l*d,e[t+1]=c*x+u*d+l*h-o*p,e[t+2]=l*x+u*p+o*d-c*h,e[t+3]=u*x-o*h-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(i/2),h=o(r/2),d=c(n/2),p=c(i/2),x=c(r/2);switch(a){case"XYZ":this._x=d*u*h+l*p*x,this._y=l*p*h-d*u*x,this._z=l*u*x+d*p*h,this._w=l*u*h-d*p*x;break;case"YXZ":this._x=d*u*h+l*p*x,this._y=l*p*h-d*u*x,this._z=l*u*x-d*p*h,this._w=l*u*h+d*p*x;break;case"ZXY":this._x=d*u*h-l*p*x,this._y=l*p*h+d*u*x,this._z=l*u*x+d*p*h,this._w=l*u*h-d*p*x;break;case"ZYX":this._x=d*u*h-l*p*x,this._y=l*p*h+d*u*x,this._z=l*u*x-d*p*h,this._w=l*u*h+d*p*x;break;case"YZX":this._x=d*u*h+l*p*x,this._y=l*p*h+d*u*x,this._z=l*u*x-d*p*h,this._w=l*u*h-d*p*x;break;case"XZY":this._x=d*u*h-l*p*x,this._y=l*p*h-d*u*x,this._z=l*u*x+d*p*h,this._w=l*u*h+d*p*x;break;default:Se("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(a-i)*p}else if(n>o&&n>h){let p=2*Math.sqrt(1+n-o-h);this._w=(u-c)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(r+l)/p}else if(o>h){let p=2*Math.sqrt(1+o-n-h);this._w=(r-l)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+h-n-o);this._w=(a-i)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+i*l-r*c,this._y=i*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-i*o,this._w=a*u-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),u=2*(o*t-r*i),h=2*(r*n-a*t);return this.x=t+c*l+a*h-o*u,this.y=n+c*u+o*l-r*h,this.z=i+c*h+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ao.copy(this).projectOnVector(e),this.sub(Ao)}reflect(e){return this.sub(Ao.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ao=new D,Fl=new on,Ge=class s{constructor(e,t,n,i,r,a,o,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l)}set(e,t,n,i,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=i,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],p=n[5],x=n[8],g=i[0],m=i[3],f=i[6],M=i[1],v=i[4],w=i[7],E=i[2],A=i[5],P=i[8];return r[0]=a*g+o*M+c*E,r[3]=a*m+o*v+c*A,r[6]=a*f+o*w+c*P,r[1]=l*g+u*M+h*E,r[4]=l*m+u*v+h*A,r[7]=l*f+u*w+h*P,r[2]=d*g+p*M+x*E,r[5]=d*m+p*v+x*A,r[8]=d*f+p*w+x*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+i*r*l-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,d=o*c-u*r,p=l*r-a*c,x=t*h+n*d+i*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return e[0]=h*g,e[1]=(i*l-u*n)*g,e[2]=(o*n-i*a)*g,e[3]=d*g,e[4]=(u*t-i*c)*g,e[5]=(i*r-o*t)*g,e[6]=p*g,e[7]=(n*c-l*t)*g,e[8]=(a*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(To.makeScale(e,t)),this}rotate(e){return this.premultiply(To.makeRotation(-e)),this}translate(e,t){return this.premultiply(To.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},To=new Ge,Ul=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nl=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ed(){let s={enabled:!0,workingColorSpace:Dt,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===it&&(i.r=Hn(i.r),i.g=Hn(i.g),i.b=Hn(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===it&&(i.r=Qi(i.r),i.g=Qi(i.g),i.b=Qi(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===$n?Hs:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return ss("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return ss("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Dt]:{primaries:e,whitePoint:n,transfer:Hs,toXYZ:Ul,fromXYZ:Nl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gt},outputColorSpaceConfig:{drawingBufferColorSpace:gt}},[gt]:{primaries:e,whitePoint:n,transfer:it,toXYZ:Ul,fromXYZ:Nl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gt}}}),s}var Je=Ed();function Hn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Qi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Hi,Zr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Hi===void 0&&(Hi=ns("canvas")),Hi.width=e.width,Hi.height=e.height;let i=Hi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Hi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ns("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Hn(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Hn(t[n]/255)*255):t[n]=Hn(t[n]);return{data:t,width:e.width,height:e.height}}else return Se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Rd=0,rs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=xn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Eo(i[a].image)):r.push(Eo(i[a]))}else r=Eo(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Eo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Zr.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Se("Texture: Unable to serialize Texture."),{})}var Cd=0,Ro=new D,St=class s extends Gn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=qt,i=qt,r=It,a=_n,o=Vt,c=vn,l=s.DEFAULT_ANISOTROPY,u=$n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=xn(),this.name="",this.source=new rs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ro).x}get height(){return this.source.getSize(Ro).y}get depth(){return this.source.getSize(Ro).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Se(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Se(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==pc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ri:e.x=e.x-Math.floor(e.x);break;case qt:e.x=e.x<0?0:1;break;case es:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ri:e.y=e.y-Math.floor(e.y);break;case qt:e.y=e.y<0?0:1;break;case es:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};St.DEFAULT_IMAGE=null;St.DEFAULT_MAPPING=pc;St.DEFAULT_ANISOTROPY=1;var et=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],p=c[5],x=c[9],g=c[2],m=c[6],f=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+g)<.1&&Math.abs(x+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,w=(p+1)/2,E=(f+1)/2,A=(u+d)/4,P=(h+g)/4,H=(x+m)/4;return v>w&&v>E?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=A/n,r=P/n):w>E?w<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(w),n=A/i,r=H/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=P/r,i=H/r),this.set(n,i,r,t),this}let M=Math.sqrt((m-x)*(m-x)+(h-g)*(h-g)+(d-u)*(d-u));return Math.abs(M)<.001&&(M=1),this.x=(m-x)/M,this.y=(h-g)/M,this.z=(d-u)/M,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qr=class extends Gn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:It,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new et(0,0,e,t),this.scissorTest=!1,this.viewport=new et(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new St(i);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:It,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new rs(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends Qr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},zs=class extends St{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Mt,this.minFilter=Mt,this.wrapR=qt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ea=class extends St{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Mt,this.minFilter=Mt,this.wrapR=qt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var en=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,un):un.fromBufferAttribute(r,a),un.applyMatrix4(e.matrixWorld),this.expandByPoint(un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wr.copy(n.boundingBox)),wr.applyMatrix4(e.matrixWorld),this.union(wr)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,un),un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Cs),Ar.subVectors(this.max,Cs),Gi.subVectors(e.a,Cs),ki.subVectors(e.b,Cs),zi.subVectors(e.c,Cs),Jn.subVectors(ki,Gi),Zn.subVectors(zi,ki),pi.subVectors(Gi,zi);let t=[0,-Jn.z,Jn.y,0,-Zn.z,Zn.y,0,-pi.z,pi.y,Jn.z,0,-Jn.x,Zn.z,0,-Zn.x,pi.z,0,-pi.x,-Jn.y,Jn.x,0,-Zn.y,Zn.x,0,-pi.y,pi.x,0];return!Co(t,Gi,ki,zi,Ar)||(t=[1,0,0,0,1,0,0,0,1],!Co(t,Gi,ki,zi,Ar))?!1:(Tr.crossVectors(Jn,Zn),t=[Tr.x,Tr.y,Tr.z],Co(t,Gi,ki,zi,Ar))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ln),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ln=[new D,new D,new D,new D,new D,new D,new D,new D],un=new D,wr=new en,Gi=new D,ki=new D,zi=new D,Jn=new D,Zn=new D,pi=new D,Cs=new D,Ar=new D,Tr=new D,mi=new D;function Co(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){mi.fromArray(s,r);let o=i.x*Math.abs(mi.x)+i.y*Math.abs(mi.y)+i.z*Math.abs(mi.z),c=e.dot(mi),l=t.dot(mi),u=n.dot(mi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var Pd=new en,Ps=new D,Po=new D,Nt=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Pd.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ps.subVectors(e,this.center);let t=Ps.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ps,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Po.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ps.copy(e.center).add(Po)),this.expandByPoint(Ps.copy(e.center).sub(Po))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},On=new D,Io=new D,Er=new D,Qn=new D,Do=new D,Rr=new D,Lo=new D,wi=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,On)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=On.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(On.copy(this.origin).addScaledVector(this.direction,t),On.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Io.copy(e).add(t).multiplyScalar(.5),Er.copy(t).sub(e).normalize(),Qn.copy(this.origin).sub(Io);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Er),o=Qn.dot(this.direction),c=-Qn.dot(Er),l=Qn.lengthSq(),u=Math.abs(1-a*a),h,d,p,x;if(u>0)if(h=a*c-o,d=a*o-c,x=r*u,h>=0)if(d>=-x)if(d<=x){let g=1/u;h*=g,d*=g,p=h*(h+a*d+2*o)+d*(a*h+d+2*c)+l}else d=r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*c)+l;else d<=-x?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-c),r),p=-h*h+d*(d+2*c)+l):d<=x?(h=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-c),r),p=-h*h+d*(d+2*c)+l);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Io).addScaledVector(Er,d),p}intersectSphere(e,t){On.subVectors(e.center,this.origin);let n=On.dot(this.direction),i=On.dot(On)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),h>=0?(o=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,On)!==null}intersectTriangle(e,t,n,i,r){Do.subVectors(t,e),Rr.subVectors(n,e),Lo.crossVectors(Do,Rr);let a=this.direction.dot(Lo),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Qn.subVectors(this.origin,e);let c=o*this.direction.dot(Rr.crossVectors(Qn,Rr));if(c<0)return null;let l=o*this.direction.dot(Do.cross(Qn));if(l<0||c+l>a)return null;let u=-o*Qn.dot(Lo);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ve=class s{constructor(e,t,n,i,r,a,o,c,l,u,h,d,p,x,g,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l,u,h,d,p,x,g,m)}set(e,t,n,i,r,a,o,c,l,u,h,d,p,x,g,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=i,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=u,f[10]=h,f[14]=d,f[3]=p,f[7]=x,f[11]=g,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Vi.setFromMatrixColumn(e,0).length(),r=1/Vi.setFromMatrixColumn(e,1).length(),a=1/Vi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,p=a*h,x=o*u,g=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=p+x*l,t[5]=d-g*l,t[9]=-o*c,t[2]=g-d*l,t[6]=x+p*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*u,p=c*h,x=l*u,g=l*h;t[0]=d+g*o,t[4]=x*o-p,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=p*o-x,t[6]=g+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*u,p=c*h,x=l*u,g=l*h;t[0]=d-g*o,t[4]=-a*h,t[8]=x+p*o,t[1]=p+x*o,t[5]=a*u,t[9]=g-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*u,p=a*h,x=o*u,g=o*h;t[0]=c*u,t[4]=x*l-p,t[8]=d*l+g,t[1]=c*h,t[5]=g*l+d,t[9]=p*l-x,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,p=a*l,x=o*c,g=o*l;t[0]=c*u,t[4]=g-d*h,t[8]=x*h+p,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=p*h+x,t[10]=d-g*h}else if(e.order==="XZY"){let d=a*c,p=a*l,x=o*c,g=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+g,t[5]=a*u,t[9]=p*h-x,t[2]=x*h-p,t[6]=o*u,t[10]=g*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Id,e,Dd)}lookAt(e,t,n){let i=this.elements;return Jt.subVectors(e,t),Jt.lengthSq()===0&&(Jt.z=1),Jt.normalize(),ei.crossVectors(n,Jt),ei.lengthSq()===0&&(Math.abs(n.z)===1?Jt.x+=1e-4:Jt.z+=1e-4,Jt.normalize(),ei.crossVectors(n,Jt)),ei.normalize(),Cr.crossVectors(Jt,ei),i[0]=ei.x,i[4]=Cr.x,i[8]=Jt.x,i[1]=ei.y,i[5]=Cr.y,i[9]=Jt.y,i[2]=ei.z,i[6]=Cr.z,i[10]=Jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],p=n[13],x=n[2],g=n[6],m=n[10],f=n[14],M=n[3],v=n[7],w=n[11],E=n[15],A=i[0],P=i[4],H=i[8],S=i[12],y=i[1],C=i[5],k=i[9],N=i[13],L=i[2],z=i[6],q=i[10],Y=i[14],G=i[3],Q=i[7],K=i[11],de=i[15];return r[0]=a*A+o*y+c*L+l*G,r[4]=a*P+o*C+c*z+l*Q,r[8]=a*H+o*k+c*q+l*K,r[12]=a*S+o*N+c*Y+l*de,r[1]=u*A+h*y+d*L+p*G,r[5]=u*P+h*C+d*z+p*Q,r[9]=u*H+h*k+d*q+p*K,r[13]=u*S+h*N+d*Y+p*de,r[2]=x*A+g*y+m*L+f*G,r[6]=x*P+g*C+m*z+f*Q,r[10]=x*H+g*k+m*q+f*K,r[14]=x*S+g*N+m*Y+f*de,r[3]=M*A+v*y+w*L+E*G,r[7]=M*P+v*C+w*z+E*Q,r[11]=M*H+v*k+w*q+E*K,r[15]=M*S+v*N+w*Y+E*de,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],p=e[14],x=e[3],g=e[7],m=e[11],f=e[15];return x*(+r*c*h-i*l*h-r*o*d+n*l*d+i*o*p-n*c*p)+g*(+t*c*p-t*l*d+r*a*d-i*a*p+i*l*u-r*c*u)+m*(+t*l*h-t*o*p-r*a*h+n*a*p+r*o*u-n*l*u)+f*(-i*o*u-t*c*h+t*o*d+i*a*h-n*a*d+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],p=e[11],x=e[12],g=e[13],m=e[14],f=e[15],M=h*m*l-g*d*l+g*c*p-o*m*p-h*c*f+o*d*f,v=x*d*l-u*m*l-x*c*p+a*m*p+u*c*f-a*d*f,w=u*g*l-x*h*l+x*o*p-a*g*p-u*o*f+a*h*f,E=x*h*c-u*g*c-x*o*d+a*g*d+u*o*m-a*h*m,A=t*M+n*v+i*w+r*E;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/A;return e[0]=M*P,e[1]=(g*d*r-h*m*r-g*i*p+n*m*p+h*i*f-n*d*f)*P,e[2]=(o*m*r-g*c*r+g*i*l-n*m*l-o*i*f+n*c*f)*P,e[3]=(h*c*r-o*d*r-h*i*l+n*d*l+o*i*p-n*c*p)*P,e[4]=v*P,e[5]=(u*m*r-x*d*r+x*i*p-t*m*p-u*i*f+t*d*f)*P,e[6]=(x*c*r-a*m*r-x*i*l+t*m*l+a*i*f-t*c*f)*P,e[7]=(a*d*r-u*c*r+u*i*l-t*d*l-a*i*p+t*c*p)*P,e[8]=w*P,e[9]=(x*h*r-u*g*r-x*n*p+t*g*p+u*n*f-t*h*f)*P,e[10]=(a*g*r-x*o*r+x*n*l-t*g*l-a*n*f+t*o*f)*P,e[11]=(u*o*r-a*h*r-u*n*l+t*h*l+a*n*p-t*o*p)*P,e[12]=E*P,e[13]=(u*g*i-x*h*i+x*n*d-t*g*d-u*n*m+t*h*m)*P,e[14]=(x*o*i-a*g*i-x*n*c+t*g*c+a*n*m-t*o*m)*P,e[15]=(a*h*i-u*o*i+u*n*c-t*h*c-a*n*d+t*o*d)*P,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,u*o+n,u*c-i*a,0,l*c-i*o,u*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,h=o+o,d=r*l,p=r*u,x=r*h,g=a*u,m=a*h,f=o*h,M=c*l,v=c*u,w=c*h,E=n.x,A=n.y,P=n.z;return i[0]=(1-(g+f))*E,i[1]=(p+w)*E,i[2]=(x-v)*E,i[3]=0,i[4]=(p-w)*A,i[5]=(1-(d+f))*A,i[6]=(m+M)*A,i[7]=0,i[8]=(x+v)*P,i[9]=(m-M)*P,i[10]=(1-(d+g))*P,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Vi.set(i[0],i[1],i[2]).length(),a=Vi.set(i[4],i[5],i[6]).length(),o=Vi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],dn.copy(this);let l=1/r,u=1/a,h=1/o;return dn.elements[0]*=l,dn.elements[1]*=l,dn.elements[2]*=l,dn.elements[4]*=u,dn.elements[5]*=u,dn.elements[6]*=u,dn.elements[8]*=h,dn.elements[9]*=h,dn.elements[10]*=h,t.setFromRotationMatrix(dn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=mn,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-i),d=(t+e)/(t-e),p=(n+i)/(n-i),x,g;if(c)x=r/(a-r),g=a*r/(a-r);else if(o===mn)x=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Gs)x=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=mn,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-i),d=-(t+e)/(t-e),p=-(n+i)/(n-i),x,g;if(c)x=1/(a-r),g=a/(a-r);else if(o===mn)x=-2/(a-r),g=-(a+r)/(a-r);else if(o===Gs)x=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Vi=new D,dn=new Ve,Id=new D(0,0,0),Dd=new D(1,1,1),ei=new D,Cr=new D,Jt=new D,Bl=new Ve,Hl=new on,cn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],u=i[9],h=i[2],d=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin($e(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-$e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Se("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Bl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hl.setFromEuler(this),this.setFromQuaternion(Hl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER="XYZ";var Vs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ld=0,Gl=new D,Wi=new on,Fn=new Ve,Pr=new D,Is=new D,Od=new D,Fd=new on,kl=new D(1,0,0),zl=new D(0,1,0),Vl=new D(0,0,1),Wl={type:"added"},Ud={type:"removed"},Xi={type:"childadded",child:null},Oo={type:"childremoved",child:null},ut=class s extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new D,t=new cn,n=new on,i=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ve},normalMatrix:{value:new Ge}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wi.setFromAxisAngle(e,t),this.quaternion.multiply(Wi),this}rotateOnWorldAxis(e,t){return Wi.setFromAxisAngle(e,t),this.quaternion.premultiply(Wi),this}rotateX(e){return this.rotateOnAxis(kl,e)}rotateY(e){return this.rotateOnAxis(zl,e)}rotateZ(e){return this.rotateOnAxis(Vl,e)}translateOnAxis(e,t){return Gl.copy(e).applyQuaternion(this.quaternion),this.position.add(Gl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(kl,e)}translateY(e){return this.translateOnAxis(zl,e)}translateZ(e){return this.translateOnAxis(Vl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Pr.copy(e):Pr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(Is,Pr,this.up):Fn.lookAt(Pr,Is,this.up),this.quaternion.setFromRotationMatrix(Fn),i&&(Fn.extractRotation(i.matrixWorld),Wi.setFromRotationMatrix(Fn),this.quaternion.premultiply(Wi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wl),Xi.child=e,this.dispatchEvent(Xi),Xi.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ud),Oo.child=e,this.dispatchEvent(Oo),Oo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wl),Xi.child=e,this.dispatchEvent(Xi),Xi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,e,Od),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,Fd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),p=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=i,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};ut.DEFAULT_UP=new D(0,1,0);ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fn=new D,Un=new D,Fo=new D,Nn=new D,qi=new D,$i=new D,Xl=new D,Uo=new D,No=new D,Bo=new D,Ho=new et,Go=new et,ko=new et,ii=class s{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),fn.subVectors(e,t),i.cross(fn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){fn.subVectors(i,t),Un.subVectors(n,t),Fo.subVectors(e,t);let a=fn.dot(fn),o=fn.dot(Un),c=fn.dot(Fo),l=Un.dot(Un),u=Un.dot(Fo),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,p=(l*c-o*u)*d,x=(a*u-o*c)*d;return r.set(1-p-x,x,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Nn)===null?!1:Nn.x>=0&&Nn.y>=0&&Nn.x+Nn.y<=1}static getInterpolation(e,t,n,i,r,a,o,c){return this.getBarycoord(e,t,n,i,Nn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Nn.x),c.addScaledVector(a,Nn.y),c.addScaledVector(o,Nn.z),c)}static getInterpolatedAttribute(e,t,n,i,r,a){return Ho.setScalar(0),Go.setScalar(0),ko.setScalar(0),Ho.fromBufferAttribute(e,t),Go.fromBufferAttribute(e,n),ko.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Ho,r.x),a.addScaledVector(Go,r.y),a.addScaledVector(ko,r.z),a}static isFrontFacing(e,t,n,i){return fn.subVectors(n,t),Un.subVectors(e,t),fn.cross(Un).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fn.subVectors(this.c,this.b),Un.subVectors(this.a,this.b),fn.cross(Un).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;qi.subVectors(i,n),$i.subVectors(r,n),Uo.subVectors(e,n);let c=qi.dot(Uo),l=$i.dot(Uo);if(c<=0&&l<=0)return t.copy(n);No.subVectors(e,i);let u=qi.dot(No),h=$i.dot(No);if(u>=0&&h<=u)return t.copy(i);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(n).addScaledVector(qi,a);Bo.subVectors(e,r);let p=qi.dot(Bo),x=$i.dot(Bo);if(x>=0&&p<=x)return t.copy(r);let g=p*l-c*x;if(g<=0&&l>=0&&x<=0)return o=l/(l-x),t.copy(n).addScaledVector($i,o);let m=u*x-p*h;if(m<=0&&h-u>=0&&p-x>=0)return Xl.subVectors(r,i),o=(h-u)/(h-u+(p-x)),t.copy(i).addScaledVector(Xl,o);let f=1/(m+g+d);return a=g*f,o=d*f,t.copy(n).addScaledVector(qi,a).addScaledVector($i,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},nu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},Ir={h:0,s:0,l:0};function zo(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var me=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Je.workingColorSpace){return this.r=e,this.g=t,this.b=n,Je.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Je.workingColorSpace){if(e=Ac(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=zo(a,r,e+1/3),this.g=zo(a,r,e),this.b=zo(a,r,e-1/3)}return Je.colorSpaceToWorking(this,i),this}setStyle(e,t=gt){function n(r){r!==void 0&&parseFloat(r)<1&&Se("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Se("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Se("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gt){let n=nu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Se("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hn(e.r),this.g=Hn(e.g),this.b=Hn(e.b),this}copyLinearToSRGB(e){return this.r=Qi(e.r),this.g=Qi(e.g),this.b=Qi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gt){return Je.workingToColorSpace(Ut.copy(this),e),Math.round($e(Ut.r*255,0,255))*65536+Math.round($e(Ut.g*255,0,255))*256+Math.round($e(Ut.b*255,0,255))}getHexString(e=gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.workingToColorSpace(Ut.copy(this),t);let n=Ut.r,i=Ut.g,r=Ut.b,a=Math.max(n,i,r),o=Math.min(n,i,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case n:c=(i-r)/h+(i<r?6:0);break;case i:c=(r-n)/h+2;break;case r:c=(n-i)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Je.workingColorSpace){return Je.workingToColorSpace(Ut.copy(this),t),e.r=Ut.r,e.g=Ut.g,e.b=Ut.b,e}getStyle(e=gt){Je.workingToColorSpace(Ut.copy(this),e);let t=Ut.r,n=Ut.g,i=Ut.b;return e!==gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ti),this.setHSL(ti.h+e,ti.s+t,ti.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ti),e.getHSL(Ir);let n=Bs(ti.h,Ir.h,t),i=Bs(ti.s,Ir.s,t),r=Bs(ti.l,Ir.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ut=new me;me.NAMES=nu;var Nd=0,kt=class extends Gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=xn(),this.name="",this.type="Material",this.blending=_i,this.side=gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yr,this.blendDst=Kr,this.blendEquation=si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new me(0,0,0),this.blendAlpha=0,this.depthFunc=vi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bi,this.stencilZFail=bi,this.stencilZPass=bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Se(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Se(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_i&&(n.blending=this.blending),this.side!==gn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Yr&&(n.blendSrc=this.blendSrc),this.blendDst!==Kr&&(n.blendDst=this.blendDst),this.blendEquation!==si&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==vi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==bi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==bi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Lt=class extends kt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=Sa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var bt=new D,Dr=new qe,Bd=0,vt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Jr,this.updateRanges=[],this.gpuType=jt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Dr.fromBufferAttribute(this,t),Dr.applyMatrix3(e),this.setXY(t,Dr.x,Dr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix3(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix4(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyNormalMatrix(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.transformDirection(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=pn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=nt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=pn(t,this.array)),t}setX(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=pn(t,this.array)),t}setY(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=pn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=pn(t,this.array)),t}setW(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array),r=nt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Jr&&(e.usage=this.usage),e}};var Ws=class extends vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Xs=class extends vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var dt=class extends vt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Hd=0,an=new Ve,Vo=new ut,ji=new D,Zt=new en,Ds=new en,Rt=new D,wt=class s extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=xn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wc(e)?Xs:Ws)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ge().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return an.makeRotationFromQuaternion(e),this.applyMatrix4(an),this}rotateX(e){return an.makeRotationX(e),this.applyMatrix4(an),this}rotateY(e){return an.makeRotationY(e),this.applyMatrix4(an),this}rotateZ(e){return an.makeRotationZ(e),this.applyMatrix4(an),this}translate(e,t,n){return an.makeTranslation(e,t,n),this.applyMatrix4(an),this}scale(e,t,n){return an.makeScale(e,t,n),this.applyMatrix4(an),this}lookAt(e){return Vo.lookAt(e),Vo.updateMatrix(),this.applyMatrix4(Vo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ji).negate(),this.translate(ji.x,ji.y,ji.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new dt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new en);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Zt.setFromBufferAttribute(r),this.morphTargetsRelative?(Rt.addVectors(this.boundingBox.min,Zt.min),this.boundingBox.expandByPoint(Rt),Rt.addVectors(this.boundingBox.max,Zt.max),this.boundingBox.expandByPoint(Rt)):(this.boundingBox.expandByPoint(Zt.min),this.boundingBox.expandByPoint(Zt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Zt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ds.setFromBufferAttribute(o),this.morphTargetsRelative?(Rt.addVectors(Zt.min,Ds.min),Zt.expandByPoint(Rt),Rt.addVectors(Zt.max,Ds.max),Zt.expandByPoint(Rt)):(Zt.expandByPoint(Ds.min),Zt.expandByPoint(Ds.max))}Zt.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Rt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Rt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Rt.fromBufferAttribute(o,l),c&&(ji.fromBufferAttribute(e,l),Rt.add(ji)),i=Math.max(i,n.distanceToSquared(Rt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new vt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let H=0;H<n.count;H++)o[H]=new D,c[H]=new D;let l=new D,u=new D,h=new D,d=new qe,p=new qe,x=new qe,g=new D,m=new D;function f(H,S,y){l.fromBufferAttribute(n,H),u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,y),d.fromBufferAttribute(r,H),p.fromBufferAttribute(r,S),x.fromBufferAttribute(r,y),u.sub(l),h.sub(l),p.sub(d),x.sub(d);let C=1/(p.x*x.y-x.x*p.y);isFinite(C)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(C),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(C),o[H].add(g),o[S].add(g),o[y].add(g),c[H].add(m),c[S].add(m),c[y].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let H=0,S=M.length;H<S;++H){let y=M[H],C=y.start,k=y.count;for(let N=C,L=C+k;N<L;N+=3)f(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let v=new D,w=new D,E=new D,A=new D;function P(H){E.fromBufferAttribute(i,H),A.copy(E);let S=o[H];v.copy(S),v.sub(E.multiplyScalar(E.dot(S))).normalize(),w.crossVectors(A,S);let C=w.dot(c[H])<0?-1:1;a.setXYZW(H,v.x,v.y,v.z,C)}for(let H=0,S=M.length;H<S;++H){let y=M[H],C=y.start,k=y.count;for(let N=C,L=C+k;N<L;N+=3)P(e.getX(N+0)),P(e.getX(N+1)),P(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new D,r=new D,a=new D,o=new D,c=new D,l=new D,u=new D,h=new D;if(e)for(let d=0,p=e.count;d<p;d+=3){let x=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,x),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),o.add(u),c.add(u),l.add(u),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Rt.fromBufferAttribute(e,t),Rt.normalize(),e.setXYZ(t,Rt.x,Rt.y,Rt.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,h=o.normalized,d=new l.constructor(c.length*u),p=0,x=0;for(let g=0,m=c.length;g<m;g++){o.isInterleavedBufferAttribute?p=c[g]*o.data.stride+o.offset:p=c[g]*u;for(let f=0;f<u;f++)d[x++]=l[p++]}return new vt(d,u,h)}if(this.index===null)return Se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){let d=l[u],p=e(d,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let p=l[h];u.push(p.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let u=i[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ql=new Ve,xi=new wi,Lr=new Nt,$l=new D,Or=new D,Fr=new D,Ur=new D,Wo=new D,Nr=new D,jl=new D,Br=new D,je=class extends ut{constructor(e=new wt,t=new Lt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){Nr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],h=r[c];u!==0&&(Wo.fromBufferAttribute(h,e),a?Nr.addScaledVector(Wo,u):Nr.addScaledVector(Wo.sub(t),u))}t.add(Nr)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lr.copy(n.boundingSphere),Lr.applyMatrix4(r),xi.copy(e.ray).recast(e.near),!(Lr.containsPoint(xi.origin)===!1&&(xi.intersectSphere(Lr,$l)===null||xi.origin.distanceToSquared($l)>(e.far-e.near)**2))&&(ql.copy(r).invert(),xi.copy(e.ray).applyMatrix4(ql),!(n.boundingBox!==null&&xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,xi)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,g=d.length;x<g;x++){let m=d[x],f=a[m.materialIndex],M=Math.max(m.start,p.start),v=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let w=M,E=v;w<E;w+=3){let A=o.getX(w),P=o.getX(w+1),H=o.getX(w+2);i=Hr(this,f,e,n,l,u,h,A,P,H),i&&(i.faceIndex=Math.floor(w/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let x=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);for(let m=x,f=g;m<f;m+=3){let M=o.getX(m),v=o.getX(m+1),w=o.getX(m+2);i=Hr(this,a,e,n,l,u,h,M,v,w),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,g=d.length;x<g;x++){let m=d[x],f=a[m.materialIndex],M=Math.max(m.start,p.start),v=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let w=M,E=v;w<E;w+=3){let A=w,P=w+1,H=w+2;i=Hr(this,f,e,n,l,u,h,A,P,H),i&&(i.faceIndex=Math.floor(w/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let x=Math.max(0,p.start),g=Math.min(c.count,p.start+p.count);for(let m=x,f=g;m<f;m+=3){let M=m,v=m+1,w=m+2;i=Hr(this,a,e,n,l,u,h,M,v,w),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function Gd(s,e,t,n,i,r,a,o){let c;if(e.side===At?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,e.side===gn,o),c===null)return null;Br.copy(o),Br.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Br);return l<t.near||l>t.far?null:{distance:l,point:Br.clone(),object:s}}function Hr(s,e,t,n,i,r,a,o,c,l){s.getVertexPosition(o,Or),s.getVertexPosition(c,Fr),s.getVertexPosition(l,Ur);let u=Gd(s,e,t,n,Or,Fr,Ur,jl);if(u){let h=new D;ii.getBarycoord(jl,Or,Fr,Ur,h),i&&(u.uv=ii.getInterpolatedAttribute(i,o,c,l,h,new qe)),r&&(u.uv1=ii.getInterpolatedAttribute(r,o,c,l,h,new qe)),a&&(u.normal=ii.getInterpolatedAttribute(a,o,c,l,h,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new D,materialIndex:0};ii.getNormal(Or,Fr,Ur,d.normal),u.face=d,u.barycoord=h}return u}var ai=class s extends wt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],h=[],d=0,p=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,i,a,2),x("x","z","y",1,-1,e,n,-t,i,a,3),x("x","y","z",1,-1,e,t,n,i,r,4),x("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new dt(l,3)),this.setAttribute("normal",new dt(u,3)),this.setAttribute("uv",new dt(h,2));function x(g,m,f,M,v,w,E,A,P,H,S){let y=w/P,C=E/H,k=w/2,N=E/2,L=A/2,z=P+1,q=H+1,Y=0,G=0,Q=new D;for(let K=0;K<q;K++){let de=K*C-N;for(let Ce=0;Ce<z;Ce++){let Ie=Ce*y-k;Q[g]=Ie*M,Q[m]=de*v,Q[f]=L,l.push(Q.x,Q.y,Q.z),Q[g]=0,Q[m]=0,Q[f]=A>0?1:-1,u.push(Q.x,Q.y,Q.z),h.push(Ce/P),h.push(1-K/H),Y+=1}}for(let K=0;K<H;K++)for(let de=0;de<P;de++){let Ce=d+de+z*K,Ie=d+de+z*(K+1),ke=d+(de+1)+z*(K+1),De=d+(de+1)+z*K;c.push(Ce,Ie,De),c.push(Ie,ke,De),G+=6}o.addGroup(p,G,S),p+=G,d+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Li(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(Se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Bt(s){let e={};for(let t=0;t<s.length;t++){let n=Li(s[t]);for(let i in n)e[i]=n[i]}return e}function kd(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Ec(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}var iu={clone:Li,merge:Bt},zd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ct=class extends kt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zd,this.fragmentShader=Vd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Li(e.uniforms),this.uniformsGroups=kd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},qs=class extends ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ni=new D,Yl=new qe,Kl=new qe,_t=class extends qs{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Si*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ns*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Si*2*Math.atan(Math.tan(Ns*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ni.x,ni.y).multiplyScalar(-e/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ni.x,ni.y).multiplyScalar(-e/ni.z)}getViewSize(e,t){return this.getViewBounds(e,Yl,Kl),t.subVectors(Kl,Yl)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ns*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Yi=-90,Ki=1,ta=class extends ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new _t(Yi,Ki,e,t);i.layers=this.layers,this.add(i);let r=new _t(Yi,Ki,e,t);r.layers=this.layers,this.add(r);let a=new _t(Yi,Ki,e,t);a.layers=this.layers,this.add(a);let o=new _t(Yi,Ki,e,t);o.layers=this.layers,this.add(o);let c=new _t(Yi,Ki,e,t);c.layers=this.layers,this.add(c);let l=new _t(Yi,Ki,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===mn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Gs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,d,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},$s=class extends St{constructor(e=[],t=Ci,n,i,r,a,o,c,l,u){super(e,t,n,i,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},na=class extends wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new $s(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ai(5,5,5),r=new Ct({name:"CubemapFromEquirect",uniforms:Li(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:At,blending:Pn});r.uniforms.tEquirect.value=t;let a=new je(i,r),o=t.minFilter;return t.minFilter===_n&&(t.minFilter=It),new ta(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},Qt=class extends ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wd={type:"move"},as=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),f=this._getHandJoint(l,g);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,x=.005;l.inputState.pinching&&d>p+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Wd)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Qt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var kn=class extends ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},os=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Jr,this.updateRanges=[],this.version=0,this.uuid=xn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Gt=new D,cs=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=pn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=nt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=pn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=pn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=pn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=pn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array),r=nt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ks("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new vt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ks("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Jl=new D,Zl=new et,Ql=new et,Xd=new D,eh=new Ve,Gr=new D,Xo=new Nt,th=new Ve,qo=new wi,js=class extends je{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Zo,this.bindMatrix=new Ve,this.bindMatrixInverse=new Ve,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new en),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Gr),this.boundingBox.expandByPoint(Gr)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Nt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Gr),this.boundingSphere.expandByPoint(Gr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xo.copy(this.boundingSphere),Xo.applyMatrix4(i),e.ray.intersectsSphere(Xo)!==!1&&(th.copy(i).invert(),qo.copy(e.ray).applyMatrix4(th),!(this.boundingBox!==null&&qo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,qo)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new et,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Zo?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===zh?this.bindMatrixInverse.copy(this.bindMatrix).invert():Se("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Zl.fromBufferAttribute(i.attributes.skinIndex,e),Ql.fromBufferAttribute(i.attributes.skinWeight,e),Jl.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=Ql.getComponent(r);if(a!==0){let o=Zl.getComponent(r);eh.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Xd.copy(Jl).applyMatrix4(eh),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},ls=class extends ut{constructor(){super(),this.isBone=!0,this.type="Bone"}},oi=class extends St{constructor(e=null,t=1,n=1,i,r,a,o,c,l=Mt,u=Mt,h,d){super(null,a,o,c,l,u,i,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},nh=new Ve,qd=new Ve,Ys=class s{constructor(e=[],t=[]){this.uuid=xn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Se("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ve)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ve;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:qd;nh.multiplyMatrices(o,t[r]),nh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new oi(t,e,e,Vt,jt);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(Se("Skeleton: No bone found with UUID:",r),a=new ls),this.bones.push(a),this.boneInverses.push(new Ve().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},tn=class extends vt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ji=new Ve,ih=new Ve,kr=[],sh=new en,$d=new Ve,Ls=new je,Os=new Nt,Ai=class extends je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new tn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,$d)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new en),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ji),sh.copy(e.boundingBox).applyMatrix4(Ji),this.boundingBox.union(sh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Nt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ji),Os.copy(e.boundingSphere).applyMatrix4(Ji),this.boundingSphere.union(Os)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Ls.geometry=this.geometry,Ls.material=this.material,Ls.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Os.copy(this.boundingSphere),Os.applyMatrix4(n),e.ray.intersectsSphere(Os)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ji),ih.multiplyMatrices(n,Ji),Ls.matrixWorld=ih,Ls.raycast(e,kr);for(let a=0,o=kr.length;a<o;a++){let c=kr[a];c.instanceId=r,c.object=this,t.push(c)}kr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new tn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new oi(new Float32Array(i*this.count),i,this.count,Ia,jt));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=i*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},$o=new D,jd=new D,Yd=new Ge,Mn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=$o.subVectors(n,t).cross(jd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta($o),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Yd.getNormalMatrix(e),i=this.coplanarPoint($o).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},gi=new Nt,Kd=new qe(.5,.5),zr=new D,hs=class{constructor(e=new Mn,t=new Mn,n=new Mn,i=new Mn,r=new Mn,a=new Mn){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=mn,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],p=r[7],x=r[8],g=r[9],m=r[10],f=r[11],M=r[12],v=r[13],w=r[14],E=r[15];if(i[0].setComponents(l-a,p-u,f-x,E-M).normalize(),i[1].setComponents(l+a,p+u,f+x,E+M).normalize(),i[2].setComponents(l+o,p+h,f+g,E+v).normalize(),i[3].setComponents(l-o,p-h,f-g,E-v).normalize(),n)i[4].setComponents(c,d,m,w).normalize(),i[5].setComponents(l-c,p-d,f-m,E-w).normalize();else if(i[4].setComponents(l-c,p-d,f-m,E-w).normalize(),t===mn)i[5].setComponents(l+c,p+d,f+m,E+w).normalize();else if(t===Gs)i[5].setComponents(c,d,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gi)}intersectsSprite(e){gi.center.set(0,0,0);let t=Kd.distanceTo(e.center);return gi.radius=.7071067811865476+t,gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(gi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(zr.x=i.normal.x>0?e.max.x:e.min.x,zr.y=i.normal.y>0?e.max.y:e.min.y,zr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(zr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var us=class extends kt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ia=new D,sa=new D,rh=new Ve,Fs=new wi,Vr=new Nt,jo=new D,ah=new D,Ti=class extends ut{constructor(e=new wt,t=new us){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)ia.fromBufferAttribute(t,i-1),sa.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=ia.distanceTo(sa);e.setAttribute("lineDistance",new dt(n,1))}else Se("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vr.copy(n.boundingSphere),Vr.applyMatrix4(i),Vr.radius+=r,e.ray.intersectsSphere(Vr)===!1)return;rh.copy(i).invert(),Fs.copy(e.ray).applyMatrix4(rh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let p=Math.max(0,a.start),x=Math.min(u.count,a.start+a.count);for(let g=p,m=x-1;g<m;g+=l){let f=u.getX(g),M=u.getX(g+1),v=Wr(this,e,Fs,c,f,M,g);v&&t.push(v)}if(this.isLineLoop){let g=u.getX(x-1),m=u.getX(p),f=Wr(this,e,Fs,c,g,m,x-1);f&&t.push(f)}}else{let p=Math.max(0,a.start),x=Math.min(d.count,a.start+a.count);for(let g=p,m=x-1;g<m;g+=l){let f=Wr(this,e,Fs,c,g,g+1,g);f&&t.push(f)}if(this.isLineLoop){let g=Wr(this,e,Fs,c,x-1,p,x-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Wr(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(ia.fromBufferAttribute(o,i),sa.fromBufferAttribute(o,r),t.distanceSqToSegment(ia,sa,jo,ah)>n)return;jo.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(jo);if(!(l<e.near||l>e.far))return{distance:l,point:ah.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var oh=new D,ch=new D,Ks=class extends Ti{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)oh.fromBufferAttribute(t,i),ch.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+oh.distanceTo(ch);e.setAttribute("lineDistance",new dt(n,1))}else Se("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Js=class extends Ti{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ds=class extends kt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},lh=new Ve,ic=new wi,Xr=new Nt,qr=new D,Zs=class extends ut{constructor(e=new wt,t=new ds){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere),Xr.applyMatrix4(i),Xr.radius+=r,e.ray.intersectsSphere(Xr)===!1)return;lh.copy(i).invert(),ic.copy(e.ray).applyMatrix4(lh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let x=d,g=p;x<g;x++){let m=l.getX(x);qr.fromBufferAttribute(h,m),hh(qr,m,c,i,e,t,this)}}else{let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=d,g=p;x<g;x++)qr.fromBufferAttribute(h,x),hh(qr,x,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function hh(s,e,t,n,i,r,a){let o=ic.distanceSqToPoint(s);if(o<t){let c=new D;ic.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Qs=class extends St{constructor(e,t,n,i,r,a,o,c,l){super(e,t,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},er=class extends St{constructor(e,t,n=ci,i,r,a,o=Mt,c=Mt,l,u=ts,h=1){if(u!==ts&&u!==_s)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,i,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},tr=class extends St{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var nn=class s extends wt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,u=c+1,h=e/o,d=t/c,p=[],x=[],g=[],m=[];for(let f=0;f<u;f++){let M=f*d-a;for(let v=0;v<l;v++){let w=v*h-r;x.push(w,-M,0),g.push(0,0,1),m.push(v/o),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let M=0;M<o;M++){let v=M+l*f,w=M+l*(f+1),E=M+1+l*(f+1),A=M+1+l*f;p.push(v,w,A),p.push(w,E,A)}this.setIndex(p),this.setAttribute("position",new dt(x,3)),this.setAttribute("normal",new dt(g,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var nr=class s extends wt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],h=new D,d=new D,p=[],x=[],g=[],m=[];for(let f=0;f<=n;f++){let M=[],v=f/n,w=0;f===0&&a===0?w=.5/t:f===n&&c===Math.PI&&(w=-.5/t);for(let E=0;E<=t;E++){let A=E/t;h.x=-e*Math.cos(i+A*r)*Math.sin(a+v*o),h.y=e*Math.cos(a+v*o),h.z=e*Math.sin(i+A*r)*Math.sin(a+v*o),x.push(h.x,h.y,h.z),d.copy(h).normalize(),g.push(d.x,d.y,d.z),m.push(A+w,1-v),M.push(l++)}u.push(M)}for(let f=0;f<n;f++)for(let M=0;M<t;M++){let v=u[f][M+1],w=u[f][M],E=u[f+1][M],A=u[f+1][M+1];(f!==0||a>0)&&p.push(v,w,A),(f!==n-1||c<Math.PI)&&p.push(w,E,A)}this.setIndex(p),this.setAttribute("position",new dt(x,3)),this.setAttribute("normal",new dt(g,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var zt=class extends kt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ho,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Pt=class extends zt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new qe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $e(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ir=class extends kt{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ho,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=Sa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ra=class extends kt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},aa=class extends kt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function $r(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Jd(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Zd(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function uh(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)i[a++]=s[o+c]}return i}function su(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var zn=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},oa=class extends zn{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qo,endingEnd:Qo}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case ec:r=e,o=2*t-n;break;case tc:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ec:a=e,c=2*n-t;break;case tc:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,x=(n-t)/(i-t),g=x*x,m=g*x,f=-d*m+2*d*g-d*x,M=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*x+1,v=(-1-p)*m+(1.5+p)*g+.5*x,w=p*m-p*g;for(let E=0;E!==o;++E)r[E]=f*a[u+E]+M*a[l+E]+v*a[c+E]+w*a[h+E];return r}},ca=class extends zn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(i-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[l+d]*h+a[c+d]*u;return r}},la=class extends zn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},$t=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$r(t,this.TimeBufferType),this.values=$r(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:$r(e.times,Array),values:$r(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new la(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new oa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case yi:t=this.InterpolantFactoryMethodDiscrete;break;case Mi:t=this.InterpolantFactoryMethodLinear;break;case jr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Se("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yi;case this.InterpolantFactoryMethodLinear:return Mi;case this.InterpolantFactoryMethodSmooth:return jr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Xe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Xe("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Xe("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&Jd(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){Xe("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===jr,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(i)c=!0;else{let h=o*n,d=h-n,p=h+n;for(let x=0;x!==n;++x){let g=t[h+x];if(g!==t[d+x]||g!==t[p+x]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[h+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};$t.prototype.ValueTypeName="";$t.prototype.TimeBufferType=Float32Array;$t.prototype.ValueBufferType=Float32Array;$t.prototype.DefaultInterpolation=Mi;var Vn=class extends $t{constructor(e,t,n){super(e,t,n)}};Vn.prototype.ValueTypeName="bool";Vn.prototype.ValueBufferType=Array;Vn.prototype.DefaultInterpolation=yi;Vn.prototype.InterpolantFactoryMethodLinear=void 0;Vn.prototype.InterpolantFactoryMethodSmooth=void 0;var sr=class extends $t{constructor(e,t,n,i){super(e,t,n,i)}};sr.prototype.ValueTypeName="color";var An=class extends $t{constructor(e,t,n,i){super(e,t,n,i)}};An.prototype.ValueTypeName="number";var ha=class extends zn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let u=l+o;l!==u;l+=4)on.slerpFlat(r,0,a,l-o,a,l,c);return r}},Tn=class extends $t{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new ha(this.times,this.values,this.getValueSize(),e)}};Tn.prototype.ValueTypeName="quaternion";Tn.prototype.InterpolantFactoryMethodSmooth=void 0;var Wn=class extends $t{constructor(e,t,n){super(e,t,n)}};Wn.prototype.ValueTypeName="string";Wn.prototype.ValueBufferType=Array;Wn.prototype.DefaultInterpolation=yi;Wn.prototype.InterpolantFactoryMethodLinear=void 0;Wn.prototype.InterpolantFactoryMethodSmooth=void 0;var En=class extends $t{constructor(e,t,n,i){super(e,t,n,i)}};En.prototype.ValueTypeName="vector";var rr=class{constructor(e="",t=-1,n=[],i=Vh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=xn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(ef(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push($t.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let u=Zd(c);c=uh(c,1,u),l=uh(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new An(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],u=l.name.match(r);if(u&&u.length>1){let h=u[1],d=i[h];d||(i[h]=d=[]),d.push(l)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(Se("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return Xe("AnimationClip: No animation in JSONLoader data."),null;let n=function(h,d,p,x,g){if(p.length!==0){let m=[],f=[];su(p,m,f,x),m.length!==0&&g.push(new h(d,m,f))}},i=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let d=l[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let p={},x;for(x=0;x<d.length;x++)if(d[x].morphTargets)for(let g=0;g<d[x].morphTargets.length;g++)p[d[x].morphTargets[g]]=-1;for(let g in p){let m=[],f=[];for(let M=0;M!==d[x].morphTargets.length;++M){let v=d[x];m.push(v.time),f.push(v.morphTarget===g?1:0)}i.push(new An(".morphTargetInfluence["+g+"]",m,f))}c=p.length*a}else{let p=".bones["+t[h].name+"]";n(En,p+".position",d,"pos",i),n(Tn,p+".quaternion",d,"rot",i),n(En,p+".scale",d,"scl",i)}}return i.length===0?null:new this(r,c,i,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Qd(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return An;case"vector":case"vector2":case"vector3":case"vector4":return En;case"color":return sr;case"quaternion":return Tn;case"bool":case"boolean":return Vn;case"string":return Wn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function ef(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Qd(s.type);if(s.times===void 0){let t=[],n=[];su(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var Sn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},ua=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&i.onStart!==void 0&&i.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let p=l[h],x=l[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ru=new ua,Rn=class{constructor(e){this.manager=e!==void 0?e:ru,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Rn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bn={},sc=class extends Error{constructor(e,t){super(e),this.response=t}},fs=class extends Rn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Sn.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Bn[e]!==void 0){Bn[e].push({onLoad:t,onProgress:n,onError:i});return}Bn[e]=[],Bn[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Se("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=Bn[e],h=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=d?parseInt(d):0,x=p!==0,g=0,m=new ReadableStream({start(f){M();function M(){h.read().then(({done:v,value:w})=>{if(v)f.close();else{g+=w.byteLength;let E=new ProgressEvent("progress",{lengthComputable:x,loaded:g,total:p});for(let A=0,P=u.length;A<P;A++){let H=u[A];H.onProgress&&H.onProgress(E)}f.enqueue(w),M()}},v=>{f.error(v)})}}});return new Response(m)}else throw new sc(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(d);return l.arrayBuffer().then(x=>p.decode(x))}}}).then(l=>{Sn.add(`file:${e}`,l);let u=Bn[e];delete Bn[e];for(let h=0,d=u.length;h<d;h++){let p=u[h];p.onLoad&&p.onLoad(l)}}).catch(l=>{let u=Bn[e];if(u===void 0)throw this.manager.itemError(e),l;delete Bn[e];for(let h=0,d=u.length;h<d;h++){let p=u[h];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Zi=new WeakMap,da=class extends Rn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Sn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=Zi.get(a);h===void 0&&(h=[],Zi.set(a,h)),h.push({onLoad:t,onError:i})}return a}let o=ns("img");function c(){u(),t&&t(this);let h=Zi.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onLoad&&p.onLoad(this)}Zi.delete(this),r.manager.itemEnd(e)}function l(h){u(),i&&i(h),Sn.remove(`image:${e}`);let d=Zi.get(this)||[];for(let p=0;p<d.length;p++){let x=d[p];x.onError&&x.onError(h)}Zi.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Sn.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var ar=class extends Rn{constructor(e){super(e)}load(e,t,n,i){let r=new St,a=new da(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},ps=class extends ut{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new me(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var Yo=new Ve,dh=new D,fh=new D,or=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qe(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hs,this._frameExtents=new qe(1,1),this._viewportCount=1,this._viewports=[new et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;dh.setFromMatrixPosition(e.matrixWorld),t.position.copy(dh),fh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fh),t.updateMatrixWorld(),Yo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yo,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Yo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},rc=class extends or{constructor(){super(new _t(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Si*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},cr=class extends ps{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.target=new ut,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new rc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},ph=new Ve,Us=new D,Ko=new D,ac=class extends or{constructor(){super(new _t(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new qe(4,2),this._viewportCount=6,this._viewports=[new et(2,1,1,1),new et(0,1,1,1),new et(3,1,1,1),new et(1,1,1,1),new et(3,0,1,1),new et(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Us.setFromMatrixPosition(e.matrixWorld),n.position.copy(Us),Ko.copy(n.position),Ko.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ko),n.updateMatrixWorld(),i.makeTranslation(-Us.x,-Us.y,-Us.z),ph.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ph,n.coordinateSystem,n.reversedDepth)}},Ei=class extends ps{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ac}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ri=class extends qs{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},oc=class extends or{constructor(){super(new Ri(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bn=class extends ps{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.target=new ut,this.shadow=new oc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Xn=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},lr=class extends wt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Jo=new WeakMap,hr=class extends Rn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Se("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Se("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Sn.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{if(Jo.has(a)===!0)i&&i(Jo.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Sn.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Jo.set(c,l),Sn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Sn.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var fa=class extends _t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Rc="\\[\\]\\.:\\/",tf=new RegExp("["+Rc+"]","g"),Cc="[^"+Rc+"]",nf="[^"+Rc.replace("\\.","")+"]",sf=/((?:WC+[\/:])*)/.source.replace("WC",Cc),rf=/(WCOD+)?/.source.replace("WCOD",nf),af=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cc),of=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cc),cf=new RegExp("^"+sf+rf+af+of+"$"),lf=["material","materials","bones","map"],cc=class{constructor(e,t,n){let i=n||ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ct=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(tf,"")}static parseTrackName(e){let t=cf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);lf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Se("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ct.Composite=cc;ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ct.prototype.GetterByBindingType=[ct.prototype._getValue_direct,ct.prototype._getValue_array,ct.prototype._getValue_arrayElement,ct.prototype._getValue_toArray];ct.prototype.SetterByBindingTypeAndVersioning=[[ct.prototype._setValue_direct,ct.prototype._setValue_direct_setNeedsUpdate,ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_array,ct.prototype._setValue_array_setNeedsUpdate,ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_arrayElement,ct.prototype._setValue_arrayElement_setNeedsUpdate,ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_fromArray,ct.prototype._setValue_fromArray_setNeedsUpdate,ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var og=new Float32Array(1);function Pc(s,e,t,n){let i=hf(n);switch(t){case _c:return s*e;case Ia:return s*e/i.components*i.byteLength;case Da:return s*e/i.components*i.byteLength;case La:return s*e*2/i.components*i.byteLength;case Oa:return s*e*2/i.components*i.byteLength;case vc:return s*e*3/i.components*i.byteLength;case Vt:return s*e*4/i.components*i.byteLength;case Fa:return s*e*4/i.components*i.byteLength;case dr:case fr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case pr:case mr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Na:case Ha:return Math.max(s,16)*Math.max(e,8)/4;case Ua:case Ba:return Math.max(s,8)*Math.max(e,8)/2;case Ga:case ka:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case za:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Va:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Wa:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Xa:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case qa:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case $a:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case ja:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ya:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Ka:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Ja:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Za:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Qa:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case eo:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case to:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case no:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case io:case so:case ro:return Math.ceil(s/4)*Math.ceil(e/4)*16;case ao:case oo:return Math.ceil(s/4)*Math.ceil(e/4)*8;case co:case lo:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hf(s){switch(s){case vn:case mc:return{byteLength:1,components:1};case gs:case xc:case Di:return{byteLength:2,components:1};case Ca:case Pa:return{byteLength:2,components:4};case ci:case Ra:case jt:return{byteLength:4,components:1};case gc:case bc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:pa}}));typeof window<"u"&&(window.__THREE__?Se("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=pa);function Ru(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function df(s){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,h=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,u),o.onUploadCallback();let p;if(l instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=s.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=s.SHORT;else if(l instanceof Uint32Array)p=s.UNSIGNED_INT;else if(l instanceof Int32Array)p=s.INT;else if(l instanceof Int8Array)p=s.BYTE;else if(l instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){let u=c.array,h=c.updateRanges;if(s.bindBuffer(l,o),h.length===0)s.bufferSubData(l,0,u);else{h.sort((p,x)=>p.start-x.start);let d=0;for(let p=1;p<h.length;p++){let x=h[d],g=h[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,h[d]=g)}h.length=d+1;for(let p=0,x=h.length;p<x;p++){let g=h[p];s.bufferSubData(l,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(s.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}var ff=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pf=`#ifdef USE_ALPHAHASH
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
#endif`,mf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_f=`#ifdef USE_AOMAP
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
#endif`,vf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yf=`#ifdef USE_BATCHING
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
#endif`,Mf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Af=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tf=`#ifdef USE_IRIDESCENCE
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
#endif`,Ef=`#ifdef USE_BUMPMAP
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
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,If=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Df=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Lf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Of=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ff=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Uf=`#define PI 3.141592653589793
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
} // validated`,Nf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bf=`vec3 transformedNormal = objectNormal;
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
#endif`,Hf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xf=`#ifdef USE_ENVMAP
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
#endif`,qf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,$f=`#ifdef USE_ENVMAP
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
#endif`,jf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yf=`#ifdef USE_ENVMAP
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
#endif`,Kf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ep=`#ifdef USE_GRADIENTMAP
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
}`,tp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,np=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sp=`uniform bool receiveShadow;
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
#endif`,rp=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,ap=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hp=`PhysicalMaterial material;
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
#endif`,up=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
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
}`,dp=`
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
#endif`,fp=`#if defined( RE_IndirectDiffuse )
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
#endif`,pp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_p=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mp=`#if defined( USE_POINTS_UV )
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
#endif`,Sp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ap=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ep=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rp=`#ifdef USE_MORPHTARGETS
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
#endif`,Cp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ip=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Op=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Fp=`#ifdef USE_NORMALMAP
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
#endif`,Up=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Np=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$p=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,Yp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jp=`float getShadowMask() {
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
}`,Zp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qp=`#ifdef USE_SKINNING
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
#endif`,e0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,t0=`#ifdef USE_SKINNING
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
#endif`,n0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,i0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,s0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,r0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,a0=`#ifdef USE_TRANSMISSION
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
#endif`,o0=`#ifdef USE_TRANSMISSION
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
#endif`,c0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,d0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,f0=`uniform sampler2D t2D;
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
}`,p0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,x0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b0=`#include <common>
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
}`,_0=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,v0=`#define DISTANCE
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
}`,y0=`#define DISTANCE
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
}`,M0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,S0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w0=`uniform float scale;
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
}`,A0=`uniform vec3 diffuse;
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
}`,T0=`#include <common>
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
}`,E0=`uniform vec3 diffuse;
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
}`,R0=`#define LAMBERT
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
}`,C0=`#define LAMBERT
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
}`,P0=`#define MATCAP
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
}`,I0=`#define MATCAP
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
}`,D0=`#define NORMAL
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
}`,L0=`#define NORMAL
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
}`,O0=`#define PHONG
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
}`,F0=`#define PHONG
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
}`,U0=`#define STANDARD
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
}`,N0=`#define STANDARD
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
}`,B0=`#define TOON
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
}`,H0=`#define TOON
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
}`,G0=`uniform float size;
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
}`,k0=`uniform vec3 diffuse;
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
}`,z0=`#include <common>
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
}`,V0=`uniform vec3 color;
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
}`,W0=`uniform float rotation;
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
}`,X0=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:ff,alphahash_pars_fragment:pf,alphamap_fragment:mf,alphamap_pars_fragment:xf,alphatest_fragment:gf,alphatest_pars_fragment:bf,aomap_fragment:_f,aomap_pars_fragment:vf,batching_pars_vertex:yf,batching_vertex:Mf,begin_vertex:Sf,beginnormal_vertex:wf,bsdfs:Af,iridescence_fragment:Tf,bumpmap_pars_fragment:Ef,clipping_planes_fragment:Rf,clipping_planes_pars_fragment:Cf,clipping_planes_pars_vertex:Pf,clipping_planes_vertex:If,color_fragment:Df,color_pars_fragment:Lf,color_pars_vertex:Of,color_vertex:Ff,common:Uf,cube_uv_reflection_fragment:Nf,defaultnormal_vertex:Bf,displacementmap_pars_vertex:Hf,displacementmap_vertex:Gf,emissivemap_fragment:kf,emissivemap_pars_fragment:zf,colorspace_fragment:Vf,colorspace_pars_fragment:Wf,envmap_fragment:Xf,envmap_common_pars_fragment:qf,envmap_pars_fragment:$f,envmap_pars_vertex:jf,envmap_physical_pars_fragment:rp,envmap_vertex:Yf,fog_vertex:Kf,fog_pars_vertex:Jf,fog_fragment:Zf,fog_pars_fragment:Qf,gradientmap_pars_fragment:ep,lightmap_pars_fragment:tp,lights_lambert_fragment:np,lights_lambert_pars_fragment:ip,lights_pars_begin:sp,lights_toon_fragment:ap,lights_toon_pars_fragment:op,lights_phong_fragment:cp,lights_phong_pars_fragment:lp,lights_physical_fragment:hp,lights_physical_pars_fragment:up,lights_fragment_begin:dp,lights_fragment_maps:fp,lights_fragment_end:pp,logdepthbuf_fragment:mp,logdepthbuf_pars_fragment:xp,logdepthbuf_pars_vertex:gp,logdepthbuf_vertex:bp,map_fragment:_p,map_pars_fragment:vp,map_particle_fragment:yp,map_particle_pars_fragment:Mp,metalnessmap_fragment:Sp,metalnessmap_pars_fragment:wp,morphinstance_vertex:Ap,morphcolor_vertex:Tp,morphnormal_vertex:Ep,morphtarget_pars_vertex:Rp,morphtarget_vertex:Cp,normal_fragment_begin:Pp,normal_fragment_maps:Ip,normal_pars_fragment:Dp,normal_pars_vertex:Lp,normal_vertex:Op,normalmap_pars_fragment:Fp,clearcoat_normal_fragment_begin:Up,clearcoat_normal_fragment_maps:Np,clearcoat_pars_fragment:Bp,iridescence_pars_fragment:Hp,opaque_fragment:Gp,packing:kp,premultiplied_alpha_fragment:zp,project_vertex:Vp,dithering_fragment:Wp,dithering_pars_fragment:Xp,roughnessmap_fragment:qp,roughnessmap_pars_fragment:$p,shadowmap_pars_fragment:jp,shadowmap_pars_vertex:Yp,shadowmap_vertex:Kp,shadowmask_pars_fragment:Jp,skinbase_vertex:Zp,skinning_pars_vertex:Qp,skinning_vertex:e0,skinnormal_vertex:t0,specularmap_fragment:n0,specularmap_pars_fragment:i0,tonemapping_fragment:s0,tonemapping_pars_fragment:r0,transmission_fragment:a0,transmission_pars_fragment:o0,uv_pars_fragment:c0,uv_pars_vertex:l0,uv_vertex:h0,worldpos_vertex:u0,background_vert:d0,background_frag:f0,backgroundCube_vert:p0,backgroundCube_frag:m0,cube_vert:x0,cube_frag:g0,depth_vert:b0,depth_frag:_0,distanceRGBA_vert:v0,distanceRGBA_frag:y0,equirect_vert:M0,equirect_frag:S0,linedashed_vert:w0,linedashed_frag:A0,meshbasic_vert:T0,meshbasic_frag:E0,meshlambert_vert:R0,meshlambert_frag:C0,meshmatcap_vert:P0,meshmatcap_frag:I0,meshnormal_vert:D0,meshnormal_frag:L0,meshphong_vert:O0,meshphong_frag:F0,meshphysical_vert:U0,meshphysical_frag:N0,meshtoon_vert:B0,meshtoon_frag:H0,points_vert:G0,points_frag:k0,shadow_vert:z0,shadow_frag:V0,sprite_vert:W0,sprite_frag:X0},ce={common:{diffuse:{value:new me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new me(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},In={basic:{uniforms:Bt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:Bt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new me(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:Bt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new me(0)},specular:{value:new me(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:Bt([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:Bt([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new me(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:Bt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:Bt([ce.points,ce.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:Bt([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:Bt([ce.common,ce.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:Bt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:Bt([ce.sprite,ce.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:Bt([ce.common,ce.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:Bt([ce.lights,ce.fog,{color:{value:new me(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};In.physical={uniforms:Bt([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new me(0)},specularColor:{value:new me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var uo={r:0,b:0,g:0},Oi=new cn,q0=new Ve;function $0(s,e,t,n,i,r,a){let o=new me(0),c=r===!0?0:1,l,u,h=null,d=0,p=null;function x(v){let w=v.isScene===!0?v.background:null;return w&&w.isTexture&&(w=(v.backgroundBlurriness>0?t:e).get(w)),w}function g(v){let w=!1,E=x(v);E===null?f(o,c):E&&E.isColor&&(f(E,1),w=!0);let A=s.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(v,w){let E=x(w);E&&(E.isCubeTexture||E.mapping===ur)?(u===void 0&&(u=new je(new ai(1,1,1),new Ct({name:"BackgroundCubeMaterial",uniforms:Li(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:At,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,P,H){this.matrixWorld.copyPosition(H.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Oi.copy(w.backgroundRotation),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(q0.makeRotationFromEuler(Oi)),u.material.toneMapped=Je.getTransfer(E.colorSpace)!==it,(h!==E||d!==E.version||p!==s.toneMapping)&&(u.material.needsUpdate=!0,h=E,d=E.version,p=s.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new je(new nn(2,2),new Ct({name:"BackgroundMaterial",uniforms:Li(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Je.getTransfer(E.colorSpace)!==it,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||d!==E.version||p!==s.toneMapping)&&(l.material.needsUpdate=!0,h=E,d=E.version,p=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function f(v,w){v.getRGB(uo,Ec(s)),n.buffers.color.setClear(uo.r,uo.g,uo.b,w,a)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,w=1){o.set(v),c=w,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,f(o,c)},render:g,addToRenderList:m,dispose:M}}function j0(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function o(y,C,k,N,L){let z=!1,q=h(N,k,C);r!==q&&(r=q,l(r.object)),z=p(y,N,k,L),z&&x(y,N,k,L),L!==null&&e.update(L,s.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,w(y,C,k,N),L!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function c(){return s.createVertexArray()}function l(y){return s.bindVertexArray(y)}function u(y){return s.deleteVertexArray(y)}function h(y,C,k){let N=k.wireframe===!0,L=n[y.id];L===void 0&&(L={},n[y.id]=L);let z=L[C.id];z===void 0&&(z={},L[C.id]=z);let q=z[N];return q===void 0&&(q=d(c()),z[N]=q),q}function d(y){let C=[],k=[],N=[];for(let L=0;L<t;L++)C[L]=0,k[L]=0,N[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:k,attributeDivisors:N,object:y,attributes:{},index:null}}function p(y,C,k,N){let L=r.attributes,z=C.attributes,q=0,Y=k.getAttributes();for(let G in Y)if(Y[G].location>=0){let K=L[G],de=z[G];if(de===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(de=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(de=y.instanceColor)),K===void 0||K.attribute!==de||de&&K.data!==de.data)return!0;q++}return r.attributesNum!==q||r.index!==N}function x(y,C,k,N){let L={},z=C.attributes,q=0,Y=k.getAttributes();for(let G in Y)if(Y[G].location>=0){let K=z[G];K===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(K=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(K=y.instanceColor));let de={};de.attribute=K,K&&K.data&&(de.data=K.data),L[G]=de,q++}r.attributes=L,r.attributesNum=q,r.index=N}function g(){let y=r.newAttributes;for(let C=0,k=y.length;C<k;C++)y[C]=0}function m(y){f(y,0)}function f(y,C){let k=r.newAttributes,N=r.enabledAttributes,L=r.attributeDivisors;k[y]=1,N[y]===0&&(s.enableVertexAttribArray(y),N[y]=1),L[y]!==C&&(s.vertexAttribDivisor(y,C),L[y]=C)}function M(){let y=r.newAttributes,C=r.enabledAttributes;for(let k=0,N=C.length;k<N;k++)C[k]!==y[k]&&(s.disableVertexAttribArray(k),C[k]=0)}function v(y,C,k,N,L,z,q){q===!0?s.vertexAttribIPointer(y,C,k,L,z):s.vertexAttribPointer(y,C,k,N,L,z)}function w(y,C,k,N){g();let L=N.attributes,z=k.getAttributes(),q=C.defaultAttributeValues;for(let Y in z){let G=z[Y];if(G.location>=0){let Q=L[Y];if(Q===void 0&&(Y==="instanceMatrix"&&y.instanceMatrix&&(Q=y.instanceMatrix),Y==="instanceColor"&&y.instanceColor&&(Q=y.instanceColor)),Q!==void 0){let K=Q.normalized,de=Q.itemSize,Ce=e.get(Q);if(Ce===void 0)continue;let Ie=Ce.buffer,ke=Ce.type,De=Ce.bytesPerElement,B=ke===s.INT||ke===s.UNSIGNED_INT||Q.gpuType===Ra;if(Q.isInterleavedBufferAttribute){let W=Q.data,ie=W.stride,ve=Q.offset;if(W.isInstancedInterleavedBuffer){for(let xe=0;xe<G.locationSize;xe++)f(G.location+xe,W.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let xe=0;xe<G.locationSize;xe++)m(G.location+xe);s.bindBuffer(s.ARRAY_BUFFER,Ie);for(let xe=0;xe<G.locationSize;xe++)v(G.location+xe,de/G.locationSize,ke,K,ie*De,(ve+de/G.locationSize*xe)*De,B)}else{if(Q.isInstancedBufferAttribute){for(let W=0;W<G.locationSize;W++)f(G.location+W,Q.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let W=0;W<G.locationSize;W++)m(G.location+W);s.bindBuffer(s.ARRAY_BUFFER,Ie);for(let W=0;W<G.locationSize;W++)v(G.location+W,de/G.locationSize,ke,K,de*De,de/G.locationSize*W*De,B)}}else if(q!==void 0){let K=q[Y];if(K!==void 0)switch(K.length){case 2:s.vertexAttrib2fv(G.location,K);break;case 3:s.vertexAttrib3fv(G.location,K);break;case 4:s.vertexAttrib4fv(G.location,K);break;default:s.vertexAttrib1fv(G.location,K)}}}}M()}function E(){H();for(let y in n){let C=n[y];for(let k in C){let N=C[k];for(let L in N)u(N[L].object),delete N[L];delete C[k]}delete n[y]}}function A(y){if(n[y.id]===void 0)return;let C=n[y.id];for(let k in C){let N=C[k];for(let L in N)u(N[L].object),delete N[L];delete C[k]}delete n[y.id]}function P(y){for(let C in n){let k=n[C];if(k[y.id]===void 0)continue;let N=k[y.id];for(let L in N)u(N[L].object),delete N[L];delete k[y.id]}}function H(){S(),a=!0,r!==i&&(r=i,l(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:H,resetDefaultState:S,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfProgram:P,initAttributes:g,enableAttribute:m,disableUnusedAttributes:M}}function Y0(s,e,t){let n;function i(l){n=l}function r(l,u){s.drawArrays(n,l,u),t.update(u,n,1)}function a(l,u,h){h!==0&&(s.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function o(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let p=0;for(let x=0;x<h;x++)p+=u[x];t.update(p,n,1)}function c(l,u,h,d){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<l.length;x++)a(l[x],u[x],d[x]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,h);let x=0;for(let g=0;g<h;g++)x+=u[g]*d[g];t.update(x,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function K0(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(P){return!(P!==Vt&&n.convert(P)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){let H=P===Di&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==vn&&n.convert(P)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==jt&&!H)}function c(P){if(P==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Se("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),w=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=x>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:w,vertexTextures:E,maxSamples:A}}function J0(s){let e=this,t=null,n=0,i=!1,r=!1,a=new Mn,o=new Ge,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||n!==0||i;return i=d,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,p){let x=h.clippingPlanes,g=h.clipIntersection,m=h.clipShadows,f=s.get(h);if(!i||x===null||x.length===0||r&&!m)r?u(null):l();else{let M=r?0:n,v=M*4,w=f.clippingState||null;c.value=w,w=u(x,d,v,p);for(let E=0;E!==v;++E)w[E]=t[E];f.clippingState=w,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,p,x){let g=h!==null?h.length:0,m=null;if(g!==0){if(m=c.value,x!==!0||m===null){let f=p+g*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<f)&&(m=new Float32Array(f));for(let v=0,w=p;v!==g;++v,w+=4)a.copy(h[v]).applyMatrix4(M,o),a.normal.toArray(m,w),m[w+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function Z0(s){let e=new WeakMap;function t(a,o){return o===Aa?a.mapping=Ci:o===Ta&&(a.mapping=Pi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Aa||o===Ta)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new na(c.height);return l.fromEquirectangularTexture(s,a),e.set(a,l),a.addEventListener("dispose",i),t(l.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var li=4,au=[.125,.215,.35,.446,.526,.582],Ui=20,Q0=256,gr=new Ri,ou=new me,Ic=null,Dc=0,Lc=0,Oc=!1,em=new D,hi=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=em}=r;Ic=this._renderer.getRenderTarget(),Dc=this._renderer.getActiveCubeFace(),Lc=this._renderer.getActiveMipmapLevel(),Oc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Ic,Dc,Lc),this._renderer.xr.enabled=Oc,e.scissorTest=!1,ys(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ci||e.mapping===Pi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ic=this._renderer.getRenderTarget(),Dc=this._renderer.getActiveCubeFace(),Lc=this._renderer.getActiveMipmapLevel(),Oc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:It,minFilter:It,generateMipmaps:!1,type:Di,format:Vt,colorSpace:Dt,depthBuffer:!1},i=cu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cu(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=tm(r)),this._blurMaterial=im(r,e,t),this._ggxMaterial=nm(r,e,t)}return i}_compileMaterial(e){let t=new je(new wt,e);this._renderer.compile(t,gr)}_sceneToCubeUV(e,t,n,i,r){let c=new _t(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,p=h.toneMapping;h.getClearColor(ou),h.toneMapping=qn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new je(new ai,new Lt({name:"PMREM.Background",side:At,depthWrite:!1,depthTest:!1})));let g=this._backgroundBox,m=g.material,f=!1,M=e.background;M?M.isColor&&(m.color.copy(M),e.background=null,f=!0):(m.color.copy(ou),f=!0);for(let v=0;v<6;v++){let w=v%3;w===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[v],r.y,r.z)):w===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[v]));let E=this._cubeSize;ys(i,w*E,v>2?E:0,E,E),h.setRenderTarget(i),f&&h.render(g,c),h.render(e,c)}h.toneMapping=p,h.autoClear=d,e.background=M}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Ci||e.mapping===Pi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=hu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lu());let r=i?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;ys(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,gr)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodMeshes.length;for(let r=1;r<i;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let i=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let c=a.uniforms,l=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),h=Math.sqrt(l*l-u*u),d=.05+l*.95,p=h*d,{_lodMax:x}=this,g=this._sizeLods[n],m=3*g*(n>x-li?n-x+li:0),f=4*(this._cubeSize-g);c.envMap.value=e.texture,c.roughness.value=p,c.mipInt.value=x-t,ys(r,m,f,3*g,2*g),i.setRenderTarget(r),i.render(o,gr),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=x-n,ys(e,m,f,3*g,2*g),i.setRenderTarget(e),i.render(o,gr)}_blur(e,t,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Xe("blur direction must be either latitudinal or longitudinal!");let u=3,h=this._lodMeshes[i];h.material=l;let d=l.uniforms,p=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ui-1),g=r/x,m=isFinite(r)?1+Math.floor(u*g):Ui;m>Ui&&Se(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ui}`);let f=[],M=0;for(let P=0;P<Ui;++P){let H=P/g,S=Math.exp(-H*H/2);f.push(S),P===0?M+=S:P<m&&(M+=2*S)}for(let P=0;P<f.length;P++)f[P]=f[P]/M;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:v}=this;d.dTheta.value=x,d.mipInt.value=v-n;let w=this._sizeLods[i],E=3*w*(i>v-li?i-v+li:0),A=4*(this._cubeSize-w);ys(t,E,A,3*w,2*w),c.setRenderTarget(t),c.render(h,gr)}};function tm(s){let e=[],t=[],n=[],i=s,r=s-li+1+au.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);e.push(o);let c=1/o;a>s-li?c=au[a-s+li-1]:a===0&&(c=0),t.push(c);let l=1/(o-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,x=6,g=3,m=2,f=1,M=new Float32Array(g*x*p),v=new Float32Array(m*x*p),w=new Float32Array(f*x*p);for(let A=0;A<p;A++){let P=A%3*2/3-1,H=A>2?0:-1,S=[P,H,0,P+2/3,H,0,P+2/3,H+1,0,P,H,0,P+2/3,H+1,0,P,H+1,0];M.set(S,g*x*A),v.set(d,m*x*A);let y=[A,A,A,A,A,A];w.set(y,f*x*A)}let E=new wt;E.setAttribute("position",new vt(M,g)),E.setAttribute("uv",new vt(v,m)),E.setAttribute("faceIndex",new vt(w,f)),n.push(new je(E,null)),i>li&&i--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function cu(s,e,t){let n=new wn(s,e,t);return n.texture.mapping=ur,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ys(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function nm(s,e,t){return new Ct({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Q0,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:mo(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function im(s,e,t){let n=new Float32Array(Ui),i=new D(0,1,0);return new Ct({name:"SphericalGaussianBlur",defines:{n:Ui,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:mo(),fragmentShader:`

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
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function lu(){return new Ct({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mo(),fragmentShader:`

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
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function hu(){return new Ct({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function mo(){return`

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
	`}function sm(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Aa||c===Ta,u=c===Ci||c===Pi;if(l||u){let h=e.get(o),d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new hi(s)),h=l?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let p=o.image;return l&&p&&p.height>0||u&&p&&i(p)?(t===null&&(t=new hi(s)),h=l?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function i(o){let c=0,l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function rm(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&ss("WebGLRenderer: "+n+" extension not supported."),i}}}function am(s,e,t,n){let i={},r=new WeakMap;function a(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let x in d.attributes)e.remove(d.attributes[x]);d.removeEventListener("dispose",a),delete i[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(h,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,t.memory.geometries++),d}function c(h){let d=h.attributes;for(let p in d)e.update(d[p],s.ARRAY_BUFFER)}function l(h){let d=[],p=h.index,x=h.attributes.position,g=0;if(p!==null){let M=p.array;g=p.version;for(let v=0,w=M.length;v<w;v+=3){let E=M[v+0],A=M[v+1],P=M[v+2];d.push(E,A,A,P,P,E)}}else if(x!==void 0){let M=x.array;g=x.version;for(let v=0,w=M.length/3-1;v<w;v+=3){let E=v+0,A=v+1,P=v+2;d.push(E,A,A,P,P,E)}}else return;let m=new(wc(d)?Xs:Ws)(d,1);m.version=g;let f=r.get(h);f&&e.remove(f),r.set(h,m)}function u(h){let d=r.get(h);if(d){let p=h.index;p!==null&&d.version<p.version&&l(h)}else l(h);return r.get(h)}return{get:o,update:c,getWireframeAttribute:u}}function om(s,e,t){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,p){s.drawElements(n,p,r,d*a),t.update(p,n,1)}function l(d,p,x){x!==0&&(s.drawElementsInstanced(n,p,r,d*a,x),t.update(p,n,x))}function u(d,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,x);let m=0;for(let f=0;f<x;f++)m+=p[f];t.update(m,n,1)}function h(d,p,x,g){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)l(d[f]/a,p[f],g[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,g,0,x);let f=0;for(let M=0;M<x;M++)f+=p[M]*g[M];t.update(f,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function cm(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:Xe("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function lm(s,e,t){let n=new WeakMap,i=new et;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==h){let S=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],v=0;p===!0&&(v=1),x===!0&&(v=2),g===!0&&(v=3);let w=o.attributes.position.count*v,E=1;w>e.maxTextureSize&&(E=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let A=new Float32Array(w*E*4*h),P=new zs(A,w,E,h);P.type=jt,P.needsUpdate=!0;let H=v*4;for(let y=0;y<h;y++){let C=m[y],k=f[y],N=M[y],L=w*E*4*y;for(let z=0;z<C.count;z++){let q=z*H;p===!0&&(i.fromBufferAttribute(C,z),A[L+q+0]=i.x,A[L+q+1]=i.y,A[L+q+2]=i.z,A[L+q+3]=0),x===!0&&(i.fromBufferAttribute(k,z),A[L+q+4]=i.x,A[L+q+5]=i.y,A[L+q+6]=i.z,A[L+q+7]=0),g===!0&&(i.fromBufferAttribute(N,z),A[L+q+8]=i.x,A[L+q+9]=i.y,A[L+q+10]=i.z,A[L+q+11]=N.itemSize===4?i.w:1)}}d={count:h,texture:P,size:new qe(w,E)},n.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let p=0;for(let g=0;g<l.length;g++)p+=l[g];let x=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(s,"morphTargetBaseInfluence",x),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function hm(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(i.get(h)!==l&&(e.update(h),i.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return h}function a(){i=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var Cu=new St,uu=new er(1,1),Pu=new zs,Iu=new ea,Du=new $s,du=[],fu=[],pu=new Float32Array(16),mu=new Float32Array(9),xu=new Float32Array(4);function Ss(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=du[i];if(r===void 0&&(r=new Float32Array(i),du[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Tt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Et(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function xo(s,e){let t=fu[e];t===void 0&&(t=new Int32Array(e),fu[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function um(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function dm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;s.uniform2fv(this.addr,e),Et(t,e)}}function fm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tt(t,e))return;s.uniform3fv(this.addr,e),Et(t,e)}}function pm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;s.uniform4fv(this.addr,e),Et(t,e)}}function mm(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Et(t,e)}else{if(Tt(t,n))return;xu.set(n),s.uniformMatrix2fv(this.addr,!1,xu),Et(t,n)}}function xm(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Et(t,e)}else{if(Tt(t,n))return;mu.set(n),s.uniformMatrix3fv(this.addr,!1,mu),Et(t,n)}}function gm(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Et(t,e)}else{if(Tt(t,n))return;pu.set(n),s.uniformMatrix4fv(this.addr,!1,pu),Et(t,n)}}function bm(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function _m(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;s.uniform2iv(this.addr,e),Et(t,e)}}function vm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;s.uniform3iv(this.addr,e),Et(t,e)}}function ym(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;s.uniform4iv(this.addr,e),Et(t,e)}}function Mm(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Sm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;s.uniform2uiv(this.addr,e),Et(t,e)}}function wm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;s.uniform3uiv(this.addr,e),Et(t,e)}}function Am(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;s.uniform4uiv(this.addr,e),Et(t,e)}}function Tm(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(uu.compareFunction=Mc,r=uu):r=Cu,t.setTexture2D(e||r,i)}function Em(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Iu,i)}function Rm(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Du,i)}function Cm(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Pu,i)}function Pm(s){switch(s){case 5126:return um;case 35664:return dm;case 35665:return fm;case 35666:return pm;case 35674:return mm;case 35675:return xm;case 35676:return gm;case 5124:case 35670:return bm;case 35667:case 35671:return _m;case 35668:case 35672:return vm;case 35669:case 35673:return ym;case 5125:return Mm;case 36294:return Sm;case 36295:return wm;case 36296:return Am;case 35678:case 36198:case 36298:case 36306:case 35682:return Tm;case 35679:case 36299:case 36307:return Em;case 35680:case 36300:case 36308:case 36293:return Rm;case 36289:case 36303:case 36311:case 36292:return Cm}}function Im(s,e){s.uniform1fv(this.addr,e)}function Dm(s,e){let t=Ss(e,this.size,2);s.uniform2fv(this.addr,t)}function Lm(s,e){let t=Ss(e,this.size,3);s.uniform3fv(this.addr,t)}function Om(s,e){let t=Ss(e,this.size,4);s.uniform4fv(this.addr,t)}function Fm(s,e){let t=Ss(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Um(s,e){let t=Ss(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Nm(s,e){let t=Ss(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Bm(s,e){s.uniform1iv(this.addr,e)}function Hm(s,e){s.uniform2iv(this.addr,e)}function Gm(s,e){s.uniform3iv(this.addr,e)}function km(s,e){s.uniform4iv(this.addr,e)}function zm(s,e){s.uniform1uiv(this.addr,e)}function Vm(s,e){s.uniform2uiv(this.addr,e)}function Wm(s,e){s.uniform3uiv(this.addr,e)}function Xm(s,e){s.uniform4uiv(this.addr,e)}function qm(s,e,t){let n=this.cache,i=e.length,r=xo(t,i);Tt(n,r)||(s.uniform1iv(this.addr,r),Et(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Cu,r[a])}function $m(s,e,t){let n=this.cache,i=e.length,r=xo(t,i);Tt(n,r)||(s.uniform1iv(this.addr,r),Et(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Iu,r[a])}function jm(s,e,t){let n=this.cache,i=e.length,r=xo(t,i);Tt(n,r)||(s.uniform1iv(this.addr,r),Et(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Du,r[a])}function Ym(s,e,t){let n=this.cache,i=e.length,r=xo(t,i);Tt(n,r)||(s.uniform1iv(this.addr,r),Et(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Pu,r[a])}function Km(s){switch(s){case 5126:return Im;case 35664:return Dm;case 35665:return Lm;case 35666:return Om;case 35674:return Fm;case 35675:return Um;case 35676:return Nm;case 5124:case 35670:return Bm;case 35667:case 35671:return Hm;case 35668:case 35672:return Gm;case 35669:case 35673:return km;case 5125:return zm;case 36294:return Vm;case 36295:return Wm;case 36296:return Xm;case 35678:case 36198:case 36298:case 36306:case 35682:return qm;case 35679:case 36299:case 36307:return $m;case 35680:case 36300:case 36308:case 36293:return jm;case 36289:case 36303:case 36311:case 36292:return Ym}}var Uc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Pm(t.type)}},Nc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Km(t.type)}},Bc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},Fc=/(\w+)(\])?(\[|\.)?/g;function gu(s,e){s.seq.push(e),s.map[e.id]=e}function Jm(s,e,t){let n=s.name,i=n.length;for(Fc.lastIndex=0;;){let r=Fc.exec(n),a=Fc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){gu(t,l===void 0?new Uc(o,s,e):new Nc(o,s,e));break}else{let h=t.map[o];h===void 0&&(h=new Bc(o),gu(t,h)),t=h}}}var Ms=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);Jm(r,a,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function bu(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Zm=37297,Qm=0;function ex(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var _u=new Ge;function tx(s){Je._getMatrix(_u,Je.workingColorSpace,s);let e=`mat3( ${_u.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(s)){case Hs:return[e,"LinearTransferOETF"];case it:return[e,"sRGBTransferOETF"];default:return Se("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function vu(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+ex(s.getShaderSource(e),o)}else return r}function nx(s,e){let t=tx(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ix(s,e){let t;switch(e){case Nh:t="Linear";break;case Bh:t="Reinhard";break;case Hh:t="Cineon";break;case wa:t="ACESFilmic";break;case kh:t="AgX";break;case ms:t="Neutral";break;case Gh:t="Custom";break;default:Se("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var fo=new D;function sx(){Je.getLuminanceCoefficients(fo);let s=fo.x.toFixed(4),e=fo.y.toFixed(4),t=fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(br).join(`
`)}function ax(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ox(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function br(s){return s!==""}function yu(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Mu(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var cx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hc(s){return s.replace(cx,hx)}var lx=new Map;function hx(s,e){let t=We[e];if(t===void 0){let n=lx.get(e);if(n!==void 0)t=We[n],Se('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Hc(t)}var ux=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Su(s){return s.replace(ux,dx)}function dx(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function wu(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function fx(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===hc?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===ma?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Cn&&(e="SHADOWMAP_TYPE_VSM"),e}function px(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ci:case Pi:e="ENVMAP_TYPE_CUBE";break;case ur:e="ENVMAP_TYPE_CUBE_UV";break}return e}function mx(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Pi:e="ENVMAP_MODE_REFRACTION";break}return e}function xx(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Sa:e="ENVMAP_BLENDING_MULTIPLY";break;case Fh:e="ENVMAP_BLENDING_MIX";break;case Uh:e="ENVMAP_BLENDING_ADD";break}return e}function gx(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function bx(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=fx(t),l=px(t),u=mx(t),h=xx(t),d=gx(t),p=rx(t),x=ax(r),g=i.createProgram(),m,f,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(br).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(br).join(`
`),f.length>0&&(f+=`
`)):(m=[wu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(br).join(`
`),f=[wu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qn?"#define TONE_MAPPING":"",t.toneMapping!==qn?We.tonemapping_pars_fragment:"",t.toneMapping!==qn?ix("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,nx("linearToOutputTexel",t.outputColorSpace),sx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(br).join(`
`)),a=Hc(a),a=yu(a,t),a=Mu(a,t),o=Hc(o),o=yu(o,t),o=Mu(o,t),a=Su(a),o=Su(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Sc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=M+m+a,w=M+f+o,E=bu(i,i.VERTEX_SHADER,v),A=bu(i,i.FRAGMENT_SHADER,w);i.attachShader(g,E),i.attachShader(g,A),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function P(C){if(s.debug.checkShaderErrors){let k=i.getProgramInfoLog(g)||"",N=i.getShaderInfoLog(E)||"",L=i.getShaderInfoLog(A)||"",z=k.trim(),q=N.trim(),Y=L.trim(),G=!0,Q=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,E,A);else{let K=vu(i,E,"vertex"),de=vu(i,A,"fragment");Xe("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+z+`
`+K+`
`+de)}else z!==""?Se("WebGLProgram: Program Info Log:",z):(q===""||Y==="")&&(Q=!1);Q&&(C.diagnostics={runnable:G,programLog:z,vertexShader:{log:q,prefix:m},fragmentShader:{log:Y,prefix:f}})}i.deleteShader(E),i.deleteShader(A),H=new Ms(i,g),S=ox(i,g)}let H;this.getUniforms=function(){return H===void 0&&P(this),H};let S;this.getAttributes=function(){return S===void 0&&P(this),S};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(g,Zm)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Qm++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=A,this}var _x=0,Gc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new kc(e),t.set(e,n)),n}},kc=class{constructor(e){this.id=_x++,this.code=e,this.usedTimes=0}};function vx(s,e,t,n,i,r,a){let o=new Vs,c=new Gc,l=new Set,u=[],h=i.logarithmicDepthBuffer,d=i.vertexTextures,p=i.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,y,C,k,N){let L=k.fog,z=N.geometry,q=S.isMeshStandardMaterial?k.environment:null,Y=(S.isMeshStandardMaterial?t:e).get(S.envMap||q),G=Y&&Y.mapping===ur?Y.image.height:null,Q=x[S.type];S.precision!==null&&(p=i.getMaxPrecision(S.precision),p!==S.precision&&Se("WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let K=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,de=K!==void 0?K.length:0,Ce=0;z.morphAttributes.position!==void 0&&(Ce=1),z.morphAttributes.normal!==void 0&&(Ce=2),z.morphAttributes.color!==void 0&&(Ce=3);let Ie,ke,De,B;if(Q){let st=In[Q];Ie=st.vertexShader,ke=st.fragmentShader}else Ie=S.vertexShader,ke=S.fragmentShader,c.update(S),De=c.getVertexShaderID(S),B=c.getFragmentShaderID(S);let W=s.getRenderTarget(),ie=s.state.buffers.depth.getReversed(),ve=N.isInstancedMesh===!0,xe=N.isBatchedMesh===!0,ze=!!S.map,at=!!S.matcap,Oe=!!Y,tt=!!S.aoMap,R=!!S.lightMap,Ne=!!S.bumpMap,Be=!!S.normalMap,Ze=!!S.displacementMap,he=!!S.emissiveMap,lt=!!S.metalnessMap,we=!!S.roughnessMap,Le=S.anisotropy>0,T=S.clearcoat>0,b=S.dispersion>0,U=S.iridescence>0,j=S.sheen>0,Z=S.transmission>0,$=Le&&!!S.anisotropyMap,ye=T&&!!S.clearcoatMap,te=T&&!!S.clearcoatNormalMap,Me=T&&!!S.clearcoatRoughnessMap,ge=U&&!!S.iridescenceMap,ee=U&&!!S.iridescenceThicknessMap,se=j&&!!S.sheenColorMap,Ee=j&&!!S.sheenRoughnessMap,Ae=!!S.specularMap,fe=!!S.specularColorMap,Ue=!!S.specularIntensityMap,I=Z&&!!S.transmissionMap,le=Z&&!!S.thicknessMap,ae=!!S.gradientMap,oe=!!S.alphaMap,ne=S.alphaTest>0,J=!!S.alphaHash,be=!!S.extensions,He=qn;S.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(He=s.toneMapping);let ht={shaderID:Q,shaderType:S.type,shaderName:S.name,vertexShader:Ie,fragmentShader:ke,defines:S.defines,customVertexShaderID:De,customFragmentShaderID:B,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:xe,batchingColor:xe&&N._colorsTexture!==null,instancing:ve,instancingColor:ve&&N.instanceColor!==null,instancingMorph:ve&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:W===null?s.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:Dt,alphaToCoverage:!!S.alphaToCoverage,map:ze,matcap:at,envMap:Oe,envMapMode:Oe&&Y.mapping,envMapCubeUVHeight:G,aoMap:tt,lightMap:R,bumpMap:Ne,normalMap:Be,displacementMap:d&&Ze,emissiveMap:he,normalMapObjectSpace:Be&&S.normalMapType===qh,normalMapTangentSpace:Be&&S.normalMapType===ho,metalnessMap:lt,roughnessMap:we,anisotropy:Le,anisotropyMap:$,clearcoat:T,clearcoatMap:ye,clearcoatNormalMap:te,clearcoatRoughnessMap:Me,dispersion:b,iridescence:U,iridescenceMap:ge,iridescenceThicknessMap:ee,sheen:j,sheenColorMap:se,sheenRoughnessMap:Ee,specularMap:Ae,specularColorMap:fe,specularIntensityMap:Ue,transmission:Z,transmissionMap:I,thicknessMap:le,gradientMap:ae,opaque:S.transparent===!1&&S.blending===_i&&S.alphaToCoverage===!1,alphaMap:oe,alphaTest:ne,alphaHash:J,combine:S.combine,mapUv:ze&&g(S.map.channel),aoMapUv:tt&&g(S.aoMap.channel),lightMapUv:R&&g(S.lightMap.channel),bumpMapUv:Ne&&g(S.bumpMap.channel),normalMapUv:Be&&g(S.normalMap.channel),displacementMapUv:Ze&&g(S.displacementMap.channel),emissiveMapUv:he&&g(S.emissiveMap.channel),metalnessMapUv:lt&&g(S.metalnessMap.channel),roughnessMapUv:we&&g(S.roughnessMap.channel),anisotropyMapUv:$&&g(S.anisotropyMap.channel),clearcoatMapUv:ye&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:te&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:se&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&g(S.sheenRoughnessMap.channel),specularMapUv:Ae&&g(S.specularMap.channel),specularColorMapUv:fe&&g(S.specularColorMap.channel),specularIntensityMapUv:Ue&&g(S.specularIntensityMap.channel),transmissionMapUv:I&&g(S.transmissionMap.channel),thicknessMapUv:le&&g(S.thicknessMap.channel),alphaMapUv:oe&&g(S.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Be||Le),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!z.attributes.uv&&(ze||oe),fog:!!L,useFog:S.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ie,skinning:N.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:Ce,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:He,decodeVideoTexture:ze&&S.map.isVideoTexture===!0&&Je.getTransfer(S.map.colorSpace)===it,decodeVideoTextureEmissive:he&&S.emissiveMap.isVideoTexture===!0&&Je.getTransfer(S.emissiveMap.colorSpace)===it,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===yt,flipSided:S.side===At,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:be&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&S.extensions.multiDraw===!0||xe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ht.vertexUv1s=l.has(1),ht.vertexUv2s=l.has(2),ht.vertexUv3s=l.has(3),l.clear(),ht}function f(S){let y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(let C in S.defines)y.push(C),y.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(M(y,S),v(y,S),y.push(s.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function M(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function v(S,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),S.push(o.mask)}function w(S){let y=x[S.type],C;if(y){let k=In[y];C=iu.clone(k.uniforms)}else C=S.uniforms;return C}function E(S,y){let C;for(let k=0,N=u.length;k<N;k++){let L=u[k];if(L.cacheKey===y){C=L,++C.usedTimes;break}}return C===void 0&&(C=new bx(s,y,S,r),u.push(C)),C}function A(S){if(--S.usedTimes===0){let y=u.indexOf(S);u[y]=u[u.length-1],u.pop(),S.destroy()}}function P(S){c.remove(S)}function H(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:w,acquireProgram:E,releaseProgram:A,releaseShaderCache:P,programs:u,dispose:H}}function yx(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Mx(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Au(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Tu(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(h,d,p,x,g,m){let f=s[e];return f===void 0?(f={id:h.id,object:h,geometry:d,material:p,groupOrder:x,renderOrder:h.renderOrder,z:g,group:m},s[e]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=p,f.groupOrder=x,f.renderOrder=h.renderOrder,f.z=g,f.group=m),e++,f}function o(h,d,p,x,g,m){let f=a(h,d,p,x,g,m);p.transmission>0?n.push(f):p.transparent===!0?i.push(f):t.push(f)}function c(h,d,p,x,g,m){let f=a(h,d,p,x,g,m);p.transmission>0?n.unshift(f):p.transparent===!0?i.unshift(f):t.unshift(f)}function l(h,d){t.length>1&&t.sort(h||Mx),n.length>1&&n.sort(d||Au),i.length>1&&i.sort(d||Au)}function u(){for(let h=e,d=s.length;h<d;h++){let p=s[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:u,sort:l}}function Sx(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new Tu,s.set(n,[a])):i>=r.length?(a=new Tu,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function wx(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new me};break;case"SpotLight":t={position:new D,direction:new D,color:new me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new me,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new me,groundColor:new me};break;case"RectAreaLight":t={color:new me,position:new D,halfWidth:new D,halfHeight:new D};break}return s[e.id]=t,t}}}function Ax(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Tx=0;function Ex(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Rx(s){let e=new wx,t=Ax(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);let i=new D,r=new Ve,a=new Ve;function o(l){let u=0,h=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,x=0,g=0,m=0,f=0,M=0,v=0,w=0,E=0,A=0,P=0;l.sort(Ex);for(let S=0,y=l.length;S<y;S++){let C=l[S],k=C.color,N=C.intensity,L=C.distance,z=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=k.r*N,h+=k.g*N,d+=k.b*N;else if(C.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(C.sh.coefficients[q],N);P++}else if(C.isDirectionalLight){let q=e.get(C);if(q.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Y=C.shadow,G=t.get(C);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,n.directionalShadow[p]=G,n.directionalShadowMap[p]=z,n.directionalShadowMatrix[p]=C.shadow.matrix,M++}n.directional[p]=q,p++}else if(C.isSpotLight){let q=e.get(C);q.position.setFromMatrixPosition(C.matrixWorld),q.color.copy(k).multiplyScalar(N),q.distance=L,q.coneCos=Math.cos(C.angle),q.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),q.decay=C.decay,n.spot[g]=q;let Y=C.shadow;if(C.map&&(n.spotLightMap[E]=C.map,E++,Y.updateMatrices(C),C.castShadow&&A++),n.spotLightMatrix[g]=Y.matrix,C.castShadow){let G=t.get(C);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,n.spotShadow[g]=G,n.spotShadowMap[g]=z,w++}g++}else if(C.isRectAreaLight){let q=e.get(C);q.color.copy(k).multiplyScalar(N),q.halfWidth.set(C.width*.5,0,0),q.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=q,m++}else if(C.isPointLight){let q=e.get(C);if(q.color.copy(C.color).multiplyScalar(C.intensity),q.distance=C.distance,q.decay=C.decay,C.castShadow){let Y=C.shadow,G=t.get(C);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,G.shadowCameraNear=Y.camera.near,G.shadowCameraFar=Y.camera.far,n.pointShadow[x]=G,n.pointShadowMap[x]=z,n.pointShadowMatrix[x]=C.shadow.matrix,v++}n.point[x]=q,x++}else if(C.isHemisphereLight){let q=e.get(C);q.skyColor.copy(C.color).multiplyScalar(N),q.groundColor.copy(C.groundColor).multiplyScalar(N),n.hemi[f]=q,f++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ce.LTC_FLOAT_1,n.rectAreaLTC2=ce.LTC_FLOAT_2):(n.rectAreaLTC1=ce.LTC_HALF_1,n.rectAreaLTC2=ce.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let H=n.hash;(H.directionalLength!==p||H.pointLength!==x||H.spotLength!==g||H.rectAreaLength!==m||H.hemiLength!==f||H.numDirectionalShadows!==M||H.numPointShadows!==v||H.numSpotShadows!==w||H.numSpotMaps!==E||H.numLightProbes!==P)&&(n.directional.length=p,n.spot.length=g,n.rectArea.length=m,n.point.length=x,n.hemi.length=f,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=w,n.spotShadowMap.length=w,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=w+E-A,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=P,H.directionalLength=p,H.pointLength=x,H.spotLength=g,H.rectAreaLength=m,H.hemiLength=f,H.numDirectionalShadows=M,H.numPointShadows=v,H.numSpotShadows=w,H.numSpotMaps=E,H.numLightProbes=P,n.version=Tx++)}function c(l,u){let h=0,d=0,p=0,x=0,g=0,m=u.matrixWorldInverse;for(let f=0,M=l.length;f<M;f++){let v=l[f];if(v.isDirectionalLight){let w=n.directional[h];w.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(m),h++}else if(v.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let w=n.hemi[g];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:n}}function Eu(s){let e=new Rx(s),t=[],n=[];function i(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Cx(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new Eu(s),e.set(i,[o])):r>=a.length?(o=new Eu(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Px=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ix=`uniform sampler2D shadow_pass;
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
}`;function Dx(s,e,t){let n=new hs,i=new qe,r=new qe,a=new et,o=new ra({depthPacking:Xh}),c=new aa,l={},u=t.maxTextureSize,h={[gn]:At,[At]:gn,[yt]:yt},d=new Ct({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:Px,fragmentShader:Ix}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let x=new wt;x.setAttribute("position",new vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new je(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hc;let f=this.type;this.render=function(A,P,H){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let S=s.getRenderTarget(),y=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),k=s.state;k.setBlending(Pn),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let N=f!==Cn&&this.type===Cn,L=f===Cn&&this.type!==Cn;for(let z=0,q=A.length;z<q;z++){let Y=A[z],G=Y.shadow;if(G===void 0){Se("WebGLShadowMap:",Y,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let Q=G.getFrameExtents();if(i.multiply(Q),r.copy(G.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/Q.x),i.x=r.x*Q.x,G.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/Q.y),i.y=r.y*Q.y,G.mapSize.y=r.y)),G.map===null||N===!0||L===!0){let de=this.type!==Cn?{minFilter:Mt,magFilter:Mt}:{};G.map!==null&&G.map.dispose(),G.map=new wn(i.x,i.y,de),G.map.texture.name=Y.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();let K=G.getViewportCount();for(let de=0;de<K;de++){let Ce=G.getViewport(de);a.set(r.x*Ce.x,r.y*Ce.y,r.x*Ce.z,r.y*Ce.w),k.viewport(a),G.updateMatrices(Y,de),n=G.getFrustum(),w(P,H,G.camera,Y,this.type)}G.isPointLightShadow!==!0&&this.type===Cn&&M(G,H),G.needsUpdate=!1}f=this.type,m.needsUpdate=!1,s.setRenderTarget(S,y,C)};function M(A,P){let H=e.update(g);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new wn(i.x,i.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(P,null,H,d,g,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(P,null,H,p,g,null)}function v(A,P,H,S){let y=null,C=H.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)y=C;else if(y=H.isPointLight===!0?c:o,s.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let k=y.uuid,N=P.uuid,L=l[k];L===void 0&&(L={},l[k]=L);let z=L[N];z===void 0&&(z=y.clone(),L[N]=z,P.addEventListener("dispose",E)),y=z}if(y.visible=P.visible,y.wireframe=P.wireframe,S===Cn?y.side=P.shadowSide!==null?P.shadowSide:P.side:y.side=P.shadowSide!==null?P.shadowSide:h[P.side],y.alphaMap=P.alphaMap,y.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,y.map=P.map,y.clipShadows=P.clipShadows,y.clippingPlanes=P.clippingPlanes,y.clipIntersection=P.clipIntersection,y.displacementMap=P.displacementMap,y.displacementScale=P.displacementScale,y.displacementBias=P.displacementBias,y.wireframeLinewidth=P.wireframeLinewidth,y.linewidth=P.linewidth,H.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let k=s.properties.get(y);k.light=H}return y}function w(A,P,H,S,y){if(A.visible===!1)return;if(A.layers.test(P.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===Cn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,A.matrixWorld);let N=e.update(A),L=A.material;if(Array.isArray(L)){let z=N.groups;for(let q=0,Y=z.length;q<Y;q++){let G=z[q],Q=L[G.materialIndex];if(Q&&Q.visible){let K=v(A,Q,S,y);A.onBeforeShadow(s,A,P,H,N,K,G),s.renderBufferDirect(H,null,N,K,A,G),A.onAfterShadow(s,A,P,H,N,K,G)}}}else if(L.visible){let z=v(A,L,S,y);A.onBeforeShadow(s,A,P,H,N,z,null),s.renderBufferDirect(H,null,N,z,A,null),A.onAfterShadow(s,A,P,H,N,z,null)}}let k=A.children;for(let N=0,L=k.length;N<L;N++)w(k[N],P,H,S,y)}function E(A){A.target.removeEventListener("dispose",E);for(let H in l){let S=l[H],y=A.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}var Lx={[xa]:ga,[ba]:ya,[_a]:Ma,[vi]:va,[ga]:xa,[ya]:ba,[Ma]:_a,[va]:vi};function Ox(s,e){function t(){let I=!1,le=new et,ae=null,oe=new et(0,0,0,0);return{setMask:function(ne){ae!==ne&&!I&&(s.colorMask(ne,ne,ne,ne),ae=ne)},setLocked:function(ne){I=ne},setClear:function(ne,J,be,He,ht){ht===!0&&(ne*=He,J*=He,be*=He),le.set(ne,J,be,He),oe.equals(le)===!1&&(s.clearColor(ne,J,be,He),oe.copy(le))},reset:function(){I=!1,ae=null,oe.set(-1,0,0,0)}}}function n(){let I=!1,le=!1,ae=null,oe=null,ne=null;return{setReversed:function(J){if(le!==J){let be=e.get("EXT_clip_control");J?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),le=J;let He=ne;ne=null,this.setClear(He)}},getReversed:function(){return le},setTest:function(J){J?W(s.DEPTH_TEST):ie(s.DEPTH_TEST)},setMask:function(J){ae!==J&&!I&&(s.depthMask(J),ae=J)},setFunc:function(J){if(le&&(J=Lx[J]),oe!==J){switch(J){case xa:s.depthFunc(s.NEVER);break;case ga:s.depthFunc(s.ALWAYS);break;case ba:s.depthFunc(s.LESS);break;case vi:s.depthFunc(s.LEQUAL);break;case _a:s.depthFunc(s.EQUAL);break;case va:s.depthFunc(s.GEQUAL);break;case ya:s.depthFunc(s.GREATER);break;case Ma:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}oe=J}},setLocked:function(J){I=J},setClear:function(J){ne!==J&&(le&&(J=1-J),s.clearDepth(J),ne=J)},reset:function(){I=!1,ae=null,oe=null,ne=null,le=!1}}}function i(){let I=!1,le=null,ae=null,oe=null,ne=null,J=null,be=null,He=null,ht=null;return{setTest:function(st){I||(st?W(s.STENCIL_TEST):ie(s.STENCIL_TEST))},setMask:function(st){le!==st&&!I&&(s.stencilMask(st),le=st)},setFunc:function(st,yn,hn){(ae!==st||oe!==yn||ne!==hn)&&(s.stencilFunc(st,yn,hn),ae=st,oe=yn,ne=hn)},setOp:function(st,yn,hn){(J!==st||be!==yn||He!==hn)&&(s.stencilOp(st,yn,hn),J=st,be=yn,He=hn)},setLocked:function(st){I=st},setClear:function(st){ht!==st&&(s.clearStencil(st),ht=st)},reset:function(){I=!1,le=null,ae=null,oe=null,ne=null,J=null,be=null,He=null,ht=null}}}let r=new t,a=new n,o=new i,c=new WeakMap,l=new WeakMap,u={},h={},d=new WeakMap,p=[],x=null,g=!1,m=null,f=null,M=null,v=null,w=null,E=null,A=null,P=new me(0,0,0),H=0,S=!1,y=null,C=null,k=null,N=null,L=null,z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,Y=0,G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(G)[1]),q=Y>=1):G.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),q=Y>=2);let Q=null,K={},de=s.getParameter(s.SCISSOR_BOX),Ce=s.getParameter(s.VIEWPORT),Ie=new et().fromArray(de),ke=new et().fromArray(Ce);function De(I,le,ae,oe){let ne=new Uint8Array(4),J=s.createTexture();s.bindTexture(I,J),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let be=0;be<ae;be++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(le,0,s.RGBA,1,1,oe,0,s.RGBA,s.UNSIGNED_BYTE,ne):s.texImage2D(le+be,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ne);return J}let B={};B[s.TEXTURE_2D]=De(s.TEXTURE_2D,s.TEXTURE_2D,1),B[s.TEXTURE_CUBE_MAP]=De(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[s.TEXTURE_2D_ARRAY]=De(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),B[s.TEXTURE_3D]=De(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),W(s.DEPTH_TEST),a.setFunc(vi),Ne(!1),Be(lc),W(s.CULL_FACE),tt(Pn);function W(I){u[I]!==!0&&(s.enable(I),u[I]=!0)}function ie(I){u[I]!==!1&&(s.disable(I),u[I]=!1)}function ve(I,le){return h[I]!==le?(s.bindFramebuffer(I,le),h[I]=le,I===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=le),I===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=le),!0):!1}function xe(I,le){let ae=p,oe=!1;if(I){ae=d.get(le),ae===void 0&&(ae=[],d.set(le,ae));let ne=I.textures;if(ae.length!==ne.length||ae[0]!==s.COLOR_ATTACHMENT0){for(let J=0,be=ne.length;J<be;J++)ae[J]=s.COLOR_ATTACHMENT0+J;ae.length=ne.length,oe=!0}}else ae[0]!==s.BACK&&(ae[0]=s.BACK,oe=!0);oe&&s.drawBuffers(ae)}function ze(I){return x!==I?(s.useProgram(I),x=I,!0):!1}let at={[si]:s.FUNC_ADD,[bh]:s.FUNC_SUBTRACT,[_h]:s.FUNC_REVERSE_SUBTRACT};at[vh]=s.MIN,at[yh]=s.MAX;let Oe={[Mh]:s.ZERO,[Sh]:s.ONE,[wh]:s.SRC_COLOR,[Yr]:s.SRC_ALPHA,[Ph]:s.SRC_ALPHA_SATURATE,[Rh]:s.DST_COLOR,[Th]:s.DST_ALPHA,[Ah]:s.ONE_MINUS_SRC_COLOR,[Kr]:s.ONE_MINUS_SRC_ALPHA,[Ch]:s.ONE_MINUS_DST_COLOR,[Eh]:s.ONE_MINUS_DST_ALPHA,[Ih]:s.CONSTANT_COLOR,[Dh]:s.ONE_MINUS_CONSTANT_COLOR,[Lh]:s.CONSTANT_ALPHA,[Oh]:s.ONE_MINUS_CONSTANT_ALPHA};function tt(I,le,ae,oe,ne,J,be,He,ht,st){if(I===Pn){g===!0&&(ie(s.BLEND),g=!1);return}if(g===!1&&(W(s.BLEND),g=!0),I!==gh){if(I!==m||st!==S){if((f!==si||w!==si)&&(s.blendEquation(s.FUNC_ADD),f=si,w=si),st)switch(I){case _i:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case uc:s.blendFunc(s.ONE,s.ONE);break;case dc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case fc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Xe("WebGLState: Invalid blending: ",I);break}else switch(I){case _i:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case uc:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case dc:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fc:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",I);break}M=null,v=null,E=null,A=null,P.set(0,0,0),H=0,m=I,S=st}return}ne=ne||le,J=J||ae,be=be||oe,(le!==f||ne!==w)&&(s.blendEquationSeparate(at[le],at[ne]),f=le,w=ne),(ae!==M||oe!==v||J!==E||be!==A)&&(s.blendFuncSeparate(Oe[ae],Oe[oe],Oe[J],Oe[be]),M=ae,v=oe,E=J,A=be),(He.equals(P)===!1||ht!==H)&&(s.blendColor(He.r,He.g,He.b,ht),P.copy(He),H=ht),m=I,S=!1}function R(I,le){I.side===yt?ie(s.CULL_FACE):W(s.CULL_FACE);let ae=I.side===At;le&&(ae=!ae),Ne(ae),I.blending===_i&&I.transparent===!1?tt(Pn):tt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let oe=I.stencilWrite;o.setTest(oe),oe&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),he(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?W(s.SAMPLE_ALPHA_TO_COVERAGE):ie(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(I){y!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),y=I)}function Be(I){I!==mh?(W(s.CULL_FACE),I!==C&&(I===lc?s.cullFace(s.BACK):I===xh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ie(s.CULL_FACE),C=I}function Ze(I){I!==k&&(q&&s.lineWidth(I),k=I)}function he(I,le,ae){I?(W(s.POLYGON_OFFSET_FILL),(N!==le||L!==ae)&&(s.polygonOffset(le,ae),N=le,L=ae)):ie(s.POLYGON_OFFSET_FILL)}function lt(I){I?W(s.SCISSOR_TEST):ie(s.SCISSOR_TEST)}function we(I){I===void 0&&(I=s.TEXTURE0+z-1),Q!==I&&(s.activeTexture(I),Q=I)}function Le(I,le,ae){ae===void 0&&(Q===null?ae=s.TEXTURE0+z-1:ae=Q);let oe=K[ae];oe===void 0&&(oe={type:void 0,texture:void 0},K[ae]=oe),(oe.type!==I||oe.texture!==le)&&(Q!==ae&&(s.activeTexture(ae),Q=ae),s.bindTexture(I,le||B[I]),oe.type=I,oe.texture=le)}function T(){let I=K[Q];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function b(){try{s.compressedTexImage2D(...arguments)}catch(I){I("WebGLState:",I)}}function U(){try{s.compressedTexImage3D(...arguments)}catch(I){I("WebGLState:",I)}}function j(){try{s.texSubImage2D(...arguments)}catch(I){I("WebGLState:",I)}}function Z(){try{s.texSubImage3D(...arguments)}catch(I){I("WebGLState:",I)}}function $(){try{s.compressedTexSubImage2D(...arguments)}catch(I){I("WebGLState:",I)}}function ye(){try{s.compressedTexSubImage3D(...arguments)}catch(I){I("WebGLState:",I)}}function te(){try{s.texStorage2D(...arguments)}catch(I){I("WebGLState:",I)}}function Me(){try{s.texStorage3D(...arguments)}catch(I){I("WebGLState:",I)}}function ge(){try{s.texImage2D(...arguments)}catch(I){I("WebGLState:",I)}}function ee(){try{s.texImage3D(...arguments)}catch(I){I("WebGLState:",I)}}function se(I){Ie.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),Ie.copy(I))}function Ee(I){ke.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),ke.copy(I))}function Ae(I,le){let ae=l.get(le);ae===void 0&&(ae=new WeakMap,l.set(le,ae));let oe=ae.get(I);oe===void 0&&(oe=s.getUniformBlockIndex(le,I.name),ae.set(I,oe))}function fe(I,le){let oe=l.get(le).get(I);c.get(le)!==oe&&(s.uniformBlockBinding(le,oe,I.__bindingPointIndex),c.set(le,oe))}function Ue(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},Q=null,K={},h={},d=new WeakMap,p=[],x=null,g=!1,m=null,f=null,M=null,v=null,w=null,E=null,A=null,P=new me(0,0,0),H=0,S=!1,y=null,C=null,k=null,N=null,L=null,Ie.set(0,0,s.canvas.width,s.canvas.height),ke.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:W,disable:ie,bindFramebuffer:ve,drawBuffers:xe,useProgram:ze,setBlending:tt,setMaterial:R,setFlipSided:Ne,setCullFace:Be,setLineWidth:Ze,setPolygonOffset:he,setScissorTest:lt,activeTexture:we,bindTexture:Le,unbindTexture:T,compressedTexImage2D:b,compressedTexImage3D:U,texImage2D:ge,texImage3D:ee,updateUBOMapping:Ae,uniformBlockBinding:fe,texStorage2D:te,texStorage3D:Me,texSubImage2D:j,texSubImage3D:Z,compressedTexSubImage2D:$,compressedTexSubImage3D:ye,scissor:se,viewport:Ee,reset:Ue}}function Fx(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new qe,u=new WeakMap,h,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(T,b){return p?new OffscreenCanvas(T,b):ns("canvas")}function g(T,b,U){let j=1,Z=Le(T);if((Z.width>U||Z.height>U)&&(j=U/Math.max(Z.width,Z.height)),j<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let $=Math.floor(j*Z.width),ye=Math.floor(j*Z.height);h===void 0&&(h=x($,ye));let te=b?x($,ye):h;return te.width=$,te.height=ye,te.getContext("2d").drawImage(T,0,0,$,ye),Se("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+$+"x"+ye+")."),te}else return"data"in T&&Se("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),T;return T}function m(T){return T.generateMipmaps}function f(T){s.generateMipmap(T)}function M(T){return T.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?s.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(T,b,U,j,Z=!1){if(T!==null){if(s[T]!==void 0)return s[T];Se("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let $=b;if(b===s.RED&&(U===s.FLOAT&&($=s.R32F),U===s.HALF_FLOAT&&($=s.R16F),U===s.UNSIGNED_BYTE&&($=s.R8)),b===s.RED_INTEGER&&(U===s.UNSIGNED_BYTE&&($=s.R8UI),U===s.UNSIGNED_SHORT&&($=s.R16UI),U===s.UNSIGNED_INT&&($=s.R32UI),U===s.BYTE&&($=s.R8I),U===s.SHORT&&($=s.R16I),U===s.INT&&($=s.R32I)),b===s.RG&&(U===s.FLOAT&&($=s.RG32F),U===s.HALF_FLOAT&&($=s.RG16F),U===s.UNSIGNED_BYTE&&($=s.RG8)),b===s.RG_INTEGER&&(U===s.UNSIGNED_BYTE&&($=s.RG8UI),U===s.UNSIGNED_SHORT&&($=s.RG16UI),U===s.UNSIGNED_INT&&($=s.RG32UI),U===s.BYTE&&($=s.RG8I),U===s.SHORT&&($=s.RG16I),U===s.INT&&($=s.RG32I)),b===s.RGB_INTEGER&&(U===s.UNSIGNED_BYTE&&($=s.RGB8UI),U===s.UNSIGNED_SHORT&&($=s.RGB16UI),U===s.UNSIGNED_INT&&($=s.RGB32UI),U===s.BYTE&&($=s.RGB8I),U===s.SHORT&&($=s.RGB16I),U===s.INT&&($=s.RGB32I)),b===s.RGBA_INTEGER&&(U===s.UNSIGNED_BYTE&&($=s.RGBA8UI),U===s.UNSIGNED_SHORT&&($=s.RGBA16UI),U===s.UNSIGNED_INT&&($=s.RGBA32UI),U===s.BYTE&&($=s.RGBA8I),U===s.SHORT&&($=s.RGBA16I),U===s.INT&&($=s.RGBA32I)),b===s.RGB&&(U===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),U===s.UNSIGNED_INT_10F_11F_11F_REV&&($=s.R11F_G11F_B10F)),b===s.RGBA){let ye=Z?Hs:Je.getTransfer(j);U===s.FLOAT&&($=s.RGBA32F),U===s.HALF_FLOAT&&($=s.RGBA16F),U===s.UNSIGNED_BYTE&&($=ye===it?s.SRGB8_ALPHA8:s.RGBA8),U===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),U===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function w(T,b){let U;return T?b===null||b===ci||b===bs?U=s.DEPTH24_STENCIL8:b===jt?U=s.DEPTH32F_STENCIL8:b===gs&&(U=s.DEPTH24_STENCIL8,Se("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ci||b===bs?U=s.DEPTH_COMPONENT24:b===jt?U=s.DEPTH_COMPONENT32F:b===gs&&(U=s.DEPTH_COMPONENT16),U}function E(T,b){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==Mt&&T.minFilter!==It?Math.log2(Math.max(b.width,b.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?b.mipmaps.length:1}function A(T){let b=T.target;b.removeEventListener("dispose",A),H(b),b.isVideoTexture&&u.delete(b)}function P(T){let b=T.target;b.removeEventListener("dispose",P),y(b)}function H(T){let b=n.get(T);if(b.__webglInit===void 0)return;let U=T.source,j=d.get(U);if(j){let Z=j[b.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&S(T),Object.keys(j).length===0&&d.delete(U)}n.remove(T)}function S(T){let b=n.get(T);s.deleteTexture(b.__webglTexture);let U=T.source,j=d.get(U);delete j[b.__cacheKey],a.memory.textures--}function y(T){let b=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let Z=0;Z<b.__webglFramebuffer[j].length;Z++)s.deleteFramebuffer(b.__webglFramebuffer[j][Z]);else s.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)s.deleteFramebuffer(b.__webglFramebuffer[j]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let U=T.textures;for(let j=0,Z=U.length;j<Z;j++){let $=n.get(U[j]);$.__webglTexture&&(s.deleteTexture($.__webglTexture),a.memory.textures--),n.remove(U[j])}n.remove(T)}let C=0;function k(){C=0}function N(){let T=C;return T>=i.maxTextures&&Se("WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+i.maxTextures),C+=1,T}function L(T){let b=[];return b.push(T.wrapS),b.push(T.wrapT),b.push(T.wrapR||0),b.push(T.magFilter),b.push(T.minFilter),b.push(T.anisotropy),b.push(T.internalFormat),b.push(T.format),b.push(T.type),b.push(T.generateMipmaps),b.push(T.premultiplyAlpha),b.push(T.flipY),b.push(T.unpackAlignment),b.push(T.colorSpace),b.join()}function z(T,b){let U=n.get(T);if(T.isVideoTexture&&lt(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&U.__version!==T.version){let j=T.image;if(j===null)Se("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)Se("WebGLRenderer: Texture marked for update but image is incomplete");else{B(U,T,b);return}}else T.isExternalTexture&&(U.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,U.__webglTexture,s.TEXTURE0+b)}function q(T,b){let U=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&U.__version!==T.version){B(U,T,b);return}else T.isExternalTexture&&(U.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,U.__webglTexture,s.TEXTURE0+b)}function Y(T,b){let U=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&U.__version!==T.version){B(U,T,b);return}t.bindTexture(s.TEXTURE_3D,U.__webglTexture,s.TEXTURE0+b)}function G(T,b){let U=n.get(T);if(T.version>0&&U.__version!==T.version){W(U,T,b);return}t.bindTexture(s.TEXTURE_CUBE_MAP,U.__webglTexture,s.TEXTURE0+b)}let Q={[ri]:s.REPEAT,[qt]:s.CLAMP_TO_EDGE,[es]:s.MIRRORED_REPEAT},K={[Mt]:s.NEAREST,[Ea]:s.NEAREST_MIPMAP_NEAREST,[Ii]:s.NEAREST_MIPMAP_LINEAR,[It]:s.LINEAR,[xs]:s.LINEAR_MIPMAP_NEAREST,[_n]:s.LINEAR_MIPMAP_LINEAR},de={[$h]:s.NEVER,[Qh]:s.ALWAYS,[jh]:s.LESS,[Mc]:s.LEQUAL,[Yh]:s.EQUAL,[Zh]:s.GEQUAL,[Kh]:s.GREATER,[Jh]:s.NOTEQUAL};function Ce(T,b){if(b.type===jt&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===It||b.magFilter===xs||b.magFilter===Ii||b.magFilter===_n||b.minFilter===It||b.minFilter===xs||b.minFilter===Ii||b.minFilter===_n)&&Se("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(T,s.TEXTURE_WRAP_S,Q[b.wrapS]),s.texParameteri(T,s.TEXTURE_WRAP_T,Q[b.wrapT]),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,Q[b.wrapR]),s.texParameteri(T,s.TEXTURE_MAG_FILTER,K[b.magFilter]),s.texParameteri(T,s.TEXTURE_MIN_FILTER,K[b.minFilter]),b.compareFunction&&(s.texParameteri(T,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(T,s.TEXTURE_COMPARE_FUNC,de[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Mt||b.minFilter!==Ii&&b.minFilter!==_n||b.type===jt&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let U=e.get("EXT_texture_filter_anisotropic");s.texParameterf(T,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ie(T,b){let U=!1;T.__webglInit===void 0&&(T.__webglInit=!0,b.addEventListener("dispose",A));let j=b.source,Z=d.get(j);Z===void 0&&(Z={},d.set(j,Z));let $=L(b);if($!==T.__cacheKey){Z[$]===void 0&&(Z[$]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,U=!0),Z[$].usedTimes++;let ye=Z[T.__cacheKey];ye!==void 0&&(Z[T.__cacheKey].usedTimes--,ye.usedTimes===0&&S(b)),T.__cacheKey=$,T.__webglTexture=Z[$].texture}return U}function ke(T,b,U){return Math.floor(Math.floor(T/U)/b)}function De(T,b,U,j){let $=T.updateRanges;if($.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,b.width,b.height,U,j,b.data);else{$.sort((ee,se)=>ee.start-se.start);let ye=0;for(let ee=1;ee<$.length;ee++){let se=$[ye],Ee=$[ee],Ae=se.start+se.count,fe=ke(Ee.start,b.width,4),Ue=ke(se.start,b.width,4);Ee.start<=Ae+1&&fe===Ue&&ke(Ee.start+Ee.count-1,b.width,4)===fe?se.count=Math.max(se.count,Ee.start+Ee.count-se.start):(++ye,$[ye]=Ee)}$.length=ye+1;let te=s.getParameter(s.UNPACK_ROW_LENGTH),Me=s.getParameter(s.UNPACK_SKIP_PIXELS),ge=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,b.width);for(let ee=0,se=$.length;ee<se;ee++){let Ee=$[ee],Ae=Math.floor(Ee.start/4),fe=Math.ceil(Ee.count/4),Ue=Ae%b.width,I=Math.floor(Ae/b.width),le=fe,ae=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ue),s.pixelStorei(s.UNPACK_SKIP_ROWS,I),t.texSubImage2D(s.TEXTURE_2D,0,Ue,I,le,ae,U,j,b.data)}T.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,te),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Me),s.pixelStorei(s.UNPACK_SKIP_ROWS,ge)}}function B(T,b,U){let j=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(j=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(j=s.TEXTURE_3D);let Z=Ie(T,b),$=b.source;t.bindTexture(j,T.__webglTexture,s.TEXTURE0+U);let ye=n.get($);if($.version!==ye.__version||Z===!0){t.activeTexture(s.TEXTURE0+U);let te=Je.getPrimaries(Je.workingColorSpace),Me=b.colorSpace===$n?null:Je.getPrimaries(b.colorSpace),ge=b.colorSpace===$n||te===Me?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let ee=g(b.image,!1,i.maxTextureSize);ee=we(b,ee);let se=r.convert(b.format,b.colorSpace),Ee=r.convert(b.type),Ae=v(b.internalFormat,se,Ee,b.colorSpace,b.isVideoTexture);Ce(j,b);let fe,Ue=b.mipmaps,I=b.isVideoTexture!==!0,le=ye.__version===void 0||Z===!0,ae=$.dataReady,oe=E(b,ee);if(b.isDepthTexture)Ae=w(b.format===_s,b.type),le&&(I?t.texStorage2D(s.TEXTURE_2D,1,Ae,ee.width,ee.height):t.texImage2D(s.TEXTURE_2D,0,Ae,ee.width,ee.height,0,se,Ee,null));else if(b.isDataTexture)if(Ue.length>0){I&&le&&t.texStorage2D(s.TEXTURE_2D,oe,Ae,Ue[0].width,Ue[0].height);for(let ne=0,J=Ue.length;ne<J;ne++)fe=Ue[ne],I?ae&&t.texSubImage2D(s.TEXTURE_2D,ne,0,0,fe.width,fe.height,se,Ee,fe.data):t.texImage2D(s.TEXTURE_2D,ne,Ae,fe.width,fe.height,0,se,Ee,fe.data);b.generateMipmaps=!1}else I?(le&&t.texStorage2D(s.TEXTURE_2D,oe,Ae,ee.width,ee.height),ae&&De(b,ee,se,Ee)):t.texImage2D(s.TEXTURE_2D,0,Ae,ee.width,ee.height,0,se,Ee,ee.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){I&&le&&t.texStorage3D(s.TEXTURE_2D_ARRAY,oe,Ae,Ue[0].width,Ue[0].height,ee.depth);for(let ne=0,J=Ue.length;ne<J;ne++)if(fe=Ue[ne],b.format!==Vt)if(se!==null)if(I){if(ae)if(b.layerUpdates.size>0){let be=Pc(fe.width,fe.height,b.format,b.type);for(let He of b.layerUpdates){let ht=fe.data.subarray(He*be/fe.data.BYTES_PER_ELEMENT,(He+1)*be/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ne,0,0,He,fe.width,fe.height,1,se,ht)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ne,0,0,0,fe.width,fe.height,ee.depth,se,fe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ne,Ae,fe.width,fe.height,ee.depth,0,fe.data,0,0);else Se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else I?ae&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ne,0,0,0,fe.width,fe.height,ee.depth,se,Ee,fe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ne,Ae,fe.width,fe.height,ee.depth,0,se,Ee,fe.data)}else{I&&le&&t.texStorage2D(s.TEXTURE_2D,oe,Ae,Ue[0].width,Ue[0].height);for(let ne=0,J=Ue.length;ne<J;ne++)fe=Ue[ne],b.format!==Vt?se!==null?I?ae&&t.compressedTexSubImage2D(s.TEXTURE_2D,ne,0,0,fe.width,fe.height,se,fe.data):t.compressedTexImage2D(s.TEXTURE_2D,ne,Ae,fe.width,fe.height,0,fe.data):Se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):I?ae&&t.texSubImage2D(s.TEXTURE_2D,ne,0,0,fe.width,fe.height,se,Ee,fe.data):t.texImage2D(s.TEXTURE_2D,ne,Ae,fe.width,fe.height,0,se,Ee,fe.data)}else if(b.isDataArrayTexture)if(I){if(le&&t.texStorage3D(s.TEXTURE_2D_ARRAY,oe,Ae,ee.width,ee.height,ee.depth),ae)if(b.layerUpdates.size>0){let ne=Pc(ee.width,ee.height,b.format,b.type);for(let J of b.layerUpdates){let be=ee.data.subarray(J*ne/ee.data.BYTES_PER_ELEMENT,(J+1)*ne/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,J,ee.width,ee.height,1,se,Ee,be)}b.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,se,Ee,ee.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ae,ee.width,ee.height,ee.depth,0,se,Ee,ee.data);else if(b.isData3DTexture)I?(le&&t.texStorage3D(s.TEXTURE_3D,oe,Ae,ee.width,ee.height,ee.depth),ae&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,se,Ee,ee.data)):t.texImage3D(s.TEXTURE_3D,0,Ae,ee.width,ee.height,ee.depth,0,se,Ee,ee.data);else if(b.isFramebufferTexture){if(le)if(I)t.texStorage2D(s.TEXTURE_2D,oe,Ae,ee.width,ee.height);else{let ne=ee.width,J=ee.height;for(let be=0;be<oe;be++)t.texImage2D(s.TEXTURE_2D,be,Ae,ne,J,0,se,Ee,null),ne>>=1,J>>=1}}else if(Ue.length>0){if(I&&le){let ne=Le(Ue[0]);t.texStorage2D(s.TEXTURE_2D,oe,Ae,ne.width,ne.height)}for(let ne=0,J=Ue.length;ne<J;ne++)fe=Ue[ne],I?ae&&t.texSubImage2D(s.TEXTURE_2D,ne,0,0,se,Ee,fe):t.texImage2D(s.TEXTURE_2D,ne,Ae,se,Ee,fe);b.generateMipmaps=!1}else if(I){if(le){let ne=Le(ee);t.texStorage2D(s.TEXTURE_2D,oe,Ae,ne.width,ne.height)}ae&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,se,Ee,ee)}else t.texImage2D(s.TEXTURE_2D,0,Ae,se,Ee,ee);m(b)&&f(j),ye.__version=$.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function W(T,b,U){if(b.image.length!==6)return;let j=Ie(T,b),Z=b.source;t.bindTexture(s.TEXTURE_CUBE_MAP,T.__webglTexture,s.TEXTURE0+U);let $=n.get(Z);if(Z.version!==$.__version||j===!0){t.activeTexture(s.TEXTURE0+U);let ye=Je.getPrimaries(Je.workingColorSpace),te=b.colorSpace===$n?null:Je.getPrimaries(b.colorSpace),Me=b.colorSpace===$n||ye===te?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let ge=b.isCompressedTexture||b.image[0].isCompressedTexture,ee=b.image[0]&&b.image[0].isDataTexture,se=[];for(let J=0;J<6;J++)!ge&&!ee?se[J]=g(b.image[J],!0,i.maxCubemapSize):se[J]=ee?b.image[J].image:b.image[J],se[J]=we(b,se[J]);let Ee=se[0],Ae=r.convert(b.format,b.colorSpace),fe=r.convert(b.type),Ue=v(b.internalFormat,Ae,fe,b.colorSpace),I=b.isVideoTexture!==!0,le=$.__version===void 0||j===!0,ae=Z.dataReady,oe=E(b,Ee);Ce(s.TEXTURE_CUBE_MAP,b);let ne;if(ge){I&&le&&t.texStorage2D(s.TEXTURE_CUBE_MAP,oe,Ue,Ee.width,Ee.height);for(let J=0;J<6;J++){ne=se[J].mipmaps;for(let be=0;be<ne.length;be++){let He=ne[be];b.format!==Vt?Ae!==null?I?ae&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,be,0,0,He.width,He.height,Ae,He.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,be,Ue,He.width,He.height,0,He.data):Se("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,be,0,0,He.width,He.height,Ae,fe,He.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,be,Ue,He.width,He.height,0,Ae,fe,He.data)}}}else{if(ne=b.mipmaps,I&&le){ne.length>0&&oe++;let J=Le(se[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,oe,Ue,J.width,J.height)}for(let J=0;J<6;J++)if(ee){I?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,se[J].width,se[J].height,Ae,fe,se[J].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ue,se[J].width,se[J].height,0,Ae,fe,se[J].data);for(let be=0;be<ne.length;be++){let ht=ne[be].image[J].image;I?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,be+1,0,0,ht.width,ht.height,Ae,fe,ht.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,be+1,Ue,ht.width,ht.height,0,Ae,fe,ht.data)}}else{I?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ae,fe,se[J]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ue,Ae,fe,se[J]);for(let be=0;be<ne.length;be++){let He=ne[be];I?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,be+1,0,0,Ae,fe,He.image[J]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,be+1,Ue,Ae,fe,He.image[J])}}}m(b)&&f(s.TEXTURE_CUBE_MAP),$.__version=Z.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function ie(T,b,U,j,Z,$){let ye=r.convert(U.format,U.colorSpace),te=r.convert(U.type),Me=v(U.internalFormat,ye,te,U.colorSpace),ge=n.get(b),ee=n.get(U);if(ee.__renderTarget=b,!ge.__hasExternalTextures){let se=Math.max(1,b.width>>$),Ee=Math.max(1,b.height>>$);Z===s.TEXTURE_3D||Z===s.TEXTURE_2D_ARRAY?t.texImage3D(Z,$,Me,se,Ee,b.depth,0,ye,te,null):t.texImage2D(Z,$,Me,se,Ee,0,ye,te,null)}t.bindFramebuffer(s.FRAMEBUFFER,T),he(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,j,Z,ee.__webglTexture,0,Ze(b)):(Z===s.TEXTURE_2D||Z>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,j,Z,ee.__webglTexture,$),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ve(T,b,U){if(s.bindRenderbuffer(s.RENDERBUFFER,T),b.depthBuffer){let j=b.depthTexture,Z=j&&j.isDepthTexture?j.type:null,$=w(b.stencilBuffer,Z),ye=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,te=Ze(b);he(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,te,$,b.width,b.height):U?s.renderbufferStorageMultisample(s.RENDERBUFFER,te,$,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,$,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ye,s.RENDERBUFFER,T)}else{let j=b.textures;for(let Z=0;Z<j.length;Z++){let $=j[Z],ye=r.convert($.format,$.colorSpace),te=r.convert($.type),Me=v($.internalFormat,ye,te,$.colorSpace),ge=Ze(b);U&&he(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ge,Me,b.width,b.height):he(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ge,Me,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,Me,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function xe(T,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,T),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=n.get(b.depthTexture);j.__renderTarget=b,(!j.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),z(b.depthTexture,0);let Z=j.__webglTexture,$=Ze(b);if(b.depthTexture.format===ts)he(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Z,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Z,0);else if(b.depthTexture.format===_s)he(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Z,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function ze(T){let b=n.get(T),U=T.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==T.depthTexture){let j=T.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),j){let Z=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,j.removeEventListener("dispose",Z)};j.addEventListener("dispose",Z),b.__depthDisposeCallback=Z}b.__boundDepthTexture=j}if(T.depthTexture&&!b.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");let j=T.texture.mipmaps;j&&j.length>0?xe(b.__webglFramebuffer[0],T):xe(b.__webglFramebuffer,T)}else if(U){b.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[j]),b.__webglDepthbuffer[j]===void 0)b.__webglDepthbuffer[j]=s.createRenderbuffer(),ve(b.__webglDepthbuffer[j],T,!1);else{let Z=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=b.__webglDepthbuffer[j];s.bindRenderbuffer(s.RENDERBUFFER,$),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,$)}}else{let j=T.texture.mipmaps;if(j&&j.length>0?t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),ve(b.__webglDepthbuffer,T,!1);else{let Z=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,$),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,$)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function at(T,b,U){let j=n.get(T);b!==void 0&&ie(j.__webglFramebuffer,T,T.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),U!==void 0&&ze(T)}function Oe(T){let b=T.texture,U=n.get(T),j=n.get(b);T.addEventListener("dispose",P);let Z=T.textures,$=T.isWebGLCubeRenderTarget===!0,ye=Z.length>1;if(ye||(j.__webglTexture===void 0&&(j.__webglTexture=s.createTexture()),j.__version=b.version,a.memory.textures++),$){U.__webglFramebuffer=[];for(let te=0;te<6;te++)if(b.mipmaps&&b.mipmaps.length>0){U.__webglFramebuffer[te]=[];for(let Me=0;Me<b.mipmaps.length;Me++)U.__webglFramebuffer[te][Me]=s.createFramebuffer()}else U.__webglFramebuffer[te]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){U.__webglFramebuffer=[];for(let te=0;te<b.mipmaps.length;te++)U.__webglFramebuffer[te]=s.createFramebuffer()}else U.__webglFramebuffer=s.createFramebuffer();if(ye)for(let te=0,Me=Z.length;te<Me;te++){let ge=n.get(Z[te]);ge.__webglTexture===void 0&&(ge.__webglTexture=s.createTexture(),a.memory.textures++)}if(T.samples>0&&he(T)===!1){U.__webglMultisampledFramebuffer=s.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let te=0;te<Z.length;te++){let Me=Z[te];U.__webglColorRenderbuffer[te]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,U.__webglColorRenderbuffer[te]);let ge=r.convert(Me.format,Me.colorSpace),ee=r.convert(Me.type),se=v(Me.internalFormat,ge,ee,Me.colorSpace,T.isXRRenderTarget===!0),Ee=Ze(T);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ee,se,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+te,s.RENDERBUFFER,U.__webglColorRenderbuffer[te])}s.bindRenderbuffer(s.RENDERBUFFER,null),T.depthBuffer&&(U.__webglDepthRenderbuffer=s.createRenderbuffer(),ve(U.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if($){t.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture),Ce(s.TEXTURE_CUBE_MAP,b);for(let te=0;te<6;te++)if(b.mipmaps&&b.mipmaps.length>0)for(let Me=0;Me<b.mipmaps.length;Me++)ie(U.__webglFramebuffer[te][Me],T,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Me);else ie(U.__webglFramebuffer[te],T,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);m(b)&&f(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ye){for(let te=0,Me=Z.length;te<Me;te++){let ge=Z[te],ee=n.get(ge),se=s.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(se=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(se,ee.__webglTexture),Ce(se,ge),ie(U.__webglFramebuffer,T,ge,s.COLOR_ATTACHMENT0+te,se,0),m(ge)&&f(se)}t.unbindTexture()}else{let te=s.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(te=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(te,j.__webglTexture),Ce(te,b),b.mipmaps&&b.mipmaps.length>0)for(let Me=0;Me<b.mipmaps.length;Me++)ie(U.__webglFramebuffer[Me],T,b,s.COLOR_ATTACHMENT0,te,Me);else ie(U.__webglFramebuffer,T,b,s.COLOR_ATTACHMENT0,te,0);m(b)&&f(te),t.unbindTexture()}T.depthBuffer&&ze(T)}function tt(T){let b=T.textures;for(let U=0,j=b.length;U<j;U++){let Z=b[U];if(m(Z)){let $=M(T),ye=n.get(Z).__webglTexture;t.bindTexture($,ye),f($),t.unbindTexture()}}}let R=[],Ne=[];function Be(T){if(T.samples>0){if(he(T)===!1){let b=T.textures,U=T.width,j=T.height,Z=s.COLOR_BUFFER_BIT,$=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ye=n.get(T),te=b.length>1;if(te)for(let ge=0;ge<b.length;ge++)t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer);let Me=T.texture.mipmaps;Me&&Me.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let ge=0;ge<b.length;ge++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Z|=s.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Z|=s.STENCIL_BUFFER_BIT)),te){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ye.__webglColorRenderbuffer[ge]);let ee=n.get(b[ge]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ee,0)}s.blitFramebuffer(0,0,U,j,0,0,U,j,Z,s.NEAREST),c===!0&&(R.length=0,Ne.length=0,R.push(s.COLOR_ATTACHMENT0+ge),T.depthBuffer&&T.resolveDepthBuffer===!1&&(R.push($),Ne.push($),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Ne)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,R))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),te)for(let ge=0;ge<b.length;ge++){t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.RENDERBUFFER,ye.__webglColorRenderbuffer[ge]);let ee=n.get(b[ge]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.TEXTURE_2D,ee,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){let b=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function Ze(T){return Math.min(i.maxSamples,T.samples)}function he(T){let b=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function lt(T){let b=a.render.frame;u.get(T)!==b&&(u.set(T,b),T.update())}function we(T,b){let U=T.colorSpace,j=T.format,Z=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||U!==Dt&&U!==$n&&(Je.getTransfer(U)===it?(j!==Vt||Z!==vn)&&Se("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",U)),b}function Le(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=k,this.setTexture2D=z,this.setTexture2DArray=q,this.setTexture3D=Y,this.setTextureCube=G,this.rebindTextures=at,this.setupRenderTarget=Oe,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=Be,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=he}function Ux(s,e){function t(n,i=$n){let r,a=Je.getTransfer(i);if(n===vn)return s.UNSIGNED_BYTE;if(n===Ca)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Pa)return s.UNSIGNED_SHORT_5_5_5_1;if(n===gc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===bc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===mc)return s.BYTE;if(n===xc)return s.SHORT;if(n===gs)return s.UNSIGNED_SHORT;if(n===Ra)return s.INT;if(n===ci)return s.UNSIGNED_INT;if(n===jt)return s.FLOAT;if(n===Di)return s.HALF_FLOAT;if(n===_c)return s.ALPHA;if(n===vc)return s.RGB;if(n===Vt)return s.RGBA;if(n===ts)return s.DEPTH_COMPONENT;if(n===_s)return s.DEPTH_STENCIL;if(n===Ia)return s.RED;if(n===Da)return s.RED_INTEGER;if(n===La)return s.RG;if(n===Oa)return s.RG_INTEGER;if(n===Fa)return s.RGBA_INTEGER;if(n===dr||n===fr||n===pr||n===mr)if(a===it)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===dr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===dr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ua||n===Na||n===Ba||n===Ha)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ua)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Na)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ba)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ha)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ga||n===ka||n===za)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ga||n===ka)return a===it?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===za)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Va||n===Wa||n===Xa||n===qa||n===$a||n===ja||n===Ya||n===Ka||n===Ja||n===Za||n===Qa||n===eo||n===to||n===no)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Va)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wa)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xa)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===qa)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$a)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ja)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ya)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ka)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ja)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Za)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Qa)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===eo)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===to)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===no)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===io||n===so||n===ro)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===io)return a===it?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===so)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ro)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ao||n===oo||n===co||n===lo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ao)return r.COMPRESSED_RED_RGTC1_EXT;if(n===oo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===co)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===lo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===bs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Nx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bx=`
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

}`,zc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new tr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ct({vertexShader:Nx,fragmentShader:Bx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new nn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vc=class extends Gn{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,d=null,p=null,x=null,g=typeof XRWebGLBinding<"u",m=new zc,f={},M=t.getContextAttributes(),v=null,w=null,E=[],A=[],P=new qe,H=null,S=new _t;S.viewport=new et;let y=new _t;y.viewport=new et;let C=[S,y],k=new fa,N=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let W=E[B];return W===void 0&&(W=new as,E[B]=W),W.getTargetRaySpace()},this.getControllerGrip=function(B){let W=E[B];return W===void 0&&(W=new as,E[B]=W),W.getGripSpace()},this.getHand=function(B){let W=E[B];return W===void 0&&(W=new as,E[B]=W),W.getHandSpace()};function z(B){let W=A.indexOf(B.inputSource);if(W===-1)return;let ie=E[W];ie!==void 0&&(ie.update(B.inputSource,B.frame,l||a),ie.dispatchEvent({type:B.type,data:B.inputSource}))}function q(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",q),i.removeEventListener("inputsourceschange",Y);for(let B=0;B<E.length;B++){let W=A[B];W!==null&&(A[B]=null,E[B].disconnect(W))}N=null,L=null,m.reset();for(let B in f)delete f[B];e.setRenderTarget(v),p=null,d=null,h=null,i=null,w=null,De.stop(),n.isPresenting=!1,e.setPixelRatio(H),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&Se("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){o=B,n.isPresenting===!0&&Se("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(B){l=B},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(B){if(i=B,i!==null){if(v=e.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",q),i.addEventListener("inputsourceschange",Y),M.xrCompatible!==!0&&await t.makeXRCompatible(),H=e.getPixelRatio(),e.getSize(P),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,ve=null,xe=null;M.depth&&(xe=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=M.stencil?_s:ts,ve=M.stencil?bs:ci);let ze={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(ze),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),w=new wn(d.textureWidth,d.textureHeight,{format:Vt,type:vn,depthTexture:new er(d.textureWidth,d.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ie={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,ie),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new wn(p.framebufferWidth,p.framebufferHeight,{format:Vt,type:vn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),De.setContext(i),De.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(B){for(let W=0;W<B.removed.length;W++){let ie=B.removed[W],ve=A.indexOf(ie);ve>=0&&(A[ve]=null,E[ve].disconnect(ie))}for(let W=0;W<B.added.length;W++){let ie=B.added[W],ve=A.indexOf(ie);if(ve===-1){for(let ze=0;ze<E.length;ze++)if(ze>=A.length){A.push(ie),ve=ze;break}else if(A[ze]===null){A[ze]=ie,ve=ze;break}if(ve===-1)break}let xe=E[ve];xe&&xe.connect(ie)}}let G=new D,Q=new D;function K(B,W,ie){G.setFromMatrixPosition(W.matrixWorld),Q.setFromMatrixPosition(ie.matrixWorld);let ve=G.distanceTo(Q),xe=W.projectionMatrix.elements,ze=ie.projectionMatrix.elements,at=xe[14]/(xe[10]-1),Oe=xe[14]/(xe[10]+1),tt=(xe[9]+1)/xe[5],R=(xe[9]-1)/xe[5],Ne=(xe[8]-1)/xe[0],Be=(ze[8]+1)/ze[0],Ze=at*Ne,he=at*Be,lt=ve/(-Ne+Be),we=lt*-Ne;if(W.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(we),B.translateZ(lt),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),xe[10]===-1)B.projectionMatrix.copy(W.projectionMatrix),B.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{let Le=at+lt,T=Oe+lt,b=Ze-we,U=he+(ve-we),j=tt*Oe/T*Le,Z=R*Oe/T*Le;B.projectionMatrix.makePerspective(b,U,j,Z,Le,T),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function de(B,W){W===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(W.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(i===null)return;let W=B.near,ie=B.far;m.texture!==null&&(m.depthNear>0&&(W=m.depthNear),m.depthFar>0&&(ie=m.depthFar)),k.near=y.near=S.near=W,k.far=y.far=S.far=ie,(N!==k.near||L!==k.far)&&(i.updateRenderState({depthNear:k.near,depthFar:k.far}),N=k.near,L=k.far),k.layers.mask=B.layers.mask|6,S.layers.mask=k.layers.mask&3,y.layers.mask=k.layers.mask&5;let ve=B.parent,xe=k.cameras;de(k,ve);for(let ze=0;ze<xe.length;ze++)de(xe[ze],ve);xe.length===2?K(k,S,y):k.projectionMatrix.copy(S.projectionMatrix),Ce(B,k,ve)};function Ce(B,W,ie){ie===null?B.matrix.copy(W.matrixWorld):(B.matrix.copy(ie.matrixWorld),B.matrix.invert(),B.matrix.multiply(W.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(W.projectionMatrix),B.projectionMatrixInverse.copy(W.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Si*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(B){c=B,d!==null&&(d.fixedFoveation=B),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=B)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(B){return f[B]};let Ie=null;function ke(B,W){if(u=W.getViewerPose(l||a),x=W,u!==null){let ie=u.views;p!==null&&(e.setRenderTargetFramebuffer(w,p.framebuffer),e.setRenderTarget(w));let ve=!1;ie.length!==k.cameras.length&&(k.cameras.length=0,ve=!0);for(let Oe=0;Oe<ie.length;Oe++){let tt=ie[Oe],R=null;if(p!==null)R=p.getViewport(tt);else{let Be=h.getViewSubImage(d,tt);R=Be.viewport,Oe===0&&(e.setRenderTargetTextures(w,Be.colorTexture,Be.depthStencilTexture),e.setRenderTarget(w))}let Ne=C[Oe];Ne===void 0&&(Ne=new _t,Ne.layers.enable(Oe),Ne.viewport=new et,C[Oe]=Ne),Ne.matrix.fromArray(tt.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(tt.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(R.x,R.y,R.width,R.height),Oe===0&&(k.matrix.copy(Ne.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),ve===!0&&k.cameras.push(Ne)}let xe=i.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){h=n.getBinding();let Oe=h.getDepthInformation(ie[0]);Oe&&Oe.isValid&&Oe.texture&&m.init(Oe,i.renderState)}if(xe&&xe.includes("camera-access")&&g){e.state.unbindTexture(),h=n.getBinding();for(let Oe=0;Oe<ie.length;Oe++){let tt=ie[Oe].camera;if(tt){let R=f[tt];R||(R=new tr,f[tt]=R);let Ne=h.getCameraImage(tt);R.sourceTexture=Ne}}}}for(let ie=0;ie<E.length;ie++){let ve=A[ie],xe=E[ie];ve!==null&&xe!==void 0&&xe.update(ve,W,l||a)}Ie&&Ie(B,W),W.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:W}),x=null}let De=new Ru;De.setAnimationLoop(ke),this.setAnimationLoop=function(B){Ie=B},this.dispose=function(){}}},Fi=new cn,Hx=new Ve;function Gx(s,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Ec(s)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function i(m,f,M,v,w){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),h(m,f)):f.isMeshPhongMaterial?(r(m,f),u(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,w)):f.isMeshMatcapMaterial?(r(m,f),x(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),g(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?c(m,f,M,v):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===At&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===At&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let M=e.get(f),v=M.envMap,w=M.envMapRotation;v&&(m.envMap.value=v,Fi.copy(w),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),m.envMapRotation.value.setFromMatrix4(Hx.makeRotationFromEuler(Fi)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,M,v){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*M,m.scale.value=v*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,M){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===At&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,f){f.matcap&&(m.matcap.value=f.matcap)}function g(m,f){let M=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function kx(s,e,t,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,v){let w=v.program;n.uniformBlockBinding(M,w)}function l(M,v){let w=i[M.id];w===void 0&&(x(M),w=u(M),i[M.id]=w,M.addEventListener("dispose",m));let E=v.program;n.updateUBOMapping(M,E);let A=e.render.frame;r[M.id]!==A&&(d(M),r[M.id]=A)}function u(M){let v=h();M.__bindingPointIndex=v;let w=s.createBuffer(),E=M.__size,A=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,E,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,w),w}function h(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return Xe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let v=i[M.id],w=M.uniforms,E=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let A=0,P=w.length;A<P;A++){let H=Array.isArray(w[A])?w[A]:[w[A]];for(let S=0,y=H.length;S<y;S++){let C=H[S];if(p(C,A,S,E)===!0){let k=C.__offset,N=Array.isArray(C.value)?C.value:[C.value],L=0;for(let z=0;z<N.length;z++){let q=N[z],Y=g(q);typeof q=="number"||typeof q=="boolean"?(C.__data[0]=q,s.bufferSubData(s.UNIFORM_BUFFER,k+L,C.__data)):q.isMatrix3?(C.__data[0]=q.elements[0],C.__data[1]=q.elements[1],C.__data[2]=q.elements[2],C.__data[3]=0,C.__data[4]=q.elements[3],C.__data[5]=q.elements[4],C.__data[6]=q.elements[5],C.__data[7]=0,C.__data[8]=q.elements[6],C.__data[9]=q.elements[7],C.__data[10]=q.elements[8],C.__data[11]=0):(q.toArray(C.__data,L),L+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,k,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(M,v,w,E){let A=M.value,P=v+"_"+w;if(E[P]===void 0)return typeof A=="number"||typeof A=="boolean"?E[P]=A:E[P]=A.clone(),!0;{let H=E[P];if(typeof A=="number"||typeof A=="boolean"){if(H!==A)return E[P]=A,!0}else if(H.equals(A)===!1)return H.copy(A),!0}return!1}function x(M){let v=M.uniforms,w=0,E=16;for(let P=0,H=v.length;P<H;P++){let S=Array.isArray(v[P])?v[P]:[v[P]];for(let y=0,C=S.length;y<C;y++){let k=S[y],N=Array.isArray(k.value)?k.value:[k.value];for(let L=0,z=N.length;L<z;L++){let q=N[L],Y=g(q),G=w%E,Q=G%Y.boundary,K=G+Q;w+=Q,K!==0&&E-K<Y.storage&&(w+=E-K),k.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=w,w+=Y.storage}}}let A=w%E;return A>0&&(w+=E-A),M.__size=w,M.__cache={},this}function g(M){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?Se("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Se("WebGLRenderer: Unsupported uniform value type.",M),v}function m(M){let v=M.target;v.removeEventListener("dispose",m);let w=a.indexOf(v.__bindingPointIndex);a.splice(w,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function f(){for(let M in i)s.deleteBuffer(i[M]);a=[],i={},r={}}return{bind:c,update:l,dispose:f}}var zx=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),jn=null;function Vx(){return jn===null&&(jn=new oi(zx,32,32,La,Di),jn.minFilter=It,jn.magFilter=It,jn.wrapS=qt,jn.wrapT=qt,jn.generateMipmaps=!1,jn.needsUpdate=!0),jn}var po=class{constructor(e={}){let{canvas:t=eu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=new Set([Fa,Oa,Da]),g=new Set([vn,ci,gs,bs,Ca,Pa]),m=new Uint32Array(4),f=new Int32Array(4),M=null,v=null,w=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1;this._outputColorSpace=gt;let H=0,S=0,y=null,C=-1,k=null,N=new et,L=new et,z=null,q=new me(0),Y=0,G=t.width,Q=t.height,K=1,de=null,Ce=null,Ie=new et(0,0,G,Q),ke=new et(0,0,G,Q),De=!1,B=new hs,W=!1,ie=!1,ve=new Ve,xe=new D,ze=new et,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Oe=!1;function tt(){return y===null?K:1}let R=n;function Ne(_,O){return t.getContext(_,O)}try{let _={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${pa}`),t.addEventListener("webglcontextlost",ne,!1),t.addEventListener("webglcontextrestored",J,!1),t.addEventListener("webglcontextcreationerror",be,!1),R===null){let O="webgl2";if(R=Ne(O,_),R===null)throw Ne(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(_){throw _("WebGLRenderer: "+_.message),_}let Be,Ze,he,lt,we,Le,T,b,U,j,Z,$,ye,te,Me,ge,ee,se,Ee,Ae,fe,Ue,I,le;function ae(){Be=new rm(R),Be.init(),Ue=new Ux(R,Be),Ze=new K0(R,Be,e,Ue),he=new Ox(R,Be),Ze.reversedDepthBuffer&&d&&he.buffers.depth.setReversed(!0),lt=new cm(R),we=new yx,Le=new Fx(R,Be,he,we,Ze,Ue,lt),T=new Z0(A),b=new sm(A),U=new df(R),I=new j0(R,U),j=new am(R,U,lt,I),Z=new hm(R,j,U,lt),Ee=new lm(R,Ze,Le),ge=new J0(we),$=new vx(A,T,b,Be,Ze,I,ge),ye=new Gx(A,we),te=new Sx,Me=new Cx(Be),se=new $0(A,T,b,he,Z,p,c),ee=new Dx(A,Z,Ze),le=new kx(R,lt,Ze,he),Ae=new Y0(R,Be,lt),fe=new om(R,Be,lt),lt.programs=$.programs,A.capabilities=Ze,A.extensions=Be,A.properties=we,A.renderLists=te,A.shadowMap=ee,A.state=he,A.info=lt}ae();let oe=new Vc(A,R);this.xr=oe,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let _=Be.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=Be.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(_){_!==void 0&&(K=_,this.setSize(G,Q,!1))},this.getSize=function(_){return _.set(G,Q)},this.setSize=function(_,O,V=!0){if(oe.isPresenting){Se("WebGLRenderer: Can't change size while VR device is presenting.");return}G=_,Q=O,t.width=Math.floor(_*K),t.height=Math.floor(O*K),V===!0&&(t.style.width=_+"px",t.style.height=O+"px"),this.setViewport(0,0,_,O)},this.getDrawingBufferSize=function(_){return _.set(G*K,Q*K).floor()},this.setDrawingBufferSize=function(_,O,V){G=_,Q=O,K=V,t.width=Math.floor(_*V),t.height=Math.floor(O*V),this.setViewport(0,0,_,O)},this.getCurrentViewport=function(_){return _.copy(N)},this.getViewport=function(_){return _.copy(Ie)},this.setViewport=function(_,O,V,X){_.isVector4?Ie.set(_.x,_.y,_.z,_.w):Ie.set(_,O,V,X),he.viewport(N.copy(Ie).multiplyScalar(K).round())},this.getScissor=function(_){return _.copy(ke)},this.setScissor=function(_,O,V,X){_.isVector4?ke.set(_.x,_.y,_.z,_.w):ke.set(_,O,V,X),he.scissor(L.copy(ke).multiplyScalar(K).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(_){he.setScissorTest(De=_)},this.setOpaqueSort=function(_){de=_},this.setTransparentSort=function(_){Ce=_},this.getClearColor=function(_){return _.copy(se.getClearColor())},this.setClearColor=function(){se.setClearColor(...arguments)},this.getClearAlpha=function(){return se.getClearAlpha()},this.setClearAlpha=function(){se.setClearAlpha(...arguments)},this.clear=function(_=!0,O=!0,V=!0){let X=0;if(_){let F=!1;if(y!==null){let re=y.texture.format;F=x.has(re)}if(F){let re=y.texture.type,ue=g.has(re),_e=se.getClearColor(),pe=se.getClearAlpha(),Pe=_e.r,Fe=_e.g,Te=_e.b;ue?(m[0]=Pe,m[1]=Fe,m[2]=Te,m[3]=pe,R.clearBufferuiv(R.COLOR,0,m)):(f[0]=Pe,f[1]=Fe,f[2]=Te,f[3]=pe,R.clearBufferiv(R.COLOR,0,f))}else X|=R.COLOR_BUFFER_BIT}O&&(X|=R.DEPTH_BUFFER_BIT),V&&(X|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",J,!1),t.removeEventListener("webglcontextcreationerror",be,!1),se.dispose(),te.dispose(),Me.dispose(),we.dispose(),T.dispose(),b.dispose(),Z.dispose(),I.dispose(),le.dispose(),$.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Al),oe.removeEventListener("sessionend",Tl),di.stop()};function ne(_){_.preventDefault(),ks("WebGLRenderer: Context Lost."),P=!0}function J(){ks("WebGLRenderer: Context Restored."),P=!1;let _=lt.autoReset,O=ee.enabled,V=ee.autoUpdate,X=ee.needsUpdate,F=ee.type;ae(),lt.autoReset=_,ee.enabled=O,ee.autoUpdate=V,ee.needsUpdate=X,ee.type=F}function be(_){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function He(_){let O=_.target;O.removeEventListener("dispose",He),ht(O)}function ht(_){st(_),we.remove(_)}function st(_){let O=we.get(_).programs;O!==void 0&&(O.forEach(function(V){$.releaseProgram(V)}),_.isShaderMaterial&&$.releaseShaderCache(_))}this.renderBufferDirect=function(_,O,V,X,F,re){O===null&&(O=at);let ue=F.isMesh&&F.matrixWorld.determinant()<0,_e=Qu(_,O,V,X,F);he.setMaterial(X,ue);let pe=V.index,Pe=1;if(X.wireframe===!0){if(pe=j.getWireframeAttribute(V),pe===void 0)return;Pe=2}let Fe=V.drawRange,Te=V.attributes.position,Ke=Fe.start*Pe,rt=(Fe.start+Fe.count)*Pe;re!==null&&(Ke=Math.max(Ke,re.start*Pe),rt=Math.min(rt,(re.start+re.count)*Pe)),pe!==null?(Ke=Math.max(Ke,0),rt=Math.min(rt,pe.count)):Te!=null&&(Ke=Math.max(Ke,0),rt=Math.min(rt,Te.count));let mt=rt-Ke;if(mt<0||mt===1/0)return;I.setup(F,X,_e,V,pe);let xt,ot=Ae;if(pe!==null&&(xt=U.get(pe),ot=fe,ot.setIndex(xt)),F.isMesh)X.wireframe===!0?(he.setLineWidth(X.wireframeLinewidth*tt()),ot.setMode(R.LINES)):ot.setMode(R.TRIANGLES);else if(F.isLine){let Re=X.linewidth;Re===void 0&&(Re=1),he.setLineWidth(Re*tt()),F.isLineSegments?ot.setMode(R.LINES):F.isLineLoop?ot.setMode(R.LINE_LOOP):ot.setMode(R.LINE_STRIP)}else F.isPoints?ot.setMode(R.POINTS):F.isSprite&&ot.setMode(R.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)ss("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ot.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Be.get("WEBGL_multi_draw"))ot.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Re=F._multiDrawStarts,ft=F._multiDrawCounts,Qe=F._multiDrawCount,Yt=pe?U.get(pe).bytesPerElement:1,Bi=we.get(X).currentProgram.getUniforms();for(let Kt=0;Kt<Qe;Kt++)Bi.setValue(R,"_gl_DrawID",Kt),ot.render(Re[Kt]/Yt,ft[Kt])}else if(F.isInstancedMesh)ot.renderInstances(Ke,mt,F.count);else if(V.isInstancedBufferGeometry){let Re=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,ft=Math.min(V.instanceCount,Re);ot.renderInstances(Ke,mt,ft)}else ot.render(Ke,mt)};function yn(_,O,V){_.transparent===!0&&_.side===yt&&_.forceSinglePass===!1?(_.side=At,_.needsUpdate=!0,Sr(_,O,V),_.side=gn,_.needsUpdate=!0,Sr(_,O,V),_.side=yt):Sr(_,O,V)}this.compile=function(_,O,V=null){V===null&&(V=_),v=Me.get(V),v.init(O),E.push(v),V.traverseVisible(function(F){F.isLight&&F.layers.test(O.layers)&&(v.pushLight(F),F.castShadow&&v.pushShadow(F))}),_!==V&&_.traverseVisible(function(F){F.isLight&&F.layers.test(O.layers)&&(v.pushLight(F),F.castShadow&&v.pushShadow(F))}),v.setupLights();let X=new Set;return _.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let re=F.material;if(re)if(Array.isArray(re))for(let ue=0;ue<re.length;ue++){let _e=re[ue];yn(_e,V,F),X.add(_e)}else yn(re,V,F),X.add(re)}),v=E.pop(),X},this.compileAsync=function(_,O,V=null){let X=this.compile(_,O,V);return new Promise(F=>{function re(){if(X.forEach(function(ue){we.get(ue).currentProgram.isReady()&&X.delete(ue)}),X.size===0){F(_);return}setTimeout(re,10)}Be.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let hn=null;function Zu(_){hn&&hn(_)}function Al(){di.stop()}function Tl(){di.start()}let di=new Ru;di.setAnimationLoop(Zu),typeof self<"u"&&di.setContext(self),this.setAnimationLoop=function(_){hn=_,oe.setAnimationLoop(_),_===null?di.stop():di.start()},oe.addEventListener("sessionstart",Al),oe.addEventListener("sessionend",Tl),this.render=function(_,O){if(O!==void 0&&O.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(O),O=oe.getCamera()),_.isScene===!0&&_.onBeforeRender(A,_,O,y),v=Me.get(_,E.length),v.init(O),E.push(v),ve.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),B.setFromProjectionMatrix(ve,mn,O.reversedDepth),ie=this.localClippingEnabled,W=ge.init(this.clippingPlanes,ie),M=te.get(_,w.length),M.init(),w.push(M),oe.enabled===!0&&oe.isPresenting===!0){let re=A.xr.getDepthSensingMesh();re!==null&&Mo(re,O,-1/0,A.sortObjects)}Mo(_,O,0,A.sortObjects),M.finish(),A.sortObjects===!0&&M.sort(de,Ce),Oe=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,Oe&&se.addToRenderList(M,_),this.info.render.frame++,W===!0&&ge.beginShadows();let V=v.state.shadowsArray;ee.render(V,_,O),W===!0&&ge.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=M.opaque,F=M.transmissive;if(v.setupLights(),O.isArrayCamera){let re=O.cameras;if(F.length>0)for(let ue=0,_e=re.length;ue<_e;ue++){let pe=re[ue];Rl(X,F,_,pe)}Oe&&se.render(_);for(let ue=0,_e=re.length;ue<_e;ue++){let pe=re[ue];El(M,_,pe,pe.viewport)}}else F.length>0&&Rl(X,F,_,O),Oe&&se.render(_),El(M,_,O);y!==null&&S===0&&(Le.updateMultisampleRenderTarget(y),Le.updateRenderTargetMipmap(y)),_.isScene===!0&&_.onAfterRender(A,_,O),I.resetDefaultState(),C=-1,k=null,E.pop(),E.length>0?(v=E[E.length-1],W===!0&&ge.setGlobalState(A.clippingPlanes,v.state.camera)):v=null,w.pop(),w.length>0?M=w[w.length-1]:M=null};function Mo(_,O,V,X){if(_.visible===!1)return;if(_.layers.test(O.layers)){if(_.isGroup)V=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(O);else if(_.isLight)v.pushLight(_),_.castShadow&&v.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||B.intersectsSprite(_)){X&&ze.setFromMatrixPosition(_.matrixWorld).applyMatrix4(ve);let ue=Z.update(_),_e=_.material;_e.visible&&M.push(_,ue,_e,V,ze.z,null)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||B.intersectsObject(_))){let ue=Z.update(_),_e=_.material;if(X&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),ze.copy(_.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),ze.copy(ue.boundingSphere.center)),ze.applyMatrix4(_.matrixWorld).applyMatrix4(ve)),Array.isArray(_e)){let pe=ue.groups;for(let Pe=0,Fe=pe.length;Pe<Fe;Pe++){let Te=pe[Pe],Ke=_e[Te.materialIndex];Ke&&Ke.visible&&M.push(_,ue,Ke,V,ze.z,Te)}}else _e.visible&&M.push(_,ue,_e,V,ze.z,null)}}let re=_.children;for(let ue=0,_e=re.length;ue<_e;ue++)Mo(re[ue],O,V,X)}function El(_,O,V,X){let{opaque:F,transmissive:re,transparent:ue}=_;v.setupLightsView(V),W===!0&&ge.setGlobalState(A.clippingPlanes,V),X&&he.viewport(N.copy(X)),F.length>0&&Mr(F,O,V),re.length>0&&Mr(re,O,V),ue.length>0&&Mr(ue,O,V),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function Rl(_,O,V,X){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[X.id]===void 0&&(v.state.transmissionRenderTarget[X.id]=new wn(1,1,{generateMipmaps:!0,type:Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float")?Di:vn,minFilter:_n,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Je.workingColorSpace}));let re=v.state.transmissionRenderTarget[X.id],ue=X.viewport||N;re.setSize(ue.z*A.transmissionResolutionScale,ue.w*A.transmissionResolutionScale);let _e=A.getRenderTarget(),pe=A.getActiveCubeFace(),Pe=A.getActiveMipmapLevel();A.setRenderTarget(re),A.getClearColor(q),Y=A.getClearAlpha(),Y<1&&A.setClearColor(16777215,.5),A.clear(),Oe&&se.render(V);let Fe=A.toneMapping;A.toneMapping=qn;let Te=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),v.setupLightsView(X),W===!0&&ge.setGlobalState(A.clippingPlanes,X),Mr(_,V,X),Le.updateMultisampleRenderTarget(re),Le.updateRenderTargetMipmap(re),Be.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let rt=0,mt=O.length;rt<mt;rt++){let xt=O[rt],{object:ot,geometry:Re,material:ft,group:Qe}=xt;if(ft.side===yt&&ot.layers.test(X.layers)){let Yt=ft.side;ft.side=At,ft.needsUpdate=!0,Cl(ot,V,X,Re,ft,Qe),ft.side=Yt,ft.needsUpdate=!0,Ke=!0}}Ke===!0&&(Le.updateMultisampleRenderTarget(re),Le.updateRenderTargetMipmap(re))}A.setRenderTarget(_e,pe,Pe),A.setClearColor(q,Y),Te!==void 0&&(X.viewport=Te),A.toneMapping=Fe}function Mr(_,O,V){let X=O.isScene===!0?O.overrideMaterial:null;for(let F=0,re=_.length;F<re;F++){let ue=_[F],{object:_e,geometry:pe,group:Pe}=ue,Fe=ue.material;Fe.allowOverride===!0&&X!==null&&(Fe=X),_e.layers.test(V.layers)&&Cl(_e,O,V,pe,Fe,Pe)}}function Cl(_,O,V,X,F,re){_.onBeforeRender(A,O,V,X,F,re),_.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),F.onBeforeRender(A,O,V,X,_,re),F.transparent===!0&&F.side===yt&&F.forceSinglePass===!1?(F.side=At,F.needsUpdate=!0,A.renderBufferDirect(V,O,X,F,_,re),F.side=gn,F.needsUpdate=!0,A.renderBufferDirect(V,O,X,F,_,re),F.side=yt):A.renderBufferDirect(V,O,X,F,_,re),_.onAfterRender(A,O,V,X,F,re)}function Sr(_,O,V){O.isScene!==!0&&(O=at);let X=we.get(_),F=v.state.lights,re=v.state.shadowsArray,ue=F.state.version,_e=$.getParameters(_,F.state,re,O,V),pe=$.getProgramCacheKey(_e),Pe=X.programs;X.environment=_.isMeshStandardMaterial?O.environment:null,X.fog=O.fog,X.envMap=(_.isMeshStandardMaterial?b:T).get(_.envMap||X.environment),X.envMapRotation=X.environment!==null&&_.envMap===null?O.environmentRotation:_.envMapRotation,Pe===void 0&&(_.addEventListener("dispose",He),Pe=new Map,X.programs=Pe);let Fe=Pe.get(pe);if(Fe!==void 0){if(X.currentProgram===Fe&&X.lightsStateVersion===ue)return Il(_,_e),Fe}else _e.uniforms=$.getUniforms(_),_.onBeforeCompile(_e,A),Fe=$.acquireProgram(_e,pe),Pe.set(pe,Fe),X.uniforms=_e.uniforms;let Te=X.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Te.clippingPlanes=ge.uniform),Il(_,_e),X.needsLights=td(_),X.lightsStateVersion=ue,X.needsLights&&(Te.ambientLightColor.value=F.state.ambient,Te.lightProbe.value=F.state.probe,Te.directionalLights.value=F.state.directional,Te.directionalLightShadows.value=F.state.directionalShadow,Te.spotLights.value=F.state.spot,Te.spotLightShadows.value=F.state.spotShadow,Te.rectAreaLights.value=F.state.rectArea,Te.ltc_1.value=F.state.rectAreaLTC1,Te.ltc_2.value=F.state.rectAreaLTC2,Te.pointLights.value=F.state.point,Te.pointLightShadows.value=F.state.pointShadow,Te.hemisphereLights.value=F.state.hemi,Te.directionalShadowMap.value=F.state.directionalShadowMap,Te.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Te.spotShadowMap.value=F.state.spotShadowMap,Te.spotLightMatrix.value=F.state.spotLightMatrix,Te.spotLightMap.value=F.state.spotLightMap,Te.pointShadowMap.value=F.state.pointShadowMap,Te.pointShadowMatrix.value=F.state.pointShadowMatrix),X.currentProgram=Fe,X.uniformsList=null,Fe}function Pl(_){if(_.uniformsList===null){let O=_.currentProgram.getUniforms();_.uniformsList=Ms.seqWithValue(O.seq,_.uniforms)}return _.uniformsList}function Il(_,O){let V=we.get(_);V.outputColorSpace=O.outputColorSpace,V.batching=O.batching,V.batchingColor=O.batchingColor,V.instancing=O.instancing,V.instancingColor=O.instancingColor,V.instancingMorph=O.instancingMorph,V.skinning=O.skinning,V.morphTargets=O.morphTargets,V.morphNormals=O.morphNormals,V.morphColors=O.morphColors,V.morphTargetsCount=O.morphTargetsCount,V.numClippingPlanes=O.numClippingPlanes,V.numIntersection=O.numClipIntersection,V.vertexAlphas=O.vertexAlphas,V.vertexTangents=O.vertexTangents,V.toneMapping=O.toneMapping}function Qu(_,O,V,X,F){O.isScene!==!0&&(O=at),Le.resetTextureUnits();let re=O.fog,ue=X.isMeshStandardMaterial?O.environment:null,_e=y===null?A.outputColorSpace:y.isXRRenderTarget===!0?y.texture.colorSpace:Dt,pe=(X.isMeshStandardMaterial?b:T).get(X.envMap||ue),Pe=X.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Fe=!!V.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Te=!!V.morphAttributes.position,Ke=!!V.morphAttributes.normal,rt=!!V.morphAttributes.color,mt=qn;X.toneMapped&&(y===null||y.isXRRenderTarget===!0)&&(mt=A.toneMapping);let xt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ot=xt!==void 0?xt.length:0,Re=we.get(X),ft=v.state.lights;if(W===!0&&(ie===!0||_!==k)){let Ht=_===k&&X.id===C;ge.setState(X,_,Ht)}let Qe=!1;X.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==ft.state.version||Re.outputColorSpace!==_e||F.isBatchedMesh&&Re.batching===!1||!F.isBatchedMesh&&Re.batching===!0||F.isBatchedMesh&&Re.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Re.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Re.instancing===!1||!F.isInstancedMesh&&Re.instancing===!0||F.isSkinnedMesh&&Re.skinning===!1||!F.isSkinnedMesh&&Re.skinning===!0||F.isInstancedMesh&&Re.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Re.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Re.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Re.instancingMorph===!1&&F.morphTexture!==null||Re.envMap!==pe||X.fog===!0&&Re.fog!==re||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==ge.numPlanes||Re.numIntersection!==ge.numIntersection)||Re.vertexAlphas!==Pe||Re.vertexTangents!==Fe||Re.morphTargets!==Te||Re.morphNormals!==Ke||Re.morphColors!==rt||Re.toneMapping!==mt||Re.morphTargetsCount!==ot)&&(Qe=!0):(Qe=!0,Re.__version=X.version);let Yt=Re.currentProgram;Qe===!0&&(Yt=Sr(X,O,F));let Bi=!1,Kt=!1,Rs=!1,pt=Yt.getUniforms(),Wt=Re.uniforms;if(he.useProgram(Yt.program)&&(Bi=!0,Kt=!0,Rs=!0),X.id!==C&&(C=X.id,Kt=!0),Bi||k!==_){he.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),pt.setValue(R,"projectionMatrix",_.projectionMatrix),pt.setValue(R,"viewMatrix",_.matrixWorldInverse);let Xt=pt.map.cameraPosition;Xt!==void 0&&Xt.setValue(R,xe.setFromMatrixPosition(_.matrixWorld)),Ze.logarithmicDepthBuffer&&pt.setValue(R,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&pt.setValue(R,"isOrthographic",_.isOrthographicCamera===!0),k!==_&&(k=_,Kt=!0,Rs=!0)}if(F.isSkinnedMesh){pt.setOptional(R,F,"bindMatrix"),pt.setOptional(R,F,"bindMatrixInverse");let Ht=F.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),pt.setValue(R,"boneTexture",Ht.boneTexture,Le))}F.isBatchedMesh&&(pt.setOptional(R,F,"batchingTexture"),pt.setValue(R,"batchingTexture",F._matricesTexture,Le),pt.setOptional(R,F,"batchingIdTexture"),pt.setValue(R,"batchingIdTexture",F._indirectTexture,Le),pt.setOptional(R,F,"batchingColorTexture"),F._colorsTexture!==null&&pt.setValue(R,"batchingColorTexture",F._colorsTexture,Le));let rn=V.morphAttributes;if((rn.position!==void 0||rn.normal!==void 0||rn.color!==void 0)&&Ee.update(F,V,Yt),(Kt||Re.receiveShadow!==F.receiveShadow)&&(Re.receiveShadow=F.receiveShadow,pt.setValue(R,"receiveShadow",F.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Wt.envMap.value=pe,Wt.flipEnvMap.value=pe.isCubeTexture&&pe.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&O.environment!==null&&(Wt.envMapIntensity.value=O.environmentIntensity),Wt.dfgLUT!==void 0&&(Wt.dfgLUT.value=Vx()),Kt&&(pt.setValue(R,"toneMappingExposure",A.toneMappingExposure),Re.needsLights&&ed(Wt,Rs),re&&X.fog===!0&&ye.refreshFogUniforms(Wt,re),ye.refreshMaterialUniforms(Wt,X,K,Q,v.state.transmissionRenderTarget[_.id]),Ms.upload(R,Pl(Re),Wt,Le)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ms.upload(R,Pl(Re),Wt,Le),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&pt.setValue(R,"center",F.center),pt.setValue(R,"modelViewMatrix",F.modelViewMatrix),pt.setValue(R,"normalMatrix",F.normalMatrix),pt.setValue(R,"modelMatrix",F.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Ht=X.uniformsGroups;for(let Xt=0,So=Ht.length;Xt<So;Xt++){let fi=Ht[Xt];le.update(fi,Yt),le.bind(fi,Yt)}}return Yt}function ed(_,O){_.ambientLightColor.needsUpdate=O,_.lightProbe.needsUpdate=O,_.directionalLights.needsUpdate=O,_.directionalLightShadows.needsUpdate=O,_.pointLights.needsUpdate=O,_.pointLightShadows.needsUpdate=O,_.spotLights.needsUpdate=O,_.spotLightShadows.needsUpdate=O,_.rectAreaLights.needsUpdate=O,_.hemisphereLights.needsUpdate=O}function td(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return y},this.setRenderTargetTextures=function(_,O,V){let X=we.get(_);X.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),we.get(_.texture).__webglTexture=O,we.get(_.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:V,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,O){let V=we.get(_);V.__webglFramebuffer=O,V.__useDefaultFramebuffer=O===void 0};let nd=R.createFramebuffer();this.setRenderTarget=function(_,O=0,V=0){y=_,H=O,S=V;let X=!0,F=null,re=!1,ue=!1;if(_){let pe=we.get(_);if(pe.__useDefaultFramebuffer!==void 0)he.bindFramebuffer(R.FRAMEBUFFER,null),X=!1;else if(pe.__webglFramebuffer===void 0)Le.setupRenderTarget(_);else if(pe.__hasExternalTextures)Le.rebindTextures(_,we.get(_.texture).__webglTexture,we.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Te=_.depthTexture;if(pe.__boundDepthTexture!==Te){if(Te!==null&&we.has(Te)&&(_.width!==Te.image.width||_.height!==Te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Le.setupDepthRenderbuffer(_)}}let Pe=_.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(ue=!0);let Fe=we.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Fe[O])?F=Fe[O][V]:F=Fe[O],re=!0):_.samples>0&&Le.useMultisampledRTT(_)===!1?F=we.get(_).__webglMultisampledFramebuffer:Array.isArray(Fe)?F=Fe[V]:F=Fe,N.copy(_.viewport),L.copy(_.scissor),z=_.scissorTest}else N.copy(Ie).multiplyScalar(K).floor(),L.copy(ke).multiplyScalar(K).floor(),z=De;if(V!==0&&(F=nd),he.bindFramebuffer(R.FRAMEBUFFER,F)&&X&&he.drawBuffers(_,F),he.viewport(N),he.scissor(L),he.setScissorTest(z),re){let pe=we.get(_.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+O,pe.__webglTexture,V)}else if(ue){let pe=O;for(let Pe=0;Pe<_.textures.length;Pe++){let Fe=we.get(_.textures[Pe]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Pe,Fe.__webglTexture,V,pe)}}else if(_!==null&&V!==0){let pe=we.get(_.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,pe.__webglTexture,V)}C=-1},this.readRenderTargetPixels=function(_,O,V,X,F,re,ue,_e=0){if(!(_&&_.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pe=we.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ue!==void 0&&(pe=pe[ue]),pe){he.bindFramebuffer(R.FRAMEBUFFER,pe);try{let Pe=_.textures[_e],Fe=Pe.format,Te=Pe.type;if(!Ze.textureFormatReadable(Fe)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ze.textureTypeReadable(Te)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=_.width-X&&V>=0&&V<=_.height-F&&(_.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+_e),R.readPixels(O,V,X,F,Ue.convert(Fe),Ue.convert(Te),re))}finally{let Pe=y!==null?we.get(y).__webglFramebuffer:null;he.bindFramebuffer(R.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(_,O,V,X,F,re,ue,_e=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pe=we.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ue!==void 0&&(pe=pe[ue]),pe)if(O>=0&&O<=_.width-X&&V>=0&&V<=_.height-F){he.bindFramebuffer(R.FRAMEBUFFER,pe);let Pe=_.textures[_e],Fe=Pe.format,Te=Pe.type;if(!Ze.textureFormatReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ze.textureTypeReadable(Te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Ke),R.bufferData(R.PIXEL_PACK_BUFFER,re.byteLength,R.STREAM_READ),_.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+_e),R.readPixels(O,V,X,F,Ue.convert(Fe),Ue.convert(Te),0);let rt=y!==null?we.get(y).__webglFramebuffer:null;he.bindFramebuffer(R.FRAMEBUFFER,rt);let mt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await tu(R,mt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Ke),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,re),R.deleteBuffer(Ke),R.deleteSync(mt),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,O=null,V=0){let X=Math.pow(2,-V),F=Math.floor(_.image.width*X),re=Math.floor(_.image.height*X),ue=O!==null?O.x:0,_e=O!==null?O.y:0;Le.setTexture2D(_,0),R.copyTexSubImage2D(R.TEXTURE_2D,V,0,0,ue,_e,F,re),he.unbindTexture()};let id=R.createFramebuffer(),sd=R.createFramebuffer();this.copyTextureToTexture=function(_,O,V=null,X=null,F=0,re=null){re===null&&(F!==0?(ss("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),re=F,F=0):re=0);let ue,_e,pe,Pe,Fe,Te,Ke,rt,mt,xt=_.isCompressedTexture?_.mipmaps[re]:_.image;if(V!==null)ue=V.max.x-V.min.x,_e=V.max.y-V.min.y,pe=V.isBox3?V.max.z-V.min.z:1,Pe=V.min.x,Fe=V.min.y,Te=V.isBox3?V.min.z:0;else{let rn=Math.pow(2,-F);ue=Math.floor(xt.width*rn),_e=Math.floor(xt.height*rn),_.isDataArrayTexture?pe=xt.depth:_.isData3DTexture?pe=Math.floor(xt.depth*rn):pe=1,Pe=0,Fe=0,Te=0}X!==null?(Ke=X.x,rt=X.y,mt=X.z):(Ke=0,rt=0,mt=0);let ot=Ue.convert(O.format),Re=Ue.convert(O.type),ft;O.isData3DTexture?(Le.setTexture3D(O,0),ft=R.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Le.setTexture2DArray(O,0),ft=R.TEXTURE_2D_ARRAY):(Le.setTexture2D(O,0),ft=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,O.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,O.unpackAlignment);let Qe=R.getParameter(R.UNPACK_ROW_LENGTH),Yt=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Bi=R.getParameter(R.UNPACK_SKIP_PIXELS),Kt=R.getParameter(R.UNPACK_SKIP_ROWS),Rs=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,xt.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,xt.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Pe),R.pixelStorei(R.UNPACK_SKIP_ROWS,Fe),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Te);let pt=_.isDataArrayTexture||_.isData3DTexture,Wt=O.isDataArrayTexture||O.isData3DTexture;if(_.isDepthTexture){let rn=we.get(_),Ht=we.get(O),Xt=we.get(rn.__renderTarget),So=we.get(Ht.__renderTarget);he.bindFramebuffer(R.READ_FRAMEBUFFER,Xt.__webglFramebuffer),he.bindFramebuffer(R.DRAW_FRAMEBUFFER,So.__webglFramebuffer);for(let fi=0;fi<pe;fi++)pt&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,we.get(_).__webglTexture,F,Te+fi),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,we.get(O).__webglTexture,re,mt+fi)),R.blitFramebuffer(Pe,Fe,ue,_e,Ke,rt,ue,_e,R.DEPTH_BUFFER_BIT,R.NEAREST);he.bindFramebuffer(R.READ_FRAMEBUFFER,null),he.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(F!==0||_.isRenderTargetTexture||we.has(_)){let rn=we.get(_),Ht=we.get(O);he.bindFramebuffer(R.READ_FRAMEBUFFER,id),he.bindFramebuffer(R.DRAW_FRAMEBUFFER,sd);for(let Xt=0;Xt<pe;Xt++)pt?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,rn.__webglTexture,F,Te+Xt):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,rn.__webglTexture,F),Wt?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ht.__webglTexture,re,mt+Xt):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Ht.__webglTexture,re),F!==0?R.blitFramebuffer(Pe,Fe,ue,_e,Ke,rt,ue,_e,R.COLOR_BUFFER_BIT,R.NEAREST):Wt?R.copyTexSubImage3D(ft,re,Ke,rt,mt+Xt,Pe,Fe,ue,_e):R.copyTexSubImage2D(ft,re,Ke,rt,Pe,Fe,ue,_e);he.bindFramebuffer(R.READ_FRAMEBUFFER,null),he.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Wt?_.isDataTexture||_.isData3DTexture?R.texSubImage3D(ft,re,Ke,rt,mt,ue,_e,pe,ot,Re,xt.data):O.isCompressedArrayTexture?R.compressedTexSubImage3D(ft,re,Ke,rt,mt,ue,_e,pe,ot,xt.data):R.texSubImage3D(ft,re,Ke,rt,mt,ue,_e,pe,ot,Re,xt):_.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,re,Ke,rt,ue,_e,ot,Re,xt.data):_.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,re,Ke,rt,xt.width,xt.height,ot,xt.data):R.texSubImage2D(R.TEXTURE_2D,re,Ke,rt,ue,_e,ot,Re,xt);R.pixelStorei(R.UNPACK_ROW_LENGTH,Qe),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Yt),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Bi),R.pixelStorei(R.UNPACK_SKIP_ROWS,Kt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Rs),re===0&&O.generateMipmaps&&R.generateMipmap(ft),he.unbindTexture()},this.initRenderTarget=function(_){we.get(_).__webglFramebuffer===void 0&&Le.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?Le.setTextureCube(_,0):_.isData3DTexture?Le.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?Le.setTexture2DArray(_,0):Le.setTexture2D(_,0),he.unbindTexture()},this.resetState=function(){H=0,S=0,y=null,he.reset(),I.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}};var go=class extends kn{constructor(){super();let e=new ai;e.deleteAttribute("uv");let t=new zt({side:At}),n=new zt,i=new Ei(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new je(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Ai(e,n,6),o=new ut;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let c=new je(e,ws(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new je(e,ws(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let u=new je(e,ws(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new je(e,ws(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let d=new je(e,ws(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let p=new je(e,ws(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function ws(s){return new ir({color:0,emissive:16777215,emissiveIntensity:s})}var Yn=(s,e,t)=>Math.max(e,Math.min(t,s)),Ot=(s,e,t)=>s+(e-s)*t,sn=(s,e,t)=>{let n=Yn((t-s)/(e-s),0,1);return n*n*(3-2*n)},Wx=s=>s<.5?4*s*s*s:1-Math.pow(-2*s+2,3)/2;var Xx=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;function Lu(){try{let s=document.createElement("canvas");return!!(s.getContext("webgl2")||s.getContext("webgl"))}catch{return!1}}function vr(s=1){let e=s>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Ou(s,e,t=.5,n="0,0,0"){let i=document.createElement("canvas");i.width=256,i.height=256;let r=i.getContext("2d"),a=r.createRadialGradient(128,128,4,128,128,126);a.addColorStop(0,`rgba(${n},0.9)`),a.addColorStop(.45,`rgba(${n},0.45)`),a.addColorStop(.8,`rgba(${n},0.1)`),a.addColorStop(1,`rgba(${n},0)`),r.fillStyle=a,r.fillRect(0,0,256,256);let o=new Qs(i),c=new je(new nn(s,e),new Lt({map:o,transparent:!0,opacity:t,depthWrite:!1}));return c.rotation.x=-Math.PI/2,c.renderOrder=-1,c}var Wc=class{constructor(){this.list=[]}to(e,t,n,i=.8,r=Wx,a=0){if(this.list=this.list.filter(o=>!(o.obj===e&&o.key===t)),i<=0){e[t]=n;return}this.list.push({obj:e,key:t,from:e[t],target:n,dur:i,fn:r,t:-a})}update(e){for(let t of this.list){if(t.t+=e,t.t<0)continue;let n=Yn(t.t/t.dur,0,1);t.obj[t.key]=Ot(t.from,t.target,t.fn(n))}return this.list=this.list.filter(t=>t.t<t.dur),this.list.length>0}},As=class{constructor(e,t={}){this.canvas=e,this.o=Object.assign({fov:30,az:.6,el:.15,dist:8,target:[0,0,0],minEl:-.15,maxEl:1.35,minDist:3,maxDist:20,drag:!0,auto:0,env:.8,exposure:1.05,pixelRatio:1.75,shadows:!1},t);let n=new po({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance"}),i=window.devicePixelRatio||1;this._ss=i<1.4&&!!window.matchMedia&&matchMedia("(pointer:fine)").matches,n.setPixelRatio(Math.min(this._ss?1.5:i,this.o.pixelRatio)),n.outputColorSpace=gt,n.toneMapping=wa,n.toneMappingExposure=this.o.exposure,n.setClearColor(0,0),this.o.shadows&&(n.shadowMap.enabled=!0,n.shadowMap.type=ma),this.renderer=n,this.scene=new kn;let r=new hi(n);this.envTex=r.fromScene(new go,.04).texture,this.scene.environment=this.envTex,this.scene.environmentIntensity=this.o.env,r.dispose(),this.camera=new _t(this.o.fov,1,.05,200),this.view={az:this.o.az,el:this.o.el,dist:this.o.dist,tx:this.o.target[0],ty:this.o.target[1],tz:this.o.target[2],fov:this.o.fov},this.tw=new Wc,this.updaters=[],this.time=0,this.visible=!1,this.idle=0,this.reduced=Xx(),this._raf=0,this._last=0,this._dirty=!0,this._bind(),this.resize(),(window.__lp3dStages=window.__lp3dStages||[]).push(this)}_bind(){let e=this.canvas,t=new ResizeObserver(()=>this.resize());t.observe(e.parentElement||e),this._ro=t;let n=new IntersectionObserver(c=>{for(let l of c)this.visible=l.isIntersecting;this.visible&&this.start()},{rootMargin:"120px"});if(n.observe(e),this._io=n,this._vis=()=>{document.hidden?this.stop():this.visible&&this.start()},document.addEventListener("visibilitychange",this._vis),!this.o.drag)return;e.style.touchAction="pan-y",e.style.cursor="grab";let i=null,r=c=>{i={x:c.clientX,y:c.clientY,az:this.view.az,el:this.view.el,id:c.pointerId,moved:!1,t:performance.now()},this.vel=0},a=c=>{if(!i||c.pointerId!==i.id)return;let l=c.clientX-i.x,u=c.clientY-i.y;if(!i.moved){if(Math.abs(l)<6&&Math.abs(u)<6)return;if(c.pointerType==="touch"&&Math.abs(u)>Math.abs(l)){i=null;return}i.moved=!0;try{e.setPointerCapture(c.pointerId)}catch{}e.style.cursor="grabbing",this.tw.list=this.tw.list.filter(p=>p.obj!==this.view||p.key!=="az"&&p.key!=="el")}let h=e.clientWidth||600,d=i.az-l/h*Math.PI*1.6;this.vel=d-this.view.az,this.view.az=d,c.pointerType!=="touch"&&(this.view.el=Yn(i.el+u/h*Math.PI,this.o.minEl,this.o.maxEl)),this.idle=0,this._dirty=!0,this.onDrag&&this.onDrag()},o=c=>{if(!i)return;let l=i.moved;if(i=null,e.style.cursor="grab",!l&&this.onTap){let u=e.getBoundingClientRect();this.onTap((c.clientX-u.left)/u.width*2-1,-((c.clientY-u.top)/u.height)*2+1)}};e.addEventListener("pointerdown",r),e.addEventListener("pointermove",a),e.addEventListener("pointerup",o),e.addEventListener("pointercancel",o),e.addEventListener("pointerleave",c=>{c.pointerType==="mouse"&&o(c)})}resize(){let e=this.canvas.parentElement||this.canvas,t=Math.max(1,e.clientWidth),n=Math.max(1,e.clientHeight);this.renderer.setSize(t,n,!1),this.canvas.style.width="100%",this.canvas.style.height="100%",this.camera.aspect=t/n,this.camera.updateProjectionMatrix(),this.w=t,this.h=n,this._dirty=!0,this.onResize&&this.onResize(t,n),this.render()}go(e,t=1.1){for(let n of Object.keys(e))if(n==="az"){let i=e.az,r=this.view.az;for(;i-r>Math.PI;)i-=Math.PI*2;for(;i-r<-Math.PI;)i+=Math.PI*2;this.tw.to(this.view,"az",i,this.reduced?0:t)}else this.tw.to(this.view,n,e[n],this.reduced?0:t);this.idle=-2,this._dirty=!0,this.start()}_applyView(){let e=this.view,t=this.camera;t.fov!==e.fov&&(t.fov=e.fov,t.updateProjectionMatrix());let n=Math.cos(e.el);t.position.set(e.tx+Math.sin(e.az)*n*e.dist,e.ty+Math.sin(e.el)*e.dist,e.tz+Math.cos(e.az)*n*e.dist),t.lookAt(e.tx,e.ty,e.tz)}start(){if(this._raf||document.hidden||window.__T)return;this._last=performance.now();let e=t=>{this._raf=0;let n=t-this._last,i=Math.min(.05,n/1e3);this._last=t,this.tick(i),this._adapt(n),this.visible&&!document.hidden&&(this._raf=requestAnimationFrame(e))};this._raf=requestAnimationFrame(e)}_adapt(e){if(e>300||(this._fn=(this._fn||0)+1,this._fm=this._fm===void 0?e:this._fm*.92+e*.08,this._fn<(this._ss?24:40)))return;let t=this.renderer.getPixelRatio(),n=this._fm>42?1:this._fm>(this._ss?19:25)?Math.min(1.5,window.devicePixelRatio||1):t;t>n+.01&&this.renderer.setPixelRatio(Math.max(n,t-(this._ss?.5:.4))),this._fn=0}stop(){this._raf&&cancelAnimationFrame(this._raf),this._raf=0}tick(e){this.time+=e,this.idle+=e,this.tw.update(e),this.o.auto&&!this.reduced&&this.idle>3&&(this.view.az+=this.o.auto*e*Math.min(1,(this.idle-3)/2));for(let t of this.updaters)t(e,this.time);this.render()}simulate(e,t=1/30){this.stop();for(let n=0;n<e;n+=t){this.time+=t,this.idle+=t,this.tw.update(t),this.o.auto&&!this.reduced&&this.idle>3&&(this.view.az+=this.o.auto*t*Math.min(1,(this.idle-3)/2));for(let i of this.updaters)i(t,this.time)}this.render()}render(){this._applyView(),this.renderer.render(this.scene,this.camera)}project(e){let t=e.clone().project(this.camera);return{x:(t.x+1)/2*this.w,y:(1-t.y)/2*this.h,z:t.z}}dispose(){this.stop(),this._ro&&this._ro.disconnect(),this._io&&this._io.disconnect(),document.removeEventListener("visibilitychange",this._vis),this.renderer.dispose()}};function Xc(s,e){if(e===yc)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===vs||e===xr){let t=s.getIndex();if(t===null){let a=[],o=s.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===vs)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var bo=class extends Rn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Zc(t)}),this.register(function(t){return new Qc(t)}),this.register(function(t){return new cl(t)}),this.register(function(t){return new ll(t)}),this.register(function(t){return new hl(t)}),this.register(function(t){return new tl(t)}),this.register(function(t){return new nl(t)}),this.register(function(t){return new il(t)}),this.register(function(t){return new sl(t)}),this.register(function(t){return new Jc(t)}),this.register(function(t){return new rl(t)}),this.register(function(t){return new el(t)}),this.register(function(t){return new ol(t)}),this.register(function(t){return new al(t)}),this.register(function(t){return new Yc(t)}),this.register(function(t){return new ul(t)}),this.register(function(t){return new dl(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Xn.extractUrlBase(e);a=Xn.resolveURL(l,this.path)}else a=Xn.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new fs(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Hu){try{a[Ye.KHR_BINARY_GLTF]=new fl(e)}catch(h){i&&i(h);return}r=JSON.parse(a[Ye.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new vl(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case Ye.KHR_MATERIALS_UNLIT:a[h]=new Kc;break;case Ye.KHR_DRACO_MESH_COMPRESSION:a[h]=new pl(r,this.dracoLoader);break;case Ye.KHR_TEXTURE_TRANSFORM:a[h]=new ml;break;case Ye.KHR_MESH_QUANTIZATION:a[h]=new xl;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function qx(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var Ye={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Yc=class{constructor(e){this.parser=e,this.name=Ye.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new me(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Dt);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new bn(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ei(u),l.distance=h;break;case"spot":l=new cr(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Dn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Kc=class{constructor(){this.name=Ye.KHR_MATERIALS_UNLIT}getMaterialType(){return Lt}extendParams(e,t,n){let i=[];e.color=new me(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Dt),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,gt))}return Promise.all(i)}},Jc=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Zc=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new qe(o,o)}return Promise.all(r)}},Qc=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},el=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},tl=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new me(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Dt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,gt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},nl=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},il=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new me().setRGB(o[0],o[1],o[2],Dt),Promise.all(r)}},sl=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},rl=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new me().setRGB(o[0],o[1],o[2],Dt),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,gt)),Promise.all(r)}},al=class{constructor(e){this.parser=e,this.name=Ye.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},ol=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},cl=class{constructor(e){this.parser=e,this.name=Ye.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},ll=class{constructor(e){this.parser=e,this.name=Ye.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},hl=class{constructor(e){this.parser=e,this.name=Ye.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},ul=class{constructor(e){this.name=Ye.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=i.byteOffset||0,l=i.byteLength||0,u=i.count,h=i.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,d,i.mode,i.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(p),u,h,d,i.mode,i.filter),p})})}else return null}},dl=class{constructor(e){this.name=Ye.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==ln.TRIANGLES&&l.mode!==ln.TRIANGLE_STRIP&&l.mode!==ln.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],d=l[0].count,p=[];for(let x of h){let g=new Ve,m=new D,f=new on,M=new D(1,1,1),v=new Ai(x.geometry,x.material,d);for(let w=0;w<d;w++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,w),c.ROTATION&&f.fromBufferAttribute(c.ROTATION,w),c.SCALE&&M.fromBufferAttribute(c.SCALE,w),v.setMatrixAt(w,g.compose(m,f,M));for(let w in c)if(w==="_COLOR_0"){let E=c[w];v.instanceColor=new tn(E.array,E.itemSize,E.normalized)}else w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"&&x.geometry.setAttribute(w,c[w]);ut.prototype.copy.call(v,x),this.parser.assignFinalMaterial(v),p.push(v)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}},Hu="glTF",yr=12,Fu={JSON:1313821514,BIN:5130562},fl=class{constructor(e){this.name=Ye.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,yr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Hu)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-yr,r=new DataView(e,yr),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===Fu.JSON){let l=new Uint8Array(e,yr+a,o);this.content=n.decode(l)}else if(c===Fu.BIN){let l=yr+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},pl=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ye.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let u in a){let h=bl[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=bl[u]||u.toLowerCase();if(a[u]!==void 0){let d=n.accessors[e.attributes[u]],p=Ts[d.componentType];l[h]=p.name,c[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){i.decodeDracoFile(u,function(p){for(let x in p.attributes){let g=p.attributes[x],m=c[x];m!==void 0&&(g.normalized=m)}h(p)},o,l,Dt,d)})})}},ml=class{constructor(){this.name=Ye.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},xl=class{constructor(){this.name=Ye.KHR_MESH_QUANTIZATION}},_o=class extends zn{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=i-t,h=(n-t)/u,d=h*h,p=d*h,x=e*l,g=x-l,m=-2*p+3*d,f=p-d,M=1-m,v=f-d+h;for(let w=0;w!==o;w++){let E=a[g+w+o],A=a[g+w+c]*u,P=a[x+w+o],H=a[x+w]*u;r[w]=M*E+v*A+m*P+f*H}return r}},$x=new on,gl=class extends _o{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return $x.fromArray(r).normalize().toArray(r),r}},ln={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ts={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Uu={9728:Mt,9729:It,9984:Ea,9985:xs,9986:Ii,9987:_n},Nu={33071:qt,33648:es,10497:ri},qc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},bl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ui={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},jx={CUBICSPLINE:void 0,LINEAR:Mi,STEP:yi},$c={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Yx(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new zt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:gn})),s.DefaultMaterial}function Ni(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Dn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Kx(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;a.push(d)}if(i){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;o.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],d=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function Jx(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Zx(s){let e,t=s.extensions&&s.extensions[Ye.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+jc(t.attributes):e=s.indices+":"+jc(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+jc(s.targets[n]);return e}function jc(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function _l(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Qx(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var eg=new Ve,vl=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new qx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?this.textureLoader=new ar(this.options.manager):this.textureLoader=new hr(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new fs(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Ni(r,o,i),Dn(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,u]of a.children.entries())r(u,o.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ye.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(Xn.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=qc[i.type],o=Ts[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new vt(l,a,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=qc[i.type],l=Ts[i.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,d=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,x=i.normalized===!0,g,m;if(p&&p!==h){let f=Math.floor(d/p),M="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+f+":"+i.count,v=t.cache.get(M);v||(g=new l(o,f*p,i.count*p/u),v=new os(g,p/u),t.cache.add(M,v)),m=new cs(v,c,d%p/u,x)}else o===null?g=new l(i.count*c):g=new l(o,d,i.count*c),m=new vt(g,c,x);if(i.sparse!==void 0){let f=qc.SCALAR,M=Ts[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,w=i.sparse.values.byteOffset||0,E=new M(a[1],v,i.sparse.count*f),A=new l(a[2],w,i.sparse.count*c);o!==null&&(m=new vt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let P=0,H=E.length;P<H;P++){let S=E[P];if(m.setX(S,A[P*c]),c>=2&&m.setY(S,A[P*c+1]),c>=3&&m.setZ(S,A[P*c+2]),c>=4&&m.setW(S,A[P*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=x}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return u.magFilter=Uu[d.magFilter]||It,u.minFilter=Uu[d.minFilter]||_n,u.wrapS=Nu[d.wrapS]||ri,u.wrapT=Nu[d.wrapT]||ri,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Mt&&u.minFilter!==It,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let a=i.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(h){l=!0;let d=new Blob([h],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(d,p){let x=d;t.isImageBitmapLoader===!0&&(x=function(g){let m=new St(g);m.needsUpdate=!0,d(m)}),t.load(Xn.resolveURL(h,r.path),x,void 0,p)})}).then(function(h){return l===!0&&o.revokeObjectURL(c),Dn(h,a),h.userData.mimeType=a.mimeType||Qx(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Ye.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Ye.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[Ye.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new ds,kt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new us,kt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return zt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[Ye.KHR_MATERIALS_UNLIT]){let h=i[Ye.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),l.push(h.extendParams(o,r,t))}else{let h=r.pbrMetallicRoughness||{};if(o.color=new me(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Dt),o.opacity=d[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",h.baseColorTexture,gt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=yt);let u=r.alphaMode||$c.OPAQUE;if(u===$c.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===$c.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Lt&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new qe(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==Lt&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Lt){let h=r.emissiveFactor;o.emissive=new me().setRGB(h[0],h[1],h[2],Dt)}return r.emissiveTexture!==void 0&&a!==Lt&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,gt)),Promise.all(l).then(function(){let h=new a(o);return r.name&&(h.name=r.name),Dn(h,r),t.associations.set(h,{materials:e}),r.extensions&&Ni(i,h,r),h})}createUniqueName(e){let t=ct.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[Ye.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Bu(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],u=Zx(l),h=i[u];if(h)a.push(h.promise);else{let d;l.extensions&&l.extensions[Ye.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Bu(new wt,l,t),i[u]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let u=a[c].material===void 0?Yx(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let p=0,x=u.length;p<x;p++){let g=u[p],m=a[p],f,M=l[p];if(m.mode===ln.TRIANGLES||m.mode===ln.TRIANGLE_STRIP||m.mode===ln.TRIANGLE_FAN||m.mode===void 0)f=r.isSkinnedMesh===!0?new js(g,M):new je(g,M),f.isSkinnedMesh===!0&&f.normalizeSkinWeights(),m.mode===ln.TRIANGLE_STRIP?f.geometry=Xc(f.geometry,xr):m.mode===ln.TRIANGLE_FAN&&(f.geometry=Xc(f.geometry,vs));else if(m.mode===ln.LINES)f=new Ks(g,M);else if(m.mode===ln.LINE_STRIP)f=new Ti(g,M);else if(m.mode===ln.LINE_LOOP)f=new Js(g,M);else if(m.mode===ln.POINTS)f=new Zs(g,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(f.geometry.morphAttributes).length>0&&Jx(f,r),f.name=t.createUniqueName(r.name||"mesh_"+e),Dn(f,r),m.extensions&&Ni(i,f,m),t.assignFinalMaterial(f),h.push(f)}for(let p=0,x=h.length;p<x;p++)t.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return r.extensions&&Ni(i,h[0],r),h[0];let d=new Qt;r.extensions&&Ni(i,d,r),t.associations.set(d,{meshes:e});for(let p=0,x=h.length;p<x;p++)d.add(h[p]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new _t(Tc.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Ri(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Dn(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],c=[];for(let l=0,u=a.length;l<u;l++){let h=a[l];if(h){o.push(h);let d=new Ve;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ys(o,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],c=[],l=[],u=[];for(let h=0,d=i.channels.length;h<d;h++){let p=i.channels[h],x=i.samplers[p.sampler],g=p.target,m=g.node,f=i.parameters!==void 0?i.parameters[x.input]:x.input,M=i.parameters!==void 0?i.parameters[x.output]:x.output;g.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",f)),c.push(this.getDependency("accessor",M)),l.push(x),u.push(g))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let d=h[0],p=h[1],x=h[2],g=h[3],m=h[4],f=[];for(let v=0,w=d.length;v<w;v++){let E=d[v],A=p[v],P=x[v],H=g[v],S=m[v];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let y=n._createAnimationTracks(E,A,P,H,S);if(y)for(let C=0;C<y.length;C++)f.push(y[C])}let M=new rr(r,void 0,f);return Dn(M,i),M})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let l=0,u=o.length;l<u;l++)a.push(n.getDependency("node",o[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let u=l[0],h=l[1],d=l[2];d!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(d,eg)});for(let p=0,x=h.length;p<x;p++)u.add(h[p]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(r.isBone===!0?u=new ls:l.length>1?u=new Qt:l.length===1?u=l[0]:u=new ut,u!==l[0])for(let h=0,d=l.length;h<d;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=a),Dn(u,r),r.extensions&&Ni(n,u,r),r.matrix!==void 0){let h=new Ve;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Qt;n.name&&(r.name=i.createUniqueName(n.name)),Dn(r,n),n.extensions&&Ni(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);let l=u=>{let h=new Map;for(let[d,p]of i.associations)(d instanceof kt||d instanceof St)&&h.set(d,p);return u.traverse(d=>{let p=i.associations.get(d);p!=null&&h.set(d,p)}),h};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,c=[];ui[r.path]===ui.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(o);let l;switch(ui[r.path]){case ui.weights:l=An;break;case ui.rotation:l=Tn;break;case ui.translation:case ui.scale:l=En;break;default:switch(n.itemSize){case 1:l=An;break;case 2:case 3:default:l=En;break}break}let u=i.interpolation!==void 0?jx[i.interpolation]:Mi,h=this._getArrayFromAccessor(n);for(let d=0,p=c.length;d<p;d++){let x=new l(c[d]+"."+ui[r.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=_l(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Tn?gl:_o;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function tg(s,e,t){let n=e.attributes,i=new en;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new D(c[0],c[1],c[2]),new D(l[0],l[1],l[2])),o.normalized){let u=_l(Ts[o.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new D,c=new D;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],p=d.min,x=d.max;if(p!==void 0&&x!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(x[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(x[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(x[2]))),d.normalized){let g=_l(Ts[d.componentType]);c.multiplyScalar(g)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new Nt;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function Bu(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){s.setAttribute(o,c)})}for(let a in n){let o=bl[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return Je.workingColorSpace!==Dt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Je.workingColorSpace}" not supported.`),Dn(s,e),tg(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Kx(s,e.targets,t):s})}var Gu=function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?o(e):o(s),r,a=WebAssembly.instantiate(i,{}).then(function(f){r=f.instance,r.exports.__wasm_call_ctors()});function o(f){for(var M=new Uint8Array(f.length),v=0;v<f.length;++v){var w=f.charCodeAt(v);M[v]=w>96?w-97:w>64?w-39:w+4}for(var E=0,v=0;v<f.length;++v)M[E++]=M[v]<60?n[M[v]]:(M[v]-60)*64+M[++v];return M.buffer.slice(0,E)}function c(f,M,v,w,E,A,P){var H=f.exports.sbrk,S=w+3&-4,y=H(S*E),C=H(A.length),k=new Uint8Array(f.exports.memory.buffer);k.set(A,C);var N=M(y,w,E,C,A.length);if(N==0&&P&&P(y,S,E),v.set(k.subarray(y,y+w*E)),H(y-H(0)),N!=0)throw new Error("Malformed buffer data: "+N)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],d=0;function p(f){var M={object:new Worker(f),pending:0,requests:{}};return M.object.onmessage=function(v){var w=v.data;M.pending-=w.count,M.requests[w.id][w.action](w.value),delete M.requests[w.id]},M}function x(f){for(var M="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),v=new Blob([M],{type:"text/javascript"}),w=URL.createObjectURL(v),E=h.length;E<f;++E)h[E]=p(w);for(var E=f;E<h.length;++E)h[E].object.postMessage({});h.length=f,URL.revokeObjectURL(w)}function g(f,M,v,w,E){for(var A=h[0],P=1;P<h.length;++P)h[P].pending<A.pending&&(A=h[P]);return new Promise(function(H,S){var y=new Uint8Array(v),C=++d;A.pending+=f,A.requests[C]={resolve:H,reject:S},A.object.postMessage({id:C,count:f,size:M,source:y,mode:w,filter:E},[y.buffer])})}function m(f){var M=f.data;if(!M.id)return self.close();self.ready.then(function(v){try{var w=new Uint8Array(M.count*M.size);c(v,v.exports[M.mode],w,M.count,M.size,M.source,v.exports[M.filter]),self.postMessage({id:M.id,count:M.count,action:"resolve",value:w},[w.buffer])}catch(E){self.postMessage({id:M.id,count:M.count,action:"reject",value:E})}})}return{ready:a,supported:!0,useWorkers:function(f){x(f)},decodeVertexBuffer:function(f,M,v,w,E){c(r,r.exports.meshopt_decodeVertexBuffer,f,M,v,w,r.exports[l[E]])},decodeIndexBuffer:function(f,M,v,w){c(r,r.exports.meshopt_decodeIndexBuffer,f,M,v,w)},decodeIndexSequence:function(f,M,v,w){c(r,r.exports.meshopt_decodeIndexSequence,f,M,v,w)},decodeGltfBuffer:function(f,M,v,w,E,A){c(r,r.exports[u[E]],f,M,v,w,r.exports[l[A]])},decodeGltfBufferAsync:function(f,M,v,w,E){return h.length>0?g(f,M,v,u[w],l[E]):a.then(function(){var A=new Uint8Array(f*M);return c(r,r.exports[u[w]],A,f,M,v,r.exports[l[E]]),A})}}}();var yl=new Map;function ku(s){if(yl.has(s))return yl.get(s);let e=new Promise((t,n)=>{let i=new bo;i.setMeshoptDecoder(Gu);let r=s.buffer.slice(s.byteOffset,s.byteOffset+s.byteLength);i.parse(r,"",a=>t(a.scene),n)});return yl.set(s,e),e}function zu(s){let e={};return s.updateMatrixWorld(!0),s.traverse(t=>{t.isMesh&&(e[t.name]=t.clone(!1))}),e}var Kn=Math.PI/180,Es=[[0,37],[14,38],[27,41.5],[38,39],[50,31],[60,20],[70,5],[76,-10],[82,-9],[87,6],[92,15],[104,17],[114,9],[126,-12],[142,-29],[162,-38],[180,-40]];function Sl(s){let e=Math.min(180,Math.abs(s));for(let t=1;t<Es.length;t++)if(e<=Es[t][0]){let[n,i]=Es[t-1],[r,a]=Es[t],o=(e-n)/(r-n);return o=o*o*(3-2*o),i+(a-i)*o}return Es[Es.length-1][1]}var vo=[[0,6],[12,9],[26,25],[36,25],[48,14],[62,5],[74,0],[180,0]];function Vu(s){let e=Math.min(180,Math.abs(s));for(let t=1;t<vo.length;t++)if(e<=vo[t][0]){let[n,i]=vo[t-1],[r,a]=vo[t],o=(e-n)/(r-n);return o=o*o*(3-2*o),i+(a-i)*o}return 0}var wl=new D(.1,Math.sin(57*Kn),-Math.cos(57*Kn)).normalize(),Wu=36*Kn;function Xu(){let e=new Float32Array(1024);for(let n=0;n<256;n++){let i=(n/255-.5)*360;e[n*4]=Sl(i)*Kn,e[n*4+1]=Vu(i)*Kn,e[n*4+3]=1}let t=new oi(e,256,1,Vt,jt);return t.minFilter=t.magFilter=Mt,t.wrapS=qt,t.needsUpdate=!0,t}function Ml(s){let e=vr(s),t=new Float32Array(4096).map(()=>e()*2-1),n=(i,r,a)=>t[(i*73856093^r*19349663^a*83492791)&4095];return(i,r,a)=>{let o=Math.floor(i),c=Math.floor(r),l=Math.floor(a),u=i-o,h=r-c,d=a-l;u=u*u*(3-2*u),h=h*h*(3-2*h),d=d*d*(3-2*d);let p=Ot;return p(p(p(n(o,c,l),n(o+1,c,l),u),p(n(o,c+1,l),n(o+1,c+1,l),u),h),p(p(n(o,c,l+1),n(o+1,c,l+1),u),p(n(o,c+1,l+1),n(o+1,c+1,l+1),u),h),d)}}var qu=()=>({uS:{value:new D(0,0,0)},uZone:{value:0},uGlow:{value:0},uTime:{value:0},uHL:{value:null}});function $u(s,e,t={}){let n=t.count||14500,i=t.seg||5,r=vr(11),a=Ml(3),o=Ml(9),c=Ml(21),l=s.geometry,u=l.attributes.position,h=l.attributes.normal,d=l.index,p=s.matrixWorld,x=new Ge().getNormalMatrix(p),g=new D,m=new D,f=new D,M=new D,v=new D,w=[],E=[],A=0,P=(B,W)=>W.fromBufferAttribute(u,B).applyMatrix4(p),H=(B,W=0)=>{let ie=B.length(),ve=Math.atan2(B.x,B.z)/Kn;return Math.asin(B.y/ie)/Kn>Sl(ve)-W};for(let B=0;B<d.count;B+=3){let W=d.getX(B),ie=d.getX(B+1),ve=d.getX(B+2);if(P(W,g),P(ie,m),P(ve,f),g.y<-.09||!H(g,6)&&!H(m,6)&&!H(f,6))continue;let xe=M.subVectors(m,g).cross(v.subVectors(f,g)).length()/2;A+=xe,w.push(W,ie,ve),E.push(A)}let S=new Float32Array(n*4),y=new Float32Array(n*4),C=new Float32Array(n*4),k=new Float32Array(n*4),N=new D,L=new D,z=new D,q=new D,Y=new D,G=new D(0,1,0),Q=0,K=0;for(;Q<n&&K++<n*6;){let B=r()*A,W=0,ie=E.length-1;for(;W<ie;){let Ae=W+ie>>1;E[Ae]<B?W=Ae+1:ie=Ae}let ve=w[W*3],xe=w[W*3+1],ze=w[W*3+2],at=r(),Oe=r();at+Oe>1&&(at=1-at,Oe=1-Oe);let tt=1-at-Oe;P(ve,g),P(xe,m),P(ze,f),N.set(0,0,0).addScaledVector(g,tt).addScaledVector(m,at).addScaledVector(f,Oe);let R=N.length(),Ne=Math.atan2(N.x,N.z)/Kn,Be=Math.asin(N.y/R)/Kn,Ze=Sl(Ne),he=Be-Ze+a(N.x*160,N.y*160,N.z*160)*1.6;if(he<0||he<4&&r()>.35+he*.16||Math.abs(N.x)>.0885||Math.abs(N.x)>.0765&&N.y<.03&&N.y>-.045&&N.z<.022&&N.z>-.034)continue;L.set(0,0,0).addScaledVector(q.fromBufferAttribute(h,ve),tt).addScaledVector(q.fromBufferAttribute(h,xe),at).addScaledVector(q.fromBufferAttribute(h,ze),Oe).applyMatrix3(x).normalize();let lt=Math.acos(Yn(N.dot(wl)/R,-1,1));z.copy(N).addScaledVector(wl,-R),z.addScaledVector(L,-z.dot(L)).normalize(),Y.crossVectors(L,z);let we=.95*Math.exp(-lt*2.2);z.addScaledVector(Y,we).normalize();let Le=sn(62,18,Math.abs(Ne))*sn(34,6,Be-Ze),T=sn(20,46,Be),b=1-T;Le>0&&(Y.set(-.55,.62,-.42),Y.addScaledVector(L,-Y.dot(L)).normalize(),z.lerp(Y,Le*.88).normalize()),b>.2&&(Y.set(0,-1,-.45),Y.addScaledVector(L,-Y.dot(L)).normalize(),z.lerp(Y,.55*b).normalize());let U=a(N.x*90,N.y*90,N.z*90),j=o(N.x*90,N.y*90,N.z*90);Y.crossVectors(L,z),z.addScaledVector(Y,U*.38+(r()-.5)*.26).normalize();let Z=sn(-40,26,Be),$=Ot(.0065,.024,Math.pow(Z,1.4))*b+T*(.03+.006*j);$=Ot($,.034+.005*j,Le),$*=.82+r()*.36,he<5&&($*=.55+he*.09);let ye=Ot(Ot(.16,.34,T),.74,Le)+j*.08+(r()-.5)*.1,te=Q*4;S[te]=N.x,S[te+1]=N.y,S[te+2]=N.z,S[te+3]=$,y[te]=L.x,y[te+1]=L.y,y[te+2]=L.z,y[te+3]=Yn(ye,.05,.95),C[te]=z.x,C[te+1]=z.y,C[te+2]=z.z,C[te+3]=r();let Me=Vu(Ne),ge=r(),ee=r();k[te]=Me>.5&&he<Me*1.25?Yn(he/Me,0,1.25)*.86+(ge-.5)*.3:2;let se=lt/Wu;k[te+1]=se<1.15?ee<.9?se*.86+(ge-.5)*.36:1.5:2;let Ee=sn(24,44,Be-Math.max(0,(Math.abs(Ne)-90)*.02))*sn(2,9,he);k[te+2]=Ee>.05&&ee<.74*Ee?.1+ge*.85:Ee>.05?1.5:2,k[te+3]=ge,Q++}let de=new lr,Ce=[],Ie=[];for(let B=0;B<=i;B++)if(Ce.push(-1,B/i,0,1,B/i,0),B<i){let W=B*2;Ie.push(W,W+1,W+2,W+1,W+3,W+2)}de.setAttribute("position",new dt(Ce,3)),de.setIndex(Ie),de.setAttribute("aR",new tn(S,4)),de.setAttribute("aN",new tn(y,4)),de.setAttribute("aD",new tn(C,4)),de.setAttribute("aL",new tn(k,4)),de.instanceCount=Q,de.boundingSphere=new Nt(new D,.2);let ke=new Ct({side:yt,uniforms:Object.assign(e,{uW:{value:t.width||43e-5},cR:{value:new me(t.root||"#060505")},cT:{value:new me(t.tip||"#15100d")},cS:{value:new me("#d9cfc4")},uKey:{value:new D(.5,.75,.6).normalize()},uRim:{value:new D(-.7,.35,-.6).normalize()},cGlow:{value:new me("#e5a35a")}}),vertexShader:`
      attribute vec4 aR, aN, aD, aL; uniform vec3 uS; uniform float uW, uTime; varying vec3 vT, vN, vV; varying float vt, vr, vk, vz; 
      vec3 curve(float t, float L, float lift){ float l = L * t; float bend = t * t; vec3 N = aN.xyz, D = aD.xyz;
        float up = sin(lift * 1.5708), al = cos(lift * 1.5708);
        // \u306F\u3058\u3081\u306F\u7ACB\u3061\u4E0A\u304C\u308A\u3001\u5148\u3078\u884C\u304F\u307B\u3069\u6D41\u308C\u306B\u305D\u3063\u3066\u5BDD\u308B
        vec3 p = aR.xyz + N * (up * l * (1. - .42 * bend)) + D * (al * l + up * l * .55 * bend) - N * (al * al * l * l * 4.6);
        return p; }
      void main(){ float t = position.y; float s = 0.; float keep = 1.;
        vec3 q = vec3(smoothstep(aL.x - .14, aL.x + .14, uS.x), smoothstep(aL.y - .16, aL.y + .16, uS.y), smoothstep(aL.z - .2, aL.z + .2, uS.z));
        q = mix(q, vec3(0.), step(1.6, vec3(aL.xyz))); float lost = max(q.x, max(q.y, q.z));
        float zn = max(uS.x * (1. - smoothstep(.0, 1.5, aL.x)), max(uS.y * (1. - step(1.9, aL.y)) * .9, uS.z * (1. - step(1.9, aL.z))));
        float L = aR.w * mix(1., .30, lost) * (1. - zn * .22), w = uW * mix(1., .05, lost) * (.75 + aD.w * .5) * (1. - zn * .34);
        if (lost > .97) w = 0.;
        vec3 p = curve(t, L, aN.w), p2 = curve(min(1., t + .08), L, aN.w), p1 = curve(max(0., t - .08), L, aN.w); vec3 T = normalize(p2 - p1 + 1e-7);
        vec4 mv = modelViewMatrix * vec4(p, 1.); vec3 Tv = normalize(mat3(modelViewMatrix) * T); vec3 V = normalize(-mv.xyz); vec3 S = normalize(cross(Tv, V) + 1e-6);
        float tp = mix(1., .28, pow(t, 1.6)); mv.xyz += S * position.x * w * tp;
        vT = normalize(mat3(modelMatrix) * T); vN = normalize(mat3(modelMatrix) * aN.xyz); vV = normalize(cameraPosition - (modelMatrix * vec4(p, 1.)).xyz); vt = t; vr = aD.w; vk = lost;
        vz = max(max(step(aL.x, 1.6) * step(.001, uS.x), step(aL.y, 1.6) * step(.001, uS.y)), step(aL.z, 1.6) * step(.001, uS.z));
        gl_Position = projectionMatrix * mv; }`,fragmentShader:`
      uniform vec3 cR, cT, cS, uKey, uRim, cGlow; uniform float uGlow; varying vec3 vT, vN, vV; varying float vt, vr, vk, vz;
      float kk(vec3 T, vec3 V, vec3 L, float p){ vec3 H = normalize(L + V); float d = dot(T, H); return pow(max(0., sqrt(max(0., 1. - d * d))), p); }
      void main(){ vec3 T = normalize(vT), N = normalize(vN), V = normalize(vV);
        vec3 base = mix(cR, cT, smoothstep(.0, 1., vt) * (.45 + vr * .55));
        float dl = dot(T, uKey); float dif = sqrt(max(0., 1. - dl * dl)) * (.42 + .58 * smoothstep(-.35, .9, dot(N, uKey)));
        float ao = mix(.38, 1., smoothstep(0., .62, vt));
        vec3 sh = normalize(T + N * (.10 + (vr - .5) * .22)), s2 = normalize(T - N * (.12 + (vr - .5) * .2));
        float sp = kk(sh, V, uKey, 120.) * .15 + kk(s2, V, uKey, 26.) * .035; sp *= smoothstep(-.2, .7, dot(N, uKey));
        float rim = kk(sh, V, uRim, 26.) * .10 * smoothstep(-.1, .8, dot(N, uRim));
        vec3 c = base * (dif * 1.9 + .50 + .35 * N.y) * ao + cS * sp * ao + vec3(.72, .86, .92) * rim * ao;
        c = mix(c, cGlow * (.35 + .65 * dif) , uGlow * vz * .0);
        gl_FragColor = vec4(c, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),De=new je(de,ke);return De.frustumCulled=!1,De}function ju(s,e={}){let t=new Pt({color:e.color||"#efece5",roughness:.62,vertexColors:!0,side:yt,sheen:.25,sheenRoughness:.6,sheenColor:new me("#fff6ea")});return t.onBeforeCompile=n=>{Object.assign(n.uniforms,{uS:s.uS,uHL:s.uHL,uGlow:s.uGlow,uTime:s.uTime,uZone:s.uZone,uWh:{value:wl}}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vLoc;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLoc = (modelMatrix * vec4(position, 1.)).xyz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vLoc; uniform vec3 uS, uWh; uniform sampler2D uHL; uniform float uGlow, uTime, uZone;`).replace("#include <color_fragment>",`#include <color_fragment>
      vec3 pl = vLoc; float ll = length(pl); float phi = atan(pl.x, pl.z), th = asin(clamp(pl.y / ll, -1., 1.));
      float fx = (phi / 6.2831853 + .5) * 255.; vec2 h0 = texture2D(uHL, vec2((floor(fx) + .5) / 256., .5)).rg, h1 = texture2D(uHL, vec2((floor(fx) + 1.5) / 256., .5)).rg; vec2 hh = mix(h0, h1, fract(fx));
      float ed = th - hh.x; float mask = smoothstep(-.02, .10, ed) * step(-.075, pl.y);
      if (abs(pl.x) > .0885) mask = 0.;
      float cd = acos(clamp(dot(pl / ll, uWh), -1., 1.)) / ${Wu.toFixed(4)};
      float rc = max(hh.y, .001);
      float lA = uS.x * smoothstep(1.25, .35, ed / rc / max(.05, uS.x)) * step(.01, hh.y);
      float lB = smoothstep(1.15, .1, cd / max(.05, uS.y * 1.1)) * smoothstep(0., .2, uS.y);
      float lC = uS.z * .62 * smoothstep(.42, .77, th);
      float thin = clamp(max(lA, max(lB, lC)), 0., 1.);
      float hairShade = mask * (1. - thin * .93);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.030, .022, .018), hairShade * .93);
      // \u3082\u3068\u306E\u751F\u3048\u969B\u30FB\u3064\u3080\u3058\u306E\u307E\u308F\u308A\u306E\u5370
      float rg = uGlow;
      float aa = fwidth(ed) * 1.6 + .006; float dash = smoothstep(.30, .36, abs(fract(phi * 9.) - .5));
      float line = smoothstep(aa, 0., abs(ed + .004)) * step(abs(phi), 1.15) * dash * step(.001, uS.x);
      float ra = 1.0, ab = fwidth(cd) * 1.6 + .022; vec3 wx = normalize(cross(uWh, vec3(1., 0., 0.))), wy = cross(uWh, wx); float an = atan(dot(pl, wx), dot(pl, wy));
      float ring = smoothstep(ab, 0., abs(cd - ra)) * smoothstep(.30, .36, abs(fract(an * 3.1831) - .5)) * step(.001, uS.y);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.78, .36, .10), clamp(line + ring, 0., 1.) * rg);
      float tint = thin * mask * rg; diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.0, .80, .58) + vec3(.05, .015, 0.), tint * .55);`)},t}function ng(s,e,t,n,i,r,a,o){return new Ct({side:At,depthWrite:!1,uniforms:{top:{value:new me(s)},mid:{value:new me(e)},low:{value:new me(t)},gnd:{value:new me(n)},sd:{value:i.clone().normalize()},sc:{value:new me(r)},sp:{value:a},ss:{value:o}},vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 d;uniform vec3 top,mid,low,gnd,sd,sc;uniform float sp,ss;void main(){vec3 n=normalize(d);float y=n.y;vec3 c=mix(low,mid,smoothstep(0.,.22,y));c=mix(c,top,smoothstep(.12,.75,y));c=mix(gnd,c,smoothstep(-.06,.015,y));float s=max(0.,dot(n,sd));c+=sc*(pow(s,ss)*sp+pow(s,8.)*sp*.03);gl_FragColor=vec4(c,1.);}"})}function ig({p:s,s:e,c:t="#ffffff",i:n=6,t:i=[0,0,0]}){let r=new je(new nn(e[0],e[1]),new Lt({color:new me(t).multiplyScalar(n),side:yt}));return r.position.set(...s),r.lookAt(new D(...i)),r}function yo(s,e={}){let t=new kn,n=new je(new nr(20,32,16),ng(e.top||"#3a4657",e.mid||"#222b38",e.low||"#151b25",e.ground||"#0b0f16",new D(0,1,0),"#ffffff",0,1));t.add(n);let i=e.boxes||[{p:[0,9,0],s:[16,7],i:4.2},{p:[0,3.6,11],s:[22,3.2],i:2.6},{p:[0,3.6,-11],s:[22,3.2],i:2.2},{p:[13,3,0],s:[9,3.4],i:2.6,c:"#eaf1ff"},{p:[-13,3,0],s:[9,3.4],i:2.2,c:"#ffeeda"}];for(let o of i)t.add(ig(o));let r=new hi(s),a=r.fromScene(t,e.blur??.015,.1,60).texture;return r.dispose(),a}var Yu=Dl("Z2xURgIAAADkNwEA+A4AAEpTT057ImFzc2V0Ijp7ImdlbmVyYXRvciI6ImdsVEYtVHJhbnNmb3JtIHY0LjUuMSIsInZlcnNpb24iOiIyLjAifSwiYWNjZXNzb3JzIjpbeyJ0eXBlIjoiU0NBTEFSIiwiY29tcG9uZW50VHlwZSI6NTEyMywiY291bnQiOjM4ODMyLCJub3JtYWxpemVkIjpmYWxzZSwiYnl0ZU9mZnNldCI6MCwiYnVmZmVyVmlldyI6MH0seyJ0eXBlIjoiVkVDMyIsImNvbXBvbmVudFR5cGUiOjUxMjAsImNvdW50Ijo2NzI0LCJub3JtYWxpemVkIjp0cnVlLCJieXRlT2Zmc2V0IjowLCJidWZmZXJWaWV3IjoxfSx7InR5cGUiOiJTQ0FMQVIiLCJjb21wb25lbnRUeXBlIjo1MTIzLCJjb3VudCI6MTUzNiwibm9ybWFsaXplZCI6ZmFsc2UsImJ5dGVPZmZzZXQiOjc3NjY0LCJidWZmZXJWaWV3IjowfSx7InR5cGUiOiJWRUMzIiwiY29tcG9uZW50VHlwZSI6NTEyMCwiY291bnQiOjQyNSwibm9ybWFsaXplZCI6dHJ1ZSwiYnl0ZU9mZnNldCI6MCwiYnVmZmVyVmlldyI6Mn0seyJ0eXBlIjoiVkVDMyIsImNvbXBvbmVudFR5cGUiOjUxMjIsImNvdW50Ijo2NzI0LCJtYXgiOlsyNjA2NywzMjc2NywxOTA3MF0sIm1pbiI6Wy0yNjA2NywtMzI3NjcsLTE5MDcwXSwibm9ybWFsaXplZCI6dHJ1ZSwiYnl0ZU9mZnNldCI6MCwiYnVmZmVyVmlldyI6M30seyJ0eXBlIjoiVkVDNCIsImNvbXBvbmVudFR5cGUiOjUxMjEsImNvdW50Ijo2NzI0LCJub3JtYWxpemVkIjp0cnVlLCJieXRlT2Zmc2V0IjowLCJidWZmZXJWaWV3Ijo0fSx7InR5cGUiOiJWRUMzIiwiY29tcG9uZW50VHlwZSI6NTEyMiwiY291bnQiOjQyNSwibWF4IjpbMjkyMTEsMzI3NjcsMjkyMTFdLCJtaW4iOlstMjkyMTEsLTMyNzY3LC0yOTIxMV0sIm5vcm1hbGl6ZWQiOnRydWUsImJ5dGVPZmZzZXQiOjAsImJ1ZmZlclZpZXciOjV9LHsidHlwZSI6IlZFQzQiLCJjb21wb25lbnRUeXBlIjo1MTIxLCJjb3VudCI6NDI1LCJub3JtYWxpemVkIjp0cnVlLCJieXRlT2Zmc2V0IjowLCJidWZmZXJWaWV3Ijo2fV0sImJ1ZmZlclZpZXdzIjpbeyJidWZmZXIiOjEsImJ5dGVPZmZzZXQiOjAsImJ5dGVMZW5ndGgiOjgwNzM2LCJ0YXJnZXQiOjM0OTYzLCJleHRlbnNpb25zIjp7IkVYVF9tZXNob3B0X2NvbXByZXNzaW9uIjp7ImJ1ZmZlciI6MCwiYnl0ZU9mZnNldCI6MCwiYnl0ZUxlbmd0aCI6MTU3NDYsIm1vZGUiOiJUUklBTkdMRVMiLCJieXRlU3RyaWRlIjoyLCJjb3VudCI6NDAzNjh9fX0seyJidWZmZXIiOjEsImJ5dGVPZmZzZXQiOjgwNzM2LCJieXRlTGVuZ3RoIjoyNjg5NiwidGFyZ2V0IjozNDk2MiwiYnl0ZVN0cmlkZSI6NCwiZXh0ZW5zaW9ucyI6eyJFWFRfbWVzaG9wdF9jb21wcmVzc2lvbiI6eyJidWZmZXIiOjAsImJ5dGVPZmZzZXQiOjE1NzQ4LCJieXRlTGVuZ3RoIjoxMjgwMiwibW9kZSI6IkFUVFJJQlVURVMiLCJmaWx0ZXIiOiJPQ1RBSEVEUkFMIiwiYnl0ZVN0cmlkZSI6NCwiY291bnQiOjY3MjR9fX0seyJidWZmZXIiOjEsImJ5dGVPZmZzZXQiOjEwNzYzMiwiYnl0ZUxlbmd0aCI6MTcwMCwidGFyZ2V0IjozNDk2MiwiYnl0ZVN0cmlkZSI6NCwiZXh0ZW5zaW9ucyI6eyJFWFRfbWVzaG9wdF9jb21wcmVzc2lvbiI6eyJidWZmZXIiOjAsImJ5dGVPZmZzZXQiOjI4NTUyLCJieXRlTGVuZ3RoIjo1ODcsIm1vZGUiOiJBVFRSSUJVVEVTIiwiZmlsdGVyIjoiT0NUQUhFRFJBTCIsImJ5dGVTdHJpZGUiOjQsImNvdW50Ijo0MjV9fX0seyJidWZmZXIiOjEsImJ5dGVPZmZzZXQiOjEwOTMzMiwiYnl0ZUxlbmd0aCI6NTM3OTIsInRhcmdldCI6MzQ5NjIsImJ5dGVTdHJpZGUiOjgsImV4dGVuc2lvbnMiOnsiRVhUX21lc2hvcHRfY29tcHJlc3Npb24iOnsiYnVmZmVyIjowLCJieXRlT2Zmc2V0IjoyOTE0MCwiYnl0ZUxlbmd0aCI6MzEyMTUsIm1vZGUiOiJBVFRSSUJVVEVTIiwiYnl0ZVN0cmlkZSI6OCwiY291bnQiOjY3MjR9fX0seyJidWZmZXIiOjEsImJ5dGVPZmZzZXQiOjE2MzEyNCwiYnl0ZUxlbmd0aCI6MjY4OTYsInRhcmdldCI6MzQ5NjIsImJ5dGVTdHJpZGUiOjQsImV4dGVuc2lvbnMiOnsiRVhUX21lc2hvcHRfY29tcHJlc3Npb24iOnsiYnVmZmVyIjowLCJieXRlT2Zmc2V0Ijo2MDM1NiwiYnl0ZUxlbmd0aCI6MTIyNDcsIm1vZGUiOiJBVFRSSUJVVEVTIiwiYnl0ZVN0cmlkZSI6NCwiY291bnQiOjY3MjR9fX0seyJidWZmZXIiOjEsImJ5dGVPZmZzZXQiOjE5MDAyMCwiYnl0ZUxlbmd0aCI6MzQwMCwidGFyZ2V0IjozNDk2MiwiYnl0ZVN0cmlkZSI6OCwiZXh0ZW5zaW9ucyI6eyJFWFRfbWVzaG9wdF9jb21wcmVzc2lvbiI6eyJidWZmZXIiOjAsImJ5dGVPZmZzZXQiOjcyNjA0LCJieXRlTGVuZ3RoIjoyMjM1LCJtb2RlIjoiQVRUUklCVVRFUyIsImJ5dGVTdHJpZGUiOjgsImNvdW50Ijo0MjV9fX0seyJidWZmZXIiOjEsImJ5dGVPZmZzZXQiOjE5MzQyMCwiYnl0ZUxlbmd0aCI6MTcwMCwidGFyZ2V0IjozNDk2MiwiYnl0ZVN0cmlkZSI6NCwiZXh0ZW5zaW9ucyI6eyJFWFRfbWVzaG9wdF9jb21wcmVzc2lvbiI6eyJidWZmZXIiOjAsImJ5dGVPZmZzZXQiOjc0ODQwLCJieXRlTGVuZ3RoIjoxMTQ0LCJtb2RlIjoiQVRUUklCVVRFUyIsImJ5dGVTdHJpZGUiOjQsImNvdW50Ijo0MjV9fX1dLCJidWZmZXJzIjpbeyJieXRlTGVuZ3RoIjo3NTk4NH0seyJieXRlTGVuZ3RoIjoxOTUxMjAsImV4dGVuc2lvbnMiOnsiRVhUX21lc2hvcHRfY29tcHJlc3Npb24iOnsiZmFsbGJhY2siOnRydWV9fX1dLCJtYXRlcmlhbHMiOlt7Im5hbWUiOiJwbGFzdGVyIiwiZG91YmxlU2lkZWQiOnRydWUsInBick1ldGFsbGljUm91Z2huZXNzIjp7ImJhc2VDb2xvckZhY3RvciI6WzAuODE0ODQ2NTc1MjYwMTYyNCwwLjc5MTI5NzkxMjU5NzY1NjIsMC43Mzc5MTAzODk5MDAyMDc1LDFdLCJyb3VnaG5lc3NGYWN0b3IiOjAuNTUwMDAwMDExOTIwOTI5LCJtZXRhbGxpY0ZhY3RvciI6MH19LHsibmFtZSI6ImJyYXNzIiwiZG91YmxlU2lkZWQiOnRydWUsInBick1ldGFsbGljUm91Z2huZXNzIjp7ImJhc2VDb2xvckZhY3RvciI6WzAuNDg1MTQ5OTQ5Nzg5MDQ3MjQsMC4yNTgxODI4NTM0NjAzMTE5LDAuMDc2MTg1MzgyOTAyNjIyMjIsMV0sInJvdWdobmVzc0ZhY3RvciI6MC4zMDAwMDAwMTE5MjA5Mjg5Nn19XSwibWVzaGVzIjpbeyJuYW1lIjoiaGVhZC4wMDEiLCJwcmltaXRpdmVzIjpbeyJhdHRyaWJ1dGVzIjp7Ik5PUk1BTCI6MSwiUE9TSVRJT04iOjQsIkNPTE9SXzAiOjV9LCJtb2RlIjo0LCJtYXRlcmlhbCI6MCwiaW5kaWNlcyI6MH1dfSx7Im5hbWUiOiJzdGFuZCIsInByaW1pdGl2ZXMiOlt7ImF0dHJpYnV0ZXMiOnsiTk9STUFMIjozLCJQT1NJVElPTiI6NiwiQ09MT1JfMCI6N30sIm1vZGUiOjQsIm1hdGVyaWFsIjoxLCJpbmRpY2VzIjoyfV19XSwibm9kZXMiOlt7Im5hbWUiOiJoZWFkIiwidHJhbnNsYXRpb24iOlswLjAwMDAzMDY4ODk0MTQ3ODcyOTI1LC0wLjA5MTY2NTE2MzYzNjIwNzU4LC0wLjAxMTUxMzIxODI4MzY1MzI2XSwic2NhbGUiOlswLjIxNTE4Mzg2OTAwNDI0OTU3LDAuMjE1MTgzODY5MDA0MjQ5NTcsMC4yMTUxODM4NjkwMDQyNDk1N10sIm1lc2giOjB9LHsibmFtZSI6InN0YW5kIiwidHJhbnNsYXRpb24iOlswLC0wLjI4OTIzMDMzMTc3ODUyNjMsMF0sInNjYWxlIjpbMC4wODc0OTk5OTEwNTkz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");async function Ku(s,e={}){let t=new As(s,{fov:24,az:.55,el:.08,dist:1.18,target:[0,-.095,0],minEl:-.1,maxEl:1.25,env:.75,exposure:1.08,auto:.07,pixelRatio:2});t.renderer.toneMapping=ms,t.scene.environment=yo(t.renderer,{top:"#a8bdb4",mid:"#6f877d",low:"#3f564d",ground:"#24382f",boxes:[{p:[3,7,6],s:[7,4],i:4,c:"#fff1dc"},{p:[-8,3,-4],s:[3,7],i:3,c:"#dff0ea"},{p:[9,1,-2],s:[2,6],i:1.4,c:"#ffe3bd"}]});let n=new bn("#fff0dc",1.7);n.position.set(.5,.75,.6),t.scene.add(n);let i=new bn("#cfe9df",.9);i.position.set(-.7,.35,-.6),t.scene.add(i);let r=await ku(Yu),a=zu(r),o=qu();o.uHL.value=Xu(),a.head.material=ju(o,{color:"#f1ece2"}),a.stand.material=new zt({color:"#cfa268",metalness:1,roughness:.28}),t.scene.add(r),r.updateMatrixWorld(!0);let c=Math.min(window.innerWidth,9999)<700,l=$u(a.head,o,{count:e.count||(c?11500:16e3),width:c?48e-5:42e-5});t.scene.add(l);let u=Ou(.42,.42,.55,"4,18,12");u.position.y=-.3775,t.scene.add(u);let h={zone:-1,amt:0,a:0,b:0,c:0,glow:0},d=()=>{let g=t.w/t.h,m=g<1.05?1.22:t.w<700?1.1:1;return{"-1":{az:.55,el:.08,dist:1.18*m,ty:-.095,tx:0,tz:0},0:{az:.42,el:.26,dist:.66*m,ty:.022,tx:0,tz:.01},1:{az:3.32,el:.8,dist:.64*m,ty:.045,tx:0,tz:-.01},2:{az:.75,el:.66,dist:.7*m,ty:.035,tx:0,tz:0}}};t.updaters.push((g,m)=>{o.uS.value.set(h.a,h.b,h.c),o.uGlow.value=h.glow,o.uTime.value=m});let p=(g=1)=>{let m=h.amt;t.tw.to(h,"a",h.zone===0?m:0,g),t.tw.to(h,"b",h.zone===1?m:0,g),t.tw.to(h,"c",h.zone===2?m:0,g),t.tw.to(h,"glow",h.zone>=0?1:0,g),t.start()},x={stage:t,U:o,hair:l,state:h,zone(g,m){h.zone=g,m!==void 0&&(h.amt=m),t.o.auto=g<0?.07:0,t.go(d()[g],1.4),p(1.3)},amount(g){h.amt=Yn(g,0,1),p(.25)},dispose(){t.dispose()}};return t.onResize=()=>{h.zone<0&&!t.tw.list.length&&Object.assign(t.view,d()[-1])},t.onResize(),x}async function Ju(s,e={}){let t=new As(s,{fov:22,az:-.42,el:.24,dist:12.6,target:[0,-.1,0],minEl:0,maxEl:.7,env:.8,exposure:1.05,pixelRatio:1.9});t.renderer.toneMapping=ms,t.renderer.localClippingEnabled=!0,t.scene.environment=yo(t.renderer,{top:"#ffffff",mid:"#e9e2d3",low:"#c9c0ae",ground:"#a59b86",boxes:[{p:[4,8,6],s:[9,5],i:2.4},{p:[-9,3,4],s:[3,8],i:1.4,c:"#eaf5ef"}]});let n=new bn("#fff3e2",1.5);n.position.set(4,7,6),t.scene.add(n);let i=new Qt;t.scene.add(i);let r=5,a=3.2,o=1.5,c=[-1.65,0,1.65],l=vr(7),u=(L,z)=>1.15+.035*Math.sin(L*2.1+.6)+.03*Math.sin(L*4.7+z*2)-c.reduce((q,Y)=>q+.11*Math.exp(-(((L-Y)/.13)**2)-((z-o/2)/.22)**2),0),h=L=>.87+.075*Math.sin(L*9.5)+.03*Math.sin(L*3.1),d=L=>-1.02+.1*Math.sin(L*2.4+1)+.04*Math.sin(L*6.1),p=-1.75,x={t:{value:0},dep:{value:[1,1,1]},act:{value:[1,1,1]},hi:{value:-1},time:{value:0}},g=new je(new nn(r,a+.4,1,1),new Ct({transparent:!0,uniforms:x,vertexShader:"varying vec2 p;varying vec3 vw;void main(){p=position.xy+vec2(0.,-.3);vec4 w=modelMatrix*vec4(position,1.);vw=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec2 p;varying vec3 vw;uniform float dep[3];uniform float act[3];uniform float time;uniform float hi;
      float h2(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5);}
      float vn(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
      float topf(float x){float y=1.15+.035*sin(x*2.1+.6)+.03*sin(x*4.7+${o.toFixed(2)});for(int i=0;i<3;i++){float c=float(i-1)*1.65;y-=.11*exp(-pow((x-c)/.13,2.));}return y;}
      void main(){float x=p.x,y=p.y;float ty=topf(x);if(y>ty||y<${p.toFixed(2)})discard;
        float l1=.87+.075*sin(x*9.5)+.03*sin(x*3.1),l2=-1.02+.10*sin(x*2.4+1.)+.04*sin(x*6.1);
        vec3 c; float n=vn(p*vec2(9.,14.)),f=vn(vec2(p.x*3.+p.y*1.5,p.y*26.+vn(p*4.)*6.));
        vec3 epi=vec3(.93,.70,.56)-.05*n, der=mix(vec3(.965,.80,.73),vec3(.93,.72,.66),f*.55);
        c=mix(der,epi,smoothstep(-.012,.012,y-l1)); c=mix(vec3(.97,.90,.80),c,smoothstep(.085,.050,ty-y)*0.+step(.055,ty-y)); 
        // \u76AE\u4E0B\u7D44\u7E54\uFF1A\u307E\u308B\u3044\u7C92
        vec2 g=p*4.4;g.x+=step(1.,mod(floor(g.y),2.))*.5;vec2 id=floor(g),q=fract(g)-.5;q+=(vec2(h2(id),h2(id+7.))-.5)*.16;float d=length(q);vec3 fat=mix(vec3(.985,.86,.50),vec3(.93,.74,.36),smoothstep(.30,.50,d));fat+=.10*smoothstep(.22,.0,length(q-vec2(-.10,.12)));
        c=mix(fat,c,smoothstep(-.02,.02,y-l2)); c*=1.-.10*smoothstep(.06,.0,abs(y-l2));
        for(int i=0;i<3;i++){float cx=float(i-1)*1.65;float dp=dep[i];float a=act[i];float yb=mix(.05,-1.12,dp);
          // \u6BDB\u3092\u5305\u3080\u7BA1\uFF08\u6BDB\u5305\uFF09\u3068\u3001\u305D\u306E\u5148\u306E\u3075\u304F\u3089\u307F\uFF08\u6BDB\u7403\uFF09
          float w=mix(.145,.170,smoothstep(ty,yb,y));float tube=abs(x-cx-.02*sin(y*3.))-w;float bl=length((p-vec2(cx,yb+.10))*vec2(1.,.82))-mix(.17,.30,a);float s=min(max(tube,yb+.06-y),bl);
          float aa=.012;c=mix(c,vec3(.86,.55,.48),smoothstep(aa,-aa,s-.035));c=mix(c,vec3(.985,.86,.80),smoothstep(aa,-aa,s));float s3=min(max(abs(x-cx-.02*sin(y*3.))-w*.62,yb+.10-y),length((p-vec2(cx,yb+.10))*vec2(1.,.82))-mix(.11,.22,a));c=mix(c,mix(vec3(.95,.76,.68),vec3(.90,.60,.50),a*.7),smoothstep(aa,-aa,s3));
          // \u76AE\u8102\u817A
          vec2 sq=p-vec2(cx+.25,.44);float sb=min(length(sq*vec2(1.,.85))-.115,min(length(sq-vec2(.10,-.13))-.085,length(sq-vec2(-.04,-.17))-.08));c=mix(c,vec3(.97,.80,.46),smoothstep(aa,-aa,sb));c=mix(c,vec3(.99,.90,.64),smoothstep(aa,-aa,sb+.045));
          // \u6BDB\u4E73\u982D\u3068\u3001\u305D\u3053\u3078\u6765\u308B\u8840\u7BA1\uFF08\u6210\u9577\u671F\u306F\u8D64\u304F\u3001\u306B\u304E\u3084\u304B\uFF09
          vec2 dq=p-vec2(cx,yb+.02);float dpap=length(dq*vec2(1.,.75))-.075;
          float vA=abs(x-cx+.10*sin(y*6.+1.)*smoothstep(yb,yb-.4,y)-.03)-.018;float vB=abs(x-cx+.12*sin(y*5.+3.)*smoothstep(yb,yb-.5,y)+.05)-.016;float below=step(y,yb+.03);
          float pulse=.5+.5*sin(y*14.+time*4.);c=mix(c,mix(vec3(.80,.30,.28),vec3(.95,.45,.36),pulse*a),smoothstep(aa,-aa,vA)*below*(.25+.75*a));c=mix(c,vec3(.36,.42,.66),smoothstep(aa,-aa,vB)*below*(.25+.65*a));
          c=mix(c,mix(vec3(.84,.58,.52),vec3(.86,.28,.26),a),smoothstep(aa,-aa,dpap));
          // \u9078\u3093\u3067\u3044\u306A\u3044\u5834\u6240\u306F\u3001\u5C11\u3057\u3046\u3059\u304F
          if(hi>-.5){float me=1.-step(.5,abs(hi-float(i)));float zone=smoothstep(.86,.70,abs(x-cx));c=mix(c,mix(c,vec3(.97,.94,.88),.62),zone*(1.-me));}
        }
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`}));g.position.set(0,-.3,o/2+.001),i.add(g);let m=150,f=24,M=new nn(r,o,m,f);{let L=M.attributes.position,z=[];for(let q=0;q<L.count;q++){let Y=L.getX(q),G=-L.getY(q);L.setXYZ(q,Y,u(Y,G),G);let Q=.97+l()*.05;z.push(.955*Q,.8*Q,.7*Q)}M.setAttribute("color",new dt(z,3)),M.computeVertexNormals()}i.add(new je(M,new zt({vertexColors:!0,roughness:.75,side:yt})));let v=(L,z)=>{let Y=new wt,G=[],Q=[],K=[],de=[["#efc0a2",0],["#efc0a2",1],["#eec1b2",1],["#e6b0a2",2],["#f3d384",2],["#e8bd62",3]];for(let Ce=0;Ce<=40;Ce++){let Ie=-o/2+o*Ce/40;[u(L,Ie),h(L)+.05*Math.sin(Ie*8),h(L)+.05*Math.sin(Ie*8),d(L)+.06*Math.sin(Ie*5),d(L)+.06*Math.sin(Ie*5),p].forEach((De,B)=>{G.push(L,De,Ie);let W=new me(de[B][0]).multiplyScalar(z>0?.8:.88);Q.push(W.r,W.g,W.b)})}for(let Ce=0;Ce<40;Ce++)for(let Ie of[0,2,4]){let ke=Ce*6+Ie,De=ke+6;z>0?K.push(ke,De,ke+1,De,De+1,ke+1):K.push(ke,ke+1,De,De,ke+1,De+1)}Y.setAttribute("position",new dt(G,3)),Y.setAttribute("color",new dt(Q,3)),Y.setIndex(K),Y.computeVertexNormals(),i.add(new je(Y,new Lt({vertexColors:!0,side:yt,toneMapped:!1})))};v(-r/2,1),v(r/2,-1);let w=new je(new nn(r,o),new zt({color:"#d9ac50"}));w.rotation.x=Math.PI/2,w.position.y=p,i.add(w);let E=new Pt({color:"#1d1512",roughness:.42,clearcoat:.5,clearcoatRoughness:.35}),A=()=>{let L=new je(new wt,E);return i.add(L),L},P=(L,z,q,Y,G,Q)=>{let Ce=[],Ie=[],ke=[],De=B=>{let W=Y*B,ie=Math.max(0,q+W-1);return[z+.02*Math.sin((q+W)*3)*(ie>0?0:1)+ie*ie*.1,q+W-ie*ie*.035,o/2+.03+Math.min(1,ie*1.5)*.02]};for(let B=0;B<=40;B++){let W=B/40,ie=De(W),ve=De(Math.min(1,W+.01)),xe=ve[0]-ie[0],ze=ve[1]-ie[1],at=Math.hypot(xe,ze)||1,Oe=xe/at,tt=ze/at,R=G*(1-.55*Math.pow(W,3))*(1+Q*Math.exp(-((W*Y/.1)**2)))*(B===0?.35:1);for(let Ne=0;Ne<12;Ne++){let Be=Ne/12*Math.PI*2,Ze=Math.cos(Be),he=Math.sin(Be);Ce.push(ie[0]+tt*Ze*R,ie[1]-Oe*Ze*R,ie[2]+he*R),Ie.push(tt*Ze,-Oe*Ze,he)}}for(let B=0;B<40;B++)for(let W=0;W<12;W++){let ie=B*12+W,ve=B*12+(W+1)%12;ke.push(ie,ie+12,ve,ve,ie+12,ve+12)}L.geometry.setAttribute("position",new dt(Ce,3)),L.geometry.setAttribute("normal",new dt(Ie,3)),L.geometry.setIndex(ke),L.geometry.computeBoundingSphere()},H=c.map(A),S=c.map(A),y=A();y.visible=!1;let C={t:0,thin:0,thinT:0,hi:-1,play:!1};function k(L,z){let q=c[L],Y=C.thin,G,Q,K,de,Ce=Ot(.066,.03,Y),Ie=0,ke=0,De=Ot(.62,.3,Y);if(z<De){let B=z/De;G=sn(0,.22,B),Q=sn(.02,.2,B)*1,K=Ot(.05,-1.12,G)+.1,de=.55+(.35+1)*G+Ot(1.25,.45,Y)*B,Ie=.75*Q}else if(z<De+.12){let B=(z-De)/.12;G=1-sn(0,1,B),Q=1-sn(0,.7,B),K=Ot(.05,-1.12,G)+.1,de=.55+1.35+Ot(1.25,.45,Y)-(1-G)*1.17*1,Ie=.55}else{let B=(z-De-.12)/(1-De-.12);G=0,Q=0,K=.15,de=.55+1.35+Ot(1.25,.45,Y)-1.17,Ie=.55,ke=sn(.8,1,B)}return{cx:q,dep:G,act:Q,y0:K,len:de,rad:Ce,club:Ie,fall:ke}}let N=()=>{let L=Ot(.62,.3,C.thin);return[L*.55,L+.055,L+.12+(.88-L)*.3]};return t.updaters.push((L,z)=>{C.thin+=(C.thinT-C.thin)*Math.min(1,L*3);let q=N();C.play&&(C.t+=L/20),x.time.value=z,x.hi.value=C.hi,c.forEach((Y,G)=>{let Q=(q[G]+C.t)%1,K=k(G,Q);x.dep.value[G]=K.dep,x.act.value[G]=K.act,P(H[G],K.cx,K.y0+K.fall*1.6,K.len,K.rad,K.club),H[G].visible=K.fall<.98,H[G].material=E,H[G].position.set(K.fall*K.fall*.5,-K.fall*K.fall*.2,K.fall*.25),S[G].visible=K.fall>.05,S[G].visible&&P(S[G],K.cx,.15-0,.45*K.fall+.05,K.rad*.7,.4)})}),t.onResize=(L,z)=>{let q=L/z;t.view.dist=q>1.6?13.2:q>1.1?16:20.5},t.onResize(t.w,t.h),{stage:t,state:C,root:i,thin(L){C.thinT=L?1:0,t.start()},focus(L){C.hi=L,t.go({tx:L<0?0:c[L]*.45,az:L<0?-.42:-.42+L*.3},1)},play(L){if(C.play=L,!L){let z=C.t;t.tw.to(C,"t",Math.ceil(z-1e-6),1.6)}t.start()},phaseOf(L){let z=(N()[L]+C.t)%1,q=Ot(.62,.3,C.thin);return z<q?0:z<q+.12?1:2},dispose(){t.dispose()}}}return hd(rg);})();
