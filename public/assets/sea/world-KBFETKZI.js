var Ch=0,Vl=1,Rh=2;var Bi=1,Ih=2,ws=3,_i=0,Ht=1,Yt=2,Oi=0,Cs=1,Gi=2,kl=3,zl=4,Ph=5;var Hi=100,Dh=101,Lh=102,Fh=103,Nh=104,Uh=200,Bh=201,Oh=202,Gh=203,Wl=204,Xl=205,Hh=206,Vh=207,kh=208,zh=209,Wh=210,Xh=211,Jh=212,Kh=213,Zh=214,va=0,Ma=1,ya=2,hs=3,Sa=4,ba=5,Aa=6,Ea=7,no=0,Yh=1,qh=2,Un=0,Jl=1,Kl=2,Zl=3,Yl=4,ql=5,Ql=6,jl=7;var $l=300,$n=301,xi=302,Ar=303,Er=304,us=1e3,Pn=1001,Ta=1002,wt=1003,io=1004;var ec=1005;var Nt=1006,Qh=1007;var ei=1008;var sn=1009,tc=1010,nc=1011,Rs=1012,so=1013,Sn=1014,tn=1015,bn=1016,ro=1017,ao=1018,Vi=1020,ic=35902,sc=35899,rc=1021,ac=1022,un=1023,Ln=1026,Bn=1027,oo=1028,lo=1029,vi=1030,co=1031;var ho=1033,Tr=33776,wr=33777,Cr=33778,Rr=33779,uo=35840,fo=35841,po=35842,mo=35843,go=36196,_o=37492,xo=37496,vo=37488,Mo=37489,Ir=37490,yo=37491,So=37808,bo=37809,Ao=37810,Eo=37811,To=37812,wo=37813,Co=37814,Ro=37815,Io=37816,Po=37817,Do=37818,Lo=37819,Fo=37820,No=37821,Uo=36492,Bo=36494,Oo=36495,Go=36283,Ho=36284,Pr=36285,Vo=36286;var Ks=2300,wa=2301,ga=2302,Rl=2303,Il=2400,Pl=2401,Dl=2402;var jh=3200;var ko=0,$h=1,ti="",on="srgb",Di="srgb-linear",Zs="linear",xt="srgb";var _a=7680;var eu=519,tu=512,nu=513,iu=514,oc=515,su=516,ru=517,lc=518,cc=519,au=35044;var hc="300 es",pn=2e3,ds=2001;function md(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var gd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(gd.Float16Array=Float16Array);function _d(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function fs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ou(){let i=fs("canvas");return i.style.display="block",i}var Xc={},ps=null;function uc(...i){let e="THREE."+i.shift();ps?ps("log",e,...i):console.log(e,...i)}function lu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ke(...i){i=lu(i);let e="THREE."+i.shift();if(ps)ps("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Xe(...i){i=lu(i);let e="THREE."+i.shift();if(ps)ps("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Dn(...i){let e=i.join(" ");e in Xc||(Xc[e]=!0,Ke(...i))}function cu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var hu={[va]:va,[ya]:Aa,[Sa]:Sa,[hs]:ba,[Ma]:Ma,[Aa]:ya,[Ea]:Ea,[ba]:hs},Fn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var nl=Math.PI/180,Ca=180/Math.PI;function Is(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Wt[i&255]+Wt[i>>8&255]+Wt[i>>16&255]+Wt[i>>24&255]+"-"+Wt[e&255]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[t&63|128]+Wt[t>>8&255]+"-"+Wt[t>>16&255]+Wt[t>>24&255]+Wt[n&255]+Wt[n>>8&255]+Wt[n>>16&255]+Wt[n>>24&255]).toLowerCase()}function ht(i,e,t){return Math.max(e,Math.min(t,i))}function xd(i,e){return(i%e+e)%e}function il(i,e,t){return(1-t)*i+t*e}function zo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function dc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function vd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=dc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Md(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=dc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var xc=class xc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};xc.prototype.isVector2=!0;var me=xc,nn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(d!==x||l!==u||c!==f||h!==p){let _=l*u+c*f+h*p+d*x;_<0&&(u=-u,f=-f,p=-p,x=-x,_=-_);let g=1-o;if(_<.9995){let b=Math.acos(_),T=Math.sin(b);g=Math.sin(g*b)/T,o=Math.sin(o*b)/T,l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+x*o}else{l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+x*o;let b=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=b,c*=b,h*=b,d*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*d+l*f-c*u,e[t+1]=l*p+h*u+c*d-o*f,e[t+2]=c*p+h*f+o*u-l*d,e[t+3]=h*p-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},vc=class vc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Jc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Jc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return sl.copy(this).projectOnVector(e),this.sub(sl)}reflect(e){return this.sub(sl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};vc.prototype.isVector3=!0;var F=vc,sl=new F,Jc=new nn,Mc=class Mc{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],x=s[0],_=s[3],g=s[6],b=s[1],T=s[4],A=s[7],w=s[2],S=s[5],m=s[8];return r[0]=a*x+o*b+l*w,r[3]=a*_+o*T+l*S,r[6]=a*g+o*A+l*m,r[1]=c*x+h*b+d*w,r[4]=c*_+h*T+d*S,r[7]=c*g+h*A+d*m,r[2]=u*x+f*b+p*w,r[5]=u*_+f*T+p*S,r[8]=u*g+f*A+p*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,p=t*d+n*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=d*x,e[1]=(s*c-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=u*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Dn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(rl.makeScale(e,t)),this}rotate(e){return Dn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(rl.makeRotation(-e)),this}translate(e,t){return Dn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(rl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Mc.prototype.isMatrix3=!0;var Qe=Mc,rl=new Qe,Kc=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zc=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yd(){let i={enabled:!0,workingColorSpace:Di,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===xt&&(s.r=Zn(s.r),s.g=Zn(s.g),s.b=Zn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xt&&(s.r=cs(s.r),s.g=cs(s.g),s.b=cs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ti?Zs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Di]:{primaries:e,whitePoint:n,transfer:Zs,toXYZ:Kc,fromXYZ:Zc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:e,whitePoint:n,transfer:xt,toXYZ:Kc,fromXYZ:Zc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),i}var ct=yd();function Zn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function cs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Zi,Ra=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Zi===void 0&&(Zi=fs("canvas")),Zi.width=e.width,Zi.height=e.height;let s=Zi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Zi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=fs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Zn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Zn(t[n]/255)*255):t[n]=Zn(t[n]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Sd=0,ms=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=Is(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(al(s[a].image)):r.push(al(s[a]))}else r=al(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function al(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ra.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}var bd=0,ol=new F,Kt=class i extends Fn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Pn,s=Pn,r=Nt,a=ei,o=un,l=sn,c=i.DEFAULT_ANISOTROPY,h=ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=Is(),this.name="",this.source=new ms(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ol).x}get height(){return this.source.getSize(ol).y}get depth(){return this.source.getSize(ol).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$l)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case us:e.x=e.x-Math.floor(e.x);break;case Pn:e.x=e.x<0?0:1;break;case Ta:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case us:e.y=e.y-Math.floor(e.y);break;case Pn:e.y=e.y<0?0:1;break;case Ta:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=$l;Kt.DEFAULT_ANISOTROPY=1;var yc=class yc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ht(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],x=l[2],_=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(p-_)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(p+_)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,A=(f+1)/2,w=(g+1)/2,S=(h+u)/4,m=(d+x)/4,y=(p+_)/4;return T>A&&T>w?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=S/n,r=m/n):A>w?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=S/s,r=y/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=m/r,s=y/r),this.set(n,s,r,t),this}let b=Math.sqrt((_-p)*(_-p)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(_-p)/b,this.y=(d-x)/b,this.z=(u-h)/b,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};yc.prototype.isVector4=!0;var pt=yc,Ia=class extends Fn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Kt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Nt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ms(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},en=class extends Ia{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ys=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=wt,this.minFilter=wt,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pa=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=wt,this.minFilter=wt,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var to=class to{constructor(e,t,n,s,r,a,o,l,c,h,d,u,f,p,x,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,u,f,p,x,_)}set(e,t,n,s,r,a,o,l,c,h,d,u,f,p,x,_){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=x,g[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new to().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Yi.setFromMatrixColumn(e,0).length(),r=1/Yi.setFromMatrixColumn(e,1).length(),a=1/Yi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,p=o*h,x=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+p*c,t[5]=u-x*c,t[9]=-o*l,t[2]=x-u*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,p=c*h,x=c*d;t[0]=u+x*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=x+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,p=c*h,x=c*d;t[0]=u-x*o,t[4]=-a*d,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=x-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,f=a*d,p=o*h,x=o*d;t[0]=l*h,t[4]=p*c-f,t[8]=u*c+x,t[1]=l*d,t[5]=x*c+u,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=x-u*d,t[8]=p*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+p,t[10]=u-x*d}else if(e.order==="XZY"){let u=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+x,t[5]=a*h,t[9]=f*d-p,t[2]=p*d-f,t[6]=o*h,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ad,e,Ed)}lookAt(e,t,n){let s=this.elements;return rn.subVectors(e,t),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),li.crossVectors(n,rn),li.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),li.crossVectors(n,rn)),li.normalize(),Hr.crossVectors(rn,li),s[0]=li.x,s[4]=Hr.x,s[8]=rn.x,s[1]=li.y,s[5]=Hr.y,s[9]=rn.y,s[2]=li.z,s[6]=Hr.z,s[10]=rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],x=n[6],_=n[10],g=n[14],b=n[3],T=n[7],A=n[11],w=n[15],S=s[0],m=s[4],y=s[8],P=s[12],C=s[1],N=s[5],B=s[9],L=s[13],R=s[2],O=s[6],W=s[10],H=s[14],$=s[3],V=s[7],K=s[11],re=s[15];return r[0]=a*S+o*C+l*R+c*$,r[4]=a*m+o*N+l*O+c*V,r[8]=a*y+o*B+l*W+c*K,r[12]=a*P+o*L+l*H+c*re,r[1]=h*S+d*C+u*R+f*$,r[5]=h*m+d*N+u*O+f*V,r[9]=h*y+d*B+u*W+f*K,r[13]=h*P+d*L+u*H+f*re,r[2]=p*S+x*C+_*R+g*$,r[6]=p*m+x*N+_*O+g*V,r[10]=p*y+x*B+_*W+g*K,r[14]=p*P+x*L+_*H+g*re,r[3]=b*S+T*C+A*R+w*$,r[7]=b*m+T*N+A*O+w*V,r[11]=b*y+T*B+A*W+w*K,r[15]=b*P+T*L+A*H+w*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],p=e[3],x=e[7],_=e[11],g=e[15],b=l*f-c*u,T=o*f-c*d,A=o*u-l*d,w=a*f-c*h,S=a*u-l*h,m=a*d-o*h;return t*(x*b-_*T+g*A)-n*(p*b-_*w+g*S)+s*(p*T-x*w+g*m)-r*(p*A-x*S+_*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],p=e[12],x=e[13],_=e[14],g=e[15],b=t*o-n*a,T=t*l-s*a,A=t*c-r*a,w=n*l-s*o,S=n*c-r*o,m=s*c-r*l,y=h*x-d*p,P=h*_-u*p,C=h*g-f*p,N=d*_-u*x,B=d*g-f*x,L=u*g-f*_,R=b*L-T*B+A*N+w*C-S*P+m*y;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/R;return e[0]=(o*L-l*B+c*N)*O,e[1]=(s*B-n*L-r*N)*O,e[2]=(x*m-_*S+g*w)*O,e[3]=(u*S-d*m-f*w)*O,e[4]=(l*C-a*L-c*P)*O,e[5]=(t*L-s*C+r*P)*O,e[6]=(_*A-p*m-g*T)*O,e[7]=(h*m-u*A+f*T)*O,e[8]=(a*B-o*C+c*y)*O,e[9]=(n*C-t*B-r*y)*O,e[10]=(p*S-x*A+g*b)*O,e[11]=(d*A-h*S-f*b)*O,e[12]=(o*P-a*N-l*y)*O,e[13]=(t*N-n*P+s*y)*O,e[14]=(x*T-p*w-_*b)*O,e[15]=(h*w-d*T+u*b)*O,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,p=r*d,x=a*h,_=a*d,g=o*d,b=l*c,T=l*h,A=l*d,w=n.x,S=n.y,m=n.z;return s[0]=(1-(x+g))*w,s[1]=(f+A)*w,s[2]=(p-T)*w,s[3]=0,s[4]=(f-A)*S,s[5]=(1-(u+g))*S,s[6]=(_+b)*S,s[7]=0,s[8]=(p+T)*m,s[9]=(_-b)*m,s[10]=(1-(u+x))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Yi.set(s[0],s[1],s[2]).length(),o=Yi.set(s[4],s[5],s[6]).length(),l=Yi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),gn.copy(this);let c=1/a,h=1/o,d=1/l;return gn.elements[0]*=c,gn.elements[1]*=c,gn.elements[2]*=c,gn.elements[4]*=h,gn.elements[5]*=h,gn.elements[6]*=h,gn.elements[8]*=d,gn.elements[9]*=d,gn.elements[10]*=d,t.setFromRotationMatrix(gn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=pn,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===pn)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===ds)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=pn,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===pn)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===ds)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};to.prototype.isMatrix4=!0;var ot=to,Yi=new F,gn=new ot,Ad=new F(0,0,0),Ed=new F(1,1,1),li=new F,Hr=new F,rn=new F,Yc=new ot,qc=new nn,yn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ht(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Yc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qc.setFromEuler(this),this.setFromQuaternion(qc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var qs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Td=0,Qc=new F,qi=new nn,zn=new ot,Vr=new F,Os=new F,wd=new F,Cd=new nn,jc=new F(1,0,0),$c=new F(0,1,0),eh=new F(0,0,1),th={type:"added"},Rd={type:"removed"},Qi={type:"childadded",child:null},ll={type:"childremoved",child:null},cl=!0,hl=!0,Zt=class i extends Fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=Is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new yn,n=new nn,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ot},normalMatrix:{value:new Qe}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=cl,this.matrixWorldAutoUpdate=hl,this.matrixWorldNeedsUpdate=!1,this.layers=new qs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qi.setFromAxisAngle(e,t),this.quaternion.multiply(qi),this}rotateOnWorldAxis(e,t){return qi.setFromAxisAngle(e,t),this.quaternion.premultiply(qi),this}rotateX(e){return this.rotateOnAxis(jc,e)}rotateY(e){return this.rotateOnAxis($c,e)}rotateZ(e){return this.rotateOnAxis(eh,e)}translateOnAxis(e,t){return Qc.copy(e).applyQuaternion(this.quaternion),this.position.add(Qc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jc,e)}translateY(e){return this.translateOnAxis($c,e)}translateZ(e){return this.translateOnAxis(eh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Vr.copy(e):Vr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(Os,Vr,this.up):zn.lookAt(Vr,Os,this.up),this.quaternion.setFromRotationMatrix(zn),s&&(zn.extractRotation(s.matrixWorld),qi.setFromRotationMatrix(zn),this.quaternion.premultiply(qi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(th),Qi.child=e,this.dispatchEvent(Qi),Qi.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Rd),ll.child=e,this.dispatchEvent(ll),ll.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zn.multiply(e.parent.matrixWorld)),e.applyMatrix4(zn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(th),Qi.child=e,this.dispatchEvent(Qi),Qi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,e,wd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,Cd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),cl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),cl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hl=e}};Zt.DEFAULT_UP=new F(0,1,0);var ln=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Id={type:"move"},gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let _=t.getJointPose(x,n),g=this._getHandJoint(c,x);_!==null&&(g.matrix.fromArray(_.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=_.radius),g.visible=_!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Id)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ln;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},uu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_n={h:0,s:0,l:0},Ti={h:0,s:0,l:0};function ul(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=on){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ct.workingColorSpace){if(e=xd(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ul(a,r,e+1/3),this.g=ul(a,r,e),this.b=ul(a,r,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,t=on){function n(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=on){let n=uu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zn(e.r),this.g=Zn(e.g),this.b=Zn(e.b),this}copyLinearToSRGB(e){return this.r=cs(e.r),this.g=cs(e.g),this.b=cs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=on){return ct.workingToColorSpace(Xt.copy(this),e),Math.round(ht(Xt.r*255,0,255))*65536+Math.round(ht(Xt.g*255,0,255))*256+Math.round(ht(Xt.b*255,0,255))}getHexString(e=on){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(Xt.copy(this),t);let n=Xt.r,s=Xt.g,r=Xt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e=on){ct.workingToColorSpace(Xt.copy(this),e);let t=Xt.r,n=Xt.g,s=Xt.b;return e!==on?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(_n),this.setHSL(_n.h+e,_n.s+t,_n.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_n),e.getHSL(Ti),_n.s===0&&(_n.h=Ti.h),Ti.s===0&&(Ti.h=_n.h);let n=il(_n.h,Ti.h,t),s=il(_n.s,Ti.s,t),r=il(_n.l,Ti.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xt=new Ze;Ze.NAMES=uu;var Qs=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},xn=new F,Wn=new F,dl=new F,Xn=new F,ji=new F,$i=new F,nh=new F,fl=new F,pl=new F,ml=new F,gl=new pt,_l=new pt,xl=new pt,js=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),xn.subVectors(e,t),s.cross(xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){xn.subVectors(s,t),Wn.subVectors(n,t),dl.subVectors(e,t);let a=xn.dot(xn),o=xn.dot(Wn),l=xn.dot(dl),c=Wn.dot(Wn),h=Wn.dot(dl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Xn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Xn.x),l.addScaledVector(a,Xn.y),l.addScaledVector(o,Xn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return gl.setScalar(0),_l.setScalar(0),xl.setScalar(0),gl.fromBufferAttribute(e,t),_l.fromBufferAttribute(e,n),xl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(gl,r.x),a.addScaledVector(_l,r.y),a.addScaledVector(xl,r.z),a}static isFrontFacing(e,t,n,s){return xn.subVectors(n,t),Wn.subVectors(e,t),xn.cross(Wn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xn.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),xn.cross(Wn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ji.subVectors(s,n),$i.subVectors(r,n),fl.subVectors(e,n);let l=ji.dot(fl),c=$i.dot(fl);if(l<=0&&c<=0)return t.copy(n);pl.subVectors(e,s);let h=ji.dot(pl),d=$i.dot(pl);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(ji,a);ml.subVectors(e,r);let f=ji.dot(ml),p=$i.dot(ml);if(p>=0&&f<=p)return t.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector($i,o);let _=h*p-f*d;if(_<=0&&d-h>=0&&f-p>=0)return nh.subVectors(r,s),o=(d-h)/(d-h+(f-p)),t.copy(s).addScaledVector(nh,o);let g=1/(_+x+u);return a=x*g,o=u*g,t.copy(n).addScaledVector(ji,a).addScaledVector($i,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Nn=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,vn):vn.fromBufferAttribute(r,a),vn.applyMatrix4(e.matrixWorld),this.expandByPoint(vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),kr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),kr.copy(n.boundingBox)),kr.applyMatrix4(e.matrixWorld),this.union(kr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,vn),vn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Gs),zr.subVectors(this.max,Gs),es.subVectors(e.a,Gs),ts.subVectors(e.b,Gs),ns.subVectors(e.c,Gs),!vl(Pd,es,ts,ns,zr)))return!1;ci.subVectors(ts,es),hi.subVectors(ns,ts),wi.subVectors(es,ns);let t=[0,-ci.z,ci.y,0,-hi.z,hi.y,0,-wi.z,wi.y,ci.z,0,-ci.x,hi.z,0,-hi.x,wi.z,0,-wi.x,-ci.y,ci.x,0,-hi.y,hi.x,0,-wi.y,wi.x,0];return vl(t,es,ts,ns,zr)?(Wr.crossVectors(ci,hi),t=[Wr.x,Wr.y,Wr.z],vl(t,es,ts,ns,zr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Jn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Jn=[new F,new F,new F,new F,new F,new F,new F,new F],vn=new F,kr=new Nn,es=new F,ts=new F,ns=new F,ci=new F,hi=new F,wi=new F,Gs=new F,zr=new F,Wr=new F,Ci=new F,Pd=[1,0,0,0,1,0,0,0,1];function vl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ci.fromArray(i,r);let o=s.x*Math.abs(Ci.x)+s.y*Math.abs(Ci.y)+s.z*Math.abs(Ci.z),l=e.dot(Ci),c=t.dot(Ci),h=n.dot(Ci);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Lt=new F,Xr=new me,Dd=0,$t=class extends Fn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=au,this.updateRanges=[],this.gpuType=tn,this.version=0,this._normalizationScale=e!==void 0?dc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Xr.fromBufferAttribute(this,t),Xr.applyMatrix3(e),this.setXY(t,Xr.x,Xr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):vd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Md(e,this.array)}};var _s=class extends $t{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var xs=class extends $t{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var nt=class extends $t{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ld=new Nn,Hs=new F,Ml=new F,Yn=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ld.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Hs.subVectors(e,this.center);let t=Hs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Hs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ml.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Hs.copy(e.center).add(Ml)),this.expandByPoint(Hs.copy(e.center).sub(Ml))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Fd=0,fn=new ot,yl=new Zt,is=new F,an=new Nn,Vs=new Nn,Rn=new F,Jr=new F,Kr=new F,bt=class i extends Fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=Is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(md(e)?xs:_s)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fn.makeRotationFromQuaternion(e),this.applyMatrix4(fn),this}rotateX(e){return fn.makeRotationX(e),this.applyMatrix4(fn),this}rotateY(e){return fn.makeRotationY(e),this.applyMatrix4(fn),this}rotateZ(e){return fn.makeRotationZ(e),this.applyMatrix4(fn),this}translate(e,t,n){return fn.makeTranslation(e,t,n),this.applyMatrix4(fn),this}scale(e,t,n){return fn.makeScale(e,t,n),this.applyMatrix4(fn),this}lookAt(e){return yl.lookAt(e),yl.updateMatrix(),this.applyMatrix4(yl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new nt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];an.setFromBufferAttribute(r),this.morphTargetsRelative?(Jr.addVectors(this.boundingBox.min,an.min),Kr.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Jr),this.boundingBox.expandByPoint(Kr)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(an.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Vs.setFromBufferAttribute(o),this.morphTargetsRelative?(Jr.addVectors(an.min,Vs.min),Kr.addVectors(an.max,Vs.max),an.expandByPoint(Jr),an.expandByPoint(Kr)):(an.expandByPoint(Vs.min),an.expandByPoint(Vs.max))}an.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Rn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Rn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Rn.fromBufferAttribute(o,c),l&&(is.fromBufferAttribute(e,c),Rn.add(is)),s=Math.max(s,n.distanceToSquared(Rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new $t(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new F,l[P]=new F;let h=new F,d=new F,u=new F,f=new me,p=new me,x=new me,_=new F,g=new F;function b(P,C,N){c[P]=c[C]=c[N]=1,h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,C),u.fromBufferAttribute(n,N),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,C),x.fromBufferAttribute(r,N),d.sub(h),u.sub(h),p.sub(f),x.sub(f);let B=1/(p.x*x.y-x.x*p.y);isFinite(B)&&(_.copy(d).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(B),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(B),o[P].add(_),o[C].add(_),o[N].add(_),l[P].add(g),l[C].add(g),l[N].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let P=0,C=T.length;P<C;++P){let N=T[P],B=N.start,L=N.count;for(let R=B,O=Math.min(e.count,B+L);R<O;R+=3)b(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let A=new F,w=new F,S=new F,m=new F;function y(P){S.fromBufferAttribute(s,P),m.copy(S);let C=o[P];A.copy(C),A.sub(S.multiplyScalar(S.dot(C))).normalize(),A.lengthSq()===0&&(Math.abs(m.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(m,A).normalize()),w.crossVectors(m,C);let B=w.dot(l[P])<0?-1:1;a.setXYZW(P,A.x,A.y,A.z,B)}for(let P=0,C=n.count;P<C;++P)c[P]&&y(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new $t(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,d=new F;if(e)for(let u=0,f=e.count;u<f;u+=3){let p=e.getX(u+0),x=e.getX(u+1),_=e.getX(u+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,_),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,_),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(_,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Rn.fromBufferAttribute(e,t),Rn.normalize(),e.setXYZ(t,Rn.x,Rn.y,Rn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let x=0,_=l.length;x<_;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let g=0;g<h;g++)u[p++]=c[f++]}return new $t(u,h,d)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Sl=new F,Nd=new F,Ud=new Qe,Mn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Sl.subVectors(n,t).cross(Nd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Sl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ud.getNormalMatrix(e),s=this.coplanarPoint(Sl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Bd=0,qn=class extends Fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=Is(),this.name="",this.type="Material",this.blending=Cs,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wl,this.blendDst=Xl,this.blendEquation=Hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=eu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_a,this.stencilZFail=_a,this.stencilZPass=_a,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Mn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new me().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Kn=new F,bl=new F,Zr=new F,Yr=new F,$s=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Kn.copy(this.origin).addScaledVector(this.direction,t),Kn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){bl.copy(e).add(t).multiplyScalar(.5),Zr.copy(t).sub(e).normalize(),Yr.copy(this.origin).sub(bl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Zr),o=Yr.dot(this.direction),l=-Yr.dot(Zr),c=Yr.lengthSq(),h=Math.abs(1-a*a),d,u,f,p;if(h>0)if(d=a*l-o,u=a*o-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(bl).addScaledVector(Zr,u),f}intersectSphere(e,t){if(e.radius<0)return null;Kn.subVectors(e.center,this.origin);let n=Kn.dot(this.direction),s=Kn.dot(Kn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Kn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,p=t.x-a.x,x=t.y-a.y,_=t.z-a.z,g=n.x-a.x,b=n.y-a.y,T=n.z-a.z,A=Math.abs(l),w=Math.abs(c),S=Math.abs(h),m,y,P,C,N,B,L,R,O,W,H,$;if(A>=w&&A>=S?(P=l,B=d,O=p,$=g,l>=0?(m=c,y=h,C=u,N=f,L=x,R=_,W=b,H=T):(m=h,y=c,C=f,N=u,L=_,R=x,W=T,H=b)):w>=S?(P=c,B=u,O=x,$=b,c>=0?(m=h,y=l,C=f,N=d,L=_,R=p,W=T,H=g):(m=l,y=h,C=d,N=f,L=p,R=_,W=g,H=T)):(P=h,B=f,O=_,$=T,h>=0?(m=l,y=c,C=d,N=u,L=p,R=x,W=g,H=b):(m=c,y=l,C=u,N=d,L=x,R=p,W=b,H=g)),P===0)return null;let V=m/P,K=y/P,re=1/P,le=C-V*B,Le=N-K*B,Q=L-V*O,ge=R-K*O,Ae=W-V*$,Pe=H-K*$,he=Ae*ge-Pe*Q,Oe=le*Pe-Le*Ae,dt=Q*Le-ge*le;if(s){if(he<0||Oe<0||dt<0)return null}else if((he<0||Oe<0||dt<0)&&(he>0||Oe>0||dt>0))return null;let ke=he+Oe+dt;if(ke===0)return null;let et=re*(he*B+Oe*O+dt*$);return(ke>0?et<0:et>0)?null:this.at(et/ke,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Da=class extends qn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=no,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ih=new ot,Ri=new $s,qr=new Yn,sh=new F,Qr=new F,jr=new F,$r=new F,rh=new F,ah=new F,oh=new F,ea=new me,ta=new me,na=new me,Al=new pt,ia=new pt,lh=new F,sa=new F,Ct=class extends Zt{constructor(e=new bt,t=new Da){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){ia.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Al.fromBufferAttribute(a[c],t),o?ia.addScaledVector(Al,d):ia.addScaledVector(Al.sub(n),d))}n.add(ia)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qr.copy(n.boundingSphere),qr.applyMatrix4(r),Ri.copy(e.ray).recast(e.near),!(qr.containsPoint(Ri.origin)===!1&&(Ri.intersectSphere(qr,sh)===null||Ri.origin.distanceToSquared(sh)>(e.far-e.near)**2))&&(ih.copy(r).invert(),Ri.copy(e.ray).applyMatrix4(ih),!(n.boundingBox!==null&&Ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ri)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let _=u[p],g=a[_.materialIndex],b=Math.max(_.start,f.start),T=Math.min(o.count,Math.min(_.start+_.count,f.start+f.count));for(let A=b,w=T;A<w;A+=3){let S=o.getX(A),m=o.getX(A+1),y=o.getX(A+2);s=ra(this,g,e,n,c,h,d,S,m,y),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let _=p,g=x;_<g;_+=3){let b=o.getX(_),T=o.getX(_+1),A=o.getX(_+2);s=ra(this,a,e,n,c,h,d,b,T,A),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let _=u[p],g=a[_.materialIndex],b=Math.max(_.start,f.start),T=Math.min(l.count,Math.min(_.start+_.count,f.start+f.count));for(let A=b,w=T;A<w;A+=3){let S=A,m=A+1,y=A+2;s=ra(this,g,e,n,c,h,d,S,m,y),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let _=p,g=x;_<g;_+=3){let b=_,T=_+1,A=_+2;s=ra(this,a,e,n,c,h,d,b,T,A),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}}};function Od(i,e,t,n,s,r,a,o){let l;if(e.side===Ht?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===_i,o),l===null)return null;sa.copy(o),sa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(sa);return c<t.near||c>t.far?null:{distance:c,point:sa.clone(),object:i}}function ra(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Qr),i.getVertexAttribute("position",l,jr),i.getVertexAttribute("position",c,$r);let h=Od(i,e,t,n,Qr,jr,$r,lh);if(h){let d=new F;js.getBarycoord(lh,Qr,jr,$r,d),s&&(i.getVertexAttribute("uv",o,ea),i.getVertexAttribute("uv",l,ta),i.getVertexAttribute("uv",c,na),h.uv=new me().addScaledVector(ea,d.x).addScaledVector(ta,d.y).addScaledVector(na,d.z)),r&&(i.getVertexAttribute("uv1",o,ea),i.getVertexAttribute("uv1",l,ta),i.getVertexAttribute("uv1",c,na),h.uv1=new me().addScaledVector(ea,d.x).addScaledVector(ta,d.y).addScaledVector(na,d.z)),a&&(i.getVertexAttribute("normal",o,rh),i.getVertexAttribute("normal",l,ah),i.getVertexAttribute("normal",c,oh),h.normal=new F().addScaledVector(rh,d.x).addScaledVector(ah,d.y).addScaledVector(oh,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new F,materialIndex:0};js.getNormal(Qr,jr,$r,u.normal),h.face=u,h.barycoord=d}return h}var Li=class extends Kt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=wt,h=wt,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var di=class extends $t{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ss=new ot,ch=new ot,aa=[],hh=new Nn,Gd=new ot,ks=new Ct,zs=new Yn,er=class extends Ct{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new di(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Gd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Nn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ss),hh.copy(e.boundingBox).applyMatrix4(ss),this.boundingBox.union(hh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ss),zs.copy(e.boundingSphere).applyMatrix4(ss),this.boundingSphere.union(zs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ks.geometry=this.geometry,ks.material=this.material,ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zs.copy(this.boundingSphere),zs.applyMatrix4(n),e.ray.intersectsSphere(zs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ss),ch.multiplyMatrices(n,ss),ks.matrixWorld=ch,ks.raycast(e,aa);for(let a=0,o=aa.length;a<o;a++){let l=aa[a];l.instanceId=r,l.object=this,t.push(l)}aa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new di(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Li(new Float32Array(s*this.count),s,this.count,oo,tn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ii=new Yn,Hd=new me(.5,.5),oa=new F,fi=class{constructor(e=new Mn,t=new Mn,n=new Mn,s=new Mn,r=new Mn,a=new Mn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=pn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],x=r[9],_=r[10],g=r[11],b=r[12],T=r[13],A=r[14],w=r[15];if(s[0].setComponents(c-a,f-h,g-p,w-b).normalize(),s[1].setComponents(c+a,f+h,g+p,w+b).normalize(),s[2].setComponents(c+o,f+d,g+x,w+T).normalize(),s[3].setComponents(c-o,f-d,g-x,w-T).normalize(),n)s[4].setComponents(l,u,_,A).normalize(),s[5].setComponents(c-l,f-u,g-_,w-A).normalize();else if(s[4].setComponents(c-l,f-u,g-_,w-A).normalize(),t===pn)s[5].setComponents(c+l,f+u,g+_,w+A).normalize();else if(t===ds)s[5].setComponents(l,u,_,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(e){Ii.center.set(0,0,0);let t=Hd.distanceTo(e.center);return Ii.radius=.7071067811865476+t,Ii.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(oa.x=s.normal.x>0?e.max.x:e.min.x,oa.y=s.normal.y>0?e.max.y:e.min.y,oa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(oa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},uh=new ot,La=class i{constructor(){this.coordinateSystem=pn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];uh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new fi),n[s].setFromProjectionMatrix(uh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new fi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Fa=class extends qn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},dh=new ot,Ll=new $s,la=new Yn,ca=new F,tr=class extends Zt{constructor(e=new bt,t=new Fa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(s),la.radius+=r,e.ray.intersectsSphere(la)===!1)return;dh.copy(s).invert(),Ll.copy(e.ray).applyMatrix4(dh);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=u,x=f;p<x;p++){let _=c.getX(p);ca.fromBufferAttribute(d,_),fh(ca,_,l,s,e,t,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let p=u,x=f;p<x;p++)ca.fromBufferAttribute(d,p),fh(ca,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function fh(i,e,t,n,s,r,a){let o=Ll.distanceSqToPoint(i);if(o<t){let l=new F;Ll.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var nr=class extends Kt{constructor(e=[],t=$n,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ir=class extends Kt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Qn=class extends Kt{constructor(e,t,n=Sn,s,r,a,o=wt,l=wt,c,h=Ln,d=1){if(h!==Ln&&h!==Bn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ms(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},sr=class extends Qn{constructor(e,t=Sn,n=$n,s,r,a=wt,o=wt,l,c=Ln){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},rr=class extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},jn=class i extends bt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(h,3)),this.setAttribute("uv",new nt(d,2));function p(x,_,g,b,T,A,w,S,m,y,P){let C=A/m,N=w/y,B=A/2,L=w/2,R=S/2,O=m+1,W=y+1,H=0,$=0,V=new F;for(let K=0;K<W;K++){let re=K*N-L;for(let le=0;le<O;le++){let Le=le*C-B;V[x]=Le*b,V[_]=re*T,V[g]=R,c.push(V.x,V.y,V.z),V[x]=0,V[_]=0,V[g]=S>0?1:-1,h.push(V.x,V.y,V.z),d.push(le/m),d.push(1-K/y),H+=1}}for(let K=0;K<y;K++)for(let re=0;re<m;re++){let le=u+re+O*K,Le=u+re+O*(K+1),Q=u+(re+1)+O*(K+1),ge=u+(re+1)+O*K;l.push(le,Le,ge),l.push(Le,Q,ge),$+=6}o.addGroup(f,$,P),f+=$,u+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ar=class i extends bt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,d=Math.PI/2*e,u=t,f=2*d+u,p=n*2+r,x=s+1,_=new F,g=new F;for(let b=0;b<=p;b++){let T=0,A=0,w=0,S=0;if(b<=n){let P=b/n,C=P*Math.PI/2;A=-h-e*Math.cos(C),w=e*Math.sin(C),S=-e*Math.cos(C),T=P*d}else if(b<=n+r){let P=(b-n)/r;A=-h+P*t,w=e,S=0,T=d+P*u}else{let P=(b-n-r)/n,C=P*Math.PI/2;A=h+e*Math.sin(C),w=e*Math.cos(C),S=e*Math.sin(C),T=d+u+P*d}let m=Math.max(0,Math.min(1,T/f)),y=0;b===0?y=-.5/s:b===p&&(y=.5/s);for(let P=0;P<=s;P++){let C=P/s,N=C*Math.PI*2,B=Math.sin(N),L=Math.cos(N);g.x=-w*L,g.y=A,g.z=w*B,o.push(g.x,g.y,g.z),_.set(-w*L,S,w*B),_.normalize(),l.push(_.x,_.y,_.z),c.push(C+y,m)}if(b>0){let P=(b-1)*x;for(let C=0;C<s;C++){let N=P+C,B=P+C+1,L=b*x+C,R=b*x+C+1;a.push(N,B,L),a.push(B,R,L)}}}this.setIndex(a),this.setAttribute("position",new nt(o,3)),this.setAttribute("normal",new nt(l,3)),this.setAttribute("uv",new nt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var vs=class i extends bt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,x=[],_=n/2,g=0;b(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new nt(d,3)),this.setAttribute("normal",new nt(u,3)),this.setAttribute("uv",new nt(f,2));function b(){let A=new F,w=new F,S=0,m=(t-e)/n;for(let y=0;y<=r;y++){let P=[],C=y/r,N=C*(t-e)+e;for(let B=0;B<=s;B++){let L=B/s,R=L*l+o,O=Math.sin(R),W=Math.cos(R);w.x=N*O,w.y=-C*n+_,w.z=N*W,d.push(w.x,w.y,w.z),A.set(O,m,W).normalize(),u.push(A.x,A.y,A.z),f.push(L,1-C),P.push(p++)}x.push(P)}for(let y=0;y<s;y++)for(let P=0;P<r;P++){let C=x[P][y],N=x[P+1][y],B=x[P+1][y+1],L=x[P][y+1];(e>0||P!==0)&&(h.push(C,N,L),S+=3),(t>0||P!==r-1)&&(h.push(N,B,L),S+=3)}c.addGroup(g,S,0),g+=S}function T(A){let w=p,S=new me,m=new F,y=0,P=A===!0?e:t,C=A===!0?1:-1;for(let B=1;B<=s;B++)d.push(0,_*C,0),u.push(0,C,0),f.push(.5,.5),p++;let N=p;for(let B=0;B<=s;B++){let R=B/s*l+o,O=Math.cos(R),W=Math.sin(R);m.x=P*W,m.y=_*C,m.z=P*O,d.push(m.x,m.y,m.z),u.push(0,C,0),S.x=O*.5+.5,S.y=W*.5*C+.5,f.push(S.x,S.y),p++}for(let B=0;B<s;B++){let L=w+B,R=N+B;A===!0?h.push(R,R+1,L):h.push(R+1,R,L),y+=3}c.addGroup(g,y,A===!0?1:2),g+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},or=class i extends vs{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new me:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,s=[],r=[],a=[],o=new F,l=new ot;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ht(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ht(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ms=class extends cn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new me){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Na=class extends Ms{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function fc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var ph=new F,mh=new F,El=new fc,Tl=new fc,wl=new fc,ys=class extends cn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(mh.subVectors(s[0],s[1]).add(s[0]),c=mh);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ph.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ph),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),_<1e-4&&(_=x),El.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,x,_),Tl.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,x,_),wl.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,x,_)}else this.curveType==="catmullrom"&&(El.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Tl.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),wl.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(El.calc(l),Tl.calc(l),wl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function gh(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Vd(i,e){let t=1-i;return t*t*e}function kd(i,e){return 2*(1-i)*i*e}function zd(i,e){return i*i*e}function Xs(i,e,t,n){return Vd(i,e)+kd(i,t)+zd(i,n)}function Wd(i,e){let t=1-i;return t*t*t*e}function Xd(i,e){let t=1-i;return 3*t*t*i*e}function Jd(i,e){return 3*(1-i)*i*i*e}function Kd(i,e){return i*i*i*e}function Js(i,e,t,n,s){return Wd(i,e)+Xd(i,t)+Jd(i,n)+Kd(i,s)}var lr=class extends cn{constructor(e=new me,t=new me,n=new me,s=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new me){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Js(e,s.x,r.x,a.x,o.x),Js(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ua=class extends cn{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Js(e,s.x,r.x,a.x,o.x),Js(e,s.y,r.y,a.y,o.y),Js(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},cr=class extends cn{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ba=class extends cn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hr=class extends cn{constructor(e=new me,t=new me,n=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new me){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Xs(e,s.x,r.x,a.x),Xs(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oa=class extends cn{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Xs(e,s.x,r.x,a.x),Xs(e,s.y,r.y,a.y),Xs(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ur=class extends cn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(gh(o,l.x,c.x,h.x,d.x),gh(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new me().fromArray(s))}return this}},Fl=Object.freeze({__proto__:null,ArcCurve:Na,CatmullRomCurve3:ys,CubicBezierCurve:lr,CubicBezierCurve3:Ua,EllipseCurve:Ms,LineCurve:cr,LineCurve3:Ba,QuadraticBezierCurve:hr,QuadraticBezierCurve3:Oa,SplineCurve:ur}),Ga=class extends cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Fl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},dr=class extends Ga{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new cr(this.currentPoint.clone(),new me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new hr(this.currentPoint.clone(),new me(e,t),new me(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new lr(this.currentPoint.clone(),new me(e,t),new me(n,s),new me(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ur(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Ms(e,t,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ss=class extends dr{constructor(e){super(e),this.uuid=Is(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new dr().fromJSON(s))}return this}};function Zd(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=du(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=$d(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,d=l;for(let u=t;u<s;u+=t){let f=i[u],p=i[u+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return fr(r,a,t,o,l,c,0),a}function du(i,e,t,n,s){let r;if(s===uf(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=_h(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=_h(a/n|0,i[a],i[a+1],r);return r&&bs(r,r.next)&&(mr(r),r=r.next),r}function Fi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(bs(t,t.next)||Tt(t.prev,t,t.next)===0)){if(mr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function fr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&rf(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?qd(i,n,s,r):Yd(i)){e.push(l.i,i.i,c.i),mr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Qd(Fi(i),e),fr(i,e,t,n,s,r,2)):a===2&&jd(i,e,t,n,s,r):fr(Fi(i),e,t,n,s,r,1);break}}}function Yd(i){let e=i.prev,t=i,n=i.next;if(Tt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&Ws(s,o,r,l,a,c,p.x,p.y)&&Tt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function qd(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Tt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),p=Math.min(h,d,u),x=Math.max(o,l,c),_=Math.max(h,d,u),g=Nl(f,p,e,t,n),b=Nl(x,_,e,t,n),T=i.prevZ,A=i.nextZ;for(;T&&T.z>=g&&A&&A.z<=b;){if(T.x>=f&&T.x<=x&&T.y>=p&&T.y<=_&&T!==s&&T!==a&&Ws(o,h,l,d,c,u,T.x,T.y)&&Tt(T.prev,T,T.next)>=0||(T=T.prevZ,A.x>=f&&A.x<=x&&A.y>=p&&A.y<=_&&A!==s&&A!==a&&Ws(o,h,l,d,c,u,A.x,A.y)&&Tt(A.prev,A,A.next)>=0))return!1;A=A.nextZ}for(;T&&T.z>=g;){if(T.x>=f&&T.x<=x&&T.y>=p&&T.y<=_&&T!==s&&T!==a&&Ws(o,h,l,d,c,u,T.x,T.y)&&Tt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;A&&A.z<=b;){if(A.x>=f&&A.x<=x&&A.y>=p&&A.y<=_&&A!==s&&A!==a&&Ws(o,h,l,d,c,u,A.x,A.y)&&Tt(A.prev,A,A.next)>=0)return!1;A=A.nextZ}return!0}function Qd(i,e){let t=i;do{let n=t.prev,s=t.next.next;!bs(n,s)&&pu(n,t,t.next,s)&&pr(n,s)&&pr(s,n)&&(e.push(n.i,t.i,s.i),mr(t),mr(t.next),t=i=s),t=t.next}while(t!==i);return Fi(t)}function jd(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&lf(a,o)){let l=mu(a,o);a=Fi(a,a.next),l=Fi(l,l.next),fr(a,e,t,n,s,r,0),fr(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function $d(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=du(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(of(c))}s.sort(ef);for(let r=0;r<s.length;r++)t=tf(s[r],t);return t}function ef(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function tf(i,e){let t=nf(i,e);if(!t)return e;let n=mu(t,i);return Fi(n,n.next),Fi(t,t.next)}function nf(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(bs(i,t))return t;do{if(bs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&fu(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);pr(t,i)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&sf(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function sf(i,e){return Tt(i.prev,i,e.prev)<0&&Tt(e.next,i,i.next)<0}function rf(i,e,t,n){let s=i;do s.z===0&&(s.z=Nl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,af(s)}function af(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Nl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function of(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function fu(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Ws(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&fu(i,e,t,n,s,r,a,o)}function lf(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!cf(i,e)&&(pr(i,e)&&pr(e,i)&&hf(i,e)&&(Tt(i.prev,i,e.prev)||Tt(i,e.prev,e))||bs(i,e)&&Tt(i.prev,i,i.next)>0&&Tt(e.prev,e,e.next)>0)}function Tt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function bs(i,e){return i.x===e.x&&i.y===e.y}function pu(i,e,t,n){let s=ua(Tt(i,e,t)),r=ua(Tt(i,e,n)),a=ua(Tt(t,n,i)),o=ua(Tt(t,n,e));return!!(s!==r&&a!==o||s===0&&ha(i,t,e)||r===0&&ha(i,n,e)||a===0&&ha(t,i,n)||o===0&&ha(t,e,n))}function ha(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ua(i){return i>0?1:i<0?-1:0}function cf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&pu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function pr(i,e){return Tt(i.prev,i,i.next)<0?Tt(i,e,i.next)>=0&&Tt(i,i.prev,e)>=0:Tt(i,e,i.prev)<0||Tt(i,i.next,e)<0}function hf(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function mu(i,e){let t=Ul(i.i,i.x,i.y),n=Ul(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function _h(i,e,t,n){let s=Ul(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function mr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ul(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function uf(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Bl=class{static triangulate(e,t,n=2){return Zd(e,t,n)}},Pi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];xh(e),vh(n,e);let a=e.length;t.forEach(xh);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,vh(n,t[l]);let o=Bl.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function xh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function vh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var gr=class i extends bt{constructor(e=new Ss([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new nt(s,3)),this.setAttribute("uv",new nt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,_=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:df,T,A=!1,w,S,m,y;if(g){T=g.getSpacedPoints(h),A=!0,u=!1;let ee=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(h,ee),S=new F,m=new F,y=new F}u||(_=0,f=0,p=0,x=0);let P=o.extractPoints(c),C=P.shape,N=P.holes;!Pi.isClockWise(C)&&(C=C.reverse());for(let ee=0,ue=N.length;ee<ue;ee++){let ce=N[ee];Pi.isClockWise(ce)&&(N[ee]=ce.reverse())}function L(ee){let ce=10000000000000001e-36,be=ee[0];for(let _e=1;_e<=ee.length;_e++){let qe=_e%ee.length,Ie=ee[qe],tt=Ie.x-be.x,at=Ie.y-be.y,we=tt*tt+at*at,I=Math.max(Math.abs(Ie.x),Math.abs(Ie.y),Math.abs(be.x),Math.abs(be.y)),De=ce*I*I;if(we<=De){ee.splice(qe,1),_e--;continue}be=Ie}}L(C),N.forEach(L);let R=N.length,O=C;for(let ee=0;ee<R;ee++){let ue=N[ee];C=C.concat(ue)}function W(ee,ue,ce){return ue||Xe("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(ue,ce)}let H=C.length;function $(ee,ue,ce){let be,_e,qe,Ie=ee.x-ue.x,tt=ee.y-ue.y,at=ce.x-ee.x,we=ce.y-ee.y,I=Ie*Ie+tt*tt,De=Ie*we-tt*at;if(Math.abs(De)>Number.EPSILON){let de=Math.sqrt(I),it=Math.sqrt(at*at+we*we),J=ue.x-tt/de,He=ue.y+Ie/de,Ce=ce.x-we/it,Ge=ce.y+at/it,E=((Ce-J)*we-(Ge-He)*at)/(Ie*we-tt*at);be=J+Ie*E-ee.x,_e=He+tt*E-ee.y;let v=be*be+_e*_e;if(v<=2)return new me(be,_e);qe=Math.sqrt(v/2)}else{let de=!1;Ie>Number.EPSILON?at>Number.EPSILON&&(de=!0):Ie<-Number.EPSILON?at<-Number.EPSILON&&(de=!0):Math.sign(tt)===Math.sign(we)&&(de=!0),de?(be=-tt,_e=Ie,qe=Math.sqrt(I)):(be=Ie,_e=tt,qe=Math.sqrt(I/2))}return new me(be/qe,_e/qe)}let V=[];for(let ee=0,ue=O.length,ce=ue-1,be=ee+1;ee<ue;ee++,ce++,be++)ce===ue&&(ce=0),be===ue&&(be=0),V[ee]=$(O[ee],O[ce],O[be]);let K=[],re,le=V.concat();for(let ee=0,ue=R;ee<ue;ee++){let ce=N[ee];re=[];for(let be=0,_e=ce.length,qe=_e-1,Ie=be+1;be<_e;be++,qe++,Ie++)qe===_e&&(qe=0),Ie===_e&&(Ie=0),re[be]=$(ce[be],ce[qe],ce[Ie]);K.push(re),le=le.concat(re)}let Le;if(_===0)Le=Pi.triangulateShape(O,N);else{let ee=[],ue=[];for(let ce=0;ce<_;ce++){let be=ce/_,_e=f*Math.cos(be*Math.PI/2),qe=p*Math.sin(be*Math.PI/2)+x;for(let Ie=0,tt=O.length;Ie<tt;Ie++){let at=W(O[Ie],V[Ie],qe);Oe(at.x,at.y,-_e),be===0&&ee.push(at)}for(let Ie=0,tt=R;Ie<tt;Ie++){let at=N[Ie];re=K[Ie];let we=[];for(let I=0,De=at.length;I<De;I++){let de=W(at[I],re[I],qe);Oe(de.x,de.y,-_e),be===0&&we.push(de)}be===0&&ue.push(we)}}Le=Pi.triangulateShape(ee,ue)}let Q=Le.length,ge=p+x;for(let ee=0;ee<H;ee++){let ue=u?W(C[ee],le[ee],ge):C[ee];A?(m.copy(w.normals[0]).multiplyScalar(ue.x),S.copy(w.binormals[0]).multiplyScalar(ue.y),y.copy(T[0]).add(m).add(S),Oe(y.x,y.y,y.z)):Oe(ue.x,ue.y,0)}for(let ee=1;ee<=h;ee++)for(let ue=0;ue<H;ue++){let ce=u?W(C[ue],le[ue],ge):C[ue];A?(m.copy(w.normals[ee]).multiplyScalar(ce.x),S.copy(w.binormals[ee]).multiplyScalar(ce.y),y.copy(T[ee]).add(m).add(S),Oe(y.x,y.y,y.z)):Oe(ce.x,ce.y,d/h*ee)}for(let ee=_-1;ee>=0;ee--){let ue=ee/_,ce=f*Math.cos(ue*Math.PI/2),be=p*Math.sin(ue*Math.PI/2)+x;for(let _e=0,qe=O.length;_e<qe;_e++){let Ie=W(O[_e],V[_e],be);Oe(Ie.x,Ie.y,d+ce)}for(let _e=0,qe=N.length;_e<qe;_e++){let Ie=N[_e];re=K[_e];for(let tt=0,at=Ie.length;tt<at;tt++){let we=W(Ie[tt],re[tt],be);A?Oe(we.x,we.y+T[h-1].y,T[h-1].x+ce):Oe(we.x,we.y,d+ce)}}}Ae(),Pe();function Ae(){let ee=s.length/3;if(u){let ue=0,ce=H*ue;for(let be=0;be<Q;be++){let _e=Le[be];dt(_e[2]+ce,_e[1]+ce,_e[0]+ce)}ue=h+_*2,ce=H*ue;for(let be=0;be<Q;be++){let _e=Le[be];dt(_e[0]+ce,_e[1]+ce,_e[2]+ce)}}else{for(let ue=0;ue<Q;ue++){let ce=Le[ue];dt(ce[2],ce[1],ce[0])}for(let ue=0;ue<Q;ue++){let ce=Le[ue];dt(ce[0]+H*h,ce[1]+H*h,ce[2]+H*h)}}n.addGroup(ee,s.length/3-ee,0)}function Pe(){let ee=s.length/3,ue=0;he(O,ue),ue+=O.length;for(let ce=0,be=N.length;ce<be;ce++){let _e=N[ce];he(_e,ue),ue+=_e.length}n.addGroup(ee,s.length/3-ee,1)}function he(ee,ue){let ce=ee.length;for(;--ce>=0;){let be=ce,_e=ce-1;_e<0&&(_e=ee.length-1);for(let qe=0,Ie=h+_*2;qe<Ie;qe++){let tt=H*qe,at=H*(qe+1),we=ue+be+tt,I=ue+_e+tt,De=ue+_e+at,de=ue+be+at;ke(we,I,De,de)}}}function Oe(ee,ue,ce){l.push(ee),l.push(ue),l.push(ce)}function dt(ee,ue,ce){et(ee),et(ue),et(ce);let be=s.length/3,_e=b.generateTopUV(n,s,be-3,be-2,be-1);rt(_e[0]),rt(_e[1]),rt(_e[2])}function ke(ee,ue,ce,be){et(ee),et(ue),et(be),et(ue),et(ce),et(be);let _e=s.length/3,qe=b.generateSideWallUV(n,s,_e-6,_e-3,_e-2,_e-1);rt(qe[0]),rt(qe[1]),rt(qe[3]),rt(qe[1]),rt(qe[2]),rt(qe[3])}function et(ee){s.push(l[ee*3+0]),s.push(l[ee*3+1]),s.push(l[ee*3+2])}function rt(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return ff(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Fl[s.type]().fromJSON(s)),new i(n,e.options)}},df={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new me(r,a),new me(o,l),new me(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[s*3],f=e[s*3+1],p=e[s*3+2],x=e[r*3],_=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new me(a,1-l),new me(c,1-d),new me(u,1-p),new me(x,1-g)]:[new me(o,1-l),new me(h,1-d),new me(f,1-p),new me(_,1-g)]}};function ff(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ni=class i extends bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,f=[],p=[],x=[],_=[];for(let g=0;g<h;g++){let b=g*u-a;for(let T=0;T<c;T++){let A=T*d-r;p.push(A,-b,0),x.push(0,0,1),_.push(T/o),_.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<o;b++){let T=b+c*g,A=b+c*(g+1),w=b+1+c*(g+1),S=b+1+c*g;f.push(T,A,S),f.push(A,w,S)}this.setIndex(f),this.setAttribute("position",new nt(p,3)),this.setAttribute("normal",new nt(x,3)),this.setAttribute("uv",new nt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ui=class i extends bt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new F,u=new F,f=[],p=[],x=[],_=[];for(let g=0;g<=n;g++){let b=[],T=g/n,A=a+T*o,w=e*Math.cos(A),S=Math.sqrt(e*e-w*w),m=0;g===0&&a===0?m=.5/t:g===n&&l===Math.PI&&(m=-.5/t);for(let y=0;y<=t;y++){let P=y/t,C=s+P*r;d.x=-S*Math.cos(C),d.y=w,d.z=S*Math.sin(C),p.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),_.push(P+m,1-T),b.push(c++)}h.push(b)}for(let g=0;g<n;g++)for(let b=0;b<t;b++){let T=h[g][b+1],A=h[g][b],w=h[g+1][b],S=h[g+1][b+1];(g!==0||a>0)&&f.push(T,A,S),(g!==n-1||l<Math.PI)&&f.push(A,w,S)}this.setIndex(f),this.setAttribute("position",new nt(p,3)),this.setAttribute("normal",new nt(x,3)),this.setAttribute("uv",new nt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function ki(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Mh(s))s.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Mh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function qt(i){let e={};for(let t=0;t<i.length;t++){let n=ki(i[t]);for(let s in n)e[s]=n[s]}return e}function Mh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function pf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function pc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var gu={clone:ki,merge:qt},mf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gt=class extends qn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mf,this.fragmentShader=gf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ki(e.uniforms),this.uniformsGroups=pf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ze().setHex(s.value);break;case"v2":this.uniforms[n].value=new me().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new pt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ot().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ha=class extends Gt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var _r=class extends qn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ko,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=no,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},As=class extends qn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Va=class extends qn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function rs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function da(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var pi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ka=class extends pi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Il,endingEnd:Il}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Pl:r=e,o=2*t-n;break;case Dl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Pl:a=e,l=2*n-t;break;case Dl:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),x=p*p,_=x*p,g=-u*_+2*u*x-u*p,b=(1+u)*_+(-1.5-2*u)*x+(-.5+u)*p+1,T=(-1-f)*_+(1.5+f)*x+.5*p,A=f*_-f*x;for(let w=0;w!==o;++w)r[w]=g*a[h+w]+b*a[c+w]+T*a[l+w]+A*a[d+w];return r}},za=class extends pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Wa=class extends pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Xa=class extends pi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-t)/(s-t),x=1-p;for(let _=0;_!==o;++_)r[_]=a[c+_]*x+a[l+_]*p;return r}let u=o*2,f=e-1;for(let p=0;p!==o;++p){let x=a[c+p],_=a[l+p],g=f*u+p*2,b=d[g],T=d[g+1],A=e*u+p*2,w=h[A],S=h[A+1],m=xf(n,t,b,w,s);r[p]=_u(m,x,T,S,_)}return r}};function _u(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function _f(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function xf(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=_u(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=_f(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var hn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=rs(t,this.TimeBufferType),this.values=rs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:rs(e.times,Array),values:rs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),da(e.settings)&&(n.settings={inTangents:rs(e.settings.inTangents,Array),outTangents:rs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new za(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ka(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Xa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ks:t=this.InterpolantFactoryMethodDiscrete;break;case wa:t=this.InterpolantFactoryMethodLinear;break;case ga:t=this.InterpolantFactoryMethodSmooth;break;case Rl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ks;case this.InterpolantFactoryMethodLinear:return wa;case this.InterpolantFactoryMethodSmooth:return ga;case this.InterpolantFactoryMethodBezier:return Rl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;da(this.settings)&&(yh(this.settings.inTangents,e),yh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;da(this.settings)&&(Sh(this.settings.inTangents,e),Sh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Xe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Xe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Xe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&_d(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Xe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ga,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let x=t[d+p];if(x!==t[u+p]||x!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,da(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function yh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Sh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}hn.prototype.ValueTypeName="";hn.prototype.TimeBufferType=Float32Array;hn.prototype.ValueBufferType=Float32Array;hn.prototype.DefaultInterpolation=wa;var mi=class extends hn{constructor(e,t,n){super(e,t,n)}};mi.prototype.ValueTypeName="bool";mi.prototype.ValueBufferType=Array;mi.prototype.DefaultInterpolation=Ks;mi.prototype.InterpolantFactoryMethodLinear=void 0;mi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ja=class extends hn{constructor(e,t,n,s){super(e,t,n,s)}};Ja.prototype.ValueTypeName="color";var Ka=class extends hn{constructor(e,t,n,s){super(e,t,n,s)}};Ka.prototype.ValueTypeName="number";var Za=class extends pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)nn.slerpFlat(r,0,a,c-o,a,c,l);return r}},xr=class extends hn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Za(this.times,this.values,this.getValueSize(),e)}};xr.prototype.ValueTypeName="quaternion";xr.prototype.InterpolantFactoryMethodSmooth=void 0;var gi=class extends hn{constructor(e,t,n){super(e,t,n)}};gi.prototype.ValueTypeName="string";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=Ks;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ya=class extends hn{constructor(e,t,n,s){super(e,t,n,s)}};Ya.prototype.ValueTypeName="vector";var xa={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(bh(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!bh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function bh(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var qa=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},xu=new qa,Es=class{constructor(e){this.manager=e!==void 0?e:xu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Es.DEFAULT_MATERIAL_NAME="__DEFAULT";var as=new WeakMap,Qa=class extends Es{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=xa.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=as.get(a);d===void 0&&(d=[],as.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=fs("img");function l(){h(),t&&t(this);let d=as.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}as.delete(this),r.manager.itemEnd(e)}function c(d){h(),s&&s(d),xa.remove(`image:${e}`);let u=as.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onError&&p.onError(d)}as.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),xa.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var vr=class extends Es{constructor(e){super(e)}load(e,t,n,s){let r=new Kt,a=new Qa(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ja=class extends Zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Cl=new ot,Ah=new F,Eh=new F,$a=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=sn,this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fi,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ah.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ah),Eh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Eh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Cl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Cl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ds||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Cl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},fa=new F,pa=new nn,In=new F,Mr=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(fa,pa,In),In.x===1&&In.y===1&&In.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fa,pa,In.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(fa,pa,In),In.x===1&&In.y===1&&In.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fa,pa,In.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ui=new F,Th=new me,wh=new me,Jt=class extends Mr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ca*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(nl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ca*2*Math.atan(Math.tan(nl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ui.x,ui.y).multiplyScalar(-e/ui.z),ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ui.x,ui.y).multiplyScalar(-e/ui.z)}getViewSize(e,t){return this.getViewBounds(e,Th,wh),t.subVectors(wh,Th)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(nl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var yr=class extends Mr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ol=class extends $a{constructor(){super(new yr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Sr=class extends ja{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new Ol}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var br=class extends bt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var os=-90,ls=1,Ts=class extends Zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Jt(os,ls,e,t);s.layers=this.layers,this.add(s);let r=new Jt(os,ls,e,t);r.layers=this.layers,this.add(r);let a=new Jt(os,ls,e,t);a.layers=this.layers,this.add(a);let o=new Jt(os,ls,e,t);o.layers=this.layers,this.add(o);let l=new Jt(os,ls,e,t);l.layers=this.layers,this.add(l);let c=new Jt(os,ls,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ds)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},eo=class extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var mc="\\[\\]\\.:\\/",vf=new RegExp("["+mc+"]","g"),gc="[^"+mc+"]",Mf="[^"+mc.replace("\\.","")+"]",yf=/((?:WC+[\/:])*)/.source.replace("WC",gc),Sf=/(WCOD+)?/.source.replace("WCOD",Mf),bf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gc),Af=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gc),Ef=new RegExp("^"+yf+Sf+bf+Af+"$"),Tf=["material","materials","bones","map"],ma=["__proto__","constructor","prototype"],Gl=class{constructor(e,t,n){let s=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},St=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(vf,"")}static parseTrackName(e){let t=Ef.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Tf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(ma.includes(n)||ma.includes(t.objectIndex)||ma.includes(s)||ma.includes(r)){Xe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Xe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=Gl;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var U_=new Float32Array(1);var Sc=class Sc{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Sc.prototype.isMatrix2=!0;var Hl=Sc;function _c(i,e,t,n){let s=wf(n);switch(t){case rc:return i*e;case oo:return i*e/s.components*s.byteLength;case lo:return i*e/s.components*s.byteLength;case vi:return i*e*2/s.components*s.byteLength;case co:return i*e*2/s.components*s.byteLength;case ac:return i*e*3/s.components*s.byteLength;case un:return i*e*4/s.components*s.byteLength;case ho:return i*e*4/s.components*s.byteLength;case Tr:case wr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Cr:case Rr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fo:case mo:return Math.max(i,16)*Math.max(e,8)/4;case uo:case po:return Math.max(i,8)*Math.max(e,8)/2;case go:case _o:case vo:case Mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xo:case Ir:case yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case So:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ao:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Eo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case To:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case wo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Co:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ro:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Io:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Po:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Do:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Lo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Fo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case No:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Uo:case Bo:case Oo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Go:case Ho:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Pr:case Vo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function wf(i){switch(i){case sn:case tc:return{byteLength:1,components:1};case Rs:case nc:case bn:return{byteLength:2,components:1};case ro:case ao:return{byteLength:2,components:4};case Sn:case so:case tn:return{byteLength:4,components:1};case ic:case sc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Hu(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Nf(i){let e=new WeakMap;function t(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let p=1;p<u.length;p++){let x=u[f],_=u[p];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++f,u[f]=_)}u.length=f+1;for(let p=0,x=u.length;p<x;p++){let _=u[p];i.bufferSubData(h,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Uf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bf=`#ifdef USE_ALPHAHASH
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
#endif`,Of=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,zf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wf=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Xf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yf=`#ifdef USE_IRIDESCENCE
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
#endif`,qf=`#ifdef USE_BUMPMAP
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
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,np=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ip=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,sp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,rp=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,ap=`vec3 transformedNormal = objectNormal;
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
#endif`,op=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,up="gl_FragColor = linearToOutputTexel( gl_FragColor );",dp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,pp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,mp=`#ifdef USE_ENVMAP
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
#endif`,gp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_p=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,xp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,bp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ap=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,wp=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Cp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ip=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Lp=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Fp=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Np=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Up=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Op=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xp=`#if defined( USE_POINTS_UV )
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
#endif`,Jp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yp=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qp=`#ifdef USE_MORPHTARGETS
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
#endif`,jp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$p=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,em=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,im=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,sm=`#ifdef USE_NORMALMAP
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
#endif`,rm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,am=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,om=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,um=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_m=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,xm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,vm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,Mm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,ym=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sm=`#ifdef USE_SKINNING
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
#endif`,bm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Am=`#ifdef USE_SKINNING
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
#endif`,Em=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rm=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Im=`#ifdef USE_TRANSMISSION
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
#endif`,Pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Fm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Nm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Um=`uniform sampler2D t2D;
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
}`,Bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Om=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vm=`#include <common>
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
}`,km=`#if DEPTH_PACKING == 3200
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
}`,zm=`#define DISTANCE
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
}`,Wm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Km=`uniform float scale;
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
}`,Zm=`uniform vec3 diffuse;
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
}`,Ym=`#include <common>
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
}`,qm=`uniform vec3 diffuse;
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
}`,Qm=`#define LAMBERT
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
}`,jm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,$m=`#define MATCAP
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
}`,eg=`#define MATCAP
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
}`,tg=`#define NORMAL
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
}`,ng=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ig=`#define PHONG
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
}`,sg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,rg=`#define STANDARD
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
}`,ag=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,og=`#define TOON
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
}`,lg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,cg=`uniform float size;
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
}`,hg=`uniform vec3 diffuse;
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
}`,ug=`#include <common>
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
}`,dg=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,fg=`uniform float rotation;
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
}`,pg=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:Uf,alphahash_pars_fragment:Bf,alphamap_fragment:Of,alphamap_pars_fragment:Gf,alphatest_fragment:Hf,alphatest_pars_fragment:Vf,aomap_fragment:kf,aomap_pars_fragment:zf,batching_pars_vertex:Wf,batching_vertex:Xf,begin_vertex:Jf,beginnormal_vertex:Kf,bsdfs:Zf,iridescence_fragment:Yf,bumpmap_pars_fragment:qf,clipping_planes_fragment:Qf,clipping_planes_pars_fragment:jf,clipping_planes_pars_vertex:$f,clipping_planes_vertex:ep,color_fragment:tp,color_pars_fragment:np,color_pars_vertex:ip,color_vertex:sp,common:rp,defaultnormal_vertex:ap,displacementmap_pars_vertex:op,displacementmap_vertex:lp,emissivemap_fragment:cp,emissivemap_pars_fragment:hp,colorspace_fragment:up,colorspace_pars_fragment:dp,envmap_fragment:fp,envmap_common_pars_fragment:pp,envmap_pars_fragment:mp,envmap_pars_vertex:gp,envmap_physical_pars_fragment:wp,envmap_vertex:_p,fog_vertex:xp,fog_pars_vertex:vp,fog_fragment:Mp,fog_pars_fragment:yp,gradientmap_pars_fragment:Sp,lightmap_pars_fragment:bp,lights_lambert_fragment:Ap,lights_lambert_pars_fragment:Ep,lights_pars_begin:Tp,lights_toon_fragment:Cp,lights_toon_pars_fragment:Rp,lights_phong_fragment:Ip,lights_phong_pars_fragment:Pp,lights_physical_fragment:Dp,lights_physical_pars_fragment:Lp,lights_fragment_begin:Fp,lights_fragment_maps:Np,lights_fragment_end:Up,lightprobes_pars_fragment:Bp,logdepthbuf_fragment:Op,logdepthbuf_pars_fragment:Gp,logdepthbuf_pars_vertex:Hp,logdepthbuf_vertex:Vp,map_fragment:kp,map_pars_fragment:zp,map_particle_fragment:Wp,map_particle_pars_fragment:Xp,metalnessmap_fragment:Jp,metalnessmap_pars_fragment:Kp,morphinstance_vertex:Zp,morphcolor_vertex:Yp,morphnormal_vertex:qp,morphtarget_pars_vertex:Qp,morphtarget_vertex:jp,normal_fragment_begin:$p,normal_fragment_maps:em,normal_pars_fragment:tm,normal_pars_vertex:nm,normal_vertex:im,normalmap_pars_fragment:sm,clearcoat_normal_fragment_begin:rm,clearcoat_normal_fragment_maps:am,clearcoat_pars_fragment:om,iridescence_pars_fragment:lm,opaque_fragment:cm,packing:hm,premultiplied_alpha_fragment:um,project_vertex:dm,dithering_fragment:fm,dithering_pars_fragment:pm,roughnessmap_fragment:mm,roughnessmap_pars_fragment:gm,shadowmap_pars_fragment:_m,shadowmap_pars_vertex:xm,shadowmap_vertex:vm,shadowmask_pars_fragment:Mm,skinbase_vertex:ym,skinning_pars_vertex:Sm,skinning_vertex:bm,skinnormal_vertex:Am,specularmap_fragment:Em,specularmap_pars_fragment:Tm,tonemapping_fragment:wm,tonemapping_pars_fragment:Cm,transmission_fragment:Rm,transmission_pars_fragment:Im,uv_pars_fragment:Pm,uv_pars_vertex:Dm,uv_vertex:Lm,worldpos_vertex:Fm,background_vert:Nm,background_frag:Um,backgroundCube_vert:Bm,backgroundCube_frag:Om,cube_vert:Gm,cube_frag:Hm,depth_vert:Vm,depth_frag:km,distance_vert:zm,distance_frag:Wm,equirect_vert:Xm,equirect_frag:Jm,linedashed_vert:Km,linedashed_frag:Zm,meshbasic_vert:Ym,meshbasic_frag:qm,meshlambert_vert:Qm,meshlambert_frag:jm,meshmatcap_vert:$m,meshmatcap_frag:eg,meshnormal_vert:tg,meshnormal_frag:ng,meshphong_vert:ig,meshphong_frag:sg,meshphysical_vert:rg,meshphysical_frag:ag,meshtoon_vert:og,meshtoon_frag:lg,points_vert:cg,points_frag:hg,shadow_vert:ug,shadow_frag:dg,sprite_vert:fg,sprite_frag:pg},Fr=class extends en{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new nr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new jn(5,5,5),r=new Gt({name:"CubemapFromEquirect",uniforms:ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ht,blending:Oi});r.uniforms.tEquirect.value=t;let a=new Ct(s,r),o=t.minFilter;return t.minFilter===ei&&(t.minFilter=Nt),new Ts(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Jo=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ts(1,10,null),this._boxMesh=new Ct(new jn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===$n||e.mapping===xi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ko(i,e,t){return new Fr(i,{minFilter:ei,generateMipmaps:e,type:bn,colorSpace:Di,depthBuffer:t})}function Ds(i,e,t){return new Gt({name:i,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:Ht,blending:Oi,depthTest:!1,depthWrite:!1})}function vu(i){return Ds(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Mu(i){return Ds(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var mg=256,yu=256,gg=512,Ec=class{constructor(e){this._cubeMapGenerator=new Jo(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(zo(6/r),16),mg),o=Math.min(2*a,yu),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ko(a,!1,!1),n.texture.minFilter=Nt);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=_g());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===$n||e.mapping===xi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(zo(s),yu),gg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ko(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function _g(){return Ds("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ee={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},Gn={basic:{uniforms:qt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:qt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:qt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:qt([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:qt([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Ze(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:qt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:qt([Ee.points,Ee.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:qt([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:qt([Ee.common,Ee.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:qt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:qt([Ee.sprite,Ee.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:qt([Ee.common,Ee.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:qt([Ee.lights,Ee.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Gn.physical={uniforms:qt([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var Wo={r:0,b:0,g:0},xg=new ot,Vu=new Qe;Vu.set(-1,0,0,0,1,0,0,0,1);function vg(i,e,t,n,s,r){let a=new Ze(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,p=null;function x(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture){let m=S.mapping;(m===$n||m===xi||m===Ar||m===Er)&&w.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=_(w):S=e.get(S)}return S}function _(w){let S=w.background,m=f.get(w);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(w,m));let y=w.backgroundBlurriness;if(m.texture!==S||m.version!==S.pmremVersion||m.blurriness!==y){let P=S.image;if(!(P&&(S.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new Ec(i)),m.renderTarget=p.fromTexture(S,y,m.renderTarget),m.texture!==S&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),S.addEventListener("dispose",m.onTextureDispose),m.texture=S),m.version=S.pmremVersion,m.blurriness=y}return m.renderTarget.texture}function g(w){let S=!1,m=x(w);m===null?T(a,o):m&&m.isColor&&(T(m,1),S=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(w,S){let m=x(S);m&&m.isCubeTexture?(c===void 0&&(c=new Ct(new jn(1,1,1),new Gt({name:"BackgroundCubeMaterial",uniforms:ki(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(xg.makeRotationFromEuler(S.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Vu),c.material.toneMapped=ct.getTransfer(m.colorSpace)!==xt,(h!==m||d!==m.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=m,d=m.version,u=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new Ct(new Ni(2,2),new Gt({name:"BackgroundMaterial",uniforms:ki(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ct.getTransfer(m.colorSpace)!==xt,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||d!==m.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=m,d=m.version,u=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function T(w,S){w.getRGB(Wo,pc(i)),t.buffers.color.setClear(Wo.r,Wo.g,Wo.b,S,r)}function A(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(w,S=1){a.set(w),o=S,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,T(a,o)},render:g,addToRenderList:b,dispose:A}}function Mg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(N,B,L,R,O){let W=!1,H=d(N,R,L,B);r!==H&&(r=H,c(r.object)),W=f(N,R,L,O),W&&p(N,R,L,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,A(N,B,L,R),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function d(N,B,L,R){let O=R.wireframe===!0,W=n[B.id];W===void 0&&(W={},n[B.id]=W);let H=N.isInstancedMesh===!0?N.id:0,$=W[H];$===void 0&&($={},W[H]=$);let V=$[L.id];V===void 0&&(V={},$[L.id]=V);let K=V[O];return K===void 0&&(K=u(l()),V[O]=K),K}function u(N){let B=[],L=[],R=[];for(let O=0;O<t;O++)B[O]=0,L[O]=0,R[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:L,attributeDivisors:R,object:N,attributes:{},index:null}}function f(N,B,L,R){let O=r.attributes,W=B.attributes,H=0,$=L.getAttributes();for(let V in $)if($[V].location>=0){let re=O[V],le=W[V];if(le===void 0&&(V==="instanceMatrix"&&N.instanceMatrix&&(le=N.instanceMatrix),V==="instanceColor"&&N.instanceColor&&(le=N.instanceColor)),re===void 0||re.attribute!==le||le&&re.data!==le.data)return!0;H++}return r.attributesNum!==H||r.index!==R}function p(N,B,L,R){let O={},W=B.attributes,H=0,$=L.getAttributes();for(let V in $)if($[V].location>=0){let re=W[V];re===void 0&&(V==="instanceMatrix"&&N.instanceMatrix&&(re=N.instanceMatrix),V==="instanceColor"&&N.instanceColor&&(re=N.instanceColor));let le={};le.attribute=re,re&&re.data&&(le.data=re.data),O[V]=le,H++}r.attributes=O,r.attributesNum=H,r.index=R}function x(){let N=r.newAttributes;for(let B=0,L=N.length;B<L;B++)N[B]=0}function _(N){g(N,0)}function g(N,B){let L=r.newAttributes,R=r.enabledAttributes,O=r.attributeDivisors;L[N]=1,R[N]===0&&(i.enableVertexAttribArray(N),R[N]=1),O[N]!==B&&(i.vertexAttribDivisor(N,B),O[N]=B)}function b(){let N=r.newAttributes,B=r.enabledAttributes;for(let L=0,R=B.length;L<R;L++)B[L]!==N[L]&&(i.disableVertexAttribArray(L),B[L]=0)}function T(N,B,L,R,O,W,H){H===!0?i.vertexAttribIPointer(N,B,L,O,W):i.vertexAttribPointer(N,B,L,R,O,W)}function A(N,B,L,R){x();let O=R.attributes,W=L.getAttributes(),H=B.defaultAttributeValues;for(let $ in W){let V=W[$];if(V.location>=0){let K=O[$];if(K===void 0&&($==="instanceMatrix"&&N.instanceMatrix&&(K=N.instanceMatrix),$==="instanceColor"&&N.instanceColor&&(K=N.instanceColor)),K!==void 0){let re=K.normalized,le=K.itemSize,Le=e.get(K);if(Le===void 0)continue;let Q=Le.buffer,ge=Le.type,Ae=Le.bytesPerElement,Pe=ge===i.INT||ge===i.UNSIGNED_INT||K.gpuType===so;if(K.isInterleavedBufferAttribute){let he=K.data,Oe=he.isInterleavedBuffer===!0?he.stride:he.itemSize,dt=K.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let ke=0;ke<V.locationSize;ke++)g(V.location+ke,he.meshPerAttribute);N.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let ke=0;ke<V.locationSize;ke++)_(V.location+ke);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let ke=0;ke<V.locationSize;ke++)T(V.location+ke,le/V.locationSize,ge,re,Oe*Ae,(dt+le/V.locationSize*ke)*Ae,Pe)}else{if(K.isInstancedBufferAttribute){for(let he=0;he<V.locationSize;he++)g(V.location+he,K.meshPerAttribute);N.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let he=0;he<V.locationSize;he++)_(V.location+he);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let he=0;he<V.locationSize;he++)T(V.location+he,le/V.locationSize,ge,re,le*Ae,le/V.locationSize*he*Ae,Pe)}}else if(H!==void 0){let re=H[$];if(re!==void 0)switch(re.length){case 2:i.vertexAttrib2fv(V.location,re);break;case 3:i.vertexAttrib3fv(V.location,re);break;case 4:i.vertexAttrib4fv(V.location,re);break;default:i.vertexAttrib1fv(V.location,re)}}}}b()}function w(){P();for(let N in n){let B=n[N];for(let L in B){let R=B[L];for(let O in R){let W=R[O];for(let H in W)h(W[H].object),delete W[H];delete R[O]}}delete n[N]}}function S(N){if(n[N.id]===void 0)return;let B=n[N.id];for(let L in B){let R=B[L];for(let O in R){let W=R[O];for(let H in W)h(W[H].object),delete W[H];delete R[O]}}delete n[N.id]}function m(N){for(let B in n){let L=n[B];for(let R in L){let O=L[R];if(O[N.id]===void 0)continue;let W=O[N.id];for(let H in W)h(W[H].object),delete W[H];delete O[N.id]}}}function y(N){for(let B in n){let L=n[B],R=N.isInstancedMesh===!0?N.id:0,O=L[R];if(O!==void 0){for(let W in O){let H=O[W];for(let $ in H)h(H[$].object),delete H[$];delete O[W]}delete L[R],Object.keys(L).length===0&&delete n[B]}}}function P(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:y,releaseStatesOfProgram:m,initAttributes:x,enableAttribute:_,disableUnusedAttributes:b}}function yg(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Sg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==un&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let y=m===bn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==sn&&m!==tn&&!y&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ke("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:_,maxAttributes:g,maxVertexUniforms:b,maxVaryings:T,maxFragmentUniforms:A,maxSamples:w,samples:S}}function bg(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Mn,o=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,x=d.clipIntersection,_=d.clipShadows,g=i.get(d);if(!s||p===null||p.length===0||r&&!_)r?h(null):c();else{let b=r?0:n,T=b*4,A=g.clippingState||null;l.value=A,A=h(p,u,T,f);for(let w=0;w!==T;++w)A[w]=t[w];g.clippingState=A,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,p){let x=d!==null?d.length:0,_=null;if(x!==0){if(_=l.value,p!==!0||_===null){let g=f+x*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(_===null||_.length<g)&&(_=new Float32Array(g));for(let T=0,A=f;T!==x;++T,A+=4)a.copy(d[T]).applyMatrix4(b,o),a.normal.toArray(_,A),_[A+3]=a.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,_}}var Su=256,Ag=3,Eg=20,ku=256,zu=16,Tg=3,wg=new F,Cg=new Ze,Zo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Jo(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=wg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Cg));let _=new Ts(n,s,h);return _.position.copy(o),_.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Su,zo(e))}_fromTexture(e,t){e.mapping===$n||e.mapping===xi?this._setSize(e.image.length===0?Su:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ko(e,!1,!1),n=Math.log2(e)-Ag;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ko(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Rg(),this._integrationMaterial=Ig());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/zu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Tg)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(ku*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Pg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Rg(){return Ds("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ku}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ig(){return Ds("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zu}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Pg(){return Ds("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Eg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Dg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Ar||f===Er)if(e.has(u)){let p=e.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new Fr(p.height);return x.fromEquirectangularTexture(i,u),e.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===Ar||f===Er,x=f===$n||f===xi;if(p||x){let _=t.get(u),g=_!==void 0?_.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Zo(i)),_=p?n.fromEquirectangular(u,_):n.fromCubemap(u,_),_.texture.pmremVersion=u.pmremVersion,t.set(u,_),_.texture;if(_!==void 0)return _.texture;{let b=u.image;return p&&b&&b.height>0||x&&b&&l(b)?(n===null&&(n=new Zo(i)),_=p?n.fromEquirectangular(u):n.fromCubemap(u),_.texture.pmremVersion=u.pmremVersion,t.set(u,_),u.addEventListener("dispose",h),_.texture):null}}}return u}function o(u,f){return f===Ar?u.mapping=$n:f===Er&&(u.mapping=xi),u}function l(u){let f=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Lg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Dn("WebGLRenderer: "+n+" extension not supported."),s}}}function Fg(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let _ in p.attributes)e.remove(p.attributes[_]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let _ in x)e.update(x[_],i.ARRAY_BUFFER)}function d(p){let x=p.index,_=p.attributes.position,g=0;if(_===void 0)return;let b=x!==null?x.count:_.count-1,T=_.count>=65535?xs:_s,A=new T(Math.ceil(b/3)*6,1),w=A.array;if(x!==null){let m=x.array;g=x.version;for(let y=0,P=0;y<b;y+=3){let C=m[y+0],N=m[y+1],B=m[y+2];w[P++]=C,w[P++]=N,w[P++]=N,w[P++]=B,w[P++]=B,w[P++]=C}}else{g=_.version;for(let m=0,y=0;m<b;m+=3){let P=m+0,C=m+1,N=m+2;w[y++]=P,w[y++]=C,w[y++]=C,w[y++]=N,w[y++]=N,w[y++]=P}}A.version=g;let S=r.get(p);S&&e.remove(S),r.set(p,A)}function u(p){let x=r.get(p);if(x){let _=p.index;_!==null&&x.version<_.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Ng(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let x=0;for(let _=0;_<f;_++)x+=u[_];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ug(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Xe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Bg(i,e,t){let n=new WeakMap,s=new pt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let P=function(){m.dispose(),n.delete(o),o.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],T=0;f===!0&&(T=1),p===!0&&(T=2),x===!0&&(T=3);let A=o.attributes.position.count*T,w=1;A>e.maxTextureSize&&(w=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let S=new Float32Array(A*w*4*d),m=new Ys(S,A,w,d);m.type=tn,m.needsUpdate=!0;let y=T*4;for(let C=0;C<d;C++){let N=_[C],B=g[C],L=b[C],R=A*w*4*C;for(let O=0;O<N.count;O++){let W=O*y;f===!0&&(s.fromBufferAttribute(N,O),S[R+W+0]=s.x,S[R+W+1]=s.y,S[R+W+2]=s.z,S[R+W+3]=0),p===!0&&(s.fromBufferAttribute(B,O),S[R+W+4]=s.x,S[R+W+5]=s.y,S[R+W+6]=s.z,S[R+W+7]=0),x===!0&&(s.fromBufferAttribute(L,O),S[R+W+8]=s.x,S[R+W+9]=s.y,S[R+W+10]=s.z,S[R+W+11]=L.itemSize===4?s.w:1)}}u={count:d,texture:m,size:new me(A,w)},n.set(o,u),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Og(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Gg={[Jl]:"LINEAR_TONE_MAPPING",[Kl]:"REINHARD_TONE_MAPPING",[Zl]:"CINEON_TONE_MAPPING",[Yl]:"ACES_FILMIC_TONE_MAPPING",[Ql]:"AGX_TONE_MAPPING",[jl]:"NEUTRAL_TONE_MAPPING",[ql]:"CUSTOM_TONE_MAPPING"};function Hg(i,e,t,n,s,r){let a=new en(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new bt;h.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new nt([0,2,0,0,2,0],2));let d=new Ha({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Ct(h,d),f=new yr(-1,1,1,-1,0,1),p=null,x=null,_=!1,g,b=null,T=[],A=!1,w=performance.now();this.setSize=function(S,m){a.setSize(S,m),o!==null&&o.setSize(S,m),l!==null&&l.setSize(S,m);for(let y=0;y<T.length;y++){let P=T[y];P.setSize&&P.setSize(S,m)}},this.setEffects=function(S){T=S,A=T.length>0&&T[0].isRenderPass===!0;let m=a.width,y=a.height;T.length>0&&o===null&&(o=new en(m,y,{type:bn,depthBuffer:!1,stencilBuffer:!1}),l=new en(m,y,{type:bn,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&T.some(C=>C.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new Qn(m,y),r===!0&&(c.format=Bn,c.type=Vi)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let C=0;C<T.length;C++){let N=T[C];N.setSize&&N.setSize(m,y),P&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(S,m){if(_||S.toneMapping===Un&&T.length===0)return!1;if(b=m,m!==null){let y=m.width,P=m.height;(a.width!==y||a.height!==P)&&this.setSize(y,P)}return A===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=Un,!0},this.hasRenderPass=function(){return A},this.end=function(S){S.toneMapping=g,_=!0;let m=performance.now(),y=(m-w)/1e3;w=m;let P=a,C=o;for(let N=0;N<T.length;N++){let B=T[N];B.enabled!==!1&&(B.render(S,C,P,y),B.needsSwap!==!1&&(P=C,C=C===o?l:o))}if(p!==S.outputColorSpace||x!==S.toneMapping){p=S.outputColorSpace,x=S.toneMapping,d.defines={},ct.getTransfer(p)===xt&&(d.defines.SRGB_TRANSFER="");let N=Gg[x];N&&(d.defines[N]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,S.setRenderTarget(b),S.render(u,f),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Wu=new Kt,Xu=new Qn(1,1),Ju=new sr(1),Ku=new Ys,Zu=new Pa,Yu=new nr,bu=[],Au=[],Eu=new Float32Array(16),Tu=new Float32Array(9),wu=new Float32Array(4);function Ls(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=bu[s];if(r===void 0&&(r=new Float32Array(s),bu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ut(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Bt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function qo(i,e){let t=Au[e];t===void 0&&(t=new Int32Array(e),Au[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Vg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2fv(this.addr,e),Bt(t,e)}}function zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;i.uniform3fv(this.addr,e),Bt(t,e)}}function Wg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4fv(this.addr,e),Bt(t,e)}}function Xg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Ut(t,n))return;wu.set(n),i.uniformMatrix2fv(this.addr,!1,wu),Bt(t,n)}}function Jg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Ut(t,n))return;Tu.set(n),i.uniformMatrix3fv(this.addr,!1,Tu),Bt(t,n)}}function Kg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Ut(t,n))return;Eu.set(n),i.uniformMatrix4fv(this.addr,!1,Eu),Bt(t,n)}}function Zg(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2iv(this.addr,e),Bt(t,e)}}function qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3iv(this.addr,e),Bt(t,e)}}function Qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4iv(this.addr,e),Bt(t,e)}}function jg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function $g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2uiv(this.addr,e),Bt(t,e)}}function e0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3uiv(this.addr,e),Bt(t,e)}}function t0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4uiv(this.addr,e),Bt(t,e)}}function Qo(i){return i.version===0&&(i.compareFunction=cc,i.needsUpdate=!0),i}function n0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Qo(Xu):r=Wu,t.setTexture2D(e||r,s)}function i0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Zu,s)}function s0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Qo(Ju):r=Yu,t.setTextureCube(e||r,s)}function r0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ku,s)}function a0(i){switch(i){case 5126:return Vg;case 35664:return kg;case 35665:return zg;case 35666:return Wg;case 35674:return Xg;case 35675:return Jg;case 35676:return Kg;case 5124:case 35670:return Zg;case 35667:case 35671:return Yg;case 35668:case 35672:return qg;case 35669:case 35673:return Qg;case 5125:return jg;case 36294:return $g;case 36295:return e0;case 36296:return t0;case 35678:case 36198:case 36298:case 36306:case 35682:return n0;case 35679:case 36299:case 36307:return i0;case 35680:case 36300:case 36308:case 36293:return s0;case 36289:case 36303:case 36311:case 36292:return r0}}function o0(i,e){i.uniform1fv(this.addr,e)}function l0(i,e){let t=Ls(e,this.size,2);i.uniform2fv(this.addr,t)}function c0(i,e){let t=Ls(e,this.size,3);i.uniform3fv(this.addr,t)}function h0(i,e){let t=Ls(e,this.size,4);i.uniform4fv(this.addr,t)}function u0(i,e){let t=Ls(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function d0(i,e){let t=Ls(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function f0(i,e){let t=Ls(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function p0(i,e){i.uniform1iv(this.addr,e)}function m0(i,e){i.uniform2iv(this.addr,e)}function g0(i,e){i.uniform3iv(this.addr,e)}function _0(i,e){i.uniform4iv(this.addr,e)}function x0(i,e){i.uniform1uiv(this.addr,e)}function v0(i,e){i.uniform2uiv(this.addr,e)}function M0(i,e){i.uniform3uiv(this.addr,e)}function y0(i,e){i.uniform4uiv(this.addr,e)}function S0(i,e,t){let n=this.cache,s=e.length,r=qo(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Qo(Xu):a=Wu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function b0(i,e,t){let n=this.cache,s=e.length,r=qo(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Zu,r[a])}function A0(i,e,t){let n=this.cache,s=e.length,r=qo(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Qo(Ju):a=Yu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function E0(i,e,t){let n=this.cache,s=e.length,r=qo(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Ku,r[a])}function T0(i){switch(i){case 5126:return o0;case 35664:return l0;case 35665:return c0;case 35666:return h0;case 35674:return u0;case 35675:return d0;case 35676:return f0;case 5124:case 35670:return p0;case 35667:case 35671:return m0;case 35668:case 35672:return g0;case 35669:case 35673:return _0;case 5125:return x0;case 36294:return v0;case 36295:return M0;case 36296:return y0;case 35678:case 36198:case 36298:case 36306:case 35682:return S0;case 35679:case 36299:case 36307:return b0;case 35680:case 36300:case 36308:case 36293:return A0;case 36289:case 36303:case 36311:case 36292:return E0}}var Tc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=a0(t.type)}},wc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=T0(t.type)}},Cc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},bc=/(\w+)(\])?(\[|\.)?/g;function Cu(i,e){i.seq.push(e),i.map[e.id]=e}function w0(i,e,t){let n=i.name,s=n.length;for(bc.lastIndex=0;;){let r=bc.exec(n),a=bc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Cu(t,c===void 0?new Tc(o,i,e):new wc(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Cc(o),Cu(t,d)),t=d}}}var Ps=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);w0(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Ru(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var C0=37297,R0=0;function I0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Iu=new Qe;function P0(i){ct._getMatrix(Iu,ct.workingColorSpace,i);let e=`mat3( ${Iu.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case Zs:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Pu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+I0(i.getShaderSource(e),o)}else return r}function D0(i,e){let t=P0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var L0={[Jl]:"Linear",[Kl]:"Reinhard",[Zl]:"Cineon",[Yl]:"ACESFilmic",[Ql]:"AgX",[jl]:"Neutral",[ql]:"Custom"};function F0(i,e){let t=L0[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Xo=new F;function N0(){ct.getLuminanceCoefficients(Xo);let i=Xo.x.toFixed(4),e=Xo.y.toFixed(4),t=Xo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function U0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lr).join(`
`)}function B0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function O0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Lr(i){return i!==""}function Du(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Lu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var G0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rc(i){return i.replace(G0,H0)}function H0(i,e){let t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Rc(t)}var V0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fu(i){return i.replace(V0,k0)}function k0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nu(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var z0={[Bi]:"SHADOWMAP_TYPE_PCF",[ws]:"SHADOWMAP_TYPE_VSM"};function W0(i){return z0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var X0={[xi]:"ENVMAP_MODE_REFRACTION"};function J0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":X0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var K0={[no]:"ENVMAP_BLENDING_MULTIPLY",[Yh]:"ENVMAP_BLENDING_MIX",[qh]:"ENVMAP_BLENDING_ADD"};function Z0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":K0[i.combine]||"ENVMAP_BLENDING_NONE"}function Y0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=W0(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=J0(t),d=Z0(t),u=U0(t),f=B0(r),p=s.createProgram(),x,_,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Lr).join(`
`),x.length>0&&(x+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Lr).join(`
`),_.length>0&&(_+=`
`)):(x=[Nu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lr).join(`
`),_=[Nu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Un?"#define TONE_MAPPING":"",t.toneMapping!==Un?st.tonemapping_pars_fragment:"",t.toneMapping!==Un?F0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,D0("linearToOutputTexel",t.outputColorSpace),N0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Lr).join(`
`)),a=Rc(a),a=Du(a,t),a=Lu(a,t),o=Rc(o),o=Du(o,t),o=Lu(o,t),a=Fu(a),o=Fu(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,_=["#define varying in",t.glslVersion===hc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let b=g+x+a,T=g+_+o,A=Ru(s,s.VERTEX_SHADER,b),w=Ru(s,s.FRAGMENT_SHADER,T);s.attachShader(p,A),s.attachShader(p,w),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(C){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(p)||"",B=s.getShaderInfoLog(A)||"",L=s.getShaderInfoLog(w)||"",R=N.trim(),O=B.trim(),W=L.trim(),H=!0,$=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,A,w);else{let V=Pu(s,A,"vertex"),K=Pu(s,w,"fragment");Xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+R+`
`+V+`
`+K)}else R!==""?Ke("WebGLProgram: Program Info Log:",R):(O===""||W==="")&&($=!1);$&&(C.diagnostics={runnable:H,programLog:R,vertexShader:{log:O,prefix:x},fragmentShader:{log:W,prefix:_}})}s.deleteShader(A),s.deleteShader(w),m=new Ps(s,p),y=O0(s,p)}let m;this.getUniforms=function(){return m===void 0&&S(this),m};let y;this.getAttributes=function(){return y===void 0&&S(this),y};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,C0)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=R0++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=A,this.fragmentShader=w,this}var q0=0,Ic=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Pc(e),t.set(e,n)),n}},Pc=class{constructor(e){this.id=q0++,this.code=e,this.usedTimes=0}};function Q0(i){return i===vi||i===Ir||i===Pr}function j0(i,e,t,n,s,r){let a=new qs,o=new Ic,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return l.add(m),m===0?"uv":`uv${m}`}function p(m,y,P,C,N,B){let L=C.fog,R=N.geometry,O=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?C.environment:null,W=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,H=e.get(m.envMap||O,W),$=u[m.type],V=n.precision;m.precision!==null&&(V=n.getMaxPrecision(m.precision),V!==m.precision&&Ke("WebGLProgram.getParameters:",m.precision,"not supported, using",V,"instead."));let K=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,re=K!==void 0?K.length:0,le=0;R.morphAttributes.position!==void 0&&(le=1),R.morphAttributes.normal!==void 0&&(le=2),R.morphAttributes.color!==void 0&&(le=3);let Le,Q,ge,Ae;if($){let xe=Gn[$];Le=xe.vertexShader,Q=xe.fragmentShader}else{Le=m.vertexShader,Q=m.fragmentShader;let xe=o.getVertexShaderStage(m),$e=o.getFragmentShaderStage(m);o.update(m,xe,$e),ge=xe.id,Ae=$e.id}let Pe=i.getRenderTarget(),he=i.state.buffers.depth.getReversed(),Oe=N.isInstancedMesh===!0,dt=N.isBatchedMesh===!0,ke=!!m.map,et=!!m.matcap,rt=!!H,ee=rt&&H.isPMREMTexture===!0,ue=!!m.aoMap,ce=!!m.lightMap,be=!!m.bumpMap&&m.wireframe===!1,_e=!!m.normalMap,qe=!!m.displacementMap,Ie=!!m.emissiveMap,tt=!!m.metalnessMap,at=!!m.roughnessMap,we=m.anisotropy>0,I=m.clearcoat>0,De=m.diffuseRoughness>0,de=m.dispersion>0,it=m.retroreflectivity>0,J=m.iridescence>0,He=m.sheen>0,Ce=m.transmission>0,Ge=we&&!!m.anisotropyMap,E=I&&!!m.clearcoatMap,v=I&&!!m.clearcoatNormalMap,G=I&&!!m.clearcoatRoughnessMap,te=De&&!!m.diffuseRoughnessMap,j=J&&!!m.iridescenceMap,se=J&&!!m.iridescenceThicknessMap,fe=He&&!!m.sheenColorMap,Z=He&&!!m.sheenRoughnessMap,q=!!m.specularMap,oe=!!m.specularColorMap,Re=!!m.specularIntensityMap,D=Ce&&!!m.transmissionMap,Y=Ce&&!!m.thicknessMap,ie=!!m.gradientMap,ae=!!m.alphaMap,pe=m.alphaTest>0,Se=!!m.alphaHash,ze=!!m.extensions,ne=Un;m.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(ne=i.toneMapping);let je=ee?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Fe={shaderID:$,shaderType:m.type,shaderName:m.name,vertexShader:Le,fragmentShader:Q,defines:m.defines,customVertexShaderID:ge,customFragmentShaderID:Ae,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:V,batching:dt,batchingColor:dt&&N._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&N.instanceColor!==null,instancingMorph:Oe&&N.morphTexture!==null,outputColorSpace:Pe===null?i.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:ke,matcap:et,envMap:rt,envMapMode:rt&&H.mapping,envMapPMREM:ee,envMapMaxLod:ee?je.length-1:null,envMapSize:ee?je[0].width:null,aoMap:ue,lightMap:ce,bumpMap:be,normalMap:_e,displacementMap:qe,emissiveMap:Ie,normalMapObjectSpace:_e&&m.normalMapType===$h,normalMapTangentSpace:_e&&m.normalMapType===ko,packedNormalMap:_e&&m.normalMapType===ko&&Q0(m.normalMap.format),metalnessMap:tt,roughnessMap:at,anisotropy:we,anisotropyMap:Ge,clearcoat:I,clearcoatMap:E,clearcoatNormalMap:v,clearcoatRoughnessMap:G,diffuseRoughness:De,diffuseRoughnessMap:te,dispersion:de,retroreflection:it,iridescence:J,iridescenceMap:j,iridescenceThicknessMap:se,sheen:He,sheenColorMap:fe,sheenRoughnessMap:Z,specularMap:q,specularColorMap:oe,specularIntensityMap:Re,transmission:Ce,transmissionMap:D,thicknessMap:Y,gradientMap:ie,opaque:m.transparent===!1&&m.blending===Cs&&m.alphaToCoverage===!1,alphaMap:ae,alphaTest:pe,alphaHash:Se,combine:m.combine,mapUv:ke&&f(m.map.channel),aoMapUv:ue&&f(m.aoMap.channel),lightMapUv:ce&&f(m.lightMap.channel),bumpMapUv:be&&f(m.bumpMap.channel),normalMapUv:_e&&f(m.normalMap.channel),displacementMapUv:qe&&f(m.displacementMap.channel),emissiveMapUv:Ie&&f(m.emissiveMap.channel),metalnessMapUv:tt&&f(m.metalnessMap.channel),roughnessMapUv:at&&f(m.roughnessMap.channel),anisotropyMapUv:Ge&&f(m.anisotropyMap.channel),clearcoatMapUv:E&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:se&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(m.sheenRoughnessMap.channel),specularMapUv:q&&f(m.specularMap.channel),specularColorMapUv:oe&&f(m.specularColorMap.channel),specularIntensityMapUv:Re&&f(m.specularIntensityMap.channel),transmissionMapUv:D&&f(m.transmissionMap.channel),thicknessMapUv:Y&&f(m.thicknessMap.channel),alphaMapUv:ae&&f(m.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(_e||we),vertexNormals:!!R.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!R.attributes.uv&&(ke||ae),fog:!!L,useFog:m.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||R.attributes.normal===void 0&&_e===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:he,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:le,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(xe=>xe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:ke&&m.map.isVideoTexture===!0&&ct.getTransfer(m.map.colorSpace)===xt,decodeVideoTextureEmissive:Ie&&m.emissiveMap.isVideoTexture===!0&&ct.getTransfer(m.emissiveMap.colorSpace)===xt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Yt,flipSided:m.side===Ht,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:ze&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&m.extensions.multiDraw===!0||dt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Fe.vertexUv1s=l.has(1),Fe.vertexUv2s=l.has(2),Fe.vertexUv3s=l.has(3),l.clear(),Fe}function x(m){let y=[];if(m.shaderID?y.push(m.shaderID):(y.push(m.customVertexShaderID),y.push(m.customFragmentShaderID)),m.defines!==void 0)for(let P in m.defines)y.push(P),y.push(m.defines[P]);return m.isRawShaderMaterial===!1&&(_(y,m),g(y,m)),y.push(m.customProgramCacheKey),y.join()}function _(m,y){m.push(y.precision),m.push(y.outputColorSpace),m.push(y.envMapMode),m.push(y.envMapPMREM),m.push(y.envMapMaxLod),m.push(y.envMapSize),m.push(y.mapUv),m.push(y.alphaMapUv),m.push(y.lightMapUv),m.push(y.aoMapUv),m.push(y.bumpMapUv),m.push(y.normalMapUv),m.push(y.displacementMapUv),m.push(y.emissiveMapUv),m.push(y.metalnessMapUv),m.push(y.roughnessMapUv),m.push(y.anisotropyMapUv),m.push(y.clearcoatMapUv),m.push(y.clearcoatNormalMapUv),m.push(y.clearcoatRoughnessMapUv),m.push(y.diffuseRoughnessMapUv),m.push(y.iridescenceMapUv),m.push(y.iridescenceThicknessMapUv),m.push(y.sheenColorMapUv),m.push(y.sheenRoughnessMapUv),m.push(y.specularMapUv),m.push(y.specularColorMapUv),m.push(y.specularIntensityMapUv),m.push(y.transmissionMapUv),m.push(y.thicknessMapUv),m.push(y.combine),m.push(y.fogExp2),m.push(y.sizeAttenuation),m.push(y.morphTargetsCount),m.push(y.numSunLights),m.push(y.numDirLights),m.push(y.numPointLights),m.push(y.numSpotLights),m.push(y.numSpotLightMaps),m.push(y.numHemiLights),m.push(y.numRectAreaLights),m.push(y.numSunLightShadows),m.push(y.numDirLightShadows),m.push(y.numPointLightShadows),m.push(y.numSpotLightShadows),m.push(y.numSpotLightShadowsWithMaps),m.push(y.numLightProbeGrids),m.push(y.shadowMapType),m.push(y.toneMapping),m.push(y.numClippingPlanes),m.push(y.numClipIntersection),m.push(y.depthPacking)}function g(m,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function b(m){let y=u[m.type],P;if(y){let C=Gn[y];P=gu.clone(C.uniforms)}else P=m.uniforms;return P}function T(m,y){let P=h.get(y);return P!==void 0?++P.usedTimes:(P=new Y0(i,y,m,s),c.push(P),h.set(y,P)),P}function A(m){if(--m.usedTimes===0){let y=c.indexOf(m);c[y]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function w(m){o.remove(m)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:b,acquireProgram:T,releaseProgram:A,releaseShaderCache:w,programs:c,dispose:S}}function $0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function e_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Uu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Bu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,x,_,g){let b=i[e];return b===void 0?(b={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:_,group:g},i[e]=b):(b.id=u.id,b.object=u,b.geometry=f,b.material=p,b.materialVariant=a(u),b.groupOrder=x,b.renderOrder=u.renderOrder,b.z=_,b.group=g),e++,b}function l(u,f,p,x,_,g,b){b.reversedDepth===!0&&(_=-_);let T=o(u,f,p,x,_,g);p.transmission>0?n.push(T):p.transparent===!0?s.push(T):t.push(T)}function c(u,f,p,x,_,g){let b=o(u,f,p,x,_,g);p.transmission>0?n.unshift(b):p.transparent===!0?s.unshift(b):t.unshift(b)}function h(u,f){t.length>1&&t.sort(u||e_),n.length>1&&n.sort(f||Uu),s.length>1&&s.sort(f||Uu)}function d(){for(let u=e,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function t_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Bu,i.set(n,[a])):s>=r.length?(a=new Bu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function n_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Ze};break;case"SpotLight":t={position:new F,direction:new F,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function i_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var s_=0;function r_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function a_(i){let e=new n_,t=i_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new ot,a=new ot;function o(c){let h=0,d=0,u=0,f=0,p=0,x=0,_=0,g=0,b=0,T=0,A=0,w=0,S=0,m=0,y=0,P=0;c.sort(r_);for(let N=0,B=c.length;N<B;N++){let L=c[N],R=L.color,O=L.intensity,W=L.distance,H=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===vi?H=L.shadow.map.texture:H=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=R.r*O,d+=R.g*O,u+=R.b*O;else if(L.isSunLight){let $=e.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let V=L.shadow,K=t.get(L);K.shadowIntensity=V.intensity,K.shadowBias=V.bias,K.shadowNormalBias=V.normalBias,K.shadowRadius=V.radius,K.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[p]=K,n.sunShadowMap[p]=H;let re=V.getViewportCount();for(let le=0;le<re;le++)n.sunShadowMatrix[x+le]=V.getMatrix(le),n.sunShadowCascade[x+le]=V._cascadeData[le];x+=re,p++}n.sun[f]=$,f++}else if(L.isDirectionalLight){let $=e.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let V=L.shadow,K=t.get(L);K.shadowIntensity=V.intensity,K.shadowBias=V.bias,K.shadowNormalBias=V.normalBias,K.shadowRadius=V.radius,K.shadowMapSize=V.mapSize,n.directionalShadow[_]=K,n.directionalShadowMap[_]=H,n.directionalShadowMatrix[_]=L.shadow.matrix,w++}n.directional[_]=$,_++}else if(L.isSpotLight){let $=e.get(L);$.position.setFromMatrixPosition(L.matrixWorld),$.color.copy(R).multiplyScalar(O),$.distance=W,$.coneCos=Math.cos(L.angle),$.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),$.decay=L.decay,n.spot[b]=$;let V=L.shadow;if(L.map&&(n.spotLightMap[y]=L.map,y++,V.updateMatrices(L),L.castShadow&&P++),n.spotLightMatrix[b]=V.matrix,L.castShadow){let K=t.get(L);K.shadowIntensity=V.intensity,K.shadowBias=V.bias,K.shadowNormalBias=V.normalBias,K.shadowRadius=V.radius,K.shadowMapSize=V.mapSize,n.spotShadow[b]=K,n.spotShadowMap[b]=H,m++}b++}else if(L.isRectAreaLight){let $=e.get(L);$.color.copy(R).multiplyScalar(O),$.halfWidth.set(L.width*.5,0,0),$.halfHeight.set(0,L.height*.5,0),n.rectArea[T]=$,T++}else if(L.isPointLight){let $=e.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),$.distance=L.distance,$.decay=L.decay,L.castShadow){let V=L.shadow,K=t.get(L);K.shadowIntensity=V.intensity,K.shadowBias=V.bias,K.shadowNormalBias=V.normalBias,K.shadowRadius=V.radius,K.shadowMapSize=V.mapSize,K.shadowCameraNear=V.camera.near,K.shadowCameraFar=V.camera.far,n.pointShadow[g]=K,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=L.shadow.matrix,S++}n.point[g]=$,g++}else if(L.isHemisphereLight){let $=e.get(L);$.skyColor.copy(L.color).multiplyScalar(O),$.groundColor.copy(L.groundColor).multiplyScalar(O),n.hemi[A]=$,A++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let C=n.hash;(C.sunLength!==f||C.directionalLength!==_||C.pointLength!==g||C.spotLength!==b||C.rectAreaLength!==T||C.hemiLength!==A||C.numSunShadows!==p||C.numDirectionalShadows!==w||C.numPointShadows!==S||C.numSpotShadows!==m||C.numSpotMaps!==y)&&(n.sun.length=f,n.directional.length=_,n.spot.length=b,n.rectArea.length=T,n.point.length=g,n.hemi.length=A,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+y-P,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=P,C.sunLength=f,C.directionalLength=_,C.pointLength=g,C.spotLength=b,C.rectAreaLength=T,C.hemiLength=A,C.numSunShadows=p,C.numDirectionalShadows=w,C.numPointShadows=S,C.numSpotShadows=m,C.numSpotMaps=y,n.version=s_++)}function l(c,h){let d=0,u=0,f=0,p=0,x=0,_=0,g=h.matrixWorldInverse;for(let b=0,T=c.length;b<T;b++){let A=c[b];if(A.isSunLight){let w=n.sun[d];w.direction.setFromMatrixPosition(A.matrixWorld),w.direction.transformDirection(g),d++}else if(A.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),u++}else if(A.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(A.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),p++}else if(A.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(A.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(A.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(A.width*.5,0,0),w.halfHeight.set(0,A.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(A.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(A.matrixWorld),w.position.applyMatrix4(g),f++}else if(A.isHemisphereLight){let w=n.hemi[_];w.direction.setFromMatrixPosition(A.matrixWorld),w.direction.transformDirection(g),_++}}}return{setup:o,setupView:l,state:n}}function Ou(i){let e=new a_(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function o_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Ou(i),e.set(s,[o])):r>=a.length?(o=new Ou(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var l_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,h_=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],u_=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Gu=new ot,Dr=new F,Ac=new F;function d_(i,e,t){let n=new fi,s=new me,r=new me,a=new pt,o=new As,l=new Va,c={},h=t.maxTextureSize,d={[_i]:Ht,[Ht]:_i,[Yt]:Yt},u=new Gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:l_,fragmentShader:c_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new bt;p.setAttribute("position",new $t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ct(p,u),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bi;let g=this.type;this.render=function(S,m,y){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||S.length===0)return;this.type===Ih&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Bi);let P=i.getRenderTarget(),C=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Oi),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let L=g!==this.type;L&&m.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(O=>O.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,O=S.length;R<O;R++){let W=S[R],H=W.shadow;if(H===void 0){Ke("WebGLShadowMap:",W,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let $=H.getFrameExtents();s.multiply($),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,H.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=V,H.map===null||L===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===ws){if(W.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new en(s.x,s.y,{format:vi,type:bn,minFilter:Nt,magFilter:Nt,generateMipmaps:!1}),H.map.texture.name=W.name+".shadowMap",H.map.depthTexture=new Qn(s.x,s.y,tn),H.map.depthTexture.name=W.name+".shadowMapDepth",H.map.depthTexture.format=Ln,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=wt,H.map.depthTexture.magFilter=wt}else W.isPointLight?(H.map=new Fr(s.x),H.map.depthTexture=new sr(s.x,Sn)):(H.map=new en(s.x,s.y),H.map.depthTexture=new Qn(s.x,s.y,Sn)),H.map.depthTexture.name=W.name+".shadowMap",H.map.depthTexture.format=Ln,this.type===Bi?(H.map.depthTexture.compareFunction=V?lc:oc,H.map.depthTexture.minFilter=Nt,H.map.depthTexture.magFilter=Nt):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=wt,H.map.depthTexture.magFilter=wt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let K=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();W.isPointLight!==!0&&H.updateMatrices(W,y);let re=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:y.layers;for(let le=0;le<K;le++){let Le=H.getCamera(le);if(W.isPointLight){let Q=H.camera,ge=H.matrix,Ae=W.distance||Q.far;Ae!==Q.far&&(Q.far=Ae,Q.updateProjectionMatrix()),Dr.setFromMatrixPosition(W.matrixWorld),Q.position.copy(Dr),Ac.copy(Q.position),Ac.add(h_[le]),Q.up.copy(u_[le]),Q.lookAt(Ac),Q.updateMatrixWorld(),ge.makeTranslation(-Dr.x,-Dr.y,-Dr.z),Gu.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Gu,Q.coordinateSystem,Q.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,le),i.clear();else{le===0&&(i.setRenderTarget(H.map),i.clear());let Q=H.getViewport(le);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),B.viewport(a)}n=H.getFrustum(le),A(m,y,Le,W,re,this.type)}H.isPointLightShadow!==!0&&this.type===ws&&b(H,y),H.needsUpdate=!1}g=this.type,_.needsUpdate=!1,i.setRenderTarget(P,C,N)};function b(S,m){let y=e.update(x);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new en(s.x,s.y,{format:vi,type:bn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(m,null,y,u,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(m,null,y,f,x,null)}function T(S,m,y,P){let C=null,N=y.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)C=N;else if(C=y.isPointLight===!0?l:o,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let B=C.uuid,L=m.uuid,R=c[B];R===void 0&&(R={},c[B]=R);let O=R[L];O===void 0&&(O=C.clone(),R[L]=O,m.addEventListener("dispose",w)),C=O}if(C.visible=m.visible,C.wireframe=m.wireframe,P===ws?C.side=m.shadowSide!==null?m.shadowSide:m.side:C.side=m.shadowSide!==null?m.shadowSide:d[m.side],C.alphaMap=m.alphaMap,C.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,C.map=m.map,C.clipShadows=m.clipShadows,C.clippingPlanes=m.clippingPlanes,C.clipIntersection=m.clipIntersection,C.displacementMap=m.displacementMap,C.displacementScale=m.displacementScale,C.displacementBias=m.displacementBias,C.wireframeLinewidth=m.wireframeLinewidth,C.linewidth=m.linewidth,y.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let B=i.properties.get(C);B.light=y}return C}function A(S,m,y,P,C,N){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&N===ws)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,S.matrixWorld);let R=e.update(S),O=S.material;if(Array.isArray(O)){let W=R.groups;for(let H=0,$=W.length;H<$;H++){let V=W[H],K=O[V.materialIndex];if(K&&K.visible){let re=T(S,K,P,N);S.onBeforeShadow(i,S,m,y,R,re,V),i.renderBufferDirect(y,null,R,re,S,V),S.onAfterShadow(i,S,m,y,R,re,V)}}}else if(O.visible){let W=T(S,O,P,N);S.onBeforeShadow(i,S,m,y,R,W,null),i.renderBufferDirect(y,null,R,W,S,null),S.onAfterShadow(i,S,m,y,R,W,null)}}let L=S.children;for(let R=0,O=L.length;R<O;R++)A(L[R],m,y,P,C,N)}function w(S){S.target.removeEventListener("dispose",w);for(let y in c){let P=c[y],C=S.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function f_(i,e){function t(){let D=!1,Y=new pt,ie=null,ae=new pt(0,0,0,0);return{setMask:function(pe){ie!==pe&&!D&&(i.colorMask(pe,pe,pe,pe),ie=pe)},setLocked:function(pe){D=pe},setClear:function(pe,Se,ze,ne,je){je===!0&&(pe*=ne,Se*=ne,ze*=ne),Y.set(pe,Se,ze,ne),ae.equals(Y)===!1&&(i.clearColor(pe,Se,ze,ne),ae.copy(Y))},reset:function(){D=!1,ie=null,ae.set(-1,0,0,0)}}}function n(){let D=!1,Y=!1,ie=null,ae=null,pe=null;return{setReversed:function(Se){if(Y!==Se){let ze=e.get("EXT_clip_control");Se?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),Y=Se;let ne=pe;pe=null,this.setClear(ne)}},getReversed:function(){return Y},setTest:function(Se){Se?he(i.DEPTH_TEST):Oe(i.DEPTH_TEST)},setMask:function(Se){ie!==Se&&!D&&(i.depthMask(Se),ie=Se)},setFunc:function(Se){if(Y&&(Se=hu[Se]),ae!==Se){switch(Se){case va:i.depthFunc(i.NEVER);break;case Ma:i.depthFunc(i.ALWAYS);break;case ya:i.depthFunc(i.LESS);break;case hs:i.depthFunc(i.LEQUAL);break;case Sa:i.depthFunc(i.EQUAL);break;case ba:i.depthFunc(i.GEQUAL);break;case Aa:i.depthFunc(i.GREATER);break;case Ea:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ae=Se}},setLocked:function(Se){D=Se},setClear:function(Se){pe!==Se&&(pe=Se,Y&&(Se=1-Se),i.clearDepth(Se))},reset:function(){D=!1,ie=null,ae=null,pe=null,Y=!1}}}function s(){let D=!1,Y=null,ie=null,ae=null,pe=null,Se=null,ze=null,ne=null,je=null;return{setTest:function(Fe){D||(Fe?he(i.STENCIL_TEST):Oe(i.STENCIL_TEST))},setMask:function(Fe){Y!==Fe&&!D&&(i.stencilMask(Fe),Y=Fe)},setFunc:function(Fe,xe,$e){(ie!==Fe||ae!==xe||pe!==$e)&&(i.stencilFunc(Fe,xe,$e),ie=Fe,ae=xe,pe=$e)},setOp:function(Fe,xe,$e){(Se!==Fe||ze!==xe||ne!==$e)&&(i.stencilOp(Fe,xe,$e),Se=Fe,ze=xe,ne=$e)},setLocked:function(Fe){D=Fe},setClear:function(Fe){je!==Fe&&(i.clearStencil(Fe),je=Fe)},reset:function(){D=!1,Y=null,ie=null,ae=null,pe=null,Se=null,ze=null,ne=null,je=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],x=null,_=!1,g=null,b=null,T=null,A=null,w=null,S=null,m=null,y=new Ze(0,0,0),P=0,C=!1,N=null,B=null,L=null,R=null,O=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,$=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(V)[1]),H=$>=1):V.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),H=$>=2);let K=null,re={},le=i.getParameter(i.SCISSOR_BOX),Le=i.getParameter(i.VIEWPORT),Q=new pt().fromArray(le),ge=new pt().fromArray(Le);function Ae(D,Y,ie,ae){let pe=new Uint8Array(4),Se=i.createTexture();i.bindTexture(D,Se),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ze=0;ze<ie;ze++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(Y,0,i.RGBA,1,1,ae,0,i.RGBA,i.UNSIGNED_BYTE,pe):i.texImage2D(Y+ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pe);return Se}let Pe={};Pe[i.TEXTURE_2D]=Ae(i.TEXTURE_2D,i.TEXTURE_2D,1),Pe[i.TEXTURE_CUBE_MAP]=Ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[i.TEXTURE_2D_ARRAY]=Ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Pe[i.TEXTURE_3D]=Ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),he(i.DEPTH_TEST),a.setFunc(hs),_e(!1),qe(Vl),he(i.CULL_FACE),ce(Oi);function he(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Oe(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function dt(D,Y){return D===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Y&&u[i.READ_FRAMEBUFFER]===Y?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Y),u[i.DRAW_FRAMEBUFFER]=Y,u[i.READ_FRAMEBUFFER]=Y,!0):u[D]===Y?!1:(i.bindFramebuffer(D,Y),u[D]=Y,!0)}function ke(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),u[D]||null}function et(D,Y){let ie=p,ae=!1;if(D){ie=f.get(Y),ie===void 0&&(ie=[],f.set(Y,ie));let pe=D.textures;if(ie.length!==pe.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let Se=0,ze=pe.length;Se<ze;Se++)ie[Se]=i.COLOR_ATTACHMENT0+Se;ie.length=pe.length,ae=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,ae=!0);ae&&i.drawBuffers(ie)}function rt(D){return x!==D?(i.useProgram(D),x=D,!0):!1}let ee={[Hi]:i.FUNC_ADD,[Dh]:i.FUNC_SUBTRACT,[Lh]:i.FUNC_REVERSE_SUBTRACT};ee[Fh]=i.MIN,ee[Nh]=i.MAX;let ue={[Uh]:i.ZERO,[Bh]:i.ONE,[Oh]:i.SRC_COLOR,[Wl]:i.SRC_ALPHA,[Wh]:i.SRC_ALPHA_SATURATE,[kh]:i.DST_COLOR,[Hh]:i.DST_ALPHA,[Gh]:i.ONE_MINUS_SRC_COLOR,[Xl]:i.ONE_MINUS_SRC_ALPHA,[zh]:i.ONE_MINUS_DST_COLOR,[Vh]:i.ONE_MINUS_DST_ALPHA,[Xh]:i.CONSTANT_COLOR,[Jh]:i.ONE_MINUS_CONSTANT_COLOR,[Kh]:i.CONSTANT_ALPHA,[Zh]:i.ONE_MINUS_CONSTANT_ALPHA};function ce(D,Y,ie,ae,pe,Se,ze,ne,je,Fe){if(D===Oi){_===!0&&(Oe(i.BLEND),_=!1);return}if(_===!1&&(he(i.BLEND),_=!0),D!==Ph){if(D!==g||Fe!==C){if((b!==Hi||w!==Hi)&&(i.blendEquation(i.FUNC_ADD),b=Hi,w=Hi),Fe)switch(D){case Cs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gi:i.blendFunc(i.ONE,i.ONE);break;case kl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Xe("WebGLState: Invalid blending: ",D);break}else switch(D){case Cs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case kl:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zl:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",D);break}T=null,A=null,S=null,m=null,y.set(0,0,0),P=0,g=D,C=Fe}return}pe=pe||Y,Se=Se||ie,ze=ze||ae,(Y!==b||pe!==w)&&(i.blendEquationSeparate(ee[Y],ee[pe]),b=Y,w=pe),(ie!==T||ae!==A||Se!==S||ze!==m)&&(i.blendFuncSeparate(ue[ie],ue[ae],ue[Se],ue[ze]),T=ie,A=ae,S=Se,m=ze),(ne.equals(y)===!1||je!==P)&&(i.blendColor(ne.r,ne.g,ne.b,je),y.copy(ne),P=je),g=D,C=!1}function be(D,Y){D.side===Yt?Oe(i.CULL_FACE):he(i.CULL_FACE);let ie=D.side===Ht;Y&&(ie=!ie),_e(ie),D.blending===Cs&&D.transparent===!1?ce(Oi):ce(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let ae=D.stencilWrite;o.setTest(ae),ae&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),tt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?he(i.SAMPLE_ALPHA_TO_COVERAGE):Oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function _e(D){N!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),N=D)}function qe(D){D!==Ch?(he(i.CULL_FACE),D!==B&&(D===Vl?i.cullFace(i.BACK):D===Rh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Oe(i.CULL_FACE),B=D}function Ie(D){D!==L&&(H&&i.lineWidth(D),L=D)}function tt(D,Y,ie){D?(he(i.POLYGON_OFFSET_FILL),(R!==Y||O!==ie)&&(R=Y,O=ie,a.getReversed()&&(Y=-Y,ie=-ie),i.polygonOffset(Y,ie))):Oe(i.POLYGON_OFFSET_FILL)}function at(D){D?he(i.SCISSOR_TEST):Oe(i.SCISSOR_TEST)}function we(D){D===void 0&&(D=i.TEXTURE0+W-1),K!==D&&(i.activeTexture(D),K=D)}function I(D,Y,ie){ie===void 0&&(K===null?ie=i.TEXTURE0+W-1:ie=K);let ae=re[ie];ae===void 0&&(ae={type:void 0,texture:void 0},re[ie]=ae),(ae.type!==D||ae.texture!==Y)&&(K!==ie&&(i.activeTexture(ie),K=ie),i.bindTexture(D,Y||Pe[D]),ae.type=D,ae.texture=Y)}function De(){let D=re[K];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function de(){try{i.compressedTexImage2D(...arguments)}catch(D){Xe("WebGLState:",D)}}function it(){try{i.compressedTexImage3D(...arguments)}catch(D){Xe("WebGLState:",D)}}function J(){try{i.texSubImage2D(...arguments)}catch(D){Xe("WebGLState:",D)}}function He(){try{i.texSubImage3D(...arguments)}catch(D){Xe("WebGLState:",D)}}function Ce(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Xe("WebGLState:",D)}}function Ge(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Xe("WebGLState:",D)}}function E(){try{i.texStorage2D(...arguments)}catch(D){Xe("WebGLState:",D)}}function v(){try{i.texStorage3D(...arguments)}catch(D){Xe("WebGLState:",D)}}function G(){try{i.texImage2D(...arguments)}catch(D){Xe("WebGLState:",D)}}function te(){try{i.texImage3D(...arguments)}catch(D){Xe("WebGLState:",D)}}function j(D){return d[D]!==void 0?d[D]:i.getParameter(D)}function se(D,Y){d[D]!==Y&&(i.pixelStorei(D,Y),d[D]=Y)}function fe(D){Q.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Q.copy(D))}function Z(D){ge.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),ge.copy(D))}function q(D,Y){let ie=c.get(Y);ie===void 0&&(ie=new WeakMap,c.set(Y,ie));let ae=ie.get(D);ae===void 0&&(ae=i.getUniformBlockIndex(Y,D.name),i.uniformBlockBinding(Y,ae,ae),ie.set(D,ae))}function oe(D,Y,ie){let pe=c.get(Y).get(D);l[pe]!==ie&&(i.bindBufferBase(i.UNIFORM_BUFFER,pe,ie),l[pe]=ie)}function Re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},K=null,re={},u={},l={},f=new WeakMap,p=[],x=null,_=!1,g=null,b=null,T=null,A=null,w=null,S=null,m=null,y=new Ze(0,0,0),P=0,C=!1,N=null,B=null,L=null,R=null,O=null,Q.set(0,0,i.canvas.width,i.canvas.height),ge.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:he,disable:Oe,bindFramebuffer:dt,getBoundFramebuffer:ke,drawBuffers:et,useProgram:rt,setBlending:ce,setMaterial:be,setFlipSided:_e,setCullFace:qe,setLineWidth:Ie,setPolygonOffset:tt,setScissorTest:at,activeTexture:we,bindTexture:I,unbindTexture:De,compressedTexImage2D:de,compressedTexImage3D:it,texImage2D:G,texImage3D:te,pixelStorei:se,getParameter:j,updateUBOMapping:q,uniformBlockBinding:oe,texStorage2D:E,texStorage3D:v,texSubImage2D:J,texSubImage3D:He,compressedTexSubImage2D:Ce,compressedTexSubImage3D:Ge,scissor:fe,viewport:Z,reset:Re}}function p_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new me,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,x=new FinalizationRegistry(E=>p.delete(E)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,v){return _?new OffscreenCanvas(E,v):fs("canvas")}function b(E,v,G){let te=1,j=Ge(E);if((j.width>G||j.height>G)&&(te=G/Math.max(j.width,j.height)),te<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let se=Math.floor(te*j.width),fe=Math.floor(te*j.height);u===void 0&&(u=g(se,fe));let Z=v?g(se,fe):u;return Z.width=se,Z.height=fe,Z.getContext("2d").drawImage(E,0,0,se,fe),Ke("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+se+"x"+fe+")."),Z}else return"data"in E&&Ke("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),E;return E}function T(E){return E.type===tn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function A(E){i.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(E,v,G,te,j,se=!1){if(E!==null){if(i[E]!==void 0)return i[E];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let fe;te&&(fe=e.get("EXT_texture_norm16"),fe||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=v;if(v===i.RED&&(G===i.FLOAT&&(Z=i.R32F),G===i.HALF_FLOAT&&(Z=i.R16F),G===i.UNSIGNED_BYTE&&(Z=i.R8),G===i.UNSIGNED_SHORT&&fe&&(Z=fe.R16_EXT),G===i.SHORT&&fe&&(Z=fe.R16_SNORM_EXT)),v===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.R8UI),G===i.UNSIGNED_SHORT&&(Z=i.R16UI),G===i.UNSIGNED_INT&&(Z=i.R32UI),G===i.BYTE&&(Z=i.R8I),G===i.SHORT&&(Z=i.R16I),G===i.INT&&(Z=i.R32I)),v===i.RG&&(G===i.FLOAT&&(Z=i.RG32F),G===i.HALF_FLOAT&&(Z=i.RG16F),G===i.UNSIGNED_BYTE&&(Z=i.RG8),G===i.UNSIGNED_SHORT&&fe&&(Z=fe.RG16_EXT),G===i.SHORT&&fe&&(Z=fe.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RG8UI),G===i.UNSIGNED_SHORT&&(Z=i.RG16UI),G===i.UNSIGNED_INT&&(Z=i.RG32UI),G===i.BYTE&&(Z=i.RG8I),G===i.SHORT&&(Z=i.RG16I),G===i.INT&&(Z=i.RG32I)),v===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),G===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),G===i.UNSIGNED_INT&&(Z=i.RGB32UI),G===i.BYTE&&(Z=i.RGB8I),G===i.SHORT&&(Z=i.RGB16I),G===i.INT&&(Z=i.RGB32I)),v===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),G===i.UNSIGNED_INT&&(Z=i.RGBA32UI),G===i.BYTE&&(Z=i.RGBA8I),G===i.SHORT&&(Z=i.RGBA16I),G===i.INT&&(Z=i.RGBA32I)),v===i.RGB&&(G===i.UNSIGNED_SHORT&&fe&&(Z=fe.RGB16_EXT),G===i.SHORT&&fe&&(Z=fe.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),v===i.RGBA){let q=se?Zs:ct.getTransfer(j);G===i.FLOAT&&(Z=i.RGBA32F),G===i.HALF_FLOAT&&(Z=i.RGBA16F),G===i.UNSIGNED_BYTE&&(Z=q===xt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&fe&&(Z=fe.RGBA16_EXT),G===i.SHORT&&fe&&(Z=fe.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function m(E,v){let G;return E?v===null||v===Sn||v===Vi?G=i.DEPTH24_STENCIL8:v===tn?G=i.DEPTH32F_STENCIL8:v===Rs&&(G=i.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Sn||v===Vi?G=i.DEPTH_COMPONENT24:v===tn?G=i.DEPTH_COMPONENT32F:v===Rs&&(G=i.DEPTH_COMPONENT16),G}function y(E,v){return T(E)===!0||E.isFramebufferTexture&&E.minFilter!==wt&&E.minFilter!==Nt?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function P(E){let v=new WeakRef(E);n.get(E).__ref=v,p.add(v),x.register(E,v,v)}function C(E){let v=n.get(E).__ref;v!==void 0&&(p.delete(v),x.unregister(v))}function N(E){L(E.target)}function B(E){R(E.target)}function L(E){E.removeEventListener("dispose",N),C(E),W(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&d.delete(E)}function R(E){E.removeEventListener("dispose",B),C(E),$(E)}function O(){for(let E of p){let v=E.deref();v!==void 0&&(v.isRenderTarget===!0?R(v):L(v))}p.clear(),d.clear()}function W(E){let v=n.get(E);if(v.__webglInit===void 0)return;let G=E.source,te=f.get(G);if(te){let j=te[v.__cacheKey];j.usedTimes--,j.usedTimes===0&&H(E),Object.keys(te).length===0&&f.delete(G)}n.remove(E)}function H(E){let v=n.get(E);i.deleteTexture(v.__webglTexture);let G=E.source,te=f.get(G);delete te[v.__cacheKey],a.memory.textures--}function $(E){let v=n.get(E);v.__depthDisposeCallback&&v.__depthDisposeCallback();let G=E.depthTexture;if(G&&G.renderTarget===E&&L(G),E.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(v.__webglFramebuffer[j]))for(let se=0;se<v.__webglFramebuffer[j].length;se++)i.deleteFramebuffer(v.__webglFramebuffer[j][se]);else i.deleteFramebuffer(v.__webglFramebuffer[j]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[j])}else{if(Array.isArray(v.__webglFramebuffer))for(let j=0;j<v.__webglFramebuffer.length;j++)i.deleteFramebuffer(v.__webglFramebuffer[j]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let j=0;j<v.__webglColorRenderbuffer.length;j++)v.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[j]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let te=E.textures;for(let j=0,se=te.length;j<se;j++){let fe=n.get(te[j]);fe.__webglTexture&&(i.deleteTexture(fe.__webglTexture),a.memory.textures--),n.remove(te[j])}n.remove(E)}let V=0;function K(){V=0}function re(){return V}function le(E){V=E}function Le(){let E=V;return E>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,E}function Q(E){let v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.mipmapsAutoUpdate),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function ge(E,v){let G=n.get(E);if(E.isVideoTexture&&He(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&G.__version!==E.version){let te=E.image;if(te===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{ce(G,E,v);return}}else E.isExternalTexture&&(G.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+v)}function Ae(E,v){let G=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&G.__version!==E.version){ce(G,E,v);return}else E.isExternalTexture&&(G.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+v)}function Pe(E,v){let G=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&G.__version!==E.version){ce(G,E,v);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+v)}function he(E,v){let G=n.get(E);if(E.version>0&&G.__version!==E.version){be(G,E,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+v)}let Oe={[us]:i.REPEAT,[Pn]:i.CLAMP_TO_EDGE,[Ta]:i.MIRRORED_REPEAT},dt={[wt]:i.NEAREST,[io]:i.NEAREST_MIPMAP_NEAREST,[ec]:i.NEAREST_MIPMAP_LINEAR,[Nt]:i.LINEAR,[Qh]:i.LINEAR_MIPMAP_NEAREST,[ei]:i.LINEAR_MIPMAP_LINEAR},ke={[tu]:i.NEVER,[cc]:i.ALWAYS,[nu]:i.LESS,[oc]:i.LEQUAL,[iu]:i.EQUAL,[lc]:i.GEQUAL,[su]:i.GREATER,[ru]:i.NOTEQUAL};function et(E,v){let G=v.magFilter,te=v.minFilter;if(v.type===tn&&v.format!==Ln&&v.format!==Bn&&e.has("OES_texture_float_linear")===!1&&((G!==wt||te!==wt&&te!==io)&&Dn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=wt,te=te!==wt&&te!==Nt&&v.mipmaps.length>0?io:wt),i.texParameteri(E,i.TEXTURE_WRAP_S,Oe[v.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Oe[v.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Oe[v.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,dt[G]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,dt[te]),v.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,ke[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===wt||v.minFilter!==ec&&v.minFilter!==ei||v.type===tn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function rt(E,v){let G=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",N),P(v));let te=v.source,j=f.get(te);j===void 0&&(j={},f.set(te,j));let se=Q(v);if(se!==E.__cacheKey){j[se]===void 0&&(j[se]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),j[se].usedTimes++;let fe=j[E.__cacheKey];fe!==void 0&&(j[E.__cacheKey].usedTimes--,fe.usedTimes===0&&H(v)),E.__cacheKey=se,E.__webglTexture=j[se].texture}return G}function ee(E,v,G){return Math.floor(Math.floor(E/G)/v)}function ue(E,v,G,te){let se=E.updateRanges;if(se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,G,te,v.data);else{se.sort((Re,D)=>Re.start-D.start);let fe=0;for(let Re=1;Re<se.length;Re++){let D=se[fe],Y=se[Re],ie=D.start+D.count,ae=ee(Y.start,v.width,4),pe=ee(D.start,v.width,4);Y.start<=ie+1&&ae===pe&&ee(Y.start+Y.count-1,v.width,4)===ae?D.count=Math.max(D.count,Y.start+Y.count-D.start):(++fe,se[fe]=Y)}se.length=fe+1;let Z=t.getParameter(i.UNPACK_ROW_LENGTH),q=t.getParameter(i.UNPACK_SKIP_PIXELS),oe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Re=0,D=se.length;Re<D;Re++){let Y=se[Re],ie=Math.floor(Y.start/4),ae=Math.ceil(Y.count/4),pe=ie%v.width,Se=Math.floor(ie/v.width),ze=ae,ne=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Se),t.texSubImage2D(i.TEXTURE_2D,0,pe,Se,ze,ne,G,te,v.data)}E.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Z),t.pixelStorei(i.UNPACK_SKIP_PIXELS,q),t.pixelStorei(i.UNPACK_SKIP_ROWS,oe)}}function ce(E,v,G){let te=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(te=i.TEXTURE_3D);let j=rt(E,v),se=v.source;t.bindTexture(te,E.__webglTexture,i.TEXTURE0+G);let fe=n.get(se);if(se.version!==fe.__version||j===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let ne=ct.getPrimaries(ct.workingColorSpace),je=v.colorSpace===ti?null:ct.getPrimaries(v.colorSpace),Fe=v.colorSpace===ti||ne===je?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let q=b(v.image,!1,s.maxTextureSize);q=Ce(v,q);let oe=r.convert(v.format,v.colorSpace),Re=r.convert(v.type),D=S(v.internalFormat,oe,Re,v.normalized,v.colorSpace,v.isVideoTexture);et(te,v);let Y,ie=v.mipmaps,ae=v.isVideoTexture!==!0,pe=fe.__version===void 0||j===!0,Se=se.dataReady,ze=y(v,q);if(v.isDepthTexture)D=m(v.format===Bn,v.type),pe&&(ae?t.texStorage2D(i.TEXTURE_2D,1,D,q.width,q.height):t.texImage2D(i.TEXTURE_2D,0,D,q.width,q.height,0,oe,Re,null));else if(v.isDataTexture)if(ie.length>0){ae&&pe&&t.texStorage2D(i.TEXTURE_2D,ze,D,ie[0].width,ie[0].height);for(let ne=0,je=ie.length;ne<je;ne++)Y=ie[ne],ae?Se&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,Y.width,Y.height,oe,Re,Y.data):t.texImage2D(i.TEXTURE_2D,ne,D,Y.width,Y.height,0,oe,Re,Y.data);v.generateMipmaps=!1}else ae?(pe&&t.texStorage2D(i.TEXTURE_2D,ze,D,q.width,q.height),Se&&ue(v,q,oe,Re)):t.texImage2D(i.TEXTURE_2D,0,D,q.width,q.height,0,oe,Re,q.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ae&&pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,D,ie[0].width,ie[0].height,q.depth);for(let ne=0,je=ie.length;ne<je;ne++)if(Y=ie[ne],v.format!==un)if(oe!==null)if(ae){if(Se)if(v.layerUpdates.size>0){let Fe=_c(Y.width,Y.height,v.format,v.type);for(let xe of v.layerUpdates){let $e=Y.data.subarray(xe*Fe/Y.data.BYTES_PER_ELEMENT,(xe+1)*Fe/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,xe,Y.width,Y.height,1,oe,$e)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,Y.width,Y.height,q.depth,oe,Y.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,D,Y.width,Y.height,q.depth,0,Y.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?Se&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,Y.width,Y.height,q.depth,oe,Re,Y.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,D,Y.width,Y.height,q.depth,0,oe,Re,Y.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{ae&&pe&&t.texStorage2D(i.TEXTURE_2D,ze,D,ie[0].width,ie[0].height);for(let ne=0,je=ie.length;ne<je;ne++)Y=ie[ne],v.format!==un?oe!==null?ae?Se&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,Y.width,Y.height,oe,Y.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,D,Y.width,Y.height,0,Y.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?Se&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,Y.width,Y.height,oe,Re,Y.data):t.texImage2D(i.TEXTURE_2D,ne,D,Y.width,Y.height,0,oe,Re,Y.data)}else if(v.isDataArrayTexture)if(ae){if(pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,D,q.width,q.height,q.depth),Se)if(v.layerUpdates.size>0){let ne=_c(q.width,q.height,v.format,v.type);for(let je of v.layerUpdates){let Fe=q.data.subarray(je*ne/q.data.BYTES_PER_ELEMENT,(je+1)*ne/q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,je,q.width,q.height,1,oe,Re,Fe)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,q.width,q.height,q.depth,oe,Re,q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,D,q.width,q.height,q.depth,0,oe,Re,q.data);else if(v.isData3DTexture)ae?(pe&&t.texStorage3D(i.TEXTURE_3D,ze,D,q.width,q.height,q.depth),Se&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,q.width,q.height,q.depth,oe,Re,q.data)):t.texImage3D(i.TEXTURE_3D,0,D,q.width,q.height,q.depth,0,oe,Re,q.data);else if(v.isFramebufferTexture){if(pe)if(ae)t.texStorage2D(i.TEXTURE_2D,ze,D,q.width,q.height);else{let ne=q.width,je=q.height;for(let Fe=0;Fe<ze;Fe++)t.texImage2D(i.TEXTURE_2D,Fe,D,ne,je,0,oe,Re,null),ne>>=1,je>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ne=i.canvas;if(ne.getAttribute("content")!=="drawable"&&ne.setAttribute("content","drawable"),q.hasAttribute("drawable")||q.setAttribute("drawable",""),q.parentNode!==ne){ne.appendChild(q),d.add(v),ne.onpaint=$e=>{let Et=$e.changedElements;for(let Qt of d)Et.includes(Qt.image)&&(Qt.needsUpdate=!0)},ne.requestPaint();return}let je;try{je=ne.getElementImageDefaultSize(q)}catch($e){if($e.name!=="InvalidStateError")throw $e;ne.requestPaint();return}let Fe=Math.ceil(je.width),xe=Math.ceil(je.height);if(Fe===0||xe===0)return;(pe||E.__width!==Fe||E.__height!==xe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Fe,xe,0,i.RGBA,i.UNSIGNED_BYTE,null),E.__width=Fe,E.__height=xe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,q,{width:Fe,height:xe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ie.length>0){if(ae&&pe){let ne=Ge(ie[0]);t.texStorage2D(i.TEXTURE_2D,ze,D,ne.width,ne.height)}for(let ne=0,je=ie.length;ne<je;ne++)Y=ie[ne],ae?Se&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,oe,Re,Y):t.texImage2D(i.TEXTURE_2D,ne,D,oe,Re,Y);v.generateMipmaps=!1}else if(ae){if(pe){let ne=Ge(q);t.texStorage2D(i.TEXTURE_2D,ze,D,ne.width,ne.height)}Se&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe,Re,q)}else t.texImage2D(i.TEXTURE_2D,0,D,oe,Re,q);T(v)&&v.mipmapsAutoUpdate===!0&&A(te),fe.__version=se.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function be(E,v,G){if(v.image.length!==6)return;let te=rt(E,v),j=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+G);let se=n.get(j);if(j.version!==se.__version||te===!0){t.activeTexture(i.TEXTURE0+G);let fe=ct.getPrimaries(ct.workingColorSpace),Z=v.colorSpace===ti?null:ct.getPrimaries(v.colorSpace),q=v.colorSpace===ti||fe===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);let oe=v.isCompressedTexture||v.image[0].isCompressedTexture,Re=v.image[0]&&v.image[0].isDataTexture,D=[];for(let xe=0;xe<6;xe++)!oe&&!Re?D[xe]=b(v.image[xe],!0,s.maxCubemapSize):D[xe]=Re?v.image[xe].image:v.image[xe],D[xe]=Ce(v,D[xe]);let Y=D[0],ie=r.convert(v.format,v.colorSpace),ae=r.convert(v.type),pe=S(v.internalFormat,ie,ae,v.normalized,v.colorSpace),Se=v.isVideoTexture!==!0,ze=se.__version===void 0||te===!0,ne=j.dataReady,je=y(v,Y);et(i.TEXTURE_CUBE_MAP,v);let Fe;if(v.isDepthTexture){if(pe=m(v.format===Bn,v.type),ze)if(Se)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,pe,Y.width,Y.height);else for(let xe=0;xe<6;xe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,pe,Y.width,Y.height,0,ie,ae,null)}else if(oe){Se&&ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,je,pe,Y.width,Y.height);for(let xe=0;xe<6;xe++){Fe=D[xe].mipmaps;for(let $e=0;$e<Fe.length;$e++){let Et=Fe[$e];v.format!==un?ie!==null?Se?ne&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e,0,0,Et.width,Et.height,ie,Et.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e,pe,Et.width,Et.height,0,Et.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e,0,0,Et.width,Et.height,ie,ae,Et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e,pe,Et.width,Et.height,0,ie,ae,Et.data)}}}else{if(Fe=v.mipmaps,Se&&ze){Fe.length>0&&je++;let xe=Ge(D[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,je,pe,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(Re){Se?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,D[xe].width,D[xe].height,ie,ae,D[xe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,pe,D[xe].width,D[xe].height,0,ie,ae,D[xe].data);for(let $e=0;$e<Fe.length;$e++){let Qt=Fe[$e].image[xe].image;Se?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e+1,0,0,Qt.width,Qt.height,ie,ae,Qt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e+1,pe,Qt.width,Qt.height,0,ie,ae,Qt.data)}}else{Se?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,ie,ae,D[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,pe,ie,ae,D[xe]);for(let $e=0;$e<Fe.length;$e++){let Et=Fe[$e];Se?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e+1,0,0,ie,ae,Et.image[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e+1,pe,ie,ae,Et.image[xe])}}}T(v)&&v.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),se.__version=j.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function _e(E,v,G,te,j,se){let fe=r.convert(G.format,G.colorSpace),Z=r.convert(G.type),q=S(G.internalFormat,fe,Z,G.normalized,G.colorSpace),oe=n.get(v),Re=n.get(G);if(Re.__renderTarget=v,!oe.__hasExternalTextures){let D=Math.max(1,v.width>>se),Y=Math.max(1,v.height>>se);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,se,q,D,Y,v.depth,0,fe,Z,null):t.texImage2D(j,se,q,D,Y,0,fe,Z,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),J(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,j,Re.__webglTexture,0,it(v)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,j,Re.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function qe(E,v,G){if(i.bindRenderbuffer(i.RENDERBUFFER,E),v.depthBuffer){let te=v.depthTexture,j=te&&te.isDepthTexture?te.type:null,se=m(v.stencilBuffer,j),fe=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;J(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it(v),se,v.width,v.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,it(v),se,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,se,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,E)}else{let te=v.textures;for(let j=0;j<te.length;j++){let se=te[j],fe=r.convert(se.format,se.colorSpace),Z=r.convert(se.type),q=S(se.internalFormat,fe,Z,se.normalized,se.colorSpace);J(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it(v),q,v.width,v.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,it(v),q,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,q,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ie(E,v,G){let te=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(v.depthTexture);j.__renderTarget=v;let se=te?v.depthTexture.image[0]:v.depthTexture.image;(!j.__webglTexture||se.width!==v.width||se.height!==v.height)&&(se.width=v.width,se.height=v.height,v.depthTexture.needsUpdate=!0),te?he(v.depthTexture,0):ge(v.depthTexture,0);let fe=j.__webglTexture,Z=it(v),q=te?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,oe=v.depthTexture.format===Bn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Ln)J(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,q,fe,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,oe,q,fe,0);else if(v.depthTexture.format===Bn)J(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,q,fe,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,oe,q,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function tt(E){let v=n.get(E),G=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){let te=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),te){let j=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,te.removeEventListener("dispose",j)};te.addEventListener("dispose",j),v.__depthDisposeCallback=j}v.__boundDepthTexture=te}if(E.depthTexture&&!v.__autoAllocateDepthBuffer)if(G)for(let te=0;te<6;te++)Ie(v.__webglFramebuffer[te],E,te);else E.texture.mipmaps.length>0?Ie(v.__webglFramebuffer[0],E,0):Ie(v.__webglFramebuffer,E,0);else if(G){v.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[te]),v.__webglDepthbuffer[te]===void 0)v.__webglDepthbuffer[te]=i.createRenderbuffer(),qe(v.__webglDepthbuffer[te],E,!1);else{let j=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=v.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,se)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),qe(v.__webglDepthbuffer,E,!1);else{let j=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function at(E,v,G){let te=n.get(E);v!==void 0&&_e(te.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&tt(E)}function we(E){let v=E.texture,G=n.get(E),te=n.get(v);E.addEventListener("dispose",B),P(E);let j=E.textures,se=E.isWebGLCubeRenderTarget===!0,fe=j.length>1;if(fe||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=v.version,a.memory.textures++),se){G.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0){G.__webglFramebuffer[Z]=[];for(let q=0;q<v.mipmaps.length;q++)G.__webglFramebuffer[Z][q]=i.createFramebuffer()}else G.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(v.mipmaps.length>0){G.__webglFramebuffer=[];for(let Z=0;Z<v.mipmaps.length;Z++)G.__webglFramebuffer[Z]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(fe)for(let Z=0,q=j.length;Z<q;Z++){let oe=n.get(j[Z]);oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&J(E)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Z=0;Z<j.length;Z++){let q=j[Z];G.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[Z]);let oe=r.convert(q.format,q.colorSpace),Re=r.convert(q.type),D=S(q.internalFormat,oe,Re,q.normalized,q.colorSpace,E.isXRRenderTarget===!0),Y=it(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,D,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,G.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),qe(G.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),et(i.TEXTURE_CUBE_MAP,v);for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0)for(let q=0;q<v.mipmaps.length;q++)_e(G.__webglFramebuffer[Z][q],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,q);else _e(G.__webglFramebuffer[Z],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);T(v)?A(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let Z=0,q=j.length;Z<q;Z++){let oe=j[Z],Re=n.get(oe),D=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(D=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(D,Re.__webglTexture),et(D,oe),_e(G.__webglFramebuffer,E,oe,i.COLOR_ATTACHMENT0+Z,D,0),T(oe)&&A(D)}t.unbindTexture()}else{let Z=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Z=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,te.__webglTexture),et(Z,v),v.mipmaps.length>0)for(let q=0;q<v.mipmaps.length;q++)_e(G.__webglFramebuffer[q],E,v,i.COLOR_ATTACHMENT0,Z,q);else _e(G.__webglFramebuffer,E,v,i.COLOR_ATTACHMENT0,Z,0);T(v)?A(Z):v.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&tt(E)}function I(E){let v=E.textures;for(let G=0,te=v.length;G<te;G++){let j=v[G];if(T(j)&&j.mipmapsAutoUpdate===!0){let se=w(E),fe=n.get(j).__webglTexture;t.bindTexture(se,fe),A(se),t.unbindTexture()}}}let De=[];function de(E){if(E.samples>0){if(J(E)===!1){let v=E.textures,G=E.width,te=E.height,j=i.COLOR_BUFFER_BIT,se=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=n.get(E),Z=v.length>1;if(Z)for(let oe=0;oe<v.length;oe++)t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let oe=0;oe<v.length;oe++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,fe.__webglColorRenderbuffer[oe]);let Re=n.get(v[oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Re,0)}i.blitFramebuffer(0,0,G,te,0,0,G,te,j,i.NEAREST),l===!0&&(De.length=0,De.push(i.COLOR_ATTACHMENT0+oe),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&De.push(se),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,De))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let oe=0;oe<v.length;oe++){t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,fe.__webglColorRenderbuffer[oe]);let Re=n.get(v[oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,Re,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let v=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function it(E){return Math.min(s.maxSamples,E.samples)}function J(E){let v=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function He(E){let v=a.render.frame;h.get(E)!==v&&(h.set(E,v),E.update())}function Ce(E,v){let G=E.colorSpace,te=E.format,j=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||G!==Di&&G!==ti&&(ct.getTransfer(G)===xt?(te!==un||j!==sn)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",G)),v}function Ge(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=Le,this.resetTextureUnits=K,this.getTextureUnits=re,this.setTextureUnits=le,this.setTexture2D=ge,this.setTexture2DArray=Ae,this.setTexture3D=Pe,this.setTextureCube=he,this.rebindTextures=at,this.setupRenderTarget=we,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=J,this.dispose=O}function m_(i,e){function t(n,s=ti){let r,a=ct.getTransfer(s);if(n===sn)return i.UNSIGNED_BYTE;if(n===ro)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ao)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ic)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===sc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===tc)return i.BYTE;if(n===nc)return i.SHORT;if(n===Rs)return i.UNSIGNED_SHORT;if(n===so)return i.INT;if(n===Sn)return i.UNSIGNED_INT;if(n===tn)return i.FLOAT;if(n===bn)return i.HALF_FLOAT;if(n===rc)return i.ALPHA;if(n===ac)return i.RGB;if(n===un)return i.RGBA;if(n===Ln)return i.DEPTH_COMPONENT;if(n===Bn)return i.DEPTH_STENCIL;if(n===oo)return i.RED;if(n===lo)return i.RED_INTEGER;if(n===vi)return i.RG;if(n===co)return i.RG_INTEGER;if(n===ho)return i.RGBA_INTEGER;if(n===Tr||n===wr||n===Cr||n===Rr)if(a===xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Tr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Tr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Rr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===uo||n===fo||n===po||n===mo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===uo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===po)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===mo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===go||n===_o||n===xo||n===vo||n===Mo||n===Ir||n===yo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===go||n===_o)return a===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===xo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===vo)return r.COMPRESSED_R11_EAC;if(n===Mo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ir)return r.COMPRESSED_RG11_EAC;if(n===yo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===So||n===bo||n===Ao||n===Eo||n===To||n===wo||n===Co||n===Ro||n===Io||n===Po||n===Do||n===Lo||n===Fo||n===No)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===So)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ao)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Eo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===To)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Co)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ro)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Io)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Po)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Do)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Lo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===No)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Uo||n===Bo||n===Oo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Uo)return a===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Oo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Go||n===Ho||n===Pr||n===Vo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Go)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ho)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var g_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,__=`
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

}`,Dc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new rr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Gt({vertexShader:g_,fragmentShader:__,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ct(new Ni(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lc=class extends Fn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,x=typeof XRWebGLBinding<"u",_=new Dc,g={},b=t.getContextAttributes(),T=null,A=null,w=[],S=[],m=new me,y=null,P=null,C=new Jt;C.viewport=new pt;let N=new Jt;N.viewport=new pt;let B=[C,N],L=new eo,R=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ge=w[Q];return ge===void 0&&(ge=new gs,w[Q]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(Q){let ge=w[Q];return ge===void 0&&(ge=new gs,w[Q]=ge),ge.getGripSpace()},this.getHand=function(Q){let ge=w[Q];return ge===void 0&&(ge=new gs,w[Q]=ge),ge.getHandSpace()};function W(Q){let ge=S.indexOf(Q.inputSource);if(ge===-1)return;let Ae=w[ge];Ae!==void 0&&(Ae.update(Q.inputSource,Q.frame,c||a),Ae.dispatchEvent({type:Q.type,data:Q.inputSource}))}function H(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",$);for(let Q=0;Q<w.length;Q++){let ge=S[Q];ge!==null&&(S[Q]=null,w[Q].disconnect(ge))}R=null,O=null,_.reset();for(let Q in g)delete g[Q];if(e.setRenderTarget(T),f=null,u=null,d=null,s=null,A=null,Le.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(m.width,m.height,!1),P!==null){let Q=P.camera;Q.fov=P.fov,Q.zoom=P.zoom,Q.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",H),s.addEventListener("inputsourceschange",$),b.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(m),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,Pe=null,he=null;b.depth&&(he=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=b.stencil?Bn:Ln,Pe=b.stencil?Vi:Sn);let Oe={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Oe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),A=new en(u.textureWidth,u.textureHeight,{format:un,type:sn,depthTexture:new Qn(u.textureWidth,u.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ae={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ae),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),A=new en(f.framebufferWidth,f.framebufferHeight,{format:un,type:sn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Le.setContext(s),Le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function $(Q){for(let ge=0;ge<Q.removed.length;ge++){let Ae=Q.removed[ge],Pe=S.indexOf(Ae);Pe>=0&&(S[Pe]=null,w[Pe].disconnect(Ae))}for(let ge=0;ge<Q.added.length;ge++){let Ae=Q.added[ge],Pe=S.indexOf(Ae);if(Pe===-1){for(let Oe=0;Oe<w.length;Oe++)if(Oe>=S.length){S.push(Ae),Pe=Oe;break}else if(S[Oe]===null){S[Oe]=Ae,Pe=Oe;break}if(Pe===-1)break}let he=w[Pe];he&&he.connect(Ae)}}function V(Q,ge){ge===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ge.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let ge=Q.near,Ae=Q.far;_.texture!==null&&(_.depthNear>0&&(ge=_.depthNear),_.depthFar>0&&(Ae=_.depthFar)),L.near=N.near=C.near=ge,L.far=N.far=C.far=Ae,(R!==L.near||O!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),R=L.near,O=L.far),L.layers.mask=Q.layers.mask|6,C.layers.mask=L.layers.mask&-5,N.layers.mask=L.layers.mask&-3;let Pe=Q.parent,he=L.cameras;V(L,Pe);for(let Oe=0;Oe<he.length;Oe++)V(he[Oe],Pe);L.projectionMatrix.copy(C.projectionMatrix),L.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&Q.isPerspectiveCamera&&(P={camera:Q,fov:Q.fov,zoom:Q.zoom}),K(Q,L,Pe)};function K(Q,ge,Ae){Ae===null?Q.matrix.copy(ge.matrixWorld):(Q.matrix.copy(Ae.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ge.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ge.projectionMatrix),Q.projectionMatrixInverse.copy(ge.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Ca*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Q){l=Q,u!==null&&(u.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(L)},this.getCameraTexture=function(Q){return g[Q]};let re=null;function le(Q,ge){if(h=ge.getViewerPose(c||a),p=ge,h!==null){let Ae=h.views;f!==null&&(e.setRenderTargetFramebuffer(A,f.framebuffer),e.setRenderTarget(A));let Pe=!1;Ae.length!==L.cameras.length&&(L.cameras.length=0,Pe=!0);for(let ke=0;ke<Ae.length;ke++){let et=Ae[ke],rt=null;if(f!==null)rt=f.getViewport(et);else{let ue=d.getViewSubImage(u,et);rt=ue.viewport,ke===0&&(e.setRenderTargetTextures(A,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(A))}let ee=B[ke];ee===void 0&&(ee=new Jt,ee.layers.enable(ke),ee.viewport=new pt,B[ke]=ee),ee.matrix.fromArray(et.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(et.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(rt.x,rt.y,rt.width,rt.height),ke===0&&(L.matrix.copy(ee.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Pe===!0&&L.cameras.push(ee)}let he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let ke=d.getDepthInformation(Ae[0]);ke&&ke.isValid&&ke.texture&&_.init(ke,s.renderState)}if(he&&he.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let ke=0;ke<Ae.length;ke++){let et=Ae[ke].camera;if(et){let rt=g[et];rt||(rt=new rr,g[et]=rt);let ee=d.getCameraImage(et);rt.sourceTexture=ee}}}}for(let Ae=0;Ae<w.length;Ae++){let Pe=S[Ae],he=w[Ae];Pe!==null&&he!==void 0&&he.update(Pe,ge,c||a)}re&&re(Q,ge),ge.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ge}),p=null}let Le=new Hu;Le.setAnimationLoop(le),this.setAnimationLoop=function(Q){re=Q},this.dispose=function(){}}},x_=new ot,qu=new Qe;qu.set(-1,0,0,0,1,0,0,0,1);function v_(i,e){function t(_,g){_.matrixAutoUpdate===!0&&_.updateMatrix(),g.value.copy(_.matrix)}function n(_,g){g.color.getRGB(_.fogColor.value,pc(i)),g.isFog?(_.fogNear.value=g.near,_.fogFar.value=g.far):g.isFogExp2&&(_.fogDensity.value=g.density)}function s(_,g,b,T,A){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(_,g):g.isMeshLambertMaterial?(r(_,g),g.envMap&&(_.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(_,g),d(_,g)):g.isMeshPhongMaterial?(r(_,g),h(_,g),g.envMap&&(_.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(_,g),u(_,g),g.isMeshPhysicalMaterial&&f(_,g,A)):g.isMeshMatcapMaterial?(r(_,g),p(_,g)):g.isMeshDepthMaterial?r(_,g):g.isMeshDistanceMaterial?(r(_,g),x(_,g)):g.isMeshNormalMaterial?r(_,g):g.isLineBasicMaterial?(a(_,g),g.isLineDashedMaterial&&o(_,g)):g.isPointsMaterial?l(_,g,b,T):g.isSpriteMaterial?c(_,g):g.isShadowMaterial?(_.color.value.copy(g.color),_.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(_,g){_.opacity.value=g.opacity,g.color&&_.diffuse.value.copy(g.color),g.emissive&&_.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(_.map.value=g.map,t(g.map,_.mapTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,t(g.alphaMap,_.alphaMapTransform)),g.bumpMap&&(_.bumpMap.value=g.bumpMap,t(g.bumpMap,_.bumpMapTransform),_.bumpScale.value=g.bumpScale,g.side===Ht&&(_.bumpScale.value*=-1)),g.normalMap&&(_.normalMap.value=g.normalMap,t(g.normalMap,_.normalMapTransform),_.normalScale.value.copy(g.normalScale),g.side===Ht&&_.normalScale.value.negate()),g.displacementMap&&(_.displacementMap.value=g.displacementMap,t(g.displacementMap,_.displacementMapTransform),_.displacementScale.value=g.displacementScale,_.displacementBias.value=g.displacementBias),g.emissiveMap&&(_.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,_.emissiveMapTransform)),g.specularMap&&(_.specularMap.value=g.specularMap,t(g.specularMap,_.specularMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest);let b=e.get(g),T=b.envMap,A=b.envMapRotation;T&&(_.envMap.value=T,_.envMapRotation.value.setFromMatrix4(x_.makeRotationFromEuler(A)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(qu),_.reflectivity.value=g.reflectivity,_.ior.value=g.ior,_.refractionRatio.value=g.refractionRatio),g.lightMap&&(_.lightMap.value=g.lightMap,_.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,_.lightMapTransform)),g.aoMap&&(_.aoMap.value=g.aoMap,_.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,_.aoMapTransform))}function a(_,g){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,g.map&&(_.map.value=g.map,t(g.map,_.mapTransform))}function o(_,g){_.dashSize.value=g.dashSize,_.totalSize.value=g.dashSize+g.gapSize,_.scale.value=g.scale}function l(_,g,b,T){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,_.size.value=g.size*b,_.scale.value=T*.5,g.map&&(_.map.value=g.map,t(g.map,_.uvTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,t(g.alphaMap,_.alphaMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest)}function c(_,g){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,_.rotation.value=g.rotation,g.map&&(_.map.value=g.map,t(g.map,_.mapTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,t(g.alphaMap,_.alphaMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest)}function h(_,g){_.specular.value.copy(g.specular),_.shininess.value=Math.max(g.shininess,1e-4)}function d(_,g){g.gradientMap&&(_.gradientMap.value=g.gradientMap)}function u(_,g){_.metalness.value=g.metalness,g.metalnessMap&&(_.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,_.metalnessMapTransform)),_.roughness.value=g.roughness,g.roughnessMap&&(_.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,_.roughnessMapTransform)),g.envMap&&(_.envMapIntensity.value=g.envMapIntensity)}function f(_,g,b){_.ior.value=g.ior,g.diffuseRoughness>0&&(_.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),g.sheen>0&&(_.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),_.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(_.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,_.sheenColorMapTransform)),g.sheenRoughnessMap&&(_.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,_.sheenRoughnessMapTransform))),g.clearcoat>0&&(_.clearcoat.value=g.clearcoat,_.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(_.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,_.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(_.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ht&&_.clearcoatNormalScale.value.negate())),g.dispersion>0&&(_.dispersion.value=g.dispersion),g.retroreflectivity>0&&(_.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(_.iridescence.value=g.iridescence,_.iridescenceIOR.value=g.iridescenceIOR,_.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(_.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,_.iridescenceMapTransform)),g.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),g.transmission>0&&(_.transmission.value=g.transmission,_.transmissionSamplerMap.value=b.texture,_.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(_.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,_.transmissionMapTransform)),_.thickness.value=g.thickness,g.thicknessMap&&(_.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=g.attenuationDistance,_.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(_.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(_.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=g.specularIntensity,_.specularColor.value.copy(g.specularColor),g.specularColorMap&&(_.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,_.specularColorMapTransform)),g.specularIntensityMap&&(_.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,_.specularIntensityMapTransform))}function p(_,g){g.matcap&&(_.matcap.value=g.matcap)}function x(_,g){let b=e.get(g).light;_.referencePosition.value.setFromMatrixPosition(b.matrixWorld),_.nearDistance.value=b.shadow.camera.near,_.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function M_(i,e,t,n){let s={},r={};function a(b,T){let A=T.program;n.uniformBlockBinding(b,A,s[b.id])}function o(b,T){let A=s[b.id];A===void 0&&(p(b),A=l(b),s[b.id]=A,b.addEventListener("dispose",_));let w=T.program;n.updateUBOMapping(b,w);let S=e.render.frame;r[b.id]!==S&&(c(b),r[b.id]=S)}function l(b){let T=i.createBuffer(),A=b.__size,w=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,A,w),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(b){let T=s[b.id],A=b.uniforms,w=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let S=0,m=A.length;S<m;S++){let y=A[S];if(Array.isArray(y))for(let P=0,C=y.length;P<C;P++)h(y[P],S,P,w);else h(y,S,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,T,A,w){if(u(b,T,A,w)===!0){let S=b.__offset,m=b.value;if(Array.isArray(m)){let y=0;for(let P=0;P<m.length;P++){let C=m[P],N=x(C,!0);d(C,b.__data,y),y+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(m,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,b.__data)}}function d(b,T,A){typeof b=="number"||typeof b=="boolean"?T[A]=b:b.isMatrix3?(T[A]=b.elements[0],T[A+1]=b.elements[1],T[A+2]=b.elements[2],T[A+3]=0,T[A+4]=b.elements[3],T[A+5]=b.elements[4],T[A+6]=b.elements[5],T[A+7]=0,T[A+8]=b.elements[6],T[A+9]=b.elements[7],T[A+10]=b.elements[8],T[A+11]=0):ArrayBuffer.isView(b)?T.set(b.subarray(0,T.length-A),A):b.toArray(T,A)}function u(b,T,A,w){let S=b.value,m=T+"_"+A;if(Array.isArray(S)){w[m]===void 0&&(w[m]=[]);let y=w[m],P=!1;for(let C=0;C<S.length;C++)f(S[C],y,C)===!0&&(P=!0);return P}return f(S,w,m)}function f(b,T,A){if(T[A]===void 0)return typeof b=="number"||typeof b=="boolean"?T[A]=b:ArrayBuffer.isView(b)?T[A]=b.slice():T[A]=b.clone(),!0;{let w=T[A];if(typeof b=="number"||typeof b=="boolean"){if(w!==b)return T[A]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(w.equals(b)===!1)return w.copy(b),!0}}return!1}function p(b){let T=b.uniforms,A=0,w=16;for(let m=0,y=T.length;m<y;m++){let P=Array.isArray(T[m])?T[m]:[T[m]];for(let C=0,N=P.length;C<N;C++){let B=P[C],L=Array.isArray(B.value)?B.value:[B.value],R=Array.isArray(T[m])||Array.isArray(B.value),O=A;for(let H=0,$=L.length;H<$;H++){let V=L[H],K=x(V,R),re=A%w,le=re%K.boundary,Le=re+le;A+=le,Le!==0&&w-Le<K.storage&&(A+=w-Le),H===0&&(O=A),A+=K.storage}let W=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new W((A-O)/Float32Array.BYTES_PER_ELEMENT),B.__offset=O}}let S=A%w;return S>0&&(A+=w-S),b.__size=A,b.__cache={},this}function x(b,T){let A={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(A.boundary=4,A.storage=4):b.isVector2?(A.boundary=8,A.storage=8):b.isVector3||b.isColor?(A.boundary=16,A.storage=12):b.isVector4?(A.boundary=16,A.storage=16):b.isMatrix3?(A.boundary=16,A.storage=48):b.isMatrix4?(A.boundary=16,A.storage=64):b.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(A.boundary=16,A.storage=b.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",b),T===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function _(b){let T=b.target;T.removeEventListener("dispose",_),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:g}}var y_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),On=null;function S_(){return On===null&&(On=new Li(y_,16,16,vi,bn),On.name="DFG_LUT",On.minFilter=Nt,On.magFilter=Nt,On.wrapS=Pn,On.wrapT=Pn,On.generateMipmaps=!1,On.needsUpdate=!0),On}var Yo=class{constructor(e={}){let{canvas:t=ou(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=sn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=f,_=new Set([ho,co,lo]),g=new Set([sn,Sn,Rs,Vi,ro,ao]),b=new Uint32Array(4),T=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,S=null,m=[],y=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Un,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,B=null,L=null,R=null,O=null;this._outputColorSpace=on;let W=0,H=0,$=null,V=-1,K=null,re=new pt,le=new pt,Le=null,Q=new Ze(0),ge=0,Ae=t.width,Pe=t.height,he=1,Oe=null,dt=null,ke=new pt(0,0,Ae,Pe),et=new pt(0,0,Ae,Pe),rt=!1,ee=new fi,ue=new La,ce=!1,be=!1,_e=new ot,qe=new F,Ie=new pt,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function we(){return $===null?he:1}let I=n;function De(M,U){return t.getContext(M,U)}let de,it,J,He,Ce,Ge,E,v,G,te,j,se,fe,Z,q,oe,Re,D,Y,ie,ae,pe,Se;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",je,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",xe,!1),I===null){let U="webgl2";if(I=De(U,M),I===null)throw De(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ze()}catch(M){throw t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Xe("WebGLRenderer: "+M.message),M}function ze(){de=new Lg(I),de.init(),ae=new m_(I,de),it=new Sg(I,de,e,ae),J=new f_(I,de),it.reversedDepthBuffer&&u&&J.buffers.depth.setReversed(!0),L=I.createFramebuffer(),R=I.createFramebuffer(),O=I.createFramebuffer(),He=new Ug(I),Ce=new $0,Ge=new p_(I,de,J,Ce,it,ae,He),E=new Dg(C),v=new Nf(I),pe=new Mg(I,v),G=new Fg(I,v,He,pe),te=new Og(I,G,v,pe,He),D=new Bg(I,it,Ge),q=new bg(Ce),j=new j0(C,E,de,it,pe,q),se=new v_(C,Ce),fe=new t_,Z=new o_(de),Re=new vg(C,E,J,te,p,l),oe=new d_(C,te,it),Se=new M_(I,He,it,J),Y=new yg(I,de,He),ie=new Ng(I,de,He),He.programs=j.programs,C.capabilities=it,C.extensions=de,C.properties=Ce,C.renderLists=fe,C.shadowMap=oe,C.state=J,C.info=He}x!==sn&&(P=new Hg(x,t.width,t.height,o,s,r));let ne=new Lc(C,I);this.xr=ne,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let M=de.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=de.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(M){M===void 0||M===he||(he=M,this.setSize(Ae,Pe,!1))},this.getSize=function(M){return M.set(Ae,Pe)},this.setSize=function(M,U,X=!0){if(ne.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}Ae=M,Pe=U,t.width=Math.floor(M*he),t.height=Math.floor(U*he),X===!0&&(t.style.width=M+"px",t.style.height=U+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,M,U)},this.getDrawingBufferSize=function(M){return M.set(Ae*he,Pe*he).floor()},this.setDrawingBufferSize=function(M,U,X){Ae=M,Pe=U,he=X,t.width=Math.floor(M*X),t.height=Math.floor(U*X),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,M,U)},this.setEffects=function(M){if(x===sn){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let U=0;U<M.length;U++)if(M[U].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(re)},this.getViewport=function(M){return M.copy(ke)},this.setViewport=function(M,U,X,k){M.isVector4?ke.set(M.x,M.y,M.z,M.w):ke.set(M,U,X,k),J.viewport(re.copy(ke).multiplyScalar(we()).round())},this.getScissor=function(M){return M.copy(et)},this.setScissor=function(M,U,X,k){M.isVector4?et.set(M.x,M.y,M.z,M.w):et.set(M,U,X,k),J.scissor(le.copy(et).multiplyScalar(we()).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(M){J.setScissorTest(rt=M)},this.setOpaqueSort=function(M){Oe=M},this.setTransparentSort=function(M){dt=M},this.getClearColor=function(M){return M.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(M=!0,U=!0,X=!0){let k=0;if(M){let z=!1;if($!==null){let ve=$.texture.format;z=_.has(ve)}if(z){let ve=$.texture.type,Ne=g.has(ve),Me=Re.getClearColor(),Te=Re.getClearAlpha(),Ve=Me.r,Ye=Me.g,ft=Me.b;Ne?(b[0]=Ve,b[1]=Ye,b[2]=ft,b[3]=Te,I.clearBufferuiv(I.COLOR,0,b)):(T[0]=Ve,T[1]=Ye,T[2]=ft,T[3]=Te,I.clearBufferiv(I.COLOR,0,T))}else k|=I.COLOR_BUFFER_BIT}U&&(k|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(k|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&I.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),B=M},this.dispose=function(){t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),P!==null&&P.dispose(),Re.dispose(),fe.dispose(),Z.dispose(),Ge.dispose(),Ce.dispose(),E.dispose(),te.dispose(),G.dispose(),pe.dispose(),Se.dispose(),j.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",wn),ne.removeEventListener("sessionend",Ji),ai.stop()};function je(M){M.preventDefault(),uc("WebGLRenderer: Context Lost."),N=!0}function Fe(){uc("WebGLRenderer: Context Restored."),N=!1;let M=He.autoReset,U=oe.enabled,X=oe.autoUpdate,k=oe.needsUpdate,z=oe.type;ze(),He.autoReset=M,oe.enabled=U,oe.autoUpdate=X,oe.needsUpdate=k,oe.type=z}function xe(M){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function $e(M){let U=M.target;U.removeEventListener("dispose",$e),Et(U)}function Et(M){Qt(M),Ce.remove(M)}function Qt(M){let U=Ce.get(M).programs;U!==void 0&&(U.forEach(function(X){j.releaseProgram(X)}),(M.isShaderMaterial||M.isNodeMaterial)&&j.releaseShaderCache(M))}this.renderBufferDirect=function(M,U,X,k,z,ve){U===null&&(U=tt);let Ne=z.isMesh&&z.matrixWorld.determinantAffine()<0,Me=bi(M,U,X,k,z);J.setMaterial(k,Ne);let Te=X.index,Ve=1;if(k.wireframe===!0){if(Te=G.getWireframeAttribute(X),Te===void 0)return;Ve=2}let Ye=X.drawRange,ft=X.attributes.position,Be=Ye.start*Ve,lt=(Ye.start+Ye.count)*Ve;ve!==null&&(Be=Math.max(Be,ve.start*Ve),lt=Math.min(lt,(ve.start+ve.count)*Ve)),Te!==null?(Be=Math.max(Be,0),lt=Math.min(lt,Te.count)):ft!=null&&(Be=Math.max(Be,0),lt=Math.min(lt,ft.count));let It=lt-Be;if(It<0||It===1/0)return;pe.setup(z,k,Me,X,Te);let Mt,vt=Y;if(Te!==null&&(Mt=v.get(Te),vt=ie,vt.setIndex(Mt)),z.isMesh)k.wireframe===!0?(J.setLineWidth(k.wireframeLinewidth*we()),vt.setMode(I.LINES)):vt.setMode(I.TRIANGLES);else if(z.isLine){let kt=k.linewidth;kt===void 0&&(kt=1),J.setLineWidth(kt*we()),z.isLineSegments?vt.setMode(I.LINES):z.isLineLoop?vt.setMode(I.LINE_LOOP):vt.setMode(I.LINE_STRIP)}else z.isPoints?vt.setMode(I.POINTS):z.isSprite&&vt.setMode(I.TRIANGLES);if(z.isBatchedMesh)if(de.get("WEBGL_multi_draw"))vt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let kt=z._multiDrawStarts,Ue=z._multiDrawCounts,jt=z._multiDrawCount,gt=Te?v.get(Te).bytesPerElement:1,Ai=Ce.get(k).currentProgram.getUniforms();for(let zt=0;zt<jt;zt++)Ai.setValue(I,"_gl_DrawID",zt),vt.render(kt[zt]/gt,Ue[zt])}else if(z.isInstancedMesh)vt.renderInstances(Be,It,z.count);else if(X.isInstancedBufferGeometry){let kt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ue=Math.min(X.instanceCount,kt);vt.renderInstances(Be,It,Ue)}else vt.render(Be,It)};function yi(M,U,X,k){B!==null&&M.isNodeMaterial&&B.setObject(k,M),ce===!0&&q.setState(M,X,!1),M.transparent===!0&&M.side===Yt&&M.forceSinglePass===!1?(M.side=Ht,M.needsUpdate=!0,Je(M,U,k),M.side=_i,M.needsUpdate=!0,Je(M,U,k),M.side=Yt):Je(M,U,k)}this.compile=function(M,U,X=null){X===null&&(X=M),B!==null&&B.renderStart(M,U,X),S=Z.get(X),S.init(U),y.push(S),X.traverseVisible(function(z){z.isLight&&z.layers.test(U.layers)&&(S.pushLight(z),z.castShadow&&S.pushShadow(z))}),M!==X&&M.traverseVisible(function(z){z.isLight&&z.layers.test(U.layers)&&(S.pushLight(z),z.castShadow&&S.pushShadow(z))}),S.setupLights(),B!==null&&B.updateLights(S.state.lightsArray),be=this.localClippingEnabled,ce=q.init(this.clippingPlanes,be),ce===!0&&q.setGlobalState(this.clippingPlanes,U),B!==null&&oe.render(S.state.shadowsArray,X,U);let k=new Set;return M.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ve=z.material;if(ve)if(Array.isArray(ve))for(let Ne=0;Ne<ve.length;Ne++){let Me=ve[Ne];yi(Me,X,U,z),k.add(Me)}else yi(ve,X,U,z),k.add(ve)}),S=y.pop(),B!==null&&B.renderEnd(),k},this.compileAsync=function(M,U,X=null){let k=this.compile(M,U,X);return new Promise(z=>{function ve(){if(k.forEach(function(Ne){let Te=Ce.get(Ne).currentProgram;(Te===void 0||Te.isReady())&&k.delete(Ne)}),k.size===0){z(M);return}setTimeout(ve,10)}de.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let Us=null;function kn(M){Us&&Us(M)}function wn(){ai.stop()}function Ji(){ai.start()}let ai=new Hu;ai.setAnimationLoop(kn),typeof self<"u"&&ai.setContext(self),this.setAnimationLoop=function(M){Us=M,ne.setAnimationLoop(M),M===null?ai.stop():ai.start()},ne.addEventListener("sessionstart",wn),ne.addEventListener("sessionend",Ji),this.render=function(M,U){if(U!==void 0&&U.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;B!==null&&B.renderStart(M,U);let X=ne.enabled===!0&&ne.isPresenting===!0,k=P!==null&&($===null||X)&&P.begin(C,$);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(U),U=ne.getCamera()),M.isScene===!0&&M.onBeforeRender(C,M,U,$),S=Z.get(M,y.length),S.init(U),S.state.textureUnits=Ge.getTextureUnits(),y.push(S),_e.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?ue.setFromArrayCamera(U):ee.setFromProjectionMatrix(_e,pn,U.reversedDepth),be=this.localClippingEnabled,ce=q.init(this.clippingPlanes,be),w=fe.get(M,m.length),w.init(),m.push(w),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let Ne=C.xr.getDepthSensingMesh();Ne!==null&&dn(Ne,U,-1/0,C.sortObjects)}dn(M,U,0,C.sortObjects),w.finish(),B!==null&&B.updateLights(S.state.lightsArray),C.sortObjects===!0&&w.sort(Oe,dt),at=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,at&&Re.addToRenderList(w,M),this.info.autoReset===!0&&this.info.reset(),ce===!0&&q.beginShadows();let z=S.state.shadowsArray;if(oe.render(z,M,U),ce===!0&&q.endShadows(),(k&&P.hasRenderPass())===!1){let Ne=w.opaque,Me=w.transmissive;if(S.setupLights(),U.isArrayCamera){let Te=U.cameras;if(Me.length>0)for(let Ve=0,Ye=Te.length;Ve<Ye;Ve++){let ft=Te[Ve];Bs(Ne,Me,M,ft)}at&&Re.render(M);for(let Ve=0,Ye=Te.length;Ve<Ye;Ve++){let ft=Te[Ve];Or(w,M,ft,ft.viewport)}}else Me.length>0&&Bs(Ne,Me,M,U),at&&Re.render(M),Or(w,M,U)}$!==null&&H===0&&(Ge.updateMultisampleRenderTarget($),Ge.updateRenderTargetMipmap($)),k&&P.end(C),M.isScene===!0&&M.onAfterRender(C,M,U),pe.resetDefaultState(),V=-1,K=null,y.pop(),y.length>0?(S=y[y.length-1],Ge.setTextureUnits(S.state.textureUnits),ce===!0&&q.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,m.pop(),m.length>0?w=m[m.length-1]:w=null,B!==null&&B.renderEnd()};function dn(M,U,X,k){if(M.visible===!1)return;if(M.layers.test(U.layers)){if(M.isGroup)X=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(U);else if(M.isLight)S.pushLight(M),M.castShadow&&S.pushShadow(M);else if(M.isSprite){let Ne=U.isArrayCamera?ue:ee;if(!M.frustumCulled||M.intersectsFrustum(Ne)){k&&Ie.setFromMatrixPosition(M.matrixWorld).applyMatrix4(_e);let Me=te.update(M),Te=M.material;Te.visible&&w.push(M,Me,Te,X,Ie.z,null,U)}}else if(M.isMesh||M.isLine||M.isPoints){let Ne=U.isArrayCamera?ue:ee;if(!M.frustumCulled||M.intersectsFrustum(Ne)){let Me=te.update(M),Te=M.material;if(k&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ie.copy(M.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Ie.copy(Me.boundingSphere.center)),Ie.applyMatrix4(M.matrixWorld).applyMatrix4(_e)),Array.isArray(Te)){let Ve=Me.groups;for(let Ye=0,ft=Ve.length;Ye<ft;Ye++){let Be=Ve[Ye],lt=Te[Be.materialIndex];lt&&lt.visible&&w.push(M,Me,lt,X,Ie.z,Be,U)}}else Te.visible&&w.push(M,Me,Te,X,Ie.z,null,U)}}}let ve=M.children;for(let Ne=0,Me=ve.length;Ne<Me;Ne++)dn(ve[Ne],U,X,k)}function Or(M,U,X,k){let{opaque:z,transmissive:ve,transparent:Ne}=M;S.setupLightsView(X),ce===!0&&q.setGlobalState(C.clippingPlanes,X),k&&J.viewport(re.copy(k)),z.length>0&&Si(z,U,X),ve.length>0&&Si(ve,U,X),Ne.length>0&&Si(Ne,U,X),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function Bs(M,U,X,k){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[k.id]===void 0){let Be=de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[k.id]=new en(1,1,{generateMipmaps:!0,type:Be?bn:sn,minFilter:ei,samples:Math.max(4,it.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ct.workingColorSpace})}let ve=S.state.transmissionRenderTarget[k.id],Ne=k.viewport||re;ve.setSize(Ne.z*C.transmissionResolutionScale,Ne.w*C.transmissionResolutionScale);let Me=C.getRenderTarget(),Te=C.getActiveCubeFace(),Ve=C.getActiveMipmapLevel();C.setRenderTarget(ve),C.getClearColor(Q),ge=C.getClearAlpha(),ge<1&&C.setClearColor(16777215,.5),C.clear(),at&&Re.render(X);let Ye=C.toneMapping;C.toneMapping=Un;let ft=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),S.setupLightsView(k),ce===!0&&q.setGlobalState(C.clippingPlanes,k),Si(M,X,k),Ge.updateMultisampleRenderTarget(ve),Ge.updateRenderTargetMipmap(ve),de.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let lt=0,It=U.length;lt<It;lt++){let Mt=U[lt],{object:vt,geometry:kt,material:Ue,group:jt}=Mt;if(Ue.side===Yt&&vt.layers.test(k.layers)){let gt=Ue.side;Ue.side=Ht,Ue.needsUpdate=!0,ye(vt,X,k,kt,Ue,jt),Ue.side=gt,Ue.needsUpdate=!0,Be=!0}}Be===!0&&(Ge.updateMultisampleRenderTarget(ve),Ge.updateRenderTargetMipmap(ve))}C.setRenderTarget(Me,Te,Ve),C.setClearColor(Q,ge),ft!==void 0&&(k.viewport=ft),C.toneMapping=Ye}function Si(M,U,X){let k=U.isScene===!0?U.overrideMaterial:null;for(let z=0,ve=M.length;z<ve;z++){let Ne=M[z],{object:Me,geometry:Te,group:Ve}=Ne,Ye=Ne.material;Ye.allowOverride===!0&&k!==null&&(Ye=k),Me.layers.test(X.layers)&&ye(Me,U,X,Te,Ye,Ve)}}function ye(M,U,X,k,z,ve){B!==null&&z.isNodeMaterial&&B.setObject(M,z),M.onBeforeRender(C,U,X,k,z,ve),M.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),z.onBeforeRender(C,U,X,k,M,ve),z.transparent===!0&&z.side===Yt&&z.forceSinglePass===!1?(z.side=Ht,z.needsUpdate=!0,C.renderBufferDirect(X,U,k,z,M,ve),z.side=_i,z.needsUpdate=!0,C.renderBufferDirect(X,U,k,z,M,ve),z.side=Yt):C.renderBufferDirect(X,U,k,z,M,ve),M.onAfterRender(C,U,X,k,z,ve)}function We(M){let U=0;for(let X of M)X.texture!==null&&U++;return U}function Je(M,U,X){U.isScene!==!0&&(U=tt);let k=Ce.get(M),z=S.state.lights,ve=S.state.shadowsArray,Ne=z.state.version,Me=j.getParameters(M,z.state,ve,U,X,S.state.lightProbeGridArray),Te=j.getProgramCacheKey(Me),Ve=k.programs;k.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?U.environment:null,k.fog=U.fog;let Ye=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;k.envMap=E.get(M.envMap||k.environment,Ye),k.envMapRotation=k.environment!==null&&M.envMap===null?U.environmentRotation:M.envMapRotation,Ve===void 0&&(M.addEventListener("dispose",$e),Ve=new Map,k.programs=Ve,k.programVariants=new Map);let ft=Ve.get(Te);if(ft!==void 0){if(k.currentProgram===ft&&k.lightsStateVersion===Ne)return Dt(M,Me),ft}else Me.uniforms=j.getUniforms(M),B!==null&&M.isNodeMaterial&&B.build(M,X,Me),M.onBeforeCompile(Me,C),ft=j.acquireProgram(Me,Te),Ve.set(Te,ft),k.uniforms=Me.uniforms;let Be=k.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Be.clippingPlanes=q.uniform),Dt(M,Me),k.needsLights=pd(M),k.lightsStateVersion=Ne,k.needsLights&&(Be.ambientLightColor.value=z.state.ambient,Be.sunLights.value=z.state.sun,Be.sunLightShadows.value=z.state.sunShadow,Be.directionalLights.value=z.state.directional,Be.directionalLightShadows.value=z.state.directionalShadow,Be.spotLights.value=z.state.spot,Be.spotLightShadows.value=z.state.spotShadow,Be.rectAreaLights.value=z.state.rectArea,Be.ltc_1.value=z.state.rectAreaLTC1,Be.ltc_2.value=z.state.rectAreaLTC2,Be.pointLights.value=z.state.point,Be.pointLightShadows.value=z.state.pointShadow,Be.hemisphereLights.value=z.state.hemi,Be.sunShadowMatrix.value=z.state.sunShadowMatrix,Be.sunShadowCascade.value=z.state.sunShadowCascade,Be.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Be.spotLightMatrix.value=z.state.spotLightMatrix,Be.spotLightMap.value=z.state.spotLightMap,Be.pointShadowMatrix.value=z.state.pointShadowMatrix),k.numLightProbeGrids=We(S.state.lightProbeGridArray),k.currentProgram=ft,k.uniformsList=null,ft}function _t(M,U,X,k,z){let ve=Ce.get(M),Ne=ve.currentProgram.id+","+k+","+z,Me=ve.programVariants.get(Ne);return Me===void 0?(Me=Je(M,U,X),ve.programVariants.set(Ne,Me)):(ve.currentProgram=Me,ve.uniformsList=null,ve.outputColorSpace=k,ve.toneMapping=z),Me}function Pt(M){if(M.uniformsList===null){let U=M.currentProgram.getUniforms();M.uniformsList=Ps.seqWithValue(U.seq,M.uniforms)}return M.uniformsList}function Dt(M,U){let X=Ce.get(M);X.outputColorSpace=U.outputColorSpace,X.batching=U.batching,X.batchingColor=U.batchingColor,X.instancing=U.instancing,X.instancingColor=U.instancingColor,X.instancingMorph=U.instancingMorph,X.skinning=U.skinning,X.morphTargets=U.morphTargets,X.morphNormals=U.morphNormals,X.morphColors=U.morphColors,X.morphTargetsCount=U.morphTargetsCount,X.numClippingPlanes=U.numClippingPlanes,X.numIntersection=U.numClipIntersection,X.vertexAlphas=U.vertexAlphas,X.vertexTangents=U.vertexTangents,X.toneMapping=U.toneMapping}function bi(M,U,X,k,z){U.isScene!==!0&&(U=tt),Ge.resetTextureUnits();let ve=U.fog,Ne=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?U.environment:null,Me=$===null?C.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:ct.workingColorSpace,Te=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Ve=E.get(k.envMap||Ne,Te),Ye=k.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ft=!!X.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Be=!!X.morphAttributes.position,lt=!!X.morphAttributes.normal,It=!!X.morphAttributes.color,Mt=Un;k.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Mt=C.toneMapping);let vt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,kt=vt!==void 0?vt.length:0,Ue=Ce.get(k),jt=S.state.lights;if(ce===!0&&(be===!0||M!==K)){let yt=M===K&&k.id===V;q.setState(k,M,yt)}let gt=!1,Ai=!1;k.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==jt.state.version||z.isBatchedMesh&&Ue.batching===!1||!z.isBatchedMesh&&Ue.batching===!0||z.isBatchedMesh&&Ue.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&Ue.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&Ue.instancing===!1||!z.isInstancedMesh&&Ue.instancing===!0||z.isSkinnedMesh&&Ue.skinning===!1||!z.isSkinnedMesh&&Ue.skinning===!0||z.isInstancedMesh&&Ue.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ue.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ue.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ue.instancingMorph===!1&&z.morphTexture!==null||Ue.envMap!==Ve||k.fog===!0&&Ue.fog!==ve||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==q.numPlanes||Ue.numIntersection!==q.numIntersection)||Ue.vertexAlphas!==Ye||Ue.vertexTangents!==ft||Ue.morphTargets!==Be||Ue.morphNormals!==lt||Ue.morphColors!==It||Ue.morphTargetsCount!==kt||Ue.numLightProbeGrids!==We(S.state.lightProbeGridArray)?gt=!0:(Ue.outputColorSpace!==Me||Ue.toneMapping!==Mt)&&(Ai=!0):(gt=!0,Ue.__version=k.version);let zt=Ue.currentProgram;(gt===!0||Ai===!0)&&(zt=Ai===!0?_t(k,U,z,Me,Mt):Je(k,U,z),B&&k.isNodeMaterial&&B.onUpdateProgram(k,zt,Ue));let Gr=!1,oi=!1,Ei=!1,mt=zt.getUniforms(),Ot=Ue.uniforms;if(J.useProgram(zt.program)&&(Gr=!0,oi=!0,Ei=!0),k.id!==V&&(V=k.id,oi=!0),Gr||K!==M){J.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),mt.setValue(I,"projectionMatrix",M.projectionMatrix),mt.setValue(I,"viewMatrix",M.matrixWorldInverse);let Ft=mt.map.cameraPosition;Ft!==void 0&&Ft.setValue(I,qe.setFromMatrixPosition(M.matrixWorld)),it.logarithmicDepthBuffer&&mt.setValue(I,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&mt.setValue(I,"isOrthographic",M.isOrthographicCamera===!0),K!==M&&(K=M,oi=!0,Ei=!0)}if(Ue.needsLights&&(jt.state.sunShadowMap.length>0&&mt.setValue(I,"sunShadowMap",jt.state.sunShadowMap,Ge),jt.state.directionalShadowMap.length>0&&mt.setValue(I,"directionalShadowMap",jt.state.directionalShadowMap,Ge),jt.state.spotShadowMap.length>0&&mt.setValue(I,"spotShadowMap",jt.state.spotShadowMap,Ge),jt.state.pointShadowMap.length>0&&mt.setValue(I,"pointShadowMap",jt.state.pointShadowMap,Ge)),z.isSkinnedMesh){mt.setOptional(I,z,"bindMatrix"),mt.setOptional(I,z,"bindMatrixInverse");let yt=z.skeleton;yt&&(yt.boneTexture===null&&yt.computeBoneTexture(),mt.setValue(I,"boneTexture",yt.boneTexture,Ge))}z.isBatchedMesh&&(mt.setOptional(I,z,"batchingTexture"),mt.setValue(I,"batchingTexture",z._matricesTexture,Ge),mt.setOptional(I,z,"batchingIdTexture"),mt.setValue(I,"batchingIdTexture",z._indirectTexture,Ge),mt.setOptional(I,z,"batchingColorTexture"),z._colorsTexture!==null&&mt.setValue(I,"batchingColorTexture",z._colorsTexture,Ge));let mn=X.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&D.update(z,X,zt),(oi||Ue.receiveShadow!==z.receiveShadow)&&(Ue.receiveShadow=z.receiveShadow,mt.setValue(I,"receiveShadow",z.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&U.environment!==null&&(Ot.envMapIntensity.value=U.environmentIntensity),Ot.dfgLUT!==void 0&&(Ot.dfgLUT.value=S_()),oi){if(mt.setValue(I,"toneMappingExposure",C.toneMappingExposure),Ue.needsLights&&Ki(Ot,Ei),ve&&k.fog===!0&&se.refreshFogUniforms(Ot,ve),se.refreshMaterialUniforms(Ot,k,he,Pe,S.state.transmissionRenderTarget[M.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){let yt=A,Ft=0;for(let Cn of S.state.lightProbeGridArray)Cn.texture!==null&&(yt.textures[Ft]=Cn.texture,yt.min[Ft]=Cn.boundingBox.min,yt.max[Ft]=Cn.boundingBox.max,yt.resolution[Ft]=Cn.resolution,yt.intensity[Ft]=Cn.intensity,Ft++);for(let Cn in yt)yt[Cn].length=Ft;Ot.probesSH.value=yt.textures,Ot.probesMin.value=yt.min,Ot.probesMax.value=yt.max,Ot.probesResolution.value=yt.resolution,Ot.probesIntensity.value=yt.intensity}Ps.upload(I,Pt(Ue),Ot,Ge)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Ps.upload(I,Pt(Ue),Ot,Ge),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&mt.setValue(I,"center",z.center),mt.setValue(I,"modelViewMatrix",z.modelViewMatrix),mt.setValue(I,"normalMatrix",z.normalMatrix),mt.setValue(I,"modelMatrix",z.matrixWorld),k.uniformsGroups!==void 0){let yt=k.uniformsGroups;for(let Ft=0,Cn=yt.length;Ft<Cn;Ft++){let Wc=yt[Ft];Se.update(Wc,zt),Se.bind(Wc,zt)}}return zt}function Ki(M,U){M.ambientLightColor.needsUpdate=U,M.sunLights.needsUpdate=U,M.sunLightShadows.needsUpdate=U,M.directionalLights.needsUpdate=U,M.directionalLightShadows.needsUpdate=U,M.pointLights.needsUpdate=U,M.pointLightShadows.needsUpdate=U,M.spotLights.needsUpdate=U,M.spotLightShadows.needsUpdate=U,M.rectAreaLights.needsUpdate=U,M.hemisphereLights.needsUpdate=U}function pd(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(M,U,X){let k=Ce.get(M);k.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Ce.get(M.texture).__webglTexture=U,Ce.get(M.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:X,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,U){let X=Ce.get(M);X.__webglFramebuffer=U,X.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(M,U=0,X=0){$=M,W=U,H=X;let k=null,z=!1,ve=!1;if(M){let Me=Ce.get(M);if(Me.__useDefaultFramebuffer!==void 0){J.bindFramebuffer(I.FRAMEBUFFER,Me.__webglFramebuffer),re.copy(M.viewport),le.copy(M.scissor),Le=M.scissorTest,J.viewport(re),J.scissor(le),J.setScissorTest(Le),V=-1;return}else if(Me.__webglFramebuffer===void 0)Ge.setupRenderTarget(M);else if(Me.__hasExternalTextures)Ge.rebindTextures(M,Ce.get(M.texture).__webglTexture,Ce.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Ye=M.depthTexture;if(Me.__boundDepthTexture!==Ye){if(Ye!==null&&Ce.has(Ye)&&(M.width!==Ye.image.width||M.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(M)}}let Te=M.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(ve=!0);let Ve=Ce.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ve[U])?k=Ve[U][X]:k=Ve[U],z=!0):M.samples>0&&Ge.useMultisampledRTT(M)===!1?k=Ce.get(M).__webglMultisampledFramebuffer:Array.isArray(Ve)?k=Ve[X]:k=Ve,re.copy(M.viewport),le.copy(M.scissor),Le=M.scissorTest}else re.copy(ke).multiplyScalar(he).round(),le.copy(et).multiplyScalar(he).round(),Le=rt;if(X!==0&&(k=L),J.bindFramebuffer(I.FRAMEBUFFER,k)&&J.drawBuffers(M,k),J.viewport(re),J.scissor(le),J.setScissorTest(Le),z){let Me=Ce.get(M.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+U,Me.__webglTexture,X)}else if(ve){let Me=U;for(let Te=0;Te<M.textures.length;Te++){let Ve=Ce.get(M.textures[Te]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Te,Ve.__webglTexture,X,Me)}}else if(M!==null&&X!==0){let Me=Ce.get(M.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Me.__webglTexture,X)}V=-1};function zc(M){let U=Ce.get(M);return(U.__readFormat!==M.format||U.__readType!==M.type)&&(U.__readFormat=M.format,U.__readType=M.type,U.__formatReadable=it.textureFormatReadable(M.format),U.__typeReadable=it.textureTypeReadable(M.type)),U}this.readRenderTargetPixels=function(M,U,X,k,z,ve,Ne,Me=0){if(!(M&&M.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=Ce.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ne!==void 0&&(Te=Te[Ne]),Array.isArray(Te)&&(Te=Te[0]),Te){let Ve=J.getBoundFramebuffer(I.READ_FRAMEBUFFER);J.bindFramebuffer(I.READ_FRAMEBUFFER,Te);try{let Ye=M.textures[Me],ft=Ye.format,Be=Ye.type;M.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Me);let lt=zc(Ye);if(lt.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(lt.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=M.width-k&&X>=0&&X<=M.height-z&&I.readPixels(U,X,k,z,ae.convert(ft),ae.convert(Be),ve)}finally{J.bindFramebuffer(I.READ_FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(M,U,X,k,z,ve,Ne,Me=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Ce.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ne!==void 0&&(Te=Te[Ne]),Array.isArray(Te)&&(Te=Te[0]),Te)if(U>=0&&U<=M.width-k&&X>=0&&X<=M.height-z){let Ve=J.getBoundFramebuffer(I.READ_FRAMEBUFFER);J.bindFramebuffer(I.READ_FRAMEBUFFER,Te);let Ye=M.textures[Me],ft=Ye.format,Be=Ye.type;M.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Me);let lt=zc(Ye);if(lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let It=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,It),I.bufferData(I.PIXEL_PACK_BUFFER,ve.byteLength,I.STREAM_READ),I.readPixels(U,X,k,z,ae.convert(ft),ae.convert(Be),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),J.bindFramebuffer(I.READ_FRAMEBUFFER,Ve);let Mt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await cu(I,Mt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,It),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ve),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(It),I.deleteSync(Mt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,U=null,X=0){let k=Math.pow(2,-X),z=Math.floor(M.image.width*k),ve=Math.floor(M.image.height*k),Ne=U!==null?U.x:0,Me=U!==null?U.y:0;Ge.setTexture2D(M,0),J.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,X,0,0,Ne,Me,z,ve),J.unbindTexture()},this.copyTextureToTexture=function(M,U,X=null,k=null,z=0,ve=0){let Ne,Me,Te,Ve,Ye,ft,Be,lt,It,Mt=M.isCompressedTexture?M.mipmaps[ve]:M.image;if(X!==null)Ne=X.max.x-X.min.x,Me=X.max.y-X.min.y,Te=X.isBox3?X.max.z-X.min.z:1,Ve=X.min.x,Ye=X.min.y,ft=X.isBox3?X.min.z:0;else{let mt=Math.pow(2,-z);Ne=Math.floor(M.width*mt),Me=Math.floor(M.height*mt),M.isDataArrayTexture?Te=Mt.depth:M.isData3DTexture?Te=Math.floor(Mt.depth*mt):Te=1,Ve=0,Ye=0,ft=0}k!==null?(Be=k.x,lt=k.y,It=k.z):(Be=0,lt=0,It=0);let vt=ae.convert(U.format),kt=ae.convert(U.type),Ue;U.isData3DTexture?(Ge.setTexture3D(U,0),Ue=I.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ge.setTexture2DArray(U,0),Ue=I.TEXTURE_2D_ARRAY):(Ge.setTexture2D(U,0),Ue=I.TEXTURE_2D),J.activeTexture(I.TEXTURE0),J.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,U.flipY),J.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),J.pixelStorei(I.UNPACK_ALIGNMENT,U.unpackAlignment);let jt=J.getParameter(I.UNPACK_ROW_LENGTH),gt=J.getParameter(I.UNPACK_IMAGE_HEIGHT),Ai=J.getParameter(I.UNPACK_SKIP_PIXELS),zt=J.getParameter(I.UNPACK_SKIP_ROWS),Gr=J.getParameter(I.UNPACK_SKIP_IMAGES);J.pixelStorei(I.UNPACK_ROW_LENGTH,Mt.width),J.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Mt.height),J.pixelStorei(I.UNPACK_SKIP_PIXELS,Ve),J.pixelStorei(I.UNPACK_SKIP_ROWS,Ye),J.pixelStorei(I.UNPACK_SKIP_IMAGES,ft);let oi=M.isDataArrayTexture||M.isData3DTexture,Ei=U.isDataArrayTexture||U.isData3DTexture;if(M.isDepthTexture){let mt=Ce.get(M),Ot=Ce.get(U),mn=Ce.get(mt.__renderTarget),yt=Ce.get(Ot.__renderTarget);J.bindFramebuffer(I.READ_FRAMEBUFFER,mn.__webglFramebuffer),J.bindFramebuffer(I.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let Ft=0;Ft<Te;Ft++)oi&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ce.get(M).__webglTexture,z,ft+Ft),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ce.get(U).__webglTexture,ve,It+Ft)),I.blitFramebuffer(Ve,Ye,Ve+Ne,Ye+Me,Be,lt,Be+Ne,lt+Me,I.DEPTH_BUFFER_BIT,I.NEAREST);J.bindFramebuffer(I.READ_FRAMEBUFFER,null),J.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(z!==0||M.isRenderTargetTexture||Ce.has(M)){let mt=Ce.get(M),Ot=Ce.get(U);J.bindFramebuffer(I.READ_FRAMEBUFFER,R),J.bindFramebuffer(I.DRAW_FRAMEBUFFER,O);for(let mn=0;mn<Te;mn++)oi?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,mt.__webglTexture,z,ft+mn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,mt.__webglTexture,z),Ei?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ot.__webglTexture,ve,It+mn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ot.__webglTexture,ve),z!==0?I.blitFramebuffer(Ve,Ye,Ve+Ne,Ye+Me,Be,lt,Be+Ne,lt+Me,I.COLOR_BUFFER_BIT,I.NEAREST):Ei?I.copyTexSubImage3D(Ue,ve,Be,lt,It+mn,Ve,Ye,Ne,Me):I.copyTexSubImage2D(Ue,ve,Be,lt,Ve,Ye,Ne,Me);J.bindFramebuffer(I.READ_FRAMEBUFFER,null),J.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Ei?M.isDataTexture||M.isData3DTexture?I.texSubImage3D(Ue,ve,Be,lt,It,Ne,Me,Te,vt,kt,Mt.data):U.isCompressedArrayTexture?I.compressedTexSubImage3D(Ue,ve,Be,lt,It,Mt.width,Mt.height,Te,vt,Mt.data):I.texSubImage3D(Ue,ve,Be,lt,It,Ne,Me,Te,vt,kt,Mt):M.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ve,Be,lt,Ne,Me,vt,kt,Mt.data):M.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ve,Be,lt,Mt.width,Mt.height,vt,Mt.data):I.texSubImage2D(I.TEXTURE_2D,ve,Be,lt,Ne,Me,vt,kt,Mt);J.pixelStorei(I.UNPACK_ROW_LENGTH,jt),J.pixelStorei(I.UNPACK_IMAGE_HEIGHT,gt),J.pixelStorei(I.UNPACK_SKIP_PIXELS,Ai),J.pixelStorei(I.UNPACK_SKIP_ROWS,zt),J.pixelStorei(I.UNPACK_SKIP_IMAGES,Gr),ve===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&I.generateMipmap(Ue),J.unbindTexture()},this.initRenderTarget=function(M){Ce.get(M).__webglFramebuffer===void 0&&Ge.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Ge.setTextureCube(M,0):M.isData3DTexture?Ge.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Ge.setTexture2DArray(M,0):Ge.setTexture2D(M,0),J.unbindTexture()},this.resetState=function(){W=0,H=0,$=null,J.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};ct.enabled=!1;var Hn=i=>new Ze(i).convertSRGBToLinear(),zi=()=>({value:new Ze}),Vt=(i=0)=>({value:i}),At={uTime:Vt(),uExp:Vt(1),uRaw:Vt(),uClip:Vt(),uTop:zi(),uMid:zi(),uHor:zi(),uSun:zi(),uSunDir:{value:new F(1,.2,0)},uSunR:Vt(.05),uGlow:Vt(1),uKey:zi(),uKeyDir:{value:new F(0,1,0)},uAmb:Vt(1),uFog:Vt(.004),uNight:Vt(),uCloud:Vt(),uMap:Vt(),uDeep:zi(),uTint:zi(),uScan:{value:new pt},uScanC:{value:Hn("#8fd8ff")}},Ns=`
uniform float uTime,uExp,uRaw,uClip,uSunR,uGlow,uAmb,uFog,uNight,uCloud,uMap;
uniform vec3 uTop,uMid,uHor,uSun,uSunDir,uKey,uKeyDir,uDeep,uTint,uScanC;uniform vec4 uScan;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}
/* een verloop heeft op een scherm te weinig tinten; een verschuiving van een halve tint voorkomt strepen */
float tint(){return (fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.;}
vec4 uit(vec3 c,float a){
  if(uRaw>.5)return vec4(sqrt(clamp(c*.25,0.,1.)),a);
  c*=uExp;c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);
  return vec4(pow(c,vec3(.4545))+tint(),a);}
vec3 air(vec3 d){
  float e=max(d.y,0.);
  vec3 c=mix(uHor,uMid,1.-exp(-e*6.5));c=mix(c,uTop,smoothstep(.06,.75,e));
  float m=max(dot(d,uSunDir),0.);
  return c+uSun*(pow(m,5.)*.05+pow(m,34.)*.16+pow(m,420.)*.55)*uGlow;}
/* nevel hangt laag: hoog erboven kijk je er doorheen */
vec3 fogged(vec3 c,vec3 wp){
  vec3 v=wp-cameraPosition;float dist=length(v);v/=dist;
  float f=1.-exp(-pow(dist*uFog,1.5));
  return mix(c,air(normalize(vec3(v.x,max(v.y,0.)*.5+.012,v.z))),clamp(f,0.,1.));}
/* lichtring van de scan met een fijn raster erachter */
float scanAt(vec2 p){if(uScan.w<.001)return 0.;
  float q=length(p-uScan.xy),r=uScan.z,w=r*.012+.25,ring=exp(-pow((q-r)/w,2.));
  float trail=smoothstep(r*.45,r,q)*step(q,r);
  return (ring+trail*.10)*uScan.w;}
`;function An(i={}){let{gloss:e=.5,rough:t=.45,dent:n=0,own:s={},defs:r={},key:a="",vert:o="",norm:l="",head:c="",vhead:h="",albedo:d="",glow:u="",...f}=i,p=new _r({vertexColors:!0,...f}),x={uGloss:Vt(e),uRough:Vt(t),uDent:Vt(n),...s};return p.userData.u=x,p.defines={...r},p.customProgramCacheKey=()=>"mat"+a,p.onBeforeCompile=_=>{Object.assign(_.uniforms,At,x),_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWorld,vWN,vLoc;${h}`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
${l}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${o}`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
        vec4 wP=vec4(transformed,1.);vec3 wN=objectNormal;vLoc=position;
        #ifdef USE_INSTANCING
        wP=instanceMatrix*wP;wN=mat3(instanceMatrix)*wN;
        #endif
        vWorld=(modelMatrix*wP).xyz;vWN=mat3(modelMatrix)*wN;`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWorld,vWN,vLoc;uniform float uGloss,uRough,uDent;${Ns}${c}`).replace("#include <color_fragment>",`#include <color_fragment>
        if(uClip>.5&&vWorld.y<-.02)discard;
        vec3 alb=pow(diffuseColor.rgb,vec3(2.2));vec3 emi=vec3(0.);float occ=1.,gl=uGloss,ro=uRough;vec3 N=normalize(vWN);
        ${d}
        diffuseColor.rgb=vec3(1.);`).replace("#include <opaque_fragment>",`
        vec3 V=normalize(cameraPosition-vWorld);if(dot(N,V)<0.&&!gl_FrontFacing)N=-N;
        if(uDent>0.){vec2 q=vec2(vLoc.x*.9,vLoc.y*1.6);N=normalize(N+uDent*vec3(vn(q)-.5,vn(q+9.)-.5,0.));}
        float lit=reflectedLight.directDiffuse.r,nl=max(dot(N,uKeyDir),0.),sh=clamp(lit/max(nl,.05),0.,1.);
        vec3 sky=mix(uHor,uMid,.55)*1.05,grd=uDeep*.7+uHor*.16,amb=mix(grd,mix(sky,uTop,max(N.y,0.)*.5),N.y*.5+.5)*uAmb*occ;
        vec3 outc=alb*(amb+uKey*lit);
        vec3 R=reflect(-V,N);float nv=clamp(dot(N,V),0.,1.),fr=.045+.955*pow(1.-nv,5.);
        vec3 env=R.y>0.?air(normalize(R+vec3(0.,.04,0.))):mix(uHor*.5,uDeep,clamp(-R.y*3.,0.,1.));env=mix(env,amb,ro*.7);
        outc=mix(outc,env*occ,clamp(fr*gl*1.6,0.,1.));
        vec3 Hh=normalize(V+uKeyDir);float nh=max(dot(N,Hh),0.),a2=pow(max(ro,.12),4.),dd=nh*nh*(a2-1.)+1.;
        outc+=uKey*min(a2/(12.57*dd*dd),6.)*nl*sh*gl*.16;
        ${u}
        outc+=emi;
        gl_FragColor=uit(fogged(outc,vWorld),diffuseColor.a);`).replace("#include <tonemapping_fragment>","").replace("#include <colorspace_fragment>","").replace("#include <fog_fragment>","")},p}function Fc(i,e=.25){let t=new bt,n=o=>new nt(i.flatMap(o),1);t.setAttribute("position",new nt(i.flatMap(o=>o.slice(0,3)),3)),t.setAttribute("color",new nt(i.flatMap(o=>Hn(o[3]).toArray()),3)),t.setAttribute("size",n(o=>[o[4]||1])),t.setAttribute("blink",n(o=>[o[5]||0]));let s=Vt(800),r=Vt(1),a=new tr(t,new Gt({uniforms:{...At,uH:s,uS:r,uDay:Vt(e)},transparent:!0,depthWrite:!1,blending:Gi,vertexShader:`attribute vec3 color;attribute float size,blink;varying vec3 vC;varying float vF;uniform float uH,uS,uTime,uNight,uDay,uFog;
      void main(){vec4 w=modelMatrix*vec4(position,1.),p=viewMatrix*w;gl_Position=projectionMatrix*p;float d=length(p.xyz);
      gl_PointSize=clamp(size*uS*uH/d,2.,uH*.16);float b=blink>0.?pow(max(0.,sin(uTime*1.6+blink*2.)),8.):1.;vC=color*mix(uDay,1.,uNight)*b;vF=exp(-pow(d*uFog*.8,1.5));}`,fragmentShader:"varying vec3 vC;varying float vF;uniform float uRaw;void main(){float r=length(gl_PointCoord-.5)*2.;float a=exp(-r*r*26.)*1.4+exp(-r*4.2)*.38*smoothstep(1.,.5,r);vec3 c=vC*a*vF;gl_FragColor=vec4(uRaw>.5?c*.4:c,0.);}"}));return a.frustumCulled=!1,a.userData={uH:s,uS:r},a}var Nc={value:0},ni={uShip:{value:new pt(0,0,-1,0)},uWake:{value:1},uShipS:{value:1},uMir:{value:null},uMirM:{value:new ot},uMirK:{value:0},uRadar:{value:0}};function b_(i=256){let e=7,t=()=>(e=Math.imul(e^e>>>15,1|e)+1831565813|0,((e^e>>>14)>>>0)/4294967296),n=()=>Math.sqrt(-2*Math.log(t()+1e-9))*Math.cos(6.2832*t()),s=[0,1,2].map(()=>[new Float32Array(i*i),new Float32Array(i*i)]),r=.86,a=.51,o=5.2;for(let d=0;d<i;d++)for(let u=0;u<i;u++){let f=u<i/2?u:u-i,p=d<i/2?d:d-i,x=f*f+p*p;if(!x||x>3600)continue;let _=Math.sqrt(x),g=(f*r+p*a)/_,b=Math.exp(-o*o*.9/x)/Math.pow(x,1.72)*(.12+g*g*.88)*Math.exp(-x/2600),T=Math.sqrt(b),A=n()*T,w=n()*T,S=d*i+u;s[0][0][S]=-f*w,s[0][1][S]=f*A,s[1][0][S]=-p*w,s[1][1][S]=p*A,s[2][0][S]=A,s[2][1][S]=w}let l=(d,u,f,p)=>{for(let x=1,_=0;x<i;x++){let g=i>>1;for(;_&g;g>>=1)_^=g;if(_^=g,x<_){let b=f+x*p,T=f+_*p;[d[b],d[T]]=[d[T],d[b]],[u[b],u[T]]=[u[T],u[b]]}}for(let x=2;x<=i;x<<=1){let _=6.283185/x;for(let g=0;g<i;g+=x)for(let b=0;b<x/2;b++){let T=_*b,A=Math.cos(T),w=Math.sin(T),S=f+(g+b)*p,m=S+x/2*p,y=d[m]*A-u[m]*w,P=d[m]*w+u[m]*A;d[m]=d[S]-y,u[m]=u[S]-P,d[S]+=y,u[S]+=P}}},c=new Uint8Array(i*i*4).fill(255);s.forEach(([d,u],f)=>{for(let x=0;x<i;x++)l(d,u,x*i,1);for(let x=0;x<i;x++)l(d,u,x,i);let p=0;for(let x of d)p+=x*x;p=Math.sqrt(p/d.length)*3.2;for(let x=0;x<d.length;x++)c[x*4+f]=Math.max(0,Math.min(255,(d[x]/p*.5+.5)*255))});let h=new Li(c,i,i,un);return h.wrapS=h.wrapT=us,h.magFilter=Nt,h.minFilter=ei,h.generateMipmaps=!0,h.anisotropy=8,h.needsUpdate=!0,h}var A_="float swell(vec2 p){return sin(p.x*.31+uTime*.62)*.10+sin(p.x*.17-p.y*.23+uTime*.44)*.10+sin(p.y*.46+p.x*.2+uTime*.8)*.045;}";function Qu(i,e){let t=e?60:90,n=e?80:120,s=[0,0,0],r=[];for(let h=1;h<=t;h++){let d=.45*h+Math.pow(h/t,4.2)*2300;for(let u=0;u<n;u++){let f=u/n*Math.PI*2;s.push(Math.cos(f)*d,0,Math.sin(f)*d)}}for(let h=0;h<n;h++)r.push(0,1+(h+1)%n,1+h);for(let h=0;h<t-1;h++)for(let d=0;d<n;d++){let u=1+h*n+d,f=1+h*n+(d+1)%n;r.push(u,f,u+n,f,f+n,u+n)}let a=new bt;a.setAttribute("position",new nt(s,3)),a.setIndex(r);let o=h=>({value:new pt(...h)}),l=new Gt({uniforms:{...At,...ni,uW:{value:b_()},uNA:{value:i.na.tex},uOW:{value:i.ow.tex},uNL:{value:i.nl.tex},uOld:Nc,uBA:o(i.na.box),uBO:o(i.ow.box),uBL:o(i.nl.box)},vertexShader:`uniform float uTime;varying vec3 vWorld;${A_}
      void main(){vec4 w=modelMatrix*vec4(position,1.);float k=exp(-length(position.xz)*.011);w.y+=swell(w.xz)*k-.03;vWorld=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`varying vec3 vWorld;uniform sampler2D uW,uNA,uOW,uNL,uMir;uniform mat4 uMirM;uniform float uOld,uMirK,uWake,uShipS,uRadar;uniform vec4 uBA,uBO,uBL,uShip;
      ${Ns}
      vec3 wv(vec2 p,float s,vec2 d){return texture2D(uW,p/s+uTime*d).xyz*2.-1.;}
      float coast(sampler2D t,vec4 b,vec2 p){vec2 u=(p-b.xy)/(b.zw-b.xy);if(u.x<.004||u.y<.004||u.x>.996||u.y>.996)return 1.;return (.5-texture2D(t,vec2(u.x,1.-u.y)).r)*2.;}
      float streep(float x,float w){float f=fwidth(x);return smoothstep(w+f,w,abs(fract(x-.5)-.5));}
      void main(){
        vec2 p=vWorld.xz;vec3 V=cameraPosition-vWorld;float dist=length(V);V/=dist;
        /* helling: lange deining, golven en rimpels. Van ver zijn vooral de lange te zien */
        float up=smoothstep(120.,700.,dist);
        vec3 a=wv(p,71.,vec2(.0052,.0021)),b=wv(p.yx,19.,vec2(-.011,.013)),c=wv(p,5.3,vec2(.031,-.017)),e=wv(p.yx+3.,1.7,vec2(.06,.045));
        vec3 big=wv(p,390.,vec2(.0009,.0004));
        float calm=mix(1.,.55,uMap);
        vec2 sl=(a.xy*.075+b.yx*.085+c.xy*.075+e.yx*.055*smoothstep(90.,10.,dist))*calm+big.xy*.05*up;
        /* kielzog */
        vec2 r=(p-uShip.xy)/uShipS;float fx=dot(r,uShip.zw),fz=dot(r,vec2(-uShip.w,uShip.z)),al=abs(fz),fo=0.;
        if(uWake>.01&&dist<900.){
          float n2=c.z*.5+.5,n1=b.z*.5+.5,back=-fx-10.6,grain=n2*.55+n1*.45;
          float trail=smoothstep(1.25+back*.026,.1,al)*smoothstep(-.2,1.2,back)*exp(-max(back,0.)*.045);
          float edge=11.2-fx,arm=exp(-pow((al-(.12+edge*.105))/(.10+max(edge,0.)*.022),2.))*smoothstep(-.1,.5,edge)*exp(-max(edge,0.)*.085);
          float side=exp(-pow((al-1.6)/.16,2.))*smoothstep(-10.8,-9.,fx)*smoothstep(9.2,6.,fx)*.55;
          fo=max(max(trail*.95,arm),side)*uWake;fo=smoothstep(.30,.95,fo+grain*.62-.12)*smoothstep(.02,.2,fo);
          float k=exp(-max(edge,0.)*.03)*smoothstep(-1.,1.,edge)*uWake;sl+=vec2(uShip.w,-uShip.z)*sign(fz)*cos((al-edge*.18)*5.)*.10*k*smoothstep(2.6,.4,abs(al-(.4+edge*.16)));
          sl*=1.-.55*trail*uWake;}
        vec3 N=normalize(vec3(-sl.x,1.,-sl.y));
        float nv=max(dot(N,V),.0),s2=.0016+.012*smoothstep(8.,260.,dist)+.03*uMap*up;
        float F=(.02+.98*pow(1.-nv,5.))/(1.+9.*sqrt(s2));
        vec3 Rr=reflect(-V,N);Rr.y=abs(Rr.y)+.015;Rr=normalize(Rr);vec3 sky=air(Rr);
        /* spiegelbeeld van schip en kust */
        if(uMirK>.01){vec4 q=uMirM*vec4(p.x,0.,p.y,1.);vec2 ms=a.xy*.075+b.yx*.085+c.xy*.05+e.yx*.012,uv=q.xy/q.w*.5+.5+ms*vec2(.09,.24)*clamp(14./dist,.12,1.);
          /* meerdere monsters onder elkaar: het spiegelbeeld loopt zacht uit, zoals op rimpelend water */
          float st=.0065*clamp(26./dist,.2,1.4),j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));vec4 t=vec4(0.);
          for(int i=0;i<6;i++){vec4 m=texture2D(uMir,clamp(uv+vec2((fract(float(i)*.618+j)-.5)*st*.35,(float(i)+j-3.)*st),.002,.998));t+=vec4(m.rgb*m.rgb*4.,m.a);}t/=6.;sky=sky*(1.-t.a*uMirK)+t.rgb*uMirK;}
        float hgt=a.z*.5+b.z*.35+c.z*.15;
        vec3 body=uDeep*(.75+.35*hgt)+uTint*(.10+.22*max(hgt,0.))*(uHor*.5+uKey*.25);
        vec3 col=mix(body,sky,clamp(F,0.,1.));
        /* zon op het water */
        vec3 H=normalize(uSunDir+V);float hy=max(dot(H,N),.02),t2=(1.-hy*hy)/(hy*hy),rs=s2*1.4+.0012;
        col+=uSun*min(exp(-t2/rs)/(rs*hy*hy*hy*hy*60.),3.2)*uGlow*smoothstep(-.02,.06,uSunDir.y)*(.25+.75*F);
        /* kust: ondiep water, en op de kaart fijne dieptelijnen */
        float d=min(coast(uNA,uBA,p)*14.,min(coast(uNL,uBL,p)*8.5+uOld*30.,coast(uOW,uBO,p)*14.+(1.-uOld)*30.));
        float shal=smoothstep(9.,0.,d);col+=uTint*shal*shal*(.10+.16*uMap)*(uHor+uKey*.3);
        if(uMap>.01){float ln=streep(d*.42,.012)*smoothstep(9.,1.,d)*.55+max(streep(p.x/40.,.0016),streep(p.y/40.,.0016))*.22;col+=uScanC*ln*.13*uMap;}
        /* schuim in het licht */
        col=mix(col,(uHor*.55+uMid*.3)*uAmb+uKey*.55,fo*.82);
        /* scan en radar */
        float sc=scanAt(p);if(sc>.001){float gs=max(1.,uScan.z*.02),gr=max(streep(p.x/gs,.02),streep(p.y/gs,.02))*smoothstep(uScan.z*.4,uScan.z,length(p-uScan.xy))*step(length(p-uScan.xy),uScan.z);col+=uScanC*(sc*.85+gr*.10*uScan.w);}
        if(uRadar>.001){float q=length(p-uShip.xy),an=atan(p.y-uShip.y,p.x-uShip.x),sw=fract(an/6.28318+uTime*.055);
          float rg=streep(q/11.,.003+.012/(1.+dist*.2))*step(8.,q);col+=uScanC*uRadar*smoothstep(78.,50.,q)*smoothstep(4.,12.,q)*(rg*.30+(pow(sw,9.)*.09*smoothstep(1.,.985,sw)+smoothstep(.990,.9975,sw)*smoothstep(1.,.9985,sw)*.22)*smoothstep(56.,26.,q));}
        gl_FragColor=uit(fogged(col,vWorld),1.);}`}),c=new Ct(a,l);return c.frustumCulled=!1,c}function ju(){let i=new Gt({uniforms:At,side:Ht,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 vD;${Ns}
      void main(){vec3 d=normalize(vD);vec3 col=air(normalize(vec3(d.x,max(d.y,0.)+.012,d.z)));float a=acos(clamp(dot(d,uSunDir),-1.,1.)),e=max(d.y,0.);
        /* sterren */
        if(uNight>.2){vec2 st=vec2(atan(d.z,d.x)*70.,d.y*85.);float s=h21(floor(st));vec2 sf=fract(st)-.5;col+=step(.982,s)*exp(-dot(sf,sf)*(60.+900.*fract(s*91.)))*smoothstep(.35,1.,uNight)*smoothstep(.06,.4,d.y)*.8;}
        /* zon: een heldere kern die in de lucht overloopt, zonder harde rand */
        float disc=smoothstep(uSunR*1.05,uSunR*.86,a),low=smoothstep(-.9,.9,(d.y-uSunDir.y)/uSunR);
        col+=uSun*(exp(-max(a-uSunR,0.)/uSunR*1.5)*.42*uGlow+exp(-max(a-uSunR,0.)/uSunR*7.)*.5*uGlow);
        col=mix(col,mix(uSun,vec3(1.),.35)*mix(vec3(1.7,1.35,1.05),vec3(3.4,3.2,3.),low),disc);
        /* ijle bewolking die het licht vangt */
        if(uCloud>.01&&d.y>.0){vec2 q=d.xz/(e+.09)*.55+uTime*.0016;float w=fbm(q*vec2(.8,1.7)+4.),cl=fbm(q*vec2(.7,2.6)+w*1.4);
          float cm=smoothstep(.50,.86,cl)*smoothstep(.015,.10,e)*smoothstep(.75,.2,e)*uCloud;float near=pow(max(dot(d,uSunDir),0.),6.);
          col=mix(col,mix(uHor,uMid,.35)*1.12+uSun*near*.34,cm*.62);}
        gl_FragColor=uit(col,1.);}`}),e=new Ct(new Ui(1,48,32),i);return e.frustumCulled=!1,e.renderOrder=-10,e}function ed(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new bt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=$u(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][u]);let p=$u(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function $u(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?tn:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new $t(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/t;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<t;p++){let x=h.getComponent(u,p);o.setComponent(u+d,p,x)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var E_=new Float64Array(1),XM=new Int32Array(E_.buffer);function Wi(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Vn=class{constructor(){this.parts=[],this.m=new ot,this.stack=[]}at(e,t,n,s=0,r=1,a){return this.stack.push(this.m.clone()),this.m.multiply(new ot().compose(new F(e,t,n),new nn().setFromAxisAngle(new F(0,1,0),s),new F(r,r,r))),a(this),this.m=this.stack.pop(),this}add(e,t,n=0,s=0,r=0,a=0,o=0,l=0){let c=e.index?e.toNonIndexed():e.clone();for(let f of Object.keys(c.attributes))f!=="position"&&f!=="normal"&&c.deleteAttribute(f);c.applyMatrix4(this.m.clone().multiply(new ot().compose(new F(n,s,r),new nn().setFromEuler(new yn(a,o,l)),new F(1,1,1))));let h=new Ze(t),d=c.attributes.position.count,u=new Float32Array(d*3);for(let f=0;f<d;f++)u[f*3]=h.r,u[f*3+1]=h.g,u[f*3+2]=h.b;return c.setAttribute("color",new $t(u,3)),this.parts.push(c),this}box(e,t,n,s,r=0,a=0,o=0,l=0){return this.add(new jn(e,t,n),s,r,a+t/2,o,0,l)}cyl(e,t,n,s,r=0,a=0,o=0,l=14){return this.add(new vs(t,e,n,l),s,r,a+n/2,o)}facet(e,t,...n){let s=e.index?e.toNonIndexed():e.clone();return s.computeVertexNormals(),this.add(s,t,...n)}cone(e,t,n,s=0,r=0,a=0,o=6,l=0){return this.facet(new or(e,t,o),n,s,r+t/2,a,0,l)}beam(e,t,n,s,r,a,o,l){let c=new F(e,t,n),h=new F(s,r,a),d=h.clone().sub(c),u=new jn(o,d.length(),o);return u.applyQuaternion(new nn().setFromUnitVectors(new F(0,1,0),d.normalize())),c.add(h).multiplyScalar(.5),this.add(u,l,c.x,c.y,c.z)}gable(e,t,n,s,r=0,a=0,o=0,l=0){let c=new Ss([new me(-n/2,0),new me(n/2,0),new me(0,t)]),h=new gr(c,{depth:e,bevelEnabled:!1});return h.translate(0,0,-e/2),h.rotateY(Math.PI/2),this.add(h,s,r,a,o,0,l)}geo(){let e=ed(this.parts);return this.parts.forEach(t=>t.dispose()),this.parts=[],e}mesh(e,t=!0){let n=new Ct(this.geo(),e);return n.castShadow=t,n.receiveShadow=!0,n}};var Uc=(i,e,t)=>i+(e-i)*t,Nr=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),T_={L:22,B:3.1,D:.9,deck:1.6,rake:1.05,rise:.42},w_={L:2.5,B:.78,D:.2,deck:.3,rake:.26,rise:.16};function ii(i,e,t,n,s=new F){let r=Nr((e-.6)/.385),a=Nr((e-.72)/.28),o=Nr((.13-e)/.13),l=1-Math.pow(r,1.75),c=1-Math.pow(a,2.7),h=Math.pow(t,2.1),d=i.B/2*Uc(l,c,h)*(1-o*o*(.1+.62*(1-t)*(1-t)))*Uc(.8,1,Nr(t*3)),u=Math.pow(a,1.25);return s.set(-i.L/2+e*(i.L-i.rake)+u*i.rake*Math.pow(t,1.5)-o*o*.25*t*i.B*.3,-i.D+t*(i.D+i.deck)+Math.pow(a,1.5)*i.rise*t,d*n)}function Bc(i,e,t,n,s,r=0,a=1,o=0,l=!1){let c=[],h=[],d=[],u=new F;for(let p of[1,-1]){let x=c.length/3;for(let _=0;_<=s;_++)for(let g=0;g<=n;g++)ii(i,r+(a-r)*g/n,e+(t-e)*_/s,p,u),c.push(u.x+o*.4,u.y,u.z+o*p),d.push(p>0?g/n:1-g/n,_/s);for(let _=0;_<s;_++)for(let g=0;g<n;g++){let b=x+_*(n+1)+g,T=b+n+1;p>0?h.push(b,b+1,T,b+1,T+1,T):h.push(b,T,b+1,b+1,T,T+1)}}let f=new bt;return f.setAttribute("position",new nt(c,3)),l&&f.setAttribute("uv",new nt(d,2)),f.setIndex(h),f.computeVertexNormals(),f}function jo(i,e){let t=[],[n,s,r,a]=[0,1,2,3].map(()=>new F);for(let l=0;l+1<e.length;l++){let[c,h,d]=e[l],[u,f,p]=e[l+1];ii(i,c,h,-1,n),ii(i,c,h,1,s),ii(i,u,f,-1,r),ii(i,u,f,1,a),n.y+=d,s.y+=d,r.y+=p,a.y+=p;for(let x of[n,s,a,n,a,r])t.push(x.x,x.y,x.z)}let o=new bt;return o.setAttribute("position",new nt(t,3)),o.computeVertexNormals(),o}function C_(i){let e=document.createElement("canvas");e.width=2048,e.height=400;let t=e.getContext("2d");if(i){let r=1880*i.height/i.width,a=(400-r)/2;for(let o=0;o<16;o++)t.drawImage(i,84+Math.cos(o/16*6.283)*4.5,a+Math.sin(o/16*6.283)*4.5,1880,r);t.globalCompositeOperation="source-in",t.fillStyle="#eef2f5",t.fillRect(0,0,2048,400)}let n=new ir(e);return n.anisotropy=8,n}var R_=`{float y=vLoc.y,w=fwidth(y)*.7+.002;vec3 navy=alb;
  alb=mix(vec3(.22,.045,.032),navy,smoothstep(.17-w,.17+w,y));alb=mix(alb,vec3(.72,.75,.78),smoothstep(.17-w,.17+w,y)*smoothstep(.205+w,.205-w,y));
  float f=smoothstep(.05,.012,fwidth(vLoc.x)),sx=abs(fract(vLoc.x*.62)-.5),sy=abs(fract(y*2.1)-.5);alb*=1.-f*.10*max(smoothstep(.492,.499,sx),smoothstep(.485,.497,sy));gl*=mix(.35,1.,smoothstep(.1,.24,y));}`,I_=`{vec2 q=vec2(vLoc.z,vLoc.y)*vec2(6.2,4.35);if(abs(N.x)<.6)q=vec2(vLoc.x*5.2,q.y);
  if(vLoc.y>1.95&&vLoc.y<BRUG&&abs(N.y)<.4){vec2 f=fract(q),fw=fwidth(q);float pn=smoothstep(.24-fw.x,.24+fw.x,f.x)*smoothstep(.76+fw.x,.76-fw.x,f.x)*smoothstep(.34-fw.y,.34+fw.y,f.y)*smoothstep(.72+fw.y,.72-fw.y,f.y);
    float on=step(.42,h21(floor(q)+7.));alb=mix(alb,vec3(.02,.03,.045),pn);gl=mix(gl,1.4,pn);ro=mix(ro,.1,pn);emi+=vec3(1.,.72,.40)*pn*on*(.05+uNight*1.5);
    alb*=1.-.22*smoothstep(.93,.985,f.y);}}`,P_=`{vec3 h=vec3(.395,.0835,.0815);vec3 q=vLoc/h;float px=fwidth(vLoc.x)+fwidth(vLoc.y)+fwidth(vLoc.z),nb=smoothstep(.022,.006,px);
  float ex=smoothstep(.985,.955,abs(q.x)),ey=smoothstep(.97,.86,abs(q.y)),ez=smoothstep(.97,.86,abs(q.z));vec3 A=abs(vLN);
  float in1=A.z>.5?ex*ey:A.x>.5?ey*ez:ex*ez;alb*=mix(.58,1.,mix(.86,in1,smoothstep(.05,.012,px)));
  if(nb>.01&&A.x<.5){float c=cos(vLoc.x*132.);N=normalize(N+vWX*c*.42*nb*in1);alb*=1.-.16*nb*in1*(c*.5+.5);}
  if(A.x>.5){float b=smoothstep(.03,.0,abs(abs(q.z)-.45)-.03)+smoothstep(.04,.0,abs(q.z));alb*=1.-.30*b*nb*ey;}
  alb*=.92+.16*h21(vec2(vCol.x*9.+vCol.y,vCol.z*5.));}`;function td(i){let e=new ln,t=T_,n=t.deck,s=R=>(R.castShadow=R.receiveShadow=!0,e.add(R),R),r=new Vn;r.add(Bc(t,0,1,130,16),"#16264a").add(jo(t,Array.from({length:9},(R,O)=>[0,O/8,0])),"#16264a"),s(r.mesh(An({side:Yt,gloss:1,rough:.22,dent:.05,albedo:R_,key:"romp"}))),s(new Ct(Bc(t,.53,.895,40,6,.6,.815,.014,!0),An({vertexColors:!1,map:C_(i),transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2,gloss:.6,rough:.35,key:"naam"}))).castShadow=!1;let a=new Vn,o="#cfd6db",l=new F,c=new F;a.add(jo(t,Array.from({length:61},(R,O)=>[O/60,1,-.05])),"#39434f");for(let R of[1,-1])for(let O=0;O<96;O++){ii(t,O/96,1,R,l),ii(t,(O+1)/96,1,R,c);let W=R*.03,H=O>80?.2:.13;a.beam(l.x,l.y+.005,l.z-W,c.x,c.y+.005,c.z-W,.035,"#dfe4e8"),O>80?(a.beam(l.x,l.y+.09,l.z-W,c.x,c.y+.09,c.z-W,.02,"#1c2c50"),a.beam(l.x,l.y+H,l.z-W,c.x,c.y+H,c.z-W,.016,o)):(a.beam(l.x,l.y+H,l.z-W,c.x,c.y+H,c.z-W,.012,o),O%2&&a.box(.012,H,.012,o,l.x,l.y,l.z-W))}let h=n+.3;a.box(.05,.42,2.35,"#c3ccd4",8.65,n+.1,0).cyl(.045,.022,1.75,"#e6eaed",9.75,h,0,10).box(.025,.025,.5,"#e6eaed",9.75,h+1.2,0).box(.12,.05,.16,"#e6eaed",9.75,h+1.05,0);for(let R of[1,-1])a.cyl(.075,.075,.34,"#2b3645",9.35,h-.02,R*.28,12).box(.24,.12,.2,"#6b7785",9.12,h-.06,R*.3).cyl(.03,.03,.13,"#2b3645",8.9,n+.06,R*.72,8).cyl(.03,.03,.13,"#2b3645",-10.6,n-.02,R*1.1,8);let d=3.55,u=-6.15,f=[];for(let R=-10.25;R<8.3;R+=.865)Math.abs(R-d)>.72&&Math.abs(R-u)>.8&&f.push(R);let p=.163,x=.167,_=n+.15,g=Wi(23),b=[],T=R=>{let O=Nr((R+t.L/2)/(t.L-t.rake));return ii(t,O,1,1,l),l.z};f.forEach((R,O)=>{let W=Math.min(18,Math.floor((Math.min(T(R+.42),T(R-.42))-.06)*2/p)),H=R>d,$=H?Math.round(Uc(7.4,4.4,(R-d)/5)):R<u?7:8-(Math.abs(O-9)>4?1:0),V=Array.from({length:W},(le,Le)=>$-(Math.floor(Wi(O*7+(Le/4|0))()*2.3)===2?1:0)-(g()<.05?1:0)),K=f[O-1]===void 0||R-f[O-1]>1,re=f[O+1]===void 0||f[O+1]-R>1;for(let le=0;le<W;le++)for(let Le=0;Le<V[le];Le++)(K||re||Le>V[le]-3||le<2||le>W-3||Le>=Math.min(V[le-1]??0,V[le+1]??0)-1)&&b.push([R,_+(Le+.5)*x,(le-(W-1)/2)*p,O,le,Le]);if(a.box(.8,.1,W*p,"#2b3440",R,n-.03,0),!re){let le=R+.4325;for(let Le of[.52,1.02])a.box(.022,.022,W*p,"#8e9aa6",le,n+Le,0);for(let Le=0;Le<=6;Le++)a.box(.018,1.04,.018,"#8e9aa6",le,n,(Le/6-.5)*W*p)}});let A=["#1b3358","#1b3358","#1b3358","#284f7c","#284f7c","#284f7c","#3d6c97","#cfd6db","#cfd6db","#e6eaec","#8492a0","#5a6673","#242e3b","#242e3b","#242e3b","#8f3226","#8f3226","#b98d4e"],w=new er(new Vn().box(.79,.167,.163,"#fff",0,-.0835,0).geo(),An({gloss:.45,rough:.42,albedo:P_,key:"kist",vhead:"varying vec3 vLN,vWX,vCol;",norm:"vLN=normal;vWX=mat3(modelMatrix)*vec3(1.,0.,0.);",vert:`
#ifdef USE_INSTANCING_COLOR
vCol=instanceColor;
#else
vCol=vec3(1.);
#endif
`,head:"varying vec3 vLN,vWX,vCol;"}),b.length),S=new ot;b.forEach(([R,O,W,H,$,V],K)=>{w.setMatrixAt(K,S.makeTranslation(R,O,W));let re=g()<.62?Wi(H*131+($/5|0)*17+(V/3|0)*5)():g();w.setColorAt(K,new Ze(A[Math.floor(re*A.length)]))}),s(w),w.frustumCulled=!1;let m=new Vn,y="#e8ecee",P=4.35;m.box(.6,P-n,2.86,y,d,n,0).box(.74,.035,3,"#d5dbdf",d,n+.95,0).box(.36,.9,2.5,y,d-.42,n,0);for(let R=n+1.4;R<P-.1;R+=.46)m.box(.66,.022,2.92,"#cfd6da",d,R,0);s(m.mesh(An({gloss:.5,rough:.4,albedo:I_.replace("BRUG",(P-.12).toFixed(2)),key:"huis"}))),a.box(.7,.05,3.5,y,d+.03,P,0).box(.86,.06,3.62,y,d+.05,P+.37,0).box(.5,.1,1.1,y,d-.08,P+.43,0);for(let R of[1,-1])a.box(.5,.035,.3,y,d-.05,P-.28,R*1.55).beam(d,P-.6,R*1.42,d,P,R*1.72,.04,y);a.cyl(.035,.02,1,y,d-.1,P+.5,0,8).box(.05,.04,.62,y,d-.1,P+.98,0).box(.05,.03,.36,y,d-.1,P+1.24,0).box(.05,.05,.5,"#27313d",d+.1,P+.64,0).cyl(.008,.008,.7,y,d-.25,P+.5,.9,5).cyl(.008,.008,.55,y,d-.25,P+.5,-.9,5);for(let[R,O]of[[.62,.13],[-.62,.13],[1.15,.085]])a.add(new Ui(O,16,12),"#f2f4f5",d-.05,P+.43+O,R);a.box(.86,2.15,1.7,y,u,n,0).box(.92,.03,1.78,"#cfd6da",u,n+2.15,0).box(.62,.85,1,"#16264a",u-.02,n+2.18,0).box(.63,.16,1.01,"#a63c28",u-.02,n+2.62,0).box(.86,1.4,2.7,y,u,n,0);for(let R=0;R<4;R++)a.cyl(.05,.05,.2,"#11161d",u-.18+R%2*.3,n+3.02,R<2?.2:-.2,10);for(let R of[1,-1])a.add(new ar(.1,.34,6,12).rotateZ(Math.PI/2),"#d2572c",u-.02,n+1,R*1.5);a.box(.6,.02,.5,"#8e9aa6",u,n+.84,1.5).box(.6,.02,.5,"#8e9aa6",u,n+.84,-1.5),s(a.mesh(An({gloss:.45,rough:.42,key:"los"})));let C=new Vn;C.box(.72,.32,3.4,"#0b1420",d+.04,P+.05,0);let N=An({gloss:2.2,rough:.08,own:{uLit:{value:1}},head:"uniform float uLit;",albedo:"{float s=abs(N.x)>.5?vLoc.z:vLoc.x;float f=abs(fract(s*5.)-.5);alb=mix(alb,vec3(.55),smoothstep(.455,.475,f));emi+=vec3(1.,.70,.38)*uNight*.55*smoothstep(.45,.40,f)*(.4+.6*vn(vec2(s*2.,3.)));}",key:"glas"});s(C.mesh(N));let B=[[9.75,h+1.8,0,"#fff4dc",1.5],[d-.1,P+1.52,0,"#fff4dc",1.7],[d-.1,P+1.26,.18,"#ff5a3c",.7,1],[d,P+.2,1.78,"#38e08a",.8],[d,P+.2,-1.78,"#ff4b38",.8],[-11,n+.25,0,"#fff4dc",.9]];for(let R of[d+.4,u+.5,u-.5])for(let O of[-1.1,0,1.1])B.push([R,R>0?P-.1:n+2,O,"#ffd9a0",.8]);for(let R=0;R<9;R++)for(let O of[1,-1])ii(t,.06+R*.098,1,O,l),B.push([l.x,l.y+.1,l.z*.985,"#ffc98a",.42]);let L=Fc(B,.12);return e.add(L),e.userData.lamps=L,e}function nd(){let i=new ln,e=w_,t=new Vn;t.add(Bc(e,0,1,40,8),"#c4472e").add(jo(e,[[0,0,0],[0,.5,0],[0,1,0]]),"#c4472e");let n=t.mesh(An({side:Yt,gloss:1,rough:.2,key:"romp2",albedo:"alb=mix(vec3(.012,.02,.05),alb,smoothstep(.055,.07,vLoc.y));"})),s=new Vn;s.add(jo(e,Array.from({length:13},(r,a)=>[a/12,1,-.02])),"#3a4552").box(1,.16,.56,"#eef1f3",-.1,.3,0).box(.62,.2,.5,"#0d1622",0,.46,0).box(.7,.03,.56,"#eef1f3",-.02,.66,0).cyl(.012,.008,.5,"#eef1f3",-.2,.69,0,6).box(.02,.015,.22,"#eef1f3",-.2,.98,0);for(let r of[1,-1])s.beam(-1.1,.46,r*.33,.9,.52,r*.2,.012,"#dfe4e8");return i.add(n,s.mesh(An({gloss:.9,rough:.25,key:"los"})),Fc([[-.2,1.2,0,"#fff4dc",.7],[.35,.55,0,"#ffd9a0",.5],[-.2,1.05,.1,"#ff5a3c",.4,1]],.3)),n.castShadow=!0,i}var si={land:{can:{q:.04,d:[["m]Meu<XL@`;KRi;Bb;L^;y;t;<c<x<_;t;u;CG[;^;BUk;<w;\\;c<"],["]tLcx;h;h;n;\\;d<t;Nf>;h;HVx;^<D^;>l=LM;p;g;F[;Qg<c<_;m;l;c;w;IIBYi;XCm;g<_;AH[;V?Os;MOW<@q;a<SN[<\\;@FPJ[;c<CGw;t;="],["kpLa\\=De;WIIq;UU[;s;QCFa;KOPWSOPKCw>Ae=BEGc<Uq;>c;Uu;Js;Ms;o;>a;AATK?a;l;OCi<JL[<c;o>>QQq;\\;c;o;Sa;FYe;GD[;_;fU]j;`;XZ;Jl;h;Ll;Vj;j;x;\\;Z;f;Rd;t;@OUYBGPDIUZ;QVJRMn;RLYTh;a;Xf;:f;Bb;QVH:ITJ^<CPFTI`;:`;TRCBNIHu=Ja<Km;RY=g<\\;f;^;Ne;d<?NKt;TE^;d;Y^;K`<;`;>:Z;v;OLMp;?MG?SRMHJVZ<BZ=Tv;f;`;PA;];RWB@\\;MGEb;A@DIr;JNc;\\;@Ht;Lb;IXa;d<Rb;N`;\\;b;r;XRd<^;n;p;r;^;Z=f;CQn;Db<t;`;d<INo;G];LALUJPN^<Z;j;L`=Td<<T=RBl<MXp;h;FHn;RQf;r<WJOEn<d>Uw;>c;F?^;XS[=<QMe;PU<Q`;<l<E>Ot;UCOg;JKTUAKD_;EGVg;=YYd;k;d<;j=Q`;PBP<h;LTd;RDZ;RBx;Av;x;b;Np;FZ=It;Bv;Pp;GOUBKp;^<b;NTK;Qe;QYFSY@EMc;^;D^;CCSp;JR`;h;AUf;\\<YS`=GXJd;`;=?RP=B^;WBOCW>b;j;?a;XBREDk;Iy;GQLk;VEPDn;g;XWb;SI;;g;KMI`;[;@?Wb;_;G=<Un;IEZ;VSKQm;DU[;ID[=g;[;m;;];T[;V:;SOBUWJe<\\;OZ;HHS[;?:En;i;l;EL^;b;:>P`;XR\\;>Z;A^;j;\\;Z;x;HCNV];@SIGRd;Dc<Z<Z;;j;Td;MDLv;@O`;[;<b;XRd;A`<Z;`;Ti;Jq<T_;R?p<f<Rb<=Rc;;@x;FZ;n<`=v;y;Dq;Z;i;J[<=[;LSn;=MELc;g;Q?q;AI>];\\;@VC\\;:j;Np<ANBUV`;FJTJ?h;BBHi;h;l;:F\\;k;d;SASHZ;n;LA=\\;FPp;f;HP?^<];RQf;[;^;UDSZ;M@a;o;SAYc;UA:JZ<l;^;Z<?H[;EGP[<Wa;[;_;Dk;<CPJJn;P;Z;a=^>u;>[<i;[=s;AFa=I];>\\;P@In<NPFl;n;RLb<Fb<:\\;D:TMh;m;n<Kd;y;b;_;OFRi;AMUQDP\\;W=J\\;MXU=SL]<Uc<E_=i;QOFp;T@COh=j;QTJ<d;Sj;^;p;X@h;I\\;o;Vq;EYBFVTBq;LM\\;Pd;u;a;RXERo;VR^;_;Z;_;t;Ar;m;t=Kv<=f>A^;H`;f;b;An<J[<JUj<<t;d@PZ<@b;Y`<`;Ab>q;r;>p<j;v<R\\=f<v;n<\\@b<b<v;Et;Xg;b;<r<Kp=NZ;:\\;VH`;E\\=@^;^;b<:h;Db<=Z<XVx;r<Q^;XAd<j;f;b;\\;f<;Lh;;l;X;i;Jm;JGb;XRp;F[<];g;Fk;X[<Gk;QS?i;S];e;c>JUEYWKy;o=j<i;v;k;d;a;\\<_=b;]=>m;Ig=W[=_;a<];k;y;g;];Iu;k;<g;p;c=GKBc;R?FQ?k;i;a<FUWEHa;s;D\\;m<Ae;LUi;[;Uy;:k;t;m;j;<f=RJDXKZ;>d;P=Kb<[<H:n<l;TD?f;ROXFV`;FKRDE`;n;h;b<@d;EVZ;\\;INQF`;GV:n;Pb;>XSLy;Pl<E^;j;@^<V?Dl;;h;QAYh;b;>d;k;r;M^;L`;b<A`<e;\\;f;MDM@k<XPDKVj<:i;f;s;^;[;<a;HIl;Z;Se;V_<=s<Gk;JU>c<JO`;RQb;f;QHHDh;FMj;n;ITXLJILd;_;Xl;Uh;XX\\;_;t;X<h;[;;Z<CTh;UXXh;BDn;a;h;`;EVB=Xb;:d;RL\\<a<Nm;?Z=XQP\\<:M\\;^;ALXEJr;DFQ\\;NV=<X\\;RI^=Z;k;d;YHNV=E^<Xi<X:h;n;f;;b;];DL`<NIj;g;RO^;Ad;WHg;x;];HKt;Y;f;PCp;`;[<h;i;j;u<n;e;S>>Ur<Kn;l;@LS`;XTZ;a<`;OPRX=x;v;@h;`;\\<i;d;p;GNTSBf;FBNMr;]<b>_;Dk;XMXg;Pe;`>Wf<_;^<a>t;e;^;YKy<Js;Z;w;>i;Rc;>a;Lk;@w<n;e;Dc;v;Il>g<d;q;^<Sh;Yd=Uj;y<Gk<:TFd;?r<NHF;v;i;^=M^<o;r<c<b;m<d=];Re;j=WF[;n;HZ;e;`;_;n;s;\\;e<p=YX[;t;Y^=[Bb;s;d;Tf<T`;GTu>l=e>l;o>^>];>k;WMU>_<\\<g<Dy<Ti=w<oEm>q<F_;MSi;F];[=i;RW];Kq;i@s=[Bq>UDm<p;s<>GOm<>EMo<Xm<s;WFC[;y;_;i;;a;Ne;Wa<MMq;?[<];G=j<]d=_MCOQH:y;^;=];G\\;[<Yb;U>];[;?a;\\;FEm;c;BMIMq;;s<`;];F_;e;p;c=Yk;[;BC\\<Bq;KEKR[<ORm;C[;a;Ke;Xm;r;U`<Ha<Um;Z;?i;h;]=n;I\\;>BWd;Yu<p;];<c<n<<m<j;IJc;_;Pv;]=[;@B_<?S];c;Lq;Z;:ITVd;@g<X?GM[;>c;VUh;c;JEc<Wo;h;_;LUn;:m;CIw;n=q=t;e;IUQf;c;d;Xq;J_<"],["ixIsa@p;HCFg<<`;FDFCP[;>_;?m;<UCi;Y:Y@IZ<<f<@"],["scJea@ADc;<ABRRU@JRQDq;=KVQ;W[;V_;];=KNQ:>Te;JI[;QTDDYL[;?Em;OHW=WK_;<EGBMM;h;Qn;Fn;K`;=HA^=Ud<Fh;Pd;<MEJAd;F"],["euIox?X>>LMJf;APDBVLIAK\\;G\\;FNH@Va;d<KFi<Fg;Ma;<SE=Eo;Le<:[;Ju;Bu;:];?g;Kc;e;NCx;;`;?f<FN;`;Kq<=OKUDq;AAO^;OW:?EKTME?Vg;>CMM;KFSKKQ_;A[;I;G`;Id<Jr;=LA[<;]<KBKd;<Z<F^;:w<MMGBKZ;Ap<T=Am;KPOd;<Z;BPFL`;h;>XHl;l;ID`;FDXHFd;BZ=TJSq;[;=CZ;?>EKK];Q<CZ;Cd;Q^;;RJEF<TP\\;MF"],["qfJsk?j<<@KTM\\;@j;Tp;b;ENi;TJF^;K@JZ;Mj;E<GOO=Qj;Ft;p;@PNLJx=NPj;O@CQg;Gw>RG;MP@d;VHCZ;Lh;^;Tb;>v;Rv<Rn;?b;KZ;b;^<x;l;BQNTt;h;T@>R\\;:FP;p;O>OUGPe;WYL?VQ=YSC@VZ;?j;LOb;KR:FJCNNHA\\;q<Ri;;_<WMBc;IDSi<QMC?a;MA];b;_;Tg<;o;Po<Bk=Aq>QS]<Bw;i;S_=U[<e;Wg<Fg;j;:Z?Jp>l;l<>YYc<g;g;Qo<Au<IQGm;Ce;Ic;s;=Gd;Kv=;d;>=Il;FIIy<Ac<CYK@G`;Ek;C[;K?GH[;\\;OZ;?EY\\;Qh<Qp;At>EZ;P:\\;EX"],["mpJ]v?PAL@;Tn;Kd;Bl;Xb<n<VV;Vk<Bk<Hu=Pi;b;YDY=g;p<MH_<:KIa;Lu;DK?IU=_;Kk;g<g<_;IHOf;[;`;GLa;V:CUj;a;VA\\;UQ_;C[<t<Jv;JZ<DXFh;d;`;VTD"],["geGur@\\<IN;`=QOHy<b;Z<K\\=c;V=PGT<PCXC>B^;<AFh;Mx;IL@;@i;`;i<f;s;Va;DGF_<RGJc=j;R=t>y;v;K;@];Ti;VQJu;^;k;Z;c;^;MFU<];;^;J=>i=b;X=h;GN;CF];LL>IF];JW@_<:g;>YDh<?LB=L[;@a=Xa;:o;>b;>HB^;>\\;;b;C:Ng;Fg;;[=Pg<Dj;B`<K`;?Z;Bh;=j;B?FMH]=Nx;>P@OJIXq;Lq<H=FBd;GHSHk<Jg;>s;GM:TJk;FJDj;GZ;:VBRAb;:HVX<Z;KRH<FKVi<j;k<VM;BUSEg;>IE];CRZ;i<F];<SU:d;u;F_;;YCSMGXi;ACK:Vw;:Ck;AL@Xa<A>e;f<a;d=GKIO=SKOU>A^;EZ;=t;Hf;\\;v;B^<Ep;g;DWg;j;OHk;:QDW?;SMMx;];M=@];IVQPo;DLY[;NYDe;=<Wf;e;f<GXAt<:d;>LCr;AREc;De;:a<>UGN=h;>e;Iw;a;S?_;;SEGULOf<:b<=P:v<T^;Jr;@^;;PCs;>s;OYAe;MTE^=Kv;ITIh<Q\\=Qg=F?ENGp<a;]<Ni;R];FEN];Lq;Lo<N[;<b;Qe<Fc;NO@s;>U=[;>QAPGZ<Q`;An<G>=o<Fc<DUF_<Z;S<i<EOCr;C\\<;t;Af;Ep;Mu;Dg;Hc;@c=@i;>MEj;CU=FA\\;Cn<Aq;:Y<o<JI?h;Gk;=e;BQ?VGj;A`<?n;Gv;=b;BRA`<>Z;=K?k<?;;n;Cp;K^;>l;:^;FT>N=U?@?`>BT;j;@g;Cq<=[;=WCj;EU?\\;?j;:QCZ;?`;:l<A]<;O?v;Cd;;r;Ah<@V@TCq<EG=p<Kl<Ed<@b;=m;?@AXEl;Er;<K=Z;Gp;G"],["utH[q?@R?RYBm;;e;Qc;?k;];^;c;\\;Of;Ef;@j;^;LX"],["wcIsl?v;`;r=ITBHVEFY@PRa;Hm;d;@DZ;G^;B@PPJ?Ph;A@\\;UTHLGTD\\;S@OLW@g;AAYEFJr;_;N_;Ga;[<u;_<WEKO_;;IUWOMYHWNCX>`;n;NBh;?DWP>ESK?BI^;DMOi;@a;UFOT;Z;T?MMG<OZ;=^;FII"],["g]Hs]>T_;Z;HLTZ<JLRp;Z;t;NX`;Jp;MPn;GZ;@HGr;t;w;\\<s<W_;=Gc;o;E=Sg;RCj;k;j;Sr;WRi;JU]=CC_<HQLY;:QRa;r;g;Ik<Fm<<g<Dq;Z;c;XPJXEP"],["u]Iqw?;PDLAh;MD\\;J<^;OGIF:PFNSE@Ng;>w;CIBc;?GYP:a;M<AZ;?n;QV=m;:w<>K=g<>IGZ<Yj;PIUQOTIc;GPK^;BLR`<j;R:UQb;;u;KZ;?i;IIE`;Il;>\\;RN:AMPC"],["]iIwc@Z;HJL?HBFHGh;=f;RADH@\\;;THTNKJ@Jb;TBJEJq;>c;IUa;m;Gm;=AIy;;K@S=UGGON?Z<JHCW?h;?e;AAANAKEg;JC?LICAc;=:IHI^;@f<@"],["]qHih@b;V`;J>Dl;B^;=D@;PRDd;>UG;G\\;?X>>NKDj;>HJK\\;d;AZ;<FHPId;VGHo;Ju;Va;VI=AQDGMB?`;JHCBWGC<DPETO;y;g;;@b;h;e;I];:PJK>q<Co;M;Ct;As;?];;SKZ;;k;EIGt;Id;=BEj<Au;;_;Cc<L:CY;g;Dc;I@Ef<GB?u;@g;?_;SEQ\\<Dd<@>Ko;@GCK:WCLA^;>_;O<GT;Z;@PFx;<c;AEEi;CJIN=X<f;?Z;<=Ek;=;Ar;;v;B"],["evHcy?\\;<d;N:FQX`;Ol;:^;Ah;<VDBJo;?;Bb;<h=JAJy;@[<C;Db;F\\;<n;TPJWTT;TJ>QN=VL\\;EHHNMZ;Jx;DAIf<QT=h;Sn;>f<Kb<>FFj;=JFCBh;:FN?Jk;VR@PATF_;LWAJH?Z;]<Fc;Lk<?IK:K[;AJLKZ;s;Fg;C;Fy;Bq;?>Dk;<K>u;:CIHUG?OPAGMB<Hg;Jo;Cc;K:HU:YOI];BEMG?OTa;ASy;_<a;De<=_;<EGc;KVEO:y;S\\;?UI>AZ<Cl;D"],["aZIs_@f;>^;DBFWHTHCHy;F]<@?IOAIGl;=u;GUS=CL=GK@Ed;>^<J"],["[tH[m?l;JNHf;Cb;>p;NGVUTk;h<_;d;O@a<G[<@\\;JHJ<PSVG^;q<;=g<Me;:i>LAd;JKO=Ul;Kl;:"],["a_Igv>J=VXj;Z;Z;`<PPT<[;Hw;h;k;Ia;;w;a;=Ke;;k;KAODIh;;b;U=c;XH?e;b;IXR"],["usDyTVC?t;b;WJk;YHVs<LNh;AN`;i;r<YRe<XWOOe;=k;F[;Fm=Po;NAVn;Dv="],["ejEqHQDSMG]<k;Cg<wB]<a;[<j;YAAYS;s;p?@t;Gf;Dd<];p<BTKb;KEa;NEZ<]Gp<`>o=>g;Rq<j;i;Pc;Z<c<f<e;l<i<h<y?@[;f;g<d<y<`<_<`=o<h;Yf<[;p<Ap<\\;HPa;>d;P>t;WRAXi;x;U@y;Kq;d;Z=NNXR=l;k;f;H=j<];`<Z<A:`;^;`;l;l<n<AC\\;r;NRC\\;Jf<O:P^;?l;a<NVl;Cf;d;KPv;;u;l;]=`=q<d<c;>LTSNa;OYp;JNUn;M^<k;t;>Tm;FYc;[;>U[<:k;Lk;^;m;M>f<_=x;u;B^;\\<u;h;Sw<Na=`;j;o=[;JUl;[<n<];^;W:[;h;o;P"],["[lDq_<;^;g;Z;Z;JLZ;SbA@\\<HVVk<<_;PTNSj;G<P_;v;P;Ap;TSRDl;YLt;POb;i<N`;FS\\;Mj;BP\\;KZ<M\\;x;;<\\;Q^;r;_;d;u;Fp;_;x;JJEh<RRLCDk<b;e;<d=R^;Fi<\\;`;B^=Lt;=b;S;];R[;u<Yr<K??m=e;]<[;C=l=[;HIn=o;Z;S=<[;^;];Fa<Va;[<B>\\;m;JOs;WL;Vi<p;w=Ri;Lq<r;k;i;<Yl;i=R[;]=^;P];T<:i=^;E>];U>EQFa;X:Y];;[AFSAi;Fy;t;s<h;>"],["wcHo]?^;C`;Md;;NRDo<=Me;=q;g;f;e;R:p;Rc;_;JGq;;QY;WTQh<N;?o<S?CX_;f;Oj;<CGFCh<Yn;?d;DRj;h;R>XVTy;h<Z;UF>M`;NHKFDPXe;NE<WNCFJPEVJ>^;`;PUYBc;h;>Z;FHAw;GKOBIr;Wn;?r;H`;?Z;DT^;Yt;j;a;l;<<Z;a;TJ@=h;CZ;LO@c;FKd;QD@Ut;Z;];l;d;Ga;RWTB^;?b;>^;P@JITU@m;t;T=J];NCh;<TUHH:`;IRa;VMTL:DSL><\\<Lm<T[;f;UP@d;At;HJLW^;[;Jm;j;H>h;_;`;EEd;R<Z;e<P:l;Z;NR>Ry;DQVO@c;\\;r;Sd;Bp;Gx;J;Tq;Fa;=m;NQXd;Uv;D:h;_;;YHk;>d;Bf;?Z;Tj=EMVNJ<VJYXOBl<Rm;>N`;E@^;F];NSH@=b;VKn;TV<ILHRs;J\\;Bd;GHSp;D?f;Sh;p;c;l;?HYH:f<h;ER_;EKFj;FHNMNy;<LF?Nt;Lm;JXZ;Ed;e;D];UDTKFX<Rv<Ab;[;SMJQI?c;At;[<i;c;u;\\;g;L[<IFKh;ONe;HIMo;Ga;e;c;NHF=Tq;MR^;r;XSVS;]<];OHn;F<Td;N@b;TOj;TGNt;b;Tf;AWh;FBRJ];`<XGRd;@=VYFR>T\\;f;E=RN=TZ;EDVf<G@];k;a;Yd;f<;Hj;l;:Fa;<Rd;CF[<_;A@g;SEN[;a;D\\;u;Uo<y;Xp;m<_;_;HZ=l<h;>:LV>r;^;^;Dl;j;Z;DARL\\;IHw=Qu<@c<Is;o;S=a;Hc=Wa;Oc;_;f;S[;Ye;DA[;OLMWq<[<B[;q;FEVCW];=IUQFZ;`;[;Tc;AM@:TYBk;^;m;:i;Cc;c;;w;JUd;WEQBQh<>x;JZ;V;RJH<Ye;a;>Ej;=BIt;IDMv;EUi;UIe;c;j<m=NGDu;Z;SBQg;[<s;_<SQ;KSLQM=g;Q<JN_;@o;w;MJO=EHs;h;I:?o;j;ENSGSo;EIc;GR[;CLKGGg;@S[<a;BWKc;];KR<L\\;BLb;_;Z;Q>i;Ee<Ae;@`;HRN<Pq;Ye;PW:o;Mq;Hq;=YCc;;UHe;IUc;e;<DH[;:YHc;W];EWa;Ok;f<<n;Hp;Cs;[;y<Cu;YIe<V[;EA=Y^;y;@c;b;o;b<m;`<Mv;?Z<<FJk;b;W\\;];x;;LVh;<p;F^;JNn<Z<WRa;F"],["a]E]h;i;Ne=<c<Im;c;g<GX[;f=?t;@p>h;"],["k_EuTDSh<Bn=m;PBi;\\<Hh;g;B_;i;OZ;k;:SWg;BAUa;?=UVc<@x;"],["qsGqp==v;_;p;a;d;];;WLQu;f;s<`;>RI"],["kfGgr>h;BRv=K\\;WPe<NU:_;a<>WXc<VO"],["ctGkl?v<Gn<HNNL>LNRBNXOFg=@];Bs;TU@];GQo;[;;KI?o;XA"],["spIai?MGY_;?Km;];VUn<<V@Z;T:b;MT"]]},usa:{q:.04,d:[["a_Oyn@Xh;f;LBXERLv;b;p;UD[;];k;BFSEc;BKGu;k;QEK@W`;Q"],["obOgu?L`;Y^;GZ;g;UEDQk;Iq;Bk;f;d;l;<"],["[mNcm>b;VOZ;DRYB_;c;:d;y;Kg;>c;TYIh;AMq;W`;=];Ny;d;Qn;NIv;Z;i;J><_;TD?V\\;DVSJZ;"],["kpLa\\=SVQp<a;f;s;\\;SMDe<d;G?IRc<:u;LGu<Bk;r;Ag;f<[<E[<:g<KM:m;e;i;LWNa<Xf;Ms;DWQ@Ao;Ja;M<Wi;;c=Xm=Y\\;_;r?U;Ec;WCL[;<g;Hm;Yj;Ii;W_;=\\;\\;l<=j;c;CMDs;e=Cq<Ic;w;]=Qm;b;GF];PHOl;Z;];Ei;i;Jc;<o;];[;q;RUa;>[<[<YOm<WWK>a;QOC[;^;];k;DOA[;e;`;I_;U>GWEPEEUX];k;>a;E?O_;::Mj;Us;@YPO=F\\;[;L^;J;LU>S^;a;L_;KWs;o;f;@WURm;@YO]<Z;GQu;I?URG`<@b;Ke;=QU<K\\;Sl;Kd;];Te;h=>J\\;b;R`;f;Wk;Io;Z<G@Gi;Hg;Q?I]<@i;Ca;V]<@GNm;>QWBr;YNg;I:V[;C@G[<L];<YV`;h<?Pi;Jo;:u;b;c;=a;Om;HY?];HOC]<<=Nk;PECw;<IEc;HMOMHm;KQB<b;];@DSe;Lo<S];NT[;a;I]<<];QY<YU\\;[;Y;SLw;H[;?Dg;];TY?=];OPQCb;Yd;J`>QZ<@r;JPVQBp;x;<g;x;Wf<;t;Jr;?HTVYx;Kj<:LT:];f<_<^;HIULWp<QZ<c;u;N]=OOKFg;RKTTGa;m;@WPYj;MQFs;<k;Y;=[<u;=a;IWD_;MQYn;BTa;Lq;r;Yl;m=<Ud<c;y<T?\\;QH]<Oq;c;De;>k<Ge;HCIUr<EJv;UFn;<=d;f;;Oi;XJ;OY;YW_;y;`;<Mm;U<N];:WN=MQJQZ;L@YXNT_;r<KVTb;k;d;MRJ:Mh;BJ\\;@f;THr;<t;IFXp;`;v;?JCb;c<>];GOJAb;PXU=_;[;<KMg;?k<>HSW=Is;a;];q;My;[==c;Z;O;y;RTd;<u;w<Kq;@Kh;LR;RNf;=j;LR`;J>?Uh;<VNr;Jn;d;a<\\;@b;p;h;FRn;h;n;CJ`;FSK[;QEFM@g;GOFWPB<d;O`;DZ;^;XH^;\\;LJOUk;i;GEi;FG`;CGW]<s;Sa;:QVg<Q]>Mi;:[;Qc;\\;Jt;];DE`;f;j<v;b;Fn<?r;[;^>G;JS?h<b;n<DBF];RBL^;SAWb<BCNP@Z<h;f<Bl;AV>EJ^;\\<S>UA@TTBh;ANb;K@Vd;T<j;Td;d;DPWDBVVLO@d;b;h;FDPd;J`;VZ;`;>RL>Rh;`;\\;RFv;f;Vl;`;VN:t<b;VZ;Hd;\\;b;DVVLeU^j;\\;`;HCZ;f;b;Ep;T[;d;Rr;=Rd;p>K\\<j<IPDb;k;L@BSb;Bp;=Nt;It;Vv;=d;Vr;Hd<AFBf=Dx>OLTPOXLPEb;RD\\;t;VVJr;XJ"],["itOcv>Sh;[;:a;_;c<AIMP[;^<ERJn;D"],["mtL][=g;f;KQDSo;Z;Hm;\\;ORg;h;A@^<"],["ywLgg=TL>RYf;Cm;;j;KT_;KN[<Co;J?"],["u[Msk=Ox=k;^=CU>e;TOYk;Z;YCo;STS<Z;q;x;K"],["qxL[p=b;R:j<EP<o<IX@b<Oh;k<V>[;`;i;=];Vq<Bm;"],["m[M[r=>RIV`;ETXKf;[;<RJKh;];u;E=Wb;KI@k;Mg<h;Y"],["gZMsc=\\;NCj;T\\;B`;@p<Q_;N\\=[;h<QD?m;IEBa;QD=c<L:Ba;QIOm;VDTG;Ua;<\\;W"],["eZMgg=Bj;KBi;l<W;Xy;Nq<Z;?"],["qiN]o>H=Jb;UJ_;W_;FKCOa;v;CHJDS"],["ggPuy>a;Ci;Dg<K^=QVJ^;Q\\;L>T"],["eaPwx>\\;><Pw;BNN_<=c;Ok;CIYp<T\\;ITNI];\\;MZ;R"],["[sSri;_;e;`;m;Pe<^<GZ;e;t;r=Cp;F^<y;<g;M"],["isSjU>d;[<s;Dw;v;N"],["]iFm@^Go<Fy;b;MLFLa;AS^;o<Cc<He;?s;t;o?T<BZ;Z;B\\<i;^<b;h<xBl;DH^<TNRCLv;N@Kb;Q<W`;S<Kj;GMe;B<p;c;A=k;M^;>d<w;x;COCn;SGQT>XU^<I\\<;p;b;^;UPKn;j;Fl;l<\\;B^;WJXw;TWTI];m;x;g;q;:t<[=d;u<Nk<d<c<b=>\\;\\;?FRA`>Oh<ORI^<OH:c;];A[<k;<[<K^;b;b<Bb;d;n;\\;x;W`=M\\=Sj;Ax;GO>i<Pc<W:Ki<ONSGIi;`;Ag;UFMO_<d;g<W=:Va;n;:v;Fr<PZ;a;Ed;\\;=N]<GOWe;Lb;<TXt;Hj;\\;=j;R\\<m;Jl;X?^;o;c;L^;b;Tv;Gv;d>e;o<:b;Vv;e;I>V];DOVYMB`;^=MBv;Bg;Z;?Bn;k;b<k;;COWP];:f<VW\\<m;U\\;\\;^<GJDk;r;w;Dm<b=Ih<c<Jy;l;_;d<Aj;i=b>]<l;u;f=WLG^>OL?^<`<x@h<n>f<h=?\\<Aa<g;e;Tf<p=dAPPVb==l>On=w;f;[<F;_;s;]=[<Q];s<[;OE]<_;BW_;e;u<\\;]<YQCn;[;QLa>?m<QYy<e<e<u<w;Ye;FC\\;]<Z;o<TAa;a<q;q=c;u=N^;O=UUBKd;m<Ha;m<K`<w<@];C]<Je;b;e=e;Wn;b;Pb<YE^;`;LZ;UBh;u;f;^;d;p<d;Ob;];Cs<g<W@?n;KJWa;[;@UXu<YP?Wa;YCSa;_;Kw;t;]<Ao<a;q<:c;CDV];<i=n;`;Uc;:Be;i;DP`<e;d;Sd;]=Z<_>M\\;p;]<h;w;FPFSf;g;@P^;Kn;SNc;YF^;^;FIr;H`=h;h=_;Je<a;m<Kg>i<I]<Yu;=c=_;c;_;_<g;w;;];g;u=y<[>c;a;Y<m<Uk<b;_;p<]<`;_>[=s;_<M]<>Y[;i=i<m<_<[=KGa;c<uBk;Kx<cHm<aKwEV_;]Fu;EYHq;Ek<_<k=k;M:u;i;Ge;YC];a;i;[>m;KU\\;_=S_;DWe;g=e;a>Dk;XS:i;_;QKo;Ns=f;l<Ei=XA`<P_;YO@e;QQr;e;[<<s<KSYw<H]=Ri;<o;Y]=Fm;\\<o<`;i<@s<L_;A];Ty<;m;Z<[=l;w;t<q@b<w>Jo;X[<n;BIQk;EVy;:`;Pc;Em;b;AUS<m<Do;Eu;R]=b<d<h=t;\\;;=r;SFw;v;d=c<Q`;Qr<UM_;Z;l;Jj;[;Tw<Z;YMq;L=Mk;R;Fo;G=:m;^d=`M>i<^;H@\\<Nr;b<Nf;Xb;Mj;<Z<`;D\\;XEn<t;p<WFNn<=HPt<=n<o;VC\\Br>j@t=Lr;X^;j;Q^;\\=j;ENTE`;n>r<x<pESj=CZ=[<h<=`<NVl;X^;=p>]>f>k;v>k=HSS_;Se<t;c;\\Ba;Z;]=\\;s;Z;Wf<o="],["kZFZLl<Yo;j;g=d<y<`;OEJ];`;];"]]},mex:{q:.04,d:[["ioLn\\<^Fv;U`;bKxEdHn<Lw<vBl;b;d<LH`<\\=j<n<\\;j==Z;N^<t;`<`>\\=^<_;`;o<l<a;n<VZ;;d;b;Z=\\>h;v=<^;h;x;`;`<`;d;>d=Z;v;J^<h>j<n<Lf<b;`;IKh<s;l=];Z>Wx@;d<QZ<Ft=Jr<Pf;Z<\\?p=x>Tf=r;v;Xx;t=Hb<b;j;`<^<;v=g;\\>?\\;Uh>M\\;l;n;<l;[;Yo;t<m;d;c;Be<\\;_;<[>Ru<^=q;h?[;f<[;x;E`?VN_;v;`;Fp;Gr;w;j<e;n<Db;i;r;n;Bc;^<XAc;f?I^;c;k;<w;WRKl;e;Bk;\\=y;<=X]E@:l=k<:p<f<n;Z;J`;f;R=x;[B>q<n>Pj;Yb=m=o=s@o?q<i;EDn<f;u<];_;=g;e;QVh;D_<B[<`;q>l;u;@s;Ka<a;i=Kc<o;c<Qe;i;m?k;w;g;u>_<c>a=c;s;[?g;a>_<g<g=q<[<w<q;Sq;s;u<Qo<l<UA_;WAt;w;Jc<_;YWi<F_<Ky;w<]>Oq;e<[>c=i=b;X@Sc<a;Yi<Z;?i=_=;Qe;>\\;i;u;NU[;>y;l;i;=k;Wc;g;AKk<o;UUa;Ca<Pc;y;KWOc;[=YQUk<Ui;:o;OO>a;[;a=:]<Qi=Ve<m<q;>Sc;e;a;La=i=Dt;a;Z=Dh;;\\=Ip;>j;t<n>Z;j<;`;f;^;@Z<Z;T=x=r;h<Bd<VV@p<N_;Z;d;JZ>A`<\\;x;Dl<Pj<K`;>p;d;v;Vg;^;d;d;p<:Xb;f;Kp;y<l;QW=a<Os;e;];q;s<s;s;w<y=;e;Z;o<;u<M]<e;Ym;]<?g<STu;<Wu;s<c<?i;u;i<;Qd<Z;l;ALj;Ba<f;g<Aa;_=[@SI[<q<Eg;L_<QWDm<We;Bi;[;q<Pq;Ua;"]]},cam:{q:.1,d:[["]w?ji<Fc;AM^;s;`=;<SKA?IME];Y\\;::e;h>=;t>V:RB:GVJs;j;E@?J>PGHG<:Fg;\\;<Bc;Ie;<K?];K"],["mo?ba<<ER:Pa;J;;DJ:>LEb;@B?T:f;MVC>GXU:"],["g`?fg<W>QJY@ODSEC@Uf;YZ;MIQRY<>^;IBCLQ<GUS;@Y];GQF=CUCKIQ?HG=O@IF?t;i;B<NGN=FBJ=X>f;=f;MR@b;C\\;HR=b;TI=NPBEPB"],["uo?pi<R@LJVD>DRE^;H?Z;ALO<q;A[;Gc;?QE;Ah;[;:E"],["g`?fg<CJH\\;IVAp;@X>b;C;>IGHDJ:NEHJHIV>HLHEJW;IGW;KDs;IEDKKe;WSWYMg;[;DEJ>R;DKJA=];Z;;RQNJZ;YVe;D?TFPCZ;?RI"],["m]?bt<M:CH<VNDIHBPGFHJOK?KS?JNM:KEBG;KQI]<Q?Ki;QDLRFINMIS=IK=MFUMCFGFCt;JLCX<JHX<FIN\\;XXZ;R"],["oo>pt<?FVZ;ATIHGAE^;SKU];PUM==DEMm;MW<MJ;NWPM@?L`;T@FOBEH[;BO];CA=LS?OU];;A?_;<IB:FGIHEAOJGMC;UDGN:LD>JF;;HH@T=EEZ;NJ<f;GPK\\;Gd;[;j;:B@^;=`;B"],["c_?lr;d;:@>b;APDN;Z;FZ;Rf;=f;Jb;NDAVHI@HB@C`;NX:H>T;FBAJB>n;=^;LV<=LUB[;LY@g;<w;Jo;FDMPO@IECs;<a;OI[;IAYDk;AQAOE[;>KI;De;<MGPC:EE=w;@e;d;a;D?L[;J:EQD=?b;K=QNSr;Wd;Cb;I"],["k`?tv;MFI:@ECG@GN<"],["se>n[<=QOIJICKDGMe;HKR;NCT@J=R@F?RTXC<DM>:Br;=L>Z;J=JIPMEy;HUPOBGAUF;LG`;O?"],["qf>jw;Nf;CHDLIJPJ>RSCY@UFa;:SDCHk;Q>GF?l;<x;?XSc;Q<WUAU<>KZ;EL;\\;@"],["av>nn;BB>Z;G:COEE"],["wu>bj;GADG;UUW^;T@JAB"],["ej>ht;?N];D=GJCJ:DI"],["mv>hm;>NMLYQJ[;?GL@"],["sx=dw;`;?>FMVYDu;H;MCA>Ed<K"]]},sam:{q:.1,d:[["[Z=rr?K\\;>NIn;@DGT@Z;?F>`;KF?h;Fd;CBLX\\;JZ;RDREL;HBNPJJ@<\\;Uj;MRATa;Xo;Nm;Jk<JW<W?AAE>@XJD;^;C@?R<PDJAL[;LG@];<OCg;E??EF:LF^;:Z;FHRB;DV;AGTCHP=Z;S@GOM;ONh;H_;VIV@Z;=\\;IJ>VY;ONMBITEZ;<XHJ`;Z;h;<JL?VGHH=@DU\\;YRMVCR<B:b;?DKFGCEI>HHJQN?L:Z;DP>NI<RD\\;d;:>;=a;AI<SA]=F=AUQ<KAI<G?KC=YHM];AA=SAG:OL=>SJI=OFG;MGI>YNSAUDE?UCEFKAA=MFA@OKKS=<Ab;A:S];:=O@GCE:GCC<OI=AAAo;>EJ?I];?s;?IDWCE@QAMF=>Q=Q@ENE>IA?AYGO=m;AM@SLG:ALM:QE[;@i;F];FAAa;:];G<Ky;IW@CIAEO:[;HC=CB_;HA>M?;;SC[;FM>q;Xe;Ly;\\;G:EOSDWKo;<MDEIM>IJOZ<[;Lo<IEHUFA@ITCBS^;Nn;;^;BRh;<KNe;F?b<?JL\\;XR\\;Z;TPFHJb;Hh;Bp;^;v;XL<PFNZ;EHCRGFAN<NYh;<DZ;?r;Fd<BPMNBD=@IJIH;PQFU>s;F>PCLF@RDP?d;>DCNODEH_;DKTKBUN>HE;SZ;KVYd;MJ"],["]j=ppASa?LJ;XL<BLd;\\;RD\\;PR@V:?JQ>YFM?y;;"],["gw=jt>EQHEJSFE@YQ?Ke;JWKOBWT[;Ma;@I;k;JK>Gi<q=t;:DBTCRUV=DG^;OVS^;I^<GBH<XAVF\\;?L^;t;b;LBJ`;>V;LFR;>DNJj;BZ;Xr;?f;PDL?HJ\\;>`;Q<VX@Z<Z>:J=CXBh;Z;PF:Nj;<HIZ<Qr;PLQJ;U_<c;_<>]>\\;C\\;Sd;<b;OZ=IKa<@E@Mf;;LQg;];Am;<];MATSD?JEBGVUBO=;UE[;A=CW=SMSC;>QME=UF?:ICCJQc;[;Go;;MK?"],["[t=vd=j;\\;N=VKF><N\\;];XGNKH:JG@Ql;U:Ge;;C=:OIY;WWQMQN@T;NJv;=VTJA<UTEN>j;KPKR;NMDKEIl;?FFAh;\\;D;FJPCNGB>JCZ;;RDTF@:Xh;b;XFV?:EHER>>CZ;?HKRARDV?`;BBIKMJKJBX=Z;EXNd;JVMPBH?BDP<PITo;Vm;TWBMVLH\\;<X\\;r<LVd;H@b;YTOZ;MN];PCRQX:NIHALI=];JV:D@N=n;WZ;O:HNn;RNZ;GPBZ;IKZ<>@Rq;L?PUND:];T[;v;APDT>JHZ;@h;TJ<DXNMRNF<DTKJBDLI>JE<Gv;PIDYJ=?TNKb;?@C\\;Br;XX=NFT@^<Ab;@f<j;TPL@Z;f;\\;Z;TFDJR@PFj;:\\;BFFFTDn;BLFd<A`;>LWh<GRc;b;g;r;e;Ra;n;Qj;Sb;MLMB:IGEEF@D?NIJ?N>d;@?El;<l;@l;Qb<Ch;<Z;SPGNCZ;:n;GXE@Sd;ARYROj;<\\;EHe;HOP<JCF[<;AME<:Lk;BJAGAM@];<>LWB];R=B];;]<\\;MNq;`;?HMNGE?HI<PDEL?VCB@D;R@b;AX:d;Gb;[;R];`;O\\;Ml;Q`;_;h;g;\\;KJ:OT=^;[;<KF;>ILI;OD<=IMDKGAf;=?CX];TIb;>PGPQr;KPYTCA:_;X[;[;SCUYIQWg;MOUYJ:MEIg;c;M>?FUATYNIZ;c;LUTYF<=GVMLALS`;CFGPCDM=C@c;CO?QKEODE=DWLw<WMc;LI?Ku<<CKWQ;IGKFO<g<CBs<Ge;GORIOKRq;Jy;;GMi;E:YOAg;DWI>y=:?y;UWR;=_;I[;@GCKe;Oq;@YWi;AMI=CQ<KEU<_;=AIa;K];s;@KE[;BU;WAG]<H];JUT];PCHU>QVSDCAs;:W<[;FM;Ay<@Ym;j;c<DM_;[;=Y>LS;CUS?EICMY<EOI:GL?=[;NOTMCULa;>c;J?Z;UZ;Q`<KHIX=JDN?<=XmAEOE[;];Q;s;j;IT>;IIIa;>;m;N?P<x<?;OJLH=TUF<P^;<Z;"],["ug<Zg=d;=f;@JDEb;QX?NM?=JOAAJI@S=Y>AAG];HGI=:WDWZ;E"],["_h<te=ANE<U?@GZ;?"],["em<\\j=C<PW;KFIPCBDAVUT"],["gy=tv>`;I@Q?ITKL\\;L@<NHp;d;\\;IRDD:JE@>VNF=RD<NT>TDXB>F\\;<VP>VAJFKp<y;\\;IP=JJNCF;NLp;CXPT:F[;HKZ<Wf;=r;END\\;<T@<=NGBA`;>DGD:\\;FPJB?DJXLZ<H;:^;Bb;EBE^;?j;F\\;:RKN:BKH?TBN>n;HPBZ;B@=JMF?F>R=RE>BN?RDFCX@J@t;J^;I@=FBp;BBJ>;PDD:HDF?H>P^;::Ta;B;BT>LL?PEB>NBBELDF@VCFBVMT=Z;HJ<NEH>PIJ=TK>:PBH>TBBN^;Z;GD>@L;HBJ;LVR>B^=ETBJ;b;B<>e;?C@?JG>c;T:^;@d;GDM=UCEC:KL=FL;KJEBOG=g;f;:JWE@C=GDKF>HGJ:HA_;;ADE?GX;JC:MILEAACBO:?K?:EMT@@EB>N=FIB:FT:EAI>IKEFJI@MNIGYCF?;OGAE:S?OSN=AG@CJ@HPPD;YARGG;CF:UCECFKJ:MI:GN;GE;Y;`;C?Ei;:G@II@AG?Mb;=PD@;GEESAPO@=CK?@EL@>AOCHO=IEEABW?ECIBBH=BIE:E\\;c;GM\\;AJC<UF<=p;B<:SD:<d;=JBA>I=c;E=;IF;LGI?:MJAJI:Q_;I;OB=<KCGB[;B;CI:QD;EG@CJJC[;M=@GLCK>CAG<CNW<>GE=IW:M>y;;CHI>W;IQe;?M:SKS;c;R=:_;FS:[;DM=ENc;@a;;];@WDGEe;DE@S;OAE?YIk;AY;];LI:a;?QCE?OFO@Q>o;BK=SD_<;UAIH[;:KGc;;_<@KIG:SHK@g=;MEc;:a;=c;G];E]<"],["wj=hkATb?M@M;GCEDG;C@i;CM>:GD<DAF<DCD:<DN;GGE;CSD?<IFTE<VTNAL@DDBEk;KGQ^;UAAUBG:AG:GFAGEN<DADMNFLC"],["mg=^qA?FIACBG;GIB?d;:"],["qw=\\v@M<KC>S?m;:[;Z;>FV:JKFVRIN"],["[v=ddA@^;>>:RC>EO<QCD:TS:;GD::EEALCAGDE=CBCH<"],["yw=ncAEE<O?KB?NX>H"],["us=dmAL:\\;BLHO:GEQ:KCCG"],["iv=ZcAM>Q[;;GLE"],["cq=bnA>BN;LHGPM>BKG:;HC==IA<CEE:@CF=L@"],["au=djA>HJF;PA<O];"],["ok=ZqAb;>PA?HLB:BFB>FWEE<=GM=;DFFE;IGI=<O"],["mn=boAL>;NKAOBIKBG"],["_w=lx@GDTh;=NG:OWMK>GPC;ID?HB"],["ou=dy@MBAGDSVF"],["g`>fk<m;LOb;I@KRGXCr;Uh;R=PDF^;PL>R?D:^;NDFNJBP?l;:VCh;Bt;v;V?l;;f;CX;DJUx;:x;Ll;XZ;;B_;`;n;^;Xj<<FK<;YO];E;SVG>IK<Pw<@O;M@<n;b;=JJ<JS=i;J<t;^;RF\\;FPWnA;>YYG@K?j;q<;?]<W_;FWEKJYFM=M@OA?];SA:GIOI;YGIWYUUCE@k;IIGM?GLS<k;A=I_<Sg;UGELML>?c;@EZ;A^;];Pa;Ni;O:?QB_;Eq;CAPOMWBSg;o;J_;HBHEDUO[;BGn;h;?];CAn;_;DONIN;=ODk;BOj;e;Z;@>LVi;N>b;?h;];^;KFQ\\;ML;L@DP"],["ai>Zj=UBZ;V>Z;G:Cl;_;n;g;b;u<f;O\\;G>;Z;Kj;<LGDGXO=U[;E<UCKJC=DIGCTMI_;RI@EFe;AIIL<IMXG=e;WHEA[;<OCOTQ@O;IR[;B[;AWVM\\<S<Mh;V`<T>Jl;BT;HKN@JH"],["sd=^Z=o;o;NSAU>C^;?TI@GS?AOJSD;VKJMIMJHH:`;P\\;TVX:R?H;VHU^;>`;\\;TF@P:VCJBFAHY>IH@DIb;>HJTRRN;D`;f;^<L@U@QCQBGLY@=DQ=GF:FU@WEg;a;:WE?CS<QDY=IHADMIO<E[;CBg;EE"],["y[=ly>HPHf;At<h<DP;LEJHR<LX;DLv<J@d;KXNKx<CX=t;EVORG<IJ?JC>MAONc<Aq;EY@;CZ;g;;MBMHEDQFGMYOEK;u;Wo;];g;Aa;GGIOEYSQ[;[;WPy<;a;Tc;D[;^>[;`<=`<d;"],["_[>^s=M@ICW>GJ_<LYRYVI@=d;Kb;DVSNMP>\\;K@:HPJ;FNZ;JD@FVT<DKTZ;=\\;>N`;d<Cn;i;?Z;BZ=N<\\;EX;j<r==HIL<l;?JNb;S\\;AXLPIXLf;R@?Z;EFITGFFRSL@J?R_;Jc;WYKAMCAi;MWMS?i;M[;ASIi<Y];_;[;Kc;s;D?<QUa;Yi;UMAY];SE];c;q;Sq;Wi;;COWYS];u;YWs;OUG<MJA?OOO>EMS<W\\;m;\\;[;J`;SNHDCJD>LIVDF;V\\;P>HWHC;KLi;<YH=P[;v<e;h;a;`;m;Dk;H:=YYUVAF?VDZ;VJXZ;HJ<JP:HTB@^;PBN?N>Z;ELIXF`;E^<X<@i;r<L@H?"],["us<`y<QV<d;D\\;X^;G\\;:VIVKFWMYFW>IAILLNAJ_;AK?e;]<C_;M<QQIS=GJa;?CJGZ;=BGAEDIDY@=d;>f;DBGl<=b;@R@"],["we=Zn<G@u;<Z;I:WG?v;EAH@V"],["wp<l[@Un;SRk;NO;WCWFi;KOKe;>a;g;=G>e;D=DMCY@E?YHS?CJm;=ML[;VB@EN=h;d;FJ:NZ;IPVh;NRXZ;JDV\\;TW\\;:`;"],["ac=rq<JNINULC<ITBPT@?HSJ];@=DBVMTp;p;FJCLMNQ<OLi;LM=SF;VIBUSu;>MIS<M?NRXR<XJZ;:PD>f;<:Hk;V?RIHG:MLWH[;^;;ME=ULM>i;[;;EWi<m;];`;_;<AWYKk;:w;Vw;CIW<e;Dk;<U@s;u;g;AUDk;:O@IAEMMC:];@C=QOKE];OCQ>Vg;Dq;HWLQJ?Pa;n;KEFYD?JXn;=PQXERFLLJ@PZ;ALK:UK[;CAGa;@IJ=^;Kj;KHEH@@MY@AM@IJAJHDZ;@B\\;?Z;>^;N@TJRP:b<Ix;=Z;Tv;FP=p;WX;=A];=\\<=Z<E`;<X=a;Je;>LH;PLCJXJIXFHARNT@LHOPGb;W:THd;IT<D?"],["st<r`=LEJU:UH[;W];C[;;c;RUFQFCZ;Lh;D`;Z;\\;RDPFEFb;SXUn;Sp;OJO;ACG@OAUN"]]},grl:{q:.1,d:[["se=i]=B<@>H<F>:@];HEB=::B@:BCF=D<F=B=BAFN@;<>F;F@>@:F=BEFs;T:B<B<:@?F?B;P;B@BH@?:O>?F=@BDT:P=^;>F:E@G<E>E<O<A>;>DB;J<:=:S>CPAJ<NB:>;F:B=N?@;>@@:B?B;BA>=B@>D<:J=@GBM:;F:F@H@>@=>@BR><@F?D<L?@=H@B:H@R<R@D>QD:L@BB=<G=?BHJB:F@DC@>DP<FY;GD<>AHG;;DH>BFDBB?J:B@<DHJHT>J=>EA?<=H?>=FG=FDFGDF<N@A=OD;LPDD>JK@<@IHM=;MA=@F=F>HD@J=P<BVOFCLK:OCGGAJME:<NLEH;BA@YA>>H@:BKB@><?D;VM:AHAJ=XLR@BP>L=@@Lk;IEGGQCB;>UTB<HIHC>:DVAF<<DC@@h;LD:BDD:?PBL;G@A@:DNBTHRCDC>EY;@@XI>I=??IUEEa;KO>A;:BT;D<>N?FEFI>S<D@:NMPF?J>D=PCB>EHCH:B@<@MJ=NKP:Z;<H;PA:FGH>>MF@B?BA:<BENA@>>CH:HKPC>SNGBQLK<ADI:@DC@G;YMBF?@DJS\\;AR;HC`;CD=JIJA:IEDPOV?G;JC>=AAB;FE>AA>OJWW;HD?D=LGAFH:DGBe;BA<PHGNA@G?G<>LD=L\\;OPU?NHH::J>JAJC<;LCLI:BBIPY;JDF<?\\;BRKDD>Gj;;RGNE:O?<@P@@D:PADSAFHK:<?G:;ADMELE;OG:GPC>EGFE@SI;GHYABOBEFG:Q=<BC;ACNCQ==KI?;MA?;QRGG;K@@KSQ<MPOE>EDCMMm;>M;Ab;E<AQDK<;CNSH>:AL:BN:MGAC];>Z;KF>EEFIR?>=I>O:_;?IF?RMJ:A=E>QJA:=EG;:GBIAAl;U@CPG:=MHa;XA>I;>MDKHEL<;?S?EMBO`;KD:FDP@HF<=GGBAS<ICM<IFC:BMDCDKNBDBH>HM??ABI<ICK;HQH=B<LJJ=FIG@DYN<=AI:Ja;F=;E@=G;A?C>OACKGEKAAOFEJBL@D@NRHBB;IK@MEGN>AEK;CCG::CFGN=ICGD??DI=::I?W:J>H;DCF?<;JM<GA=C>KFSHG<?GHA:>E@:=CF:DC@K?G?@AA<ADC<IA>?IDS=QM:H=@MD;CK;ECK=O=CDA;ICAGQKOECE?ACG@;CI@E:=EG<=A=>:J;:MKEW<AH=F:>=KA?A:ADCM@;?<=;CDCP@BBFAB<ND@D<CBC;EA:C>A;ACA@A;?C:A;CD===C:CM;MBA:?FAH;F>L=J<<?L=F<NBHGFILWD===M<EG>E@CD?J?RKB;>@<D<GBCJFDK@QDC@=@<>@@JBJ>H:??M?O;AB?F;H;D<<=D;@@<LAZ;<;BE>G:?>I<:BP>><FF<>;AK;C:KD:FBHNB@HR@><?:M<G>A=GAI>=T>B@>;:?U??=G<;A>A@>BC>:DAD<BDDM>>DB@H>=;C=?=A@=<?F::?D:@=B<B?N="],["ir=m[<JH<LABM@Q>EA;AJ:=AK?CG@G@=B>CE@ID;RF"],["q[=]_<BNCBCHC?YJ==>I=IN;JADG"]]},hol:{q:.04,d:[["nu=m];_;A?GJIL];CCI?IMO>E?EG=QGDE:CKKFIEI@:FO?UGQ>UEIKJAR:LBVTL;WUR:=EMWTYLEf;e;HQV_<HQHBR?d;OJOFCh;IR=Z=<JRVFCp;ENMj;[;=CN@HT@BFE\\;_;P;BDFCFm;FQGWH:@Pr;;JM\\;>JULA;:FLL"],["\\o=_b;CJ_;Ha;MIBCE:IZ;;^;HL?FB"]]},old:{q:.1,d:[["f`=ta?I?i;>y;GO>WWc<GU_;>a;[;==Sc;Ka;SY]<c;q;>Cj;F`;;^;BNAd<m<^<WF_;l;Ub<A>VZ<:r;XR:r;L;v=Qd;<d;L`;g;\\<Ej;"],["t^=lq>a<Bk;VE`;]<Xc<n<MB];A_;<i;ESKo;=a<H[=i<Gi;<_A\\?=<_?VJ<Rj<G<Xr;Nh;@V?PQTf;\\<Pp;^<f;ELD<y<WPW=g;c;CQR[<:[<Kg;d;e;>Kl>UTZ;P;j;\\;b;@b;LPJDZ;Td;YTDNGX<h;DXWF?h;QZ;TZ;J;g@b<];H"],["nr>ry;k;d;?XBRc;\\;c<b;SNs;Ve;t;k;Ba;b;[<Xy;Jc;l;Y>k;R];EQ[;:WIWEe;[;o<:u;RW?o;JIb;DJAd<GN@^<=V?TPZ;M@U\\;[<^<m;^@_<l<\\>"],["xu>vc<r;;SN_;DQE"],["xsAPEj;Bb;QLLPFl;?r;Z;d=Z;Z;p;TDP^<h;Z<Jh<t;b;n;h;f<Rt;^;v;E@\\;v<@l;i;b?OI>Z;KTP@;b<K:FTQr;=Z<KJUa=>a;m;QLW=c;\\;a;T>?OSICm;PEAQ\\;c<;[;Qe;Cg;a;q;I[<Ks;g;];:Wi;CY_;a<_;WUWEAOS@w;IC];TI;o;WMI@:U];=Ab;Y>WOIc;CFu;a;?e;b;:;a;FITD?SJCB];CQ@];h;FXWJ:Dh;VZ;LAVDJQ"],["xvDpw;>\\=>m<@`??Z<=w;A]?"],["lwDZc<@x<Al;;c@"],["\\^?[FL:ENEl;f;D^;??_;TPJ?`;FT?Ml;E<C\\;O;KFGDSE@YUGMh;O=:PLVGF:t;c;D=`;TFR?DRZ;T@L=p;BTe;<WFIi;q;CEBc=Sm=_;o<k<U??Dk;HS?C];I?KQOBy;OKNXLY?:VQDEXPh;u;Hs=wBh=m<F;\\?d;LH^<^;t;[;\\<MJOh;L\\;VDI^;h<TCb;n;F@r;UPT\\;:CI>k;Z;s;>U"],["v];_L];F[;UQCK@EOn;IVQ<WY>`;Sl;?NOF[;I<EWL];UBU;SG`;e;?IFSWFMXC;Ri;`;i;UFIKb;[;AEHEBQN><UH:>MJ>d<@GPe;N>FMJ^;=v;DBL];f;ONYBRDa;J^;@LHJV:Z<RRN\\;?@D`<MLDBJCT>TN:RIVKJW>AT^;B=H]<Rm;AWIAFU=;Di;KO>UVIIY<YJ:Kl;[;XUp;B"],["t];[];QL>@WHF];b;E"],["^];[[;=HLFKDQ];VE"],["bZ;[SO;CWOLMEAKRE`;W`;=J@Dh;CXSF"],["jt>x`;Pp;KRM?Dn;NF[;LBLAx;@T=Bq?Js<m<=EXLj;Qr<GXQHk;LQNe;PY<Q"],["xb=]A];@AHq;XQ@QX?EKPJ^;OKw;E;FO=a;Fe;IFAUAj;<DEu;<a;FE`;GNYLDZ;WCQJ[;G^;k;?WFAd;D=_;KC=OQGCa;];?o;S_;DEDQP_;DWJMIO>s;EGFAE];ONo;H>Ca;n;]<H;@[;S];?IL?NOh;A^;:Z<BBD`<:BBLIHJd;CPH=SJ];b;CT=BIx;Cf;b;EBF\\;f;=JFH`;JFDAd;F`;Od;Z;DE`;FH=`;JF=FTKPNDGPRP=^;e;@UV"],["Zh=vl=qAHU@YTe;>;[;Fo<L[;:SLEp<u<AI];GBY;m;TSTBTEVNJGn;Kb;B`;a;JZ;RH:^;b;n;@^<E\\;SLa;b<"],["lf>?v;GOg;FWRC:UZ;@WKLMZ<PPALRJ@D^;T@l;G@CV@p<l<n=`;d=TFAr;DJj;k;::V];TD`<Sb;];XDZ;[;^;YGO@O?c;g<g;H];QS=SM[;?MFc<AIIg;D?L_;DQRA^;g;VOg;Oc<OSY@?WR:KS[;BQ];?m;LFT?HD\\;EFOIO_;IWc;_;FAFJv;_;_;Xg;h;Or;L\\;XPF"],["bl=j?t;=LEj;VRV=NJP`;>^;P><I??XMBh;f<=`;RBTh;UNGQ_;Dk;:MRCEe;Rk;@a;Xa;L_;>a;Ee;Vm;?@h;I@CXK?CWNWEM_;Z;o;Cm;p;q;LWCSSg;Ii;;Cn;e;D_;ICOi;Ac;H^;Ws;>DEOIEQBQw;MFU@J\\;;QOHGQYBOe;D:c;Z;[;\\;?FD\\=IAIp;EW=OGJK^;<T?X@V=DKh;_;x;Wn<=HCPRh;;FLPFJENFn<Dv;Qn;<`;S"],["lr<jAT`;h;JIP_;?a;FGRUJ[;^;<MZ;Sc;>?CJK;OLGOQJMd;EJD"],["lq;tW=x;i;Rm;j;<p;QXSFOo>g;a;Gg;OIEg;<Mp;i;H_;?o;F_;CEV[;f<SZ;FD`;f;S>Lc;d;<\\;TP@Z;e;p;YR>X^;VR;@T"],["\\Ubn<Gj;f;^;:n;JT?b??RH\\;E>];B[;YI[;Fa;:y;BEOa;Hk;OAJ[<YW:a;"],["njCbo<Ca<Fi;Ve;^;[;JYH<Gp;Qn;e;h<"],["xjApHFELJB^;PHTUXl;Fx;NZ;Bl;H:Ne=b;>DS?g;f;Gh<p;RZ<^;\\;R:PLB`;\\;l<AXODc<d<?X<^<CHd;f<NHF\\;RV[;Oy;SELYHOa<K<Ub;HV@`;Nl;>l<Dv;:\\<Lt;Vd;HOJHJd;VV\\;f<SKXf;d;DTIl;b;;l;M>Kd;EA?k;u;E<R[;UKe;G@Ya;_;UEPGUEg<A]=Ci;Ds;:k<];y;];e;Ks;q<_<I];FYOw;@Ma;_;COw;a;i;w;BOYg<;[;f;_;AUL[;CGLO"],["dv=tx=@LUA@e;"],["le=Zb>a;Ka;?i;[;O<SY];g<i;e;Mg;FQOs;>e;T:\\;WRc;VS:QU?Ba;R?=w;Q_;V?rAG@;fCj>;\\;HJn=d<YZ=>`;n;v;KZ;F`;E^;Vt;Dt;p;b;a;Xo;Vc;FQJSA[<`;a;AWFs;IEDq;<Ua;@SGu;_;[;=He;;"],["l_?n<AS>o;?KYSCQQ@SE>_;d;C:s;HEKU:OP>Ng;VH?Z;TFHCKVY;Q\\;L^;\\<[;HBVYZ;JT?FQj;WVZ;LXPIX;d;p;VR?LK?ODKTQEOZ;[;b<E<SSS[<EBMWS=Et;FN];V@b;SC[;l;"],["b_BeQd;b<[;QM;g;c;Yi;e;_=Ua<=m;V@n;v<v;\\="],["`d=ZOL@DWJ??g;n;@f;Ub;F`;=b;Kb;Wl;?f;QDFUj;OD;`;HZ;;X@d;?XKDi=Z=m=`=Y;e;Q@KA_;D[;T];GWW>Ci;IS"],["hp;w?;N<Lj;L=RE?KLO>GGQj;Q[;=I_;`;e;=C_;K=QP<QZ<y;>GZ;=f;>HG"],["x`<cXED>R[;^;;i;NO"],["`]<mT=OXs;><"],["`v;g[;FDBU;OFMTKBSCc;J;DOSWDc;?O@Y?ODONQTCT@@E:MIC\\;m;Ba;;O\\;E:G^;a;CUJGBMLGNDBK:Q@;p;H;GFIAKJ;j;^;TBZ;Z;=^;D<;LJTAT>NLV_;BGCG<;LQJ<LITJTKPAPo;XELK@?NO@@JKF=PEZ;:h<LFF=^;`;BRYTF:AR]<`;;XCX>R?Z;SZ<w;@SP@RADc;<O?@WK_;NQMQSw;Iu;:e;"],["ja=bj?B>:x;I^;_;:WGKQ<U\\;e;LA"],["tg=p_=_;b;a;Am;LIHUMSFSASTm;];e;i;c;N[;Ae;HYOY];Uo;g;OGe;_;[;s;[;@K[;Ye;CEWXKLc<Pc;t;EDNn;l;d;CZ<;HPx;;DOb;KBQZ;Kv;b;`;AZ;];N_;^;[;Ao;OOn;=;I^;=?n;Fv;v;j;<v;J:>`<CFq;BI`;LH\\;@\\;Z;p;f;\\;f<HH"],["hg=fr<I:;u;u;i;Eu;@m;];><Jm;>PPBp;];\\;M`;Y^;_;Bu;a;YLARa;LCPw;<GOy;<c;Dm;k;CMs;FOd;Kd<WLk;C?QFM<_;Ug;_;c;@[;WSKi<c;AZ;e;C[;XYC[;PGN];;WHG^<ACgC;a;f<=?y>nU[<BZ;RXBr<Dd;Rx;^;Lr;`;Sb;k;V?NW<;Z<U\\=H`<?n;EZ;=f;a;NYx;Ch<U:OZ;>Z;"],["`q@^[<L=`;Tx;^<DTf;Z<B^;Al;m;Z<YBGCUo;We=@;;]="],["`b;\\FL>W\\;a;Up;Q"],["jZ;Z<LJ?F\\<XFFb;@BEb;RHDLH^;@^;==`;i<f;[<Fo<n<MT:`;PVc;NMNMf;Y;];PY^;e>MOH[;<];TQIG[<MQ[;=<[;b;YE];\\;e;CACg;X<Tg;Bo;n;[;IG<OWCKDi;I@K_;BHQ;e;GKXQ`;:<E^;APLv<Lx;Tr;:XJD=XH"],["k?Z\\;WRAWr;="],["t\\Ai`<a;k;=y;U_;b;Hj<Hj;Tx;j;:Cl;h;TZ;@j;NNGH>RRPJ\\;QIRd;@XUC;Ia;Kc;e;AO];Ig;YI>EWFGSA"],["p[=ha?P=Z<Hj;=J@Jl<LZ;Fd;Cl=a;IKB[;f;;VLRXH`;:J];t;:[;`=OZ;a;R_;\\;s<r=m=^=g<t;u;\\;k;LY;UPi;;GHu<GOBo;?Q@[;Po;:a;@_;RU;a;WM<;K[;>DMI[;We;XE>a;AUa;m;_;]<Km;a;s;PETYTR>T\\<Hb<:\\;UR=<mBXN\\;\\<Gb;BX`<:^;Of;_;Ng;XGl;R\\<Jp;CFAV[<`;C^;UHc;x;a;`;_;`;G^;Q","\\y<^t?VGTi;?Gk;];_<V];f;KDPj;h;RZ;_;"],["b[>\\m=g;y;EeCV[;b;]<DGv;MJQb;S`;Gb<?d=k>h=e>x;]>Ko>p<_;j;g;^;@Af;Fr;PN[;D:f<Qp;Mt;i;f=Ib<a<p>i<j=w;f<o<Z<e;b;[<`<m=j>"],["`lDjUJh<Kq;=\\;Co<"],["hnD\\XDP>YR`<Ip;Ge;"],["jmDhR[;_;Wa<@AL^;X^;"],["tjDZP?V];e<?QNH"],["hmDnN^;p=Xd>Q]<c;e?"],["ppDt[;BELb<=NKOIa<"],["`g<eCMp;M@KIo;<ALQHw;D;Lq;:[;KGW>IHMX;RW^;MLDJIJXj;Ir;;"],["r\\<w<m;P;VMB>PW;KGCHg;?D=AM>SGANMh;DVIr;;BID<"],["Onq<[;r;m;^;ORWUc;O:QSMKY=a<f;MR_;h;=p;D\\;v;Dp;MV"],["^h<h<INDd;VPIRG>>Z;CDi;@D[;O?_;_;S\\;i;WOQLGION?SMFg;M<@SGs;^;Kd;>Z;V:Nb;P=Tf;RRGHBGH"],["k=l`<Hp;Ch;HXH;H`;=f;_<=m;O=Gi;Eg=MYFo<=>u;D?x;D<Eb;:FEZ<b;Z;=AKY;];Y_;;AFg<IMa<CQSGXAt;]<Z;m;\\;Dv;?j;LTd;R>b;n<"],["Zo>`t;]@`<]<n;[;\\<?VYNSOU@]<>M?c<HIBa;CIJ@p;QXEUUWCQe;Yi;s;EY[;m;q;];_;Ig;u;Ge;<e;CWy;o<WKU?Ya;A_;o;u;Q_;q;w;];g;a;?BW<]<f<>VUJYj;K@SPKk<a<\\>s;BEp<>Z>l;x;b;l>l<n=AD?Z<;R\\;n;E\\;f;@L\\;FLRh;NTb;CLr;f<PPJHN?BNL<>Ft<n<r?I>Ah;n;Cj?"],["Z]=hn=f;=Z;SR`;>x;Q@k;;=Xa;DW?GMNK<W"],["ro@qo<M=K=Me;g;[;[<Yo;KQECQ_;];Le;g;[;GKUGa;[;QC[<e;I=i;g;s;E:F`;l;Rf;LHJd;Bb;W;YIO<SC:Jc;H>LKB@^;SDYKm<=_;Cm<Gs;>GLBH];\\;D^<Jn;f;t;JB@Or;R\\;d;d=x<Z;HJf;Vd;IPOHMHBRCHWBAJXb<HH>n;=\\;DXCTUXCRYBUIKR];<ANWP;f;@LCP_;NS<y;_;QNc;JGJk;HLV:HN^;RVZ;HH;X\\;>n;K;KPMDGVOFM=UK];\\;I?=JM;BHEH:\\<Ap;FF=^;QT@Z;ENs;ICC>Z;e;J[;M[;@i;Q[;:GR:L];VIEEBEKI:ALHL?Rw;];c=o;a<Yc<COa;Ol;Iv;@HS<CPKS>Gm;D<JOKWVE<KUq;a;EP];:OBOx;g;f;UL:RUFe;h;a;Z;W<>`;V;=Pf;;>Ha;H:PPP;PMRZ;Lj;;NFBXGPWDK=<Pi;Ba;KQ@EPS?OFKd;E>s;IHTg;Sg;I];DMCa;V[;CEb;WT:NUTVf;GLm;YIF?^;>b;NLATBZ;P>X`;d;C^;T^;`;M@BHb;DOTGX];P;^<IJ@LL>VPN^;D`;x<h<Qt;_;:c;YM;o;G;OO:[;EM>UPGEs<Qi;Du;IW<AHq<q;[;?QKS:II[;AHG`;G=ODUXEm;];b;C?Cd;WAEm;P=_;VUf;?>];QOHOMCLOESE>_;IG>_;ECFc;Y_;Pc;ECBIEG_;IEe;>E[;FAe;a;w;DAJS>EGC_;IG@I^;>TOKS_;=:MOAKWME@MEK<OSGQ;MHAKW:YE?WQM>YSMJQKY?e;Jk;;KNEN:@Ef;>OOU<MECOUHNWXYZ<a=>QKQ[;KMIJO=GKC?WME;g;BAEWa;m;;CNe;:CUSO?EO@OGAJCDOLA<KP>=KN>HE=A\\;D>BS<DFZ;;>PBG`;:F=L<b<TXLH:XH>AVNP>NXB<@XCZ;[;XUFc;?[<:UEk;=SI<?_;:t;b;J>ADX>XP=^;RVDXTFB;\\;Pf;BLMCOY:[;U@SR:RH`<D@KH;a;];?KN[;PIH[;^;;d;P?I;[;OUI=AIAe;EO[;GP:XCV:f;V>BYJCT@BR@TNL:XQIe;TMEAH=Xk;TQLD@GI=Pc;JTHFEL`;GDWHE\\;?F];JKRHBPL:>AIKJA;OG?a;QBUP;h;IV;^;@n;:N=b;FV<?OIUIBSCKE];:=@Sa;WYG<OG?I>I;QGQ[;e;GMD:Z;Sb;=b;^;NTBN^;@RJTPBH\\;Tj;d;LD`;<LXPL@TNj;CDLB=Xc;?MJLDf;=NGV?>EEI@];;EOWAYOKYGMO>INUn;Jl;b;R:TOa;JWS<Co;Ws;BED;LMFOISCUYKWy;SO=IW<];KI[;IFAd;PTZ;L@LNR?XMP<DAUAIBc;<UE:CDCP<<KG=?DC?<SJGf;=`;>RQD:HL>Lr;^;OO@A^;TFHJ:GC<CGIm;I[;YUAEBYAQBI:MAIGI;OEGGDOPSBOFC??@KF=F\\;@SCIC>a;?E>A?LGU<EBCGJ:GOI:AAF=G_;;I@O=A>W?E=NI?BC;IJMJF?IF>Mc;JG_;>BO:AICU?KE];Y?IRKH;HFDN>MD::KD=`;P>KMC:M>S\\;KT<EC\\;:>=TBQFT:==JAJ>VJTRBFXZ;J>FJXP@NRL<BXNJH=ESO<QEI=GCA<AQQ:NM?ACBERI;EO?Z;=LBP=CAI>CSCC<O@G;O\\;@RQ:Q?K<I?ASC[;<SMJO?GL=QC<GNMH=LD;AJ?PL:GH?R<<BSPH:h;MMAJ=FH@?b;ERWKCi<GYA\\;K>GAGI?OI:EHYIC:DM=GCDEIIIBS>UALLG>OAEIKEQF=UMUIY?OB;PVPD<AKCWU<=b;BO:>FP?FFN?IEQ?[;?Q?GKCQ@EH;PH>SAER>QE?GFID@=K[;O]<[;i;_;IY:CLIb;C>=KS\\;K;I[;Je;?WEUI=C_;OWOa;;?GHIQOBK[;EW<IXFBS>GFw;[;IIM=];G];CWSu;[;QU==];O<EMEu<w;<GEADE<KF?IA;EI>>EKBJHG@DN];=GE[<Eq;k;O=\\;ANG\\;HGIf;>`;JOIDOf;;:GMGTBDCh;LDFXJN<JJ=Rb;LR;b;D:XQJT?<Df;A@C?Kj;GD<V?p;>XJFPJA`;P:IGA_;=HIGKM<;QFMEQFA:Kb;Ch;V\\;H`?NL:n;Hd;;n;@@;\\>Lf;CFH?NBHr;Vd<Px;>:Bg;Br<RN=JPVLZ;>j;A\\;<n<H`;;<OS=EMr;@d;CGK\\;EV@@L[;AFFT:\\;Fn;>T;Z;Q^;Fj;^;Z<Ph;>j;EFLj<`;r;<x;Fh>t;OD]=D[;Fc<Fa<Ja;>a<:[<?_<O_;?KDWOU=QK]<Oq;E_;;y;GKAk<IY;_<Kc;I:@e;=:BU<m;DU=];KZ;\\;l;L`<E;AP<?BPFh=NV>\\;Ha;<XJW>s;:=@b;H<Jn;TLLr;LN;f;Fb;@n;Nb<HZ;<IG?OJ;PRXHDRd;HBJPDXTEDm;a;@LAFRVH^;j;VL=JHAB^;TJ`;R@FFEH\\<n<TP^;PZ;Ff<f;f;HNLj;Tn;^;^=n;b=h<r;h;N@@OMa;l<NCKW=>Uj;\\;AOc;c;k;I;QIKFIN;JQNERHx;FFCVDb;Vf;Nb<Tx<Pl=h;j<v;r;^;d;Z;p;Xn<x;h<b<v<l<t;h;^;Z;n<j=L^;EJ<Pc;MT\\;I=\\<\\<:R"],["rl<qn<J;DDM;<DAJQ?NK"],["tm<co<@;RD;FGB<DA>DFID:AG@C?@KB?F:EM"],["d^=uj<?XQf;Mf;;XD<;TC:BFE@HF@FAHFFE>HB>RABa;>CHEEOCDMA];FCK?<UG<AEJ:CKJ?CQ@KFK;CH=AGZ;GJOBU?A:K>EN=J>HDDR"],["f\\=ka<X=HXA@BPJHBNj;Z;d;LV>=HW<H>S>UFa;;;GDC[;C?A];JOGCOHC:ICQE;:CFAIMRQ"],["dZ=iZ=F:N?D<<BD>V@:Z;BDSFM<AA;AMG;@KC?OE?<?"],["`]=]Z=H:RDACIA@?T=HBVB:BP=H<DD:FADK>?FE:;DY=IDQOOI@I"],["j`=c[=`;HKCAEN=H:<?Z;>HB@L=\\;LNCBSKYEAA_;GGEF;I=>?"],["lf=ek=DCA?U>M=DK;ECA<UT<B=Z;B>JED[;<FHL=RG@CRBCD^;T:FZ;>:LONM@;=];>??E@UAGC"],["Ze=sn=IAGIF=OSHGZ;DNR;b;[;>"],["nd?[o=N?^;Bh;?t;@r;Ln;=f=@l<;b;?SJ<LV\\;x=p;Z;Db;A^;:;E\\;>`;Li;?>Z;NH`<`;g;=c<Yc;Ag;Q[<=q<[;s<Km;Ka;;MDm;AWEg<IQI=Ii;GWD"],["fs<q`>Y=QCMMLAZ<@HB@:f;<=HI@g;@"],["f^=kw;?VOLQKAOJK"],["`s<cq<K:;EBAAED=LD<J"],["jr<aq<FF<LG:=BA;IMB;DG"],["bo<ep<H<B?Z;@=FEBG=I>"],["t]=[x<;@S>EA>APE"],["bk=gm=FSTAB@JX:LJD:BIEe;A"],["ve?[i=:Cj;XK>FFg;Q"],["ta=m_>RJBJW;SM"],["j`>uf>];@o;MPC"],["`b?e`>n;Z;K:YOm;M"],["tZ@or=t;h;DJt;^;RPe;S_<m;"],["xo=a]=Z;J?BOD:AK?"],["lf=gf<GDMQBGV>B@"],["pe=k\\<FHODCAG>YK<K"],["vc<aRIPV><Sd;HR:HJ;`;u>=L];T?LQ"],["f[=k=<Ex;FPL`;Vb;IL<?VUBM?OVO<a;`;WC;c;a;IQ;t;k;"],["Zr<[;\\;HRIXD=Z;WD?KEr;<f;[;=CEk;Ck;Ja;Vy;?c<=K>@IMIGGHGGAQHe;Q>Sa;O:MYUh;E\\<o=Z;KHEt;FP=NJXI`;CROPBR`;j;j;FT;p;"],["hj>^f;M@IGGo;@i;HKRL>XHX;d;"],["rLd=`;A?Lj;JLCXD;PJHm;\\;Ap;Sh;W;Dh;DB[;f;F^;a;Z;;\\;WBe;KU<NWLi<M=DQM;Li;LEXi;\\;y;>[<"],["lh<eI@JT^;?\\;G<m;^<Db;G=k;Qq;<i;JIWIJKCGU_;AQOWE@HIDSQFEq;MMICFFWMg;DK?];QUJW?[;;E:?^=QNM\\;En;ALXJ@XAv>>Z;D@NT`<:VMFCNRJ"],["bgBqEb;E@];b;l<f;Z;f;n=;r;HTFj;d;d;\\;r;P@Aw;JG`;Z;G_;X=:\\;^;f;JGPr;QYSRS[;c;K;Db;p;i;OK<=x;Q?;NOa;Ey;S=Pb;=FYOq<a>TD=WMSMi;a;[<e;[="],["vrBfUAY>u<?a?<QGa;G]<d;f<>j<C^;Hr<;Z<"],["ptBbBTUHd;Br;Cn<Me;[;u<IM"],["^yBxI_;ISi;B];Oc;Em;>UNBXt=\\;t;"],["bwBj?DOZ;v;\\;f;G>L\\;G:Su;KO?J[;u;"],["xuBDTLZ;^<V^;GVe;i;YIU];"],["toB^?NOTHTl;Dx;MC[;e;a;_;"],["t[CZDB=Tb;>^;H>\\<^>>^<PZ<q;]=Bp<NVRn;:x;Ig;;Z;g;<[;w;Gc<MKQDHl;QIO\\;J^=?BUa=;];Je;?s<TBHj;Be;As;FCGo;H=>];[;]<:K"],["vxB`HQs;Gc<Ue=\\;f<F`<"],["pyBvD:XGRGG=q;NC"],["vtBv=TJFPa;K<l;Ye<"],["ZeDvJISSq<Ys;u;[;AQZ<d;h;x;H^;"],["tcDpJDULb<@j<Lr;>v;?PBt<;r=Kp;I@WKC];Fo;D:Fo<B@D[<Gi=>a;[;o="],["^_Dny;_;eEAM?_<i=eLBCf;BV?NMTRJMZ;h;BCTh;L^=R=VHBIR`;F^<Kh;<h;L\\<Vv;LLHf<Nd<L[;B\\<DNJG=b;B\\;T@>n;?f;OWw;l;[;q<Aq;CB_;a>_;DMG=j;E<@f;CV@\\;If;EHJHJ`<K\\=I?_;v;"],["p]D`IDE>b;En;Ci;"],["`iDjO@p;E:Oa<O];S]=H@Xf<JN"],["lp?Q`;^;Ad;SNCPo<LGL@XNNL??RNL<Tb;VJ?DLh;<Md;;TZ;n;CLAl;BXKR>p<O`;;f<k;h;a;GCNE`<>Z;p;FB^;PTT?@Nj;l;BTINICe;b;E=o;NDR[;PWJ[;QQe;Y<EWSQc;\\;q;R?F];;a;F:Fu;JGHk;DAi;:e;V_;f;O=c;_;:Ui<w;AQG];c;e;Wn=>\\<W^;;NOb;Ip;c;Ow<Le;T:PMICR_;TCPBH[;Ma;Ao;\\;a;e;a;:GV;Z;QQ];D]<IUc;WBc;^;q;t;[;H;NWh;EFFT=Vd;RHLI"],["nr>ry;[;i;k<[>`@y=Di?g;m;?SBw;AK\\;KMECm;N@LQV^;l;^;\\=;r<b<P:>RG^<Qd;G\\<WACZ;<p;Lj;c;NY^;:^;IRq;NId<a<LUV"],["Zb<gr;I<BLEJ<Ho;G?<:RALMCKHANIHDV];b;:H[;F<PAb;[;n;JD:N?FS?SDMRCP@P?Z;@PCd;TXCPI<Dd;ATSLEN<PAVECOEAYOf;O;u;l;KDY@a;CY[;?KBMNF?G@KJIe;RC?HYN<PEM=PSLE;NJQWB];^;KDN[<=];d;;f;@P=];?s;<ASH;EM>Gh;D_;E>Il;SN;^;@LEm;:FKRAP<NG=KL?\\;>BLZ;;:GTC:MID;Da;JCMd;e;b;O:KTGDYNQ:CZ;=FCY>@W\\;[;h;A[;=NMJD=QK@DMZ;KBR>G?GBA`;;Y=<EREFOF=@QD>LQJ;;TF[;D<;R@:>UJ<BCJH;GKIH:TENV<MV[;?AHGJDH;ER;Z;^;w;@><Z;DA>KB?CABET@<l;@[;HC`;ND:JJUL];:VB>HJ?P<>LO=;LKBCP?CFQCGQAKIOHK:GN=Z;<LOX];GIFW;Ua;K@:F"],["n`<qt;D@QXI<<IT];"],["v^<os;J@;RG:CF?S"],["^]<eq;LO@LMLM:QFE:FGL;DG>WHK@@CH>N"],["ja<sg<B<@RH;D@?FFBD=HDGB=FMJA;@I[;BD[;C?GO=E"],["t`<ek<F:FH:SH;;LD;BETFL;BLIP=HG>EHM;;G[;>MGF;>CW<EEDAGAH=B@:G@@;IF>"],["r^<mj<H<@F?PFGBD;HB@L<F>=@JJ=@Q>GP:JE>;^;A:IZ;;VA@QOAGGE=QF>@Ed;?=AQ<M@I?;Eb;E:?P=?C@CIDC<:OADA;<LEDK:GSAA;KH@?K>AA;AD=U@KH:BBTC:DG<ABH:BJ>IDG@BDXDL?i;@O"],["lZAae<V`;>Z<b;l;CBDPO>Pb;MBCQCT];g;AMK?];a;OEOLFJ];A_;q;];o<a;m;SOEQP;Fe;IK_;CAk;];a;?Sk;];BGZ;<N><Ht;^<j<l;h<v=Rr;l;f;FG"],["nt;\\i<\\;n;Dr;\\;R?j;o;VWd;Mh;Cb;KBEf;YPYl<ORBFS\\;YNCO[;WCHSCs<f<OZ<M^;SG>Vo;<AEc;Le<@_;YGw;c;m;YUQAk==@S;y<Dw<P;To;LC>WPQAa;ISDQB]<RKNo;p;Mn;?^<TZ;d;NDt;QR>l;\\;^<Dh;[;Z==l<RJKp;U"],["nt;\\i<O<o;VILk<Qy<>g;\\;]<Ck;[;Q=s;RMCYc;]<Sm;@o;NMp;QLA^<o;u;a;D:TQa;@Sc;<e;_;<SL<e;YW]<B[;r;:VOf?BXWV[<BYFi?v=K\\>a=vD_@h=Xp;h;t;UFp<:Z;Z;h;;LV^;KZ;OlAq<v<c<h="],["tgAf\\CER_<v;]<`;]<j;u;Lk;NI;[>n<f;[;h;c;Z;_;q=v;k<\\;a;RPO];<`;];\\<q;r;];VSd;Ud<]<l<q;OTn;_;l;Qf<EORDPTHZ;It<o;H@j<o;Z;A]=h<"],["dw@dbCe;TV[;^;G^;M"],["nnBf\\B_<p<u<^=c>b>PQs>p>_=n<[?v>v>]>q>`>s>x=s>^>[=n<;Le=r<g>p<BC[=t;b=g<@Gm<t;u;Xu<\\;BOp;_;t<]<\\<Up;YZ=_<l@i?l<y;Q\\;F=^=a<x;e;r?u>`?s>e;f;f<[<v<[=[;\\;lBuBZ;Wr>e?];h;"],["pm@^BV\\<TVBX];Z;QACNQ:];HKCCJg;?GM];<CLUJ];@s;C=Bs;Mi<AGo;=i;H];J:;S\\;KHHr;HN=b;PTKNNb;FPGDRZ;GXN:KR<:Kb;<"],["Zm<vv>b<Gp;>TLU>YLG?w;`;QYu?R;tBi<:;l@;nBQ>[;Va<:[<G=SSQSZ;OFq;i;We;Wi<Ee;:m;Uy;Cw<DMI_;UYe;[<Qq;s;[=WWSc;=s;Z<;h;KR>f;XbE<h;Z;n=@VDp;;"],["f`=ta?t<m<Fi;h;[<K_;;c;Rc;<u=q;KQ:q;Wy;:=UCk;^;Gh@a<\\;d;r;IHH:r;Qj;DP^<^<Ac;LYZ;CHu<;Ig;u;o;_;Gs<Rk;R=r;;FCt;JXEb;B\\<_;TBRId;Ep;Ub;WDHKr;F`=?\\<@p<FLQr;_;d;O`;y;h;e<Tc<d;g<p<o;Z;u;n;G<Ah;NXLZ<@v;DQ<Z<MZ<F<[;r;e;P_=`;g;XIVLNBICv;s;::w;A=Dk=Ec;KY"],["jUhPPZ;En=>^;R`;KVi<GY<CJq;@A`;FFm;Ri;Fa;^;c<:GLWAe;Hg<b;Kp<C;?f;e;=SH];?e;O[;@;N[;`;Q<i;v<m;VQXg;JITWl<_;Z;MXy;Is<GH_;n;i;Na;b;g;?Cd<e;LQHc;d;y;^<Uf;_<NK`<=d;GXOh;Md<c<BUCQLq;d;i;J_;p;c;x=c;l;u;f;e<f;;?FRd;XJf;=XBLE@R"],["bD\\a;?XMd=aAc;e;h@g;BYJGd;EZ=sBq;Gb;Hk;t<HZ<JNW`;YXk<JSh;IRWn;Uj;u<R;\\;_;<M\\;?f;P^;@TGf;>@e;"],["na<f>PRj;XKB<HQ?Q^;@RUWQG?C<YD?L];"],["tg?_d;?YRS>];EEBo;:[<FGAGN<>IJ@^;[;VLN>PEHUNCLOL<=m;W[;G<YGQUM];:GKUl;GHId;IRMZ<`;T;`;MDO?K<e;XOBM^;;LQVJZ;ADQVWDSCW>[;=m;GGWa<BIXADGAQNGZ=t<x;t;T;EQ>QRGS];@Yl<EVBNPKX;VRZ<:`;`;f;Rf;?t;Vj;DXU\\;I:APHT\\;`;Z<LH\\<\\;x;>Z<Sr;M`<>b=>NKHGGEd;];Bg;XSA[<p;?Vo<`<O\\;i;Iu<q;QLa<:_;Ne;`;YHWIMg;Y[;[;Q];EYMg;<KJW:ECW@WI"],["fn<qAFC`;Cp;T^;@Db;RH>PLD>`;c;CEB@X];l;Ea;<o;ESi;i;Q_;"],["t`?xx>Q;X_;BJ"],["k=l`<_;c;a;m<Q=Sc;i;Ku;@[;CYn;Jw;d;c<Hi<:c;I[;PYH[;C_;G;Cc;INHa;tBr;Fy<Hc;Z;Ih;Af;g@bAd;Nc=\\@t?f;d;w=KUtOJTKx;oB_;s;<q;GKNa;g;OHE\\;"],["a<^g<>e;G_;G<GWDg;Go;\\;CF[;PGb;h;LMr;Ht;;pB`;Lw;ISVsOx=LdFjE:R^;`;`;HFJt;V<Z;GNPHZ<AEj?AZ;U\\<WXe?AUPq;:[;Gc;=OJc<RGPSE[;P?PM;EZ;O>[;KQL>VMB<VWNa;F?n;IF?l;c;HIC<];W<?RODm;QULMW:c;QAPSWUCw;SA:L];F[;M[;PIUWDGI"],["`ZB\\r;;Qv;F@l;FBLc;N=<k;\\<d;b;n;Hh;B^<Pn<VRb;f<DX[;JCNCKc;E_=s;?_;i;m;O[<];o<Ca;"],["xwBtc;S<q;p;;v;Nd=E`;F^;Ed;DX;`<WXCZ;];<?E];f;<`;GVc;XM\\;u;m;Ce;TNLEh;@Aq<AYH[<f;y;FUHq>;e;d;b;:m;GWB[;Lp;FASk;Ha;IWFW=k<<s;=y;Hb;<q;LRP@Lx;HYDJXB\\;C@b;G`;MJ<PXP"],["\\f=dm>I<SYRY@g;XECW;g;HWCMZ;SSc;CYOIb;Hf;<>G`;\\;Hv;?TVb;Q>Ql;Ht<p;`;h;v;<JGv<YDKZ;Bd;]<]<CORi;:q;GGq;J"],["Zo>ff>Xj;Hh<<r;Jl;Sl;O_;KDDp;Ch;Uh;<RIr;c<h?Ub<c;p<e;p=_;d<_;Z;e;Bo;VW:MG[;?OIOk;Dy;Ki;=[<Rq;XOl;w<Ba;GS:UE[;<a<`;q;@a;\\;?TMX<DIl;Ex;k;X_;@PNWTo<JBh;a;D];AW\\;[;"],["`f<hAj;?Z;RFP=XSL];<MN_;<G=KW>i;XQ"],["hk;oFJTETUA<W"],["rf<]P<_;GIQ:c;GEw;j;S`;:v;@^;EBHT>^;VJ>=TJ<a;Z;Eh;];Xy;@?M"],["tl;Z_;TERW;o;n;i;j;Q>w;n;VX@`;AZ<NLHh;DFNBb;JLVHp<Jt;Rn;`;T:VIXi;Is;Xk;h;Ub;G^;:Z<PHZ;v;H`;;RDDLMTFh;Ih;Rl<V^L@Z?e<><b;wLqCc<^;s;Vo;g;g=WY[<u;OY=Gw;_;u;@OTI>QAa;H];;w;>[;Eo;Ma;"],["[>bu<PQn;];\\;q;b;<LL@p;CPTNL;PYFFFd;=PQPp;X@PTH<RKt;<b;q;U[<g;m<y<_;Q=G"],["\\y<^t?S>Y`;g;QOi;LC^;e;`<Ul;^;@HSj;"],["xd=bRX=HXS^;C\\;SZ;M<N[="],["dl<mSI=];US=AG];Fu;?_;:i;T;q;FIJc;`;GVXBLLBVK>C?c;\\;Id;HVPLAL>TN=Z;RN@XOXS;"],["tjAd@v;b;DEJd;XPZ;=Ba;^;>:VJ?XN<p;SJD^;x;JT?BPXFXVb<`;Z;`;j;D:Xh;^;Lt;I`<SEGf;LR?Nm;CBW[;k<A_;OKQ:];[;Qy;g<o;e;H@h;CTa;=Mf=G:Ak;MYEw;Wk;SVOGA];KIEFEc;>UAg;@_;NVTIYu;WW=Q"],["x`?aALEP<D[;F;Nk;S@_;EI@SO@`;];@e;CFk;FMK:?e;PMTAd<;Si;N[;b;>j;A:Gl;[;f=e;\\;FPARBBFUh;Mr;>Xq;d;Dl;Y\\;MOUV@FUh;J^;?Li;XERS@YIUZ;GA[<\\;K];R[;Z;<"],["\\b>d];m;FQ[;y;<La;Ba;Z;IR@LXQNP:"],["Zh=vl=<y<b;a<TKF[;?]<a;m;:];QGIY\\=i=b;D>d;TV\\<;\\=p;j=>T[;b<c;`;Pn;Aa;^<U\\;FfCh;Z<CHa;LMd;YJAh;MVWf<ONm=c<GI<[;eCi>"],["\\^?[FKT=VYt;=l;DJ[;:OSq;VE?a;m;SD];g<CJ[;Ug;KIP[<Ns;\\;]<];KG[?c;E<g=n<t=xBOFOE[;Wq;Kg;PWh;CQEo;_;<WKK>AQg;k;_;A<KZ<C[;G?GB[;t;M`;=WE:o;G_;OIQ<ILq;AYXIRYL:Ja;CAGN?];_;];Sc;DW_;O=AYBSMK=a;@];JEn;Z;HKUe;VS:MXSFa;\\;Db;UND^;Ch;Jh;TGSt;JF=Lc;PET@FOR?b;Lj;A;OL>XCHOAWMEi;<YKNQ<OOO:Ob;G=Ge;<>OU<=_;X;b;Yf;g;VE:QVKh;e;Pw;PA^;:FOr;b;LVF;XUPL;In;C=HLTDOT;?GJu;Pk;Pb;d<Db<Z;d=p;x;^;@QGKBKJ:FLFAJF^;U:KHQ\\;:j;R\\;?\\;Nf;I=YDDt;JGPT`;M\\;Pb;h;d;@LC`;G?QLe;D<Jt;t=N>HTOFQ?Mb;SZ;BLPCZ;l;`<t;CNJB?TV\\;QAOB[;Ee=f;k;\\;:Hi;Ba;=M\\;Tj;c<<SBON"],["be=ZWf;RZ;<n=_=d;Z=AF[>t;l<b<OL?Ti;LIZ;UVe<=:K<_<Fu;;U>QAk;"],["fc@ai=Ci;q;e;Z<Z;`;:QWZ;Tl;t;DRp;l;^<d;?\\;ITHVXZ;CNTN\\;UDVj;j;E<[;Mc;=SGm;m;Q=Ci;g;Oc;Uc<Y_;=e;Yl;MTK"],["jhAc`<=U\\;V<M^;PP\\;b=h=Z;`<OS_;Qh;f;EJSWc;Ug;[<a;K;JPHDXe;MEGOw;KM;Y"],["ffAwg<:I^;NP`;\\;^;MLHZ;j;r;BTG;g;WDV[;u;SU>KC[;OOEY"],["xm@aa=AGh<Z;R?f;D^<`;NNv;b;HTd;Xf;Lj;Xp;j;f;RT<Xb;\\;T\\;f;];IUYADp;f;AJ^<x;YG?Bn;r;<`;F^;MS<RQGb;f;X<Ld;x;^<>XW=[;MOYMRD`;LTR\\<Dx;\\;Z;KDBr;];Y=QUm;c<m=<QGs;Sa<L>:OWc;MAg<q<w;g;M];`;f;Z;F<IMM_;[<_<_<_;i;g;[;q<]<[;KCDe;[;SAYYa;Q;EXDCS];MLV_;Q"],["lk;e<f;>`;_;>JR\\;Ri;HHP=LKF@>QZ;@BCv;ADXd<JMNHB=TBN?Gi<P=JJPKLBb;JLh;Z;Vd<l;n;LDl;:DHAT\\<Xp;Z;\\;f;CPIAGUQ;KII>Sj;>LZ;N>Xa;P;RY`;M:Jw;J=Eg;Mm;g;MC[;a;GO[;a;;UKq;]<ME[;c;Yq<c;SWCg;`;];BHQc;ODWK[;T?@GIS"],["jZ<jKYv;F\\;GTa;COQI:u<u;NUDFLEZ;Jp;;PC"],["^o;hD@TKx<CLSCGRG;GOHk;;];GW>MP@d;W"],["`e=bUB`;?LCXSAEXPZ;MZ;b;E<VEv;;`<=By;a>FYDSJ[=N;"],["xd=xWBl;=Ra;FNYOYFW"],["nYqU_;XQFBLNFPKDXP<C@:\\;Cl;Yj;w;:C@]<Lo;=LEU:REWEXGO?j;OE=RENON=QAOWJEFS=I^;@\\;F:AXKUAREFK^;>LCDF"],["lp=^JNQl;:`;CHRVMVh;Z;^;TDX=?XLTOZ;A\\;@^;`;PRV>PL:t;TJ:f;h;@\\<P=Dd;h;\\;_;@Q?YJAb;Kb;C@m=Bk>k<w;a;y=k;o<=c;y<j=y<LC@W?c;<WGY<_;PC"],["lf>pDh;UB];RQ`;C@Kh;CJJd<BNE\\;@TNT>^;Rh;Gd;h<Fn<Cn;J`;V<C^;d;\\<Rx;p;ARd;Y\\=f;X^;d;RHx;BVj<`;:>d;e;PU`;:f;Bj;AFo;;i=NK?c;Bw;;i;o<IE[;:a;Xc;j;IBWC_;@OGs;KOM[;CQ<YIg;_<[<u;EMWNa;IS^;g;[;Cc;O>?[<e;g;I:s;SK:=OQU_;O?];B[;PYKS@WW>SCY];Ug;Sg;QA>_;g;e<NA@WJ@Z;XVJ^;:PAv;c<F?TLCDJRCJf;RJ?Z;t;VBd;;\\;Tf;F^<?Z<_;`;?"],["lxAfd<\\;^;<^;CDk;[<"],["^]B^m<M=Oa;H];Z;x;"],["h]Cbt<Ej;S<DI;];Ja;LF"],["h[Cps<JPS\\<a;w;"],["niB\\f<Vf<T;;t;a;=My;a;@N_<"],["ffC\\]<:t<F<E^<EA>k;=c="],["xeCn`<IN=c<HY"],["bjBlq;E@EY@QHJ"],["xmBfh<C\\;OD=a<PE"],["lrCfZ;LKVRI\\;"],["nsCf^;TYVKE`;_;P"],["xlCj_;P?;d;QIDRMF"],["\\hC\\[;IK<u;Jj;"],["dkCjj;Q`;A=<m;"],["`gCfo;L=];\\<A_;"],["\\sCda<EA<y;F]<@f;"],["rlCje<El;WX>k;V];"],["piC\\j<TE:PW\\;"],["jtAny;r;Y^;PV\\;FX^=h;v;`<XLAUFC^;f;L;VRTb;P?LJG^;Vg;\\;\\;K^;@^;PV`;=Nh<PN:p;HY\\;=\\;n;Ax;Jr>:d<CNKMGXSE:d;k;[<m<w;Ug;_;Wo;o<;OWo;Ie;q;c<UEa;c=O[;s;KIg;G?];g;];Ae<y;Uc;=URI^;H"],["^gCxm<o;f<WTS;YV:m;\\;i;f;HP[;JFTw;"],["xbCxs<VTFZ;Kh;I=S_;UB@e;"],["Z`Clq<`;OB^;Yf;GBs;^<G=:u;JWP?HVNUOK=ONG"],["tdCvd;=p<Qn;MNECs<^=UJ?b;>Z<Hl;VXH\\;LEDq<PCD];TSB];F:Bf;K:AP=v;Q\\=ITXTd;p<:t;`;^;>XWh;At;QK;[<a;a;Aa=M@Ex;Nd<<l;Dh<:t;Fl;[;`;MM:_>?i;Ku;MRAEGc<Dg;:e<Cw;<a=FJQq<=e=>g;J<<[<RIFF`;YR;JUTIFc;Bo=JF"],["dmBns<LJ^;GRj;\\=[;Hy;HEDNPGZ;FRCJ^;:XT>f;[;NL:Z<D`;a<KWZ;[<Pk;Bc;Gy;HIPWB];Ei;F<];w;:Le;F_<f;:FW"],["nmBlu;Df;v;n;N[;d;WHU;_;^;e;@F^;;DYXW<_<CWFc;E];F_;Mc=<u;r;o;T;;JTXSZ;Pf;J<d;\\<?h;PTx;f;Kb;];A<p=D^<Hf;E^;Wf>@?Ll<AB@d<C^<q;j=Mo<Q>EZ;IQCJOS:Z;I`;K:Od;?q;S<OZ;MAGNSg=Es;K];[;EES;s;OQCg;?k<@s;"],["jhCZa;@=?s<Fi;Jv;=`<PDLRc;H<VNZ<Rl;ABUe;I]<EKAi;Mc;Eo<<[<Bp;Pr;=v;"],["bnC^m;VGZ;t;>d;k;UE^;[;FCZ;S;>w;j;]<"],["pjCbr;PR>Z;Ml;QCIi;"],["djCZm<Db<Wd=Sh;C<<w<Hi;F>B_;"],["bvC`r;B^<A`;IS@k="],["hvCvu;;Z<E@Aq<"],["Z\\Dvx;?Z;QV<a>@g;JWH`;"],["ZZD\\Yj=fL@`<BN`;fEm;o=Kb;ML:]=K];DQOKBSSu;Ym=g;YMBWCWVOGAYWLQk;>r=CLKe;Cs;c;Y@UPA@c<N?@_;Ac;Wd<QXKMIo;UDCNAs<Jk;<k;Ja;b;>LSX`<@v;JZ<Xd<;m;^;v<JO>o>?o;Li<AQDu<^;=p;JT];"],["nxBfq<KRa;H@Yt;_;"],["hiCxe;B^;LFKNKo;"],["ZnCbg;@p;Q:"],["`vAlb<e;C?Sf;P"],["p[Crb<AVA_;@w;"],["jgCbw<?ITq;<P"],["rhCdk<In;I@Ry;"],["bn?`^;\\;OCQp;MF>f;a;JDJMASi;k;?MS@OSA];o;E=YF_<DMb;Hl;g;<e<P_;=o<LQAWBk;DKYm;<SNc;g;;CKI@a;U;SMK@QK@MM?WHKp<KDOTMBc;Pm;x;p;T:VH=LVf;VH`;r;CNOGEJd;^;Vl;JIf;Rb;=BJ\\;;VDG^;>j;Hp;j<Bt;N>At;D^;?VIDK^;;HNh;@DILD^;GR:DMRB^;YAWSUU[<J];PFDZ;LFHZ;t;CN];T=v;q;Yg;Q@AMLCPc;?K:q;Pe;@_<H@^;G@q;TB\\;V@b;FIf;AJP=^;\\;j;W?M\\;<NG^<Th;Fv<JDHh<Fh;i;JPTNl;>h;NV>b;KJ[;u;KI_;w;AT@t;O:U];Em;PS<OG]<O:k<t;];DWq;OIATYOEPKG@^<Z;HN=NPQJ<x;n;@Jt;d;f;j;f<L`;IJSc;Jd;YHCa;Ar;SZ;=Z;Td;:d;El;Yd;GG:b;Er;Gp<MZ;Gp;Sj;A`;B\\;Q^;UF=v;Q;KR<Z<Nb;@\\;^;`<Bx;Ad<>`;HZ;Lh<WHG\\<B`;[;VER<l;Yb;e;I];];Sc;?c;g;[<Qi;k;i;k;i<Uw;Wm;c;a;AUg;g;MWa;y<g;m<S_<KQ?]<Mg;OQLWWF<SWCA`;RN?`;m;t;_;>_;Kw<w;\\<s;>a;c;^;W<i;GSUJYU\\;"],["phAlj;OS;k;Q[=@QDx;L\\;"],["f[;oq;V;MHDFGJVXED?RWLA?ELS@e;<WDg;=KFQ:g;WKa;C<a;GFCL<XKG<DG;SSGO;<Cf;@Z;FCMX?SQ_;;EGN;>CDFH:<UJ;<LP<AIH<GGT>Db;U`;:JZ;M>BRWF>:RNKR:@Z;BSF@<JRENBDIN:"],["lf<oA^;PBFYL[<p=g;Fc;=];LSH];;QGk;c;GUC;NC@s;X>>Q\\;Lr;:<Kx;CRGBKp;;LJ"],["sH^e<p<>Z;Eh=N=XKBDb;c<BYd;:KQC>w;WDAKSE"],["Onq<];BNUCo;[;u;o;Cg;>Q`;e;NOm;:So;];Ku;M=Z;c;d<ACa;LA>Wj;F>Hn;P`<>EJHJXCJV\\;O\\;N^;E:KTBDx;XVOTRB:d;NXED=d;LD@VIRLZ;c;AHVMh;M=EEOZ;K<SMDO?o;KK"],["`j<jIh;NH^;[;G];WQ="],["^p<bHFRS<OG"],["lk<xQZ;HT?l;@NFV?@Fy<HAEo;CQE"],["fo<fBPRKH<PILEAi;CKFM?QNM;BTEJO<e;O:`;h;t;U<DLQFf;Lj;VBf;YO];FZ;\\;ODUINb;:b;GMSPMa;EROU;];UQJUTEb<VHKg;Mw;FQ=Ok;YQMWTA?GPEPa;=K`;;NM^;;TKf;?p;Ih;Pp;G?O"],["pRrm<:b;Z;XI\\<PBGl;Pb;AF:Z<Eb;J\\;\\;Z;MPo;:q<^;]<HWJo<];<;@:J:>_;G=Iu;:_;PWNs;RM=i;EOB[;;i<AGBY`?L\\;E"],["hp;w?i;OGHe;=>_;Lc;NS];I_;=KSFSISHGG];;KHEBSCOf;AN[;GAJEJk;??JQ^;>BLH=DSL=:SECJCCWn;DJVVHH=AXR>`;GROP>NPH:@RLD@\\;IXRV@^;CLNh;EXO=c=b;GLJJAFFPx;t;CLk;TFb;=HIIU=_<PWGALWO"],["^p=v?i;UKFs;>@_;Wm;g;QM;_;KBGX;v;Jj;Ct<RHFVON=\\;FP:<Pp;HCJFJTFANc;=];CEJ"],["yGxa<h<JBE`;<^;Z;Z;<BLY>y;a;EFa;:;Fw;CC@:QN@n<:m;?K@"],["fs;^f=Cb;B\\;j;GT>N`;e;r;;Z;l;\\;A`=Qf;K:ESON_;?IYW::Z;W@_;A?b;Z;b;?XWIWZ;y;c<i;c;];k;Oi;RTJ;_;QKi;`;U<m;b;PJE];AKOR;;];h>B:w<<Cr>@"],["bo;n?:n;Uv;OKCU:[;FG"],["^m;c@Y>=Hy;Z<;RROL>D`;GJJT?HS@L\\;CXd;PGR;<=:s;b;Q@c;IKKS<YMm;TIP>`;];>];?KGGCa;QAFa;?EE[<W@EKINCXe<Ve<HNA[;>g;YOEo;JCW=BEc<c;O;GMNAIK>Gp<APVJ?t;BAG@W=a;X@<Pl;J\\;AAOv;GRK@];PK\\;=DZ;J=>NLLTD?NV<FC=TZ;TJ:VBLT`;>^;JMTKd;"],["`\\?l[?Y;:WT;"],["vqDrl=>BCh>Kr>[;bBQp<Nc>Hc>Ba<VeA"],["ff<_k;KU=MBSIS<KC;>];YYSAi;];H::EL?Vb;X<JE^;HPW;K>YHML:PGLJRBDHER@DIDHB?PFPP@VT:DMf;<Db;n;FXAB<h;NF@XLD>HIPNJ\\;LLR=Ry;b=WZ;MXQ<[<NMFu<Z;DGIGIH<Sk;G=UBi;IW<KCUNY?EXC@SVK\\;i;BOT?;g;WM"],["`]Elm;@r@>p=:g>>r=?Z<;_;=\\?=c?"],["\\]Exc<:Z>Ap@Ib==c<@]=Fc@"],["vj=`\\=GG[;e<o;e;[;Y[;?KGJ_;r;ADE=_<Hq;=YPYV:Dg<Z;w;b;M>e;FY@m;`;=JKTRNu;l;Xd;Ot<@f;Ln;j;Z;Pp;n;a;h<Bl;t;IV>K\\;LZ;VPV`;f;VbAj;l<Ag=f>c=l>a<@_;Ha;TIRu;NCHm;B_;Oa<d;S\\;i==[=o;[<<SU=c;"],["tl<]XK=KBUOc;G[;J@_;KBK?Kc;<MRCFGh;?<Cl;>J@b;:>?Il;@f;LZ;"],["ve<cZ;XDQNQ@GA;I"],["ll=ne<G_<V[=<y;X;@Ml;UTa;Vf;Rr;NZ<d;x;>WX\\;h<Rd;j;j;TJXt;\\;WZ;Q?o;m;YOm;i;e;Ks<?c;Pk;WMv;SQIL"],["vg;ra=JFMZ;K="],["fn;Zf=:x<g>AIA\\;w;:YHF"],["fk=vq;mU\\<U]LQk<Jg;Eg;NSJD^;Cx<Hn;N`;<\\;FXAx;g;d;=<E\\;BRA=NRHHGNHr<KNG>BZ<b>CLC`=CP];Ma;_;Ka;UYI];CVJLBZ;P\\;n;j;>RXd;BZ;n;d<t;x<j;`;K>>`;Jb;d;P"],["f]>vj<Mf;U=s;JAk;b;g<R@XYVb;CLe;b;"],["bw;mSMRDHKB=VA<AYK;Ca;J;BGJN>MLEJ@"],["rr;kQm;C<_;MIFg<PFZ;_;E;EPI>?ILKf;?PQVC=^;GL;XRB:LS>CTYT<LEL"],["dt;cS>^;K@OC;U"],["t`<cD];NQXW<GNSIO<c;IK;KX[;;EEw;s;EOBEIIHKd=a;P>DENJr;NEFTRJC?GXFRP`;B"],["Z^=nQf;=DBZ;=y;h;];CCI"],["dw;Oh;@DGLHX<=ONA<Un;Ol;d;RH^;<TGHt;?TMIk;:o;IO>GJWG=Z;RR>NX^;Z;TNb;c;];WEQ<k;u;N:[;];:UYOO`;KM"],["b?\\n<VKn;RPC@QX;;^;JDd;GXLBVj;V`;Il;@Xb;D;A\\;FP>j;QNMt;OX:`;Jv;H>=`;I:IMCLo;Gs=;a=Rq;N;a;Ls;;QSG?Oo;WRO>OEc;N>Ng;GUd;BKYJQ?UKC>c;"],["\\`=b_>k>V=Lc;f;Lh;:\\<Q\\<DRh;d;X>XO;Z=KCe;Fo;]<[<OSe;ORU@g;?q;M;Wi<H;QUIEFa=>OF<a;Ck;We;@s<Ek<w<:CU]<DCBIZ<q;;u<Fg;[<Mk;;];YQw><e==q;BIKR==k;n;[;VJh<c;>f;X:^<y;P?P_;@_=TS^;q;TE`;];;OJy;;g;H[;:_;\\;c<De;=w;b;m;^;KR<^;NTXj<Jb<BTc;p;;b<U^;>b;CPQb=JRCR@Z;^;Z;Pf;G\\;Bd;Mf;j;n;^;<n;AZ;^;HBJo<v<KF:TK\\;Ep<<\\;];b;;XMLHNJT<^<Hd;=f;Pt;ERNh;j;f;"],["rm;`u=XYXJ@WYa;@a;`;BX?:YX:JZ;`;@PMFTL:Re;B_=k;[;<Yf;q;M_;S=i;HA[;Da;\\=<\\;F^<BTNDi;Re;Bk;`<Kv;HTCDFCf;[;d<:`;G\\;<h;IZ<<P_;^;SF];r;ST?`=O`;O@]<Z<W:=e;g<d;UIIIa;HWXM];"],["xsAPI=IRUCKBUYCg;I:WXg;E?^;DRA^;ID@TSCEJ<b;a;:@f;SF>RXXZ;v;SJMUEGEj;GHOEKUa;PQ_<GOSDa;k;?U];^;CXOe;E=Qs=B_;e;o<g;w;GJa;c;_;G:`;e;BEJ?a;[;USA?r;];HG??`<Of;:r;@LOd;KDCG]<\\;U?EZ;>r<KECYOEI^;i;^;a;;:LQ;:LWMYHCQOHa;EMMSLa;OM>q;GGG[;L<TI:UC[;<AIa;>e;QIJUk;c;];FIPHDM_;q;UGUe;>KUGS:w;o;KFc;>OEKJQGUc;S>EEg;FG?PM@KUQc;o;W<OJKWUY@KI];Vg;?EVUNPZ;[;Ck;r;c;=WNq;Vg;AEU[;@SIADM_<s;Yk;ODAKTYNa;R@PEGSM=s;s=;If;CRKH@D_;?Kg;c;Oa;N[;S_;HOFMJNXJX?FDX:LIh;;Z;N^;F\\;RZ;\\;Nh;XJZ;Gf;_;`;Mb<:RKv<r;j;JP[;p<_<@U\\<o;TBh;W^;AFc;HHLG=M=a=N_<Tq;=y;[;w;G[<y;K[;_;GSBOJ:V[;CWUi;@s;Qe;_;e;:_;Qy;<ULWMOUAk<F?Z;T^;QH=RFRS<w;s;y<s<PGJOUc;Ie;YGc=w<[;c;q;Q?PIAe;s;Im;C]<^;[;AGHKt;=n<H`;Dn<>Z;LTC?];LA=Kd;G:ITDP;Z;JX<Aa;Ic;KGQe;_;k;:Et;Fj;h;J>\\<f;RDb;\\;VHHLh;\\;Kf;`;^;DRRFp;L\\<Z;h;\\;Nf;L>Y;AHl;^;@T^;b;Bl;`;DJLEf;O<FRTPb;n;^;p<`;r;HRB\\<Nr;`;^<@^;ICCc;QS=V_;a;?Oi;w;U>EXn;h<L\\<`;n;JX:`;I<>N`;h;d;@R_;Z;JVZ;REc;m=b;O;SHQb;`;BJGHLf<Z;h;Jp;^;d<b;n;p;Or;\\;p;TVVXCHHX;JHS^;SB>VBW^<;\\;N:TRh<ALPD=e;\\;=JGLZ<:[;\\;`;@TRb;PJ=\\;`<l>Th;ML`;PF\\<@Of;r;GPTp;Hl;IPR^;Jv;?BBr<Nh;ABAx;IB<^;G^;AJ[;EGQ<\\;TLN\\;<@I^=KB>f;MZ;:l;E=Jp;Z;J;d;YKYa;Ae;KFGZ;i;GHL"],["ZZBRPTB\\<Lh;Ex<k;Ba;c<<]<?Gd;o<"],["nm<dZ<DhC]<BGH<XM^;OHD\\;WZ;D\\;Yf;d;BLj<XT?\\;U?w;^;<L];Z;a;h;[;Py<DOFNLc;j;e<@_<\\;KQGHe;JU==SQs;y;m;Sa;NQj;>\\<=WUMw;@u;S[<KS];A[;m;Eo;d<g=r<u<PkALYU];<KYg;:YEo<d<];"],["tn<pu<FXf;D\\;Z;?Lt;\\;`;\\;Hf;h;PVp;Q?QDa=IORa;D];=a<Vo;<Sd;a<Ai<ISW];MQ;];La;n;>x;CESDu;G_<LAl;Qf;Ck;OKo;s;Ac;QQEk;>i;GGVO`;e<NMV>f;IHGLR`<[;f<?d;i;MKPEZ=C\\;Ob;g;^;Y;Kx;];V@`;d;Vh;;`;EN@R"],["jg;b_=N];Py;t<e<TDDG\\;XDPZ;MT[;AEPQZ;k<Z;OFe;LADa;Ng;Xc;p;U@i;[;QCq;^;BLTT\\<?v;Nx;XV[<>i;=MRTb;Z<n;Rt;>TMN_;f<UPHH=j;Fl;RRBd;p;t;PLDl;Cj;SM]<A[;E[=;?Aq>?;Dg==GEHw;Ys;J=u;O?_;U<"],["h]BfOJ\\<b;r;Dh;Rf;<\\;[;d<BROFDn;TJ@PS=[;b;>d;KXW<OH:];KKE`;Mm;KKQUE[;MGc;e<DG;]<@Wd<c<PCn;D@MKQHe;TF"],["xjApHI:KPDHK\\;BVe;`;<\\;Z;h<APj;x;x;b;DPb;`;?NPx;EZ;J^;r<`<Lt;^;f;^;Z<:l<Ct;Dj;;NSs;<_;Gu;w;i>];c;y;s<c;u<EAGq;ILYe;MGDl<W^<=p;GSG\\;K<Ii;En;_;s>Ym;c;g;M_;B`;a;SP:<Qs;YMDCUGLc;UUa;>KN:Wq;LI=a;MU=g;Mk;OSj;IEg;Gg<ICEu<Sg;H]<;MN[;X@[;i;>];IO:_;`;Hb;d;HIh;x;f;p<A`;Rt=F>Pf;DW^;];@Vb;l;TCHPR`<b;OLVPFHGFi;FH?`;Bh;=V"],["j_=tp=Ab;V@:RUTQd;[;XS:Gc;;]<ISX@b;C>W"],["\\Ubn<e<II?[;F_?KAZ;BH<j<C<Wa;k;?_;Ji;UAUWK@k;JE@m;b;EXM;UNA=URK\\;LP=FYN<@O\\;OTFHOd<QPId;>\\;HA\\;X^<f;Z;K;;Tf;`;d;;?TRb;[;^;e;?"],["lr<jAU@ICc;FING>@Po;Hg;Oo;Je;@>WEOYQDC=YH=JQUOCc;JMNJ?JL=d<>Z<@b;Ul;Il;DDF\\;>=VM<EL<\\;OR"],["nsBtd;A\\;HX:n;c;a;DEJu;"],["rq<^w>=Dd;r;Z;^<b;Td;L>T\\;>=b;V`;d<HXXM>];R_;H_;`;w;b;Gd;];V_;DU\\<EBo;D[<Ik;QWHMh;e;`;];P_<:AWHa;[;[<WM<k@j<:<sBv?QRZ;x;_;H@Z;K"],["na<f>I<K^;C@;Z;g;S==Ma;YSW];=MQQ>YXHHIP=p;Jl;:NJN;Eh;TNM@JP"],["ds@l>BNR?Z;h;u;r;S>M^;s;DGY=q<FYV@^<[;"],["`VjZ=F=G[;@Q@a?IS:m;e;];Hi;f;[;f;@\\;];:Sb;Cp;v;CRJTBb;OR=XKDSp;O<Cx<<Z=?T"],["th;[JX?l;\\;EPJBH^;GHOH;XI:YS>SEDU;@MSCKK=MI>CYh;ITJ"],["nu<sKa;DI^;>TOGc;DGIKJAA_<:ACy;A];:g;BMPK@:a;QIDMNE:US_<Z<?^;WFg;b;YI;>SNGT<PWZ;FX:BLNGR<TH;PFL?NNFLXPB:N`;>LTSP];=?JJHD`;"],["xv@lPi;e<c;e;Is;m;?;w;RIMOM>YG?]<LHFOZ;PBSPJXr;^;Cl<s;P:H^<;POTFn;V^;P:?s;BS`;x;LJ\\;v;Xr;M:=LVb;UQQe;Yc;g;e;If;a;];Bb;V`;;l;OAOh;"],["ty@rNED;UW_;\\;L"],["ps=xB=;HAn;N\\;^;];:UI"],["`\\>dDI@e;QDIIQDCSKE@u;d<K];IGg;OLSe;Q@Me;SFI^;Dd;>BMSEEIDIN<d;Z;`;:Rs;h;\\;HNf;VF;XLS<MJBx<E;;T"],["fp;c?<MH;XPBKXH`<OV>JJ>GEa;l;SDKFF\\;<LWL<d;JP;TJ=JHX=RW=?t;MDAJq;<UJg;Cc<ICWu;BADY?i;K"],["dbDre<;Z<Fj;>b>;p;>`=BHNu;>d;Nx;?^=;`=?^<@j==`=Id=<\\<Cp;:d;Rd;:r<Hh;=x;CR=b=Er<Sd>;t;Pi<?j<@<g;r?En=;b;Kp<=h;Yb>Kr;Ix;S`<_<v?i<^Aq;x=e;n<s;p=_<Z>q<b?_<b=c;b<q;Z<g<d=k;h<Y`;_=j>=<c<v<c=f>y<\\>WNE_;k;Vq;l;?IIV];f;Z;m;Z;e<\\;i;[;Vj;q;N];YN?LYNg;^;Xm<@m;G@Ro;:KZ<a>v;m<j;u<^;q<TWc;X?EZ;_;n;k<d;[=y<f>U;Z;e;D@^<g=v;k<t;m=a;l;a;Z<q;j;]<n<Od;C?Ns;@<j;_=He;Ng;;UTy;LU@u;E=:];O<>i;?YMFO?m;Ds;h;c;Pq;;m<b<c;X[<r<ULCIYD>IQAi;FS:c;h;WF[<t;WDa;ICQ@[;IYd;q<<JPEVa;f<u>b;w>l;_>Nc=<o;To<<c=J_;An;PU:a<FF;Z<V[<>]=@y;R]<Vs;Nu;<Y^;s<FGMh<LMd;i<b;_;d;[<h;s;\\;;l;q;Z;ORa;R;\\;Ub;e;f;m<Z;s<^;]<=?Bo<`;k<Lo;<p;Bj<F_<DOAg;Lg;<RXMD[;=e;@_;^;g<H>=k;Pe;HFNw<JFN]<Z;d;L\\<=d;Jg;^;AHV<a;DCIk;N_<Bw;Pm;;i;Pu<Xc<@T^;c;@FDg;<u;O=GONSLXHM@Z;Z;?FJPMNLP]<N\\<:i;F_;Jj;Kn<=d<ACGb;;h<?t;Sh=<\\;d<f>H\\<VF:\\<Rh;NQJe;Xi>Jc=Bk<H]=<]=>s;;s;B[=:o;F];C]<Ds<<e?Bo;Lr<>r<"],["hZDrv<>b<O>@s;"],["frCZs<@HML:m;DS"],["nrChq<Vk;FVSv<MW?o;"],["pyBvc@DDe;^;EMPe;Z;C"],["hlBdaA<@g;x<P<;NVCO`;g>t>BEe<`<g<l<A:n;u;C<q<b<JU=GPSv;g<r<c=IXr<s=j<_=`;a;"],["lpB^`AWh;[;\\;l;a<"],["dbDre<;Z<Fj;>b>;p;>`=BHNu;>d;Nx;?^=;`=?^<@j==`=Id=<\\<Cp;:d;Rd;:r<Hh;=x;CR=b=Er<Sd>;t;Pi<?j<@<g;r?En=;b;Kp<=h;Yb>Kr;Ix;S`<_<v?i<^Aq;x=e;n<s;p=_<Z>q<b?_<b=c;b<q;Z<g<d=k;h<Y`;_=j>=<c<v<c=f>y<\\>WNE_;k;Vq;l;?IIV];f;Z;m;Z;e<\\;i;[;Vj;q;N];YN?LYNg;^;Xm<@m;G@Ro;:KZ<a>v;m<j;u<^;q<TWc;X?EZ;_;n;k<d;[=y<f>U;Z;e;D@^<g=v;k<t;m=a;l;a;Z<q;j;]<n<Od;C?Ns;@<j;_=He;Ng;;UTy;LU@u;E=:];O<>i;?YMFO?m;Ds;h;c;Pq;;m<b<c;X[<r<ULCIYD>IQAi;FS:c;h;WF[<t;WDa;ICQ@[;IYd;q<<JPEVa;f<u>b;w>l;_>Nc=<o;To<<c=J_;An;PU:a<FF;Z<V[<>]=@y;R]<Vs;Nu;<Y^;s<FGMh<LMd;i<b;_;d;[<h;s;\\;;l;q;Z;ORa;R;\\;Ub;e;f;m<Z;s<^;]<=?Bo<`;k<Lo;<p;Bj<F_<DOAg;Lg;<RXMD[;=e;@_;^;g<H>=k;Pe;HFNw<JFN]<Z;d;L\\<=d;Jg;^;AHV<a;DCIk;N_<Bw;Pm;;i;Pu<Xc<@T^;c;@FDg;<u;O=GONSLXHM@Z;Z;?FJPMNLP]<N\\<:i;F_;Jj;Kn<=d<ACGb;;h<?t;Sh=<\\;d<f>H\\<VF:\\<Rh;NQJe;Xi>Jc=Bk<H]=<]=>s;;s;B[=:o;F];C]<Ds<<e?Bo;Lr<>r<"],["hZDrv<>b<O>@s;"],["frCZs<@HML:m;DS"],["nrChq<Vk;FVSv<MW?o;"],["pyBvc@DDe;^;EMPe;Z;C"],["hlBdaA<@g;x<P<;NVCO`;g>t>BEe<`<g<l<A:n;u;C<q<b<JU=GPSv;g<r<c=IXr<s=j<_=`;a;"],["lpB^`AWh;[;\\;l;a<"],["ls=vB];O_;=IO>MQUr<Yf;T?Nf;RKTh;PJHL^;OB[;];m;M"],["rr;\\w=m;\\;>l;Q>Gu;XWb;G"],["pn<ff>;`?[?>;`AHj;\\=j<y>Xo;<UCm=?g;YaE;e;WQ=g;Ly;<@c;A]<LGRg<Pu<\\;m;^;KXq;>s;m;e=Km;XU:Qc;s<;OSWKa;Z<If=>x>;Z;R<^;Nl;h;\\<v<Er;<Jy;DA^<CDVx<:Fl<?t<Xf;Dl;;b;PEb=="],["^l;\\NU\\;DFE`;@p;G`;o;j;;NFh;PJHh;h;b;Pp>IBNb;Fp;=\\;<x;G^;Bb;=RSJ?P`;v;Hx;Z;>v;PZ;\\<uD`@[>b=u=Ly;BOGHM;Ys;UEI_;G];_;:QcFiEe;c;[@s?@WLo<h<a;f;GXBHKd<:b;];j;En;QEEB_;r;?DIZ;;j<HLUQ_;=];Fm=OYL>x;Yh;KZ;<^;Sl;Gr<<TEp;=Z<@b;Pd<STHNEf;P"],["Zb<hB?QR];R@TT@T=j;LXH>>LOb;OF@HSBAUQEC];BO;_;BW"],["b]?\\=XEf;;TD\\;k;TD?a;^;UEMFs;T>NXFAT\\<TTF;\\;a<PYRFLSPCL@ONH@MXG<s;\\;];r;Ad;d;XJVC^<R^;YRU<:Hf;b;[;b;Bp;Nb;G\\;OASDQ`;JDONS:Kf;Px<o;d;a;JMP];<[<Xm==Z;[=Qc;o;BQw;c;[<D];U;I_;Dm;Em<P@P?Z;H\\;];CY^;WTa;C_<^;S:U"]]},nld:{q:.04,d:[["l_=f_=[DCk<Gs<a;q<i?Fy;n>a?Ro>j=wAFa=i;c<e<a;gAg<i=c=i;y<m;Sg<Z;]@^;y>k;w?m?[<oBg;g;g>^?y>Dc;QKa=q<_=c@r?g<=w<_<i;]<]=d;y<l<^;Z?o;Vi=G[>y;g>c;u@g=gCv<o@g=e?Ck=o<i=g>n<[=f<YZDKhAv;^GrCf==j=_;s;o<e=c;s>k<u=q=\\C];c;u;[;e=oCeEp;_=h<m@x<k?h<g;\\>u=jBoEl?iC\\>]Ex?_Yv;c?r<w?r=`;f<n;vBg>hImEh>]Dh>m>nKaCnCo<ZIQxDo;ZGKZ?p?r<`>n>b<bAn;K`B@^JKt<c=t@e=xEUZBWn;qG?s;j;Fp=i;p=Ln<f<x<d>v;ZA=l=b?WpC[<^?c@t?k?`=a;h;Et=h>n>i;j=o;d<gEr>u>Gi=x<w<c<u@i<g<Vg;h;c>n;w<l<:f=f?nBv;p;:f=f?ZC:j@i;l>m>rDFp=r<b;Eh;oBhA];b;i=G?d=j;t;^=Vl<t;b<p=","\\p;yh<^?s>`?w=^>s=l<n=SZ@c<^?^=f=`@S`Bp;[=b>[<x?Q^?t<t=bCb;J^<qB:m?^<m=G]>e@c=q@g?a>m>o;[;]?","fZ<wt;^>r@\\=j?k;p>m?`>_@Z=[;x<[<Hk;y<\\;e=Z;_>i;a>j;w?\\;k<n=H"],["lDdk;Q^=u;h=u@v>_Ab=k=Ek<q;c;o;u=q;_?Sk?l=[<Cq<q=i;]Av=a;lBMj@n<jB^;p@g=`?Z="],["q=^N`?h>d;\\=c@p;s@g?i>d;m;m<:q;n>a;"],["nf;av<_?^@]=s;Qc;j;s>lAuA"],["b]<gq=s>Ra<_;pEg=bA[;d;H"],["f\\=ow=_Dd;i=[;KUr<MrB="],["^r;oj=mCd@QW^@i?"],["pe>eb>m>Dd;c<h>q;h<:"],["^q=a\\>_A\\=c;k;b@q;"]]},nei:{q:.04,d:[["lDdk;\\>Z<j=Hp;U];y>Z=k<^=c;j;^<x<`<h<>d@q?r<`=Lb=d;RZ?Ch>]?h;h;\\<pBx?n?Z?l;^@];h<Yn;Tj;Z=j=d=hAh<f<b;j;d<Eb=i=xAQp>m>b?EZ<r<j?t<b;l<H\\DDPl;r?`>v;f=b>f=i=^>v;r=n>^;f<p<@`>Xr@mCv@s<fA?l;g;o<q?];q?v@m<l?g;^>a<f=?Z?Qv=`=v=V`<x=x@e=dAa;`;]>=_?Ti=f;u;:o=g=[>[?s<i<];_<c=Um>m<]@k>u=S_=>[;o>Eg?m<k=r=_Ha<g;g<^;c=j=k<jAq?d=]Cb;sCa;y;q;Ja=v;e<Fc=w<u=t;c@@w;o@_@s>];s>=i=O[<B]=x<];i;[<oDm;k;]@s;_BO_<w;c;s>Qq?q<m?q=u=g>Z;_?b=a>d;[>a=m>w>q=a?Uy<\\;k=c=mAKu=hPsGjG]Aj@_<j;^Ar<r=\\<Dl?k=`?Tv=r;d;p;l<r;l=F`Aa=v@u>v;g="],["duBh]EkKcEs<:qF`;g<o=[<Wy;h;c;Aq?[?_<Me=No=p<o;d=FZ<\\<T`?KFp<c>V]=r;g>c;o@:e?f<oBXoEKa>o;m<[;s;[?LoAr<]DRiAc;m>p;aAn>iCZ=]Dn;iDb<y@b>u>dEoHEs@u@y<eDg<mCi;g>u;u=_?g<?m>x;w?b;[>];y>H];i>k?_<a<Fg;`<a<n;a<I]BmF[<u?[>q=u=_;u;F@s>j;u@j;k=\\>y>@_Ag<K]@m<i=q<w?_Bi;q>?u>L[<@k;t<eAnCu@Wq@?_>e<o<m>];u;q=j=]>a>e=u;e=q?_>Ok;x<mFa<o=k<s;]=Ui;s;@c=j=H^;a;pBgAFg;q<a;Eo=n>qDj;k>:i@e?yB:e=u;o;e?mB:e=x<k<d>m;h;g;h<Uv@j<x<d<j=w<v>HhEq>p;c<j;i=g>m>Fs=b;g;l?_=d@s?\\<]?XoCk=a?y@>c>u;e<w<Km<j;o=Eo=t;i;rG@Xm;VyAf=wEd=s@Ls<?]JL_Bg<u=y>_>^;uBp;q@Z?kB\\>c<tKc;hML`BpFy<n@n>Z=h<[;p;q?\\;c@p;w;^@t>`<`=:dDb<wGo;wC^;iCl<_?b<_=bHj=ZJs;v?t=lGlLh>Z=r?VsAu=gJiPu>w<kAQs>a<y<i=Q[=@uPw<e=o=_;a<j;m>@Wa?^;w=hCm<^@k=Fc@[>w>o>wBi?oBKwCnC@f<HjHp>j=b=h>@`B]=^@a;`<v;\\>RFl;hAj<^=p=l=r?FdBi>v?o=p=^He;j=\\AlAm<^MrDpE_?x<Cn<pBy<rB_DdCh<r?^=b;nCa;`In?`=o;fF[Gv>q<bJ]<Z=[?j@y>b>k?`DqDfDZ<^@Z<v@\\;\\@fEhIfFbH[;Z?rEb<lHh>l>p=t<\\Ff=Z<\\I^@lQEdAy;ZBw=r@_?t=q<`>Kr>j@^BdGnEf?vCe<`BWZ@^;Z>Z<\\=f=`<b;n=It>Jf=h<d<w<hDWf>w=\\@d;`?Z=x?`<Z=Rv<i;x@Rr;dCZ?h;d<Xp>d=dDq<ZGg<\\Ak?`F_<b=a<Dc=g;a<s;Ls>g;Gu;s<Qc=[<a;_Ag;g<Ss;Pi;^<f<^>x=^=Eb;qBZ=e?b=y>p;_?b=_Dp=eAZ;i;Ts<`@s;d;_=o;s;To;^<i=Py<j?iBj;m<\\@];Ru=c;e?Ow<t;q=Z;g>Bs>l=y>^@m<h?g;x;g<y>y>g?u;:Ej=v;h>h<x<v;d@j=h>l?h=p=j=r<v>Od=k?^CV\\<n<n<b<`=r<^?v=\\Cn<r=j=t=f=v<`?=l?n?^@xAh>p=^=\\;n<Z=^=l@\\<n;l?AZAj@d>r>f<t=Kj;EvCKl<]=j=m<j;mCk>i;d;k<fGo;h<q<f<k?d<u@Z<gCj?a>f=s<^>:h<n>x@f?dA:b@w<p@\\Ap;\\;d=Ev?m;pAg<Bm>e<y>e>Rc=c;i<g>c<m>\\;k=j;_<:g<a<o=q;y>[;w<_;SPFr>U^<]Rt<eAj<_?d=]>h;U^<w=n<g>T];Sq<`;s>`;_=Eg>g?c;e<@g;s@Aa>u;]CJ_<QERi;hCo;x=w<x=o=b<y<FXg@e?_;i;[;Fm<y;g=e=e<o@k=m>u;s;v;e=x;_?M"],["vlIgh@d;x?i;x<q?w>w?:c=tAm<D[Cy@o;c@d;yC?[=t<e=Fw>Z?a?h>?j;d>Z<^=hAf=t;p=i=`>];^<^;l="],["nfJgb?Qr<Xb>_<Cc@Vc@e;c;]?^;_?m<c=e<]<:w?xD`B"],["xoEik@wA>w<i=_=Wp;i>`<i;nAx<h<j?"],["pv@elA];v;LqFl?eGh<Dg<l=m;nAFn<xFTi;d<]Gl;"],["`eAqeA[<`<s>Cs<y;X_<n<o;Z<Cf=\\;"]]}},places:{can:{halifax:[-225.95,-9.71],toronto:[-267.87,2.08],montreal:[-253.09,-7.75],vancouver:[-376.25,-31.88],calgary:[-354.37,-31.85],winnipeg:[-314.2,-22.21],quebec:[-251.04,-20.88],sudbury:[-273.16,-10.26],saskatoon:[-335.91,-34.3],leamington:[-271.82,6.03],label:[-318.86,-51.67]},usa:{newyork:[-252.02,12.63],houston:[-313.74,63.03],miami:[-263.29,74.44],chicago:[-290.26,15.24],sanfrancisco:[-388.25,19.31],boston:[-246.32,3.6],iowa:[-307.32,12.84],kansas:[-322.69,29.3],detroit:[-279.1,11.94],neworleans:[-298.35,59.87],texas:[-330.86,51.73],losangeles:[-380.16,35.91],label:[-322.37,25.03]},mex:{veracruz:[-318.89,107.83],cdmx:[-329.82,105.13],monterrey:[-331.51,81.16],queretaro:[-334.53,98.21],guadalajara:[-345.24,99.51],tijuana:[-379.22,47.57],sonora:[-364.17,59.64],chihuahua:[-349.58,67.28],puebla:[-324.08,111.18],yucatan:[-291.83,103.66],sinaloa:[-355.2,80.72],label:[-338.31,91.27]},later:{label:[-165.22,218.49]},home:{label:[77.98,-28.58],mill:[79.95,-29.56],rotterdam:[75.98,-27.62]},nld:{rotterdam:[10.87,2.67],maasvlakte:[1.98,2.14],amsterdam:[28.99,-20.95],westland:[7.25,-1.07],denhaag:[10.21,-5.89],bollen:[17.46,-16.1],alkmaar:[25.04,-34.48],flevo:[50.41,-27.98],friesland:[57,-60.67],groningen:[85,-66.17],twente:[88.3,-17.18],utrecht:[36.24,-5.36],eindhoven:[47.11,28.18],kinderdijk:[21.09,6.41],zeeland:[-5.6,25.54],veluwe:[60.29,-11.8]},rhine:[[1.32,-.53],[3.95,.8],[7.58,3.21],[11.2,4.28],[15.48,3.74],[20.1,5.34],[25.7,8.28],[31.3,8.54],[38.88,6.94],[46.45,5.34],[53.7,6.41],[60.95,6.94],[65.23,5.88],[69.85,5.34]]},ranges:{rockies:[[-383.83,-81.72,6],[-378.03,-63.54,7],[-369.68,-47.16,8],[-362.23,-35.18,9],[-358.05,-21.76,8],[-352.4,-5.11,7],[-348.03,8.85,7],[-343.51,20.48,8.5],[-344.53,33.33,6]],coast:[[-381.91,-53.83,5],[-378.19,-39.76,6.5],[-375.12,-25.66,6],[-380.87,-10.36,5],[-382.59,18.35,7],[-382.11,26.52,6]],appal:[[-245.9,-3.54,2.6],[-255.15,9.7,2.2],[-263.96,24.98,2.8],[-274.35,38.65,3]],smocc:[[-358.18,60.77,4.5],[-354.03,73.35,5.5],[-348.9,87.5,5],[-345.8,94.93,4]],smori:[[-330.51,86.23,4],[-328.63,94.62,4.4],[-324.3,102.27,3.8]],andes:[[-223.37,150.09,4],[-233.63,167.11,5],[-240.97,186.16,6],[-240.3,208.57,6],[-228.24,225.54,6.5],[-210.56,237.07,7],[-196.13,250.79,7],[-192.08,270.78,7.5],[-194.89,293.36,8],[-195.48,311.65,8],[-195.7,333.87,6],[-195.42,357.88,5.5],[-193.88,377.54,5]],alps:[[77.4,1.34,3],[81.57,-3.87,4.4],[91.11,-7.19,4.2],[99.63,-6.84,3]],scand:[[87.61,-59.7,3],[95.16,-68.53,3.2],[105.81,-82.87,3.4],[112.63,-90.13,3]],atlas:[[20.17,49.15,3.6],[36.65,42.68,3.2],[57.72,38.01,2.6],[74.52,37.12,2.4]],ethio:[[185.53,125.97,3.4],[192.73,137.58,4],[191.19,150.04,3.4]],drak:[[145.26,301.25,2.8],[154.14,293.68,3.6]],cauc:[[176.34,1.39,3.4],[188.88,2.8,4.4],[198.65,4.5,3.4]]},boxNA:[-547,-176,-134,169],boxSA:[-269,111,-48,415],boxOW:[-42,-240,330,360],boxNL:[-48,-97,122,73],rangeNA:14,rangeNL:8};var id=({q:i,d:e})=>e.map(t=>t.map(n=>{let s=[],r=0,a=0,o=0,l=()=>{let c=0,h=1,d;do d=n.charCodeAt(r++)-58,c+=d%32*h,h*=32;while(d>=32);return c%2?-(c+1)/2:c/2};for(;r<n.length;)a+=l(),o+=l(),s.push([+(a*i).toFixed(3),+(o*i).toFixed(3)]);return s}));var $o=["agri","energy","industry","trade","water","health","tech","other"],En={top:"#0b1c3f",mid:"#2b5585",hor:"#e8a77c",sun:"#ffb978",sunR:.04,glow:1,cloud:.7,night:.35,key:["#ffc391",1.5],amb:.75,exp:1,deep:"#04101f",tint:"#1d5673",fog:.0042,map:0},Mi=[{...En,id:"start",vc:"#0c1a36",veil:[.8,0,0],sunAt:[1,.115,-.3],light:[-.35,.42,.62],pos:[-29.5,2.3,14.2],look:[0,2.7,.2],rel:1,fov:33,sh:[-.215,.03,.03,.06],size:17,m:{veil:[0,0,.92],reach:.5,soft:.2,dusk:.55,pos:[-50,3.6,20],look:[0,2.8,.3],sh:[0,0,.01,-.05],sunAt:[1,.045,-.26]}},{...En,id:"thuismarkt",vc:"#0f2444",veil:[.72,0,0],top:"#14305c",mid:"#4b7ba8",hor:"#c9d3da",sun:"#ffe0b8",sunAt:[1,.3,-.5],glow:.5,night:.3,key:["#ffe2c4",1.7],light:[-.45,.55,.5],amb:.8,fog:.003,deep:"#061a30",tint:"#246585",pos:[-46,25,43],look:[16,0,-9],fov:36,sh:[-.2,0,0,-.16],size:75,m:{veil:[0,0,.92],pos:[-76,40,60],look:[0,0,-4]}},{...En,id:"politiek",vc:"#0f1f38",veil:[0,.74,0],top:"#26384f",mid:"#5b7188",hor:"#8fa0ae",sun:"#dfe6ea",sunAt:[-1,.16,.16],sunR:.035,glow:.35,cloud:.2,night:.45,key:["#dbe6ef",.8],light:[-.5,.7,.4],amb:.9,fog:.0165,deep:"#0c1c2c",tint:"#31566b",pos:[27,10.5,12.5],look:[-22,2.4,-1.5],rel:1,fov:40,sh:[.25,.06,.04,-.2],size:24,m:{veil:[0,0,.94],pos:[40,14,14],look:[-20,2.6,1.5]}},{...En,id:"kansenscan",vc:"#0a1730",veil:[0,.8,0],top:"#071530",mid:"#1f4470",hor:"#5f86a8",sun:"#ffd9ac",sunAt:[.8,.16,-.7],glow:.35,cloud:.25,night:.75,key:["#cfe3ff",1.15],light:[-.55,.62,.35],amb:.8,fog:.0011,deep:"#04122a",tint:"#1b5a80",map:1,pos:[-404,118,226],look:[-262,0,58],fov:34,sh:[.2,.03,0,-.19],size:260,m:{veil:[0,0,.94],pos:[-452,190,296],look:[-292,0,74]}},{...En,id:"handelsassistent",vc:"#0a1730",veil:[0,.8,0],top:"#0a1c3d",mid:"#2d5684",hor:"#8fa9c0",sun:"#ffdcb4",sunAt:[-1,.28,.3],glow:.4,cloud:.4,night:.55,key:["#e2ecff",1.25],light:[-.5,.7,.45],amb:.8,fog:.0032,deep:"#051630",tint:"#1f6186",map:.45,pos:[31,26,32],look:[-15,0,-2],rel:1,fov:36,sh:[.22,.02,0,-.18],size:46,m:{veil:[0,0,.94],pos:[44,44,46],look:[-12,0,2]}},{...En,id:"bewaking",vc:"#071226",veil:[0,.8,0],top:"#040d20",mid:"#122b4c",hor:"#33557a",sun:"#ffd1a0",sunAt:[-1,.075,-.9],sunR:.018,glow:.35,cloud:.35,night:1,key:["#a9c6ef",.55],light:[-.4,.6,.6],amb:.75,exp:1.12,fog:.0036,deep:"#020a18",tint:"#123f5e",pos:[25,8.5,31],look:[-7,1,-3],rel:1,fov:40,sh:[.22,.04,.02,-.17],size:24,m:{veil:[0,0,.95],pos:[30,13,40],look:[-4,1,-2]}},{...En,id:"mexico",vc:"#0a1730",veil:[0,0,0],top:"#0d2349",mid:"#376596",hor:"#a9bccb",sun:"#ffe6c4",sunAt:[-.5,.3,-1],glow:.4,cloud:.2,night:.5,key:["#fff0dc",1.6],light:[-.62,.55,.42],amb:.85,fog:.0021,deep:"#051a33",tint:"#1f6f8a",map:.8,pos:[-318,84,162],look:[-333,0,82],fov:38,sh:[-.17,.01,0,-.19],size:72,m:{veil:[0,0,.9],pos:[-320,150,228],look:[-333,0,82]}},{...En,id:"jouw-scan",vc:"#0a1730",veil:[.62,0,0],top:"#0b1f42",mid:"#24497a",hor:"#7f9cb8",sun:"#ffe6c4",sunAt:[-.8,.5,-.4],sunR:.02,glow:.1,cloud:0,night:.6,key:["#e6efff",1.35],light:[-.55,.62,.35],amb:.85,fog:4e-4,deep:"#051630",tint:"#1c5b80",map:1,pos:[-150,610,640],look:[-150,0,40],fov:34,sh:[-.195,0,0,-.2],size:460,m:{veil:[0,0,.94],reach:.86,pos:[-140,940,900],look:[-142,0,50]}},{...En,id:"advies",vc:"#101d36",veil:[0,.76,0],top:"#17386a",mid:"#5f8fb8",hor:"#f3bf8f",sun:"#ffc78c",sunAt:[-.42,.13,.83],sunR:.036,glow:1,cloud:.9,night:.3,key:["#ffd3a6",1.6],light:[.25,.42,-.75],amb:.8,fog:.006,deep:"#06182b",tint:"#256a80",pos:[15,4.4,-33],look:[-5,2.8,2],rel:1,fov:36,sh:[.17,.05,.02,-.15],size:22,m:{veil:[0,0,.95],pos:[19,5.6,-41]}},{...En,id:"prijzen",vc:"#050d1d",veil:[.42,.42,.42],top:"#050d1e",mid:"#122844",hor:"#2c4a69",sun:"#ffe0b4",sunAt:[-.9,.42,.3],sunR:.012,glow:.3,cloud:.3,night:1,key:["#a9c6ef",.7],light:[.3,.8,.45],amb:.75,fog:.0062,deep:"#030b19",tint:"#123f5e",pos:[42,28,38],look:[-4,1,0],rel:1,fov:42,sh:[0,.5,0,.45],size:30},{...En,id:"contact",vc:"#0c1a36",veil:[.7,0,0],sunAt:[-1,.09,.52],light:[.72,.4,-.45],top:"#0b1f46",mid:"#33608f",hor:"#efac80",pos:[30,1.9,-15.5],look:[0,2.7,0],rel:1,fov:33,sh:[-.21,.02,0,-.27],size:18,m:{veil:[0,0,.72],pos:[40,3,-18]}}],Xi=[[-37,-1,1,1],[-46,0,1,1],[-92,4,1,1],[-172,23,1.14,2.2],[-168,20,1.16,1],[-206,49,1.2,1],[-293,89,1.1,.8],[-150,10,1.03,2.6],[-301,94,1.13,1],[-300,93.6,1.13,1],[-296,92,1.12,1]],sd=[[-124.5,10.2,9.4],[-134.9,15.2,-10.3],[-116.1,10.2,-15.1],[-108.8,4.5,8.3],[-122.9,17.1,-22.6]],Oc={mex:[[-150,10],[-190,34],[-224,62],[-246,81.5],[-258,87.8],[-270,89],[-284,88.6],[-303,95],[-315,104.5]],nl:[[72,-27],[66,-24],[58,-23],[50,-20.3],[40,-14.5],[22,-9],[-40,0],[-100,8],[-150,10]]},el={agri:[[[-356.8,81.3],7],[[-344.5,100],6,.8],[[-336.7,104.9],5,.7]],energy:[[[-338,74.5],7],[[-325,87],6,.85]],industry:[[[-331.5,81.2],6],[[-334.5,98.2],5.5,.85]],trade:[[[-347.5,104.8],5],[[-320.4,107.2],5,.85]],water:[],health:[[[-379,48.4],5.5],[[-348.9,55.4],6,.8],[[-329.4,105.8],5,.7]],tech:[[[-345.2,99.5],6],[[-331.5,81.2],5.5,.8]],other:[]};var rd=new WeakMap;function L_(i,e,t){let n=rd.get(i);if(!n){rd.set(i,n={});for(let a of i)for(let o of a)for(let l=0,c=o.length-1;l<o.length;c=l++){let h=o[c],d=o[l];if(h[1]!==d[1])for(let u=Math.floor(Math.min(h[1],d[1])),f=Math.floor(Math.max(h[1],d[1]));u<=f;u++)(n[u]||(n[u]=[])).push(h,d)}}let s=n[Math.floor(t)],r=!1;if(s)for(let a=0;a<s.length;a+=2){let o=s[a],l=s[a+1];l[1]>t!=o[1]>t&&e<(o[0]-l[0])*(t-l[1])/(o[1]-l[1])+l[0]&&(r=!r)}return r}var F_=i=>{let e=[1e9,1e9,-1e9,-1e9];for(let t of i)for(let[n,s]of t[0])e[0]=Math.min(e[0],n),e[1]=Math.min(e[1],s),e[2]=Math.max(e[2],n),e[3]=Math.max(e[3],s);return e},Gc=(i,e)=>(t,n)=>{let s=0;for(let r=0;r+1<i.length;r++){let a=i[r],o=i[r+1],l=o[0]-a[0],c=o[1]-a[1],h=Math.min(1,Math.max(0,((t-a[0])*l+(n-a[1])*c)/(l*l+c*c))),d=Math.hypot(t-a[0]-l*h,n-a[1]-c*h);s=Math.max(s,(a[2]+(o[2]-a[2])*h)*Math.exp(-d*d/(e*e)))}return s};function N_(i,e){let t=[],n=[],s=[],r=[],a=(u,f,p,x,_)=>{let g=t.length/3;for(let b=0;b<=u;b++){let T=_?(b/u-.5)*3.32:b/u*6.28318,A=Math.hypot(1,x),w=x>5;t.push(Math.cos(T)*p,f,Math.sin(T)*p),n.push(w?0:Math.cos(T)/A,w?1:x/A,w?0:Math.sin(T)/A),s.push(_)}return g},o=(u,f,p)=>{for(let x=0;x<u;x++)r.push(f+x,p+x,f+x+1,f+x+1,p+x,p+x+1)},l=Math.ceil(i/2);o(l,a(l,0,1,0,1),a(l,1,1,0,1)),e&&o(i,a(i,1,1,.5,0),a(i,2,.72,2.2,0));let c=a(i,e?2:1,e?.72:1,9,0),h=t.length/3;t.push(0,3,0),n.push(0,1,0),s.push(0);for(let u=0;u<i;u++)r.push(c+u,h,c+u+1);let d=new br;return d.setAttribute("position",new nt(t,3)),d.setAttribute("normal",new nt(n,3)),d.setAttribute("turn",new nt(s,1)),d.setIndex(r),d}var ad="attribute vec2 cell;attribute float turn;attribute vec4 aH;attribute vec4 aS,aT;uniform float uR,uAmp,uHi;uniform vec4 uRise,uWa,uWb,uScan;varying vec4 vP;varying float vNb;",od=`float sec=dot(aS,uWa)+dot(aT,uWb),q=length(cell-uRise.xy),up=smoothstep(0.,1.,(uRise.z-q)/uRise.w);
  float sq=(length(cell-uScan.xy)-uScan.z)/(uScan.z*.012+1.2),pu=exp(-sq*sq)*uScan.w;
  float h=((aH.x+sec*uHi)*uAmp)*up+pu*.9*uAmp-(1.-up)*1.6,bv=uR*.34,y=position.y<.5?-1.5:position.y<1.5?h-bv:position.y<2.5?h-bv*.12:h;
  vec2 to=normalize((inverse(modelMatrix)*vec4(cameraPosition,1.)).xz-cell+1e-4);mat2 rt=turn>.5?mat2(to.x,to.y,-to.y,to.x):mat2(1.);vec2 xz=rt*position.xz;
  transformed=vec3(cell.x+xz.x*uR,y,cell.y+xz.y*uR);`;function ld({pts:i,r:e,n:t=7,fine:n=!0,base:s,tip:r,hot:a,city:o="#ffc27a"}){let l=N_(t,n),c=i.length,h=new Float32Array(c*2),d=new Float32Array(c*4),u=new Float32Array(c*4),f=new Float32Array(c*4),p=Wi(9);i.forEach((T,A)=>{h[A*2]=T.x,h[A*2+1]=T.z,d.set([T.h,T.city||0,T.nb??T.h,p()],A*4),T.s&&(u.set(T.s.slice(0,4),A*4),f.set(T.s.slice(4,8),A*4))});for(let[T,A,w]of[["cell",h,2],["aH",d,4],["aS",u,4],["aT",f,4]])l.setAttribute(T,new di(A,w));l.instanceCount=c;let x=T=>({value:T}),_={uR:x(e),uAmp:x(1),uHi:x(7),uRise:x(new pt(0,0,1e4,16)),uWa:x(new pt),uWb:x(new pt),uBase:x(Hn(s)),uTip:x(Hn(r)),uHot:x(Hn(a)),uCity:x(Hn(o)),uDim:x(0),uOwn:x(0)},g=new Ct(l,An({gloss:.5,rough:.38,own:_,key:"pin",vertexColors:!1,vhead:ad,norm:"vec2 tn=normalize((inverse(modelMatrix)*vec4(cameraPosition,1.)).xz-cell+1e-4);if(turn>.5)objectNormal.xz=mat2(tn.x,tn.y,-tn.y,tn.x)*objectNormal.xz;",vert:od+"vP=vec4(h,sec,aH.y,aH.w);vNb=(aH.z+sec*uHi*.92)*uAmp;",head:"varying vec4 vP;varying float vNb;uniform vec3 uBase,uTip,uHot,uCity;uniform float uDim,uHi,uOwn;",albedo:`float top=smoothstep(vP.x-2.4,vP.x,vWorld.y),he=clamp(vP.y,0.,1.),rel=clamp(vNb*.16,0.,1.);
      alb=mix(uBase,uTip,clamp(rel*.75+he,0.,1.)*top)*(.9+.2*vP.w);alb=mix(alb,uHot,he*he*top*.75);alb=mix(alb,uBase*.6,uDim);
      occ=mix(.16,1.,smoothstep(vNb-2.2,vNb+.5,vWorld.y));
      float lampje=step(.74,vP.w)*vP.z*smoothstep(vP.x-.5,vP.x-.1,vWorld.y);
      emi+=(uHot*he*top*(.10+.55*uNight)+uCity*lampje*(.06+.95*uNight)+uTip*uOwn*top*.35)*(1.-uDim);emi+=uScanC*scanAt(vWorld.xz)*.55*top;`})),b=new As;return b.onBeforeCompile=T=>{Object.assign(T.uniforms,_,{uScan:At.uScan}),T.vertexShader=T.vertexShader.replace("#include <common>",`#include <common>
`+ad.replace("varying vec4 vP;varying float vNb;","")).replace("#include <begin_vertex>",`#include <begin_vertex>
`+od)},b.customProgramCacheKey=()=>"pind",g.customDepthMaterial=b,g.material.shadowSide=Yt,g.castShadow=g.receiveShadow=!0,g.frustumCulled=!1,g.userData={..._,n:c},g}function ri(i,e,t,n=()=>!0){let[s,r,a,o]=F_(i),l=[],c=new Map,h=e*.866,d=0;for(let u=Math.floor(r/h)*h;u<=o;u+=h,d++){let f=0;for(let p=Math.floor(s/e)*e+(d&1)*e/2;p<=a;p+=e,f++)if(L_(i,p,u)&&n(p,u)){let x={x:p,z:u,...t(p,u)};c.set(f+","+d,x),x.i=f,x.j=d,l.push(x)}}for(let u of l){let f=u.j&1,p=0,x=0;for(let[_,g]of[[-1,0],[1,0],[f?0:-1,-1],[f?1:0,-1],[f?0:-1,1],[f?1:0,1]])p+=c.get(u.i+_+","+(u.j+g))?.h??.2,x++;u.nb=p/x}return l}function cd(i){let e=Object.fromEntries(Object.entries(si.land).map(([S,m])=>[S,id(m)])),t=si.places,n=si.ranges,s=Wi(4),r=new ln,a={},o=(S,m)=>(a[S]=ld(m),a[S].userData.key=S,r.add(a[S]),a[S]),l=(S,m,[y,P],C)=>Math.exp(-((S-y)**2+(m-P)**2)/(C*C)),c=t.nld,h=[[c.rotterdam,5.2,3.4],[c.maasvlakte,3.4,2.6],[c.amsterdam,5,4],[c.denhaag,2.6,2.6],[c.utrecht,3.4,3],[c.eindhoven,3.6,3.4],[c.groningen,2.2,2.4],[c.twente,2,2.6]],d=i?1.3:.94;o("nld",{r:d*.455,n:i?6:8,base:"#33507a",tip:"#8fb2d9",hot:"#ffb45e",pts:ri(e.nld,d,(S,m)=>{let y=0,P=.75+Math.max(0,l(S,m,c.veluwe,14)*1.1);for(let[C,N,B]of h){let L=l(S,m,C,B*1.35);y=Math.max(y,L),P+=N*L*(.35+s()*.85)}return{h:P,city:y>.12?Math.min(1,y*1.6):0}})}),o("nei",{r:d*.455*1.8,n:6,fine:!1,base:"#1b2b45",tip:"#2b4164",hot:"#fff",pts:ri(e.nei,d*1.8,()=>({h:.35+s()*.1}),(S,m)=>S<112&&m>-80&&m<72)});let u=i?3.1:2.15,f=(S,m,y)=>{let P=S.map(C=>Gc(n[C],m));return(C,N)=>.7+P.reduce((B,L)=>Math.max(B,L(C,N)),0)*y},p=f(["rockies","coast","appal"],9,.42);o("noord",{r:u*.455,n:6,fine:!i,base:"#2f4768",tip:"#6f8fb5",hot:"#fff",pts:["usa","can"].flatMap(S=>ri(e[S],u,(m,y)=>({h:p(m,y)})))});let x=f(["andes"],9,.42),_=f(["alps","scand","atlas","ethio","drak","cauc"].filter(S=>n[S]),9,.45);o("rest",{r:u*1.12*.455,n:5,fine:!1,base:"#26395a",tip:"#587499",hot:"#fff",pts:[...ri(e.cam,u*.8,()=>({h:.6})),...ri(e.sam,u*1.12,(S,m)=>({h:x(S,m)})),...ri(e.grl,u*1.12,()=>({h:.8}))]}),o("old",{r:u*1.12*.455,n:5,fine:!1,base:"#26395a",tip:"#587499",hot:"#fff",pts:ri(e.old,u*1.12,(S,m)=>({h:_(S,m)}),(S,m)=>S<225&&m<300)}),o("hol",{r:.4,n:6,base:"#c9742a",tip:"#ffb868",hot:"#ffd9a6",pts:ri(e.hol,.88,()=>({h:1.6+s()*.5}))}).userData.uOwn.value=1;let g=i?1.05:.74,b=Gc(n.smocc,6.5),T=Gc(n.smori,5),A=["cdmx","monterrey","guadalajara","queretaro","puebla","tijuana","veracruz"].map(S=>t.mex[S]);o("mex",{r:g*.455,n:i?6:8,base:"#0d3b3c",tip:"#2fa37f",hot:"#a8ffd8",pts:ri(e.mex,g,(S,m)=>{let y=Math.max(...A.map((P,C)=>l(S,m,P,C?2:3)));return{h:.8+b(S,m)*.38+T(S,m)*.4+y*(.5+s()*1.1),city:y>.2?y:0,s:$o.map(P=>P==="other"?.3:Math.min(1,el[P].reduce((C,[N,B,L=1])=>Math.max(C,L*l(S,m,N,B)),0)))}})});let w=$o.map(()=>0);return{f:a,group:r,W:w,polys:e,sector(S,m,y=1){$o.forEach((P,C)=>{w[C]+=((P===S?y:0)-w[C])*m}),a.mex.userData.uWa.value.fromArray(w,0),a.mex.userData.uWb.value.fromArray(w,4)}}}function hd(i=4){let e=new ln;e.userData.items=[];for(let t=0;t<i;t++){let n=[],r=o=>5.6*Math.exp(-o*o/6.2);for(let o=-11;o<=11;o++)for(let l=-10;l<=10;l++){let c=(l+(o&1)*.5)*.58,h=o*.58*.866,d=Math.hypot(c,h);d<5.2&&n.push({x:c,z:h,h:.45+r(d),nb:.45+r(d+.4),s:[Math.exp(-d*d/7),0,0,0,0,0,0,0]})}let a=ld({pts:n,r:.58*.455,n:8,base:"#14305a",tip:"#3f86c9",hot:"#bfe8ff"});a.userData.uHi.value=0,a.userData.s=0,a.userData.uRise.value.set(0,0,0,4),a.visible=!1,e.add(a),e.userData.items.push(a)}return e}function ud(){let i=new ys([...Oc.nl,...Oc.mex.slice(1)].map(h=>new F(h[0],0,h[1]))),e=260,t=[],n=[],s=[],r=[],a=i.getLength();for(let h=0;h<=e;h++){let d=i.getPointAt(h/e),u=i.getTangentAt(h/e);t.push(d.x,.5,d.z,d.x,.5,d.z),s.push(-u.z,u.x,u.z,-u.x),n.push(h/e,0,h/e,1),h<e&&r.push(h*2,h*2+1,h*2+2,h*2+1,h*2+3,h*2+2)}let o=new bt;o.setAttribute("position",new nt(t,3)),o.setAttribute("uv",new nt(n,2)),o.setAttribute("side",new nt(s,2)),o.setIndex(r);let l={uTime:At.uTime,uW:{value:1},uDraw:{value:1},uFade:{value:0},uFlow:{value:1},uC:{value:new Ze("#ffd9a4")}},c=new Ct(o,new Gt({uniforms:l,transparent:!0,premultipliedAlpha:!0,depthWrite:!1,side:Yt,blending:Gi,vertexShader:"attribute vec2 side;varying vec2 vU;uniform float uW;void main(){vU=uv;vec3 p=position;p.xz+=side*uW*3.;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:`varying vec2 vU;uniform float uTime,uDraw,uFade,uFlow;uniform vec3 uC;void main(){float c=abs(vU.y-.5)*2.,w=fwidth(c),core=smoothstep(.065+w,.065-w*.3,c),halo=exp(-c*c*11.)*.16;
      float x=vU.x*3.-uTime*.16*sign(uFlow+.001),q=fract(uFlow>=0.?x:-x),pu=pow(q,9.);float e=step(vU.x,uDraw)*smoothstep(0.,.02,vU.x)*smoothstep(1.,.985,vU.x);
      gl_FragColor=vec4(uC*((core*.26+halo*.45)+(core*1.1+halo*3.2)*pu)*e*uFade,0.);}`}));return c.frustumCulled=!1,c.renderOrder=3,c.userData={...l,curve:i,len:a},c}function dd(){let i={uV:{value:new F},uR:{value:.66},uF:{value:.3},uK:{value:0},uVC:{value:new Ze},uVig:{value:1}},e=new Ct(new Ni(2,2),new Gt({uniforms:{...At,...i},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vQ;void main(){vQ=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vQ;uniform vec3 uV,uVC;uniform float uR,uF,uK,uVig;${Ns}
      void main(){float l=uV.x*smoothstep(.70,.05,vQ.x),r=uV.y*smoothstep(.32,.90,vQ.x),b=uV.z*smoothstep(uR,uR-uF,vQ.y);
        float a=max(max(l,r),b),k=uK*smoothstep(.58,.80,vQ.y)*(1.-a);vec2 c=vQ-.5;float vg=smoothstep(.35,.95,length(c*vec2(1.,.9)))*.34*uVig*(1.-a);float s=max(a+k+vg,.0001);
        gl_FragColor=vec4((uVC*a+vec3(.03,.07,.16)*k+vec3(.01,.02,.05)*vg)/s,min(1.,a+k+vg)+tint()*2.*step(.002,s));}`}));return e.frustumCulled=!1,e.renderOrder=90,e.userData=i,e}var Tn=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),ut=(i,e,t)=>i+(e-i)*t,Rt=(i,e,t)=>(t=Tn((t-i)/(e-i)),t*t*(3-2*t)),kc={top:"uTop",mid:"uMid",hor:"uHor",sun:"uSun",deep:"uDeep",tint:"uTint"},fd={fog:"uFog",night:"uNight",cloud:"uCloud",glow:"uGlow",sunR:"uSunR",amb:"uAmb",exp:"uExp",map:"uMap"},Hc=i=>new Promise((e,t)=>new vr().load(i,n=>{n.generateMipmaps=!1,n.minFilter=Nt,e(n)},void 0,t)),Vc=(i,e,t,n,s)=>.5*(2*e+(t-i)*s+(2*i-5*e+4*t-n)*s*s+(3*e-i-3*t+n)*s*s*s);for(let i of Mi){for(let e in kc)i[e+"L"]=Hn(i[e]);i.keyL=Hn(i.key[0]).multiplyScalar(i.key[1]),i.vcL=new Ze(i.vc)}var Ur=3e3,Br=[78,-28],tl=[-315,104];async function dy(i,{base:e="/assets/sea/",logo:t="/assets/logo.svg",small:n=!1,reduced:s=!1}={}){let r=new Yo({canvas:i,antialias:!0,powerPreference:"high-performance"});r.outputColorSpace=Di,r.shadowMap.enabled=!0,r.shadowMap.type=Bi,r.autoClear=!1;let a=new Image;a.src=t;let[o,l,c]=await Promise.all([Hc(e+"coast-na.png"),Hc(e+"coast-ow.png"),Hc(e+"coast-nl.png"),a.decode().catch(()=>{})]),h=new Qs,d=new Jt(40,1,.5,3200),u=new Jt(40,1,.5,3200),f=new Sr("#fff",Math.PI);f.castShadow=!0,f.shadow.mapSize.setScalar(2048),f.shadow.bias=-5e-4,f.shadow.normalBias=.03,h.add(f,f.target);let p=()=>new Promise(we=>setTimeout(we)),x=ju(),_=Qu({na:{tex:o,box:si.boxNA},ow:{tex:l,box:si.boxOW},nl:{tex:c,box:si.boxNL}},n);h.add(x,_),await p();let g=td(a.width?a:null),b=nd();h.add(g,b),await p();let T=cd(n);h.add(T.group),await p();let A=hd(),w=ud(),S=dd(),m=T.f,y=w.userData.curve;h.add(A,w,S),r.shadowMap.autoUpdate=!1;let P=new en(16,16,{depthBuffer:!0});ni.uMir.value=P.texture;let C=new ot,N=1,B=1,L=!1,R={p:0,lands:T,cam:d,rd:r,scene:h,pick:null,dir:1,mouse:[0,0],renderer:r,places:si.places,vec:(we,I,De)=>new F(we,I,De),info:{}};R.size=(we,I,De)=>{N=we,B=I,L=we/I<.8,r.setPixelRatio(De),r.setSize(we,I,!1);let de=Math.min(1,1100/(Math.max(we,I)*De))*(n?.7:.85);P.setSize(Math.max(8,we*De*de|0),Math.max(8,I*De*de|0));let it=I*De;for(let J of[g.userData.lamps,b.children[2]])J.userData.uH.value=it};let O=we=>we.map(I=>new F(...I)),W=[[-201,0,12],[-184,0,4],[-174,0,33]];R.topics=O(sd),R.bakens=O(W.map(we=>[we[0],6.2,we[2]])),R.punt={nl:new F(78,6,-28),mex:new F(-334,9,88),straks:O([[-322,8,-40],[-326,8,26]])},R.spots=Object.fromEntries(Object.entries(el).map(([we,I])=>[we,I.map(([De])=>new F(De[0],9.4,De[1]))]));let H=new F,$=new F,V=new F,K=new F,re=new F,le=[0,0],Le=we=>{let I=Mi[Tn(we,0,Mi.length-1)];return L&&I.m?I.M||(I.M={...I,...I.m}):I},Q=Mi.find(we=>we.id==="jouw-scan"),ge=0,Ae=new F,Pe=new F,he=new F,Oe=new F,dt=new F;R.demo={on:!1,s:"agri",dir:1,phase:"kies",t:0,focus:null,denk:!1},R.STOPS=[.24,.38,.52,.73,1];let ke=new F(Br[0],3,Br[1]),et=new F(-333,4,90);R.stop=(we,I=new F)=>{let De=R.demo;if(we===4)return I.copy(De.dir>0?R.spots[De.s]?.[0]||et:ke);let de=R.STOPS[we];return y.getPointAt(De.dir>0?de:1-de,I)};let rt=(we,I)=>Math.max(I,we/.62*B/(N*(1-2*Math.abs(L?0:R.demo.shift||0)))),ee=new F(.01,.74,.67).normalize(),ue=[-1,1,-1,1];R.piece=(we,I=new F)=>{if(R.stop(we,I),we===4)return I;let De=R.demo,de=R.STOPS[we];y.getTangentAt(De.dir>0?de:1-de,dt);let it=Math.sign(dt.x)*ue[we]*(6+7*(De.ps||1));return I.x+=-dt.z*it,I.z+=dt.x*it,I};let ce=(we,I)=>{let De=R.demo;if(De.phase==="vaar"){let it=De.dir>0?De.t:1-De.t;y.getPointAt(Tn(it),he),y.getTangentAt(Tn(it),dt).multiplyScalar(De.dir),Pe.copy(he).addScaledVector(dt,L?6:14),Ae.copy(he).addScaledVector(dt,L?-80:-62),Ae.y=L?92:50,Ae.z+=32}else De.phase==="plan"&&De.focus!=null?(R.piece(De.focus,Pe),De.focus<4&&(Pe.y=3),Ae.copy(Pe).add(he.set(14,40,60).multiplyScalar(.95*(L?1.25:1)))):De.phase==="plan"?(y.getPointAt(0,he),y.getPointAt(1,Oe),Pe.copy(he).lerp(Oe,.5),Pe.z-=4,Ae.copy(Pe).addScaledVector(ee,rt(Math.abs(he.x-Oe.x)+(L?70:130),400))):De.phase==="doel"?(De.dir>0?Pe.set(-333,0,86):Pe.set(74,0,-26),Ae.copy(Pe).addScaledVector(ee,De.dir>0?rt(L?92:120,150):rt(70,120))):(Pe.set(-150,0,L?40:48),Ae.copy(Pe).addScaledVector(ee,rt(L?540:560,640)));let de=I?1:1-Math.exp(-we*(De.phase==="vaar"?3.2:2.1));De.pos=(De.pos||Ae.clone()).lerp(Ae,de),De.look=(De.look||Pe.clone()).lerp(Pe,de)},be={t:0,rise:0},_e=11,qe=480,Ie=[],tt="",at=0;return R.frame=(we,I)=>{let De=s||I>.5;ge=s?+R.demo.on:Tn(ge+(R.demo.on?I*1.1:-I*1.6));let de=Rt(0,1,ge),it=1-Math.exp(-I*3),J=R.demo;(J.on||ge)&&ce(I,s||!J.pos),!ge&&!J.on&&(J.pos=J.look=null);let He=Tn(R.p,0,Mi.length-1),Ce=Math.min(Math.floor(He),Mi.length-2),Ge=He-Ce,E=Rt(0,1,Ge),v=Le(Ce),G=Le(Ce+1),te=s?3:we;At.uTime.value=te;for(let ye in kc)At[kc[ye]].value.copy(v[ye+"L"]).lerp(G[ye+"L"],E).lerp(Q[ye+"L"],de);for(let ye in fd)At[fd[ye]].value=ut(ye==="fog"?Math.exp(ut(Math.log(v.fog),Math.log(G.fog),E)):ut(v[ye],G[ye],E),ye==="fog"&&de?Q.fog*Math.min(1,520/J.pos.distanceTo(J.look)):Q[ye],de);Mi.forEach((ye,We)=>{let Je=L&&R.boven?.[We]||0;Ie[We]=De||!Ie[We]||!Je?Je:ut(Ie[We],Je,it)}),At.uKey.value.copy(v.keyL).lerp(G.keyL,E).lerp(Q.keyL,de),At.uSunDir.value.set(...v.sunAt).normalize().lerp(H.set(...G.sunAt).normalize(),E),At.uSunDir.value.lengthSq()<.05&&(At.uSunDir.value.y+=.4),At.uSunDir.value.normalize();{let ye=S.userData,We=v.veil,Je=G.veil,_t=1-de;ye.uV.value.set(ut(We[0],Je[0],E)*_t,ut(We[1],Je[1],E)*_t,ut(We[2],Je[2],E)*_t);let Pt=(bi,Ki)=>Ie[Ki]?1.12-Ie[Ki]:N<600&&L?(bi.reach||.66)+Math.max(0,1.95-B/N)*(bi.soft?.1:.4):Math.min(.66,bi.reach||1),Dt=(bi,Ki)=>Ie[Ki]?.17:bi.soft||.3;ye.uR.value=ut(Pt(v,Ce),Pt(G,Ce+1),E),ye.uF.value=ut(Dt(v,Ce),Dt(G,Ce+1),E),ye.uK.value=ut(v.dusk||0,G.dusk||0,E)*_t,ye.uVC.value.copy(v.vcL).lerp(G.vcL,E).lerp(Q.vcL,de),ye.uVig.value=1}let j=Xi[Ce],se=Xi[Ce+1],fe=Math.hypot(j[0]-se[0],j[1]-se[1])>100,Z,q,oe,Re;if(fe){let ye=E<.5?j:se;[Z,q]=ye,oe=ye[2],Re=ye[3]*Math.max(.001,Rt(0,1,Math.abs(E-.5)*2.6-.3))}else{let ye=Pt=>Xi[Tn(Pt,0,Xi.length-1)],We=(Pt,Dt)=>Math.hypot(Pt[0]-Dt[0],Pt[1]-Dt[1])>100?Dt:Pt,Je=We(ye(Ce-1),j),_t=We(ye(Ce+2),se);Z=Vc(Je[0],j[0],se[0],_t[0],E),q=Vc(Je[1],j[1],se[1],_t[1],E),oe=ut(j[2],se[2],E),Re=ut(j[3],se[3],E)}if(oe*=Math.PI,de>.3){let ye=/kies|doel/.test(J.phase)?.13:J.phase==="plan"?.965:Tn(J.t,.01,.985),We=J.dir>0?ye:1-ye;y.getPointAt(We,he),y.getTangentAt(We,dt).multiplyScalar(J.dir),Z=he.x,q=he.z,oe=Math.atan2(-dt.z,dt.x);let Je=.3+.7*Rt(.02,.26,We),_t=J.phase==="vaar"?1.3*Je:J.phase==="plan"&&J.focus!=null?Je:/kies|doel/.test(J.phase)?2:2.6*Je;J.big=ut(J.big||_t,_t,it*.8),Re=J.big}g.scale.setScalar(Re),ni.uShipS.value=Re,g.userData.lamps.userData.uS.value=Re;let D=L?1.6:1.1;g.position.set(Z,Math.sin(te*.7)*.05*D,q),g.rotation.set(Math.sin(te*.46)*.009*D,oe,Math.sin(te*.6)*.006*D,"YXZ"),ni.uShip.value.set(Z,q,Math.cos(oe),-Math.sin(oe)),ni.uWake.value=fe?Rt(.3,1,Math.abs(E-.5)*2):1;let Y=(ye,We)=>{let Je=Le(ye),_t=Xi[Tn(ye,0,Xi.length-1)],Pt=Je.rel?1:0;return[Je[We][0]+Pt*_t[0],Je[We][1],Je[We][2]+Pt*_t[1]]},ie=Ge<.5?4*Ge*Ge*Ge:1-Math.pow(-2*Ge+2,3)/2,ae=ut(Ge,ie,.75),pe=v.rel&&G.rel&&!fe?[Z-ut(j[0],se[0],ae),q-ut(j[1],se[1],ae)]:[0,0],Se=ye=>{let We=Y(Ce-1,ye),Je=Y(Ce,ye),_t=Y(Ce+1,ye),Pt=Y(Ce+2,ye);return[0,1,2].map(Dt=>ut(Je[Dt],_t[Dt],ae)*.8+Vc(We[Dt],Je[Dt],_t[Dt],Pt[Dt],ae)*.2)};K.set(...Se("pos")),V.set(...Se("look")),K.x+=pe[0],V.x+=pe[0],K.z+=pe[1],V.z+=pe[1],de&&(K.lerp(J.pos,de),V.lerp(J.look,de)),K.y=Math.max(K.y,1);let ze=1-Math.exp(-I*3);le[0]+=(R.mouse[0]-le[0])*ze,le[1]+=(R.mouse[1]-le[1])*ze;let ne=K.distanceTo(V);s||(H.subVectors(K,V).applyAxisAngle(Zt.DEFAULT_UP,-le[0]*.055+Math.sin(we*(L?.24:.11))*(L?.03:.012)),K.copy(V).add(H),K.y=Math.max(1,K.y+(le[1]*.025+Math.sin(we*.19)*.005)*ne));let je=R.pick&&R.spots[R.pick];if(je?.length?(R.zoom=De?1:Math.min(1,(R.zoom||0)+I*.9),R.zp=je.reduce((ye,We)=>ye.add(We),new F).divideScalar(je.length).setY(0)):R.zoom=Math.max(0,(R.zoom||0)-I*1.2),R.zoom>0&&R.zp){let ye=Rt(0,1,R.zoom);re.subVectors(K,V).multiplyScalar(L?.8:.74).add(R.zp),K.lerp(re,ye),V.lerp(R.zp,ye)}d.fov=ut(ut(v.fov,G.fov,E),Q.fov,de)*(L?1.08:1),d.aspect=N/B,d.position.copy(K);let Fe=L?2:0,xe=56/B,$e=(ye,We)=>Ie[We]?(xe+Ie[We])/2-.5+(ye.op||0)*(Ie[We]-xe):ye.sh[Fe+1],Et=ye=>Ie[ye]?Tn((Ie[ye]-xe)/.42,.42,1):1,Qt=ut(v.sh[Fe],G.sh[Fe],E),yi=ut($e(v,Ce),$e(G,Ce+1),E);{let ye=ut(ut(Et(Ce),Et(Ce+1),E),1,de);ye<1&&(d.fov=Math.atan(Math.tan(d.fov*.00872665)/ye**.8)/.00872665)}L&&N<600&&He<1&&(yi+=Math.max(0,1.95-B/N)*.12*(1-E)),Qt=ut(Qt,L?0:J.shift||0,de),J.oy=ut(J.oy??-.29,L?J.boven?(xe+J.boven)/2-.5:-.29:0,De?1:it),yi=ut(yi,J.oy,de),d.setViewOffset(N,B,Qt*N,-yi*B,N,B),d.lookAt(V),d.updateMatrixWorld();let Us=J.phase==="vaar"||J.phase==="doel"?80:J.focus!=null?60:460,kn=ut(ut(ut(v.size,G.size,E),Us,de),50,Rt(0,1,R.zoom||0)*+(He>5)),wn=f.shadow.camera;H.set(...v.light).normalize().lerp($.set(...G.light).normalize(),E).normalize(),At.uKeyDir.value.copy(H),re.copy(V),kn<60&&re.set(Z,0,q).lerp(V,.3),re.y=0,f.target.position.copy(re),f.position.copy(re).addScaledVector(H,kn*2+30),wn.left=wn.bottom=-kn,wn.right=wn.top=kn,wn.near=1,wn.far=kn*4+80,wn.updateProjectionMatrix(),_.position.set(ut(K.x,V.x,.25),0,ut(K.z,V.z,.25));let Ji=Math.max(Rt(2.5,2.85,He)*(1-Rt(3.6,3.95,He)),0)*(1-de);Ji>.01||J.denk?be.t+=I*(be.rise<qe?1.25:1):He<2.3&&!J.on?be.t=be.rise=0:be.t=0;{let ye=be.t%_e,We=14+Rt(0,1,Tn(ye/6.4))*(qe+90),Je=J.on&&J.dir<0?tl:Br,_t=(J.denk?1:Ji)*(1-Rt(5.4,6.4,ye))*Rt(0,.5,ye);At.uScan.value.set(Je[0],Je[1],We,s?0:_t),De||He>3.95||J.on||He>3.4?be.rise=He<2.3&&!J.on?0:Ur:Ji&&(be.rise=Math.max(be.rise,We))}let dn=m.mex.userData.uRise.value;be.rise>=Ur?(dn.z=De||dn.z<1||dn.z>=260?Ur:dn.z+I*130,dn.z<Ur&&dn.x!==tl[0]&&dn.set(tl[0],tl[1],0,30)):dn.set(Br[0],Br[1],be.rise,34),ni.uRadar.value=Rt(4.4,4.9,He)*(1-Rt(5.1,5.6,He))*(1-de);{let ye=Math.max(Rt(2.2,2.7,He),de),We=de>0||He>2.45&&He<7.75,Je=Math.max(de*(/vaar|doel/.test(J.phase)||J.focus!=null?0:1),Rt(6.4,7,He)*(1-Rt(7,7.6,He))*(1-de));Nc.value=ye,m.nld.visible=m.nei.visible=ye<1,m.nld.position.y=m.nei.position.y=-9*ye,m.old.visible=m.hol.visible=m.rest.visible=We,m.noord.visible=We,m.old.position.y=m.hol.position.y=-5*(1-ye),m.mex.visible=He>2.45||de>0,m.mex.userData.uAmp.value=ut(He>7.4&&!de?1.25:1,1.7,Je),m.hol.userData.uAmp.value=ut(1.2,3.2,Je);let _t=kn>40;for(let Pt in m)m[Pt].castShadow=_t;m.mex.castShadow=_t||He>7.5,w.visible=We}let Or=de>.5?J.phase==="plan"&&J.focus!==4?null:J.s:He>5.4&&He<6.6?R.pick||R.hot:null,Bs=/kies|doel/.test(J.phase)&&de>.5;T.sector(Bs?J.s:Or,De?1:1-Math.exp(-I*2.6)),m.mex.userData.uHi.value=ut(7,9,Bs?1:0);{let ye=w.userData,We=Math.min(1,ne/520);ye.uW.value=ut(.5,2.3,We)*(L?1.35:1),ye.uFade.value=Math.max(Rt(2.7,3.1,He)*(1-Rt(7.4,7.7,He))*(1-.55*Rt(3.4,3.9,He)*(1-Rt(6.5,6.9,He))),de),ye.uFlow.value=de>.5?J.dir:R.dir}{let ye=de>.4?J.focus!=null||J.phase==="vaar"?1:L?3:2.3:1;J.ps=ut(J.ps||ye,ye,De?1:it);let We=!de&&He>3.45&&He<4.6;A.visible=de>.4||We,A.userData.items.forEach((Je,_t)=>{let Pt=We?_t<3:de>.4&&!J.compare&&(J.phase==="plan"||J.phase==="vaar"&&J.t>R.STOPS[_t]-.06);Je.userData.s=De?+Pt:ut(Je.userData.s,+Pt,1-Math.exp(-I*(2.4-_t*.3)));let Dt=Je.userData.s;Je.visible=Dt>.01,Je.visible&&(We?Je.position.set(...W[_t]||W[0]):R.piece(_t,Je.position),Je.position.y=0,Je.scale.setScalar(de>.4?J.ps*1.15:.8),Je.userData.uRise.value.z=Dt*9.4,Je.userData.uAmp.value=.25+Dt*.75,Je.userData.uWa.value.x=de>.4&&J.focus===_t?1:We?.8:.5)})}if(b.visible=He>7.3&&He<8.7&&!de,b.visible){let ye=Rt(7.3,8,He);b.position.set(Z+9-ye*5.5,.02+Math.sin(te*1.4)*.04,q+12.5-ye*5.2),b.scale.setScalar(1.25),b.rotation.set(Math.sin(te*1.2)*.03,oe-.12+ye*.04,Math.sin(te*1.7)*.03+.03,"YXZ")}{let ye=[K.x,K.y,K.z,V.x,V.z,kn].map(Je=>Je.toFixed(1)).join(),We=ye!==tt||R.zoom>0&&R.zoom<1;tt=ye,r.shadowMap.needsUpdate=++at%(We?n?2:1:n?6:4)===0||at<3||I>.5}let Si=1-Rt(16,34,K.y);if(ni.uMirK.value=Si,Si>.01){u.position.set(K.x,-K.y,K.z),u.up.set(0,1,0),u.lookAt(V.x,-V.y,V.z),u.projectionMatrix.copy(d.projectionMatrix),u.projectionMatrix.elements[9]*=-1,u.projectionMatrixInverse.copy(u.projectionMatrix).invert(),u.updateMatrixWorld(),ni.uMirM.value.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse);let ye=[x,_,S,w].filter(We=>We.visible);ye.forEach(We=>{We.visible=!1}),At.uRaw.value=At.uClip.value=1,r.setRenderTarget(P),r.setClearColor(0,0),r.clear(),r.render(h,u),r.setRenderTarget(null),At.uRaw.value=At.uClip.value=0,ye.forEach(We=>{We.visible=!0}),r.shadowMap.needsUpdate=!1}r.clear(),r.render(h,d)},R.project=(we,I={})=>(H.copy(we).project(d),I.x=(H.x*.5+.5)*N,I.y=(-H.y*.5+.5)*B,I.on=H.z<1&&Math.abs(H.x)<1.05&&Math.abs(H.y)<1.05,I),R}export{dy as createWorld};
/*! For license information please see world-KBFETKZI.js.LEGAL.txt */
