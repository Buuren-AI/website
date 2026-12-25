var yh=0,Cl=1,Mh=2;var Ci=1,Sh=2,ps=3,di=0,Gt=1,Ht=2,Ii=0,ms=1,or=2,Il=3,Pl=4,bh=5;var Pi=100,wh=101,Th=102,Ah=103,Eh=104,Rh=200,Ch=201,Ih=202,Ph=203,Ll=204,Dl=205,Lh=206,Dh=207,Nh=208,Uh=209,Fh=210,Oh=211,Bh=212,zh=213,kh=214,sa=0,ra=1,aa=2,es=3,oa=4,la=5,ca=6,ha=7,Wa=0,Vh=1,Gh=2,On=0,Nl=1,Ul=2,Fl=3,Ol=4,Bl=5,zl=6,kl=7;var Vl=300,Qn=301,fi=302,lr=303,cr=304,ua=1e3,Pn=1001,da=1002,At=1003,Xa=1004;var Gl=1005;var kt=1006,Hh=1007;var Li=1008;var sn=1009,Hl=1010,Wl=1011,gs=1012,qa=1013,wn=1014,tn=1015,Tn=1016,Ya=1017,Za=1018,Di=1020,Xl=35902,ql=35899,Yl=1021,Zl=1022,An=1023,Nn=1026,Bn=1027,Ja=1028,$a=1029,pi=1030,Ka=1031;var Qa=1033,hr=33776,ur=33777,dr=33778,fr=33779,ja=35840,eo=35841,to=35842,no=35843,io=36196,so=37492,ro=37496,ao=37488,oo=37489,pr=37490,lo=37491,co=37808,ho=37809,uo=37810,fo=37811,po=37812,mo=37813,go=37814,_o=37815,xo=37816,vo=37817,yo=37818,Mo=37819,So=37820,bo=37821,wo=36492,To=36494,Ao=36495,Eo=36283,Ro=36284,mr=36285,Co=36286;var Us=2300,fa=2301,ta=2302,xl=2303,vl=2400,yl=2401,Ml=2402;var Wh=3200;var Io=0,Xh=1,jn="",ln="srgb",Ti="srgb-linear",Fs="linear",mt="srgb";var na=7680;var qh=519,Yh=512,Zh=513,Jh=514,Jl=515,$h=516,Kh=517,$l=518,Kl=519,Qh=35044;var Ql="300 es",pn=2e3,ts=2001;function hd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var ud={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ud.Float16Array=Float16Array);function dd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ns(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function jh(){let i=ns("canvas");return i.style.display="block",i}var zc={},is=null;function jl(...i){let e="THREE."+i.shift();is?is("log",e,...i):console.log(e,...i)}function eu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ye(...i){i=eu(i);let e="THREE."+i.shift();if(is)is("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function We(...i){i=eu(i);let e="THREE."+i.shift();if(is)is("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ln(...i){let e=i.join(" ");e in zc||(zc[e]=!0,Ye(...i))}function tu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var nu={[sa]:sa,[aa]:ca,[oa]:oa,[es]:la,[ra]:ra,[ca]:aa,[ha]:ha,[la]:es},Un=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Xo=Math.PI/180,pa=180/Math.PI;function _s(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qt[i&255]+qt[i>>8&255]+qt[i>>16&255]+qt[i>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[t&63|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[n&255]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]).toLowerCase()}function rt(i,e,t){return Math.max(e,Math.min(t,i))}function fd(i,e){return(i%e+e)%e}function qo(i,e,t){return(1-t)*i+t*e}function Po(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ec(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function pd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=ec(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function md(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=ec(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ac=class ac{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ac.prototype.isVector2=!0;var he=ac,Dt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],g=r[a+2],S=r[a+3];if(d!==S||l!==u||c!==f||h!==g){let p=l*u+c*f+h*g+d*S;p<0&&(u=-u,f=-f,g=-g,S=-S,p=-p);let m=1-o;if(p<.9995){let y=Math.acos(p),T=Math.sin(y);m=Math.sin(m*y)/T,o=Math.sin(o*y)/T,l=l*m+u*o,c=c*m+f*o,h=h*m+g*o,d=d*m+S*o}else{l=l*m+u*o,c=c*m+f*o,h=h*m+g*o,d=d*m+S*o;let y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*d+l*f-c*u,e[t+1]=l*g+h*u+c*d-o*f,e[t+2]=c*g+h*f+o*u-l*d,e[t+3]=h*g-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},oc=class oc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Yo.copy(this).projectOnVector(e),this.sub(Yo)}reflect(e){return this.sub(Yo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};oc.prototype.isVector3=!0;var L=oc,Yo=new L,kc=new Dt,lc=class lc{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],S=s[0],p=s[3],m=s[6],y=s[1],T=s[4],b=s[7],R=s[2],w=s[5],_=s[8];return r[0]=a*S+o*y+l*R,r[3]=a*p+o*T+l*w,r[6]=a*m+o*b+l*_,r[1]=c*S+h*y+d*R,r[4]=c*p+h*T+d*w,r[7]=c*m+h*b+d*_,r[2]=u*S+f*y+g*R,r[5]=u*p+f*T+g*w,r[8]=u*m+f*b+g*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,g=t*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/g;return e[0]=d*S,e[1]=(s*c-h*n)*S,e[2]=(o*n-s*a)*S,e[3]=u*S,e[4]=(h*t-s*l)*S,e[5]=(s*r-o*t)*S,e[6]=f*S,e[7]=(n*l-c*t)*S,e[8]=(a*t-n*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ln("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zo.makeScale(e,t)),this}rotate(e){return Ln("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zo.makeRotation(-e)),this}translate(e,t){return Ln("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};lc.prototype.isMatrix3=!0;var Ke=lc,Zo=new Ke,Vc=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gc=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gd(){let i={enabled:!0,workingColorSpace:Ti,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===mt&&(s.r=Zn(s.r),s.g=Zn(s.g),s.b=Zn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===mt&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===jn?Fs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ti]:{primaries:e,whitePoint:n,transfer:Fs,toXYZ:Vc,fromXYZ:Gc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:e,whitePoint:n,transfer:mt,toXYZ:Vc,fromXYZ:Gc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),i}var st=gd();function Zn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ji(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Bi,ma=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Bi===void 0&&(Bi=ns("canvas")),Bi.width=e.width,Bi.height=e.height;let s=Bi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Bi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ns("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Zn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Zn(t[n]/255)*255):t[n]=Zn(t[n]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_d=0,ss=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=_s(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Jo(s[a].image)):r.push(Jo(s[a]))}else r=Jo(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Jo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ma.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}var xd=0,$o=new L,Zt=class i extends Un{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Pn,s=Pn,r=kt,a=Li,o=An,l=sn,c=i.DEFAULT_ANISOTROPY,h=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=_s(),this.name="",this.source=new ss(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize($o).x}get height(){return this.source.getSize($o).y}get depth(){return this.source.getSize($o).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ua:e.x=e.x-Math.floor(e.x);break;case Pn:e.x=e.x<0?0:1;break;case da:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ua:e.y=e.y-Math.floor(e.y);break;case Pn:e.y=e.y<0?0:1;break;case da:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=Vl;Zt.DEFAULT_ANISOTROPY=1;var cc=class cc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=rt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],S=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-S)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+S)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,b=(f+1)/2,R=(m+1)/2,w=(h+u)/4,_=(d+S)/4,x=(g+p)/4;return T>b&&T>R?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=w/n,r=_/n):b>R?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=w/s,r=x/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=_/r,s=x/r),this.set(n,s,r,t),this}let y=Math.sqrt((p-g)*(p-g)+(d-S)*(d-S)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(d-S)/y,this.z=(u-h)/y,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};cc.prototype.isVector4=!0;var ct=cc,ga=class extends Un{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Zt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ss(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},cn=class extends ga{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Os=class extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=At,this.minFilter=At,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var _a=class extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=At,this.minFilter=At,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ha=class Ha{constructor(e,t,n,s,r,a,o,l,c,h,d,u,f,g,S,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,u,f,g,S,p)}set(e,t,n,s,r,a,o,l,c,h,d,u,f,g,S,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=g,m[11]=S,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ha().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/zi.setFromMatrixColumn(e,0).length(),r=1/zi.setFromMatrixColumn(e,1).length(),a=1/zi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,g=o*h,S=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=u-S*c,t[9]=-o*l,t[2]=S-u*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,g=c*h,S=c*d;t[0]=u+S*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=S+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,g=c*h,S=c*d;t[0]=u-S*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=S-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,f=a*d,g=o*h,S=o*d;t[0]=l*h,t[4]=g*c-f,t[8]=u*c+S,t[1]=l*d,t[5]=S*c+u,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,g=o*l,S=o*c;t[0]=l*h,t[4]=S-u*d,t[8]=g*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+g,t[10]=u-S*d}else if(e.order==="XZY"){let u=a*l,f=a*c,g=o*l,S=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+S,t[5]=a*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*h,t[10]=S*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vd,e,yd)}lookAt(e,t,n){let s=this.elements;return an.subVectors(e,t),an.lengthSq()===0&&(an.z=1),an.normalize(),ti.crossVectors(n,an),ti.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),ti.crossVectors(n,an)),ti.normalize(),Er.crossVectors(an,ti),s[0]=ti.x,s[4]=Er.x,s[8]=an.x,s[1]=ti.y,s[5]=Er.y,s[9]=an.y,s[2]=ti.z,s[6]=Er.z,s[10]=an.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],S=n[6],p=n[10],m=n[14],y=n[3],T=n[7],b=n[11],R=n[15],w=s[0],_=s[4],x=s[8],C=s[12],A=s[1],U=s[5],I=s[9],D=s[13],z=s[2],Y=s[6],j=s[10],k=s[14],se=s[3],$=s[7],le=s[11],ve=s[15];return r[0]=a*w+o*A+l*z+c*se,r[4]=a*_+o*U+l*Y+c*$,r[8]=a*x+o*I+l*j+c*le,r[12]=a*C+o*D+l*k+c*ve,r[1]=h*w+d*A+u*z+f*se,r[5]=h*_+d*U+u*Y+f*$,r[9]=h*x+d*I+u*j+f*le,r[13]=h*C+d*D+u*k+f*ve,r[2]=g*w+S*A+p*z+m*se,r[6]=g*_+S*U+p*Y+m*$,r[10]=g*x+S*I+p*j+m*le,r[14]=g*C+S*D+p*k+m*ve,r[3]=y*w+T*A+b*z+R*se,r[7]=y*_+T*U+b*Y+R*$,r[11]=y*x+T*I+b*j+R*le,r[15]=y*C+T*D+b*k+R*ve,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],S=e[7],p=e[11],m=e[15],y=l*f-c*u,T=o*f-c*d,b=o*u-l*d,R=a*f-c*h,w=a*u-l*h,_=a*d-o*h;return t*(S*y-p*T+m*b)-n*(g*y-p*R+m*w)+s*(g*T-S*R+m*_)-r*(g*b-S*w+p*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],S=e[13],p=e[14],m=e[15],y=t*o-n*a,T=t*l-s*a,b=t*c-r*a,R=n*l-s*o,w=n*c-r*o,_=s*c-r*l,x=h*S-d*g,C=h*p-u*g,A=h*m-f*g,U=d*p-u*S,I=d*m-f*S,D=u*m-f*p,z=y*D-T*I+b*U+R*A-w*C+_*x;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/z;return e[0]=(o*D-l*I+c*U)*Y,e[1]=(s*I-n*D-r*U)*Y,e[2]=(S*_-p*w+m*R)*Y,e[3]=(u*w-d*_-f*R)*Y,e[4]=(l*A-a*D-c*C)*Y,e[5]=(t*D-s*A+r*C)*Y,e[6]=(p*b-g*_-m*T)*Y,e[7]=(h*_-u*b+f*T)*Y,e[8]=(a*I-o*A+c*x)*Y,e[9]=(n*A-t*I-r*x)*Y,e[10]=(g*w-S*b+m*y)*Y,e[11]=(d*b-h*w-f*y)*Y,e[12]=(o*C-a*U-l*x)*Y,e[13]=(t*U-n*C+s*x)*Y,e[14]=(S*T-g*R-p*y)*Y,e[15]=(h*R-d*T+u*y)*Y,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,g=r*d,S=a*h,p=a*d,m=o*d,y=l*c,T=l*h,b=l*d,R=n.x,w=n.y,_=n.z;return s[0]=(1-(S+m))*R,s[1]=(f+b)*R,s[2]=(g-T)*R,s[3]=0,s[4]=(f-b)*w,s[5]=(1-(u+m))*w,s[6]=(p+y)*w,s[7]=0,s[8]=(g+T)*_,s[9]=(p-y)*_,s[10]=(1-(u+S))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=zi.set(s[0],s[1],s[2]).length(),o=zi.set(s[4],s[5],s[6]).length(),l=zi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),xn.copy(this);let c=1/a,h=1/o,d=1/l;return xn.elements[0]*=c,xn.elements[1]*=c,xn.elements[2]*=c,xn.elements[4]*=h,xn.elements[5]*=h,xn.elements[6]*=h,xn.elements[8]*=d,xn.elements[9]*=d,xn.elements[10]*=d,t.setFromRotationMatrix(xn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=pn,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),g,S;if(l)g=r/(a-r),S=a*r/(a-r);else if(o===pn)g=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===ts)g=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=pn,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),g,S;if(l)g=1/(a-r),S=a/(a-r);else if(o===pn)g=-2/(a-r),S=-(a+r)/(a-r);else if(o===ts)g=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ha.prototype.isMatrix4=!0;var lt=Ha,zi=new L,xn=new lt,vd=new L(0,0,0),yd=new L(1,1,1),ti=new L,Er=new L,an=new L,Hc=new lt,Wc=new Dt,bn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-rt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Hc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wc.setFromEuler(this),this.setFromQuaternion(Wc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bn.DEFAULT_ORDER="XYZ";var Bs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Md=0,Xc=new L,ki=new Dt,Hn=new lt,Rr=new L,As=new L,Sd=new L,bd=new Dt,qc=new L(1,0,0),Yc=new L(0,1,0),Zc=new L(0,0,1),Jc={type:"added"},wd={type:"removed"},Vi={type:"childadded",child:null},Ko={type:"childremoved",child:null},Qo=!0,jo=!0,jt=class i extends Un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=_s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new bn,n=new Dt,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new lt},normalMatrix:{value:new Ke}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=Qo,this.matrixWorldAutoUpdate=jo,this.matrixWorldNeedsUpdate=!1,this.layers=new Bs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ki.setFromAxisAngle(e,t),this.quaternion.multiply(ki),this}rotateOnWorldAxis(e,t){return ki.setFromAxisAngle(e,t),this.quaternion.premultiply(ki),this}rotateX(e){return this.rotateOnAxis(qc,e)}rotateY(e){return this.rotateOnAxis(Yc,e)}rotateZ(e){return this.rotateOnAxis(Zc,e)}translateOnAxis(e,t){return Xc.copy(e).applyQuaternion(this.quaternion),this.position.add(Xc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qc,e)}translateY(e){return this.translateOnAxis(Yc,e)}translateZ(e){return this.translateOnAxis(Zc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Rr.copy(e):Rr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),As.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(As,Rr,this.up):Hn.lookAt(Rr,As,this.up),this.quaternion.setFromRotationMatrix(Hn),s&&(Hn.extractRotation(s.matrixWorld),ki.setFromRotationMatrix(Hn),this.quaternion.premultiply(ki.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(We("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jc),Vi.child=e,this.dispatchEvent(Vi),Vi.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wd),Ko.child=e,this.dispatchEvent(Ko),Ko.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jc),Vi.child=e,this.dispatchEvent(Vi),Vi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,e,Sd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,bd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ln('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qo}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ln('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qo=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ln('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ln('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jo=e}};jt.DEFAULT_UP=new L(0,1,0);var Pt=class extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Td={type:"move"},rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let S of e.hand.values()){let p=t.getJointPose(S,n),m=this._getHandJoint(c,S);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Td)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Pt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},iu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vn={h:0,s:0,l:0},yi={h:0,s:0,l:0};function el(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var $e=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=st.workingColorSpace){if(e=fd(e,1),t=rt(t,0,1),n=rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=el(a,r,e+1/3),this.g=el(a,r,e),this.b=el(a,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=ln){function n(r){r!==void 0&&parseFloat(r)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ln){let n=iu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zn(e.r),this.g=Zn(e.g),this.b=Zn(e.b),this}copyLinearToSRGB(e){return this.r=ji(e.r),this.g=ji(e.g),this.b=ji(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ln){return st.workingToColorSpace(Yt.copy(this),e),Math.round(rt(Yt.r*255,0,255))*65536+Math.round(rt(Yt.g*255,0,255))*256+Math.round(rt(Yt.b*255,0,255))}getHexString(e=ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(Yt.copy(this),t);let n=Yt.r,s=Yt.g,r=Yt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=ln){st.workingToColorSpace(Yt.copy(this),e);let t=Yt.r,n=Yt.g,s=Yt.b;return e!==ln?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(vn),this.setHSL(vn.h+e,vn.s+t,vn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vn),e.getHSL(yi),vn.s===0&&(vn.h=yi.h),yi.s===0&&(yi.h=vn.h);let n=qo(vn.h,yi.h,t),s=qo(vn.s,yi.s,t),r=qo(vn.l,yi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yt=new $e;$e.NAMES=iu;var zs=class extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},yn=new L,Wn=new L,tl=new L,Xn=new L,Gi=new L,Hi=new L,$c=new L,nl=new L,il=new L,sl=new L,rl=new ct,al=new ct,ol=new ct,ks=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),yn.subVectors(e,t),s.cross(yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){yn.subVectors(s,t),Wn.subVectors(n,t),tl.subVectors(e,t);let a=yn.dot(yn),o=yn.dot(Wn),l=yn.dot(tl),c=Wn.dot(Wn),h=Wn.dot(tl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Xn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Xn.x),l.addScaledVector(a,Xn.y),l.addScaledVector(o,Xn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return rl.setScalar(0),al.setScalar(0),ol.setScalar(0),rl.fromBufferAttribute(e,t),al.fromBufferAttribute(e,n),ol.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(rl,r.x),a.addScaledVector(al,r.y),a.addScaledVector(ol,r.z),a}static isFrontFacing(e,t,n,s){return yn.subVectors(n,t),Wn.subVectors(e,t),yn.cross(Wn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yn.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),yn.cross(Wn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Gi.subVectors(s,n),Hi.subVectors(r,n),nl.subVectors(e,n);let l=Gi.dot(nl),c=Hi.dot(nl);if(l<=0&&c<=0)return t.copy(n);il.subVectors(e,s);let h=Gi.dot(il),d=Hi.dot(il);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Gi,a);sl.subVectors(e,r);let f=Gi.dot(sl),g=Hi.dot(sl);if(g>=0&&f<=g)return t.copy(r);let S=f*c-l*g;if(S<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Hi,o);let p=h*g-f*d;if(p<=0&&d-h>=0&&f-g>=0)return $c.subVectors(r,s),o=(d-h)/(d-h+(f-g)),t.copy(s).addScaledVector($c,o);let m=1/(p+S+u);return a=S*m,o=u*m,t.copy(n).addScaledVector(Gi,a).addScaledVector(Hi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Fn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Mn):Mn.fromBufferAttribute(r,a),Mn.applyMatrix4(e.matrixWorld),this.expandByPoint(Mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Cr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Cr.copy(n.boundingBox)),Cr.applyMatrix4(e.matrixWorld),this.union(Cr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Mn),Mn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Es),Ir.subVectors(this.max,Es),Wi.subVectors(e.a,Es),Xi.subVectors(e.b,Es),qi.subVectors(e.c,Es),!ll(Ad,Wi,Xi,qi,Ir)))return!1;ni.subVectors(Xi,Wi),ii.subVectors(qi,Xi),Mi.subVectors(Wi,qi);let t=[0,-ni.z,ni.y,0,-ii.z,ii.y,0,-Mi.z,Mi.y,ni.z,0,-ni.x,ii.z,0,-ii.x,Mi.z,0,-Mi.x,-ni.y,ni.x,0,-ii.y,ii.x,0,-Mi.y,Mi.x,0];return ll(t,Wi,Xi,qi,Ir)?(Pr.crossVectors(ni,ii),t=[Pr.x,Pr.y,Pr.z],ll(t,Wi,Xi,qi,Ir)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},qn=[new L,new L,new L,new L,new L,new L,new L,new L],Mn=new L,Cr=new Fn,Wi=new L,Xi=new L,qi=new L,ni=new L,ii=new L,Mi=new L,Es=new L,Ir=new L,Pr=new L,Si=new L,Ad=[1,0,0,0,1,0,0,0,1];function ll(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Si.fromArray(i,r);let o=s.x*Math.abs(Si.x)+s.y*Math.abs(Si.y)+s.z*Math.abs(Si.z),l=e.dot(Si),c=t.dot(Si),h=n.dot(Si);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var It=new L,Lr=new he,Ed=0,Qt=class extends Un{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ed++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Qh,this.updateRanges=[],this.gpuType=tn,this.version=0,this._normalizationScale=e!==void 0?ec(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Lr.fromBufferAttribute(this,t),Lr.applyMatrix3(e),this.setXY(t,Lr.x,Lr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):pd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):md(e,this.array)}};var as=class extends Qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var os=class extends Qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var tt=class extends Qt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Rd=new Fn,Rs=new L,cl=new L,ri=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Rd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Rs.subVectors(e,this.center);let t=Rs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Rs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Rs.copy(e.center).add(cl)),this.expandByPoint(Rs.copy(e.center).sub(cl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Cd=0,fn=new lt,hl=new jt,Yi=new L,on=new Fn,Cs=new Fn,Cn=new L,Dr=new L,Nr=new L,wt=class i extends Un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=_s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hd(e)?os:as)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fn.makeRotationFromQuaternion(e),this.applyMatrix4(fn),this}rotateX(e){return fn.makeRotationX(e),this.applyMatrix4(fn),this}rotateY(e){return fn.makeRotationY(e),this.applyMatrix4(fn),this}rotateZ(e){return fn.makeRotationZ(e),this.applyMatrix4(fn),this}translate(e,t,n){return fn.makeTranslation(e,t,n),this.applyMatrix4(fn),this}scale(e,t,n){return fn.makeScale(e,t,n),this.applyMatrix4(fn),this}lookAt(e){return hl.lookAt(e),hl.updateMatrix(),this.applyMatrix4(hl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yi).negate(),this.translate(Yi.x,Yi.y,Yi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new tt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];on.setFromBufferAttribute(r),this.morphTargetsRelative?(Dr.addVectors(this.boundingBox.min,on.min),Nr.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Dr),this.boundingBox.expandByPoint(Nr)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(on.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Cs.setFromBufferAttribute(o),this.morphTargetsRelative?(Dr.addVectors(on.min,Cs.min),Nr.addVectors(on.max,Cs.max),on.expandByPoint(Dr),on.expandByPoint(Nr)):(on.expandByPoint(Cs.min),on.expandByPoint(Cs.max))}on.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Cn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Cn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Cn.fromBufferAttribute(o,c),l&&(Yi.fromBufferAttribute(e,c),Cn.add(Yi)),s=Math.max(s,n.distanceToSquared(Cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Qt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new L,l[C]=new L;let h=new L,d=new L,u=new L,f=new he,g=new he,S=new he,p=new L,m=new L;function y(C,A,U){c[C]=c[A]=c[U]=1,h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,A),u.fromBufferAttribute(n,U),f.fromBufferAttribute(r,C),g.fromBufferAttribute(r,A),S.fromBufferAttribute(r,U),d.sub(h),u.sub(h),g.sub(f),S.sub(f);let I=1/(g.x*S.y-S.x*g.y);isFinite(I)&&(p.copy(d).multiplyScalar(S.y).addScaledVector(u,-g.y).multiplyScalar(I),m.copy(u).multiplyScalar(g.x).addScaledVector(d,-S.x).multiplyScalar(I),o[C].add(p),o[A].add(p),o[U].add(p),l[C].add(m),l[A].add(m),l[U].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let C=0,A=T.length;C<A;++C){let U=T[C],I=U.start,D=U.count;for(let z=I,Y=Math.min(e.count,I+D);z<Y;z+=3)y(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let b=new L,R=new L,w=new L,_=new L;function x(C){w.fromBufferAttribute(s,C),_.copy(w);let A=o[C];b.copy(A),b.sub(w.multiplyScalar(w.dot(A))).normalize(),b.lengthSq()===0&&(Math.abs(_.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(_,b).normalize()),R.crossVectors(_,A);let I=R.dot(l[C])<0?-1:1;a.setXYZW(C,b.x,b.y,b.z,I)}for(let C=0,A=n.count;C<A;++C)c[C]&&x(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Qt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,d=new L;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),S=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Cn.fromBufferAttribute(e,t),Cn.normalize(),e.setXYZ(t,Cn.x,Cn.y,Cn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let S=0,p=l.length;S<p;S++){o.isInterleavedBufferAttribute?f=l[S]*o.data.stride+o.offset:f=l[S]*h;for(let m=0;m<h;m++)u[g++]=c[f++]}return new Qt(u,h,d)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ul=new L,Id=new L,Pd=new Ke,Sn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ul.subVectors(n,t).cross(Id.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ul),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Pd.getNormalMatrix(e),s=this.coplanarPoint(ul).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ld=0,ai=class extends Un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=_s(),this.name="",this.type="Material",this.blending=ms,this.side=di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ll,this.blendDst=Dl,this.blendEquation=Pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=na,this.stencilZFail=na,this.stencilZPass=na,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new $e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Sn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new he().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new he().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Yn=new L,dl=new L,Ur=new L,Fr=new L,xa=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Yn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Yn.copy(this.origin).addScaledVector(this.direction,t),Yn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){dl.copy(e).add(t).multiplyScalar(.5),Ur.copy(t).sub(e).normalize(),Fr.copy(this.origin).sub(dl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ur),o=Fr.dot(this.direction),l=-Fr.dot(Ur),c=Fr.lengthSq(),h=Math.abs(1-a*a),d,u,f,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let S=1/h;d*=S,u*=S,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(dl).addScaledVector(Ur,u),f}intersectSphere(e,t){if(e.radius<0)return null;Yn.subVectors(e.center,this.origin);let n=Yn.dot(this.direction),s=Yn.dot(Yn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Yn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,g=t.x-a.x,S=t.y-a.y,p=t.z-a.z,m=n.x-a.x,y=n.y-a.y,T=n.z-a.z,b=Math.abs(l),R=Math.abs(c),w=Math.abs(h),_,x,C,A,U,I,D,z,Y,j,k,se;if(b>=R&&b>=w?(C=l,I=d,Y=g,se=m,l>=0?(_=c,x=h,A=u,U=f,D=S,z=p,j=y,k=T):(_=h,x=c,A=f,U=u,D=p,z=S,j=T,k=y)):R>=w?(C=c,I=u,Y=S,se=y,c>=0?(_=h,x=l,A=f,U=d,D=p,z=g,j=T,k=m):(_=l,x=h,A=d,U=f,D=g,z=p,j=m,k=T)):(C=h,I=f,Y=p,se=T,h>=0?(_=l,x=c,A=d,U=u,D=g,z=S,j=m,k=y):(_=c,x=l,A=u,U=d,D=S,z=g,j=y,k=m)),C===0)return null;let $=_/C,le=x/C,ve=1/C,Te=A-$*I,Ve=U-le*I,ee=D-$*Y,me=z-le*Y,Ae=j-$*se,Z=k-le*se,W=Ae*me-Z*ee,ne=Te*Z-Ve*Ae,Ce=ee*Ve-me*Te;if(s){if(W<0||ne<0||Ce<0)return null}else if((W<0||ne<0||Ce<0)&&(W>0||ne>0||Ce>0))return null;let Me=W+ne+Ce;if(Me===0)return null;let Ne=ve*(W*I+ne*Y+Ce*se);return(Me>0?Ne<0:Ne>0)?null:this.at(Ne/Me,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},va=class extends ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Wa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Kc=new lt,bi=new xa,Or=new ri,Qc=new L,Br=new L,zr=new L,kr=new L,jc=new L,eh=new L,th=new L,Vr=new he,Gr=new he,Hr=new he,fl=new ct,Wr=new ct,nh=new L,Xr=new L,_t=class extends jt{constructor(e=new wt,t=new va){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Wr.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(fl.fromBufferAttribute(a[c],t),o?Wr.addScaledVector(fl,d):Wr.addScaledVector(fl.sub(n),d))}n.add(Wr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Or.copy(n.boundingSphere),Or.applyMatrix4(r),bi.copy(e.ray).recast(e.near),!(Or.containsPoint(bi.origin)===!1&&(bi.intersectSphere(Or,Qc)===null||bi.origin.distanceToSquared(Qc)>(e.far-e.near)**2))&&(Kc.copy(r).invert(),bi.copy(e.ray).applyMatrix4(Kc),!(n.boundingBox!==null&&bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,bi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,S=u.length;g<S;g++){let p=u[g],m=a[p.materialIndex],y=Math.max(p.start,f.start),T=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let b=y,R=T;b<R;b+=3){let w=o.getX(b),_=o.getX(b+1),x=o.getX(b+2);s=qr(this,m,e,n,c,h,d,w,_,x),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),S=Math.min(o.count,f.start+f.count);for(let p=g,m=S;p<m;p+=3){let y=o.getX(p),T=o.getX(p+1),b=o.getX(p+2);s=qr(this,a,e,n,c,h,d,y,T,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,S=u.length;g<S;g++){let p=u[g],m=a[p.materialIndex],y=Math.max(p.start,f.start),T=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let b=y,R=T;b<R;b+=3){let w=b,_=b+1,x=b+2;s=qr(this,m,e,n,c,h,d,w,_,x),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),S=Math.min(l.count,f.start+f.count);for(let p=g,m=S;p<m;p+=3){let y=p,T=p+1,b=p+2;s=qr(this,a,e,n,c,h,d,y,T,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Dd(i,e,t,n,s,r,a,o){let l;if(e.side===Gt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===di,o),l===null)return null;Xr.copy(o),Xr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Xr);return c<t.near||c>t.far?null:{distance:c,point:Xr.clone(),object:i}}function qr(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Br),i.getVertexAttribute("position",l,zr),i.getVertexAttribute("position",c,kr);let h=Dd(i,e,t,n,Br,zr,kr,nh);if(h){let d=new L;ks.getBarycoord(nh,Br,zr,kr,d),s&&(i.getVertexAttribute("uv",o,Vr),i.getVertexAttribute("uv",l,Gr),i.getVertexAttribute("uv",c,Hr),h.uv=new he().addScaledVector(Vr,d.x).addScaledVector(Gr,d.y).addScaledVector(Hr,d.z)),r&&(i.getVertexAttribute("uv1",o,Vr),i.getVertexAttribute("uv1",l,Gr),i.getVertexAttribute("uv1",c,Hr),h.uv1=new he().addScaledVector(Vr,d.x).addScaledVector(Gr,d.y).addScaledVector(Hr,d.z)),a&&(i.getVertexAttribute("normal",o,jc),i.getVertexAttribute("normal",l,eh),i.getVertexAttribute("normal",c,th),h.normal=new L().addScaledVector(jc,d.x).addScaledVector(eh,d.y).addScaledVector(th,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new L,materialIndex:0};ks.getNormal(Br,zr,kr,u.normal),h.face=u,h.barycoord=d}return h}var Vs=class extends Zt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=At,h=At,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ls=class extends Qt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Zi=new lt,ih=new lt,Yr=[],sh=new Fn,Nd=new lt,Is=new _t,Ps=new ri,oi=class extends _t{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ls(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Nd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Fn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zi),sh.copy(e.boundingBox).applyMatrix4(Zi),this.boundingBox.union(sh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ri),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zi),Ps.copy(e.boundingSphere).applyMatrix4(Zi),this.boundingSphere.union(Ps)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Is.geometry=this.geometry,Is.material=this.material,Is.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ps.copy(this.boundingSphere),Ps.applyMatrix4(n),e.ray.intersectsSphere(Ps)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Zi),ih.multiplyMatrices(n,Zi),Is.matrixWorld=ih,Is.raycast(e,Yr);for(let a=0,o=Yr.length;a<o;a++){let l=Yr[a];l.instanceId=r,l.object=this,t.push(l)}Yr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ls(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vs(new Float32Array(s*this.count),s,this.count,Ja,tn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},wi=new ri,Ud=new he(.5,.5),Zr=new L,li=class{constructor(e=new Sn,t=new Sn,n=new Sn,s=new Sn,r=new Sn,a=new Sn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=pn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],S=r[9],p=r[10],m=r[11],y=r[12],T=r[13],b=r[14],R=r[15];if(s[0].setComponents(c-a,f-h,m-g,R-y).normalize(),s[1].setComponents(c+a,f+h,m+g,R+y).normalize(),s[2].setComponents(c+o,f+d,m+S,R+T).normalize(),s[3].setComponents(c-o,f-d,m-S,R-T).normalize(),n)s[4].setComponents(l,u,p,b).normalize(),s[5].setComponents(c-l,f-u,m-p,R-b).normalize();else if(s[4].setComponents(c-l,f-u,m-p,R-b).normalize(),t===pn)s[5].setComponents(c+l,f+u,m+p,R+b).normalize();else if(t===ts)s[5].setComponents(l,u,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wi)}intersectsSprite(e){wi.center.set(0,0,0);let t=Ud.distanceTo(e.center);return wi.radius=.7071067811865476+t,wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(wi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Zr.x=s.normal.x>0?e.max.x:e.min.x,Zr.y=s.normal.y>0?e.max.y:e.min.y,Zr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Zr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},rh=new lt,ya=class i{constructor(){this.coordinateSystem=pn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];rh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new li),n[s].setFromProjectionMatrix(rh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new li),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Gs=class extends Zt{constructor(e=[],t=Qn,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Hs=class extends Zt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Jn=class extends Zt{constructor(e,t,n=wn,s,r,a,o=At,l=At,c,h=Nn,d=1){if(h!==Nn&&h!==Bn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ss(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ws=class extends Jn{constructor(e,t=wn,n=Qn,s,r,a=At,o=At,l,c=Nn){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Xs=class extends Zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},en=class i extends wt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new tt(c,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(d,2));function g(S,p,m,y,T,b,R,w,_,x,C){let A=b/_,U=R/x,I=b/2,D=R/2,z=w/2,Y=_+1,j=x+1,k=0,se=0,$=new L;for(let le=0;le<j;le++){let ve=le*U-D;for(let Te=0;Te<Y;Te++){let Ve=Te*A-I;$[S]=Ve*y,$[p]=ve*T,$[m]=z,c.push($.x,$.y,$.z),$[S]=0,$[p]=0,$[m]=w>0?1:-1,h.push($.x,$.y,$.z),d.push(Te/_),d.push(1-le/x),k+=1}}for(let le=0;le<x;le++)for(let ve=0;ve<_;ve++){let Te=u+ve+Y*le,Ve=u+ve+Y*(le+1),ee=u+(ve+1)+Y*(le+1),me=u+(ve+1)+Y*le;l.push(Te,Ve,me),l.push(Ve,ee,me),se+=6}o.addGroup(f,se,C),f+=se,u+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var mn=class i extends wt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,S=[],p=n/2,m=0;y(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new tt(d,3)),this.setAttribute("normal",new tt(u,3)),this.setAttribute("uv",new tt(f,2));function y(){let b=new L,R=new L,w=0,_=(t-e)/n;for(let x=0;x<=r;x++){let C=[],A=x/r,U=A*(t-e)+e;for(let I=0;I<=s;I++){let D=I/s,z=D*l+o,Y=Math.sin(z),j=Math.cos(z);R.x=U*Y,R.y=-A*n+p,R.z=U*j,d.push(R.x,R.y,R.z),b.set(Y,_,j).normalize(),u.push(b.x,b.y,b.z),f.push(D,1-A),C.push(g++)}S.push(C)}for(let x=0;x<s;x++)for(let C=0;C<r;C++){let A=S[C][x],U=S[C+1][x],I=S[C+1][x+1],D=S[C][x+1];(e>0||C!==0)&&(h.push(A,U,D),w+=3),(t>0||C!==r-1)&&(h.push(U,I,D),w+=3)}c.addGroup(m,w,0),m+=w}function T(b){let R=g,w=new he,_=new L,x=0,C=b===!0?e:t,A=b===!0?1:-1;for(let I=1;I<=s;I++)d.push(0,p*A,0),u.push(0,A,0),f.push(.5,.5),g++;let U=g;for(let I=0;I<=s;I++){let z=I/s*l+o,Y=Math.cos(z),j=Math.sin(z);_.x=C*j,_.y=p*A,_.z=C*Y,d.push(_.x,_.y,_.z),u.push(0,A,0),w.x=Y*.5+.5,w.y=j*.5*A+.5,f.push(w.x,w.y),g++}for(let I=0;I<s;I++){let D=R+I,z=U+I;b===!0?h.push(z,z+1,D):h.push(z+1,z,D),x+=3}c.addGroup(m,x,b===!0?1:2),m+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},$n=class i extends mn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ma=class i extends wt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new tt(r,3)),this.setAttribute("normal",new tt(r.slice(),3)),this.setAttribute("uv",new tt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let T=new L,b=new L,R=new L;for(let w=0;w<t.length;w+=3)f(t[w+0],T),f(t[w+1],b),f(t[w+2],R),l(T,b,R,y)}function l(y,T,b,R){let w=R+1,_=[];for(let x=0;x<=w;x++){_[x]=[];let C=y.clone().lerp(b,x/w),A=T.clone().lerp(b,x/w),U=w-x;for(let I=0;I<=U;I++)I===0&&x===w?_[x][I]=C:_[x][I]=C.clone().lerp(A,I/U)}for(let x=0;x<w;x++)for(let C=0;C<2*(w-x)-1;C++){let A=Math.floor(C/2);C%2===0?(u(_[x][A+1]),u(_[x+1][A]),u(_[x][A])):(u(_[x][A+1]),u(_[x+1][A+1]),u(_[x+1][A]))}}function c(y){let T=new L;for(let b=0;b<r.length;b+=3)T.x=r[b+0],T.y=r[b+1],T.z=r[b+2],T.normalize().multiplyScalar(y),r[b+0]=T.x,r[b+1]=T.y,r[b+2]=T.z}function h(){let y=new L;for(let T=0;T<r.length;T+=3){y.x=r[T+0],y.y=r[T+1],y.z=r[T+2];let b=p(y)/2/Math.PI+.5,R=m(y)/Math.PI+.5;a.push(b,1-R)}g(),d()}function d(){for(let y=0;y<a.length;y+=6){let T=a[y+0],b=a[y+2],R=a[y+4],w=Math.max(T,b,R),_=Math.min(T,b,R);w>.9&&_<.1&&(T<.2&&(a[y+0]+=1),b<.2&&(a[y+2]+=1),R<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function f(y,T){let b=y*3;T.x=e[b+0],T.y=e[b+1],T.z=e[b+2]}function g(){let y=new L,T=new L,b=new L,R=new L,w=new he,_=new he,x=new he;for(let C=0,A=0;C<r.length;C+=9,A+=6){y.set(r[C+0],r[C+1],r[C+2]),T.set(r[C+3],r[C+4],r[C+5]),b.set(r[C+6],r[C+7],r[C+8]),w.set(a[A+0],a[A+1]),_.set(a[A+2],a[A+3]),x.set(a[A+4],a[A+5]),R.copy(y).add(T).add(b).divideScalar(3);let U=p(R);S(w,A+0,y,U),S(_,A+2,T,U),S(x,A+4,b,U)}}function S(y,T,b,R){R<0&&y.x===1&&(a[T]=y.x-1),b.x===0&&b.z===0&&(a[T]=R/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ye("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new he:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,s=[],r=[],a=[],o=new L,l=new lt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(rt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(rt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},cs=class extends hn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new he){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Sa=class extends cs{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function tc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var ah=new L,oh=new L,pl=new tc,ml=new tc,gl=new tc,Ai=class extends hn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(oh.subVectors(s[0],s[1]).add(s[0]),c=oh);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ah.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ah),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),S=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);S<1e-4&&(S=1),g<1e-4&&(g=S),p<1e-4&&(p=S),pl.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,S,p),ml.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,S,p),gl.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,S,p)}else this.curveType==="catmullrom"&&(pl.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),ml.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),gl.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(pl.calc(l),ml.calc(l),gl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function lh(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Fd(i,e){let t=1-i;return t*t*e}function Od(i,e){return 2*(1-i)*i*e}function Bd(i,e){return i*i*e}function Ds(i,e,t,n){return Fd(i,e)+Od(i,t)+Bd(i,n)}function zd(i,e){let t=1-i;return t*t*t*e}function kd(i,e){let t=1-i;return 3*t*t*i*e}function Vd(i,e){return 3*(1-i)*i*i*e}function Gd(i,e){return i*i*i*e}function Ns(i,e,t,n,s){return zd(i,e)+kd(i,t)+Vd(i,n)+Gd(i,s)}var qs=class extends hn{constructor(e=new he,t=new he,n=new he,s=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new he){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ns(e,s.x,r.x,a.x,o.x),Ns(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ba=class extends hn{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ns(e,s.x,r.x,a.x,o.x),Ns(e,s.y,r.y,a.y,o.y),Ns(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ys=class extends hn{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wa=class extends hn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zs=class extends hn{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ds(e,s.x,r.x,a.x),Ds(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ta=class extends hn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ds(e,s.x,r.x,a.x),Ds(e,s.y,r.y,a.y),Ds(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Js=class extends hn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(lh(o,l.x,c.x,h.x,d.x),lh(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new he().fromArray(s))}return this}},Sl=Object.freeze({__proto__:null,ArcCurve:Sa,CatmullRomCurve3:Ai,CubicBezierCurve:qs,CubicBezierCurve3:ba,EllipseCurve:cs,LineCurve:Ys,LineCurve3:wa,QuadraticBezierCurve:Zs,QuadraticBezierCurve3:Ta,SplineCurve:Js}),Aa=class extends hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Sl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ei=class extends Aa{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ys(this.currentPoint.clone(),new he(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Zs(this.currentPoint.clone(),new he(e,t),new he(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new qs(this.currentPoint.clone(),new he(e,t),new he(n,s),new he(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Js(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new cs(e,t,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Vt=class extends Ei{constructor(e){super(e),this.uuid=_s(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ei().fromJSON(s))}return this}};function Hd(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=su(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Zd(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,d=l;for(let u=t;u<s;u+=t){let f=i[u],g=i[u+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>d&&(d=g)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return $s(r,a,t,o,l,c,0),a}function su(i,e,t,n,s){let r;if(s===af(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=ch(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=ch(a/n|0,i[a],i[a+1],r);return r&&hs(r,r.next)&&(Qs(r),r=r.next),r}function Ri(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(hs(t,t.next)||Tt(t.prev,t,t.next)===0)){if(Qs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function $s(i,e,t,n,s,r,a){if(!i)return;!a&&r&&jd(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Xd(i,n,s,r):Wd(i)){e.push(l.i,i.i,c.i),Qs(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=qd(Ri(i),e),$s(i,e,t,n,s,r,2)):a===2&&Yd(i,e,t,n,s,r):$s(Ri(i),e,t,n,s,r,1);break}}}function Wd(i){let e=i.prev,t=i,n=i.next;if(Tt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&Ls(s,o,r,l,a,c,g.x,g.y)&&Tt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Xd(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Tt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),g=Math.min(h,d,u),S=Math.max(o,l,c),p=Math.max(h,d,u),m=bl(f,g,e,t,n),y=bl(S,p,e,t,n),T=i.prevZ,b=i.nextZ;for(;T&&T.z>=m&&b&&b.z<=y;){if(T.x>=f&&T.x<=S&&T.y>=g&&T.y<=p&&T!==s&&T!==a&&Ls(o,h,l,d,c,u,T.x,T.y)&&Tt(T.prev,T,T.next)>=0||(T=T.prevZ,b.x>=f&&b.x<=S&&b.y>=g&&b.y<=p&&b!==s&&b!==a&&Ls(o,h,l,d,c,u,b.x,b.y)&&Tt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;T&&T.z>=m;){if(T.x>=f&&T.x<=S&&T.y>=g&&T.y<=p&&T!==s&&T!==a&&Ls(o,h,l,d,c,u,T.x,T.y)&&Tt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;b&&b.z<=y;){if(b.x>=f&&b.x<=S&&b.y>=g&&b.y<=p&&b!==s&&b!==a&&Ls(o,h,l,d,c,u,b.x,b.y)&&Tt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function qd(i,e){let t=i;do{let n=t.prev,s=t.next.next;!hs(n,s)&&au(n,t,t.next,s)&&Ks(n,s)&&Ks(s,n)&&(e.push(n.i,t.i,s.i),Qs(t),Qs(t.next),t=i=s),t=t.next}while(t!==i);return Ri(t)}function Yd(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&nf(a,o)){let l=ou(a,o);a=Ri(a,a.next),l=Ri(l,l.next),$s(a,e,t,n,s,r,0),$s(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Zd(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=su(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(tf(c))}s.sort(Jd);for(let r=0;r<s.length;r++)t=$d(s[r],t);return t}function Jd(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function $d(i,e){let t=Kd(i,e);if(!t)return e;let n=ou(t,i);return Ri(n,n.next),Ri(t,t.next)}function Kd(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(hs(i,t))return t;do{if(hs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&ru(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);Ks(t,i)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&Qd(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function Qd(i,e){return Tt(i.prev,i,e.prev)<0&&Tt(e.next,i,i.next)<0}function jd(i,e,t,n){let s=i;do s.z===0&&(s.z=bl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ef(s)}function ef(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function bl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function tf(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ru(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Ls(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&ru(i,e,t,n,s,r,a,o)}function nf(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!sf(i,e)&&(Ks(i,e)&&Ks(e,i)&&rf(i,e)&&(Tt(i.prev,i,e.prev)||Tt(i,e.prev,e))||hs(i,e)&&Tt(i.prev,i,i.next)>0&&Tt(e.prev,e,e.next)>0)}function Tt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function hs(i,e){return i.x===e.x&&i.y===e.y}function au(i,e,t,n){let s=$r(Tt(i,e,t)),r=$r(Tt(i,e,n)),a=$r(Tt(t,n,i)),o=$r(Tt(t,n,e));return!!(s!==r&&a!==o||s===0&&Jr(i,t,e)||r===0&&Jr(i,n,e)||a===0&&Jr(t,i,n)||o===0&&Jr(t,e,n))}function Jr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function $r(i){return i>0?1:i<0?-1:0}function sf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&au(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ks(i,e){return Tt(i.prev,i,i.next)<0?Tt(i,e,i.next)>=0&&Tt(i,i.prev,e)>=0:Tt(i,e,i.prev)<0||Tt(i,i.next,e)<0}function rf(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function ou(i,e){let t=wl(i.i,i.x,i.y),n=wl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ch(i,e,t,n){let s=wl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Qs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function wl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function af(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Tl=class{static triangulate(e,t,n=2){return Hd(e,t,n)}},Dn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];hh(e),uh(n,e);let a=e.length;t.forEach(hh);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,uh(n,t[l]);let o=Tl.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function hh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function uh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var nn=class i extends wt{constructor(e=new Vt([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new tt(s,3)),this.setAttribute("uv",new tt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,S=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:of,T,b=!1,R,w,_,x;if(m){T=m.getSpacedPoints(h),b=!0,u=!1;let G=m.isCatmullRomCurve3?m.closed:!1;R=m.computeFrenetFrames(h,G),w=new L,_=new L,x=new L}u||(p=0,f=0,g=0,S=0);let C=o.extractPoints(c),A=C.shape,U=C.holes;!Dn.isClockWise(A)&&(A=A.reverse());for(let G=0,J=U.length;G<J;G++){let V=U[G];Dn.isClockWise(V)&&(U[G]=V.reverse())}function D(G){let V=10000000000000001e-36,pe=G[0];for(let K=1;K<=G.length;K++){let Ue=K%G.length,Ie=G[Ue],He=Ie.x-pe.x,Ze=Ie.y-pe.y,je=He*He+Ze*Ze,N=Math.max(Math.abs(Ie.x),Math.abs(Ie.y),Math.abs(pe.x),Math.abs(pe.y)),vt=V*N*N;if(je<=vt){G.splice(Ue,1),K--;continue}pe=Ie}}D(A),U.forEach(D);let z=U.length,Y=A;for(let G=0;G<z;G++){let J=U[G];A=A.concat(J)}function j(G,J,V){return J||We("ExtrudeGeometry: vec does not exist"),G.clone().addScaledVector(J,V)}let k=A.length;function se(G,J,V){let pe,K,Ue,Ie=G.x-J.x,He=G.y-J.y,Ze=V.x-G.x,je=V.y-G.y,N=Ie*Ie+He*He,vt=Ie*je-He*Ze;if(Math.abs(vt)>Number.EPSILON){let Qe=Math.sqrt(N),dt=Math.sqrt(Ze*Ze+je*je),ge=J.x-He/Qe,yt=J.y+Ie/Qe,ze=V.x-je/dt,qe=V.y+Ze/dt,E=((ze-ge)*je-(qe-yt)*Ze)/(Ie*je-He*Ze);pe=ge+Ie*E-G.x,K=yt+He*E-G.y;let v=pe*pe+K*K;if(v<=2)return new he(pe,K);Ue=Math.sqrt(v/2)}else{let Qe=!1;Ie>Number.EPSILON?Ze>Number.EPSILON&&(Qe=!0):Ie<-Number.EPSILON?Ze<-Number.EPSILON&&(Qe=!0):Math.sign(He)===Math.sign(je)&&(Qe=!0),Qe?(pe=-He,K=Ie,Ue=Math.sqrt(N)):(pe=Ie,K=He,Ue=Math.sqrt(N/2))}return new he(pe/Ue,K/Ue)}let $=[];for(let G=0,J=Y.length,V=J-1,pe=G+1;G<J;G++,V++,pe++)V===J&&(V=0),pe===J&&(pe=0),$[G]=se(Y[G],Y[V],Y[pe]);let le=[],ve,Te=$.concat();for(let G=0,J=z;G<J;G++){let V=U[G];ve=[];for(let pe=0,K=V.length,Ue=K-1,Ie=pe+1;pe<K;pe++,Ue++,Ie++)Ue===K&&(Ue=0),Ie===K&&(Ie=0),ve[pe]=se(V[pe],V[Ue],V[Ie]);le.push(ve),Te=Te.concat(ve)}let Ve;if(p===0)Ve=Dn.triangulateShape(Y,U);else{let G=[],J=[];for(let V=0;V<p;V++){let pe=V/p,K=f*Math.cos(pe*Math.PI/2),Ue=g*Math.sin(pe*Math.PI/2)+S;for(let Ie=0,He=Y.length;Ie<He;Ie++){let Ze=j(Y[Ie],$[Ie],Ue);ne(Ze.x,Ze.y,-K),pe===0&&G.push(Ze)}for(let Ie=0,He=z;Ie<He;Ie++){let Ze=U[Ie];ve=le[Ie];let je=[];for(let N=0,vt=Ze.length;N<vt;N++){let Qe=j(Ze[N],ve[N],Ue);ne(Qe.x,Qe.y,-K),pe===0&&je.push(Qe)}pe===0&&J.push(je)}}Ve=Dn.triangulateShape(G,J)}let ee=Ve.length,me=g+S;for(let G=0;G<k;G++){let J=u?j(A[G],Te[G],me):A[G];b?(_.copy(R.normals[0]).multiplyScalar(J.x),w.copy(R.binormals[0]).multiplyScalar(J.y),x.copy(T[0]).add(_).add(w),ne(x.x,x.y,x.z)):ne(J.x,J.y,0)}for(let G=1;G<=h;G++)for(let J=0;J<k;J++){let V=u?j(A[J],Te[J],me):A[J];b?(_.copy(R.normals[G]).multiplyScalar(V.x),w.copy(R.binormals[G]).multiplyScalar(V.y),x.copy(T[G]).add(_).add(w),ne(x.x,x.y,x.z)):ne(V.x,V.y,d/h*G)}for(let G=p-1;G>=0;G--){let J=G/p,V=f*Math.cos(J*Math.PI/2),pe=g*Math.sin(J*Math.PI/2)+S;for(let K=0,Ue=Y.length;K<Ue;K++){let Ie=j(Y[K],$[K],pe);ne(Ie.x,Ie.y,d+V)}for(let K=0,Ue=U.length;K<Ue;K++){let Ie=U[K];ve=le[K];for(let He=0,Ze=Ie.length;He<Ze;He++){let je=j(Ie[He],ve[He],pe);b?ne(je.x,je.y+T[h-1].y,T[h-1].x+V):ne(je.x,je.y,d+V)}}}Ae(),Z();function Ae(){let G=s.length/3;if(u){let J=0,V=k*J;for(let pe=0;pe<ee;pe++){let K=Ve[pe];Ce(K[2]+V,K[1]+V,K[0]+V)}J=h+p*2,V=k*J;for(let pe=0;pe<ee;pe++){let K=Ve[pe];Ce(K[0]+V,K[1]+V,K[2]+V)}}else{for(let J=0;J<ee;J++){let V=Ve[J];Ce(V[2],V[1],V[0])}for(let J=0;J<ee;J++){let V=Ve[J];Ce(V[0]+k*h,V[1]+k*h,V[2]+k*h)}}n.addGroup(G,s.length/3-G,0)}function Z(){let G=s.length/3,J=0;W(Y,J),J+=Y.length;for(let V=0,pe=U.length;V<pe;V++){let K=U[V];W(K,J),J+=K.length}n.addGroup(G,s.length/3-G,1)}function W(G,J){let V=G.length;for(;--V>=0;){let pe=V,K=V-1;K<0&&(K=G.length-1);for(let Ue=0,Ie=h+p*2;Ue<Ie;Ue++){let He=k*Ue,Ze=k*(Ue+1),je=J+pe+He,N=J+K+He,vt=J+K+Ze,Qe=J+pe+Ze;Me(je,N,vt,Qe)}}}function ne(G,J,V){l.push(G),l.push(J),l.push(V)}function Ce(G,J,V){Ne(G),Ne(J),Ne(V);let pe=s.length/3,K=y.generateTopUV(n,s,pe-3,pe-2,pe-1);Xe(K[0]),Xe(K[1]),Xe(K[2])}function Me(G,J,V,pe){Ne(G),Ne(J),Ne(pe),Ne(J),Ne(V),Ne(pe);let K=s.length/3,Ue=y.generateSideWallUV(n,s,K-6,K-3,K-2,K-1);Xe(Ue[0]),Xe(Ue[1]),Xe(Ue[3]),Xe(Ue[1]),Xe(Ue[2]),Xe(Ue[3])}function Ne(G){s.push(l[G*3+0]),s.push(l[G*3+1]),s.push(l[G*3+2])}function Xe(G){r.push(G.x),r.push(G.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return lf(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Sl[s.type]().fromJSON(s)),new i(n,e.options)}},of={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new he(r,a),new he(o,l),new he(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[s*3],f=e[s*3+1],g=e[s*3+2],S=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new he(a,1-l),new he(c,1-d),new he(u,1-g),new he(S,1-m)]:[new he(o,1-l),new he(h,1-d),new he(f,1-g),new he(p,1-m)]}};function lf(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var us=class i extends Ma{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var js=class i extends wt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,f=[],g=[],S=[],p=[];for(let m=0;m<h;m++){let y=m*u-a;for(let T=0;T<c;T++){let b=T*d-r;g.push(b,-y,0),S.push(0,0,1),p.push(T/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let T=y+c*m,b=y+c*(m+1),R=y+1+c*(m+1),w=y+1+c*m;f.push(T,b,w),f.push(b,R,w)}this.setIndex(f),this.setAttribute("position",new tt(g,3)),this.setAttribute("normal",new tt(S,3)),this.setAttribute("uv",new tt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var er=class i extends wt{constructor(e=new Vt([new he(0,.5),new he(-.5,-.5),new he(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new tt(s,3)),this.setAttribute("normal",new tt(r,3)),this.setAttribute("uv",new tt(a,2));function c(h){let d=s.length/3,u=h.extractPoints(t),f=u.shape,g=u.holes;Dn.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){let y=g[p];Dn.isClockWise(y)===!0&&(g[p]=y.reverse())}let S=Dn.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){let y=g[p];f=f.concat(y)}for(let p=0,m=f.length;p<m;p++){let y=f[p];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let p=0,m=S.length;p<m;p++){let y=S[p],T=y[0]+d,b=y[1]+d,R=y[2]+d;n.push(T,b,R),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return cf(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function cf(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Kn=class i extends wt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new L,u=new L,f=[],g=[],S=[],p=[];for(let m=0;m<=n;m++){let y=[],T=m/n,b=a+T*o,R=e*Math.cos(b),w=Math.sqrt(e*e-R*R),_=0;m===0&&a===0?_=.5/t:m===n&&l===Math.PI&&(_=-.5/t);for(let x=0;x<=t;x++){let C=x/t,A=s+C*r;d.x=-w*Math.cos(A),d.y=R,d.z=w*Math.sin(A),g.push(d.x,d.y,d.z),u.copy(d).normalize(),S.push(u.x,u.y,u.z),p.push(C+_,1-T),y.push(c++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<t;y++){let T=h[m][y+1],b=h[m][y],R=h[m+1][y],w=h[m+1][y+1];(m!==0||a>0)&&f.push(T,b,w),(m!==n-1||l<Math.PI)&&f.push(b,R,w)}this.setIndex(f),this.setAttribute("position",new tt(g,3)),this.setAttribute("normal",new tt(S,3)),this.setAttribute("uv",new tt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Ni(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(dh(s))s.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(dh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Jt(i){let e={};for(let t=0;t<i.length;t++){let n=Ni(i[t]);for(let s in n)e[s]=n[s]}return e}function dh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function hf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function nc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var lu={clone:Ni,merge:Jt},uf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,df=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ot=class extends ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=uf,this.fragmentShader=df,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ni(e.uniforms),this.uniformsGroups=hf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new $e().setHex(s.value);break;case"v2":this.uniforms[n].value=new he().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ct().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ke().fromArray(s.value);break;case"m4":this.uniforms[n].value=new lt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ea=class extends Ot{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var tr=class extends ai{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Io,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Wa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ra=class extends ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ca=class extends ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ji(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Kr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ci=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ia=class extends ci{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vl,endingEnd:vl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case yl:r=e,o=2*t-n;break;case Ml:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case yl:a=e,l=2*n-t;break;case Ml:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),S=g*g,p=S*g,m=-u*p+2*u*S-u*g,y=(1+u)*p+(-1.5-2*u)*S+(-.5+u)*g+1,T=(-1-f)*p+(1.5+f)*S+.5*g,b=f*p-f*S;for(let R=0;R!==o;++R)r[R]=m*a[h+R]+y*a[c+R]+T*a[l+R]+b*a[d+R];return r}},Pa=class extends ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},La=class extends ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Da=class extends ci{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-t)/(s-t),S=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*S+a[l+p]*g;return r}let u=o*2,f=e-1;for(let g=0;g!==o;++g){let S=a[c+g],p=a[l+g],m=f*u+g*2,y=d[m],T=d[m+1],b=e*u+g*2,R=h[b],w=h[b+1],_=pf(n,t,y,R,s);r[g]=cu(_,S,T,w,p)}return r}};function cu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function ff(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function pf(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=cu(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=ff(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var un=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ji(t,this.TimeBufferType),this.values=Ji(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ji(e.times,Array),values:Ji(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Kr(e.settings)&&(n.settings={inTangents:Ji(e.settings.inTangents,Array),outTangents:Ji(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new La(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Pa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ia(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Da(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Us:t=this.InterpolantFactoryMethodDiscrete;break;case fa:t=this.InterpolantFactoryMethodLinear;break;case ta:t=this.InterpolantFactoryMethodSmooth;break;case xl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ye("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Us;case this.InterpolantFactoryMethodLinear:return fa;case this.InterpolantFactoryMethodSmooth:return ta;case this.InterpolantFactoryMethodBezier:return xl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Kr(this.settings)&&(fh(this.settings.inTangents,e),fh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Kr(this.settings)&&(ph(this.settings.inTangents,e),ph(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(We("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(We("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){We("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){We("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&dd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){We("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ta,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let S=t[d+g];if(S!==t[u+g]||S!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Kr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function fh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function ph(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}un.prototype.ValueTypeName="";un.prototype.TimeBufferType=Float32Array;un.prototype.ValueBufferType=Float32Array;un.prototype.DefaultInterpolation=fa;var hi=class extends un{constructor(e,t,n){super(e,t,n)}};hi.prototype.ValueTypeName="bool";hi.prototype.ValueBufferType=Array;hi.prototype.DefaultInterpolation=Us;hi.prototype.InterpolantFactoryMethodLinear=void 0;hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Na=class extends un{constructor(e,t,n,s){super(e,t,n,s)}};Na.prototype.ValueTypeName="color";var Ua=class extends un{constructor(e,t,n,s){super(e,t,n,s)}};Ua.prototype.ValueTypeName="number";var Fa=class extends ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Dt.slerpFlat(r,0,a,c-o,a,c,l);return r}},nr=class extends un{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Fa(this.times,this.values,this.getValueSize(),e)}};nr.prototype.ValueTypeName="quaternion";nr.prototype.InterpolantFactoryMethodSmooth=void 0;var ui=class extends un{constructor(e,t,n){super(e,t,n)}};ui.prototype.ValueTypeName="string";ui.prototype.ValueBufferType=Array;ui.prototype.DefaultInterpolation=Us;ui.prototype.InterpolantFactoryMethodLinear=void 0;ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Oa=class extends un{constructor(e,t,n,s){super(e,t,n,s)}};Oa.prototype.ValueTypeName="vector";var ia={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(mh(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!mh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function mh(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ba=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},hu=new Ba,ds=class{constructor(e){this.manager=e!==void 0?e:hu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ds.DEFAULT_MATERIAL_NAME="__DEFAULT";var $i=new WeakMap,za=class extends ds{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ia.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=$i.get(a);d===void 0&&(d=[],$i.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=ns("img");function l(){h(),t&&t(this);let d=$i.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}$i.delete(this),r.manager.itemEnd(e)}function c(d){h(),s&&s(d),ia.remove(`image:${e}`);let u=$i.get(this)||[];for(let f=0;f<u.length;f++){let g=u[f];g.onError&&g.onError(d)}$i.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ia.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var ir=class extends ds{constructor(e){super(e)}load(e,t,n,s){let r=new Zt,a=new za(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ka=class extends jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var _l=new lt,gh=new L,_h=new L,Va=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=sn,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new li,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;gh.setFromMatrixPosition(e.matrixWorld),t.position.copy(gh),_h.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_h),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){_l.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(_l,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ts||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(_l)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Qr=new L,jr=new Dt,In=new L,sr=class extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Qr,jr,In),In.x===1&&In.y===1&&In.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qr,jr,In.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Qr,jr,In),In.x===1&&In.y===1&&In.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qr,jr,In.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},si=new L,xh=new he,vh=new he,Kt=class extends sr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=pa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Xo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pa*2*Math.atan(Math.tan(Xo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(si.x,si.y).multiplyScalar(-e/si.z),si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(si.x,si.y).multiplyScalar(-e/si.z)}getViewSize(e,t){return this.getViewBounds(e,xh,vh),t.subVectors(vh,xh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Xo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var rr=class extends sr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Al=class extends Va{constructor(){super(new rr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ar=class extends ka{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.shadow=new Al}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ki=-90,Qi=1,fs=class extends jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kt(Ki,Qi,e,t);s.layers=this.layers,this.add(s);let r=new Kt(Ki,Qi,e,t);r.layers=this.layers,this.add(r);let a=new Kt(Ki,Qi,e,t);a.layers=this.layers,this.add(a);let o=new Kt(Ki,Qi,e,t);o.layers=this.layers,this.add(o);let l=new Kt(Ki,Qi,e,t);l.layers=this.layers,this.add(l);let c=new Kt(Ki,Qi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ts)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=S,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ga=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ic="\\[\\]\\.:\\/",mf=new RegExp("["+ic+"]","g"),sc="[^"+ic+"]",gf="[^"+ic.replace("\\.","")+"]",_f=/((?:WC+[\/:])*)/.source.replace("WC",sc),xf=/(WCOD+)?/.source.replace("WCOD",gf),vf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sc),yf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sc),Mf=new RegExp("^"+_f+xf+vf+yf+"$"),Sf=["material","materials","bones","map"],ea=["__proto__","constructor","prototype"],El=class{constructor(e,t,n){let s=n||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(mf,"")}static parseTrackName(e){let t=Mf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Sf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(ea.includes(n)||ea.includes(t.objectIndex)||ea.includes(s)||ea.includes(r)){We("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){We("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){We("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){We("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){We("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){We("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;We("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){We("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=El;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var A3=new Float32Array(1);var hc=class hc{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};hc.prototype.isMatrix2=!0;var Rl=hc;function rc(i,e,t,n){let s=bf(n);switch(t){case Yl:return i*e;case Ja:return i*e/s.components*s.byteLength;case $a:return i*e/s.components*s.byteLength;case pi:return i*e*2/s.components*s.byteLength;case Ka:return i*e*2/s.components*s.byteLength;case Zl:return i*e*3/s.components*s.byteLength;case An:return i*e*4/s.components*s.byteLength;case Qa:return i*e*4/s.components*s.byteLength;case hr:case ur:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case dr:case fr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case eo:case no:return Math.max(i,16)*Math.max(e,8)/4;case ja:case to:return Math.max(i,8)*Math.max(e,8)/2;case io:case so:case ao:case oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ro:case pr:case lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ho:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case uo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case fo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case po:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case mo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case go:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case _o:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case xo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case vo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case yo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Mo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case So:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case bo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case wo:case To:case Ao:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Eo:case Ro:return Math.ceil(i/4)*Math.ceil(e/4)*8;case mr:case Co:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function bf(i){switch(i){case sn:case Hl:return{byteLength:1,components:1};case gs:case Wl:case Tn:return{byteLength:2,components:1};case Ya:case Za:return{byteLength:2,components:4};case wn:case qa:case tn:return{byteLength:4,components:1};case Xl:case ql:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Lu(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Pf(i){let e=new WeakMap;function t(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let g=1;g<u.length;g++){let S=u[f],p=u[g];p.start<=S.start+S.count+1?S.count=Math.max(S.count,p.start+p.count-S.start):(++f,u[f]=p)}u.length=f+1;for(let g=0,S=u.length;g<S;g++){let p=u[g];i.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Lf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Df=`#ifdef USE_ALPHAHASH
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
#endif`,Nf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Uf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ff=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Of=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bf=`#ifdef USE_AOMAP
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
#endif`,kf=`#ifdef USE_BATCHING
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
#endif`,Vf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xf=`#ifdef USE_IRIDESCENCE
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
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Qf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,jf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,e1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,t1=`#define PI 3.141592653589793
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
} // validated`,n1=`vec3 transformedNormal = objectNormal;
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
#endif`,i1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,s1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,r1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,a1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,o1="gl_FragColor = linearToOutputTexel( gl_FragColor );",l1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,c1=`#ifdef USE_ENVMAP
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
#endif`,h1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,u1=`#ifdef USE_ENVMAP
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
#endif`,d1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,f1=`#ifdef USE_ENVMAP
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
#endif`,p1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,m1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,g1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,x1=`#ifdef USE_GRADIENTMAP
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
}`,v1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,y1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,M1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,S1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,b1=`#ifdef USE_ANISOTROPY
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
#endif`,w1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,T1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,A1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,E1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,R1=`PhysicalMaterial material;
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
#endif`,C1=`uniform sampler2D dfgLUT;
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
}`,I1=`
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
#endif`,P1=`#if defined( RE_IndirectDiffuse )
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
#endif`,L1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,D1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,N1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,U1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,B1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,z1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,k1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,V1=`#if defined( USE_POINTS_UV )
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
#endif`,G1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,H1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,W1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,X1=`#if defined( USE_MORPHCOLORS )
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
#endif`,q1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y1=`#ifdef USE_MORPHTARGETS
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
#endif`,Z1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,K1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ep=`#ifdef USE_NORMALMAP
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
#endif`,tp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,np=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ip=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ap=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,op=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,up=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gp=`float getShadowMask() {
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
}`,_p=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xp=`#ifdef USE_SKINNING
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
#endif`,vp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yp=`#ifdef USE_SKINNING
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
#endif`,Mp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tp=`#ifdef USE_TRANSMISSION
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
#endif`,Ap=`#ifdef USE_TRANSMISSION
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
#endif`,Ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ip=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Pp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lp=`uniform sampler2D t2D;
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
}`,Dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Np=`uniform float backgroundBlurriness;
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
}`,Up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Op=`#include <common>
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
}`,Bp=`#if DEPTH_PACKING == 3200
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
}`,zp=`#define DISTANCE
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
}`,kp=`#define DISTANCE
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
}`,Vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hp=`uniform float scale;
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
}`,Wp=`uniform vec3 diffuse;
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
}`,Xp=`#include <common>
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
}`,qp=`uniform vec3 diffuse;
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
}`,Yp=`#define LAMBERT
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
}`,Zp=`#define LAMBERT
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
}`,Jp=`#define MATCAP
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
}`,$p=`#define MATCAP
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
}`,Kp=`#define NORMAL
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
}`,Qp=`#define NORMAL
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
}`,jp=`#define PHONG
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
}`,e2=`#define PHONG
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
}`,t2=`#define STANDARD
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
}`,n2=`#define STANDARD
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
}`,i2=`#define TOON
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
}`,s2=`#define TOON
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
}`,r2=`uniform float size;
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
}`,a2=`uniform vec3 diffuse;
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
}`,o2=`#include <common>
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
}`,l2=`uniform vec3 color;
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
}`,c2=`uniform float rotation;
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
}`,h2=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:Lf,alphahash_pars_fragment:Df,alphamap_fragment:Nf,alphamap_pars_fragment:Uf,alphatest_fragment:Ff,alphatest_pars_fragment:Of,aomap_fragment:Bf,aomap_pars_fragment:zf,batching_pars_vertex:kf,batching_vertex:Vf,begin_vertex:Gf,beginnormal_vertex:Hf,bsdfs:Wf,iridescence_fragment:Xf,bumpmap_pars_fragment:qf,clipping_planes_fragment:Yf,clipping_planes_pars_fragment:Zf,clipping_planes_pars_vertex:Jf,clipping_planes_vertex:$f,color_fragment:Kf,color_pars_fragment:Qf,color_pars_vertex:jf,color_vertex:e1,common:t1,defaultnormal_vertex:n1,displacementmap_pars_vertex:i1,displacementmap_vertex:s1,emissivemap_fragment:r1,emissivemap_pars_fragment:a1,colorspace_fragment:o1,colorspace_pars_fragment:l1,envmap_fragment:c1,envmap_common_pars_fragment:h1,envmap_pars_fragment:u1,envmap_pars_vertex:d1,envmap_physical_pars_fragment:b1,envmap_vertex:f1,fog_vertex:p1,fog_pars_vertex:m1,fog_fragment:g1,fog_pars_fragment:_1,gradientmap_pars_fragment:x1,lightmap_pars_fragment:v1,lights_lambert_fragment:y1,lights_lambert_pars_fragment:M1,lights_pars_begin:S1,lights_toon_fragment:w1,lights_toon_pars_fragment:T1,lights_phong_fragment:A1,lights_phong_pars_fragment:E1,lights_physical_fragment:R1,lights_physical_pars_fragment:C1,lights_fragment_begin:I1,lights_fragment_maps:P1,lights_fragment_end:L1,lightprobes_pars_fragment:D1,logdepthbuf_fragment:N1,logdepthbuf_pars_fragment:U1,logdepthbuf_pars_vertex:F1,logdepthbuf_vertex:O1,map_fragment:B1,map_pars_fragment:z1,map_particle_fragment:k1,map_particle_pars_fragment:V1,metalnessmap_fragment:G1,metalnessmap_pars_fragment:H1,morphinstance_vertex:W1,morphcolor_vertex:X1,morphnormal_vertex:q1,morphtarget_pars_vertex:Y1,morphtarget_vertex:Z1,normal_fragment_begin:J1,normal_fragment_maps:$1,normal_pars_fragment:K1,normal_pars_vertex:Q1,normal_vertex:j1,normalmap_pars_fragment:ep,clearcoat_normal_fragment_begin:tp,clearcoat_normal_fragment_maps:np,clearcoat_pars_fragment:ip,iridescence_pars_fragment:sp,opaque_fragment:rp,packing:ap,premultiplied_alpha_fragment:op,project_vertex:lp,dithering_fragment:cp,dithering_pars_fragment:hp,roughnessmap_fragment:up,roughnessmap_pars_fragment:dp,shadowmap_pars_fragment:fp,shadowmap_pars_vertex:pp,shadowmap_vertex:mp,shadowmask_pars_fragment:gp,skinbase_vertex:_p,skinning_pars_vertex:xp,skinning_vertex:vp,skinnormal_vertex:yp,specularmap_fragment:Mp,specularmap_pars_fragment:Sp,tonemapping_fragment:bp,tonemapping_pars_fragment:wp,transmission_fragment:Tp,transmission_pars_fragment:Ap,uv_pars_fragment:Ep,uv_pars_vertex:Rp,uv_vertex:Cp,worldpos_vertex:Ip,background_vert:Pp,background_frag:Lp,backgroundCube_vert:Dp,backgroundCube_frag:Np,cube_vert:Up,cube_frag:Fp,depth_vert:Op,depth_frag:Bp,distance_vert:zp,distance_frag:kp,equirect_vert:Vp,equirect_frag:Gp,linedashed_vert:Hp,linedashed_frag:Wp,meshbasic_vert:Xp,meshbasic_frag:qp,meshlambert_vert:Yp,meshlambert_frag:Zp,meshmatcap_vert:Jp,meshmatcap_frag:$p,meshnormal_vert:Kp,meshnormal_frag:Qp,meshphong_vert:jp,meshphong_frag:e2,meshphysical_vert:t2,meshphysical_frag:n2,meshtoon_vert:i2,meshtoon_frag:s2,points_vert:r2,points_frag:a2,shadow_vert:o2,shadow_frag:l2,sprite_vert:c2,sprite_frag:h2},xr=class extends cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Gs(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new en(5,5,5),r=new Ot({name:"CubemapFromEquirect",uniforms:Ni(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gt,blending:Ii});r.uniforms.tEquirect.value=t;let a=new _t(s,r),o=t.minFilter;return t.minFilter===Li&&(t.minFilter=kt),new fs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},No=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new fs(1,10,null),this._boxMesh=new _t(new en(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Qn||e.mapping===fi?(this._cubemapMaterial===null&&(this._cubemapMaterial=du(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=uu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=du(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Uo(i,e,t){return new xr(i,{minFilter:Li,generateMipmaps:e,type:Tn,colorSpace:Ti,depthBuffer:t})}function vs(i,e,t){return new Ot({name:i,uniforms:e,vertexShader:nt.cube_vert,fragmentShader:t,side:Gt,blending:Ii,depthTest:!1,depthWrite:!1})}function uu(i){return vs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function du(i){return vs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var u2=256,fu=256,d2=512,fc=class{constructor(e){this._cubeMapGenerator=new No(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Po(6/r),16),u2),o=Math.min(2*a,fu),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Uo(a,!1,!1),n.texture.minFilter=kt);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=f2());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Qn||e.mapping===fi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Po(s),fu),d2);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Uo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function f2(){return vs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Re={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},kn={basic:{uniforms:Jt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:Jt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new $e(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:Jt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:Jt([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:Jt([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new $e(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:Jt([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:Jt([Re.points,Re.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:Jt([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:Jt([Re.common,Re.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:Jt([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:Jt([Re.sprite,Re.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:Jt([Re.common,Re.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:Jt([Re.lights,Re.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};kn.physical={uniforms:Jt([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var Lo={r:0,b:0,g:0},p2=new lt,Du=new Ke;Du.set(-1,0,0,0,1,0,0,0,1);function m2(i,e,t,n,s,r){let a=new $e(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,g=null;function S(R){let w=R.isScene===!0?R.background:null;if(w&&w.isTexture){let _=w.mapping;(_===Qn||_===fi||_===lr||_===cr)&&R.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=p(R):w=e.get(w)}return w}function p(R){let w=R.background,_=f.get(R);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(R,_));let x=R.backgroundBlurriness;if(_.texture!==w||_.version!==w.pmremVersion||_.blurriness!==x){let C=w.image;if(!(C&&(w.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;g===null&&(g=new fc(i)),_.renderTarget=g.fromTexture(w,x,_.renderTarget),_.texture!==w&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),w.addEventListener("dispose",_.onTextureDispose),_.texture=w),_.version=w.pmremVersion,_.blurriness=x}return _.renderTarget.texture}function m(R){let w=!1,_=S(R);_===null?T(a,o):_&&_.isColor&&(T(_,1),w=!0);let x=i.xr.getEnvironmentBlendMode();x==="additive"?t.buffers.color.setClear(0,0,0,1,r):x==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(R,w){let _=S(w);_&&_.isCubeTexture?(c===void 0&&(c=new _t(new en(1,1,1),new Ot({name:"BackgroundCubeMaterial",uniforms:Ni(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(p2.makeRotationFromEuler(w.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Du),c.material.toneMapped=st.getTransfer(_.colorSpace)!==mt,(h!==_||d!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new _t(new js(2,2),new Ot({name:"BackgroundMaterial",uniforms:Ni(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=st.getTransfer(_.colorSpace)!==mt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function T(R,w){R.getRGB(Lo,nc(i)),t.buffers.color.setClear(Lo.r,Lo.g,Lo.b,w,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(R,w=1){a.set(R),o=w,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,T(a,o)},render:m,addToRenderList:y,dispose:b}}function g2(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(U,I,D,z,Y){let j=!1,k=d(U,z,D,I);r!==k&&(r=k,c(r.object)),j=f(U,z,D,Y),j&&g(U,z,D,Y),Y!==null&&e.update(Y,i.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,b(U,I,D,z),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function d(U,I,D,z){let Y=z.wireframe===!0,j=n[I.id];j===void 0&&(j={},n[I.id]=j);let k=U.isInstancedMesh===!0?U.id:0,se=j[k];se===void 0&&(se={},j[k]=se);let $=se[D.id];$===void 0&&($={},se[D.id]=$);let le=$[Y];return le===void 0&&(le=u(l()),$[Y]=le),le}function u(U){let I=[],D=[],z=[];for(let Y=0;Y<t;Y++)I[Y]=0,D[Y]=0,z[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:D,attributeDivisors:z,object:U,attributes:{},index:null}}function f(U,I,D,z){let Y=r.attributes,j=I.attributes,k=0,se=D.getAttributes();for(let $ in se)if(se[$].location>=0){let ve=Y[$],Te=j[$];if(Te===void 0&&($==="instanceMatrix"&&U.instanceMatrix&&(Te=U.instanceMatrix),$==="instanceColor"&&U.instanceColor&&(Te=U.instanceColor)),ve===void 0||ve.attribute!==Te||Te&&ve.data!==Te.data)return!0;k++}return r.attributesNum!==k||r.index!==z}function g(U,I,D,z){let Y={},j=I.attributes,k=0,se=D.getAttributes();for(let $ in se)if(se[$].location>=0){let ve=j[$];ve===void 0&&($==="instanceMatrix"&&U.instanceMatrix&&(ve=U.instanceMatrix),$==="instanceColor"&&U.instanceColor&&(ve=U.instanceColor));let Te={};Te.attribute=ve,ve&&ve.data&&(Te.data=ve.data),Y[$]=Te,k++}r.attributes=Y,r.attributesNum=k,r.index=z}function S(){let U=r.newAttributes;for(let I=0,D=U.length;I<D;I++)U[I]=0}function p(U){m(U,0)}function m(U,I){let D=r.newAttributes,z=r.enabledAttributes,Y=r.attributeDivisors;D[U]=1,z[U]===0&&(i.enableVertexAttribArray(U),z[U]=1),Y[U]!==I&&(i.vertexAttribDivisor(U,I),Y[U]=I)}function y(){let U=r.newAttributes,I=r.enabledAttributes;for(let D=0,z=I.length;D<z;D++)I[D]!==U[D]&&(i.disableVertexAttribArray(D),I[D]=0)}function T(U,I,D,z,Y,j,k){k===!0?i.vertexAttribIPointer(U,I,D,Y,j):i.vertexAttribPointer(U,I,D,z,Y,j)}function b(U,I,D,z){S();let Y=z.attributes,j=D.getAttributes(),k=I.defaultAttributeValues;for(let se in j){let $=j[se];if($.location>=0){let le=Y[se];if(le===void 0&&(se==="instanceMatrix"&&U.instanceMatrix&&(le=U.instanceMatrix),se==="instanceColor"&&U.instanceColor&&(le=U.instanceColor)),le!==void 0){let ve=le.normalized,Te=le.itemSize,Ve=e.get(le);if(Ve===void 0)continue;let ee=Ve.buffer,me=Ve.type,Ae=Ve.bytesPerElement,Z=me===i.INT||me===i.UNSIGNED_INT||le.gpuType===qa;if(le.isInterleavedBufferAttribute){let W=le.data,ne=W.isInterleavedBuffer===!0?W.stride:W.itemSize,Ce=le.offset;if(W.isInstancedInterleavedBuffer||W.isInstancedBufferAttribute){for(let Me=0;Me<$.locationSize;Me++)m($.location+Me,W.meshPerAttribute);U.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let Me=0;Me<$.locationSize;Me++)p($.location+Me);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let Me=0;Me<$.locationSize;Me++)T($.location+Me,Te/$.locationSize,me,ve,ne*Ae,(Ce+Te/$.locationSize*Me)*Ae,Z)}else{if(le.isInstancedBufferAttribute){for(let W=0;W<$.locationSize;W++)m($.location+W,le.meshPerAttribute);U.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let W=0;W<$.locationSize;W++)p($.location+W);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let W=0;W<$.locationSize;W++)T($.location+W,Te/$.locationSize,me,ve,Te*Ae,Te/$.locationSize*W*Ae,Z)}}else if(k!==void 0){let ve=k[se];if(ve!==void 0)switch(ve.length){case 2:i.vertexAttrib2fv($.location,ve);break;case 3:i.vertexAttrib3fv($.location,ve);break;case 4:i.vertexAttrib4fv($.location,ve);break;default:i.vertexAttrib1fv($.location,ve)}}}}y()}function R(){C();for(let U in n){let I=n[U];for(let D in I){let z=I[D];for(let Y in z){let j=z[Y];for(let k in j)h(j[k].object),delete j[k];delete z[Y]}}delete n[U]}}function w(U){if(n[U.id]===void 0)return;let I=n[U.id];for(let D in I){let z=I[D];for(let Y in z){let j=z[Y];for(let k in j)h(j[k].object),delete j[k];delete z[Y]}}delete n[U.id]}function _(U){for(let I in n){let D=n[I];for(let z in D){let Y=D[z];if(Y[U.id]===void 0)continue;let j=Y[U.id];for(let k in j)h(j[k].object),delete j[k];delete Y[U.id]}}}function x(U){for(let I in n){let D=n[I],z=U.isInstancedMesh===!0?U.id:0,Y=D[z];if(Y!==void 0){for(let j in Y){let k=Y[j];for(let se in k)h(k[se].object),delete k[se];delete Y[j]}delete D[z],Object.keys(D).length===0&&delete n[I]}}}function C(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfObject:x,releaseStatesOfProgram:_,initAttributes:S,enableAttribute:p,disableUnusedAttributes:y}}function _2(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function x2(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==An&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let x=_===Tn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==sn&&_!==tn&&!x&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ye("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:S,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:b,maxSamples:R,samples:w}}function v2(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Sn,o=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,S=d.clipIntersection,p=d.clipShadows,m=i.get(d);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let y=r?0:n,T=y*4,b=m.clippingState||null;l.value=b,b=h(g,u,T,f);for(let R=0;R!==T;++R)b[R]=t[R];m.clippingState=b,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,g){let S=d!==null?d.length:0,p=null;if(S!==0){if(p=l.value,g!==!0||p===null){let m=f+S*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let T=0,b=f;T!==S;++T,b+=4)a.copy(d[T]).applyMatrix4(y,o),a.normal.toArray(p,b),p[b+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,p}}var pu=256,y2=3,M2=20,Nu=256,Uu=16,S2=3,b2=new L,w2=new $e,Fo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new No(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=b2}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,S=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(e.background=l.getClearColor(w2));let p=new fs(n,s,h);return p.position.copy(o),p.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=g,e.background=S,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(pu,Po(e))}_fromTexture(e,t){e.mapping===Qn||e.mapping===fi?this._setSize(e.image.length===0?pu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Uo(e,!1,!1),n=Math.log2(e)-y2;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Uo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=T2(),this._integrationMaterial=A2());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Uu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-S2)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Nu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=E2());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function T2(){return vs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Nu}u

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
	`)}function A2(){return vs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Uu}},`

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
	`)}function E2(){return vs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${M2}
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
	`)}function R2(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===lr||f===cr)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let S=new xr(g.height);return S.fromEquirectangularTexture(i,u),e.set(u,S),u.addEventListener("dispose",c),o(S.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,g=f===lr||f===cr,S=f===Qn||f===fi;if(g||S){let p=t.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Fo(i)),p=g?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let y=u.image;return g&&y&&y.height>0||S&&y&&l(y)?(n===null&&(n=new Fo(i)),p=g?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,f){return f===lr?u.mapping=Qn:f===cr&&(u.mapping=fi),u}function l(u){let f=0,g=6;for(let S=0;S<g;S++)u[S]!==void 0&&f++;return f===g}function c(u){let f=u.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function C2(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ln("WebGLRenderer: "+n+" extension not supported."),s}}}function I2(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let S=r.get(g);S&&(e.remove(S),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),t.memory.geometries++),S}function h(g){let S=g.attributes;for(let p in S)e.update(S[p],i.ARRAY_BUFFER)}function d(g){let S=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let y=S!==null?S.count:p.count-1,T=p.count>=65535?os:as,b=new T(Math.ceil(y/3)*6,1),R=b.array;if(S!==null){let _=S.array;m=S.version;for(let x=0,C=0;x<y;x+=3){let A=_[x+0],U=_[x+1],I=_[x+2];R[C++]=A,R[C++]=U,R[C++]=U,R[C++]=I,R[C++]=I,R[C++]=A}}else{m=p.version;for(let _=0,x=0;_<y;_+=3){let C=_+0,A=_+1,U=_+2;R[x++]=C,R[x++]=A,R[x++]=A,R[x++]=U,R[x++]=U,R[x++]=C}}b.version=m;let w=r.get(g);w&&e.remove(w),r.set(g,b)}function u(g){let S=r.get(g);if(S){let p=g.index;p!==null&&S.version<p.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let S=s[g].deref();S!==void 0&&l(S)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function P2(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let S=0;for(let p=0;p<f;p++)S+=u[p];t.update(S,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function L2(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:We("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function D2(i,e,t){let n=new WeakMap,s=new ct;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let C=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],T=0;f===!0&&(T=1),g===!0&&(T=2),S===!0&&(T=3);let b=o.attributes.position.count*T,R=1;b>e.maxTextureSize&&(R=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let w=new Float32Array(b*R*4*d),_=new Os(w,b,R,d);_.type=tn,_.needsUpdate=!0;let x=T*4;for(let A=0;A<d;A++){let U=p[A],I=m[A],D=y[A],z=b*R*4*A;for(let Y=0;Y<U.count;Y++){let j=Y*x;f===!0&&(s.fromBufferAttribute(U,Y),w[z+j+0]=s.x,w[z+j+1]=s.y,w[z+j+2]=s.z,w[z+j+3]=0),g===!0&&(s.fromBufferAttribute(I,Y),w[z+j+4]=s.x,w[z+j+5]=s.y,w[z+j+6]=s.z,w[z+j+7]=0),S===!0&&(s.fromBufferAttribute(D,Y),w[z+j+8]=s.x,w[z+j+9]=s.y,w[z+j+10]=s.z,w[z+j+11]=D.itemSize===4?s.w:1)}}u={count:d,texture:_,size:new he(b,R)},n.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let S=0;S<c.length;S++)f+=c[S];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function N2(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var U2={[Nl]:"LINEAR_TONE_MAPPING",[Ul]:"REINHARD_TONE_MAPPING",[Fl]:"CINEON_TONE_MAPPING",[Ol]:"ACES_FILMIC_TONE_MAPPING",[zl]:"AGX_TONE_MAPPING",[kl]:"NEUTRAL_TONE_MAPPING",[Bl]:"CUSTOM_TONE_MAPPING"};function F2(i,e,t,n,s,r){let a=new cn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new wt;h.setAttribute("position",new tt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new tt([0,2,0,0,2,0],2));let d=new Ea({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new _t(h,d),f=new rr(-1,1,1,-1,0,1),g=null,S=null,p=!1,m,y=null,T=[],b=!1,R=performance.now();this.setSize=function(w,_){a.setSize(w,_),o!==null&&o.setSize(w,_),l!==null&&l.setSize(w,_);for(let x=0;x<T.length;x++){let C=T[x];C.setSize&&C.setSize(w,_)}},this.setEffects=function(w){T=w,b=T.length>0&&T[0].isRenderPass===!0;let _=a.width,x=a.height;T.length>0&&o===null&&(o=new cn(_,x,{type:Tn,depthBuffer:!1,stencilBuffer:!1}),l=new cn(_,x,{type:Tn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&T.some(A=>A.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new Jn(_,x),r===!0&&(c.format=Bn,c.type=Di)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let A=0;A<T.length;A++){let U=T[A];U.setSize&&U.setSize(_,x),C&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(w,_){if(p||w.toneMapping===On&&T.length===0)return!1;if(y=_,_!==null){let x=_.width,C=_.height;(a.width!==x||a.height!==C)&&this.setSize(x,C)}return b===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=On,!0},this.hasRenderPass=function(){return b},this.end=function(w){w.toneMapping=m,p=!0;let _=performance.now(),x=(_-R)/1e3;R=_;let C=a,A=o;for(let U=0;U<T.length;U++){let I=T[U];I.enabled!==!1&&(I.render(w,A,C,x),I.needsSwap!==!1&&(C=A,A=A===o?l:o))}if(g!==w.outputColorSpace||S!==w.toneMapping){g=w.outputColorSpace,S=w.toneMapping,d.defines={},st.getTransfer(g)===mt&&(d.defines.SRGB_TRANSFER="");let U=U2[S];U&&(d.defines[U]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=C.texture,w.setRenderTarget(y),w.render(u,f),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Fu=new Zt,Ou=new Jn(1,1),Bu=new Ws(1),zu=new Os,ku=new _a,Vu=new Gs,mu=[],gu=[],_u=new Float32Array(16),xu=new Float32Array(9),vu=new Float32Array(4);function ys(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=mu[s];if(r===void 0&&(r=new Float32Array(s),mu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Nt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ut(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Bo(i,e){let t=gu[e];t===void 0&&(t=new Int32Array(e),gu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function O2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function B2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2fv(this.addr,e),Ut(t,e)}}function z2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;i.uniform3fv(this.addr,e),Ut(t,e)}}function k2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4fv(this.addr,e),Ut(t,e)}}function V2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;vu.set(n),i.uniformMatrix2fv(this.addr,!1,vu),Ut(t,n)}}function G2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;xu.set(n),i.uniformMatrix3fv(this.addr,!1,xu),Ut(t,n)}}function H2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;_u.set(n),i.uniformMatrix4fv(this.addr,!1,_u),Ut(t,n)}}function W2(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function X2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2iv(this.addr,e),Ut(t,e)}}function q2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3iv(this.addr,e),Ut(t,e)}}function Y2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4iv(this.addr,e),Ut(t,e)}}function Z2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function J2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2uiv(this.addr,e),Ut(t,e)}}function $2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3uiv(this.addr,e),Ut(t,e)}}function K2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4uiv(this.addr,e),Ut(t,e)}}function zo(i){return i.version===0&&(i.compareFunction=Kl,i.needsUpdate=!0),i}function Q2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=zo(Ou):r=Fu,t.setTexture2D(e||r,s)}function j2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ku,s)}function e0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=zo(Bu):r=Vu,t.setTextureCube(e||r,s)}function t0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||zu,s)}function n0(i){switch(i){case 5126:return O2;case 35664:return B2;case 35665:return z2;case 35666:return k2;case 35674:return V2;case 35675:return G2;case 35676:return H2;case 5124:case 35670:return W2;case 35667:case 35671:return X2;case 35668:case 35672:return q2;case 35669:case 35673:return Y2;case 5125:return Z2;case 36294:return J2;case 36295:return $2;case 36296:return K2;case 35678:case 36198:case 36298:case 36306:case 35682:return Q2;case 35679:case 36299:case 36307:return j2;case 35680:case 36300:case 36308:case 36293:return e0;case 36289:case 36303:case 36311:case 36292:return t0}}function i0(i,e){i.uniform1fv(this.addr,e)}function s0(i,e){let t=ys(e,this.size,2);i.uniform2fv(this.addr,t)}function r0(i,e){let t=ys(e,this.size,3);i.uniform3fv(this.addr,t)}function a0(i,e){let t=ys(e,this.size,4);i.uniform4fv(this.addr,t)}function o0(i,e){let t=ys(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function l0(i,e){let t=ys(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function c0(i,e){let t=ys(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function h0(i,e){i.uniform1iv(this.addr,e)}function u0(i,e){i.uniform2iv(this.addr,e)}function d0(i,e){i.uniform3iv(this.addr,e)}function f0(i,e){i.uniform4iv(this.addr,e)}function p0(i,e){i.uniform1uiv(this.addr,e)}function m0(i,e){i.uniform2uiv(this.addr,e)}function g0(i,e){i.uniform3uiv(this.addr,e)}function _0(i,e){i.uniform4uiv(this.addr,e)}function x0(i,e,t){let n=this.cache,s=e.length,r=Bo(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=zo(Ou):a=Fu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function v0(i,e,t){let n=this.cache,s=e.length,r=Bo(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ku,r[a])}function y0(i,e,t){let n=this.cache,s=e.length,r=Bo(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=zo(Bu):a=Vu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function M0(i,e,t){let n=this.cache,s=e.length,r=Bo(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||zu,r[a])}function S0(i){switch(i){case 5126:return i0;case 35664:return s0;case 35665:return r0;case 35666:return a0;case 35674:return o0;case 35675:return l0;case 35676:return c0;case 5124:case 35670:return h0;case 35667:case 35671:return u0;case 35668:case 35672:return d0;case 35669:case 35673:return f0;case 5125:return p0;case 36294:return m0;case 36295:return g0;case 36296:return _0;case 35678:case 36198:case 36298:case 36306:case 35682:return x0;case 35679:case 36299:case 36307:return v0;case 35680:case 36300:case 36308:case 36293:return y0;case 36289:case 36303:case 36311:case 36292:return M0}}var pc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=n0(t.type)}},mc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=S0(t.type)}},gc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},uc=/(\w+)(\])?(\[|\.)?/g;function yu(i,e){i.seq.push(e),i.map[e.id]=e}function b0(i,e,t){let n=i.name,s=n.length;for(uc.lastIndex=0;;){let r=uc.exec(n),a=uc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){yu(t,c===void 0?new pc(o,i,e):new mc(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new gc(o),yu(t,d)),t=d}}}var xs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);b0(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Mu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var w0=37297,T0=0;function A0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Su=new Ke;function E0(i){st._getMatrix(Su,st.workingColorSpace,i);let e=`mat3( ${Su.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case Fs:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function bu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+A0(i.getShaderSource(e),o)}else return r}function R0(i,e){let t=E0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var C0={[Nl]:"Linear",[Ul]:"Reinhard",[Fl]:"Cineon",[Ol]:"ACESFilmic",[zl]:"AgX",[kl]:"Neutral",[Bl]:"Custom"};function I0(i,e){let t=C0[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Do=new L;function P0(){st.getLuminanceCoefficients(Do);let i=Do.x.toFixed(4),e=Do.y.toFixed(4),t=Do.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function L0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_r).join(`
`)}function D0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function N0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function _r(i){return i!==""}function wu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Tu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var U0=/^[ \t]*#include +<([\w\d./]+)>/gm;function _c(i){return i.replace(U0,F0)}function F0(i,e){let t=nt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return _c(t)}var O0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Au(i){return i.replace(O0,B0)}function B0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Eu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var z0={[Ci]:"SHADOWMAP_TYPE_PCF",[ps]:"SHADOWMAP_TYPE_VSM"};function k0(i){return z0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var V0={[fi]:"ENVMAP_MODE_REFRACTION"};function G0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":V0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var H0={[Wa]:"ENVMAP_BLENDING_MULTIPLY",[Vh]:"ENVMAP_BLENDING_MIX",[Gh]:"ENVMAP_BLENDING_ADD"};function W0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":H0[i.combine]||"ENVMAP_BLENDING_NONE"}function X0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=k0(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=G0(t),d=W0(t),u=L0(t),f=D0(r),g=s.createProgram(),S,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(_r).join(`
`),S.length>0&&(S+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(_r).join(`
`),p.length>0&&(p+=`
`)):(S=[Eu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_r).join(`
`),p=[Eu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==On?"#define TONE_MAPPING":"",t.toneMapping!==On?nt.tonemapping_pars_fragment:"",t.toneMapping!==On?I0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,R0("linearToOutputTexel",t.outputColorSpace),P0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_r).join(`
`)),a=_c(a),a=wu(a,t),a=Tu(a,t),o=_c(o),o=wu(o,t),o=Tu(o,t),a=Au(a),o=Au(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,p=["#define varying in",t.glslVersion===Ql?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ql?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=m+S+a,T=m+p+o,b=Mu(s,s.VERTEX_SHADER,y),R=Mu(s,s.FRAGMENT_SHADER,T);s.attachShader(g,b),s.attachShader(g,R),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(A){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(g)||"",I=s.getShaderInfoLog(b)||"",D=s.getShaderInfoLog(R)||"",z=U.trim(),Y=I.trim(),j=D.trim(),k=!0,se=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,b,R);else{let $=bu(s,b,"vertex"),le=bu(s,R,"fragment");We("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+z+`
`+$+`
`+le)}else z!==""?Ye("WebGLProgram: Program Info Log:",z):(Y===""||j==="")&&(se=!1);se&&(A.diagnostics={runnable:k,programLog:z,vertexShader:{log:Y,prefix:S},fragmentShader:{log:j,prefix:p}})}s.deleteShader(b),s.deleteShader(R),_=new xs(s,g),x=N0(s,g)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let x;this.getAttributes=function(){return x===void 0&&w(this),x};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(g,w0)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=T0++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=R,this}var q0=0,xc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new vc(e),t.set(e,n)),n}},vc=class{constructor(e){this.id=q0++,this.code=e,this.usedTimes=0}};function Y0(i){return i===pi||i===pr||i===mr}function Z0(i,e,t,n,s,r){let a=new Bs,o=new xc,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,x,C,A,U,I){let D=A.fog,z=U.geometry,Y=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,j=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,k=e.get(_.envMap||Y,j),se=u[_.type],$=n.precision;_.precision!==null&&($=n.getMaxPrecision(_.precision),$!==_.precision&&Ye("WebGLProgram.getParameters:",_.precision,"not supported, using",$,"instead."));let le=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ve=le!==void 0?le.length:0,Te=0;z.morphAttributes.position!==void 0&&(Te=1),z.morphAttributes.normal!==void 0&&(Te=2),z.morphAttributes.color!==void 0&&(Te=3);let Ve,ee,me,Ae;if(se){let _e=kn[se];Ve=_e.vertexShader,ee=_e.fragmentShader}else{Ve=_.vertexShader,ee=_.fragmentShader;let _e=o.getVertexShaderStage(_),et=o.getFragmentShaderStage(_);o.update(_,_e,et),me=_e.id,Ae=et.id}let Z=i.getRenderTarget(),W=i.state.buffers.depth.getReversed(),ne=U.isInstancedMesh===!0,Ce=U.isBatchedMesh===!0,Me=!!_.map,Ne=!!_.matcap,Xe=!!k,G=Xe&&k.isPMREMTexture===!0,J=!!_.aoMap,V=!!_.lightMap,pe=!!_.bumpMap&&_.wireframe===!1,K=!!_.normalMap,Ue=!!_.displacementMap,Ie=!!_.emissiveMap,He=!!_.metalnessMap,Ze=!!_.roughnessMap,je=_.anisotropy>0,N=_.clearcoat>0,vt=_.diffuseRoughness>0,Qe=_.dispersion>0,dt=_.retroreflectivity>0,ge=_.iridescence>0,yt=_.sheen>0,ze=_.transmission>0,qe=je&&!!_.anisotropyMap,E=N&&!!_.clearcoatMap,v=N&&!!_.clearcoatNormalMap,B=N&&!!_.clearcoatRoughnessMap,de=vt&&!!_.diffuseRoughnessMap,oe=ge&&!!_.iridescenceMap,xe=ge&&!!_.iridescenceThicknessMap,ye=yt&&!!_.sheenColorMap,re=yt&&!!_.sheenRoughnessMap,ie=!!_.specularMap,Se=!!_.specularColorMap,De=!!_.specularIntensityMap,P=ze&&!!_.transmissionMap,te=ze&&!!_.thicknessMap,ue=!!_.gradientMap,fe=!!_.alphaMap,X=_.alphaTest>0,ce=!!_.alphaHash,Pe=!!_.extensions,ae=On;_.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(ae=i.toneMapping);let Ge=G?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Ee={shaderID:se,shaderType:_.type,shaderName:_.name,vertexShader:Ve,fragmentShader:ee,defines:_.defines,customVertexShaderID:me,customFragmentShaderID:Ae,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:$,batching:Ce,batchingColor:Ce&&U._colorsTexture!==null,instancing:ne,instancingColor:ne&&U.instanceColor!==null,instancingMorph:ne&&U.morphTexture!==null,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Me,matcap:Ne,envMap:Xe,envMapMode:Xe&&k.mapping,envMapPMREM:G,envMapMaxLod:G?Ge.length-1:null,envMapSize:G?Ge[0].width:null,aoMap:J,lightMap:V,bumpMap:pe,normalMap:K,displacementMap:Ue,emissiveMap:Ie,normalMapObjectSpace:K&&_.normalMapType===Xh,normalMapTangentSpace:K&&_.normalMapType===Io,packedNormalMap:K&&_.normalMapType===Io&&Y0(_.normalMap.format),metalnessMap:He,roughnessMap:Ze,anisotropy:je,anisotropyMap:qe,clearcoat:N,clearcoatMap:E,clearcoatNormalMap:v,clearcoatRoughnessMap:B,diffuseRoughness:vt,diffuseRoughnessMap:de,dispersion:Qe,retroreflection:dt,iridescence:ge,iridescenceMap:oe,iridescenceThicknessMap:xe,sheen:yt,sheenColorMap:ye,sheenRoughnessMap:re,specularMap:ie,specularColorMap:Se,specularIntensityMap:De,transmission:ze,transmissionMap:P,thicknessMap:te,gradientMap:ue,opaque:_.transparent===!1&&_.blending===ms&&_.alphaToCoverage===!1,alphaMap:fe,alphaTest:X,alphaHash:ce,combine:_.combine,mapUv:Me&&f(_.map.channel),aoMapUv:J&&f(_.aoMap.channel),lightMapUv:V&&f(_.lightMap.channel),bumpMapUv:pe&&f(_.bumpMap.channel),normalMapUv:K&&f(_.normalMap.channel),displacementMapUv:Ue&&f(_.displacementMap.channel),emissiveMapUv:Ie&&f(_.emissiveMap.channel),metalnessMapUv:He&&f(_.metalnessMap.channel),roughnessMapUv:Ze&&f(_.roughnessMap.channel),anisotropyMapUv:qe&&f(_.anisotropyMap.channel),clearcoatMapUv:E&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:oe&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:re&&f(_.sheenRoughnessMap.channel),specularMapUv:ie&&f(_.specularMap.channel),specularColorMapUv:Se&&f(_.specularColorMap.channel),specularIntensityMapUv:De&&f(_.specularIntensityMap.channel),transmissionMapUv:P&&f(_.transmissionMap.channel),thicknessMapUv:te&&f(_.thicknessMap.channel),alphaMapUv:fe&&f(_.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(K||je),vertexNormals:!!z.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!z.attributes.uv&&(Me||fe),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||z.attributes.normal===void 0&&K===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:W,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:Te,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(_e=>_e.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ae,decodeVideoTexture:Me&&_.map.isVideoTexture===!0&&st.getTransfer(_.map.colorSpace)===mt,decodeVideoTextureEmissive:Ie&&_.emissiveMap.isVideoTexture===!0&&st.getTransfer(_.emissiveMap.colorSpace)===mt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ht,flipSided:_.side===Gt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Pe&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&_.extensions.multiDraw===!0||Ce)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ee.vertexUv1s=l.has(1),Ee.vertexUv2s=l.has(2),Ee.vertexUv3s=l.has(3),l.clear(),Ee}function S(_){let x=[];if(_.shaderID?x.push(_.shaderID):(x.push(_.customVertexShaderID),x.push(_.customFragmentShaderID)),_.defines!==void 0)for(let C in _.defines)x.push(C),x.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(p(x,_),m(x,_)),x.push(_.customProgramCacheKey),x.join()}function p(_,x){_.push(x.precision),_.push(x.outputColorSpace),_.push(x.envMapMode),_.push(x.envMapPMREM),_.push(x.envMapMaxLod),_.push(x.envMapSize),_.push(x.mapUv),_.push(x.alphaMapUv),_.push(x.lightMapUv),_.push(x.aoMapUv),_.push(x.bumpMapUv),_.push(x.normalMapUv),_.push(x.displacementMapUv),_.push(x.emissiveMapUv),_.push(x.metalnessMapUv),_.push(x.roughnessMapUv),_.push(x.anisotropyMapUv),_.push(x.clearcoatMapUv),_.push(x.clearcoatNormalMapUv),_.push(x.clearcoatRoughnessMapUv),_.push(x.diffuseRoughnessMapUv),_.push(x.iridescenceMapUv),_.push(x.iridescenceThicknessMapUv),_.push(x.sheenColorMapUv),_.push(x.sheenRoughnessMapUv),_.push(x.specularMapUv),_.push(x.specularColorMapUv),_.push(x.specularIntensityMapUv),_.push(x.transmissionMapUv),_.push(x.thicknessMapUv),_.push(x.combine),_.push(x.fogExp2),_.push(x.sizeAttenuation),_.push(x.morphTargetsCount),_.push(x.numSunLights),_.push(x.numDirLights),_.push(x.numPointLights),_.push(x.numSpotLights),_.push(x.numSpotLightMaps),_.push(x.numHemiLights),_.push(x.numRectAreaLights),_.push(x.numSunLightShadows),_.push(x.numDirLightShadows),_.push(x.numPointLightShadows),_.push(x.numSpotLightShadows),_.push(x.numSpotLightShadowsWithMaps),_.push(x.numLightProbeGrids),_.push(x.shadowMapType),_.push(x.toneMapping),_.push(x.numClippingPlanes),_.push(x.numClipIntersection),_.push(x.depthPacking)}function m(_,x){a.disableAll(),x.instancing&&a.enable(0),x.instancingColor&&a.enable(1),x.instancingMorph&&a.enable(2),x.matcap&&a.enable(3),x.envMap&&a.enable(4),x.normalMapObjectSpace&&a.enable(5),x.normalMapTangentSpace&&a.enable(6),x.clearcoat&&a.enable(7),x.iridescence&&a.enable(8),x.alphaTest&&a.enable(9),x.vertexColors&&a.enable(10),x.vertexAlphas&&a.enable(11),x.vertexUv1s&&a.enable(12),x.vertexUv2s&&a.enable(13),x.vertexUv3s&&a.enable(14),x.vertexTangents&&a.enable(15),x.anisotropy&&a.enable(16),x.alphaHash&&a.enable(17),x.batching&&a.enable(18),x.dispersion&&a.enable(19),x.retroreflection&&a.enable(24),x.diffuseRoughness&&a.enable(25),x.batchingColor&&a.enable(20),x.gradientMap&&a.enable(21),x.packedNormalMap&&a.enable(22),x.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),x.numLightProbeGrids>0&&a.enable(22),x.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){let x=u[_.type],C;if(x){let A=kn[x];C=lu.clone(A.uniforms)}else C=_.uniforms;return C}function T(_,x){let C=h.get(x);return C!==void 0?++C.usedTimes:(C=new X0(i,x,_,s),c.push(C),h.set(x,C)),C}function b(_){if(--_.usedTimes===0){let x=c.indexOf(_);c[x]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function R(_){o.remove(_)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:S,getUniforms:y,acquireProgram:T,releaseProgram:b,releaseShaderCache:R,programs:c,dispose:w}}function J0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function $0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Ru(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Cu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,S,p,m){let y=i[e];return y===void 0?(y={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:S,renderOrder:u.renderOrder,z:p,group:m},i[e]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=g,y.materialVariant=a(u),y.groupOrder=S,y.renderOrder=u.renderOrder,y.z=p,y.group=m),e++,y}function l(u,f,g,S,p,m,y){y.reversedDepth===!0&&(p=-p);let T=o(u,f,g,S,p,m);g.transmission>0?n.push(T):g.transparent===!0?s.push(T):t.push(T)}function c(u,f,g,S,p,m){let y=o(u,f,g,S,p,m);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):t.unshift(y)}function h(u,f){t.length>1&&t.sort(u||$0),n.length>1&&n.sort(f||Ru),s.length>1&&s.sort(f||Ru)}function d(){for(let u=e,f=i.length;u<f;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function K0(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Cu,i.set(n,[a])):s>=r.length?(a=new Cu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Q0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new $e};break;case"SpotLight":t={position:new L,direction:new L,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function j0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var e3=0;function t3(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function n3(i){let e=new Q0,t=j0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new lt,a=new lt;function o(c){let h=0,d=0,u=0,f=0,g=0,S=0,p=0,m=0,y=0,T=0,b=0,R=0,w=0,_=0,x=0,C=0;c.sort(t3);for(let U=0,I=c.length;U<I;U++){let D=c[U],z=D.color,Y=D.intensity,j=D.distance,k=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===pi?k=D.shadow.map.texture:k=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=z.r*Y,d+=z.g*Y,u+=z.b*Y;else if(D.isSunLight){let se=e.get(D);if(se.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let $=D.shadow,le=t.get(D);le.shadowIntensity=$.intensity,le.shadowBias=$.bias,le.shadowNormalBias=$.normalBias,le.shadowRadius=$.radius,le.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[g]=le,n.sunShadowMap[g]=k;let ve=$.getViewportCount();for(let Te=0;Te<ve;Te++)n.sunShadowMatrix[S+Te]=$.getMatrix(Te),n.sunShadowCascade[S+Te]=$._cascadeData[Te];S+=ve,g++}n.sun[f]=se,f++}else if(D.isDirectionalLight){let se=e.get(D);if(se.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let $=D.shadow,le=t.get(D);le.shadowIntensity=$.intensity,le.shadowBias=$.bias,le.shadowNormalBias=$.normalBias,le.shadowRadius=$.radius,le.shadowMapSize=$.mapSize,n.directionalShadow[p]=le,n.directionalShadowMap[p]=k,n.directionalShadowMatrix[p]=D.shadow.matrix,R++}n.directional[p]=se,p++}else if(D.isSpotLight){let se=e.get(D);se.position.setFromMatrixPosition(D.matrixWorld),se.color.copy(z).multiplyScalar(Y),se.distance=j,se.coneCos=Math.cos(D.angle),se.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),se.decay=D.decay,n.spot[y]=se;let $=D.shadow;if(D.map&&(n.spotLightMap[x]=D.map,x++,$.updateMatrices(D),D.castShadow&&C++),n.spotLightMatrix[y]=$.matrix,D.castShadow){let le=t.get(D);le.shadowIntensity=$.intensity,le.shadowBias=$.bias,le.shadowNormalBias=$.normalBias,le.shadowRadius=$.radius,le.shadowMapSize=$.mapSize,n.spotShadow[y]=le,n.spotShadowMap[y]=k,_++}y++}else if(D.isRectAreaLight){let se=e.get(D);se.color.copy(z).multiplyScalar(Y),se.halfWidth.set(D.width*.5,0,0),se.halfHeight.set(0,D.height*.5,0),n.rectArea[T]=se,T++}else if(D.isPointLight){let se=e.get(D);if(se.color.copy(D.color).multiplyScalar(D.intensity),se.distance=D.distance,se.decay=D.decay,D.castShadow){let $=D.shadow,le=t.get(D);le.shadowIntensity=$.intensity,le.shadowBias=$.bias,le.shadowNormalBias=$.normalBias,le.shadowRadius=$.radius,le.shadowMapSize=$.mapSize,le.shadowCameraNear=$.camera.near,le.shadowCameraFar=$.camera.far,n.pointShadow[m]=le,n.pointShadowMap[m]=k,n.pointShadowMatrix[m]=D.shadow.matrix,w++}n.point[m]=se,m++}else if(D.isHemisphereLight){let se=e.get(D);se.skyColor.copy(D.color).multiplyScalar(Y),se.groundColor.copy(D.groundColor).multiplyScalar(Y),n.hemi[b]=se,b++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let A=n.hash;(A.sunLength!==f||A.directionalLength!==p||A.pointLength!==m||A.spotLength!==y||A.rectAreaLength!==T||A.hemiLength!==b||A.numSunShadows!==g||A.numDirectionalShadows!==R||A.numPointShadows!==w||A.numSpotShadows!==_||A.numSpotMaps!==x)&&(n.sun.length=f,n.directional.length=p,n.spot.length=y,n.rectArea.length=T,n.point.length=m,n.hemi.length=b,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+x-C,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=C,A.sunLength=f,A.directionalLength=p,A.pointLength=m,A.spotLength=y,A.rectAreaLength=T,A.hemiLength=b,A.numSunShadows=g,A.numDirectionalShadows=R,A.numPointShadows=w,A.numSpotShadows=_,A.numSpotMaps=x,n.version=e3++)}function l(c,h){let d=0,u=0,f=0,g=0,S=0,p=0,m=h.matrixWorldInverse;for(let y=0,T=c.length;y<T;y++){let b=c[y];if(b.isSunLight){let R=n.sun[d];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(m),d++}else if(b.isDirectionalLight){let R=n.directional[u];R.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),u++}else if(b.isSpotLight){let R=n.spot[g];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),g++}else if(b.isRectAreaLight){let R=n.rectArea[S];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),R.halfWidth.set(b.width*.5,0,0),R.halfHeight.set(0,b.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),S++}else if(b.isPointLight){let R=n.point[f];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let R=n.hemi[p];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function Iu(i){let e=new n3(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function i3(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Iu(i),e.set(s,[o])):r>=a.length?(o=new Iu(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var s3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,r3=`uniform sampler2D shadow_pass;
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
}`,a3=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],o3=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Pu=new lt,gr=new L,dc=new L;function l3(i,e,t){let n=new li,s=new he,r=new he,a=new ct,o=new Ra,l=new Ca,c={},h=t.maxTextureSize,d={[di]:Gt,[Gt]:di,[Ht]:Ht},u=new Ot({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:s3,fragmentShader:r3}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new wt;g.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new _t(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ci;let m=this.type;this.render=function(w,_,x){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===Sh&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ci);let C=i.getRenderTarget(),A=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Ii),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let D=m!==this.type;D&&_.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(Y=>Y.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,Y=w.length;z<Y;z++){let j=w[z],k=j.shadow;if(k===void 0){Ye("WebGLShadowMap:",j,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let se=k.getFrameExtents();s.multiply(se),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/se.x),s.x=r.x*se.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/se.y),s.y=r.y*se.y,k.mapSize.y=r.y));let $=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=$,k.map===null||D===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===ps){if(j.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new cn(s.x,s.y,{format:pi,type:Tn,minFilter:kt,magFilter:kt,generateMipmaps:!1}),k.map.texture.name=j.name+".shadowMap",k.map.depthTexture=new Jn(s.x,s.y,tn),k.map.depthTexture.name=j.name+".shadowMapDepth",k.map.depthTexture.format=Nn,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=At,k.map.depthTexture.magFilter=At}else j.isPointLight?(k.map=new xr(s.x),k.map.depthTexture=new Ws(s.x,wn)):(k.map=new cn(s.x,s.y),k.map.depthTexture=new Jn(s.x,s.y,wn)),k.map.depthTexture.name=j.name+".shadowMap",k.map.depthTexture.format=Nn,this.type===Ci?(k.map.depthTexture.compareFunction=$?$l:Jl,k.map.depthTexture.minFilter=kt,k.map.depthTexture.magFilter=kt):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=At,k.map.depthTexture.magFilter=At);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let le=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();j.isPointLight!==!0&&k.updateMatrices(j,x);let ve=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:x.layers;for(let Te=0;Te<le;Te++){let Ve=k.getCamera(Te);if(j.isPointLight){let ee=k.camera,me=k.matrix,Ae=j.distance||ee.far;Ae!==ee.far&&(ee.far=Ae,ee.updateProjectionMatrix()),gr.setFromMatrixPosition(j.matrixWorld),ee.position.copy(gr),dc.copy(ee.position),dc.add(a3[Te]),ee.up.copy(o3[Te]),ee.lookAt(dc),ee.updateMatrixWorld(),me.makeTranslation(-gr.x,-gr.y,-gr.z),Pu.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Pu,ee.coordinateSystem,ee.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,Te),i.clear();else{Te===0&&(i.setRenderTarget(k.map),i.clear());let ee=k.getViewport(Te);a.set(r.x*ee.x,r.y*ee.y,r.x*ee.z,r.y*ee.w),I.viewport(a)}n=k.getFrustum(Te),b(_,x,Ve,j,ve,this.type)}k.isPointLightShadow!==!0&&this.type===ps&&y(k,x),k.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(C,A,U)};function y(w,_){let x=e.update(S);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new cn(s.x,s.y,{format:pi,type:Tn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(_,null,x,u,S,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(_,null,x,f,S,null)}function T(w,_,x,C){let A=null,U=x.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(U!==void 0)A=U;else if(A=x.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let I=A.uuid,D=_.uuid,z=c[I];z===void 0&&(z={},c[I]=z);let Y=z[D];Y===void 0&&(Y=A.clone(),z[D]=Y,_.addEventListener("dispose",R)),A=Y}if(A.visible=_.visible,A.wireframe=_.wireframe,C===ps?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:d[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,x.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let I=i.properties.get(A);I.light=x}return A}function b(w,_,x,C,A,U){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&U===ps)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,w.matrixWorld);let z=e.update(w),Y=w.material;if(Array.isArray(Y)){let j=z.groups;for(let k=0,se=j.length;k<se;k++){let $=j[k],le=Y[$.materialIndex];if(le&&le.visible){let ve=T(w,le,C,U);w.onBeforeShadow(i,w,_,x,z,ve,$),i.renderBufferDirect(x,null,z,ve,w,$),w.onAfterShadow(i,w,_,x,z,ve,$)}}}else if(Y.visible){let j=T(w,Y,C,U);w.onBeforeShadow(i,w,_,x,z,j,null),i.renderBufferDirect(x,null,z,j,w,null),w.onAfterShadow(i,w,_,x,z,j,null)}}let D=w.children;for(let z=0,Y=D.length;z<Y;z++)b(D[z],_,x,C,A,U)}function R(w){w.target.removeEventListener("dispose",R);for(let x in c){let C=c[x],A=w.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function c3(i,e){function t(){let P=!1,te=new ct,ue=null,fe=new ct(0,0,0,0);return{setMask:function(X){ue!==X&&!P&&(i.colorMask(X,X,X,X),ue=X)},setLocked:function(X){P=X},setClear:function(X,ce,Pe,ae,Ge){Ge===!0&&(X*=ae,ce*=ae,Pe*=ae),te.set(X,ce,Pe,ae),fe.equals(te)===!1&&(i.clearColor(X,ce,Pe,ae),fe.copy(te))},reset:function(){P=!1,ue=null,fe.set(-1,0,0,0)}}}function n(){let P=!1,te=!1,ue=null,fe=null,X=null;return{setReversed:function(ce){if(te!==ce){let Pe=e.get("EXT_clip_control");ce?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),te=ce;let ae=X;X=null,this.setClear(ae)}},getReversed:function(){return te},setTest:function(ce){ce?W(i.DEPTH_TEST):ne(i.DEPTH_TEST)},setMask:function(ce){ue!==ce&&!P&&(i.depthMask(ce),ue=ce)},setFunc:function(ce){if(te&&(ce=nu[ce]),fe!==ce){switch(ce){case sa:i.depthFunc(i.NEVER);break;case ra:i.depthFunc(i.ALWAYS);break;case aa:i.depthFunc(i.LESS);break;case es:i.depthFunc(i.LEQUAL);break;case oa:i.depthFunc(i.EQUAL);break;case la:i.depthFunc(i.GEQUAL);break;case ca:i.depthFunc(i.GREATER);break;case ha:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}fe=ce}},setLocked:function(ce){P=ce},setClear:function(ce){X!==ce&&(X=ce,te&&(ce=1-ce),i.clearDepth(ce))},reset:function(){P=!1,ue=null,fe=null,X=null,te=!1}}}function s(){let P=!1,te=null,ue=null,fe=null,X=null,ce=null,Pe=null,ae=null,Ge=null;return{setTest:function(Ee){P||(Ee?W(i.STENCIL_TEST):ne(i.STENCIL_TEST))},setMask:function(Ee){te!==Ee&&!P&&(i.stencilMask(Ee),te=Ee)},setFunc:function(Ee,_e,et){(ue!==Ee||fe!==_e||X!==et)&&(i.stencilFunc(Ee,_e,et),ue=Ee,fe=_e,X=et)},setOp:function(Ee,_e,et){(ce!==Ee||Pe!==_e||ae!==et)&&(i.stencilOp(Ee,_e,et),ce=Ee,Pe=_e,ae=et)},setLocked:function(Ee){P=Ee},setClear:function(Ee){Ge!==Ee&&(i.clearStencil(Ee),Ge=Ee)},reset:function(){P=!1,te=null,ue=null,fe=null,X=null,ce=null,Pe=null,ae=null,Ge=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],S=null,p=!1,m=null,y=null,T=null,b=null,R=null,w=null,_=null,x=new $e(0,0,0),C=0,A=!1,U=null,I=null,D=null,z=null,Y=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,se=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec($)[1]),k=se>=1):$.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),k=se>=2);let le=null,ve={},Te=i.getParameter(i.SCISSOR_BOX),Ve=i.getParameter(i.VIEWPORT),ee=new ct().fromArray(Te),me=new ct().fromArray(Ve);function Ae(P,te,ue,fe){let X=new Uint8Array(4),ce=i.createTexture();i.bindTexture(P,ce),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pe=0;Pe<ue;Pe++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,fe,0,i.RGBA,i.UNSIGNED_BYTE,X):i.texImage2D(te+Pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,X);return ce}let Z={};Z[i.TEXTURE_2D]=Ae(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=Ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=Ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=Ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),W(i.DEPTH_TEST),a.setFunc(es),K(!1),Ue(Cl),W(i.CULL_FACE),V(Ii);function W(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function ne(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function Ce(P,te){return P===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===te&&u[i.READ_FRAMEBUFFER]===te?!1:(i.bindFramebuffer(i.FRAMEBUFFER,te),u[i.DRAW_FRAMEBUFFER]=te,u[i.READ_FRAMEBUFFER]=te,!0):u[P]===te?!1:(i.bindFramebuffer(P,te),u[P]=te,!0)}function Me(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),u[P]||null}function Ne(P,te){let ue=g,fe=!1;if(P){ue=f.get(te),ue===void 0&&(ue=[],f.set(te,ue));let X=P.textures;if(ue.length!==X.length||ue[0]!==i.COLOR_ATTACHMENT0){for(let ce=0,Pe=X.length;ce<Pe;ce++)ue[ce]=i.COLOR_ATTACHMENT0+ce;ue.length=X.length,fe=!0}}else ue[0]!==i.BACK&&(ue[0]=i.BACK,fe=!0);fe&&i.drawBuffers(ue)}function Xe(P){return S!==P?(i.useProgram(P),S=P,!0):!1}let G={[Pi]:i.FUNC_ADD,[wh]:i.FUNC_SUBTRACT,[Th]:i.FUNC_REVERSE_SUBTRACT};G[Ah]=i.MIN,G[Eh]=i.MAX;let J={[Rh]:i.ZERO,[Ch]:i.ONE,[Ih]:i.SRC_COLOR,[Ll]:i.SRC_ALPHA,[Fh]:i.SRC_ALPHA_SATURATE,[Nh]:i.DST_COLOR,[Lh]:i.DST_ALPHA,[Ph]:i.ONE_MINUS_SRC_COLOR,[Dl]:i.ONE_MINUS_SRC_ALPHA,[Uh]:i.ONE_MINUS_DST_COLOR,[Dh]:i.ONE_MINUS_DST_ALPHA,[Oh]:i.CONSTANT_COLOR,[Bh]:i.ONE_MINUS_CONSTANT_COLOR,[zh]:i.CONSTANT_ALPHA,[kh]:i.ONE_MINUS_CONSTANT_ALPHA};function V(P,te,ue,fe,X,ce,Pe,ae,Ge,Ee){if(P===Ii){p===!0&&(ne(i.BLEND),p=!1);return}if(p===!1&&(W(i.BLEND),p=!0),P!==bh){if(P!==m||Ee!==A){if((y!==Pi||R!==Pi)&&(i.blendEquation(i.FUNC_ADD),y=Pi,R=Pi),Ee)switch(P){case ms:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case or:i.blendFunc(i.ONE,i.ONE);break;case Il:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:We("WebGLState: Invalid blending: ",P);break}else switch(P){case ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case or:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Il:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pl:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",P);break}T=null,b=null,w=null,_=null,x.set(0,0,0),C=0,m=P,A=Ee}return}X=X||te,ce=ce||ue,Pe=Pe||fe,(te!==y||X!==R)&&(i.blendEquationSeparate(G[te],G[X]),y=te,R=X),(ue!==T||fe!==b||ce!==w||Pe!==_)&&(i.blendFuncSeparate(J[ue],J[fe],J[ce],J[Pe]),T=ue,b=fe,w=ce,_=Pe),(ae.equals(x)===!1||Ge!==C)&&(i.blendColor(ae.r,ae.g,ae.b,Ge),x.copy(ae),C=Ge),m=P,A=!1}function pe(P,te){P.side===Ht?ne(i.CULL_FACE):W(i.CULL_FACE);let ue=P.side===Gt;te&&(ue=!ue),K(ue),P.blending===ms&&P.transparent===!1?V(Ii):V(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let fe=P.stencilWrite;o.setTest(fe),fe&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),He(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?W(i.SAMPLE_ALPHA_TO_COVERAGE):ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function K(P){U!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),U=P)}function Ue(P){P!==yh?(W(i.CULL_FACE),P!==I&&(P===Cl?i.cullFace(i.BACK):P===Mh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ne(i.CULL_FACE),I=P}function Ie(P){P!==D&&(k&&i.lineWidth(P),D=P)}function He(P,te,ue){P?(W(i.POLYGON_OFFSET_FILL),(z!==te||Y!==ue)&&(z=te,Y=ue,a.getReversed()&&(te=-te,ue=-ue),i.polygonOffset(te,ue))):ne(i.POLYGON_OFFSET_FILL)}function Ze(P){P?W(i.SCISSOR_TEST):ne(i.SCISSOR_TEST)}function je(P){P===void 0&&(P=i.TEXTURE0+j-1),le!==P&&(i.activeTexture(P),le=P)}function N(P,te,ue){ue===void 0&&(le===null?ue=i.TEXTURE0+j-1:ue=le);let fe=ve[ue];fe===void 0&&(fe={type:void 0,texture:void 0},ve[ue]=fe),(fe.type!==P||fe.texture!==te)&&(le!==ue&&(i.activeTexture(ue),le=ue),i.bindTexture(P,te||Z[P]),fe.type=P,fe.texture=te)}function vt(){let P=ve[le];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Qe(){try{i.compressedTexImage2D(...arguments)}catch(P){We("WebGLState:",P)}}function dt(){try{i.compressedTexImage3D(...arguments)}catch(P){We("WebGLState:",P)}}function ge(){try{i.texSubImage2D(...arguments)}catch(P){We("WebGLState:",P)}}function yt(){try{i.texSubImage3D(...arguments)}catch(P){We("WebGLState:",P)}}function ze(){try{i.compressedTexSubImage2D(...arguments)}catch(P){We("WebGLState:",P)}}function qe(){try{i.compressedTexSubImage3D(...arguments)}catch(P){We("WebGLState:",P)}}function E(){try{i.texStorage2D(...arguments)}catch(P){We("WebGLState:",P)}}function v(){try{i.texStorage3D(...arguments)}catch(P){We("WebGLState:",P)}}function B(){try{i.texImage2D(...arguments)}catch(P){We("WebGLState:",P)}}function de(){try{i.texImage3D(...arguments)}catch(P){We("WebGLState:",P)}}function oe(P){return d[P]!==void 0?d[P]:i.getParameter(P)}function xe(P,te){d[P]!==te&&(i.pixelStorei(P,te),d[P]=te)}function ye(P){ee.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),ee.copy(P))}function re(P){me.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),me.copy(P))}function ie(P,te){let ue=c.get(te);ue===void 0&&(ue=new WeakMap,c.set(te,ue));let fe=ue.get(P);fe===void 0&&(fe=i.getUniformBlockIndex(te,P.name),i.uniformBlockBinding(te,fe,fe),ue.set(P,fe))}function Se(P,te,ue){let X=c.get(te).get(P);l[X]!==ue&&(i.bindBufferBase(i.UNIFORM_BUFFER,X,ue),l[X]=ue)}function De(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},le=null,ve={},u={},l={},f=new WeakMap,g=[],S=null,p=!1,m=null,y=null,T=null,b=null,R=null,w=null,_=null,x=new $e(0,0,0),C=0,A=!1,U=null,I=null,D=null,z=null,Y=null,ee.set(0,0,i.canvas.width,i.canvas.height),me.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:W,disable:ne,bindFramebuffer:Ce,getBoundFramebuffer:Me,drawBuffers:Ne,useProgram:Xe,setBlending:V,setMaterial:pe,setFlipSided:K,setCullFace:Ue,setLineWidth:Ie,setPolygonOffset:He,setScissorTest:Ze,activeTexture:je,bindTexture:N,unbindTexture:vt,compressedTexImage2D:Qe,compressedTexImage3D:dt,texImage2D:B,texImage3D:de,pixelStorei:xe,getParameter:oe,updateUBOMapping:ie,uniformBlockBinding:Se,texStorage2D:E,texStorage3D:v,texSubImage2D:ge,texSubImage3D:yt,compressedTexSubImage2D:ze,compressedTexSubImage3D:qe,scissor:ye,viewport:re,reset:De}}function h3(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new he,h=new WeakMap,d=new Set,u,f=new WeakMap,g=new Set,S=new FinalizationRegistry(E=>g.delete(E)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,v){return p?new OffscreenCanvas(E,v):ns("canvas")}function y(E,v,B){let de=1,oe=qe(E);if((oe.width>B||oe.height>B)&&(de=B/Math.max(oe.width,oe.height)),de<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let xe=Math.floor(de*oe.width),ye=Math.floor(de*oe.height);u===void 0&&(u=m(xe,ye));let re=v?m(xe,ye):u;return re.width=xe,re.height=ye,re.getContext("2d").drawImage(E,0,0,xe,ye),Ye("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+xe+"x"+ye+")."),re}else return"data"in E&&Ye("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),E;return E}function T(E){return E.type===tn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function b(E){i.generateMipmap(E)}function R(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(E,v,B,de,oe,xe=!1){if(E!==null){if(i[E]!==void 0)return i[E];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ye;de&&(ye=e.get("EXT_texture_norm16"),ye||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let re=v;if(v===i.RED&&(B===i.FLOAT&&(re=i.R32F),B===i.HALF_FLOAT&&(re=i.R16F),B===i.UNSIGNED_BYTE&&(re=i.R8),B===i.UNSIGNED_SHORT&&ye&&(re=ye.R16_EXT),B===i.SHORT&&ye&&(re=ye.R16_SNORM_EXT)),v===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(re=i.R8UI),B===i.UNSIGNED_SHORT&&(re=i.R16UI),B===i.UNSIGNED_INT&&(re=i.R32UI),B===i.BYTE&&(re=i.R8I),B===i.SHORT&&(re=i.R16I),B===i.INT&&(re=i.R32I)),v===i.RG&&(B===i.FLOAT&&(re=i.RG32F),B===i.HALF_FLOAT&&(re=i.RG16F),B===i.UNSIGNED_BYTE&&(re=i.RG8),B===i.UNSIGNED_SHORT&&ye&&(re=ye.RG16_EXT),B===i.SHORT&&ye&&(re=ye.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(re=i.RG8UI),B===i.UNSIGNED_SHORT&&(re=i.RG16UI),B===i.UNSIGNED_INT&&(re=i.RG32UI),B===i.BYTE&&(re=i.RG8I),B===i.SHORT&&(re=i.RG16I),B===i.INT&&(re=i.RG32I)),v===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(re=i.RGB8UI),B===i.UNSIGNED_SHORT&&(re=i.RGB16UI),B===i.UNSIGNED_INT&&(re=i.RGB32UI),B===i.BYTE&&(re=i.RGB8I),B===i.SHORT&&(re=i.RGB16I),B===i.INT&&(re=i.RGB32I)),v===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(re=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(re=i.RGBA16UI),B===i.UNSIGNED_INT&&(re=i.RGBA32UI),B===i.BYTE&&(re=i.RGBA8I),B===i.SHORT&&(re=i.RGBA16I),B===i.INT&&(re=i.RGBA32I)),v===i.RGB&&(B===i.UNSIGNED_SHORT&&ye&&(re=ye.RGB16_EXT),B===i.SHORT&&ye&&(re=ye.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(re=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(re=i.R11F_G11F_B10F)),v===i.RGBA){let ie=xe?Fs:st.getTransfer(oe);B===i.FLOAT&&(re=i.RGBA32F),B===i.HALF_FLOAT&&(re=i.RGBA16F),B===i.UNSIGNED_BYTE&&(re=ie===mt?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&ye&&(re=ye.RGBA16_EXT),B===i.SHORT&&ye&&(re=ye.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(re=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(re=i.RGB5_A1)}return(re===i.R16F||re===i.R32F||re===i.RG16F||re===i.RG32F||re===i.RGBA16F||re===i.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function _(E,v){let B;return E?v===null||v===wn||v===Di?B=i.DEPTH24_STENCIL8:v===tn?B=i.DEPTH32F_STENCIL8:v===gs&&(B=i.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===wn||v===Di?B=i.DEPTH_COMPONENT24:v===tn?B=i.DEPTH_COMPONENT32F:v===gs&&(B=i.DEPTH_COMPONENT16),B}function x(E,v){return T(E)===!0||E.isFramebufferTexture&&E.minFilter!==At&&E.minFilter!==kt?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function C(E){let v=new WeakRef(E);n.get(E).__ref=v,g.add(v),S.register(E,v,v)}function A(E){let v=n.get(E).__ref;v!==void 0&&(g.delete(v),S.unregister(v))}function U(E){D(E.target)}function I(E){z(E.target)}function D(E){E.removeEventListener("dispose",U),A(E),j(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&d.delete(E)}function z(E){E.removeEventListener("dispose",I),A(E),se(E)}function Y(){for(let E of g){let v=E.deref();v!==void 0&&(v.isRenderTarget===!0?z(v):D(v))}g.clear(),d.clear()}function j(E){let v=n.get(E);if(v.__webglInit===void 0)return;let B=E.source,de=f.get(B);if(de){let oe=de[v.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&k(E),Object.keys(de).length===0&&f.delete(B)}n.remove(E)}function k(E){let v=n.get(E);i.deleteTexture(v.__webglTexture);let B=E.source,de=f.get(B);delete de[v.__cacheKey],a.memory.textures--}function se(E){let v=n.get(E);v.__depthDisposeCallback&&v.__depthDisposeCallback();let B=E.depthTexture;if(B&&B.renderTarget===E&&D(B),E.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(v.__webglFramebuffer[oe]))for(let xe=0;xe<v.__webglFramebuffer[oe].length;xe++)i.deleteFramebuffer(v.__webglFramebuffer[oe][xe]);else i.deleteFramebuffer(v.__webglFramebuffer[oe]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[oe])}else{if(Array.isArray(v.__webglFramebuffer))for(let oe=0;oe<v.__webglFramebuffer.length;oe++)i.deleteFramebuffer(v.__webglFramebuffer[oe]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let oe=0;oe<v.__webglColorRenderbuffer.length;oe++)v.__webglColorRenderbuffer[oe]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[oe]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let de=E.textures;for(let oe=0,xe=de.length;oe<xe;oe++){let ye=n.get(de[oe]);ye.__webglTexture&&(i.deleteTexture(ye.__webglTexture),a.memory.textures--),n.remove(de[oe])}n.remove(E)}let $=0;function le(){$=0}function ve(){return $}function Te(E){$=E}function Ve(){let E=$;return E>=s.maxTextures&&Ye("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,E}function ee(E){let v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.mipmapsAutoUpdate),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function me(E,v){let B=n.get(E);if(E.isVideoTexture&&yt(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&B.__version!==E.version){let de=E.image;if(de===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{V(B,E,v);return}}else E.isExternalTexture&&(B.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+v)}function Ae(E,v){let B=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){V(B,E,v);return}else E.isExternalTexture&&(B.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+v)}function Z(E,v){let B=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){V(B,E,v);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+v)}function W(E,v){let B=n.get(E);if(E.version>0&&B.__version!==E.version){pe(B,E,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+v)}let ne={[ua]:i.REPEAT,[Pn]:i.CLAMP_TO_EDGE,[da]:i.MIRRORED_REPEAT},Ce={[At]:i.NEAREST,[Xa]:i.NEAREST_MIPMAP_NEAREST,[Gl]:i.NEAREST_MIPMAP_LINEAR,[kt]:i.LINEAR,[Hh]:i.LINEAR_MIPMAP_NEAREST,[Li]:i.LINEAR_MIPMAP_LINEAR},Me={[Yh]:i.NEVER,[Kl]:i.ALWAYS,[Zh]:i.LESS,[Jl]:i.LEQUAL,[Jh]:i.EQUAL,[$l]:i.GEQUAL,[$h]:i.GREATER,[Kh]:i.NOTEQUAL};function Ne(E,v){let B=v.magFilter,de=v.minFilter;if(v.type===tn&&v.format!==Nn&&v.format!==Bn&&e.has("OES_texture_float_linear")===!1&&((B!==At||de!==At&&de!==Xa)&&Ln("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=At,de=de!==At&&de!==kt&&v.mipmaps.length>0?Xa:At),i.texParameteri(E,i.TEXTURE_WRAP_S,ne[v.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,ne[v.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,ne[v.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,Ce[B]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,Ce[de]),v.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Me[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===At||v.minFilter!==Gl&&v.minFilter!==Li||v.type===tn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let oe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,oe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Xe(E,v){let B=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",U),C(v));let de=v.source,oe=f.get(de);oe===void 0&&(oe={},f.set(de,oe));let xe=ee(v);if(xe!==E.__cacheKey){oe[xe]===void 0&&(oe[xe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),oe[xe].usedTimes++;let ye=oe[E.__cacheKey];ye!==void 0&&(oe[E.__cacheKey].usedTimes--,ye.usedTimes===0&&k(v)),E.__cacheKey=xe,E.__webglTexture=oe[xe].texture}return B}function G(E,v,B){return Math.floor(Math.floor(E/B)/v)}function J(E,v,B,de){let xe=E.updateRanges;if(xe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,B,de,v.data);else{xe.sort((De,P)=>De.start-P.start);let ye=0;for(let De=1;De<xe.length;De++){let P=xe[ye],te=xe[De],ue=P.start+P.count,fe=G(te.start,v.width,4),X=G(P.start,v.width,4);te.start<=ue+1&&fe===X&&G(te.start+te.count-1,v.width,4)===fe?P.count=Math.max(P.count,te.start+te.count-P.start):(++ye,xe[ye]=te)}xe.length=ye+1;let re=t.getParameter(i.UNPACK_ROW_LENGTH),ie=t.getParameter(i.UNPACK_SKIP_PIXELS),Se=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let De=0,P=xe.length;De<P;De++){let te=xe[De],ue=Math.floor(te.start/4),fe=Math.ceil(te.count/4),X=ue%v.width,ce=Math.floor(ue/v.width),Pe=fe,ae=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,X),t.pixelStorei(i.UNPACK_SKIP_ROWS,ce),t.texSubImage2D(i.TEXTURE_2D,0,X,ce,Pe,ae,B,de,v.data)}E.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,re),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,Se)}}function V(E,v,B){let de=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(de=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(de=i.TEXTURE_3D);let oe=Xe(E,v),xe=v.source;t.bindTexture(de,E.__webglTexture,i.TEXTURE0+B);let ye=n.get(xe);if(xe.version!==ye.__version||oe===!0){if(t.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let ae=st.getPrimaries(st.workingColorSpace),Ge=v.colorSpace===jn?null:st.getPrimaries(v.colorSpace),Ee=v.colorSpace===jn||ae===Ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let ie=y(v.image,!1,s.maxTextureSize);ie=ze(v,ie);let Se=r.convert(v.format,v.colorSpace),De=r.convert(v.type),P=w(v.internalFormat,Se,De,v.normalized,v.colorSpace,v.isVideoTexture);Ne(de,v);let te,ue=v.mipmaps,fe=v.isVideoTexture!==!0,X=ye.__version===void 0||oe===!0,ce=xe.dataReady,Pe=x(v,ie);if(v.isDepthTexture)P=_(v.format===Bn,v.type),X&&(fe?t.texStorage2D(i.TEXTURE_2D,1,P,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,P,ie.width,ie.height,0,Se,De,null));else if(v.isDataTexture)if(ue.length>0){fe&&X&&t.texStorage2D(i.TEXTURE_2D,Pe,P,ue[0].width,ue[0].height);for(let ae=0,Ge=ue.length;ae<Ge;ae++)te=ue[ae],fe?ce&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,te.width,te.height,Se,De,te.data):t.texImage2D(i.TEXTURE_2D,ae,P,te.width,te.height,0,Se,De,te.data);v.generateMipmaps=!1}else fe?(X&&t.texStorage2D(i.TEXTURE_2D,Pe,P,ie.width,ie.height),ce&&J(v,ie,Se,De)):t.texImage2D(i.TEXTURE_2D,0,P,ie.width,ie.height,0,Se,De,ie.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){fe&&X&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,P,ue[0].width,ue[0].height,ie.depth);for(let ae=0,Ge=ue.length;ae<Ge;ae++)if(te=ue[ae],v.format!==An)if(Se!==null)if(fe){if(ce)if(v.layerUpdates.size>0){let Ee=rc(te.width,te.height,v.format,v.type);for(let _e of v.layerUpdates){let et=te.data.subarray(_e*Ee/te.data.BYTES_PER_ELEMENT,(_e+1)*Ee/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,_e,te.width,te.height,1,Se,et)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,te.width,te.height,ie.depth,Se,te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,P,te.width,te.height,ie.depth,0,te.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,te.width,te.height,ie.depth,Se,De,te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,P,te.width,te.height,ie.depth,0,Se,De,te.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{fe&&X&&t.texStorage2D(i.TEXTURE_2D,Pe,P,ue[0].width,ue[0].height);for(let ae=0,Ge=ue.length;ae<Ge;ae++)te=ue[ae],v.format!==An?Se!==null?fe?ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,te.width,te.height,Se,te.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,P,te.width,te.height,0,te.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?ce&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,te.width,te.height,Se,De,te.data):t.texImage2D(i.TEXTURE_2D,ae,P,te.width,te.height,0,Se,De,te.data)}else if(v.isDataArrayTexture)if(fe){if(X&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,P,ie.width,ie.height,ie.depth),ce)if(v.layerUpdates.size>0){let ae=rc(ie.width,ie.height,v.format,v.type);for(let Ge of v.layerUpdates){let Ee=ie.data.subarray(Ge*ae/ie.data.BYTES_PER_ELEMENT,(Ge+1)*ae/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ge,ie.width,ie.height,1,Se,De,Ee)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,Se,De,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,P,ie.width,ie.height,ie.depth,0,Se,De,ie.data);else if(v.isData3DTexture)fe?(X&&t.texStorage3D(i.TEXTURE_3D,Pe,P,ie.width,ie.height,ie.depth),ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,Se,De,ie.data)):t.texImage3D(i.TEXTURE_3D,0,P,ie.width,ie.height,ie.depth,0,Se,De,ie.data);else if(v.isFramebufferTexture){if(X)if(fe)t.texStorage2D(i.TEXTURE_2D,Pe,P,ie.width,ie.height);else{let ae=ie.width,Ge=ie.height;for(let Ee=0;Ee<Pe;Ee++)t.texImage2D(i.TEXTURE_2D,Ee,P,ae,Ge,0,Se,De,null),ae>>=1,Ge>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ae=i.canvas;if(ae.getAttribute("content")!=="drawable"&&ae.setAttribute("content","drawable"),ie.hasAttribute("drawable")||ie.setAttribute("drawable",""),ie.parentNode!==ae){ae.appendChild(ie),d.add(v),ae.onpaint=et=>{let Ct=et.changedElements;for(let gn of d)Ct.includes(gn.image)&&(gn.needsUpdate=!0)},ae.requestPaint();return}let Ge;try{Ge=ae.getElementImageDefaultSize(ie)}catch(et){if(et.name!=="InvalidStateError")throw et;ae.requestPaint();return}let Ee=Math.ceil(Ge.width),_e=Math.ceil(Ge.height);if(Ee===0||_e===0)return;(X||E.__width!==Ee||E.__height!==_e)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ee,_e,0,i.RGBA,i.UNSIGNED_BYTE,null),E.__width=Ee,E.__height=_e),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ie,{width:Ee,height:_e}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ue.length>0){if(fe&&X){let ae=qe(ue[0]);t.texStorage2D(i.TEXTURE_2D,Pe,P,ae.width,ae.height)}for(let ae=0,Ge=ue.length;ae<Ge;ae++)te=ue[ae],fe?ce&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Se,De,te):t.texImage2D(i.TEXTURE_2D,ae,P,Se,De,te);v.generateMipmaps=!1}else if(fe){if(X){let ae=qe(ie);t.texStorage2D(i.TEXTURE_2D,Pe,P,ae.width,ae.height)}ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,De,ie)}else t.texImage2D(i.TEXTURE_2D,0,P,Se,De,ie);T(v)&&v.mipmapsAutoUpdate===!0&&b(de),ye.__version=xe.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function pe(E,v,B){if(v.image.length!==6)return;let de=Xe(E,v),oe=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+B);let xe=n.get(oe);if(oe.version!==xe.__version||de===!0){t.activeTexture(i.TEXTURE0+B);let ye=st.getPrimaries(st.workingColorSpace),re=v.colorSpace===jn?null:st.getPrimaries(v.colorSpace),ie=v.colorSpace===jn||ye===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let Se=v.isCompressedTexture||v.image[0].isCompressedTexture,De=v.image[0]&&v.image[0].isDataTexture,P=[];for(let _e=0;_e<6;_e++)!Se&&!De?P[_e]=y(v.image[_e],!0,s.maxCubemapSize):P[_e]=De?v.image[_e].image:v.image[_e],P[_e]=ze(v,P[_e]);let te=P[0],ue=r.convert(v.format,v.colorSpace),fe=r.convert(v.type),X=w(v.internalFormat,ue,fe,v.normalized,v.colorSpace),ce=v.isVideoTexture!==!0,Pe=xe.__version===void 0||de===!0,ae=oe.dataReady,Ge=x(v,te);Ne(i.TEXTURE_CUBE_MAP,v);let Ee;if(v.isDepthTexture){if(X=_(v.format===Bn,v.type),Pe)if(ce)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,X,te.width,te.height);else for(let _e=0;_e<6;_e++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,X,te.width,te.height,0,ue,fe,null)}else if(Se){ce&&Pe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ge,X,te.width,te.height);for(let _e=0;_e<6;_e++){Ee=P[_e].mipmaps;for(let et=0;et<Ee.length;et++){let Ct=Ee[et];v.format!==An?ue!==null?ce?ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,et,0,0,Ct.width,Ct.height,ue,Ct.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,et,X,Ct.width,Ct.height,0,Ct.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ce?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,et,0,0,Ct.width,Ct.height,ue,fe,Ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,et,X,Ct.width,Ct.height,0,ue,fe,Ct.data)}}}else{if(Ee=v.mipmaps,ce&&Pe){Ee.length>0&&Ge++;let _e=qe(P[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ge,X,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(De){ce?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,P[_e].width,P[_e].height,ue,fe,P[_e].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,X,P[_e].width,P[_e].height,0,ue,fe,P[_e].data);for(let et=0;et<Ee.length;et++){let gn=Ee[et].image[_e].image;ce?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,et+1,0,0,gn.width,gn.height,ue,fe,gn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,et+1,X,gn.width,gn.height,0,ue,fe,gn.data)}}else{ce?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,ue,fe,P[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,X,ue,fe,P[_e]);for(let et=0;et<Ee.length;et++){let Ct=Ee[et];ce?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,et+1,0,0,ue,fe,Ct.image[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,et+1,X,ue,fe,Ct.image[_e])}}}T(v)&&v.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),xe.__version=oe.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function K(E,v,B,de,oe,xe){let ye=r.convert(B.format,B.colorSpace),re=r.convert(B.type),ie=w(B.internalFormat,ye,re,B.normalized,B.colorSpace),Se=n.get(v),De=n.get(B);if(De.__renderTarget=v,!Se.__hasExternalTextures){let P=Math.max(1,v.width>>xe),te=Math.max(1,v.height>>xe);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,xe,ie,P,te,v.depth,0,ye,re,null):t.texImage2D(oe,xe,ie,P,te,0,ye,re,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),ge(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,oe,De.__webglTexture,0,dt(v)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,de,oe,De.__webglTexture,xe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ue(E,v,B){if(i.bindRenderbuffer(i.RENDERBUFFER,E),v.depthBuffer){let de=v.depthTexture,oe=de&&de.isDepthTexture?de.type:null,xe=_(v.stencilBuffer,oe),ye=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ge(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt(v),xe,v.width,v.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt(v),xe,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,xe,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,E)}else{let de=v.textures;for(let oe=0;oe<de.length;oe++){let xe=de[oe],ye=r.convert(xe.format,xe.colorSpace),re=r.convert(xe.type),ie=w(xe.internalFormat,ye,re,xe.normalized,xe.colorSpace);ge(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt(v),ie,v.width,v.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt(v),ie,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ie,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ie(E,v,B){let de=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let oe=n.get(v.depthTexture);oe.__renderTarget=v;let xe=de?v.depthTexture.image[0]:v.depthTexture.image;(!oe.__webglTexture||xe.width!==v.width||xe.height!==v.height)&&(xe.width=v.width,xe.height=v.height,v.depthTexture.needsUpdate=!0),de?W(v.depthTexture,0):me(v.depthTexture,0);let ye=oe.__webglTexture,re=dt(v),ie=de?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,Se=v.depthTexture.format===Bn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Nn)ge(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,ie,ye,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,Se,ie,ye,0);else if(v.depthTexture.format===Bn)ge(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,ie,ye,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,Se,ie,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function He(E){let v=n.get(E),B=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){let de=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),de){let oe=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,de.removeEventListener("dispose",oe)};de.addEventListener("dispose",oe),v.__depthDisposeCallback=oe}v.__boundDepthTexture=de}if(E.depthTexture&&!v.__autoAllocateDepthBuffer)if(B)for(let de=0;de<6;de++)Ie(v.__webglFramebuffer[de],E,de);else E.texture.mipmaps.length>0?Ie(v.__webglFramebuffer[0],E,0):Ie(v.__webglFramebuffer,E,0);else if(B){v.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[de]),v.__webglDepthbuffer[de]===void 0)v.__webglDepthbuffer[de]=i.createRenderbuffer(),Ue(v.__webglDepthbuffer[de],E,!1);else{let oe=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=v.__webglDepthbuffer[de];i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,xe)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Ue(v.__webglDepthbuffer,E,!1);else{let oe=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,xe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ze(E,v,B){let de=n.get(E);v!==void 0&&K(de.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&He(E)}function je(E){let v=E.texture,B=n.get(E),de=n.get(v);E.addEventListener("dispose",I),C(E);let oe=E.textures,xe=E.isWebGLCubeRenderTarget===!0,ye=oe.length>1;if(ye||(de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture()),de.__version=v.version,a.memory.textures++),xe){B.__webglFramebuffer=[];for(let re=0;re<6;re++)if(v.mipmaps.length>0){B.__webglFramebuffer[re]=[];for(let ie=0;ie<v.mipmaps.length;ie++)B.__webglFramebuffer[re][ie]=i.createFramebuffer()}else B.__webglFramebuffer[re]=i.createFramebuffer()}else{if(v.mipmaps.length>0){B.__webglFramebuffer=[];for(let re=0;re<v.mipmaps.length;re++)B.__webglFramebuffer[re]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(ye)for(let re=0,ie=oe.length;re<ie;re++){let Se=n.get(oe[re]);Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&ge(E)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let re=0;re<oe.length;re++){let ie=oe[re];B.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[re]);let Se=r.convert(ie.format,ie.colorSpace),De=r.convert(ie.type),P=w(ie.internalFormat,Se,De,ie.normalized,ie.colorSpace,E.isXRRenderTarget===!0),te=dt(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,te,P,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,B.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Ue(B.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xe){t.bindTexture(i.TEXTURE_CUBE_MAP,de.__webglTexture),Ne(i.TEXTURE_CUBE_MAP,v);for(let re=0;re<6;re++)if(v.mipmaps.length>0)for(let ie=0;ie<v.mipmaps.length;ie++)K(B.__webglFramebuffer[re][ie],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ie);else K(B.__webglFramebuffer[re],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);T(v)?b(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(ye){for(let re=0,ie=oe.length;re<ie;re++){let Se=oe[re],De=n.get(Se),P=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(P=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(P,De.__webglTexture),Ne(P,Se),K(B.__webglFramebuffer,E,Se,i.COLOR_ATTACHMENT0+re,P,0),T(Se)&&b(P)}t.unbindTexture()}else{let re=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(re=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,de.__webglTexture),Ne(re,v),v.mipmaps.length>0)for(let ie=0;ie<v.mipmaps.length;ie++)K(B.__webglFramebuffer[ie],E,v,i.COLOR_ATTACHMENT0,re,ie);else K(B.__webglFramebuffer,E,v,i.COLOR_ATTACHMENT0,re,0);T(v)?b(re):v.mipmaps.length>0&&i.texParameteri(re,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&He(E)}function N(E){let v=E.textures;for(let B=0,de=v.length;B<de;B++){let oe=v[B];if(T(oe)&&oe.mipmapsAutoUpdate===!0){let xe=R(E),ye=n.get(oe).__webglTexture;t.bindTexture(xe,ye),b(xe),t.unbindTexture()}}}let vt=[];function Qe(E){if(E.samples>0){if(ge(E)===!1){let v=E.textures,B=E.width,de=E.height,oe=i.COLOR_BUFFER_BIT,xe=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=n.get(E),re=v.length>1;if(re)for(let Se=0;Se<v.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let Se=0;Se<v.length;Se++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ye.__webglColorRenderbuffer[Se]);let De=n.get(v[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,De,0)}i.blitFramebuffer(0,0,B,de,0,0,B,de,oe,i.NEAREST),l===!0&&(vt.length=0,vt.push(i.COLOR_ATTACHMENT0+Se),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&vt.push(xe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,vt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let Se=0;Se<v.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,ye.__webglColorRenderbuffer[Se]);let De=n.get(v[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,De,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let v=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function dt(E){return Math.min(s.maxSamples,E.samples)}function ge(E){let v=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function yt(E){let v=a.render.frame;h.get(E)!==v&&(h.set(E,v),E.update())}function ze(E,v){let B=E.colorSpace,de=E.format,oe=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||B!==Ti&&B!==jn&&(st.getTransfer(B)===mt?(de!==An||oe!==sn)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",B)),v}function qe(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=Ve,this.resetTextureUnits=le,this.getTextureUnits=ve,this.setTextureUnits=Te,this.setTexture2D=me,this.setTexture2DArray=Ae,this.setTexture3D=Z,this.setTextureCube=W,this.rebindTextures=Ze,this.setupRenderTarget=je,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=K,this.useMultisampledRTT=ge,this.dispose=Y}function u3(i,e){function t(n,s=jn){let r,a=st.getTransfer(s);if(n===sn)return i.UNSIGNED_BYTE;if(n===Ya)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Za)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ql)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hl)return i.BYTE;if(n===Wl)return i.SHORT;if(n===gs)return i.UNSIGNED_SHORT;if(n===qa)return i.INT;if(n===wn)return i.UNSIGNED_INT;if(n===tn)return i.FLOAT;if(n===Tn)return i.HALF_FLOAT;if(n===Yl)return i.ALPHA;if(n===Zl)return i.RGB;if(n===An)return i.RGBA;if(n===Nn)return i.DEPTH_COMPONENT;if(n===Bn)return i.DEPTH_STENCIL;if(n===Ja)return i.RED;if(n===$a)return i.RED_INTEGER;if(n===pi)return i.RG;if(n===Ka)return i.RG_INTEGER;if(n===Qa)return i.RGBA_INTEGER;if(n===hr||n===ur||n===dr||n===fr)if(a===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===hr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===hr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ja||n===eo||n===to||n===no)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ja)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===eo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===to)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===no)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===io||n===so||n===ro||n===ao||n===oo||n===pr||n===lo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===io||n===so)return a===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ro)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ao)return r.COMPRESSED_R11_EAC;if(n===oo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===pr)return r.COMPRESSED_RG11_EAC;if(n===lo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===co||n===ho||n===uo||n===fo||n===po||n===mo||n===go||n===_o||n===xo||n===vo||n===yo||n===Mo||n===So||n===bo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===co)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ho)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===po)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===go)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_o)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Mo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===So)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wo||n===To||n===Ao)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===wo)return a===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===To)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ao)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Eo||n===Ro||n===mr||n===Co)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Eo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ro)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===mr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Co)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Di?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var d3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,f3=`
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

}`,yc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Xs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ot({vertexShader:d3,fragmentShader:f3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _t(new js(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mc=class extends Un{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,S=typeof XRWebGLBinding<"u",p=new yc,m={},y=t.getContextAttributes(),T=null,b=null,R=[],w=[],_=new he,x=null,C=null,A=new Kt;A.viewport=new ct;let U=new Kt;U.viewport=new ct;let I=[A,U],D=new Ga,z=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let me=R[ee];return me===void 0&&(me=new rs,R[ee]=me),me.getTargetRaySpace()},this.getControllerGrip=function(ee){let me=R[ee];return me===void 0&&(me=new rs,R[ee]=me),me.getGripSpace()},this.getHand=function(ee){let me=R[ee];return me===void 0&&(me=new rs,R[ee]=me),me.getHandSpace()};function j(ee){let me=w.indexOf(ee.inputSource);if(me===-1)return;let Ae=R[me];Ae!==void 0&&(Ae.update(ee.inputSource,ee.frame,c||a),Ae.dispatchEvent({type:ee.type,data:ee.inputSource}))}function k(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",se);for(let ee=0;ee<R.length;ee++){let me=w[ee];me!==null&&(w[ee]=null,R[ee].disconnect(me))}z=null,Y=null,p.reset();for(let ee in m)delete m[ee];if(e.setRenderTarget(T),f=null,u=null,d=null,s=null,b=null,Ve.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(_.width,_.height,!1),C!==null){let ee=C.camera;ee.fov=C.fov,ee.zoom=C.zoom,ee.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,n.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){o=ee,n.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&S&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",k),s.addEventListener("inputsourceschange",se),y.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(_),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,Z=null,W=null;y.depth&&(W=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=y.stencil?Bn:Nn,Z=y.stencil?Di:wn);let ne={colorFormat:t.RGBA8,depthFormat:W,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(ne),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new cn(u.textureWidth,u.textureHeight,{format:An,type:sn,depthTexture:new Jn(u.textureWidth,u.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ae={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ae),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new cn(f.framebufferWidth,f.framebufferHeight,{format:An,type:sn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ve.setContext(s),Ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function se(ee){for(let me=0;me<ee.removed.length;me++){let Ae=ee.removed[me],Z=w.indexOf(Ae);Z>=0&&(w[Z]=null,R[Z].disconnect(Ae))}for(let me=0;me<ee.added.length;me++){let Ae=ee.added[me],Z=w.indexOf(Ae);if(Z===-1){for(let ne=0;ne<R.length;ne++)if(ne>=w.length){w.push(Ae),Z=ne;break}else if(w[ne]===null){w[ne]=Ae,Z=ne;break}if(Z===-1)break}let W=R[Z];W&&W.connect(Ae)}}function $(ee,me){me===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(me.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let me=ee.near,Ae=ee.far;p.texture!==null&&(p.depthNear>0&&(me=p.depthNear),p.depthFar>0&&(Ae=p.depthFar)),D.near=U.near=A.near=me,D.far=U.far=A.far=Ae,(z!==D.near||Y!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),z=D.near,Y=D.far),D.layers.mask=ee.layers.mask|6,A.layers.mask=D.layers.mask&-5,U.layers.mask=D.layers.mask&-3;let Z=ee.parent,W=D.cameras;$(D,Z);for(let ne=0;ne<W.length;ne++)$(W[ne],Z);D.projectionMatrix.copy(A.projectionMatrix),D.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&ee.isPerspectiveCamera&&(C={camera:ee,fov:ee.fov,zoom:ee.zoom}),le(ee,D,Z)};function le(ee,me,Ae){Ae===null?ee.matrix.copy(me.matrixWorld):(ee.matrix.copy(Ae.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(me.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(me.projectionMatrix),ee.projectionMatrixInverse.copy(me.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=pa*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(ee){l=ee,u!==null&&(u.fixedFoveation=ee),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ee)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(ee){return m[ee]};let ve=null;function Te(ee,me){if(h=me.getViewerPose(c||a),g=me,h!==null){let Ae=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let Z=!1;Ae.length!==D.cameras.length&&(D.cameras.length=0,Z=!0);for(let Me=0;Me<Ae.length;Me++){let Ne=Ae[Me],Xe=null;if(f!==null)Xe=f.getViewport(Ne);else{let J=d.getViewSubImage(u,Ne);Xe=J.viewport,Me===0&&(e.setRenderTargetTextures(b,J.colorTexture,J.depthStencilTexture),e.setRenderTarget(b))}let G=I[Me];G===void 0&&(G=new Kt,G.layers.enable(Me),G.viewport=new ct,I[Me]=G),G.matrix.fromArray(Ne.transform.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale),G.projectionMatrix.fromArray(Ne.projectionMatrix),G.projectionMatrixInverse.copy(G.projectionMatrix).invert(),G.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),Me===0&&(D.matrix.copy(G.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Z===!0&&D.cameras.push(G)}let W=s.enabledFeatures;if(W&&W.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){d=n.getBinding();let Me=d.getDepthInformation(Ae[0]);Me&&Me.isValid&&Me.texture&&p.init(Me,s.renderState)}if(W&&W.includes("camera-access")&&S){e.state.unbindTexture(),d=n.getBinding();for(let Me=0;Me<Ae.length;Me++){let Ne=Ae[Me].camera;if(Ne){let Xe=m[Ne];Xe||(Xe=new Xs,m[Ne]=Xe);let G=d.getCameraImage(Ne);Xe.sourceTexture=G}}}}for(let Ae=0;Ae<R.length;Ae++){let Z=w[Ae],W=R[Ae];Z!==null&&W!==void 0&&W.update(Z,me,c||a)}ve&&ve(ee,me),me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:me}),g=null}let Ve=new Lu;Ve.setAnimationLoop(Te),this.setAnimationLoop=function(ee){ve=ee},this.dispose=function(){}}},p3=new lt,Gu=new Ke;Gu.set(-1,0,0,0,1,0,0,0,1);function m3(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,nc(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,y,T,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,b)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),S(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,y,T):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Gt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Gt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=e.get(m),T=y.envMap,b=y.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(p3.makeRotationFromEuler(b)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Gu),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,T){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=T*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,y){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Gt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function S(p,m){let y=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function g3(i,e,t,n){let s={},r={};function a(y,T){let b=T.program;n.uniformBlockBinding(y,b,s[y.id])}function o(y,T){let b=s[y.id];b===void 0&&(g(y),b=l(y),s[y.id]=b,y.addEventListener("dispose",p));let R=T.program;n.updateUBOMapping(y,R);let w=e.render.frame;r[y.id]!==w&&(c(y),r[y.id]=w)}function l(y){let T=i.createBuffer(),b=y.__size,R=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,b,R),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(y){let T=s[y.id],b=y.uniforms,R=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let w=0,_=b.length;w<_;w++){let x=b[w];if(Array.isArray(x))for(let C=0,A=x.length;C<A;C++)h(x[C],w,C,R);else h(x,w,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,T,b,R){if(u(y,T,b,R)===!0){let w=y.__offset,_=y.value;if(Array.isArray(_)){let x=0;for(let C=0;C<_.length;C++){let A=_[C],U=S(A,!0);d(A,y.__data,x),x+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,y.__data)}}function d(y,T,b){typeof y=="number"||typeof y=="boolean"?T[b]=y:y.isMatrix3?(T[b]=y.elements[0],T[b+1]=y.elements[1],T[b+2]=y.elements[2],T[b+3]=0,T[b+4]=y.elements[3],T[b+5]=y.elements[4],T[b+6]=y.elements[5],T[b+7]=0,T[b+8]=y.elements[6],T[b+9]=y.elements[7],T[b+10]=y.elements[8],T[b+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-b),b):y.toArray(T,b)}function u(y,T,b,R){let w=y.value,_=T+"_"+b;if(Array.isArray(w)){R[_]===void 0&&(R[_]=[]);let x=R[_],C=!1;for(let A=0;A<w.length;A++)f(w[A],x,A)===!0&&(C=!0);return C}return f(w,R,_)}function f(y,T,b){if(T[b]===void 0)return typeof y=="number"||typeof y=="boolean"?T[b]=y:ArrayBuffer.isView(y)?T[b]=y.slice():T[b]=y.clone(),!0;{let R=T[b];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return T[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(R.equals(y)===!1)return R.copy(y),!0}}return!1}function g(y){let T=y.uniforms,b=0,R=16;for(let _=0,x=T.length;_<x;_++){let C=Array.isArray(T[_])?T[_]:[T[_]];for(let A=0,U=C.length;A<U;A++){let I=C[A],D=Array.isArray(I.value)?I.value:[I.value],z=Array.isArray(T[_])||Array.isArray(I.value),Y=b;for(let k=0,se=D.length;k<se;k++){let $=D[k],le=S($,z),ve=b%R,Te=ve%le.boundary,Ve=ve+Te;b+=Te,Ve!==0&&R-Ve<le.storage&&(b+=R-Ve),k===0&&(Y=b),b+=le.storage}let j=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new j((b-Y)/Float32Array.BYTES_PER_ELEMENT),I.__offset=Y}}let w=b%R;return w>0&&(b+=R-w),y.__size=b,y.__cache={},this}function S(y,T){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(y){let T=y.target;T.removeEventListener("dispose",p),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:m}}var _3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zn=null;function x3(){return zn===null&&(zn=new Vs(_3,16,16,pi,Tn),zn.name="DFG_LUT",zn.minFilter=kt,zn.magFilter=kt,zn.wrapS=Pn,zn.wrapT=Pn,zn.generateMipmaps=!1,zn.needsUpdate=!0),zn}var Oo=class{constructor(e={}){let{canvas:t=jh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=sn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let S=f,p=new Set([Qa,Ka,$a]),m=new Set([sn,wn,gs,Di,Ya,Za]),y=new Uint32Array(4),T=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,w=null,_=[],x=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=On,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,U=!1,I=null,D=null,z=null,Y=null;this._outputColorSpace=ln;let j=0,k=0,se=null,$=-1,le=null,ve=new ct,Te=new ct,Ve=null,ee=new $e(0),me=0,Ae=t.width,Z=t.height,W=1,ne=null,Ce=null,Me=new ct(0,0,Ae,Z),Ne=new ct(0,0,Ae,Z),Xe=!1,G=new li,J=new ya,V=!1,pe=!1,K=new lt,Ue=new L,Ie=new ct,He={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ze=!1;function je(){return se===null?W:1}let N=n;function vt(M,F){return t.getContext(M,F)}let Qe,dt,ge,yt,ze,qe,E,v,B,de,oe,xe,ye,re,ie,Se,De,P,te,ue,fe,X,ce;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ge,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",_e,!1),N===null){let F="webgl2";if(N=vt(F,M),N===null)throw vt(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pe()}catch(M){throw t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),We("WebGLRenderer: "+M.message),M}function Pe(){Qe=new C2(N),Qe.init(),fe=new u3(N,Qe),dt=new x2(N,Qe,e,fe),ge=new c3(N,Qe),dt.reversedDepthBuffer&&u&&ge.buffers.depth.setReversed(!0),D=N.createFramebuffer(),z=N.createFramebuffer(),Y=N.createFramebuffer(),yt=new L2(N),ze=new J0,qe=new h3(N,Qe,ge,ze,dt,fe,yt),E=new R2(A),v=new Pf(N),X=new g2(N,v),B=new I2(N,v,yt,X),de=new N2(N,B,v,X,yt),P=new D2(N,dt,qe),ie=new v2(ze),oe=new Z0(A,E,Qe,dt,X,ie),xe=new m3(A,ze),ye=new K0,re=new i3(Qe),De=new m2(A,E,ge,de,g,l),Se=new l3(A,de,dt),ce=new g3(N,yt,dt,ge),te=new _2(N,Qe,yt),ue=new P2(N,Qe,yt),yt.programs=oe.programs,A.capabilities=dt,A.extensions=Qe,A.properties=ze,A.renderLists=ye,A.shadowMap=Se,A.state=ge,A.info=yt}S!==sn&&(C=new F2(S,t.width,t.height,o,s,r));let ae=new Mc(A,N);this.xr=ae,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let M=Qe.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Qe.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(M){M===void 0||M===W||(W=M,this.setSize(Ae,Z,!1))},this.getSize=function(M){return M.set(Ae,Z)},this.setSize=function(M,F,Q=!0){if(ae.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}Ae=M,Z=F,t.width=Math.floor(M*W),t.height=Math.floor(F*W),Q===!0&&(t.style.width=M+"px",t.style.height=F+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,M,F)},this.getDrawingBufferSize=function(M){return M.set(Ae*W,Z*W).floor()},this.setDrawingBufferSize=function(M,F,Q){Ae=M,Z=F,W=Q,t.width=Math.floor(M*Q),t.height=Math.floor(F*Q),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,M,F)},this.setEffects=function(M){if(S===sn){We("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let F=0;F<M.length;F++)if(M[F].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(ve)},this.getViewport=function(M){return M.copy(Me)},this.setViewport=function(M,F,Q,H){M.isVector4?Me.set(M.x,M.y,M.z,M.w):Me.set(M,F,Q,H),ge.viewport(ve.copy(Me).multiplyScalar(je()).round())},this.getScissor=function(M){return M.copy(Ne)},this.setScissor=function(M,F,Q,H){M.isVector4?Ne.set(M.x,M.y,M.z,M.w):Ne.set(M,F,Q,H),ge.scissor(Te.copy(Ne).multiplyScalar(je()).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(M){ge.setScissorTest(Xe=M)},this.setOpaqueSort=function(M){ne=M},this.setTransparentSort=function(M){Ce=M},this.getClearColor=function(M){return M.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(M=!0,F=!0,Q=!0){let H=0;if(M){let q=!1;if(se!==null){let be=se.texture.format;q=p.has(be)}if(q){let be=se.texture.type,Fe=m.has(be),we=De.getClearColor(),Le=De.getClearAlpha(),ke=we.r,Je=we.g,ot=we.b;Fe?(y[0]=ke,y[1]=Je,y[2]=ot,y[3]=Le,N.clearBufferuiv(N.COLOR,0,y)):(T[0]=ke,T[1]=Je,T[2]=ot,T[3]=Le,N.clearBufferiv(N.COLOR,0,T))}else H|=N.COLOR_BUFFER_BIT}F&&(H|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(H|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&N.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),I=M},this.dispose=function(){t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),C!==null&&C.dispose(),De.dispose(),ye.dispose(),re.dispose(),qe.dispose(),ze.dispose(),E.dispose(),de.dispose(),B.dispose(),X.dispose(),ce.dispose(),oe.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Cc),ae.removeEventListener("sessionend",Ic),_i.stop()};function Ge(M){M.preventDefault(),jl("WebGLRenderer: Context Lost."),U=!0}function Ee(){jl("WebGLRenderer: Context Restored."),U=!1;let M=yt.autoReset,F=Se.enabled,Q=Se.autoUpdate,H=Se.needsUpdate,q=Se.type;Pe(),yt.autoReset=M,Se.enabled=F,Se.autoUpdate=Q,Se.needsUpdate=H,Se.type=q}function _e(M){We("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function et(M){let F=M.target;F.removeEventListener("dispose",et),Ct(F)}function Ct(M){gn(M),ze.remove(M)}function gn(M){let F=ze.get(M).programs;F!==void 0&&(F.forEach(function(Q){oe.releaseProgram(Q)}),(M.isShaderMaterial||M.isNodeMaterial)&&oe.releaseShaderCache(M))}this.renderBufferDirect=function(M,F,Q,H,q,be){F===null&&(F=He);let Fe=q.isMesh&&q.matrixWorld.determinantAffine()<0,we=od(M,F,Q,H,q);ge.setMaterial(H,Fe);let Le=Q.index,ke=1;if(H.wireframe===!0){if(Le=B.getWireframeAttribute(Q),Le===void 0)return;ke=2}let Je=Q.drawRange,ot=Q.attributes.position,Be=Je.start*ke,it=(Je.start+Je.count)*ke;be!==null&&(Be=Math.max(Be,be.start*ke),it=Math.min(it,(be.start+be.count)*ke)),Le!==null?(Be=Math.max(Be,0),it=Math.min(it,Le.count)):ot!=null&&(Be=Math.max(Be,0),it=Math.min(it,ot.count));let Et=it-Be;if(Et<0||Et===1/0)return;X.setup(q,H,we,Q,Le);let Mt,xt=te;if(Le!==null&&(Mt=v.get(Le),xt=ue,xt.setIndex(Mt)),q.isMesh)H.wireframe===!0?(ge.setLineWidth(H.wireframeLinewidth*je()),xt.setMode(N.LINES)):xt.setMode(N.TRIANGLES);else if(q.isLine){let Wt=H.linewidth;Wt===void 0&&(Wt=1),ge.setLineWidth(Wt*je()),q.isLineSegments?xt.setMode(N.LINES):q.isLineLoop?xt.setMode(N.LINE_LOOP):xt.setMode(N.LINE_STRIP)}else q.isPoints?xt.setMode(N.POINTS):q.isSprite&&xt.setMode(N.TRIANGLES);if(q.isBatchedMesh)if(Qe.get("WEBGL_multi_draw"))xt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Wt=q._multiDrawStarts,Oe=q._multiDrawCounts,$t=q._multiDrawCount,pt=Le?v.get(Le).bytesPerElement:1,xi=ze.get(H).currentProgram.getUniforms();for(let Xt=0;Xt<$t;Xt++)xi.setValue(N,"_gl_DrawID",Xt),xt.render(Wt[Xt]/pt,Oe[Xt])}else if(q.isInstancedMesh)xt.renderInstances(Be,Et,q.count);else if(Q.isInstancedBufferGeometry){let Wt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Oe=Math.min(Q.instanceCount,Wt);xt.renderInstances(Be,Et,Oe)}else xt.render(Be,Et)};function Rc(M,F,Q,H){I!==null&&M.isNodeMaterial&&I.setObject(H,M),V===!0&&ie.setState(M,Q,!1),M.transparent===!0&&M.side===Ht&&M.forceSinglePass===!1?(M.side=Gt,M.needsUpdate=!0,Ts(M,F,H),M.side=di,M.needsUpdate=!0,Ts(M,F,H),M.side=Ht):Ts(M,F,H)}this.compile=function(M,F,Q=null){Q===null&&(Q=M),I!==null&&I.renderStart(M,F,Q),w=re.get(Q),w.init(F),x.push(w),Q.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),M!==Q&&M.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),w.setupLights(),I!==null&&I.updateLights(w.state.lightsArray),pe=this.localClippingEnabled,V=ie.init(this.clippingPlanes,pe),V===!0&&ie.setGlobalState(this.clippingPlanes,F),I!==null&&Se.render(w.state.shadowsArray,Q,F);let H=new Set;return M.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let be=q.material;if(be)if(Array.isArray(be))for(let Fe=0;Fe<be.length;Fe++){let we=be[Fe];Rc(we,Q,F,q),H.add(we)}else Rc(be,Q,F,q),H.add(be)}),w=x.pop(),I!==null&&I.renderEnd(),H},this.compileAsync=function(M,F,Q=null){let H=this.compile(M,F,Q);return new Promise(q=>{function be(){if(H.forEach(function(Fe){let Le=ze.get(Fe).currentProgram;(Le===void 0||Le.isReady())&&H.delete(Fe)}),H.size===0){q(M);return}setTimeout(be,10)}Qe.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let Ho=null;function rd(M){Ho&&Ho(M)}function Cc(){_i.stop()}function Ic(){_i.start()}let _i=new Lu;_i.setAnimationLoop(rd),typeof self<"u"&&_i.setContext(self),this.setAnimationLoop=function(M){Ho=M,ae.setAnimationLoop(M),M===null?_i.stop():_i.start()},ae.addEventListener("sessionstart",Cc),ae.addEventListener("sessionend",Ic),this.render=function(M,F){if(F!==void 0&&F.isCamera!==!0){We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;I!==null&&I.renderStart(M,F);let Q=ae.enabled===!0&&ae.isPresenting===!0,H=C!==null&&(se===null||Q)&&C.begin(A,se);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(F),F=ae.getCamera()),M.isScene===!0&&M.onBeforeRender(A,M,F,se),w=re.get(M,x.length),w.init(F),w.state.textureUnits=qe.getTextureUnits(),x.push(w),K.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?J.setFromArrayCamera(F):G.setFromProjectionMatrix(K,pn,F.reversedDepth),pe=this.localClippingEnabled,V=ie.init(this.clippingPlanes,pe),R=ye.get(M,_.length),R.init(),_.push(R),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Fe=A.xr.getDepthSensingMesh();Fe!==null&&Wo(Fe,F,-1/0,A.sortObjects)}Wo(M,F,0,A.sortObjects),R.finish(),I!==null&&I.updateLights(w.state.lightsArray),A.sortObjects===!0&&R.sort(ne,Ce),Ze=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Ze&&De.addToRenderList(R,M),this.info.autoReset===!0&&this.info.reset(),V===!0&&ie.beginShadows();let q=w.state.shadowsArray;if(Se.render(q,M,F),V===!0&&ie.endShadows(),(H&&C.hasRenderPass())===!1){let Fe=R.opaque,we=R.transmissive;if(w.setupLights(),F.isArrayCamera){let Le=F.cameras;if(we.length>0)for(let ke=0,Je=Le.length;ke<Je;ke++){let ot=Le[ke];Lc(Fe,we,M,ot)}Ze&&De.render(M);for(let ke=0,Je=Le.length;ke<Je;ke++){let ot=Le[ke];Pc(R,M,ot,ot.viewport)}}else we.length>0&&Lc(Fe,we,M,F),Ze&&De.render(M),Pc(R,M,F)}se!==null&&k===0&&(qe.updateMultisampleRenderTarget(se),qe.updateRenderTargetMipmap(se)),H&&C.end(A),M.isScene===!0&&M.onAfterRender(A,M,F),X.resetDefaultState(),$=-1,le=null,x.pop(),x.length>0?(w=x[x.length-1],qe.setTextureUnits(w.state.textureUnits),V===!0&&ie.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?R=_[_.length-1]:R=null,I!==null&&I.renderEnd()};function Wo(M,F,Q,H){if(M.visible===!1)return;if(M.layers.test(F.layers)){if(M.isGroup)Q=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(F);else if(M.isLight)w.pushLight(M),M.castShadow&&w.pushShadow(M);else if(M.isSprite){let Fe=F.isArrayCamera?J:G;if(!M.frustumCulled||M.intersectsFrustum(Fe)){H&&Ie.setFromMatrixPosition(M.matrixWorld).applyMatrix4(K);let we=de.update(M),Le=M.material;Le.visible&&R.push(M,we,Le,Q,Ie.z,null,F)}}else if(M.isMesh||M.isLine||M.isPoints){let Fe=F.isArrayCamera?J:G;if(!M.frustumCulled||M.intersectsFrustum(Fe)){let we=de.update(M),Le=M.material;if(H&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ie.copy(M.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Ie.copy(we.boundingSphere.center)),Ie.applyMatrix4(M.matrixWorld).applyMatrix4(K)),Array.isArray(Le)){let ke=we.groups;for(let Je=0,ot=ke.length;Je<ot;Je++){let Be=ke[Je],it=Le[Be.materialIndex];it&&it.visible&&R.push(M,we,it,Q,Ie.z,Be,F)}}else Le.visible&&R.push(M,we,Le,Q,Ie.z,null,F)}}}let be=M.children;for(let Fe=0,we=be.length;Fe<we;Fe++)Wo(be[Fe],F,Q,H)}function Pc(M,F,Q,H){let{opaque:q,transmissive:be,transparent:Fe}=M;w.setupLightsView(Q),V===!0&&ie.setGlobalState(A.clippingPlanes,Q),H&&ge.viewport(ve.copy(H)),q.length>0&&Tr(q,F,Q),be.length>0&&Tr(be,F,Q),Fe.length>0&&Tr(Fe,F,Q),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function Lc(M,F,Q,H){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[H.id]===void 0){let Be=Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[H.id]=new cn(1,1,{generateMipmaps:!0,type:Be?Tn:sn,minFilter:Li,samples:Math.max(4,dt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}let be=w.state.transmissionRenderTarget[H.id],Fe=H.viewport||ve;be.setSize(Fe.z*A.transmissionResolutionScale,Fe.w*A.transmissionResolutionScale);let we=A.getRenderTarget(),Le=A.getActiveCubeFace(),ke=A.getActiveMipmapLevel();A.setRenderTarget(be),A.getClearColor(ee),me=A.getClearAlpha(),me<1&&A.setClearColor(16777215,.5),A.clear(),Ze&&De.render(Q);let Je=A.toneMapping;A.toneMapping=On;let ot=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),w.setupLightsView(H),V===!0&&ie.setGlobalState(A.clippingPlanes,H),Tr(M,Q,H),qe.updateMultisampleRenderTarget(be),qe.updateRenderTargetMipmap(be),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let it=0,Et=F.length;it<Et;it++){let Mt=F[it],{object:xt,geometry:Wt,material:Oe,group:$t}=Mt;if(Oe.side===Ht&&xt.layers.test(H.layers)){let pt=Oe.side;Oe.side=Gt,Oe.needsUpdate=!0,Dc(xt,Q,H,Wt,Oe,$t),Oe.side=pt,Oe.needsUpdate=!0,Be=!0}}Be===!0&&(qe.updateMultisampleRenderTarget(be),qe.updateRenderTargetMipmap(be))}A.setRenderTarget(we,Le,ke),A.setClearColor(ee,me),ot!==void 0&&(H.viewport=ot),A.toneMapping=Je}function Tr(M,F,Q){let H=F.isScene===!0?F.overrideMaterial:null;for(let q=0,be=M.length;q<be;q++){let Fe=M[q],{object:we,geometry:Le,group:ke}=Fe,Je=Fe.material;Je.allowOverride===!0&&H!==null&&(Je=H),we.layers.test(Q.layers)&&Dc(we,F,Q,Le,Je,ke)}}function Dc(M,F,Q,H,q,be){I!==null&&q.isNodeMaterial&&I.setObject(M,q),M.onBeforeRender(A,F,Q,H,q,be),M.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),q.onBeforeRender(A,F,Q,H,M,be),q.transparent===!0&&q.side===Ht&&q.forceSinglePass===!1?(q.side=Gt,q.needsUpdate=!0,A.renderBufferDirect(Q,F,H,q,M,be),q.side=di,q.needsUpdate=!0,A.renderBufferDirect(Q,F,H,q,M,be),q.side=Ht):A.renderBufferDirect(Q,F,H,q,M,be),M.onAfterRender(A,F,Q,H,q,be)}function Nc(M){let F=0;for(let Q of M)Q.texture!==null&&F++;return F}function Ts(M,F,Q){F.isScene!==!0&&(F=He);let H=ze.get(M),q=w.state.lights,be=w.state.shadowsArray,Fe=q.state.version,we=oe.getParameters(M,q.state,be,F,Q,w.state.lightProbeGridArray),Le=oe.getProgramCacheKey(we),ke=H.programs;H.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?F.environment:null,H.fog=F.fog;let Je=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;H.envMap=E.get(M.envMap||H.environment,Je),H.envMapRotation=H.environment!==null&&M.envMap===null?F.environmentRotation:M.envMapRotation,ke===void 0&&(M.addEventListener("dispose",et),ke=new Map,H.programs=ke,H.programVariants=new Map);let ot=ke.get(Le);if(ot!==void 0){if(H.currentProgram===ot&&H.lightsStateVersion===Fe)return Fc(M,we),ot}else we.uniforms=oe.getUniforms(M),I!==null&&M.isNodeMaterial&&I.build(M,Q,we),M.onBeforeCompile(we,A),ot=oe.acquireProgram(we,Le),ke.set(Le,ot),H.uniforms=we.uniforms;let Be=H.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Be.clippingPlanes=ie.uniform),Fc(M,we),H.needsLights=cd(M),H.lightsStateVersion=Fe,H.needsLights&&(Be.ambientLightColor.value=q.state.ambient,Be.sunLights.value=q.state.sun,Be.sunLightShadows.value=q.state.sunShadow,Be.directionalLights.value=q.state.directional,Be.directionalLightShadows.value=q.state.directionalShadow,Be.spotLights.value=q.state.spot,Be.spotLightShadows.value=q.state.spotShadow,Be.rectAreaLights.value=q.state.rectArea,Be.ltc_1.value=q.state.rectAreaLTC1,Be.ltc_2.value=q.state.rectAreaLTC2,Be.pointLights.value=q.state.point,Be.pointLightShadows.value=q.state.pointShadow,Be.hemisphereLights.value=q.state.hemi,Be.sunShadowMatrix.value=q.state.sunShadowMatrix,Be.sunShadowCascade.value=q.state.sunShadowCascade,Be.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Be.spotLightMatrix.value=q.state.spotLightMatrix,Be.spotLightMap.value=q.state.spotLightMap,Be.pointShadowMatrix.value=q.state.pointShadowMatrix),H.numLightProbeGrids=Nc(w.state.lightProbeGridArray),H.currentProgram=ot,H.uniformsList=null,ot}function ad(M,F,Q,H,q){let be=ze.get(M),Fe=be.currentProgram.id+","+H+","+q,we=be.programVariants.get(Fe);return we===void 0?(we=Ts(M,F,Q),be.programVariants.set(Fe,we)):(be.currentProgram=we,be.uniformsList=null,be.outputColorSpace=H,be.toneMapping=q),we}function Uc(M){if(M.uniformsList===null){let F=M.currentProgram.getUniforms();M.uniformsList=xs.seqWithValue(F.seq,M.uniforms)}return M.uniformsList}function Fc(M,F){let Q=ze.get(M);Q.outputColorSpace=F.outputColorSpace,Q.batching=F.batching,Q.batchingColor=F.batchingColor,Q.instancing=F.instancing,Q.instancingColor=F.instancingColor,Q.instancingMorph=F.instancingMorph,Q.skinning=F.skinning,Q.morphTargets=F.morphTargets,Q.morphNormals=F.morphNormals,Q.morphColors=F.morphColors,Q.morphTargetsCount=F.morphTargetsCount,Q.numClippingPlanes=F.numClippingPlanes,Q.numIntersection=F.numClipIntersection,Q.vertexAlphas=F.vertexAlphas,Q.vertexTangents=F.vertexTangents,Q.toneMapping=F.toneMapping}function od(M,F,Q,H,q){F.isScene!==!0&&(F=He),qe.resetTextureUnits();let be=F.fog,Fe=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?F.environment:null,we=se===null?A.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:st.workingColorSpace,Le=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,ke=E.get(H.envMap||Fe,Le),Je=H.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,ot=!!Q.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Be=!!Q.morphAttributes.position,it=!!Q.morphAttributes.normal,Et=!!Q.morphAttributes.color,Mt=On;H.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Mt=A.toneMapping);let xt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Wt=xt!==void 0?xt.length:0,Oe=ze.get(H),$t=w.state.lights;if(V===!0&&(pe===!0||M!==le)){let St=M===le&&H.id===$;ie.setState(H,M,St)}let pt=!1,xi=!1;H.version===Oe.__version?Oe.needsLights&&Oe.lightsStateVersion!==$t.state.version||q.isBatchedMesh&&Oe.batching===!1||!q.isBatchedMesh&&Oe.batching===!0||q.isBatchedMesh&&Oe.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Oe.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Oe.instancing===!1||!q.isInstancedMesh&&Oe.instancing===!0||q.isSkinnedMesh&&Oe.skinning===!1||!q.isSkinnedMesh&&Oe.skinning===!0||q.isInstancedMesh&&Oe.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Oe.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Oe.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Oe.instancingMorph===!1&&q.morphTexture!==null||Oe.envMap!==ke||H.fog===!0&&Oe.fog!==be||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==ie.numPlanes||Oe.numIntersection!==ie.numIntersection)||Oe.vertexAlphas!==Je||Oe.vertexTangents!==ot||Oe.morphTargets!==Be||Oe.morphNormals!==it||Oe.morphColors!==Et||Oe.morphTargetsCount!==Wt||Oe.numLightProbeGrids!==Nc(w.state.lightProbeGridArray)?pt=!0:(Oe.outputColorSpace!==we||Oe.toneMapping!==Mt)&&(xi=!0):(pt=!0,Oe.__version=H.version);let Xt=Oe.currentProgram;(pt===!0||xi===!0)&&(Xt=xi===!0?ad(H,F,q,we,Mt):Ts(H,F,q),I&&H.isNodeMaterial&&I.onUpdateProgram(H,Xt,Oe));let Ar=!1,ei=!1,vi=!1,ht=Xt.getUniforms(),Ft=Oe.uniforms;if(ge.useProgram(Xt.program)&&(Ar=!0,ei=!0,vi=!0),H.id!==$&&($=H.id,ei=!0),Ar||le!==M){ge.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),ht.setValue(N,"projectionMatrix",M.projectionMatrix),ht.setValue(N,"viewMatrix",M.matrixWorldInverse);let Lt=ht.map.cameraPosition;Lt!==void 0&&Lt.setValue(N,Ue.setFromMatrixPosition(M.matrixWorld)),dt.logarithmicDepthBuffer&&ht.setValue(N,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ht.setValue(N,"isOrthographic",M.isOrthographicCamera===!0),le!==M&&(le=M,ei=!0,vi=!0)}if(Oe.needsLights&&($t.state.sunShadowMap.length>0&&ht.setValue(N,"sunShadowMap",$t.state.sunShadowMap,qe),$t.state.directionalShadowMap.length>0&&ht.setValue(N,"directionalShadowMap",$t.state.directionalShadowMap,qe),$t.state.spotShadowMap.length>0&&ht.setValue(N,"spotShadowMap",$t.state.spotShadowMap,qe),$t.state.pointShadowMap.length>0&&ht.setValue(N,"pointShadowMap",$t.state.pointShadowMap,qe)),q.isSkinnedMesh){ht.setOptional(N,q,"bindMatrix"),ht.setOptional(N,q,"bindMatrixInverse");let St=q.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),ht.setValue(N,"boneTexture",St.boneTexture,qe))}q.isBatchedMesh&&(ht.setOptional(N,q,"batchingTexture"),ht.setValue(N,"batchingTexture",q._matricesTexture,qe),ht.setOptional(N,q,"batchingIdTexture"),ht.setValue(N,"batchingIdTexture",q._indirectTexture,qe),ht.setOptional(N,q,"batchingColorTexture"),q._colorsTexture!==null&&ht.setValue(N,"batchingColorTexture",q._colorsTexture,qe));let _n=Q.morphAttributes;if((_n.position!==void 0||_n.normal!==void 0||_n.color!==void 0)&&P.update(q,Q,Xt),(ei||Oe.receiveShadow!==q.receiveShadow)&&(Oe.receiveShadow=q.receiveShadow,ht.setValue(N,"receiveShadow",q.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&F.environment!==null&&(Ft.envMapIntensity.value=F.environmentIntensity),Ft.dfgLUT!==void 0&&(Ft.dfgLUT.value=x3()),ei){if(ht.setValue(N,"toneMappingExposure",A.toneMappingExposure),Oe.needsLights&&ld(Ft,vi),be&&H.fog===!0&&xe.refreshFogUniforms(Ft,be),xe.refreshMaterialUniforms(Ft,H,W,Z,w.state.transmissionRenderTarget[M.id]),Oe.needsLights&&Oe.numLightProbeGrids>0){let St=b,Lt=0;for(let Rn of w.state.lightProbeGridArray)Rn.texture!==null&&(St.textures[Lt]=Rn.texture,St.min[Lt]=Rn.boundingBox.min,St.max[Lt]=Rn.boundingBox.max,St.resolution[Lt]=Rn.resolution,St.intensity[Lt]=Rn.intensity,Lt++);for(let Rn in St)St[Rn].length=Lt;Ft.probesSH.value=St.textures,Ft.probesMin.value=St.min,Ft.probesMax.value=St.max,Ft.probesResolution.value=St.resolution,Ft.probesIntensity.value=St.intensity}xs.upload(N,Uc(Oe),Ft,qe)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(xs.upload(N,Uc(Oe),Ft,qe),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ht.setValue(N,"center",q.center),ht.setValue(N,"modelViewMatrix",q.modelViewMatrix),ht.setValue(N,"normalMatrix",q.normalMatrix),ht.setValue(N,"modelMatrix",q.matrixWorld),H.uniformsGroups!==void 0){let St=H.uniformsGroups;for(let Lt=0,Rn=St.length;Lt<Rn;Lt++){let Bc=St[Lt];ce.update(Bc,Xt),ce.bind(Bc,Xt)}}return Xt}function ld(M,F){M.ambientLightColor.needsUpdate=F,M.sunLights.needsUpdate=F,M.sunLightShadows.needsUpdate=F,M.directionalLights.needsUpdate=F,M.directionalLightShadows.needsUpdate=F,M.pointLights.needsUpdate=F,M.pointLightShadows.needsUpdate=F,M.spotLights.needsUpdate=F,M.spotLightShadows.needsUpdate=F,M.rectAreaLights.needsUpdate=F,M.hemisphereLights.needsUpdate=F}function cd(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(M,F,Q){let H=ze.get(M);H.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),ze.get(M.texture).__webglTexture=F,ze.get(M.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Q,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,F){let Q=ze.get(M);Q.__webglFramebuffer=F,Q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(M,F=0,Q=0){se=M,j=F,k=Q;let H=null,q=!1,be=!1;if(M){let we=ze.get(M);if(we.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(N.FRAMEBUFFER,we.__webglFramebuffer),ve.copy(M.viewport),Te.copy(M.scissor),Ve=M.scissorTest,ge.viewport(ve),ge.scissor(Te),ge.setScissorTest(Ve),$=-1;return}else if(we.__webglFramebuffer===void 0)qe.setupRenderTarget(M);else if(we.__hasExternalTextures)qe.rebindTextures(M,ze.get(M.texture).__webglTexture,ze.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Je=M.depthTexture;if(we.__boundDepthTexture!==Je){if(Je!==null&&ze.has(Je)&&(M.width!==Je.image.width||M.height!==Je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(M)}}let Le=M.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(be=!0);let ke=ze.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(ke[F])?H=ke[F][Q]:H=ke[F],q=!0):M.samples>0&&qe.useMultisampledRTT(M)===!1?H=ze.get(M).__webglMultisampledFramebuffer:Array.isArray(ke)?H=ke[Q]:H=ke,ve.copy(M.viewport),Te.copy(M.scissor),Ve=M.scissorTest}else ve.copy(Me).multiplyScalar(W).round(),Te.copy(Ne).multiplyScalar(W).round(),Ve=Xe;if(Q!==0&&(H=D),ge.bindFramebuffer(N.FRAMEBUFFER,H)&&ge.drawBuffers(M,H),ge.viewport(ve),ge.scissor(Te),ge.setScissorTest(Ve),q){let we=ze.get(M.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+F,we.__webglTexture,Q)}else if(be){let we=F;for(let Le=0;Le<M.textures.length;Le++){let ke=ze.get(M.textures[Le]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Le,ke.__webglTexture,Q,we)}}else if(M!==null&&Q!==0){let we=ze.get(M.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,we.__webglTexture,Q)}$=-1};function Oc(M){let F=ze.get(M);return(F.__readFormat!==M.format||F.__readType!==M.type)&&(F.__readFormat=M.format,F.__readType=M.type,F.__formatReadable=dt.textureFormatReadable(M.format),F.__typeReadable=dt.textureTypeReadable(M.type)),F}this.readRenderTargetPixels=function(M,F,Q,H,q,be,Fe,we=0){if(!(M&&M.isWebGLRenderTarget)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=ze.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Fe!==void 0&&(Le=Le[Fe]),Array.isArray(Le)&&(Le=Le[0]),Le){let ke=ge.getBoundFramebuffer(N.READ_FRAMEBUFFER);ge.bindFramebuffer(N.READ_FRAMEBUFFER,Le);try{let Je=M.textures[we],ot=Je.format,Be=Je.type;M.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+we);let it=Oc(Je);if(it.__formatReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(it.__typeReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=M.width-H&&Q>=0&&Q<=M.height-q&&N.readPixels(F,Q,H,q,fe.convert(ot),fe.convert(Be),be)}finally{ge.bindFramebuffer(N.READ_FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(M,F,Q,H,q,be,Fe,we=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=ze.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Fe!==void 0&&(Le=Le[Fe]),Array.isArray(Le)&&(Le=Le[0]),Le)if(F>=0&&F<=M.width-H&&Q>=0&&Q<=M.height-q){let ke=ge.getBoundFramebuffer(N.READ_FRAMEBUFFER);ge.bindFramebuffer(N.READ_FRAMEBUFFER,Le);let Je=M.textures[we],ot=Je.format,Be=Je.type;M.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+we);let it=Oc(Je);if(it.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(it.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Et=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Et),N.bufferData(N.PIXEL_PACK_BUFFER,be.byteLength,N.STREAM_READ),N.readPixels(F,Q,H,q,fe.convert(ot),fe.convert(Be),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),ge.bindFramebuffer(N.READ_FRAMEBUFFER,ke);let Mt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await tu(N,Mt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Et),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,be),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Et),N.deleteSync(Mt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,F=null,Q=0){let H=Math.pow(2,-Q),q=Math.floor(M.image.width*H),be=Math.floor(M.image.height*H),Fe=F!==null?F.x:0,we=F!==null?F.y:0;qe.setTexture2D(M,0),ge.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,Q,0,0,Fe,we,q,be),ge.unbindTexture()},this.copyTextureToTexture=function(M,F,Q=null,H=null,q=0,be=0){let Fe,we,Le,ke,Je,ot,Be,it,Et,Mt=M.isCompressedTexture?M.mipmaps[be]:M.image;if(Q!==null)Fe=Q.max.x-Q.min.x,we=Q.max.y-Q.min.y,Le=Q.isBox3?Q.max.z-Q.min.z:1,ke=Q.min.x,Je=Q.min.y,ot=Q.isBox3?Q.min.z:0;else{let ht=Math.pow(2,-q);Fe=Math.floor(M.width*ht),we=Math.floor(M.height*ht),M.isDataArrayTexture?Le=Mt.depth:M.isData3DTexture?Le=Math.floor(Mt.depth*ht):Le=1,ke=0,Je=0,ot=0}H!==null?(Be=H.x,it=H.y,Et=H.z):(Be=0,it=0,Et=0);let xt=fe.convert(F.format),Wt=fe.convert(F.type),Oe;F.isData3DTexture?(qe.setTexture3D(F,0),Oe=N.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(qe.setTexture2DArray(F,0),Oe=N.TEXTURE_2D_ARRAY):(qe.setTexture2D(F,0),Oe=N.TEXTURE_2D),ge.activeTexture(N.TEXTURE0),ge.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,F.flipY),ge.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ge.pixelStorei(N.UNPACK_ALIGNMENT,F.unpackAlignment);let $t=ge.getParameter(N.UNPACK_ROW_LENGTH),pt=ge.getParameter(N.UNPACK_IMAGE_HEIGHT),xi=ge.getParameter(N.UNPACK_SKIP_PIXELS),Xt=ge.getParameter(N.UNPACK_SKIP_ROWS),Ar=ge.getParameter(N.UNPACK_SKIP_IMAGES);ge.pixelStorei(N.UNPACK_ROW_LENGTH,Mt.width),ge.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Mt.height),ge.pixelStorei(N.UNPACK_SKIP_PIXELS,ke),ge.pixelStorei(N.UNPACK_SKIP_ROWS,Je),ge.pixelStorei(N.UNPACK_SKIP_IMAGES,ot);let ei=M.isDataArrayTexture||M.isData3DTexture,vi=F.isDataArrayTexture||F.isData3DTexture;if(M.isDepthTexture){let ht=ze.get(M),Ft=ze.get(F),_n=ze.get(ht.__renderTarget),St=ze.get(Ft.__renderTarget);ge.bindFramebuffer(N.READ_FRAMEBUFFER,_n.__webglFramebuffer),ge.bindFramebuffer(N.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Lt=0;Lt<Le;Lt++)ei&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ze.get(M).__webglTexture,q,ot+Lt),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ze.get(F).__webglTexture,be,Et+Lt)),N.blitFramebuffer(ke,Je,ke+Fe,Je+we,Be,it,Be+Fe,it+we,N.DEPTH_BUFFER_BIT,N.NEAREST);ge.bindFramebuffer(N.READ_FRAMEBUFFER,null),ge.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(q!==0||M.isRenderTargetTexture||ze.has(M)){let ht=ze.get(M),Ft=ze.get(F);ge.bindFramebuffer(N.READ_FRAMEBUFFER,z),ge.bindFramebuffer(N.DRAW_FRAMEBUFFER,Y);for(let _n=0;_n<Le;_n++)ei?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ht.__webglTexture,q,ot+_n):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ht.__webglTexture,q),vi?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ft.__webglTexture,be,Et+_n):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ft.__webglTexture,be),q!==0?N.blitFramebuffer(ke,Je,ke+Fe,Je+we,Be,it,Be+Fe,it+we,N.COLOR_BUFFER_BIT,N.NEAREST):vi?N.copyTexSubImage3D(Oe,be,Be,it,Et+_n,ke,Je,Fe,we):N.copyTexSubImage2D(Oe,be,Be,it,ke,Je,Fe,we);ge.bindFramebuffer(N.READ_FRAMEBUFFER,null),ge.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else vi?M.isDataTexture||M.isData3DTexture?N.texSubImage3D(Oe,be,Be,it,Et,Fe,we,Le,xt,Wt,Mt.data):F.isCompressedArrayTexture?N.compressedTexSubImage3D(Oe,be,Be,it,Et,Mt.width,Mt.height,Le,xt,Mt.data):N.texSubImage3D(Oe,be,Be,it,Et,Fe,we,Le,xt,Wt,Mt):M.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,be,Be,it,Fe,we,xt,Wt,Mt.data):M.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,be,Be,it,Mt.width,Mt.height,xt,Mt.data):N.texSubImage2D(N.TEXTURE_2D,be,Be,it,Fe,we,xt,Wt,Mt);ge.pixelStorei(N.UNPACK_ROW_LENGTH,$t),ge.pixelStorei(N.UNPACK_IMAGE_HEIGHT,pt),ge.pixelStorei(N.UNPACK_SKIP_PIXELS,xi),ge.pixelStorei(N.UNPACK_SKIP_ROWS,Xt),ge.pixelStorei(N.UNPACK_SKIP_IMAGES,Ar),be===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&N.generateMipmap(Oe),ge.unbindTexture()},this.initRenderTarget=function(M){ze.get(M).__webglFramebuffer===void 0&&qe.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?qe.setTextureCube(M,0):M.isData3DTexture?qe.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?qe.setTexture2DArray(M,0):qe.setTexture2D(M,0),ge.unbindTexture()},this.resetState=function(){j=0,k=0,se=null,ge.reset(),X.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};st.enabled=!1;var dn=i=>new $e(i),Rt={uTime:{value:0},uPx:{value:1},uSeed:{value:0},uTop:{value:dn("#000")},uMid:{value:dn("#000")},uHor:{value:dn("#000")},uSun:{value:dn("#fff")},uSunDir:{value:new L(1,.2,0)},uSunR:{value:.1},uRays:{value:0},uGlow:{value:1},uLight:{value:dn("#fff")},uShade:{value:dn("#888")},uFog:{value:.004},uNight:{value:0},uCloud:{value:0},uDeep:{value:dn("#000")},uSea:{value:dn("#000")},uCrest:{value:dn("#fff")},uShal:{value:dn("#fff")}},Fi=`
uniform float uTime,uPx,uSeed,uSunR,uRays,uGlow,uFog,uNight,uCloud;
uniform vec3 uTop,uMid,uHor,uSun,uSunDir,uLight,uShade;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float grain(){return (h21(floor(gl_FragCoord.xy/uPx)+uSeed)-.5)*.42;}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return vn(p)*.55+vn(p*2.03+7.1)*.3+vn(p*4.1+3.3)*.15;}
vec3 air(vec3 d,float g){
  float e=max(d.y,0.);
  vec3 col=mix(uHor,uMid,smoothstep(0.,.2,e+g*.05));
  col=mix(col,uTop,smoothstep(.1,.62,e+g*.1));
  float a=acos(clamp(dot(d,uSunDir),-1.,1.));
  float q=a*7.+g*.8; float ring=floor(q)/7.;
  col=mix(col,uSun,exp(-mix(a,ring,.25)*4.2)*.62*uGlow);
  return col;
}
vec3 fogged(vec3 col,vec3 wp,float g){
  vec3 v=wp-cameraPosition; float dist=length(v); v/=dist;
  float f=1.-exp(-pow(dist*uFog,1.6));
  vec3 fd=normalize(vec3(v.x,max(v.y,0.)*.6+.015,v.z));
  return mix(col,air(fd,g),clamp(f+g*.07*step(.02,f),0.,1.));
}`;function Bt(i={}){let{land:e,city:t,own:n={},...s}=i,r=new tr({vertexColors:!0,...s}),a={uDim:{value:0},uPop:{value:0},...n};return e&&Object.assign(a,{uCoast:{value:e.tex},uBox:{value:new ct(...e.box)},uSand:{value:dn(e.sand)},uSnow:{value:e.snow??0},uVar:{value:dn(e.vary)}}),r.userData.u=a,r.defines={...e&&{LANDY:1},...t&&{CITYL:1}},r.customProgramCacheKey=()=>(e?"l":"")+(t?"c":"")+"p",r.onBeforeCompile=o=>{Object.assign(o.uniforms,Rt,a),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWorld;varying vec3 vWN;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
        vec4 wP=vec4(transformed,1.);vec3 wN=objectNormal;
        #ifdef USE_INSTANCING
        wP=instanceMatrix*wP;wN=mat3(instanceMatrix)*wN;
        #endif
        vWorld=(modelMatrix*wP).xyz;vWN=mat3(modelMatrix)*wN;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vWorld;varying vec3 vWN;uniform float uDim,uPop;
        #ifdef LANDY
        uniform sampler2D uCoast;uniform vec4 uBox;uniform vec3 uSand,uVar;uniform float uSnow;
        #endif
        ${Fi}`).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 albedo=diffuseColor.rgb;diffuseColor.rgb=vec3(1.);`).replace("#include <opaque_fragment>",`
        float g=grain();vec3 N=normalize(vWN);
        #ifdef LANDY
        if(N.y>.5){
          float n=fbm(vWorld.xz*.045);
          albedo=mix(albedo,uVar,smoothstep(.38,.7,n+g*.22)*.85);
          vec2 cu=(vWorld.xz-uBox.xy)/(uBox.zw-uBox.xy);
          float cd=texture2D(uCoast,vec2(cu.x,1.-cu.y)).r-.5;
          albedo=mix(uSand,albedo,smoothstep(.01,uSnow<0.?.05:.075,cd+g*.03));
          albedo=mix(albedo,vec3(.95,.97,.96),smoothstep(-34.,-82.,vWorld.z+n*26.-13.+g*16.)*max(uSnow,0.));
        }
        #endif
        float lit=smoothstep(-.02,.78,reflectedLight.directDiffuse.r+g*.26);
        vec3 sh=uShade*(.86+.3*(N.y*.5+.5));
        vec3 outgoing=albedo*mix(sh,uLight,lit);
        #ifdef CITYL
        if(abs(N.y)<.5){vec2 w=vec2(abs(N.x)>.5?vWorld.z:vWorld.x,vWorld.y)*vec2(3.4,3.);
          vec2 f=fract(w);float on=step(.55,h21(floor(w)+3.));float pane=step(.22,f.x)*step(f.x,.78)*step(.25,f.y)*step(f.y,.75);
          float far=smoothstep(130.,50.,length(vWorld-cameraPosition));
          outgoing=mix(outgoing,outgoing*.72,pane*far*(1.-uNight));
          outgoing=mix(outgoing,vec3(1.,.78,.4),pane*on*uNight*far);}
        #endif
        outgoing=mix(outgoing,mix(vec3(dot(outgoing,vec3(.3,.6,.1))),uSkyDim(),.55),uDim);
        outgoing+=uPop*.12;
        gl_FragColor=vec4(fogged(outgoing,vWorld,g),diffuseColor.a);`).replace("#include <tonemapping_fragment>","").replace("#include <colorspace_fragment>","").replace("#include <fog_fragment>","").replace("void main() {",`vec3 uSkyDim(){return uHor*.55+uShade*.3;}
void main() {`)},r}function Oi(i,e=.35){return new Ot({uniforms:{...Rt,uC:{value:dn(i)},uDay:{value:e}},vertexShader:`varying vec3 vWorld;void main(){vec4 p=vec4(position,1.);
      #ifdef USE_INSTANCING
      p=instanceMatrix*p;
      #endif
      p=modelMatrix*p;vWorld=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`varying vec3 vWorld;uniform vec3 uC;uniform float uDay;${Fi}
      void main(){float g=grain();vec3 col=mix(uC*uDay,uC,uNight);gl_FragColor=vec4(mix(fogged(col,vWorld,g),col,uNight*.75),1.);}`})}var Ms={uShip:{value:new ct(0,0,-1,0)},uWake:{value:1},uShipS:{value:1}};function Hu(i,e){let t=e?70:110,n=e?96:150,s=[0,0,0],r=[];for(let c=1;c<=t;c++){let h=.35*c+Math.pow(c/t,4.2)*1900;for(let d=0;d<n;d++){let u=d/n*Math.PI*2;s.push(Math.cos(u)*h,0,Math.sin(u)*h)}}for(let c=0;c<n;c++)r.push(0,1+(c+1)%n,1+c);for(let c=0;c<t-1;c++)for(let h=0;h<n;h++){let d=1+c*n+h,u=1+c*n+(h+1)%n;r.push(d,u,d+n,u,u+n,d+n)}let a=new wt;a.setAttribute("position",new tt(s,3)),a.setIndex(r);let o=new Ot({uniforms:{...Rt,...Ms,uNA:{value:i.na.tex},uSA:{value:i.sa.tex},uNL:{value:i.nl.tex},uBA:{value:new ct(...i.na.box)},uBS:{value:new ct(...i.sa.box)},uBL:{value:new ct(...i.nl.box)}},vertexShader:`uniform float uTime;varying vec3 vWorld;varying float vH;
      void main(){vec4 w=modelMatrix*vec4(position,1.);
        float k=exp(-length(position.xz)*.012);
        float h=sin(w.x*.55+uTime*.9+sin(w.z*.21)*1.6)*.13+sin(w.x*.23-w.z*.31+uTime*.6)*.12+sin(w.z*.83+w.x*.4+uTime*1.3)*.05;
        w.y+=h*k-.02;vH=h*k;vWorld=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`varying vec3 vWorld;varying float vH;
      uniform vec3 uDeep,uSea,uCrest,uShal;uniform sampler2D uNA,uSA,uNL;uniform vec4 uBA,uBS,uBL,uShip;uniform float uWake,uShipS;
      ${Fi}
      float waves(vec2 p,float s){vec2 q=p/s;q+=vec2(vn(q*.6+uTime*.05),0.)*1.4;return fbm(q*vec2(.62,.2)+vec2(uTime*.09,uTime*.02));}
      float coast(sampler2D t,vec4 b,vec2 p){vec2 u=(p-b.xy)/(b.zw-b.xy);if(u.x<.004||u.y<.004||u.x>.996||u.y>.996)return 1.;return (.5-texture2D(t,vec2(u.x,1.-u.y)).r)*2.;}
      void main(){
        float g=grain();vec2 p=vWorld.xz;vec3 v=vWorld-cameraPosition;float dist=length(v);v/=dist;
        float lv=max(0.,log2(dist/9.));float l0=floor(lv),f=smoothstep(.2,.8,fract(lv));
        float s0=exp2(l0);
        float h=mix(waves(p,s0),waves(p,s0*2.),f)+vH*.35;
        vec3 col=mix(uDeep,uSea,smoothstep(.36,.62,h+g*.2));
        float line=mix(waves(p*1.7+31.,s0),waves(p*1.7+31.,s0*2.),f)+vH*.3;
        col=mix(col,uCrest,smoothstep(.675,.7,line+g*.03)*.5*smoothstep(900.,60.,dist));
        /* lucht in het water */
        float fr=pow(1.-clamp(-v.y,0.,1.),5.);
        col=mix(col,mix(uHor,uMid,.35),fr*.42);
        /* zonnebaan */
        vec2 sd=normalize(uSunDir.xz);float az=dot(normalize(v.xz),sd);
        float path=smoothstep(.9,1.,az)*smoothstep(-.02,.12,uSunDir.y)*uGlow*smoothstep(-.7,-.02,v.y);
        col=mix(col,uSun,smoothstep(.0,.05,line+g*.08-(.72-path*.3))*path);
        /* kust */
        float d=min(min(coast(uNA,uBA,p),coast(uSA,uBS,p))*14.,coast(uNL,uBL,p)*8.5);
        float sh=smoothstep(7.,0.,d+g*2.);
        col=mix(col,uShal,sh*.75);
        float wob=vn(p*.35)*1.8;float ring=fract(d*.42+uTime*.07+wob*.35);
        col=mix(col,uCrest,smoothstep(.12,.0,abs(ring-.5)-.02+d*.018)*step(d,5.5)*.75);
        col=mix(col,uCrest,smoothstep(.55,.35,d+vn(p*1.5+uTime*.3)*.35));
        /* kielzog */
        vec2 r=(p-uShip.xy)/uShipS;float fx=dot(r,uShip.zw),fz=dot(r,vec2(-uShip.w,uShip.z)),al=abs(fz);
        if(uWake>.01&&al<40.&&fx<12.){
          float back=-fx-9.,n2=fbm(p*vec2(1.3,1.3)+uTime*.12);
          float trail=smoothstep(1.7+back*.045,.4,al)*step(0.,back)*exp(-back*.035);
          float arm=smoothstep(.55+(9.6-fx)*.03,0.,abs(al-(.35+(10.-fx)*.27)))*step(fx,10.1)*exp(-(10.-fx)*.05);
          float side=smoothstep(.65,.0,abs(al-1.75))*step(-9.4,fx)*step(fx,6.5);
          float fo=max(max(trail,arm),side*.8)*uWake;
          col=mix(col,uCrest,smoothstep(.0,.08,fo-n2*.85+.05+g*.12)*.92*step(.02,fo));
        }
        col=mix(col,col*vec3(.55,.62,.8),uNight*.35);
        gl_FragColor=vec4(fogged(col,vWorld,g),1.);}`}),l=new _t(a,o);return l.frustumCulled=!1,l}function Wu(){let i=new Ot({uniforms:Rt,side:Gt,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 vD;${Fi}
      void main(){vec3 d=normalize(vD);float g=grain();vec3 col=air(d,g);
        float a=acos(clamp(dot(d,uSunDir),-1.,1.));
        /* stralen */
        vec3 rx=normalize(cross(vec3(0,1,0),uSunDir)),ry=cross(uSunDir,rx);
        float an=atan(dot(d,ry),dot(d,rx));
        float ray=smoothstep(-.12,.12,sin(an*11.+uTime*.02)+g*.25);
        col=mix(col,mix(uSun,uHor,.3),ray*uRays*smoothstep(1.35,.12,a+g*.15)*.5);
        /* wolkenbanken */
        float az=atan(d.z,d.x);
        float cl=fbm(vec2(az*5.+uTime*.006,d.y*34.));float band=smoothstep(.0,.05,d.y)*smoothstep(.34,.12,d.y);
        float cm=smoothstep(.56,.575,cl+band*.08)*band*uCloud;
        float cs=smoothstep(.56,.72,cl+g*.12);
        col=mix(col,mix(mix(uHor,vec3(1.),.55),mix(uMid,uHor,.4),cs),cm*.9);
        /* sterren */
        vec2 st=vec2(az*60.,d.y*70.);float s=h21(floor(st));vec2 sf=fract(st)-.5;
        col+=step(.975,s)*smoothstep(.16*fract(s*91.),0.,length(sf))*smoothstep(.35,1.,uNight)*smoothstep(.05,.3,d.y)*(.6+.4*sin(uTime*1.5+s*400.));
        /* zon */
        col=mix(col,uSun,smoothstep(uSunR+.0025,uSunR,a));
        gl_FragColor=vec4(col,1.);}`}),e=new _t(new Kn(1,48,32),i);return e.frustumCulled=!1,e.renderOrder=-10,e}function qu(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new wt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in d.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(d.attributes[g]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in d.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(d.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(t){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Xu(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let S=0;S<a[h].length;++S)f.push(a[h][S][u]);let g=Xu(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function Xu(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?tn:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Qt(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/t;for(let u=0,f=h.count;u<f;u++)for(let g=0;g<t;g++){let S=h.getComponent(u,g);o.setComponent(u+d,g,S)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var v3=new Float64Array(1),F4=new Int32Array(v3.buffer);function Ss(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var ut=class{constructor(){this.parts=[],this.m=new lt,this.stack=[]}at(e,t,n,s=0,r=1,a){return this.stack.push(this.m.clone()),this.m.multiply(new lt().compose(new L(e,t,n),new Dt().setFromAxisAngle(new L(0,1,0),s),new L(r,r,r))),a(this),this.m=this.stack.pop(),this}add(e,t,n=0,s=0,r=0,a=0,o=0,l=0){let c=e.index?e.toNonIndexed():e.clone();for(let f of Object.keys(c.attributes))f!=="position"&&f!=="normal"&&c.deleteAttribute(f);c.applyMatrix4(this.m.clone().multiply(new lt().compose(new L(n,s,r),new Dt().setFromEuler(new bn(a,o,l)),new L(1,1,1))));let h=new $e(t),d=c.attributes.position.count,u=new Float32Array(d*3);for(let f=0;f<d;f++)u[f*3]=h.r,u[f*3+1]=h.g,u[f*3+2]=h.b;return c.setAttribute("color",new Qt(u,3)),this.parts.push(c),this}box(e,t,n,s,r=0,a=0,o=0,l=0){return this.add(new en(e,t,n),s,r,a+t/2,o,0,l)}cyl(e,t,n,s,r=0,a=0,o=0,l=14){return this.add(new mn(t,e,n,l),s,r,a+n/2,o)}facet(e,t,...n){let s=e.index?e.toNonIndexed():e.clone();return s.computeVertexNormals(),this.add(s,t,...n)}cone(e,t,n,s=0,r=0,a=0,o=6,l=0){return this.facet(new $n(e,t,o),n,s,r+t/2,a,0,l)}beam(e,t,n,s,r,a,o,l){let c=new L(e,t,n),h=new L(s,r,a),d=h.clone().sub(c),u=new en(o,d.length(),o);return u.applyQuaternion(new Dt().setFromUnitVectors(new L(0,1,0),d.normalize())),c.add(h).multiplyScalar(.5),this.add(u,l,c.x,c.y,c.z)}gable(e,t,n,s,r=0,a=0,o=0,l=0){let c=new Vt([new he(-n/2,0),new he(n/2,0),new he(0,t)]),h=new nn(c,{depth:e,bevelEnabled:!1});return h.translate(0,0,-e/2),h.rotateY(Math.PI/2),this.add(h,s,r,a,o,0,l)}geo(){let e=qu(this.parts);return this.parts.forEach(t=>t.dispose()),this.parts=[],e}mesh(e,t=!0){let n=new _t(this.geo(),e);return n.castShadow=t,n.receiveShadow=!0,n}},O={ink:"#1b2a49",red:"#bf4a33",sun:"#dcab5b",cream:"#f3e8d6",white:"#f7f6f2",teal:"#2f6d78",deep:"#274566",pink:"#c98b74",grass:"#7f9f72",pine:"#2a5550",brick:"#96482f",steel:"#8b9aa8",glass:"#bcd6d6"};var bs=19,bc=3,Yu=(i,e,t)=>i+(e-i)*t;function Vn(i,e,t,n=new L){let s=Math.max(0,(i-.68)/.32),r=Math.max(0,(.14-i)/.14),a=1-Math.pow(s,3.2),o=1-Math.pow(s,1.55),l=bc/2*Yu(o,a,Math.pow(e,1.7))*(1-r*r*(.18+.5*(1-e)));l*=Yu(.72,1,Math.min(1,e*3.2));let c=-bs/2+i*bs+Math.pow(s,1.5)*1.5*Math.pow(e,1.3)-r*.2*e,h=-.9+e*3.05+Math.pow(s,2.2)*.55*e+r*.15*e;return n.set(c,h,l*t)}function vr(i,e,t=56,n=6,s=0,r=1,a=0,o=!1){let l=[],c=[],h=[],d=new L;for(let f of[1,-1]){let g=l.length/3;for(let S=0;S<=n;S++)for(let p=0;p<=t;p++){let m=s+(r-s)*p/t;Vn(m,i+(e-i)*S/n,f,d),l.push(d.x+a*.5,d.y,d.z+a*f),h.push(f>0?p/t:1-p/t,S/n)}for(let S=0;S<n;S++)for(let p=0;p<t;p++){let m=g+S*(t+1)+p,y=m+t+1;f>0?c.push(m,m+1,y,m+1,y+1,y):c.push(m,y,m+1,m+1,y,y+1)}}let u=new wt;return u.setAttribute("position",new tt(l,3)),o&&u.setAttribute("uv",new tt(h,2)),u.setIndex(c),u.computeVertexNormals(),u}function Sc(i,e,t,n=0,s=1){let r=[],a=new L,o=new L,l=new L,c=new L,h=8;for(let u=0;u<h;u++){let f=n+(s-n)*u/h,g=n+(s-n)*(u+1)/h;Vn(i,f,-1,a),Vn(i,f,1,o),Vn(i,g,-1,l),Vn(i,g,1,c);for(let S of[a,o,c,a,c,l])r.push(S.x,S.y,S.z)}let d=new wt;d.setAttribute("position",new tt(r,3)),d.computeVertexNormals(),t.add(d,e)}function y3(i,e,t=.16){let n=[],s=new L,r=new L,a=new L,o=new L,l=40;for(let h=0;h<l;h++){Vn(h/l,1,-1,s),Vn(h/l,1,1,r),Vn((h+1)/l,1,-1,a),Vn((h+1)/l,1,1,o);for(let d of[s,r,o,s,o,a])n.push(d.x,d.y-t,d.z*.97)}let c=new wt;c.setAttribute("position",new tt(n,3)),c.computeVertexNormals(),i.add(c,e)}function M3(i){let e=document.createElement("canvas");e.width=1024,e.height=200;let t=e.getContext("2d");if(i){let r=900*i.height/i.width,a=(200-r)/2;for(let o=0;o<16;o++)t.drawImage(i,62+Math.cos(o/16*6.283)*3.2,a+Math.sin(o/16*6.283)*3.2,900,r);t.globalCompositeOperation="source-in",t.fillStyle="#f3e8d6",t.fillRect(0,0,1024,200)}let n=new Hs(e);return n.anisotropy=8,n}function Zu(i){let e=new Pt,t=new ut;t.add(vr(0,.33),O.brick).add(vr(.33,.345,56,1),O.cream).add(vr(.345,.93),O.ink).add(vr(.93,1,56,1),O.cream),Sc(0,O.brick,t,0,.33),Sc(0,O.ink,t,.33,.93),Sc(0,O.cream,t,.93,1),y3(t,"#7d4a3c");let n=-bs/2+2.5,s=2;t.box(1.3,4.3,2.4,O.white,n,s,0);for(let x=0;x<4;x++)t.box(1.34,.14,2.2,"#3a4f6b",n,s+.65+x*.72,0);t.box(1,.62,3.2,O.white,n+.22,s+4.3,0).box(1.04,.26,3.04,O.ink,n+.24,s+4.46,0).box(1.16,.06,3.3,O.steel,n+.2,s+4.92,0);for(let x of[1,-1]){for(let C=0;C<26;C++)t.box(.025,.26,.025,O.cream,-bs/2+.4+C*.52,2.14,x*bc*.475);t.box(13.1,.025,.025,O.cream,-bs/2+6.9,2.4,x*bc*.475),t.box(1.1,.3,.34,O.red,n-.1,s+1.5,x*1.38).box(.9,.1,.3,O.white,n-.1,s+1.8,x*1.38)}t.box(.08,1.1,.08,O.ink,n,s+5.1,0).box(.1,.1,1,O.cream,n,s+5.75,0).cyl(.22,.22,.3,O.white,n-.3,s+5.1,.8),t.box(.8,3.1,1.1,O.ink,n-1.25,s,0).box(.84,.34,1.14,O.cream,n-1.25,s+2.3,0).box(.5,.4,.3,O.steel,n-1.25,s+3.1,.2).box(.5,.4,.3,O.steel,n-1.25,s+3.1,-.25);let r=bs/2-.9;t.cyl(.09,.05,2.6,O.cream,r,2.4,0,8).box(.06,.06,.9,O.cream,r,4.2,0).box(.4,.2,.24,O.steel,r-.5,2.3,.4).box(.4,.2,.24,O.steel,r-.5,2.3,-.4),t.box(.12,.95,2.75,O.cream,r-1.35,2.15,0);for(let x of[1,-1])t.box(.08,.26,.07,O.steel,r+.55,1.5,x*.74,x*.7);let a=Bt({side:Ht});e.add(t.mesh(a));let o=new _t(vr(.62,.84,30,3,.735,.925,.02,!0),Bt({vertexColors:!1,map:M3(i),transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2}));e.add(o);let l=.465,c=.44,h=1.08,d=new ut;d.box(h,c*.96,l*.95,"#fff");for(let x of[1,-1]){d.box(.03,c*.8,.03,"#ddd",x*h/2,.05,.09).box(.03,c*.8,.03,"#ddd",x*h/2,.05,-.09).box(.02,c*.96,.015,"#ccc",x*h/2,0,0);for(let C=0;C<8;C++)d.box(.05,c*.78,.03,"#eee",-h/2+.14+C*.12,.06,x*l*.475)}let u=[O.red,O.red,O.brick,O.sun,O.teal,O.deep,O.deep,O.cream,"#637089","#637089","#3f6f93"],f=Ss(11),g=[],S=[5,6,7,7,6,7,7,6,6,5,4];for(let x=0;x<11;x++)for(let C=0;C<6;C++){let A=S[x]-(f()<.3?1:0)-(x==10&&(C==0||C==5)?9:0)-(x==9&&(C==0||C==5)?1:0);for(let U=0;U<A;U++)g.push([n+1.5+x*1.14,1.98+U*c,(C-2.5)*l])}let p=new oi(d.geo(),Bt(),g.length),m=new lt;g.forEach((x,C)=>{p.setMatrixAt(C,m.makeTranslation(...x)),p.setColorAt(C,new $e(u[Math.floor(f()*u.length)]))}),p.castShadow=p.receiveShadow=!0,e.add(p);let y=new ut;for(let x=0;x<4;x++)for(let C=-4;C<=4;C++)f()<.8&&y.box(.03,.13,.15,"#fff",n+.67,s+.68+x*.72,C*.25);for(let x=-6;x<=6;x++)y.box(.03,.2,.16,"#fff",n+.77,s+4.49,x*.24);y.box(.12,.12,.12,"#fff",r,5,0).box(.12,.12,.12,"#fff",n,s+6.2,0),e.add(new _t(y.geo(),Oi("#ffd27a",.55)));let T=[],b=[],R=26;for(let x of[1,-1]){let C=T.length/3,A=new L;for(let U=0;U<=R;U++){let I=U/R;Vn(1-I*.42,.3,x,A);let D=Math.sin(Math.min(1,I*5)*Math.PI*.5)*.62*Math.exp(-I*3.2),z=.08+I*1.5;T.push(A.x+.12,-.1,A.z,A.x,D,A.z+x*z*.55,A.x-.15,-.12,A.z+x*(z+.35))}for(let U=0;U<R;U++)for(let I=0;I<2;I++){let D=C+U*3+I;b.push(D,D+3,D+1,D+1,D+3,D+4)}}let w=new wt;w.setAttribute("position",new tt(T,3)),w.setIndex(b),w.computeVertexNormals();let _=new _t(new ut().add(w,"#f3fbf6").geo(),Bt({side:Ht}));return _.receiveShadow=!0,e.add(_),e.userData.bow=_,e}function Ju(){let i=new ut,e=new Vt([[-1.1,-.42],[.55,-.42],[1.35,0],[.55,.42],[-1.1,.42]].map(s=>new he(...s))),t=new nn(e,{depth:.5,bevelEnabled:!0,bevelSize:.08,bevelThickness:.08,bevelSegments:1});t.rotateX(-Math.PI/2),i.add(t,O.sun,0,0,0).box(2.1,.08,.9,O.ink,-.1,.02,0).box(1,.5,.66,O.white,-.1,.55,0).box(.7,.34,.6,O.white,0,1.05,0).box(.74,.18,.62,O.ink,0,1.13,0).box(.85,.07,.72,O.red,0,1.39,0).cyl(.03,.02,.8,O.ink,-.25,1.4,0,6).box(.02,.26,.42,O.red,-.25,1.9,.22);let n=new Pt;return n.add(i.mesh(Bt())),n.add(new _t(new ut().box(.1,.1,.1,"#fff",-.25,2.2,0).geo(),Oi("#fff3c4",.9))),n}var En={land:{can:[[[[-391.46,-58.5],[-390.84,-58.12],[-390.74,-57.37],[-391.08,-56.88],[-392.04,-56.73],[-391.25,-56.36],[-390.54,-57.64],[-389.38,-57.62],[-390.86,-55.73],[-391.61,-54.57],[-392.8,-54.78],[-393.08,-55.45],[-392.35,-55.3],[-392.94,-56.3],[-392.89,-57.54],[-392.21,-58.99]]],[[[-385.37,-39.89],[-384.43,-38.96],[-383.39,-38.28],[-381.93,-37.12],[-381.52,-34.31],[-381.57,-33.41],[-381.28,-32.84],[-380.05,-31.48],[-379.84,-30.77],[-379.78,-28.48],[-379.42,-28.88],[-379.44,-27.79],[-380.36,-27.55],[-381.06,-28.04],[-382.6,-29.53],[-383.38,-30.57],[-382.35,-31.41],[-383.6,-31.73],[-383.92,-31.58],[-384.56,-32.51],[-383.98,-32.72],[-385,-34.28],[-385.75,-34.46],[-385.47,-35.14],[-384.92,-35.24],[-385.36,-36.4],[-385.76,-36.86],[-386.35,-36.79],[-386.26,-37.94],[-387.68,-38.45],[-387.28,-39.75],[-386.62,-39.64],[-386.38,-39.21],[-386.06,-39.9],[-387.54,-40.1],[-387.8,-41.33],[-386.65,-41.4]]],[[[-383.09,-62.87],[-382.88,-63.78],[-383.5,-64.1],[-383.79,-65.22],[-384.37,-65.76],[-385.03,-66.93],[-385.54,-67.11],[-385.28,-67.92],[-385.64,-68.37],[-385.21,-68.95],[-385.72,-69.42],[-385.3,-69.77],[-385.47,-72.92],[-385.64,-75.09],[-385.47,-75.34],[-385.75,-76.8],[-386.31,-77.94],[-386.24,-78.76],[-386.82,-79.95],[-386.49,-81.11],[-386.89,-82.27],[-387.96,-82.21],[-388.77,-82.35],[-388.92,-81.86],[-389.3,-81.96],[-390.07,-80.95],[-390.51,-81.16],[-392.11,-80.86],[-391.78,-82.17],[-392.62,-85.15],[-392.51,-85.65],[-393.02,-86.77],[-392.33,-87.59],[-393.41,-88.11],[-394.22,-87.88],[-394.83,-88.76],[-395.12,-88.55],[-395.79,-89.31],[-378.28,-120.13],[-377.51,-119.51],[-376.87,-119.22],[-375.9,-118.27],[-375.52,-117.28],[-374.97,-116.33],[-374.01,-115.07],[-373.32,-114.43],[-372.45,-113.96],[-371.61,-112.8],[-371.47,-113.26],[-372.03,-113.89],[-371.9,-114.15],[-371.46,-113.96],[-371.78,-114.52],[-371.14,-114.99],[-370.55,-114.69],[-370.08,-115.09],[-369.06,-114.62],[-368.68,-115.23],[-368.16,-114.32],[-368.98,-113.72],[-368.09,-113.74],[-367.2,-113.58],[-366.4,-114.05],[-365.83,-113.77],[-365.84,-114.08],[-365.32,-113.76],[-363.95,-113.96],[-363.51,-113.72],[-363,-114.04],[-362.23,-114.06],[-361.48,-113.54],[-361.02,-113.72],[-360.85,-113.33],[-361.16,-113.06],[-363.63,-112.73],[-365.09,-113.07],[-366.14,-112.61],[-366.75,-112.7],[-368.34,-111.99],[-367.43,-111.28],[-367.06,-112.15],[-365.55,-112.27],[-365.15,-112.64],[-363.99,-112.12],[-364.23,-111.39],[-363.39,-112.05],[-362.68,-112.41],[-361.27,-112.46],[-360.51,-112.35],[-360.53,-111.72],[-359.32,-112.16],[-358.96,-112.56],[-357.88,-112.69],[-358.27,-112.97],[-358.41,-113.48],[-357.94,-113.87],[-357.66,-113.55],[-357.08,-112.3],[-356.92,-110.36],[-356.4,-109.18],[-355.51,-108.41],[-355.08,-108.55],[-355.13,-109.3],[-354.64,-109.88],[-354.47,-109.77],[-353.79,-110.16],[-354.09,-110.4],[-353.28,-110.56],[-353.16,-110.37],[-353.5,-109.24],[-353.15,-108.83],[-354.01,-108.15],[-353.87,-107.88],[-352.71,-107.52],[-351.91,-107.85],[-351.32,-108.64],[-349.84,-108.16],[-349.05,-107.76],[-348.28,-107.1],[-347.49,-105.97],[-346.87,-105.5],[-345.4,-104.75],[-344.38,-103.67],[-343.23,-102.96],[-341.31,-102.09],[-341.51,-102.58],[-340.5,-102.37],[-339.06,-101.19],[-338.28,-99.73],[-338.6,-99.32],[-339.69,-99.6],[-340.41,-99.26],[-340.57,-98.88],[-341.11,-98.58],[-340.69,-98.17],[-339.33,-97.51],[-338.38,-97.17],[-336.32,-96.64],[-334.83,-96.59],[-334.31,-96.7],[-333.83,-96.52],[-332.2,-96.94],[-331.59,-95.86],[-330.69,-95.61],[-330.41,-94.55],[-329.94,-95.03],[-329.05,-93.29],[-329.65,-92.98],[-330.09,-93.21],[-328.41,-90.43],[-328.97,-91.7],[-328.89,-92.52],[-328.66,-92.63],[-327.93,-92.06],[-328.46,-94.02],[-328.39,-94.48],[-328.8,-95.36],[-328.35,-95.92],[-328.33,-96.4],[-327.57,-96.36],[-325.94,-96.61],[-325.84,-97.03],[-324.7,-97.6],[-324.89,-98.03],[-325.82,-97.74],[-326.16,-97.21],[-326.71,-97.36],[-327.09,-97.17],[-327.85,-97.39],[-328.14,-96.86],[-329.04,-96.93],[-329.7,-97.58],[-328.84,-98.57],[-327.35,-98.6],[-325.12,-99.08],[-324.38,-98.64],[-324.2,-98.22],[-324.15,-97.28],[-323.82,-96.77],[-322.97,-96.29],[-322.76,-95.65],[-322.29,-95.48],[-321.04,-95.63],[-319.85,-94.39],[-319.06,-94.01],[-317.97,-93.75],[-316.05,-94.1],[-314.9,-93.91],[-313.66,-93.47],[-312.59,-93.78],[-313.04,-94.32],[-312.89,-94.69],[-311.79,-93.31],[-311,-92.92],[-310.47,-93.29],[-310.53,-93.76],[-311.4,-94.25],[-312.05,-94.02],[-312.57,-94.64],[-312.45,-94.88],[-312.85,-95.74],[-312.14,-95.52],[-311.41,-95.73],[-311.6,-96.23],[-310.51,-95.91],[-310.06,-95.18],[-309.13,-95.33],[-309.67,-94.46],[-308.37,-95.08],[-308.89,-93.04],[-309.16,-92.44],[-308.85,-91.61],[-308.07,-91.68],[-308.19,-91.2],[-307.76,-91.28],[-307.59,-90.55],[-308.21,-90.4],[-308.64,-90.61],[-309.23,-90.53],[-308.45,-89.58],[-308.56,-90.37],[-307.97,-90.21],[-307.49,-90.43],[-307.29,-91.45],[-307.6,-92.74],[-307.9,-93.21],[-307.53,-94.22],[-306.96,-94.43],[-306.52,-94.26],[-305.47,-95.15],[-304.9,-95.77],[-304.09,-96.28],[-304.41,-96.33],[-304.46,-97.24],[-304.79,-97.63],[-305.11,-96.88],[-305.8,-96.75],[-305.93,-97.35],[-305.11,-98.12],[-305.39,-98.19],[-305.38,-98.76],[-304.33,-99.1],[-304.55,-98.43],[-304.02,-98.95],[-304.37,-99.45],[-305.4,-99.25],[-305.97,-99.94],[-306.29,-99.71],[-308.26,-100.66],[-308.93,-101.7],[-308.98,-102.4],[-308.44,-103.1],[-307.88,-103.1],[-307.91,-103.61],[-308.36,-103.43],[-308.91,-104.03],[-308.61,-105.58],[-307.94,-106],[-307.28,-105.73],[-307.01,-106.23],[-307.67,-106.37],[-307.67,-106.61],[-306.64,-107.58],[-305.64,-107.79],[-305.27,-107.08],[-304.49,-107.07],[-304.42,-106.65],[-303.64,-106.05],[-303.16,-105.38],[-303.07,-104.74],[-303.23,-104.01],[-302.29,-103.32],[-301.64,-102.08],[-301.38,-102.27],[-300.96,-101.72],[-301.66,-101.59],[-302.19,-101.91],[-302.5,-101.46],[-301.63,-101.23],[-303.12,-99.96],[-302.47,-100.01],[-301.52,-99.47],[-300.66,-99.89],[-300.5,-99.52],[-299.29,-99.4],[-299.73,-98.64],[-300.41,-98.62],[-299.59,-98],[-299.12,-97.15],[-299.28,-95.77],[-298.64,-94.99],[-298.11,-95.95],[-297.8,-97.71],[-297.29,-98.47],[-296.81,-98.62],[-295.07,-97.08],[-294.62,-95.65],[-294.68,-95.15],[-295.51,-95.19],[-295.41,-93.98],[-295.18,-93.32],[-293.49,-91.27],[-292.3,-92.55],[-292.08,-93.69],[-291.43,-94.63],[-291.14,-95.98],[-291.19,-96.64],[-290.86,-97.17],[-289.79,-97.26],[-290.2,-97.47],[-289.85,-98.32],[-290.76,-98.81],[-290.89,-99.91],[-291.05,-100.25],[-290.96,-100.95],[-290.3,-100.85],[-289.71,-101.05],[-289.05,-101.05],[-288.07,-100.66],[-286.37,-100.79],[-285.95,-100.66],[-286.52,-100.09],[-285.76,-99.86],[-285.45,-99.33],[-285.13,-99.46],[-284.21,-99.28],[-284.05,-99.02],[-284.99,-98.08],[-284.02,-98.07],[-283.78,-97.41],[-284.76,-96.58],[-285.27,-96.71],[-285.82,-96.43],[-285.16,-95.42],[-284.82,-95.55],[-284.9,-94.88],[-284.64,-94.44],[-283.58,-93.58],[-283.28,-93.12],[-283.42,-91.75],[-284.12,-91.29],[-284.6,-90.4],[-285.3,-89.67],[-285.83,-89.49],[-286.38,-88.85],[-286.77,-88.72],[-287.56,-89.81],[-288.08,-89.98],[-288.72,-90.8],[-289.28,-90.97],[-289.27,-90.64],[-288.01,-89.65],[-287.27,-88.38],[-287.39,-88.08],[-288.09,-88.32],[-288.38,-87.87],[-289.7,-88.49],[-290.47,-89.17],[-291.26,-88.95],[-292.26,-88.93],[-292.44,-88.49],[-292.13,-88.15],[-291.07,-87.72],[-291.11,-87.09],[-293.2,-84.46],[-294.41,-84.38],[-295.71,-85.32],[-297.67,-86.49],[-297.84,-86.24],[-299.91,-86.56],[-300.65,-86.49],[-299.96,-86.05],[-299.86,-86.38],[-298.18,-85.98],[-297.72,-85.73],[-296.72,-84.67],[-296.22,-84.31],[-294.82,-84.1],[-293.36,-84.09],[-292.69,-83.89],[-292.67,-83.38],[-293.08,-82.45],[-294.11,-80.77],[-294.47,-79.92],[-295.77,-79.13],[-296.51,-79.55],[-296.3,-79.07],[-297.25,-79.24],[-297.63,-79.81],[-298.11,-79.6],[-297.69,-78.94],[-298.27,-79.02],[-297.97,-78.34],[-298.38,-77.71],[-298.92,-77.79],[-299.44,-77.46],[-300.81,-78],[-302.3,-78.25],[-304.32,-79.2],[-304.8,-79.66],[-304.57,-78.56],[-304.03,-78.46],[-304.23,-78.88],[-302.03,-77.94],[-302.53,-77.4],[-302.21,-77.37],[-301.37,-77.89],[-300.41,-77.16],[-299.31,-76.56],[-299.19,-75.63],[-299.52,-74.98],[-300.62,-74.41],[-301.73,-74.64],[-302.35,-74.47],[-302.13,-73.94],[-301.59,-73.78],[-302.72,-73.4],[-303.14,-72.74],[-302.68,-71.9],[-303.88,-72.7],[-303.41,-72.1],[-303.63,-71.61],[-304.73,-71.03],[-304.22,-70.33],[-305.01,-69.69],[-305.77,-68.51],[-305.93,-67.4],[-306.97,-64.98],[-307.31,-63.12],[-307.39,-60.34],[-307.58,-59.61],[-307.28,-58.85],[-306.42,-58.06],[-306.56,-56.35],[-306.26,-57.7],[-305.93,-58.24],[-304.32,-58.19],[-303.16,-54.16],[-302.71,-52.89],[-302.61,-52.08],[-303.23,-50.67],[-302.47,-50.84],[-299.77,-51.95],[-298.65,-51.9],[-296.91,-50.92],[-295.08,-50.43],[-293.14,-48.91],[-291.94,-47.25],[-288.04,-45.81],[-286.6,-44.62],[-286.85,-43.46],[-286.23,-44.37],[-285.44,-44.33],[-283.69,-44.7],[-281.32,-44.27],[-280.66,-44.28],[-280.01,-43.72],[-279.73,-42.96],[-279.98,-41.01],[-279.85,-40.28],[-279.12,-38.83],[-279.14,-37.94],[-278.91,-36.5],[-279.02,-35.2],[-278.4,-34.63],[-277.15,-32.87],[-277.65,-32.18],[-277.04,-32.33],[-275.55,-31.36],[-274.7,-30.55],[-274.01,-29.05],[-274.04,-28.7],[-273.13,-28.71],[-272.12,-28.13],[-272.18,-29.1],[-271.85,-30.11],[-271.51,-30.4],[-270.71,-29.81],[-270.23,-28.74],[-269.99,-30.05],[-270.72,-30.96],[-270.5,-31.97],[-269.88,-33.3],[-270.18,-34.28],[-270.64,-34.8],[-270.77,-35.76],[-271.29,-36.49],[-272.17,-39.23],[-271.86,-39.8],[-272.07,-40.46],[-272.68,-40.79],[-273.97,-43.15],[-272.38,-44.14],[-271.15,-45.11],[-270.34,-45.94],[-269.02,-47.95],[-268.19,-49.95],[-268.14,-51.02],[-268.45,-53.21],[-269.05,-55.16],[-269.8,-56.62],[-270.52,-57.59],[-271.79,-58.53],[-272.54,-58.86],[-273.74,-59.86],[-273.69,-60.77],[-272.61,-62.9],[-272.87,-63.25],[-272.72,-64.1],[-272.24,-64.2],[-272,-64.7],[-272.12,-65.69],[-273.08,-67.11],[-272.84,-67.7],[-273.43,-67.92],[-273.18,-68.72],[-274.31,-68.53],[-273.65,-70.19],[-273.81,-71.1],[-273.44,-71.63],[-274.4,-72.32],[-274.97,-73.62],[-274.98,-74.61],[-273.79,-75.65],[-272.83,-75.61],[-270.68,-75.13],[-270.37,-74.92],[-269.77,-75.28],[-269.14,-75.2],[-268.29,-74.75],[-268.38,-75.12],[-266.91,-76.44],[-266.65,-76.43],[-264.98,-75.44],[-264.45,-75.25],[-264.55,-74.38],[-264.1,-74.8],[-263.5,-74.56],[-262.93,-73.79],[-262.69,-74.15],[-262.2,-73.96],[-262.46,-73.19],[-261.39,-72.27],[-259.96,-72.17],[-259.11,-72.42],[-258.58,-71.77],[-257.87,-72.08],[-257.5,-72.56],[-257.24,-71.82],[-257.53,-71.23],[-257.53,-70.2],[-257.07,-69.4],[-257.02,-68.81],[-257.53,-68.45],[-258.79,-68.02],[-257.15,-68.23],[-256.45,-67.28],[-256.34,-65.92],[-255.77,-66.03],[-255.56,-65.04],[-255.59,-64.11],[-256.1,-64.29],[-256.74,-63.38],[-255.93,-63.28],[-255.08,-64.3],[-253.95,-64.67],[-253.25,-64.33],[-252.5,-62.9],[-252.65,-61.5],[-253.52,-60.82],[-252.64,-61.22],[-252.43,-61.61],[-252.33,-63.26],[-251.73,-62.8],[-251.54,-63.17],[-250.96,-61.57],[-250.97,-62.51],[-250.09,-63.68],[-249.38,-64.36],[-249.32,-65.15],[-249.03,-65.5],[-248.03,-64.83],[-248.55,-65.74],[-248,-67.14],[-248.09,-68.92],[-248.38,-69.92],[-248.05,-70.49],[-247.97,-71.96],[-247.63,-72.41],[-246.89,-71.94],[-247.38,-71.12],[-246.5,-71.6],[-246.2,-71.31],[-246.01,-70.39],[-245.78,-70.8],[-244.82,-69.78],[-245.12,-69.24],[-244.54,-68.87],[-244.19,-69.21],[-243.86,-68.38],[-244.61,-67.78],[-243.61,-68.31],[-242.67,-67.74],[-242.07,-67.05],[-242.83,-65.87],[-242.26,-65.86],[-241.32,-66.53],[-241.36,-65.24],[-241.57,-64.72],[-240.66,-65.27],[-240.06,-64.68],[-239.11,-64.51],[-238.93,-63.49],[-239.72,-62.58],[-238.96,-62.79],[-238.39,-62.66],[-238.47,-62.06],[-237.68,-62.03],[-236.85,-61.56],[-236.5,-60.24],[-237.94,-59.84],[-238.97,-59.95],[-237.05,-59.38],[-237.52,-58.91],[-236.19,-58.94],[-236.62,-58.23],[-235.87,-58.41],[-235.51,-57.79],[-235.76,-57.48],[-234.64,-57.27],[-234.42,-57.76],[-233.73,-57.37],[-233.17,-57.44],[-233.12,-56.86],[-232.44,-56.35],[-232.75,-54.37],[-232.14,-55.37],[-231.29,-55.99],[-230.99,-55.59],[-230.43,-55.7],[-230.69,-54.33],[-230.09,-55.93],[-229.47,-55.93],[-228.57,-54.87],[-227.67,-54.91],[-226.9,-55.66],[-226.68,-55.28],[-225.27,-54.9],[-225.62,-53.94],[-226.52,-53.44],[-226.95,-52.74],[-227.11,-51.87],[-227.71,-51.59],[-228.66,-50.35],[-229.37,-50.1],[-229.73,-48.91],[-230.36,-48.95],[-229.48,-48.51],[-229.68,-47.45],[-228.92,-48.78],[-228.02,-49.73],[-227.06,-51.58],[-226.01,-52.46],[-226.54,-52.38],[-226.43,-52.93],[-224.68,-53.29],[-223.64,-52.27],[-223.52,-51.91],[-224.05,-51.15],[-223.46,-50.63],[-222.81,-52.1],[-222.05,-52.52],[-221.6,-52.06],[-221.02,-52.12],[-219.77,-50.92],[-219.63,-50.01],[-218.88,-48.68],[-219.86,-47.84],[-218.75,-48.11],[-218.38,-47.6],[-218.89,-47.43],[-218,-47.2],[-217.84,-46.79],[-218.23,-45.68],[-219.62,-42.98],[-220.38,-42.78],[-221.35,-42.18],[-221.76,-41.55],[-222.68,-41.14],[-223.56,-38.43],[-224.17,-36.91],[-224.91,-35.58],[-227.64,-34.4],[-228.52,-33.67],[-229.15,-34.04],[-231.09,-33.72],[-232.24,-33.09],[-233.48,-32.99],[-234.46,-32.53],[-235.3,-32.45],[-236.1,-32.07],[-237.09,-31.98],[-238.98,-30.91],[-239.86,-30.71],[-240.68,-29.53],[-241,-26.59],[-242.55,-25.77],[-243.67,-24.39],[-244.21,-23.47],[-244.86,-21.36],[-245.41,-20.4],[-247.32,-20.68],[-248.98,-20.7],[-248.45,-20.43],[-247.6,-20.56],[-245.85,-20.18],[-245.55,-19.92],[-245.62,-18.73],[-246.57,-16.71],[-246.95,-15.37],[-248.05,-13.61],[-249.51,-12.81],[-251.21,-10.7],[-251.92,-10.21],[-252.8,-7.97],[-253.4,-7.74],[-254.07,-6.69],[-253.79,-6.06],[-254.68,-5.28],[-255.45,-4.25],[-256.61,-3.58],[-258.11,-1.21],[-258.76,-.61],[-259.43,.58],[-260.09,2.56],[-265.26,3.35],[-266.39,4.2],[-265.9,5.7],[-265.37,6.48],[-265.64,6.98],[-268.75,9.28],[-271.55,10.29],[-274.57,12.93],[-275.28,13],[-276.3,12.41],[-276.67,11.83],[-276.61,10.43],[-275.28,8.89],[-275.09,6.94],[-274.56,4.73],[-276.46,-2.76],[-279.4,-4.51],[-279.15,-5.3],[-279.58,-5.79],[-280.52,-5.57],[-281.25,-7.51],[-282.19,-7.04],[-282.81,-7.76],[-283.15,-8.87],[-287.34,-11.34],[-292.48,-14.37],[-293.06,-14.18],[-294.71,-13.08],[-296.54,-13.01],[-296.81,-13.45],[-298.47,-13.37],[-298.72,-13.77],[-300.44,-13.15],[-302.11,-14.34],[-302.72,-14.08],[-302.94,-14.76],[-304.19,-15.53],[-305.15,-15.57],[-305.98,-15.18],[-306.85,-15.77],[-308.27,-16.17],[-308.7,-17.29],[-308.79,-18.59],[-309.52,-18.89],[-309.59,-17.28],[-377.52,-29.56],[-377.73,-30],[-378.19,-29.73],[-378.2,-31],[-377.48,-31.07],[-378.2,-31.38],[-377.52,-32.67],[-378.17,-31.89],[-378.72,-31.8],[-379.43,-32.49],[-379.58,-33.3],[-378.9,-33.05],[-379.11,-34.1],[-379.95,-33.93],[-380.37,-34.24],[-380.76,-35.34],[-380.81,-37.17],[-380.04,-37.89],[-379.81,-38.65],[-380.68,-37.55],[-382.79,-38.21],[-383.8,-38.88],[-383.64,-39.08],[-382.34,-38.94],[-383.45,-39.27],[-383.69,-39.63],[-383.19,-40.95],[-383.66,-40.49],[-384.7,-40.67],[-385.37,-41.49],[-385.72,-42.37],[-385.12,-43.4],[-383.99,-43.98],[-382.59,-43.67],[-384.03,-44.24],[-385.07,-43.6],[-385.22,-44.55],[-384.29,-46.55],[-383.25,-46.9],[-382.58,-46.81],[-382.42,-47.39],[-381.57,-48.03],[-383.42,-46.97],[-384.13,-46.93],[-385.59,-45.23],[-385.57,-46.92],[-384.62,-47.26],[-384.29,-48.1],[-385.06,-47.65],[-383.84,-49.64],[-384.53,-49.54],[-384.37,-50.92],[-384.49,-51.43],[-385.21,-52.29],[-384.84,-53.39],[-384.19,-53.4],[-384.52,-52.89],[-383.97,-52.03],[-383.84,-53.61],[-383.26,-53.73],[-383.52,-54.11],[-384.19,-54.03],[-385.04,-53.47],[-385.6,-52.57],[-386.43,-52.26],[-386.68,-53.74],[-387.29,-54.8],[-386.35,-55.55],[-386,-56.12],[-384.97,-56.12],[-386.01,-56.34],[-386.34,-57.58],[-384,-59.97],[-382.84,-60.83],[-383.16,-61.41],[-383.64,-60.52],[-384.5,-59.7],[-383.88,-60.8],[-383.55,-62.19]]],[[[-324.73,-122.06],[-324.11,-121.96],[-324.03,-121.61],[-324.46,-121.3],[-323.57,-121.45],[-323.11,-121.25],[-322.96,-120.7],[-322.59,-121.01],[-322.77,-121.38],[-322.07,-121.64],[-321.39,-121.39],[-321,-121.11],[-320.9,-120.58],[-321.67,-119.1],[-322.04,-118.85],[-323.64,-118.62],[-324.56,-118.99],[-325.36,-118.95],[-325.9,-119.2],[-325.98,-119.43],[-327.04,-119.08],[-328.58,-119.07],[-329.24,-118.78],[-330.45,-118.61],[-331.64,-118.61],[-332.37,-118.73],[-333.27,-119.09],[-334.13,-119.96],[-333.72,-120.15],[-332.49,-120.19],[-331.74,-120.32],[-330.22,-120.08],[-329.79,-120.14],[-329.03,-120.49],[-330.81,-120.58],[-331.25,-120.91],[-331.82,-120.73],[-332.92,-120.87],[-333.07,-121.33],[-332.35,-121.76],[-332.95,-121.78],[-333.1,-121.99],[-333.45,-121.5],[-333.86,-121.73],[-333.95,-121.17],[-334.9,-121.1],[-335.1,-121.49],[-335.48,-121.53],[-335.83,-121.28],[-336.36,-121.63],[-336.74,-122.12],[-337.49,-122.28],[-338.15,-122.6],[-338.21,-122.88],[-337.46,-123.21],[-335.95,-122.87],[-334.83,-122.95],[-334.47,-123.11],[-335.8,-123.17],[-337.18,-123.51],[-337.01,-123.89],[-336.16,-123.84],[-334.87,-123.61],[-334.16,-123.59],[-336.03,-124.02],[-336.43,-124.27],[-336.27,-124.64],[-335.64,-124.81],[-333.91,-124.3],[-333.99,-124.45],[-335.03,-124.82],[-334.61,-125.24],[-333.77,-125.2],[-333.13,-125.05],[-332.7,-124.8],[-332.34,-124.03],[-331.41,-123.96],[-330.79,-123.67],[-329.79,-122.7],[-330.11,-122.48],[-329.37,-122.25],[-329.15,-121.63],[-328.87,-121.39],[-328.03,-121.24],[-326.12,-120.74],[-325.82,-121.24],[-326.93,-121.91],[-327,-122.11],[-326.37,-122.26],[-326.3,-122.49],[-326.63,-122.84],[-327.37,-123.32],[-327.31,-123.54],[-326.69,-123.71],[-325.84,-124.21],[-325.12,-124.24],[-324.65,-123.93],[-324.9,-123.68],[-324.86,-123.15],[-324.41,-122.5],[-324.82,-122.24]]],[[[-335.84,-113.8],[-334.24,-113.75],[-334.14,-114.14],[-333.61,-114.53],[-332.93,-114.4],[-331.95,-113.87],[-330.9,-113.08],[-331.12,-112.67],[-332.07,-112.16],[-331.78,-111.91],[-331.06,-112.29],[-330.93,-111.95],[-330.28,-112.37],[-329.34,-112.6],[-329.27,-112.9],[-329.74,-113.32],[-329.8,-113.81],[-328.85,-113.55],[-327.67,-112.5],[-327.55,-112.06],[-327.16,-111.67],[-326.84,-109.15],[-326.46,-108.71],[-325.47,-109.15],[-325.37,-109.38],[-325.83,-110.29],[-326.14,-113.44],[-325.63,-113.71],[-325.7,-114.14],[-325.25,-114],[-324.42,-113.43],[-324.13,-113.65],[-323.47,-113.29],[-322.56,-112.57],[-322.06,-111.78],[-321.95,-110.56],[-321.48,-108.71],[-321.01,-107.69],[-321.11,-106.9],[-321.49,-106.26],[-320.68,-104.9],[-319.44,-103.89],[-319.29,-104.36],[-318.87,-103.86],[-317.74,-102.92],[-317.19,-102.8],[-317.11,-102.34],[-316.44,-102.32],[-316.19,-101.89],[-316.24,-100.8],[-316.7,-100.72],[-317.13,-101.3],[-317.4,-100.85],[-318.3,-101.45],[-318.93,-101.09],[-319.04,-100.52],[-319.52,-100.62],[-320.18,-101.12],[-320.37,-101],[-319.79,-100.37],[-319.94,-99.42],[-319.55,-99.84],[-318.78,-100.22],[-318.3,-100.21],[-318.04,-99.9],[-318.23,-99.48],[-317.86,-99.21],[-317.99,-98.54],[-319.78,-98.03],[-320.73,-98.09],[-322.14,-98.69],[-322.53,-98.54],[-323.38,-98.83],[-323.16,-99.37],[-324.75,-99.84],[-325.15,-100.06],[-325.28,-100.86],[-325.66,-101.01],[-326.41,-100.21],[-327.17,-99.7],[-328.73,-99.72],[-329.79,-99.28],[-331.53,-99.13],[-333.82,-99.27],[-336.83,-99.75],[-337.35,-101.12],[-337.2,-102.38],[-338.15,-102.87],[-340.2,-103.43],[-341.54,-104.32],[-342.11,-105.89],[-341.88,-106.81],[-340.91,-106.81],[-337.72,-106.49],[-334.72,-105.48],[-333.07,-105.42],[-333.73,-106.05],[-335.22,-106.96],[-336.12,-107.43],[-337.86,-107.6],[-339.68,-107.94],[-340.16,-108.19],[-341.21,-108.4],[-342.1,-108.74],[-342.91,-109.87],[-343.01,-110.18],[-342.18,-110.53],[-339.7,-110.55],[-338.86,-110.48],[-338.92,-110.8],[-337.94,-110.56],[-338.26,-110.89],[-340.15,-111.04],[-341.63,-111.26],[-342.29,-111.6],[-342.15,-111.87],[-341.42,-112.12],[-342.39,-112.33],[-343.09,-112.69],[-343.2,-112.98],[-342.93,-113.66],[-342.24,-114.08],[-341.59,-114.21],[-341.85,-114.84],[-341.15,-115.32],[-339.62,-115.82],[-338.51,-115.98],[-335.43,-116.22],[-334.81,-115.75],[-334.79,-115.1],[-335.03,-114.48]]],[[[-342.18,-120.41],[-341.73,-120.55],[-341.36,-120.43],[-341.4,-119.91],[-340.38,-120.29],[-339.54,-120.12],[-338.52,-119.54],[-337.07,-117.83],[-336.52,-117.28],[-336.56,-116.72],[-338.22,-116.55],[-339.83,-116.28],[-342.33,-115.83],[-343.28,-115.03],[-343.91,-114.83],[-344.55,-114.92],[-345.5,-113.22],[-345.89,-112.91],[-347.28,-112.94],[-347.64,-113.25],[-348.44,-112.89],[-349.63,-112.69],[-350.02,-112.81],[-350.33,-113.36],[-350.41,-114.11],[-350.75,-115.11],[-352.31,-116.7],[-353.1,-117.01],[-352.8,-117.45],[-351.94,-118.11],[-351.18,-118.4],[-350.8,-119.19],[-350.24,-119.2],[-350.44,-119.78],[-349.49,-120.57],[-348.94,-120.73],[-348.25,-121.28],[-348.72,-122.04],[-348.92,-123.38],[-347.13,-123.03],[-345.92,-122.71],[-344.63,-122.52],[-344.04,-122.3],[-343.13,-121.46],[-342.36,-120.9],[-341.83,-120.68]]],[[[-303.91,-117.17],[-303.8,-116.67],[-303.93,-116.19],[-304.57,-116.06],[-305.62,-116.08],[-306.47,-116.56],[-307.31,-116.7],[-308.34,-117.41],[-307.62,-118.24],[-306.94,-118.7],[-306.04,-118.93],[-305.15,-118.82],[-304.19,-118.1],[-303.84,-117.49]]],[[[-313.56,-114.44],[-312.35,-113.69],[-309.97,-114.01],[-309.45,-113.84],[-309.15,-113.28],[-309.39,-113.06],[-310.06,-112.93],[-309.6,-112.44],[-310.41,-112.17],[-311.43,-111.34],[-311.34,-111.13],[-310.67,-111.41],[-309.98,-111.23],[-309.85,-110.81],[-309.42,-110.47],[-309.51,-110.04],[-308.6,-110.22],[-308.48,-109.54],[-309.05,-109.01],[-308.76,-108.64],[-309.05,-108.14],[-308.85,-107.44],[-309.38,-107.33],[-309.82,-106.96],[-310.39,-106.85],[-311.33,-107.02],[-311.48,-107.63],[-311.73,-107.41],[-311.4,-106.29],[-312.16,-105.88],[-312.94,-106.15],[-313.72,-107.5],[-314.94,-108.9],[-315.52,-109.14],[-315.9,-109.55],[-316.63,-109.6],[-316.95,-110.18],[-317.56,-110.6],[-317.97,-111.24],[-317.66,-111.83],[-317.3,-112.06],[-316.68,-111.97],[-315.92,-110.91],[-315.53,-110.77],[-314.6,-110.87],[-314.4,-111.5],[-313.95,-111.42],[-314.19,-111.94],[-314.56,-112.03],[-314.39,-112.37],[-313.69,-112.15],[-314.1,-112.62],[-315.06,-112.5],[-315.86,-113.06],[-315.62,-113.48],[-315.09,-113.52],[-314.46,-112.99],[-314.55,-113.39],[-314.97,-113.68],[-314.94,-114.13],[-314.29,-114.19],[-313.58,-113.98],[-313.9,-114.29]]],[[[-288.91,-84.37],[-288.41,-85.12],[-287.77,-84.86],[-287.39,-84.32],[-286.13,-84],[-285.76,-83.52],[-284.68,-82.9],[-283.51,-82.49],[-282.94,-81.71],[-282.62,-80.66],[-282.99,-80.18],[-281.97,-80.47],[-281.34,-80.37],[-281.04,-80.63],[-279.91,-79.49],[-281.15,-78.16],[-282.95,-78.76],[-283.74,-78.84],[-283.99,-79.67],[-285.07,-79.94],[-285.18,-80.46],[-286.1,-79.98],[-286.28,-79.01],[-287.28,-78.04],[-287.81,-76.92],[-288.4,-76.43],[-289.38,-76.14],[-289.93,-78.13],[-290.11,-78.31],[-291.54,-78.04],[-292.02,-77.68],[-292.65,-77.73],[-292.63,-78.19],[-292.17,-79.02],[-291.04,-79.92],[-291.37,-81.55],[-291.13,-83.26],[-291.09,-84.81],[-290.89,-85.91],[-290.22,-86.76],[-289.63,-86.34],[-289.34,-85.71],[-289.55,-85.27]]],[[[-309.7,-121.44],[-309.74,-121],[-309.51,-120.65],[-309.66,-119.74],[-310.09,-119.51],[-309.42,-119.22],[-309.35,-118.5],[-309.79,-118.78],[-310.14,-118.54],[-310.13,-118.09],[-309.89,-117.69],[-310.41,-117.94],[-310.3,-117.52],[-311.21,-117.43],[-312.44,-117.63],[-312.75,-117.47],[-313.62,-117.62],[-313.9,-118.26],[-313.45,-118.26],[-314.25,-118.66],[-314.21,-118.82],[-313.58,-118.92],[-312.54,-119.39],[-311.97,-119.47],[-313,-119.5],[-314.87,-119.41],[-315.23,-119.49],[-316.8,-119.39],[-317.14,-119.68],[-315.84,-120.34],[-314.9,-119.89],[-315.2,-120.44],[-315.68,-120.88],[-315.16,-121.2],[-315.99,-121.47],[-315.55,-121.85],[-314.83,-121.7],[-314.48,-121.21],[-313.09,-120.24],[-312.62,-120.25],[-313.18,-120.74],[-312.36,-120.75],[-313.57,-121.12],[-312.94,-121.25],[-313.87,-121.56],[-314.19,-121.81],[-313.45,-122.12],[-312.44,-122.06],[-311.77,-121.55],[-311.38,-121.55],[-311.54,-121.96],[-311.08,-122.15]]],[[[-303.4,-114.6],[-302.4,-114.29],[-302,-114.02],[-301.12,-114.19],[-300.31,-114.14],[-299.22,-113.73],[-299.52,-113.16],[-300.07,-112.66],[-301.09,-111.09],[-301.85,-110.23],[-302.27,-110.12],[-303.71,-110.4],[-305.04,-110.28],[-304.38,-109.98],[-304.08,-109.63],[-304.06,-109.19],[-304.55,-108.66],[-304.83,-107.94],[-306.62,-107.98],[-306.66,-109.51],[-307.08,-110.42],[-307.1,-113.28],[-306.72,-113.44],[-305.88,-113.13],[-306.23,-113.58],[-306.31,-114.13],[-305.34,-114.49],[-304.31,-114.48]]],[[[-310.56,-100.12],[-310.22,-100.21],[-309.66,-99.61],[-308.74,-98.98],[-308.07,-97.57],[-307.64,-97.14],[-307.11,-97.09],[-307.82,-96.79],[-309.05,-95.9],[-310.06,-96.19],[-310.84,-96.25],[-312.07,-97.03],[-312.18,-97.41],[-313.03,-97.45],[-314.03,-97.81],[-314.2,-98.23],[-313.99,-98.56],[-313.08,-98.62],[-312.29,-99.15],[-312.38,-99.99],[-311.77,-99.74],[-311.89,-100.59],[-311.08,-100.91],[-310.49,-100.44]]],[[[-221.38,-17.26],[-220.79,-17.48],[-220.93,-16.32],[-220.12,-16.92],[-219.8,-17.91],[-220.46,-17.63],[-219.88,-19.45],[-219.53,-19.04],[-218.59,-19.2],[-218.21,-18.45],[-219.17,-16.7],[-219.8,-16.2],[-221.32,-15.6],[-221.93,-16.04],[-222.35,-16.93],[-222.44,-17.93],[-222.21,-18.61],[-221.97,-20.93],[-221.52,-22],[-221.12,-22.16],[-220.56,-21.14],[-220.37,-18.64]]],[[[-235.75,-9.43],[-236.23,-9.24],[-236.77,-9.63],[-237.03,-11.02],[-238.03,-11.19],[-239.6,-16.92],[-240.95,-17.74],[-242.28,-16.76],[-242.91,-16.92],[-243.07,-17.56],[-243.59,-17.59],[-244.77,-13.98],[-244.65,-12.82],[-244.93,-11.92],[-244.71,-10.45],[-245.43,-8.72],[-245.27,-8.22],[-245.65,-7.39],[-245.99,-7.65],[-246.8,-7.26],[-247.04,-5.97],[-255.45,-4.25],[-252.76,-6.61],[-252.68,-7.53],[-252.21,-9.28],[-251.26,-10.23],[-250.79,-11.07],[-249.52,-12.57],[-248,-13.45],[-246.38,-15.03],[-244.8,-18.89],[-244.67,-19.56],[-243.79,-21.13],[-242.31,-23.05],[-240.91,-24.43],[-238.88,-26.17],[-237.97,-26.81],[-236.46,-27.48],[-234.72,-27.65],[-233.01,-26.95],[-232.74,-26.52],[-233.52,-26.44],[-232.69,-26.02],[-232.61,-24.84],[-233.22,-24.38],[-233.38,-23.75],[-234.34,-22.54],[-234.88,-22.42],[-236.17,-22.76],[-237.27,-21.92],[-235.37,-21.53],[-234.96,-20.91],[-234.49,-21],[-233.5,-22.01],[-232.62,-21.72],[-232.7,-20.11],[-233.39,-18.71],[-232.13,-18.89],[-232.11,-18.13],[-231.4,-17.37],[-230.41,-15.73],[-228.74,-15.9],[-228.91,-15.2],[-227.81,-14.79],[-227.34,-15.02],[-226.64,-14.68],[-225.12,-15.11],[-225.13,-14.7],[-224.42,-14.8],[-223.41,-16.24],[-223,-15.68],[-222,-15.89],[-221.13,-15.06],[-221.48,-14.6],[-220.3,-14.66],[-221.47,-13.65],[-223.47,-11.59],[-225.24,-10.12],[-226.07,-10.05],[-225.74,-9.52],[-226.23,-9.11],[-227.04,-9.58],[-227.67,-8.49],[-227.37,-8.08],[-227.93,-7.05],[-228.34,-5.7],[-229.32,-4.52],[-229.23,-4.02],[-230.28,-3.76],[-230.94,-4.62],[-231.6,-4.52],[-232.15,-5.84],[-232.17,-6.84],[-231.8,-7.84],[-231.07,-8.9],[-231.47,-8.79],[-229.96,-10.84],[-228.72,-12.05],[-228.57,-11.33],[-227.23,-12.51],[-226.33,-13.03],[-228.22,-12.66],[-230.3,-11.88],[-229.34,-14.24],[-230.01,-13.93],[-230.56,-12.93],[-231.87,-11.26],[-232.61,-10.54],[-233.22,-10.52],[-233.9,-9.61],[-234.98,-9.18]]],[[[-216.37,-44.63],[-216.4,-43.94],[-217.31,-43.3],[-216.69,-42.98],[-216.32,-42.34],[-216.83,-37.68],[-216.73,-36.37],[-216.43,-35.79],[-215.9,-37.46],[-215.85,-38.2],[-215.42,-37.68],[-215.01,-38.21],[-214.06,-38.49],[-214.02,-38.02],[-214.77,-36.86],[-214.32,-36.88],[-214.48,-35.82],[-213.95,-36.31],[-213.5,-36.13],[-212.5,-36.75],[-212.12,-35.6],[-211.7,-36.05],[-210.88,-37.64],[-210.5,-36.87],[-210.25,-37.4],[-209.57,-37.79],[-208.59,-37.65],[-208.18,-36.98],[-208.51,-35.67],[-208.94,-35.01],[-207.68,-35.05],[-207.65,-34.35],[-208.11,-33.65],[-207.02,-34.41],[-206.16,-35.6],[-205.91,-34.51],[-206.69,-33.27],[-206.36,-32.95],[-206.59,-31.41],[-206.11,-30.92],[-205.75,-31.13],[-205.56,-32.77],[-204.78,-33.65],[-204.72,-31.53],[-204.26,-30.8],[-204,-32.39],[-203.32,-31.66],[-203.16,-29.64],[-202.79,-28.47],[-202.87,-27.67],[-203.4,-27.72],[-204.12,-27.24],[-204.79,-29.07],[-205.46,-27.33],[-205.8,-27.46],[-205.92,-29.77],[-206.82,-31.11],[-207.47,-31.32],[-207.55,-29.03],[-208.26,-28.78],[-208.58,-26.43],[-209.66,-25.81],[-210.15,-25.9],[-210.11,-26.58],[-209.42,-27.27],[-209.16,-28.71],[-208.6,-29.51],[-209.93,-29.38],[-209.83,-28.68],[-210.9,-28.38],[-211.34,-29.54],[-211.93,-29.17],[-211.98,-28.6],[-213.57,-27.53],[-216.07,-27.04],[-217.05,-26.68],[-218.79,-25.56],[-219.81,-26.54],[-219.78,-27.15],[-218.78,-29.4],[-218.3,-30.08],[-220.29,-29.36],[-219.85,-30.1],[-219.33,-30.05],[-219.31,-32.28],[-218.59,-32.52],[-218.54,-33.23],[-219.07,-33.16],[-219.32,-33.65],[-219.09,-34.45],[-218.48,-34.44],[-219.12,-35.16],[-219.18,-39.69],[-218.94,-40.19],[-219.07,-41.16],[-218.83,-42.46],[-217.67,-44.25],[-216.78,-44.17]]],[[[-293.09,-104.78],[-292.36,-104.95],[-291.62,-105.35],[-290.76,-105.41],[-290.36,-104.93],[-290.16,-106.66],[-290.26,-107.04],[-291.13,-107.12],[-292.23,-108.06],[-291.37,-108.93],[-290.9,-108.91],[-289.82,-108.46],[-290.64,-109.22],[-290.33,-109.47],[-291.44,-109.53],[-291.94,-110.17],[-291.95,-110.77],[-291.44,-111.23],[-289.87,-110.85],[-289.91,-110.97],[-291.64,-111.5],[-291.76,-111.68],[-291.15,-112.45],[-290.28,-112.89],[-289.32,-112.85],[-289.54,-113.11],[-289.29,-113.34],[-287.73,-113.97],[-286.67,-114.08],[-285.84,-113.87],[-285.35,-112.93],[-284.45,-112.43],[-284.36,-111.83],[-283.82,-111.31],[-285.1,-109.76],[-284.44,-110.31],[-284.19,-110.23],[-284.62,-109.48],[-284.2,-109.19],[-284.56,-108.96],[-284.38,-108.53],[-283.75,-109.39],[-283.36,-109.65],[-283.32,-110.24],[-282.94,-110.43],[-282.7,-110.12],[-282.23,-110.37],[-281.68,-110.06],[-281.59,-109.32],[-280.86,-108.89],[-281.39,-109.54],[-281.25,-110.38],[-280.33,-110.28],[-279.69,-110.05],[-279.42,-110.22],[-280.63,-110.49],[-280.99,-110.92],[-280.84,-111.24],[-279.72,-111.85],[-278.69,-111.96],[-277.55,-111.67],[-276.82,-111.79],[-276.15,-111.61],[-275.64,-110.87],[-276.3,-109.74],[-275.34,-110.51],[-274.33,-110.49],[-274.29,-109.85],[-275.1,-109.31],[-274.78,-109.2],[-274.83,-108.29],[-275.03,-107.66],[-274.67,-108.09],[-274.57,-108.94],[-274.32,-109.28],[-273.48,-109.77],[-273.29,-109.64],[-273.84,-108.47],[-273.21,-109.21],[-272.19,-108.38],[-272.5,-109.18],[-272.02,-109.75],[-271.48,-109.62],[-270.76,-109.73],[-269.98,-109.64],[-269.22,-109.2],[-269.13,-108.88],[-269.46,-108.35],[-270.02,-108.23],[-271.04,-107.07],[-270.54,-107.18],[-270.19,-107.88],[-269.8,-108.07],[-268.89,-108.04],[-268.38,-108.59],[-268.07,-108.32],[-268.09,-107.57],[-268.41,-107.09],[-269.21,-106.54],[-269.6,-105.99],[-269.26,-106.02],[-269.03,-106.51],[-268.68,-106.43],[-268.65,-105.13],[-268.28,-106.8],[-267.75,-107.47],[-266.88,-108.04],[-266.44,-107.94],[-265.6,-108.07],[-264.43,-107.82],[-264.12,-107.45],[-264.73,-106.71],[-265.41,-106.41],[-266.45,-105.43],[-266.18,-105.35],[-265.25,-106.13],[-264.49,-106.36],[-264.71,-105.53],[-264.26,-105.5],[-263.6,-106.99],[-263.16,-106.99],[-262.17,-106.38],[-261.76,-105.87],[-261.68,-105.42],[-262.98,-105.22],[-263.43,-104.65],[-263.89,-104.54],[-264.71,-103.86],[-263.59,-104.37],[-262.78,-104.21],[-261.67,-104.49],[-260.43,-104.15],[-260.49,-103.65],[-261.59,-103.4],[-262.39,-103.49],[-263.44,-103.07],[-263.93,-102.49],[-263.09,-103.04],[-261.9,-102.85],[-261.89,-101.93],[-262.65,-101.95],[-263.27,-101.67],[-264.27,-101.6],[-263.46,-101.44],[-262.57,-101.56],[-261.93,-101.06],[-259.69,-101.27],[-260.1,-100.72],[-259.66,-100.42],[-259.63,-99.86],[-259.33,-100.49],[-258.72,-100.92],[-258.58,-99.28],[-258.08,-100.32],[-258.02,-99.91],[-257.26,-100.17],[-257.11,-99.45],[-256.89,-100.16],[-256.47,-100.68],[-256.19,-100.56],[-256.29,-99.77],[-255.71,-100.14],[-254.7,-99.62],[-254.13,-99.57],[-254.44,-99.21],[-254.16,-98.73],[-255.31,-98.4],[-254.64,-98.24],[-253.79,-98.52],[-253.51,-99.05],[-252.45,-98.83],[-252.58,-97.98],[-253.09,-97.04],[-252.01,-97.87],[-250.99,-98.02],[-250.73,-98.65],[-250.44,-98.64],[-248.91,-97.71],[-249.17,-97.26],[-249.94,-97.48],[-250.27,-97.23],[-249.32,-97],[-249.03,-96.59],[-249.45,-96.21],[-250.71,-96.17],[-250.36,-95.93],[-250.48,-95.54],[-249.34,-95.16],[-250.35,-94.83],[-249.77,-94.22],[-250.02,-93.38],[-250.9,-93.17],[-251.62,-93.71],[-251.39,-93.21],[-251.75,-92.97],[-251.15,-92.93],[-250.7,-91.09],[-250.84,-90.29],[-251.54,-90.8],[-251.94,-90.5],[-252.39,-90.79],[-252.51,-91.66],[-252.69,-90.48],[-254.02,-91.46],[-254.86,-92.63],[-254.17,-93.58],[-253.8,-94.87],[-254.12,-94.65],[-254.49,-93.73],[-254.93,-93.33],[-255.8,-93.03],[-256.13,-93.45],[-257.2,-93.74],[-257.99,-94.59],[-258.86,-94.22],[-258.56,-93.96],[-258.64,-93.44],[-259.77,-93.86],[-259.28,-93.14],[-258.16,-92.53],[-258.68,-91.96],[-259.2,-91.99],[-260.55,-92.74],[-261,-92.43],[-259.98,-92.22],[-259.92,-91.7],[-259.09,-91.28],[-258.96,-90.49],[-258.45,-90.94],[-257.47,-90.4],[-257.75,-90],[-256.61,-89.2],[-256.08,-88.31],[-256.22,-88.91],[-255.33,-88.68],[-255.17,-88.2],[-254.86,-88.93],[-253.43,-88.34],[-253.73,-87.83],[-252.87,-87.72],[-252.97,-87.16],[-253.61,-86.93],[-253.13,-86.83],[-252.59,-86.16],[-251.72,-86.41],[-251.81,-85.94],[-251.39,-85.99],[-250.89,-85.37],[-251.13,-85.18],[-250.58,-83.66],[-250.83,-83.51],[-251.56,-84.52],[-252.35,-85.17],[-251.54,-83.66],[-251.58,-83.36],[-250.6,-82.36],[-250.59,-82.12],[-251.39,-82.07],[-250.93,-81.26],[-251.11,-80.99],[-252.45,-81.77],[-252.59,-81.63],[-253.51,-82.18],[-253.78,-81.78],[-254.46,-82.55],[-254.23,-81.87],[-255.46,-82.45],[-257.18,-83.72],[-256.56,-82.63],[-258.25,-83.41],[-258.99,-83.14],[-257.08,-81.48],[-256.15,-81.41],[-256.18,-81.06],[-255.62,-80.96],[-254.48,-80.26],[-253.76,-80.05],[-252.77,-79.1],[-252.11,-78.9],[-252.29,-78.42],[-251.94,-77.73],[-252.26,-77.46],[-254.77,-77.94],[-256.6,-77.8],[-258.08,-78.12],[-259.26,-79.22],[-259.77,-79.28],[-260.56,-78.99],[-262.69,-79.62],[-263.48,-80.03],[-264.34,-80.81],[-263.45,-81.33],[-264.11,-81.96],[-265.02,-81.77],[-265.17,-82.46],[-265.61,-82.1],[-266,-82.68],[-267.78,-84.02],[-267.59,-84.68],[-268.74,-84.44],[-268.98,-83.87],[-269.16,-84.47],[-269.89,-84.58],[-270.21,-85.12],[-270.69,-84.9],[-270.04,-84.11],[-270.74,-83.59],[-271.55,-83.77],[-271.95,-83.64],[-271.97,-83.12],[-272.59,-82.96],[-273.6,-82.26],[-274.65,-82.24],[-275.62,-82.43],[-276.46,-83.28],[-276.5,-84.52],[-276.18,-85.08],[-275.32,-85.68],[-275.58,-86.15],[-275.42,-86.65],[-273.86,-86.58],[-272.62,-86.25],[-271.95,-85.7],[-272,-85.2],[-271.69,-84.92],[-271.63,-85.57],[-272.53,-86.38],[-272.46,-86.62],[-271.48,-86.67],[-271.32,-87],[-270.18,-87.34],[-269.97,-87.71],[-268.76,-87.95],[-269.31,-88.93],[-269.89,-89.23],[-270.77,-90.07],[-269.16,-92.41],[-268.77,-92.69],[-268.58,-93.87],[-267.94,-94.39],[-267.78,-94.88],[-268.68,-96.19],[-269.83,-97.62],[-270.37,-98.09],[-270.41,-98.45],[-270.92,-98.09],[-271.4,-98.48],[-271.48,-99.4],[-271.98,-99.36],[-271.64,-98.98],[-272.39,-98.84],[-273.47,-100.09],[-273.9,-99.75],[-274.34,-99.86],[-274.56,-99.56],[-275.72,-98.66],[-276.03,-98.63],[-276.16,-99.73],[-275.19,-99.96],[-274.8,-100.49],[-275.09,-101.01],[-276.17,-101.26],[-276.47,-102.07],[-276.78,-101.62],[-277.45,-101.8],[-277.08,-102.18],[-277.37,-102.46],[-278.3,-102.34],[-278.79,-103.64],[-279.61,-103.48],[-280.21,-103.83],[-281.03,-104.57],[-281.42,-104.1],[-281.37,-103.73],[-280.67,-103.55],[-280.31,-102.76],[-281.08,-102.12],[-281.58,-102.05],[-282.51,-102.28],[-284.06,-102.43],[-284.94,-102.34],[-284.17,-102.04],[-283.68,-101.63],[-283.63,-101.22],[-284.75,-101.83],[-285.64,-101.39],[-286.22,-101.41],[-287.33,-101.8],[-288.46,-101.54],[-289.55,-101.59],[-290.19,-101.8],[-291.04,-101.85],[-291.59,-101.55],[-292.49,-101.87],[-293.03,-102.72],[-293.91,-102.67],[-293.72,-102.42],[-294.42,-102.39],[-295.05,-102.11],[-295.89,-102.73],[-296.61,-102.97],[-297.21,-103.76],[-297.64,-104.76],[-296.14,-104.71],[-295.07,-104.46],[-294.02,-104.65],[-295.15,-105.34],[-297.07,-105.53],[-298.28,-106.18],[-298.6,-107.67],[-298.06,-108.36],[-298.3,-108.52],[-298.38,-109.17],[-297.64,-110.44],[-297.52,-111.29],[-296.71,-112.36],[-295.27,-113.4],[-293.87,-113.81],[-292.66,-113.93],[-291.4,-113.89],[-291.17,-113.56],[-292.18,-112.77],[-292.75,-112.1],[-293.5,-110.83],[-293.54,-110.49],[-292.95,-109.56],[-292.92,-108.47],[-292.68,-107.75],[-292.37,-107.35],[-290.7,-106.09],[-291.27,-105.62],[-292.1,-105.35]]],[[[-227.35,-29.51],[-228.33,-29.12],[-230.48,-29.09],[-231.95,-29.41],[-233.02,-30.24],[-234.55,-30.53],[-233.97,-31.22],[-231.82,-31.32],[-230.66,-31.19],[-227.65,-30.27]]],[[[-228.85,-17.22],[-228.65,-17.71],[-227.08,-17.56],[-224.76,-18.6],[-224.32,-18.45],[-225.29,-17.14],[-225,-16.22],[-225.91,-16.04],[-226.7,-17],[-227.11,-16.35],[-228.12,-16.38],[-228.63,-16.97],[-229.55,-16.81],[-229.71,-17.38],[-230.51,-17.49],[-230.59,-18.04],[-230.05,-19.52],[-229.93,-18.27]]],[[[-282.73,-76],[-282.82,-74.79],[-283.58,-73.73],[-284.37,-72.89],[-285.07,-72.93],[-285.66,-72.57],[-286.16,-73.78],[-285.3,-75.54],[-284.52,-75.5],[-284.05,-75.82]]],[[[-274.3,-97.56],[-273.38,-97.4],[-272.89,-94.93],[-273.24,-94.23],[-273.83,-93.82],[-275.36,-93.39],[-275.91,-93.41],[-276.66,-94.84],[-276.62,-95.45],[-276.02,-96.94],[-275.45,-97.35]]],[[[-283.07,-114.27],[-281.22,-114.56],[-279.55,-114.3],[-279.18,-113.9],[-278.79,-113.82],[-278.43,-113.4],[-277.97,-113.23],[-277.56,-112.66],[-278,-112.39],[-280.2,-112.29],[-280.91,-112.14],[-282.1,-111.62],[-282.65,-111.49],[-283.35,-111.75],[-283.86,-112.83],[-284.53,-112.89],[-284.88,-113.19],[-285.01,-114.3],[-284.41,-114.44]]],[[[-321.81,-112.17],[-322.21,-112.45],[-322.86,-113.2],[-322.97,-113.56],[-323.99,-114.27],[-323.43,-114.85],[-321.77,-114.82],[-321.19,-114.67],[-320.55,-114.18],[-320.57,-113.37],[-320.95,-112.84]]]],usa:[[[[-435.66,-119.98],[-435.27,-119.2],[-435.94,-118.47],[-436.21,-117.85],[-437.13,-118.39],[-437.35,-118.19],[-437.84,-119.19],[-438.15,-120.33],[-438.01,-121.33],[-437.13,-120.49],[-436.14,-120.45]]],[[[-421.82,-94.3],[-421.02,-93.71],[-421.43,-93.1],[-421.26,-92.62],[-421.9,-92.46],[-422.63,-93.27],[-422.63,-92.43],[-423.94,-92.8],[-424.85,-92.72],[-425.68,-92.22],[-426.32,-92.51],[-425.41,-92.7],[-425.8,-93.79],[-426.41,-93.05],[-426.5,-93.78],[-426.1,-95.03],[-425.24,-95.54],[-424.21,-95.11],[-424.52,-93.93],[-423.88,-94.88],[-423.56,-94.79],[-423.53,-95.57],[-423.02,-95.38],[-423.11,-94.79],[-422.43,-94.61],[-421.9,-95.12],[-421.56,-94.48]]],[[[-383.09,-62.87],[-383.6,-62.32],[-384.08,-60.61],[-384.89,-59.72],[-386.06,-59.05],[-386.56,-59.44],[-386.38,-60.96],[-385.54,-61.24],[-385.66,-61.55],[-385.15,-63.06],[-385.17,-64.26],[-384.8,-64.51],[-386.66,-64.37],[-387.65,-63.25],[-387.81,-64.17],[-386.3,-65.5],[-386.53,-66.79],[-386.54,-68.37],[-386.87,-68.77],[-386.9,-69.81],[-387.75,-70.78],[-387.41,-71.37],[-387.01,-72.81],[-386.39,-71.94],[-386.8,-73.08],[-386.62,-73.67],[-387.09,-73.58],[-387.26,-74.64],[-386.91,-75.46],[-387.31,-75.4],[-387.91,-76.37],[-387.96,-78.49],[-387.35,-80.8],[-388,-80.14],[-388.77,-76.44],[-389.34,-76.49],[-389.56,-77.31],[-390.16,-77.53],[-389.8,-78.18],[-389.76,-79.13],[-389.48,-80.17],[-390.13,-79.22],[-390.44,-80.17],[-391.04,-80.91],[-391.12,-80.25],[-390.43,-78.62],[-390.51,-77.66],[-391.38,-77.84],[-391.76,-77.65],[-392.91,-79.79],[-393.12,-81.56],[-393.43,-82.4],[-394.67,-84.39],[-395.15,-85.45],[-394.35,-85.71],[-394.11,-86.43],[-393.67,-86.17],[-394.11,-85.18],[-393.47,-85.9],[-393.73,-86.85],[-394.69,-86.51],[-395.54,-86.5],[-396.61,-87.21],[-397.29,-88.32],[-396.8,-88.87],[-397.62,-88.81],[-398.92,-90.12],[-399.58,-90.57],[-401.25,-91.17],[-401.83,-91.54],[-401.78,-92.34],[-402.24,-92.78],[-402.44,-93.43],[-401.72,-94.17],[-402.72,-93.98],[-403.15,-94.13],[-403.83,-94.99],[-403.07,-95.33],[-403.85,-95.87],[-403.75,-96.16],[-404.36,-96.39],[-403.94,-96.65],[-404.15,-97.2],[-403.56,-97.91],[-404.55,-97.84],[-405.36,-98.09],[-405.48,-98.54],[-406.25,-98.54],[-406.26,-98.93],[-405.28,-99.48],[-406.46,-99.36],[-407.08,-98.92],[-407.54,-98.99],[-407.3,-98.33],[-407.96,-97.95],[-407.23,-97.64],[-407.27,-97.27],[-407.84,-97.21],[-408.38,-96.47],[-409.17,-96.14],[-409.94,-96.48],[-410.51,-97.63],[-411.62,-96.75],[-411.47,-97.37],[-412.04,-96.88],[-413.1,-96.77],[-413.74,-97.21],[-415.07,-96.58],[-415.36,-97.05],[-416.56,-97.35],[-416.7,-97.94],[-416.22,-98.21],[-414.82,-98.09],[-414.02,-98.44],[-414.87,-98.51],[-415.37,-99.07],[-415.33,-99.44],[-414.64,-99.98],[-413.66,-100.34],[-412.82,-101.03],[-412.29,-101.92],[-410.1,-101.84],[-409.78,-101.17],[-408.96,-100.69],[-408.22,-99.82],[-408.8,-100.79],[-409.14,-101.89],[-407.84,-102.18],[-407.73,-102.44],[-408.69,-102.17],[-409.61,-102.66],[-409.74,-102.95],[-411.1,-102.86],[-412.06,-103.03],[-412.84,-102.49],[-414.22,-102.36],[-414.49,-101.97],[-415.53,-101.89],[-416.02,-102.5],[-415.86,-101.36],[-416.47,-100.98],[-417.39,-101.28],[-417.4,-100.71],[-418.1,-100.92],[-417.97,-101.2],[-419.27,-100.83],[-419.99,-100.81],[-420.65,-100.25],[-419.89,-98.67],[-420,-98.23],[-420.97,-97.93],[-422.04,-97.91],[-423.25,-97.11],[-424.07,-97.21],[-424.88,-97.63],[-425.91,-97.35],[-426.57,-97.48],[-427.3,-97.19],[-427.72,-97.41],[-429.08,-97.36],[-429.18,-96.96],[-430.16,-96.53],[-430.42,-96.73],[-431.64,-96.68],[-431.96,-96.93],[-432.81,-96.65],[-433.19,-97.07],[-433.59,-96.79],[-434.65,-97.16],[-435.13,-97.01],[-435.07,-96.21],[-435.81,-96.1],[-435.62,-96.61],[-436.49,-96.26],[-438.19,-96.75],[-438.92,-96.37],[-438.41,-97.03],[-439.19,-97.36],[-440.57,-97.31],[-441.3,-97.82],[-441.93,-97.78],[-442.58,-98.33],[-441.9,-99.01],[-442.54,-99.04],[-443.03,-98.69],[-444.29,-98.41],[-444.96,-98.53],[-444.77,-99.43],[-445.47,-98.92],[-446.11,-99.03],[-446.21,-99.76],[-446.65,-99.33],[-447.11,-99.52],[-446.31,-100.18],[-445.5,-99.84],[-442.79,-100.33],[-441.51,-100.22],[-440.41,-99.87],[-439.96,-99.32],[-440.43,-99.15],[-439.38,-97.91],[-439.34,-98.84],[-438.1,-99.46],[-436.58,-99.49],[-435.41,-99.18],[-434.29,-99.28],[-434.02,-98.76],[-433.45,-99.42],[-432.2,-99.76],[-430.59,-99.76],[-430.24,-99.25],[-430.25,-99.96],[-428.73,-101.38],[-428,-101.08],[-428.33,-101.66],[-427.95,-102.23],[-426.25,-102.71],[-424.95,-103.55],[-426.15,-103.17],[-428.17,-103.59],[-428.62,-103.97],[-428.38,-104.89],[-427.87,-105.25],[-427.38,-104.72],[-427.63,-105.52],[-428.67,-105.42],[-429.3,-104.96],[-429.92,-104],[-430.31,-104.48],[-430.08,-105.63],[-430.06,-106.65],[-430.69,-106.7],[-430.76,-108.01],[-431.95,-108.09],[-432.76,-108.42],[-433.35,-108.22],[-434.11,-108.6],[-434.62,-109.24],[-433.56,-109.1],[-433.05,-109.87],[-432.68,-111],[-431.55,-111.65],[-430.56,-113.98],[-430.54,-114.53],[-429.03,-115.35],[-430.97,-114.85],[-431.09,-114.18],[-431.57,-113.87],[-432.93,-114.33],[-434.06,-115.17],[-433.86,-116.03],[-433.77,-117.68],[-434.04,-118.55],[-433.75,-118.76],[-434.1,-119.33],[-432.33,-119.58],[-432.02,-118.35],[-432.55,-118.11],[-431.52,-118.1],[-431.62,-117.23],[-430.71,-117.29],[-431.15,-118.24],[-430.55,-117.94],[-430.61,-118.36],[-431.25,-118.39],[-431.87,-119.01],[-432.65,-120.3],[-431.89,-120.24],[-432.27,-121.3],[-432.83,-121.24],[-432.44,-121.97],[-432.46,-122.56],[-432.06,-122.66],[-432.43,-123.11],[-432.13,-123.62],[-431.5,-123.26],[-431.38,-123.9],[-430.75,-123.48],[-430.24,-124.26],[-428.5,-124.62],[-427.91,-124.09],[-427.13,-125.08],[-426.3,-125.48],[-425.8,-125.18],[-425.8,-125.58],[-424.87,-125.42],[-424.55,-124.74],[-424.43,-123.83],[-423.92,-123.55],[-422.82,-123.52],[-421.65,-123.84],[-421.42,-123.23],[-420.32,-122.47],[-419.11,-122.6],[-418.81,-122.8],[-417.99,-124.3],[-417.94,-125],[-418.22,-125.45],[-417.87,-125.61],[-417.08,-125.18],[-416.47,-125.74],[-416.55,-126.47],[-417.26,-126.44],[-417.6,-126.86],[-418.51,-126.98],[-420.16,-126.9],[-419.88,-127.39],[-420.48,-127.47],[-420.81,-128.64],[-421.61,-129.37],[-422.72,-129.78],[-424.02,-131.72],[-424.07,-132.55],[-423.45,-133],[-423.49,-134.28],[-422.99,-133.76],[-422.15,-133.74],[-423.37,-135.59],[-423.71,-136.73],[-423.59,-137.09],[-422.68,-136.71],[-422.2,-136.75],[-421.74,-136.38],[-420.86,-136.43],[-419.88,-136.07],[-419.41,-135.31],[-419.07,-135.25],[-419.22,-135.81],[-418.29,-135.76],[-417.74,-135.36],[-416.59,-135.03],[-415.58,-134.22],[-417,-133.51],[-416.9,-132.74],[-415.82,-131.8],[-415.55,-131.31],[-414.53,-130.4],[-413.49,-130.6],[-413.17,-129.85],[-412.92,-130.36],[-413.3,-131.06],[-413.75,-131.29],[-413.53,-131.7],[-413.42,-132.6],[-413.67,-133.05],[-413.45,-133.64],[-413,-133.5],[-412.97,-132.65],[-413.39,-131.9],[-413.22,-131.25],[-412.48,-130.66],[-412.2,-129.91],[-411.54,-129.56],[-411.2,-130.02],[-411.76,-130.99],[-412.74,-131.28],[-412.97,-132.23],[-412.74,-132.54],[-411.98,-132.72],[-412.24,-133.31],[-413.62,-134.47],[-414.11,-135.3],[-414.11,-135.77],[-413.58,-137.34],[-414.03,-139.97],[-414.44,-140.94],[-414.46,-141.58],[-414.91,-142.44],[-414.26,-142.12],[-413.09,-142.83],[-412.9,-143.08],[-412.12,-142.22],[-410.51,-141],[-409.74,-140.76],[-408.04,-140.86],[-406.92,-141.57],[-404.3,-141.85],[-404.33,-141.54],[-404.85,-141.63],[-403.3,-140.83],[-401.6,-140.63],[-401.46,-140.4],[-402.15,-139.94],[-401.99,-139.56],[-401.28,-140.08],[-401.46,-140.7],[-399.99,-140.52],[-400.2,-140.12],[-399.78,-140],[-398.47,-139.09],[-396.95,-138.91],[-395.97,-139.08],[-395.41,-139],[-395.65,-138.7],[-394.91,-137.38],[-395.44,-137.27],[-396.01,-137.43],[-395.87,-136.92],[-395.38,-136.78],[-394.44,-136.92],[-394.05,-136.14],[-394.39,-136],[-393.83,-135.18],[-393.33,-135.12],[-392.35,-134.6],[-391.51,-133.76],[-391.32,-133.32],[-391.94,-133.12],[-391.75,-132.57],[-391.22,-132.2],[-391.66,-132.07],[-390.8,-131.3],[-389.88,-131.03],[-389.67,-130.6],[-388.84,-130.3],[-388.07,-129.72],[-387.46,-128.95],[-387.37,-128.48],[-386.99,-128.39],[-386.53,-127.5],[-385.75,-126.8],[-385.28,-126.58],[-384.09,-125.68],[-383.51,-124.7],[-382.76,-124.13],[-382.38,-124.12],[-380.58,-123.34],[-380.01,-122.67],[-379.73,-121.84],[-379.06,-121.06],[-378.85,-120.47],[-378.28,-120.13],[-395.79,-89.31],[-395.12,-88.55],[-394.83,-88.76],[-394.22,-87.88],[-393.41,-88.11],[-392.33,-87.59],[-393.02,-86.77],[-392.51,-85.65],[-392.62,-85.15],[-391.78,-82.17],[-392.11,-80.86],[-390.51,-81.16],[-390.07,-80.95],[-389.3,-81.96],[-388.92,-81.86],[-388.77,-82.35],[-387.96,-82.21],[-386.89,-82.27],[-386.49,-81.11],[-386.82,-79.95],[-386.24,-78.76],[-386.31,-77.94],[-385.75,-76.8],[-385.47,-75.34],[-385.64,-75.09],[-385.47,-72.92],[-385.3,-69.77],[-385.72,-69.42],[-385.21,-68.95],[-385.64,-68.37],[-385.28,-67.92],[-385.54,-67.11],[-385.03,-66.93],[-384.37,-65.76],[-383.79,-65.22],[-383.5,-64.1],[-382.88,-63.78]]],[[[-447.04,-100.05],[-447.55,-99.12],[-448.23,-99.13],[-449.05,-99.88],[-450.53,-100.03],[-450.86,-100.44],[-450.41,-101.11],[-449.04,-101.38],[-448.57,-101.04],[-447.51,-100.83]]],[[[-390.34,-72.83],[-390.75,-70.32],[-391.76,-68.34],[-391.96,-68.89],[-391.87,-69.75],[-391.38,-70.21],[-392,-71.2],[-391.37,-71.84],[-391.56,-72.93],[-392.08,-72.4],[-392.59,-72.36],[-391.97,-73.47],[-390.73,-73.86]]],[[[-388.33,-75.57],[-387.53,-75.1],[-387.52,-73.48],[-387.77,-73.06],[-387.72,-74.76],[-388.04,-74.16],[-387.94,-72.74],[-388.36,-71.82],[-390.02,-71.26],[-389.94,-71.92],[-389.18,-72.87],[-389.23,-73.61],[-388.67,-75.35],[-388.51,-76.42]]],[[[-390.16,-76.84],[-390.07,-76.35],[-390.4,-75.8],[-389.66,-76.04],[-389.14,-75.45],[-389.5,-74.56],[-390.18,-74.51],[-389.68,-74.22],[-390.03,-73.28],[-390.78,-74.48],[-391.01,-74.54],[-391.59,-73.77],[-391.96,-74.07],[-391.86,-75.07],[-392.24,-76.64],[-391.31,-77.3]]],[[[-389.41,-67.74],[-388.73,-67.34],[-388.92,-66.37],[-388.41,-65.7],[-388.23,-64.92],[-388.13,-63.21],[-388.61,-63.95],[-388.19,-62],[-388.89,-60.45],[-389.37,-60.24],[-389.49,-61.27],[-389.8,-61.54],[-389.63,-62.31],[-390.11,-62.13],[-390.21,-63.61],[-389.86,-63.61],[-389.67,-64.42],[-390.17,-64.73],[-390.62,-65.76],[-390.06,-65.56],[-389.51,-65.86],[-389.56,-66.42],[-390.35,-66.36],[-389.68,-66.98]]],[[[-255.45,-4.25],[-247.04,-5.97],[-246.8,-7.26],[-245.99,-7.65],[-245.65,-7.39],[-245.27,-8.22],[-245.43,-8.72],[-244.71,-10.45],[-244.93,-11.92],[-244.65,-12.82],[-244.77,-13.98],[-243.59,-17.59],[-243.07,-17.56],[-242.91,-16.92],[-242.28,-16.76],[-240.95,-17.74],[-239.6,-16.92],[-238.03,-11.19],[-237.03,-11.02],[-236.77,-9.63],[-236.23,-9.24],[-235.75,-9.43],[-235.39,-8.26],[-235.01,-8.11],[-235.38,-7.33],[-235.85,-7.3],[-236.46,-6.54],[-236.95,-6.47],[-237.33,-5.53],[-237.6,-5.93],[-238.49,-5.78],[-238.44,-4.68],[-239.27,-4.84],[-239.38,-5.83],[-239.75,-5.13],[-239.69,-3.65],[-240.94,-2.39],[-241.14,-2.85],[-241.34,-1.82],[-241.83,-2.07],[-242.31,-1.56],[-242.24,-.96],[-242.82,.4],[-243.13,1.7],[-243.16,2.79],[-242.37,3.5],[-242.91,3.94],[-243.28,4.99],[-242.34,5.23],[-241.32,6.88],[-240.64,7.05],[-239.92,6.45],[-239.62,7.04],[-240.84,7.55],[-241.45,8.09],[-241.75,7.37],[-242.82,8.6],[-243.73,7.46],[-243.71,9.29],[-245.7,10.1],[-247.54,10.51],[-249.17,11.99],[-250.65,14.09],[-250.57,14.74],[-249.87,14.62],[-249.66,15.12],[-249.8,17.78],[-250.26,19.35],[-250.68,19.84],[-251.02,21.18],[-251.44,21.48],[-251.43,20.62],[-252.16,20.48],[-253.5,19.49],[-253.43,18.17],[-253.8,18.89],[-253.02,20.32],[-252.83,21.11],[-252.02,22.15],[-251.34,23.41],[-251.94,25.43],[-252.34,27.38],[-252.83,28.36],[-253,29.59],[-253.28,29.14],[-253.2,27.58],[-252.77,26.06],[-253.35,26.08],[-253.74,24.47],[-254.17,24.88],[-254.69,24.61],[-255.02,23.63],[-254.25,23.49],[-255.18,22.91],[-254.91,22.51],[-255.35,21.11],[-254.53,19.58],[-255.12,19.46],[-255.12,20.02],[-255.91,21.06],[-255.94,22.28],[-255.67,24.03],[-255.24,24.67],[-256.03,24.43],[-255.21,25.1],[-255.28,25.53],[-256.65,25.24],[-257.08,24.64],[-257.96,24.99],[-257.15,25.04],[-256.63,25.64],[-255.5,25.91],[-254.52,26.61],[-254.6,27.58],[-254.14,28.88],[-255.15,29.2],[-254.18,29.79],[-254.29,30.5],[-255.36,29.69],[-255.02,30.38],[-254.21,30.92],[-253.02,30.62],[-251.8,33.38],[-252.69,31.67],[-252.69,32.47],[-252.14,33.67],[-253.02,33.37],[-252.93,33.94],[-253.64,34.11],[-254.09,34.69],[-254.72,34.28],[-254.56,35.02],[-252.57,34.63],[-252.41,35.82],[-252.24,34.9],[-251.6,34.78],[-251.43,35.84],[-252.45,37.28],[-253.44,37.26],[-253.65,36.81],[-254.24,37.25],[-254.98,37.25],[-253.43,37.81],[-254.06,39.13],[-255.08,38.58],[-254.42,39.26],[-253.06,38.96],[-252.73,39.14],[-253.73,40.29],[-254.97,40.48],[-256.63,42.57],[-256.97,44.1],[-258.46,44.42],[-259.73,45.43],[-260.48,46.9],[-260.64,47.87],[-262.88,50.58],[-264.23,51.59],[-265.45,53.77],[-266.04,54.12],[-266.31,56.77],[-266.78,57.1],[-266.89,58.49],[-265.49,62.92],[-263.94,65.89],[-262.39,68.08],[-262.53,69.4],[-262.69,67.96],[-263.59,67.08],[-263.1,68.61],[-260.71,73.26],[-260.29,73.73],[-259.74,75.82],[-259.8,78.72],[-260.24,81.05],[-261.47,81.93],[-262.79,82.16],[-262.83,81.41],[-264.02,79.41],[-265.32,78.92],[-266.05,77.11],[-266.71,76.69],[-266.96,75.3],[-267.73,75.47],[-268.33,74.74],[-269.2,72.87],[-268.51,71.5],[-269.18,71.05],[-269.36,72.08],[-270.04,71.61],[-269.68,68.88],[-269.81,67.2],[-270.28,66.56],[-272.2,65.05],[-273.74,63.19],[-274.97,62.54],[-275.85,62.78],[-276.04,63.46],[-277.4,64.13],[-279.12,64.65],[-279.29,63.84],[-280.72,62.71],[-283.12,61.87],[-285.61,62.27],[-284.9,61.84],[-284.97,61.26],[-285.54,61.42],[-285.87,62.28],[-287.56,62.56],[-288.38,60.89],[-288.73,62.29],[-290.59,62.41],[-291.31,62.18],[-292.7,62.52],[-293.57,63.3],[-295.73,62.45],[-296.34,63.46],[-295.53,63.92],[-294.07,63.28],[-294.32,63.98],[-293.55,64.35],[-292.93,63.79],[-292.75,64.73],[-293.97,65.61],[-293.24,66.43],[-291.53,67.29],[-291.98,68.09],[-292.66,67.88],[-294.47,66.3],[-295.07,66.43],[-295.21,67.48],[-295.58,67.81],[-296.17,67.02],[-296.86,67.13],[-297.42,67.73],[-299.26,67.08],[-298.79,66.95],[-299.4,66.14],[-300.03,65.96],[-300.56,65.17],[-301.31,64.79],[-302.55,65.97],[-303.93,65.78],[-305.63,65.01],[-307.39,65.02],[-308.22,64.81],[-308.05,65.34],[-308.76,65.41],[-310.99,66.42],[-310.22,65.89],[-311.07,65.87],[-310.91,65.02],[-311.87,65.19],[-311.46,66.6],[-312.34,67.42],[-312.83,68.26],[-314.86,69.55],[-317.54,69.14],[-316.84,70.22],[-318.21,71.15],[-319.43,71.4],[-319.02,71.64],[-319.54,72.51],[-320.45,72.63],[-320,73.36],[-320.37,74.39],[-320.89,74.8],[-321.71,74.15],[-321.49,74.87],[-320.77,75.13],[-321.09,76.23],[-320.79,78.26],[-319.88,80.49],[-320.65,80.82],[-322.18,80.02],[-323.84,79.63],[-326.67,78.03],[-327,76.69],[-327.65,75.49],[-327.71,73.35],[-328.5,72.52],[-329.24,71.13],[-330.15,69.88],[-330.21,69.14],[-331.11,66.67],[-333.06,64.1],[-333.89,63.28],[-334.51,63.33],[-336.2,62.77],[-337.86,63.55],[-338.6,65.27],[-339.95,66.03],[-342.63,64.06],[-343.79,62.68],[-344.2,61.3],[-344.12,60.69],[-344.82,58.42],[-346.39,56.77],[-347.8,54.79],[-348.18,54.51],[-348.97,53.02],[-354.66,52.05],[-355,53.92],[-364.18,52.22],[-375.22,44.6],[-374.66,43.84],[-382.41,42.64],[-382.63,42.01],[-382.38,40.86],[-382.62,39.23],[-384.02,36.96],[-385.02,36.58],[-384.99,35.37],[-385.98,35.06],[-386.83,34.43],[-387.03,33.72],[-387.86,32.76],[-390.44,31.73],[-390.81,31.14],[-390.13,29.13],[-390.64,28.37],[-390.44,27.74],[-391.34,25.55],[-392.2,22.85],[-391.99,21.83],[-391.41,21.3],[-391.4,20.37],[-392.16,19.89],[-392.53,18.79],[-392.11,16.38],[-391.24,18],[-391.49,15.74],[-390.9,15.58],[-389.47,16.06],[-390.26,15.41],[-390.69,15.53],[-391.56,15.04],[-392.06,16.15],[-392.92,14.83],[-392.9,13.05],[-393.26,12.53],[-393.9,10.63],[-393.59,8.65],[-393.12,7.67],[-393.07,6.58],[-393.72,4.58],[-393.5,3.56],[-392.17,1.85],[-391.4,.23],[-391.3,-1.58],[-390.92,-2.34],[-391.1,-3.04],[-390.57,-4.95],[-390.6,-6.01],[-389.33,-7.97],[-388.31,-9.21],[-386.53,-13.53],[-385.07,-16.67],[-384.77,-17.77],[-384.16,-19.1],[-383.14,-18.93],[-383.44,-19.39],[-384.43,-19.64],[-383.89,-20.93],[-383.9,-20.15],[-383.43,-21.02],[-383.69,-22.03],[-382.89,-22.21],[-383.45,-22.74],[-383.4,-24.4],[-383.2,-25.48],[-383.43,-26.68],[-382.96,-28.68],[-381.51,-27.2],[-379.34,-26.06],[-378.66,-26.09],[-378.72,-24.95],[-379.24,-24.72],[-380.48,-23.53],[-378.37,-25],[-378.86,-24.23],[-379.33,-22.49],[-379.88,-22.87],[-380.64,-22.23],[-379.65,-21.92],[-378.67,-22.62],[-378.16,-24.49],[-377.54,-25.14],[-377.92,-26.25],[-377.58,-26.32],[-377.96,-27.33],[-377.49,-27.36],[-377.25,-28.43],[-377.51,-28.53],[-377.52,-29.56],[-309.59,-17.28],[-309.52,-18.89],[-308.79,-18.59],[-308.7,-17.29],[-308.27,-16.17],[-306.85,-15.77],[-305.98,-15.18],[-305.15,-15.57],[-304.19,-15.53],[-302.94,-14.76],[-302.72,-14.08],[-302.11,-14.34],[-300.44,-13.15],[-298.72,-13.77],[-298.47,-13.37],[-296.81,-13.45],[-296.54,-13.01],[-294.71,-13.08],[-293.06,-14.18],[-292.48,-14.37],[-287.34,-11.34],[-283.15,-8.87],[-282.81,-7.76],[-282.19,-7.04],[-281.25,-7.51],[-280.52,-5.57],[-279.58,-5.79],[-279.15,-5.3],[-279.4,-4.51],[-276.46,-2.76],[-274.56,4.73],[-275.09,6.94],[-275.28,8.89],[-276.61,10.43],[-276.67,11.83],[-276.3,12.41],[-275.28,13],[-274.57,12.93],[-271.55,10.29],[-268.75,9.28],[-265.64,6.98],[-265.37,6.48],[-265.9,5.7],[-266.39,4.2],[-265.26,3.35],[-260.09,2.56],[-259.43,.58],[-258.76,-.61],[-258.11,-1.21],[-256.61,-3.58]]],[[[-246.12,11.53],[-244.48,10.86],[-245.55,11.82],[-247.76,13.32],[-249.69,14.07],[-250.12,13.85],[-249.81,13.13],[-249.05,12.41]]]],mex:[[[[-382.41,42.64],[-374.66,43.84],[-375.22,44.6],[-364.18,52.22],[-355,53.92],[-354.66,52.05],[-348.97,53.02],[-348.18,54.51],[-347.8,54.79],[-346.39,56.77],[-344.82,58.42],[-344.12,60.69],[-344.2,61.3],[-343.79,62.68],[-342.63,64.06],[-339.95,66.03],[-338.6,65.27],[-337.86,63.55],[-336.2,62.77],[-334.51,63.33],[-333.89,63.28],[-333.06,64.1],[-331.11,66.67],[-330.21,69.14],[-330.15,69.88],[-329.24,71.13],[-328.5,72.52],[-327.71,73.35],[-327.65,75.49],[-327,76.69],[-326.67,78.03],[-323.84,79.63],[-322.18,80.02],[-320.65,80.82],[-319.88,80.49],[-320.25,82.03],[-321.4,84.33],[-322.12,86.88],[-322.74,91.3],[-322.76,92.8],[-323.25,94.07],[-323.02,96.53],[-322.69,98.28],[-322.23,99.15],[-320.98,102.4],[-318.62,105.55],[-318.08,107.7],[-316.97,108.92],[-316.38,110.14],[-313.94,110.45],[-312.47,111.24],[-311.54,112.63],[-310.15,112.58],[-307.67,111.69],[-305.09,111.57],[-304.41,111],[-301.57,110.59],[-300.9,111.58],[-299.86,111.63],[-298.86,110.95],[-299.5,109.89],[-297.67,108.82],[-296.85,108],[-296.69,106.47],[-295.99,105.73],[-295.95,103.12],[-295.48,101.27],[-293.5,100.15],[-290,99.49],[-288.48,98.8],[-287.24,98.57],[-283.93,99.1],[-283.51,98.37],[-282.32,99.12],[-282.08,100.21],[-282.35,101.31],[-283.62,102.91],[-284.47,104.6],[-284.3,105.41],[-285.22,106.51],[-284.21,106.68],[-285.03,108.03],[-284.44,107.88],[-285.3,111.31],[-285.61,112.04],[-286.44,111.05],[-286.4,109.78],[-287.01,110.28],[-287.36,111.29],[-288.23,111.43],[-289.26,113.4],[-290.54,113.42],[-290.62,114.04],[-297.73,114.17],[-297.72,116.43],[-299.36,116.43],[-297.64,117.96],[-296.59,118.58],[-296.27,119.37],[-295.41,119.83],[-295.5,121.09],[-300.63,121.15],[-302.42,124.11],[-301.97,125.08],[-302.61,127.17],[-304.91,124.82],[-309.27,121.14],[-311.06,120.18],[-311.27,120.41],[-309.61,121.27],[-311.45,120.56],[-312.2,120.48],[-313.12,119.6],[-313.62,120.14],[-312.7,120.36],[-314.07,120.52],[-315.41,121.27],[-318.43,122.27],[-319.63,122.38],[-320.79,122.02],[-322.25,121.22],[-324.49,120.87],[-325.96,119.82],[-327.44,119.33],[-328.33,118.36],[-331.92,117.34],[-333.17,116.44],[-336.28,115.04],[-339.04,112.96],[-339.88,111.79],[-343.11,110.88],[-345.85,109.49],[-347.41,107.26],[-349.15,105.97],[-351.06,104.83],[-351.56,103.73],[-352.74,101.88],[-353.2,100.14],[-351.56,99.58],[-351.71,98.85],[-352.32,98.66],[-351.17,97.42],[-350.86,95.94],[-351.61,95.3],[-352.19,93.7],[-351.98,92.33],[-352.34,91.04],[-354.21,88.4],[-354.65,87.28],[-356.15,84.68],[-358.27,82.44],[-357.5,83.03],[-357.36,82.51],[-358.84,81.74],[-359.49,80.12],[-358.84,79.98],[-361.09,77.95],[-361.13,77.47],[-362.02,77.55],[-361.33,76.61],[-362.53,76.98],[-363.08,76.32],[-362.99,75.04],[-361.99,74.08],[-362.1,73.09],[-362.67,72.23],[-363.62,72.09],[-363.97,70.43],[-365.05,69.86],[-365.6,69.08],[-365.81,67.63],[-365.35,66.82],[-366.66,66.45],[-367.26,65.99],[-368.1,64.04],[-368.71,63.54],[-369.29,61.91],[-369.85,60.95],[-369.83,59.88],[-370.27,59.45],[-370.22,58.64],[-370.89,56.57],[-370.88,55.21],[-371.36,52.97],[-370.79,51.43],[-372.5,50.32],[-372.41,49.81],[-373.26,48.91],[-374.03,49.26],[-376.14,47.03],[-375.94,48.18],[-376.74,50.13],[-376.54,51.03],[-376.58,52.98],[-376.9,54.07],[-376.8,55.03],[-374.99,57.98],[-374.38,59.58],[-374.39,60.34],[-373.53,61.08],[-373.42,62.34],[-372.75,62.86],[-372.84,65.41],[-371.74,66.94],[-371.56,68.42],[-371.02,69],[-370.89,70.73],[-370.48,69.96],[-369.86,70.82],[-369.53,73.36],[-369.68,74.76],[-368.99,76.01],[-368.82,77.66],[-368.35,79.25],[-368.71,80.02],[-368.64,81.08],[-367.8,82.26],[-367.24,81.34],[-366.52,82.19],[-365.69,83.91],[-365.68,84.5],[-364.9,85.41],[-365.23,86.46],[-367.15,87.46],[-367.66,86.87],[-367.73,85.45],[-368.17,84.26],[-369.03,83.54],[-370.18,81.76],[-371.34,80.58],[-373.21,78.03],[-373.23,77.17],[-372.59,75.42],[-372.63,73.61],[-373.06,72.24],[-373.94,71.61],[-374.95,70.24],[-375.07,68.67],[-375.62,69.21],[-376.79,69.24],[-377.4,68.05],[-379.21,66.54],[-379.32,65.6],[-380.54,63.98],[-380.58,63.52],[-379.07,64.14],[-378.07,64],[-377.72,64.95],[-377.55,63.52],[-376.69,61.95],[-376.84,61.15],[-378.89,57.28],[-379.41,56.97],[-380.74,55.21],[-380.96,54.26],[-380.62,52.86],[-381.09,52.26],[-380.9,50.61],[-381.48,49.73],[-381.34,48.75],[-382,47],[-381.56,45.86],[-382.12,45.07]]]],cam:[[[[-302.61,127.17],[-301.97,125.08],[-302.42,124.11],[-300.63,121.15],[-295.5,121.09],[-295.41,119.83],[-296.27,119.37],[-296.59,118.58],[-297.64,117.96],[-299.36,116.43],[-297.72,116.43],[-297.73,114.17],[-290.62,114.04],[-290.69,121.69],[-289.33,121.66],[-288.15,122.12],[-288.15,121.38],[-286.66,122.2],[-289.56,124.62],[-290.22,124.92],[-290.51,125.74],[-290.28,126.75],[-291.03,127.52],[-291.75,127.57],[-291.75,128.23],[-293.97,129.87],[-293.93,130.26],[-296.02,129.54],[-298.21,129.58],[-299.15,129.34],[-300.94,128.41]]],[[[-290.62,114.04],[-290.54,113.42],[-289.26,113.4],[-288.23,111.43],[-287.36,111.29],[-287.55,111.75],[-286.7,111.76],[-286.54,112.67],[-287.12,114.74],[-286.84,115.1],[-287.14,116.41],[-287.14,118.63],[-288.07,120.03],[-288.59,120.22],[-289.33,121.66],[-290.69,121.69]]],[[[-266.26,123.75],[-267.77,123.95],[-269.03,124.78],[-270.6,125.14],[-271.66,125.64],[-273.01,125.04],[-273.49,125.31],[-274.9,127.49],[-276.47,129.08],[-277.55,128.35],[-278.66,129.51],[-280.29,129.64],[-280.11,131.38],[-280.92,131.78],[-281.45,132.72],[-282.59,132.82],[-283.28,131.4],[-284.61,131.28],[-284.29,129.65],[-286.08,129.04],[-287.26,129.62],[-287.54,129.13],[-288.91,128.6],[-289.78,127.83],[-291.03,127.52],[-290.28,126.75],[-290.51,125.74],[-290.22,124.92],[-289.56,124.62],[-286.66,122.2],[-286.27,122.3],[-285.28,121.55],[-284.27,121.39],[-283.72,121.83],[-282.93,121.62],[-281.41,121.83],[-279.23,121.62],[-277.02,120.61],[-275.8,120.94],[-273.81,120.44],[-272.11,121.05],[-270.93,120.88],[-268.87,122.23],[-269.69,121.98],[-268.74,123.08],[-268.33,122.46],[-267.19,122.86]]],[[[-291.03,127.52],[-289.78,127.83],[-288.91,128.6],[-287.54,129.13],[-287.26,129.62],[-286.08,129.04],[-284.29,129.65],[-284.61,131.28],[-285.04,132.15],[-286.07,132.25],[-288.89,131.9],[-290.59,131.19],[-292.73,130.92],[-293.93,130.26],[-293.97,129.87],[-291.75,128.23],[-291.75,127.57]]],[[[-266.26,123.75],[-266.77,124.56],[-266.14,126.32],[-266.92,127.74],[-267.31,130.43],[-266.97,131.87],[-266.77,133.93],[-267.26,133.79],[-267.12,132.97],[-267.79,133.67],[-267.3,134.47],[-267.33,135.49],[-267.89,136.17],[-267.08,136.95],[-267.86,138.34],[-267.66,138.98],[-266.79,139.73],[-267.44,140.46],[-268.94,140.43],[-269.75,139.74],[-271.24,139.57],[-272.08,140.05],[-274.96,139.32],[-275.59,139.85],[-276.55,138.87],[-278.75,137.43],[-280.03,135.89],[-281.62,134.89],[-283.92,133.18],[-283.44,132.63],[-282.59,132.82],[-281.45,132.72],[-280.92,131.78],[-280.11,131.38],[-280.29,129.64],[-278.66,129.51],[-277.55,128.35],[-276.47,129.08],[-274.9,127.49],[-273.49,125.31],[-273.01,125.04],[-271.66,125.64],[-270.6,125.14],[-269.03,124.78],[-267.77,123.95]]],[[[-261.81,144.41],[-262.81,144.45],[-263.34,145.05],[-263.2,146.52],[-262.25,146.97],[-262.99,147.72],[-262.64,148.78],[-263.28,149.36],[-262.58,150.22],[-263.72,149.26],[-263.98,148.39],[-265.32,148.06],[-264.46,149.13],[-265.55,149.07],[-266.42,148.51],[-265.96,147.75],[-266.15,146.89],[-267.32,146.07],[-270.66,144.93],[-270.96,143.98],[-273.36,142.79],[-272.87,143.67],[-271.67,144.34],[-272.55,145.32],[-273.47,144.51],[-274.79,144.25],[-275.58,143.41],[-275.78,142.42],[-275.19,141.04],[-276.24,140.52],[-275.59,139.85],[-274.96,139.32],[-272.08,140.05],[-271.24,139.57],[-269.75,139.74],[-268.94,140.43],[-267.44,140.46],[-266.79,139.73],[-265.83,141.38],[-264.32,142.87],[-262.74,144.14]]],[[[-239.48,145.08],[-239.83,145.74],[-238.43,147.31],[-238.84,148.62],[-239.56,149.26],[-240.33,148.9],[-240.9,150.74],[-242.23,149.75],[-243.58,147.98],[-242.46,146.59],[-243.49,146.44],[-243.7,146.87],[-244.29,145.91],[-246.9,144.87],[-248.39,145.03],[-249.36,145.75],[-249.49,146.75],[-250.96,147.87],[-251.98,148.23],[-252.26,149.07],[-250.43,150.4],[-250.09,150.99],[-251.22,151.41],[-251.8,152.05],[-253.52,152.47],[-254.56,150.73],[-255.14,150.26],[-255.3,151.16],[-256.56,150.92],[-257.69,149.47],[-259.55,149.45],[-259.92,149.05],[-261.83,149.2],[-262.6,149.56],[-262.58,150.22],[-263.28,149.36],[-262.64,148.78],[-262.99,147.72],[-262.25,146.97],[-263.2,146.52],[-263.34,145.05],[-262.81,144.45],[-261.81,144.41],[-260.93,144.89],[-260.71,145.71],[-260.15,145.62],[-260.25,146.34],[-259.51,146.63],[-258.25,146.41],[-258.81,145.77],[-257.21,146.79],[-256.38,146.87],[-254.23,146.22],[-253.09,145.34],[-251.39,144.64],[-249.26,142.88],[-246.86,142.89],[-246.47,143.15],[-244.66,142.98],[-242.8,143.36]]],[[[-264.51,90.54],[-262.43,90.45],[-262.06,90.69],[-260.15,90.29],[-259.04,90.81],[-257.97,90.69],[-256.42,91.31],[-254.77,92.48],[-252.6,92.34],[-250.45,93.1],[-248.4,94.08],[-247.93,93.7],[-246.49,94.42],[-247.29,94.67],[-246.62,95.12],[-246.3,94.61],[-244.42,95.57],[-242.95,95.56],[-242.21,95.82],[-240.89,95.69],[-240.34,96.07],[-240.75,96.89],[-240.33,97.14],[-237.75,96.93],[-235.88,97.78],[-234.53,97.9],[-234.69,98.81],[-236.09,99.16],[-237.78,100.11],[-239.41,100.44],[-241.74,100.45],[-244.84,101.35],[-247.51,101.92],[-247.04,100.92],[-245.89,99.85],[-245.62,99.02],[-246.18,98.48],[-249.08,98.63],[-251.11,97.54],[-251.93,95.76],[-252.68,95.44],[-254.31,95.9],[-256.76,95.48],[-258.01,95.1],[-259.09,94.45],[-260.79,94.69],[-261.72,93.92],[-261.79,94.44],[-264.01,94.45],[-265.05,93.79],[-263.91,93.35],[-263.93,92.66],[-264.53,92.53],[-267.6,92.81],[-269.77,94.93],[-271.8,95.41],[-272.08,96.28],[-273.78,97.11],[-273.83,96.48],[-275.04,96.99],[-275.2,96.73],[-273.22,95.84],[-273.45,94.61],[-272.38,93.34],[-269.6,91.85],[-267.48,91.34],[-265.48,90.53]]],[[[-266.5,97.29],[-267.53,97.91],[-268.34,97.88],[-268.03,97.35],[-268.52,96.59],[-268.23,95.94],[-267.2,96.05]]],[[[-223.71,104.96],[-223.94,103.77],[-225.05,102.96],[-224.2,102.23],[-224.66,101.28],[-224.22,100.59],[-225.18,98.37],[-224.5,97.49],[-223.27,97.42],[-222.28,96.92],[-220.97,97.2],[-220.23,97.04],[-218.97,97.31],[-218.36,97.02],[-217.2,98.29],[-215.68,97.81],[-215.56,98.3],[-216.61,98.53],[-216.6,98.9],[-213.79,98.74],[-212.89,98.87],[-211.31,99.68],[-211.52,100.54],[-212.35,101.57],[-213.35,101.04],[-216.52,101.66],[-217.9,102.78],[-218.98,103.18],[-219.72,102.85],[-221.1,103.42],[-221.22,104.29],[-221.95,106.19],[-222.96,105.89]]],[[[-225.18,98.37],[-224.22,100.59],[-224.66,101.28],[-224.2,102.23],[-225.05,102.96],[-223.94,103.77],[-223.71,104.96],[-224.97,104.46],[-226.64,104.85],[-228.01,105.4],[-230.02,105.4],[-231.35,105.92],[-231.76,106.6],[-234.33,105.43],[-234.1,104.67],[-233.53,104.41],[-231.01,104.49],[-227.91,104.23],[-226.43,102.94],[-228.51,101.74],[-228.4,100.2],[-229.84,99.79],[-231.16,99.86],[-231.02,99.02],[-229.44,98.4],[-228.52,98.33],[-226.84,98.62]]]],sam:[[[[-137.86,285.35],[-138.56,287.08],[-138.21,288.12],[-138.7,290.77],[-138.41,291.23],[-138.94,292.54],[-138.51,294.09],[-138.68,294.72],[-138.32,296.64],[-139.09,297.37],[-139.21,299.62],[-138.4,301.65],[-138.79,302.12],[-137.77,303.54],[-135.94,304.14],[-134.26,305.1],[-133.63,306.3],[-134.16,307.24],[-134.14,307.95],[-133.66,308.88],[-132.48,309.56],[-131.67,309.75],[-131.39,311.43],[-132.44,313.96],[-133.3,315.27],[-133.61,316.68],[-135.44,318.34],[-137.95,319.65],[-140.46,320.68],[-144.43,321.91],[-145.97,322.18],[-147.49,322.11],[-147.95,321.76],[-148.51,322.01],[-147.99,323.5],[-147.14,323.88],[-147.08,325.69],[-147.51,326.04],[-147.66,327.29],[-147.46,328.31],[-146.86,329.07],[-147.16,329.99],[-148.74,331.14],[-149.48,331.45],[-151.2,331.74],[-152.38,331.37],[-154.77,331.04],[-155.03,330.75],[-155.58,331.45],[-155.46,332.34],[-154.67,334.05],[-154.47,335.64],[-153.84,336.29],[-152.58,336.5],[-152.65,337.1],[-151.26,336.75],[-151.78,336.14],[-150.55,335.5],[-149.73,336.53],[-149.73,338.13],[-150.98,338.58],[-151.79,337.57],[-152.8,337.59],[-153.74,338.68],[-151.47,339.1],[-153.19,340.73],[-153.8,342.19],[-153.32,343.78],[-153.32,345.51],[-154.01,346.38],[-153.69,347.7],[-155.31,347.85],[-156.26,348.91],[-157.21,349.41],[-157.83,350.82],[-158.31,352.5],[-157.98,353.94],[-157.3,354.63],[-155.17,356],[-152.93,355.91],[-151.99,356.73],[-152.1,358.17],[-152.76,358.92],[-152.12,358.67],[-151.68,359.04],[-152.93,360.89],[-154.41,362.33],[-155.28,363.8],[-155.59,365.05],[-155.43,365.4],[-155.26,367.42],[-155.48,367.97],[-156.27,368.62],[-157.01,368.27],[-157.71,367.53],[-157.5,368.22],[-156.65,368.91],[-157.78,370.06],[-157.97,370.91],[-157.83,372.52],[-157.16,373.6],[-156.89,374.51],[-157.65,374.73],[-156.36,375.06],[-154.44,376.98],[-154.5,377.2],[-154.62,376.96],[-156.65,376.8],[-157.37,376.97],[-158.7,376.76],[-163.64,377.88],[-163.85,377.5],[-165.41,376.53],[-165.44,375.56],[-165.86,374.85],[-165.82,374.09],[-166.26,373.28],[-166.78,373.12],[-168.28,374.03],[-169.5,372.29],[-169.93,371.98],[-170.26,370.73],[-170.79,370.01],[-170.82,368.92],[-169.99,368.65],[-169.97,367.34],[-169.22,366.4],[-169.52,365.36],[-169.03,364.62],[-169.25,363.64],[-170.04,362.89],[-170.01,361.33],[-169.15,359.93],[-169.67,358.56],[-169.23,357.94],[-169.75,356.5],[-170.25,355.97],[-169.8,355.02],[-170.26,354.67],[-170.54,353.68],[-169.94,353.27],[-169.81,352.09],[-170.78,351.3],[-172.13,351.32],[-172.01,350.84],[-170.06,350.25],[-170.27,348.99],[-172.07,349.19],[-172.36,348.13],[-172.17,347.36],[-172.7,346.77],[-172.75,346.12],[-173.37,345.65],[-173.31,344.52],[-174.17,344.47],[-174.57,344.1],[-175.27,341.45],[-175.15,340.8],[-174.41,340.43],[-175.35,338.81],[-176.05,335.88],[-176.44,335.15],[-176.12,333.61],[-176.66,333.09],[-176.42,331.84],[-176.94,330.93],[-176.41,330.67],[-176.38,329.37],[-176.72,328.21],[-176.43,327.57],[-175.5,326.91],[-175.37,326.08],[-175.85,325.8],[-176.45,324.27],[-177.17,323.3],[-177.68,320.75],[-178.19,319.75],[-178.08,318.41],[-177.23,317.68],[-177.25,317.23],[-176.45,316.14],[-176.66,314.99],[-177.38,313.32],[-177.37,310.88],[-177.01,309.03],[-176.43,308.59],[-177.03,306.69],[-177.22,304.88],[-177.88,304.98],[-179.15,301.96],[-180.16,300.59],[-179.91,300.01],[-180.69,299.7],[-181.39,298.73],[-181.57,297.03],[-180.98,296.39],[-181.22,295.94],[-181.03,293.99],[-180.4,293.52],[-180.3,292.51],[-180.67,292.42],[-180.84,291.17],[-181.59,289.5],[-181.1,288.48],[-181.13,285.64],[-179.88,283.36],[-179.4,280.07],[-177.74,279.21],[-177.78,278.6],[-179.01,277.37],[-178.72,275.81],[-179.95,273.3],[-179.94,272.27],[-179.51,271.58],[-180.36,270.71],[-180.34,269.84],[-179.61,268.72],[-176.67,266.66],[-176.23,262.31],[-177.05,261.73],[-176.55,260.35],[-175.93,259.82],[-175.75,258.99],[-174.55,258.34],[-174.26,257],[-172.38,257.88],[-169.75,257.4],[-167.99,257.61],[-166.52,259.81],[-166.47,258.88],[-165.77,256.58],[-165.25,256.21],[-161.65,255.57],[-160.77,256.39],[-158.91,257.63],[-157.57,259.24],[-155.8,260.31],[-154.61,260.8],[-153.84,261.49],[-151.77,262.02],[-149.45,262.2],[-146.6,263.69],[-143.39,264.84],[-142.54,264.8],[-141.31,265.28],[-140.19,266.74],[-140.76,267.48],[-141.09,268.79],[-141.71,269.41],[-142.01,270.44],[-141.84,271.43],[-143.13,273.92],[-142.93,274.37],[-141.39,273.99],[-138.53,274.23],[-134.85,274.18],[-133.88,273.13],[-132.84,273.44],[-132.3,273.13],[-132.15,272.27],[-131.45,271.46],[-130.72,271.21],[-129.73,269.95],[-129.36,268.51],[-129.45,265.54],[-128.82,265.67],[-127.81,265.14],[-126.79,265.61],[-126.42,266.75],[-125.76,267.76],[-125.84,269.9],[-125.65,270.42],[-125.98,271.42],[-127.07,272.09],[-127.6,272.83],[-129.34,273.55],[-130.16,274.94],[-130.99,275.4],[-132.23,276.56],[-132.01,277.25],[-132.63,277.22],[-133.75,278.92],[-134.45,280.45],[-135.83,282.67],[-136.73,283.55]]],[[[-152.48,386.63],[-154.68,378.41],[-153.7,379.17],[-153.71,380.61],[-152.8,380.63],[-152.23,381.48],[-150,382.92],[-148.8,383.34],[-146.98,384.19],[-145.69,384.4],[-144.31,384.23],[-144.54,385.05],[-145.7,385.41],[-147.2,386.19],[-148.29,386],[-151.48,386.26]]],[[[-189.9,242.32],[-190.58,241.2],[-189.97,240.61],[-189.31,239.16],[-188.74,238.52],[-188.63,236.93],[-189.87,236.71],[-191.07,234.69],[-190.42,233.04],[-191.4,232.11],[-191.15,230.55],[-190.11,228.69],[-191.25,226.79],[-191.03,225.98],[-191.49,223.52],[-190.78,222.59],[-190.65,221.79],[-195.27,216.31],[-192.39,215.98],[-191.83,216.33],[-190.63,215.68],[-189.58,214.17],[-188.23,213.83],[-187.81,213.02],[-186.14,211.74],[-184.85,210.29],[-183.13,209.36],[-179.8,208.3],[-179.36,208.87],[-179.11,210.39],[-179.38,211.8],[-178.63,213.47],[-178.73,214.4],[-176.68,217.03],[-174.63,217.79],[-174.13,218.48],[-172.2,218.52],[-170.83,218.24],[-169.8,218.73],[-168.71,218.5],[-168.43,219.01],[-167.32,219.61],[-164.94,219.78],[-163.19,221.11],[-160.44,220.52],[-158.04,221.38],[-157.5,222.23],[-157.68,222.93],[-156.73,224.56],[-156.35,226.43],[-157.53,226.65],[-155.98,227.97],[-155.25,231.09],[-148.93,230.4],[-148.21,230.11],[-148.48,231.64],[-147.86,233.94],[-146.16,234.84],[-145.55,234.75],[-144.28,237.07],[-144.14,237.69],[-144.56,241.02],[-145.44,243.85],[-144.29,244.65],[-145.31,245.55],[-145.57,244.17],[-149.31,242.54],[-152.77,243.09],[-159.15,245.52],[-159.48,247.25],[-160.49,249.49],[-160.16,251.5],[-160.77,256.39],[-161.65,255.57],[-165.25,256.21],[-165.77,256.58],[-166.47,258.88],[-166.52,259.81],[-167.99,257.61],[-169.75,257.4],[-172.38,257.88],[-174.26,257],[-174.55,258.34],[-175.75,258.99],[-175.93,259.82],[-176.55,260.35],[-177.05,261.73],[-178.4,262.29],[-179.55,262.23],[-179.82,260.92],[-180.56,259.27],[-180.95,259.04],[-181.65,257.67],[-181.94,256.41],[-183.1,255.19],[-183.59,255.1],[-183.61,253.91],[-184.64,253.48],[-184.98,252.13],[-184.45,251.73],[-184.52,250.96],[-185.07,250.51],[-184.43,249.19],[-186.68,247.73],[-187.71,245.1],[-187.89,244.17],[-188.8,243.91]]],[[[-192.89,166],[-190.27,167.45],[-189.32,167.14],[-188.06,166.14],[-187.42,166.24],[-187.23,167.17],[-185.68,165.2],[-184.25,164.37],[-183.39,163.42],[-182.66,163.28],[-181.99,162.51],[-181.85,161.33],[-179.45,159.65],[-179.53,158.9],[-181.73,159.1],[-182.28,158.9],[-182.41,157.8],[-183.38,156.34],[-183.63,154.84],[-185.21,153.85],[-186.42,152.71],[-185.39,152.91],[-184.09,152.69],[-183.01,153.36],[-180.06,152.9],[-178.55,153.97],[-177.77,153.53],[-177.76,152.14],[-176.63,151.4],[-175.54,151.46],[-173.23,150.33],[-172.25,149.26],[-171.14,149.01],[-170.21,147.91],[-169.79,146.96],[-170.47,146.24],[-168.05,145.72],[-167.34,146.23],[-167.5,148.55],[-165.77,148.81],[-165.81,149.44],[-164.87,150.47],[-165.26,151.47],[-165.91,152.02],[-165.68,152.75],[-166.03,154.44],[-165.93,155.63],[-165.32,156.85],[-164.72,157.12],[-164.5,158.59],[-162.06,160.34],[-160.47,160.8],[-159.1,160.27],[-159.16,159.67],[-158.57,158.98],[-157.29,159.07],[-157.16,158.53],[-155.62,158.09],[-154.99,157.18],[-153.87,156.59],[-152.63,156.96],[-151.24,156.52],[-149.29,156.66],[-148.98,155.82],[-150.01,154.92],[-149.35,153.96],[-148.45,154.27],[-147.06,153.95],[-145.5,153.12],[-143.88,153.99],[-141.77,154.55],[-140.44,153.44],[-139.33,153.71],[-138.66,153.28],[-138.16,153.75],[-137.08,153.71],[-136.1,152.87],[-135.1,149.99],[-133.98,147.24],[-132.81,145.66],[-132.53,144.63],[-131.07,145.32],[-130.24,146.92],[-129.93,148.45],[-127.76,152.62],[-126.69,153.9],[-124.55,154.35],[-124.04,156.29],[-125.46,157.77],[-126.41,159.54],[-127.22,160.64],[-128.98,161.87],[-129.29,163.15],[-130.3,164.75],[-130.23,165.78],[-130.96,166.53],[-131.24,167.43],[-132.1,167.39],[-133.76,168.35],[-132.33,168.21],[-131.82,168.48],[-130.84,168.14],[-128.41,166.4],[-126.94,165.08],[-126.93,165.8],[-125.66,168.26],[-124.36,169.14],[-122.83,168.24],[-121.64,168.49],[-120.11,167.54],[-120.66,170.79],[-120.51,171.08],[-119.6,168.23],[-118.75,167.79],[-117.8,166.31],[-116.73,166.72],[-116.93,164.84],[-115.78,163.08],[-112.94,162.35],[-111.77,162.72],[-110.47,162.73],[-109.6,163.42],[-107.95,163.51],[-105.46,164.57],[-104.72,164.53],[-104.01,165.93],[-103.12,164.84],[-101.83,165.77],[-101.27,165.81],[-100.65,167],[-101.43,167.92],[-101,168.32],[-100.19,167.43],[-99.88,168.2],[-100.41,168.41],[-100.87,171.43],[-99.82,170.54],[-99.49,168.86],[-98.7,168.63],[-98.89,169.92],[-97.96,168.93],[-96.07,168.45],[-95.82,167.92],[-94,168.13],[-91.08,169.25],[-89.61,168.95],[-88.59,169.42],[-87.28,169.56],[-83.94,168.77],[-81.88,168.91],[-77.84,170.82],[-76.42,171.81],[-75.54,172.03],[-73.64,173.96],[-71.8,175.41],[-70.46,175.83],[-69.88,176.62],[-68.61,176.78],[-67.48,177.27],[-65.07,177],[-63.33,177.24],[-62.67,177.71],[-61.93,178.98],[-61.17,181.49],[-60.68,182.33],[-59.69,185.98],[-59.83,187.87],[-59.6,188.78],[-60.59,192.76],[-61.23,194.02],[-63.08,196.3],[-65.05,199.29],[-67.08,200.73],[-68.76,203.58],[-69.68,206.08],[-70.85,208.14],[-71.66,209.22],[-72.64,209.72],[-72.78,208.92],[-73.46,208.38],[-74.05,209.09],[-73.67,209.55],[-73.89,210.55],[-74.59,211.47],[-74.78,212.4],[-74.34,214.48],[-74.1,214.19],[-74.41,216.76],[-74.05,219.2],[-73.49,221.69],[-74.24,225.41],[-74.5,227.69],[-74.21,229.27],[-75.42,230.49],[-75.99,231.58],[-76.26,233.19],[-76.02,235.8],[-76.51,237.34],[-77.09,237.74],[-78.13,240.04],[-78.44,241.18],[-79.87,242.62],[-80.74,245.11],[-80.47,246.8],[-80.94,247.49],[-83.06,248.5],[-84.05,249.66],[-83.87,250.49],[-84.22,251.16],[-87.59,251.4],[-88.1,250.43],[-88.62,250.56],[-88.56,251.55],[-91.02,252.14],[-90.23,251.72],[-90.94,251.35],[-91.97,251.82],[-93.76,252.1],[-93.47,252.98],[-94.85,253.5],[-96.52,254.85],[-96.64,255.33],[-98.5,255.42],[-101.68,257.44],[-102.6,258.56],[-105.16,260.81],[-105.31,261.51],[-106.24,262.59],[-107.01,262.07],[-107.23,262.78],[-108,263.04],[-106.91,263.38],[-107.37,264.31],[-107.54,265.81],[-107.99,266.2],[-107.6,266.73],[-107.61,267.93],[-107.03,269.89],[-107.25,271.38],[-107.04,273.47],[-107.54,275.54],[-109.13,276.86],[-110.67,278.99],[-111.56,280.84],[-112.3,283.44],[-113.27,285.44],[-114.94,287.95],[-117.04,289.85],[-117.79,290.79],[-117.96,289.66],[-116.67,289.31],[-115.06,287.39],[-115.09,286.5],[-114.46,286.34],[-114.39,285.56],[-113.58,284.68],[-113.75,283.57],[-113.28,283.58],[-113.57,282.79],[-114.52,283.43],[-115.43,282.86],[-115.63,285.06],[-115.91,284.78],[-116.15,286.33],[-117.8,287.84],[-118.4,289.93],[-118.07,291.03],[-118.72,292.2],[-119.53,295.1],[-120.35,296.25],[-121.75,297.77],[-122.35,297.35],[-122.5,295.54],[-121.28,293.66],[-123.03,292.5],[-123.71,291.17],[-125.37,290.54],[-126.79,289.21],[-129.2,288.44],[-130.4,287.17],[-131.85,288.18],[-131.95,287.21],[-132.66,286.45],[-135.19,284.66],[-136.18,284.95],[-136.43,285.55],[-137.86,285.35],[-136.73,283.55],[-135.83,282.67],[-134.45,280.45],[-133.75,278.92],[-132.63,277.22],[-132.01,277.25],[-132.23,276.56],[-130.99,275.4],[-130.16,274.94],[-129.34,273.55],[-127.6,272.83],[-127.07,272.09],[-125.98,271.42],[-125.65,270.42],[-125.84,269.9],[-125.76,267.76],[-126.42,266.75],[-126.79,265.61],[-127.81,265.14],[-128.82,265.67],[-129.45,265.54],[-129.1,264.05],[-128.79,259.24],[-130.3,258.47],[-132.29,259.54],[-133.14,259.38],[-134.57,254.91],[-134.51,254.34],[-135.54,252.98],[-136.82,253.04],[-137.68,252.39],[-138.49,253.07],[-139.59,253.36],[-143.46,253.23],[-143.61,248.71],[-144.55,246.67],[-145.31,245.55],[-144.29,244.65],[-145.44,243.85],[-144.56,241.02],[-144.14,237.69],[-144.28,237.07],[-145.55,234.75],[-146.16,234.84],[-147.86,233.94],[-148.48,231.64],[-148.21,230.11],[-148.93,230.4],[-155.25,231.09],[-155.98,227.97],[-157.53,226.65],[-156.35,226.43],[-156.73,224.56],[-157.68,222.93],[-157.5,222.23],[-158.04,221.38],[-160.44,220.52],[-163.19,221.11],[-164.94,219.78],[-167.32,219.61],[-168.43,219.01],[-168.71,218.5],[-169.8,218.73],[-170.83,218.24],[-172.2,218.52],[-174.13,218.48],[-174.63,217.79],[-176.68,217.03],[-178.73,214.4],[-178.63,213.47],[-179.38,211.8],[-179.11,210.39],[-179.36,208.87],[-179.8,208.3],[-183.13,209.36],[-184.85,210.29],[-186.14,211.74],[-187.81,213.02],[-188.23,213.83],[-189.58,214.17],[-190.63,215.68],[-191.83,216.33],[-192.39,215.98],[-195.27,216.31],[-196.77,216.52],[-198.35,217.38],[-199.35,217.38],[-200.25,212.66],[-200.16,211.05],[-202.48,213.7],[-206.12,214.62],[-207.28,212.83],[-209.04,212.79],[-210.57,213.13],[-209.88,211.77],[-209.99,211.26],[-211.54,210.19],[-211.9,209.54],[-212.74,209.17],[-213.95,207.74],[-213.85,207.07],[-215.12,206.42],[-215.12,205.68],[-214.3,205.32],[-214.68,203.62],[-213.84,202.5],[-212.57,201.35],[-213.24,199.97],[-212.57,197.91],[-212.6,195.8],[-211.88,195.42],[-210.38,193.8],[-208.92,192.49],[-205.58,191.17],[-205.02,190.33],[-203.46,189.93],[-202.7,190.4],[-201.66,189.92],[-201.61,189.77],[-201.47,177.44],[-202.23,176.45],[-203.01,174.82],[-204.85,173.77],[-205.26,170.93],[-203.02,169.88],[-201.69,169.98],[-201.86,169.12],[-202.78,168.47],[-204.76,168.87],[-205.16,166.3],[-204.12,165.85],[-203.04,165.85],[-198.44,165],[-198.68,163.96],[-197.7,164.73],[-197.03,164.45],[-195.95,162.97],[-195.35,162.95],[-193.99,164.61],[-193.75,166.21]]],[[[-122.18,161.7],[-120.14,161.22],[-117.96,161.27],[-117.05,161.66],[-117.48,163.7],[-118.46,165.33],[-118.69,166.39],[-119.7,166.21],[-119.85,166.98],[-121,166.75],[-121.23,167.59],[-122.06,167.99],[-123.33,167.95],[-124.91,168.28],[-125.33,167.97],[-126.22,166.22],[-125.64,165.48],[-126.44,165.32],[-126.6,163.86],[-126.29,162.33],[-124.75,161.52]]],[[[-122.9,159.77],[-123.17,160.85],[-123.81,161.07],[-125.22,160.93],[-125.05,160.15],[-123.49,159.69]]],[[[-130.46,167.48],[-130.89,167.61],[-130.03,166.03],[-130.15,165.11],[-129.73,164.24],[-128.61,163.67],[-128.16,164.12],[-128.44,165.59],[-129.72,167.03]]],[[[-192.62,246.37],[-190.89,245.43],[-190.68,244.12],[-191.03,243.37],[-189.9,242.32],[-188.8,243.91],[-187.89,244.17],[-187.71,245.1],[-186.68,247.73],[-184.43,249.19],[-185.07,250.51],[-184.52,250.96],[-184.45,251.73],[-184.98,252.13],[-184.64,253.48],[-183.61,253.91],[-183.59,255.1],[-183.1,255.19],[-181.94,256.41],[-181.65,257.67],[-180.95,259.04],[-180.56,259.27],[-179.82,260.92],[-179.55,262.23],[-178.4,262.29],[-177.05,261.73],[-176.23,262.31],[-176.67,266.66],[-179.61,268.72],[-180.34,269.84],[-180.36,270.71],[-179.51,271.58],[-179.94,272.27],[-179.95,273.3],[-178.72,275.81],[-179.01,277.37],[-177.78,278.6],[-177.74,279.21],[-179.4,280.07],[-179.88,283.36],[-181.13,285.64],[-181.1,288.48],[-181.59,289.5],[-180.84,291.17],[-180.67,292.42],[-180.3,292.51],[-180.4,293.52],[-181.03,293.99],[-181.22,295.94],[-180.98,296.39],[-181.57,297.03],[-181.39,298.73],[-180.69,299.7],[-179.91,300.01],[-180.16,300.59],[-179.15,301.96],[-177.88,304.98],[-177.22,304.88],[-177.03,306.69],[-176.43,308.59],[-177.01,309.03],[-177.37,310.88],[-177.38,313.32],[-176.66,314.99],[-176.45,316.14],[-177.25,317.23],[-177.23,317.68],[-178.08,318.41],[-178.19,319.75],[-177.68,320.75],[-177.17,323.3],[-176.45,324.27],[-175.85,325.8],[-175.37,326.08],[-175.5,326.91],[-176.43,327.57],[-176.72,328.21],[-176.38,329.37],[-176.41,330.67],[-176.94,330.93],[-176.42,331.84],[-176.66,333.09],[-176.12,333.61],[-176.44,335.15],[-176.05,335.88],[-175.35,338.81],[-174.41,340.43],[-175.15,340.8],[-175.27,341.45],[-174.57,344.1],[-174.17,344.47],[-173.31,344.52],[-173.37,345.65],[-172.75,346.12],[-172.7,346.77],[-172.17,347.36],[-172.36,348.13],[-172.07,349.19],[-170.27,348.99],[-170.06,350.25],[-172.01,350.84],[-172.13,351.32],[-170.78,351.3],[-169.81,352.09],[-169.94,353.27],[-170.54,353.68],[-170.26,354.67],[-169.8,355.02],[-170.25,355.97],[-169.75,356.5],[-169.23,357.94],[-169.67,358.56],[-169.15,359.93],[-170.01,361.33],[-170.04,362.89],[-169.25,363.64],[-169.03,364.62],[-169.52,365.36],[-169.22,366.4],[-169.97,367.34],[-169.99,368.65],[-170.82,368.92],[-170.79,370.01],[-170.26,370.73],[-169.93,371.98],[-169.5,372.29],[-168.28,374.03],[-166.78,373.12],[-166.26,373.28],[-165.82,374.09],[-165.86,374.85],[-165.44,375.56],[-165.41,376.53],[-163.85,377.5],[-163.64,377.88],[-158.7,376.76],[-157.37,376.97],[-156.65,376.8],[-154.62,376.96],[-154.5,377.2],[-156.67,377.08],[-157.12,377.44],[-157.35,378.27],[-158.01,378.62],[-159.94,380.09],[-159.81,381.89],[-159.28,383.96],[-159.89,384.53],[-160.94,384.47],[-162.32,384.13],[-163,383.66],[-163.09,382.81],[-162.22,382.51],[-161.56,383.35],[-161.73,382.38],[-161.05,381.71],[-160.75,380.59],[-161.41,380.43],[-163.46,382.91],[-163.43,383.73],[-164.93,383.24],[-164.74,382.71],[-164.96,382.02],[-164.61,381.18],[-163.98,381.28],[-163.35,380.46],[-162.52,380.39],[-161.91,379.92],[-163.78,380.05],[-164.17,380.57],[-164.8,380.34],[-165.29,381.93],[-165.3,382.67],[-165.86,382.73],[-166.88,382.13],[-166.05,381.39],[-166.54,381.06],[-166.93,381.53],[-168.04,381.65],[-168.4,380.78],[-168.71,380.79],[-169.41,379.91],[-168.12,380.03],[-167.94,379.35],[-167.47,379.53],[-166.52,379.18],[-166,378.37],[-165.59,378.36],[-164.85,379.58],[-164.94,378.94],[-165.46,378.17],[-165.34,377.41],[-166.26,376.87],[-165.58,377.61],[-166.33,378.04],[-167.21,379.13],[-168.14,378.51],[-169.73,378.22],[-169.14,377.81],[-169.42,376.73],[-170.17,376.38],[-170.7,376.52],[-172.09,376.36],[-173.31,375.15],[-172.29,374.78],[-172.77,374.14],[-172.58,373.64],[-171.69,373.92],[-170.88,374.87],[-169.79,375.24],[-170.05,373.69],[-170.27,374.92],[-171.11,374.25],[-171.23,373.79],[-170.6,373.72],[-172.03,373.45],[-172.76,373.01],[-172.28,371.99],[-171.4,371.95],[-172.49,371.27],[-172.64,370.58],[-171.57,370.37],[-172.34,369.8],[-172.68,368.24],[-172.58,370.14],[-173.09,369.88],[-173.9,367.62],[-174.05,366.85],[-173.8,366.1],[-174.57,366.45],[-175.08,365.82],[-175.45,364.8],[-173.44,364.43],[-172.37,364.79],[-172.01,364.61],[-172.84,364.09],[-173.54,362.89],[-173.81,364.07],[-174.89,364.42],[-175.1,364.01],[-176.02,363.74],[-175.86,363.14],[-174.93,363.35],[-174.75,362.94],[-175.9,362.59],[-175.33,361.43],[-175.57,360.64],[-176.24,360.06],[-176.66,360.57],[-178.19,360.39],[-178.75,359.96],[-179.59,360.45],[-179.07,361.13],[-179.28,361.5],[-180.06,361.04],[-180.14,360.39],[-178.71,358.14],[-179.46,357.18],[-177.82,356.6],[-177.07,356.1],[-177.16,354.69],[-176.53,354.64],[-176.41,357.42],[-176.07,357.42],[-176.19,356.2],[-175.67,356.11],[-175.36,358.15],[-175.49,358.97],[-175.1,358.58],[-175.05,357.74],[-175.49,355.72],[-176.03,355.57],[-176.22,354.7],[-175.71,354.59],[-174.89,353.85],[-175.71,353.58],[-175.79,352.54],[-175.05,352.12],[-174.31,351.17],[-174.43,349.98],[-176.46,349.4],[-176.66,348.34],[-176.25,348.09],[-176.31,347.16],[-176.82,346.57],[-176.64,344.86],[-176.3,344.74],[-176.82,343.91],[-176.95,342.71],[-176.53,342.62],[-177.21,341.93],[-176.88,341.44],[-176.02,342.19],[-176.73,340.5],[-177.77,340.46],[-177.48,339.71],[-176.68,339.13],[-177.59,339.4],[-178.13,339.05],[-178.75,339.21],[-179.16,340.29],[-180.66,340.51],[-180.52,339.81],[-181.15,339.7],[-182.08,338.3],[-182.24,337.32],[-182.39,334.1],[-182.52,333.65],[-181.93,332.78],[-181.85,331.25],[-182.01,330.47],[-183.47,328.35],[-183.91,327.4],[-184.07,326.09],[-185.07,324.93],[-185.44,322.91],[-184.25,322.53],[-184.47,320.6],[-184.02,319.26],[-184.16,317.59],[-183.77,316.59],[-184.08,315.95],[-183.3,313.74],[-183.26,311.74],[-183.54,309.95],[-183.33,308.47],[-182.95,307.69],[-183.77,305.57],[-183.4,304.97],[-183.24,303.65],[-183.42,302.56],[-183.89,301.93],[-184.34,300.37],[-185.41,297.98],[-185.97,296.41],[-186.26,294.7],[-185.53,293.76],[-185.71,291.76],[-186.14,290.61],[-186.73,290.12],[-187.11,289.07],[-186.62,287.91],[-186.48,286.66],[-186.62,283.99],[-186.33,283],[-186.58,281.74],[-186.48,278.17],[-186.75,276.83],[-187.22,276.07],[-186.8,274.28],[-186.81,273.45],[-187.75,271.45],[-188.2,267.97],[-188.05,267.05],[-188.93,266.42],[-189.11,265.17],[-188.46,264.16],[-188.74,258.6],[-188.94,257.65],[-189.79,255.64],[-190.03,253.64],[-190.5,251.57],[-191.31,249.92],[-192.36,246.53]]],[[[-154.68,378.41],[-152.48,386.63],[-153.45,387.07],[-154.46,387.1],[-155.18,386.68],[-155.8,387.24],[-156.47,387.15],[-156.92,387.49],[-159.38,387.33],[-160.3,387.59],[-160.45,386.86],[-159.91,386.98],[-159.43,386.45],[-158.9,386.54],[-158.41,385.97],[-157.92,385.9],[-157.77,386.41],[-156.8,386.17],[-157.59,385.64],[-158.19,385.53],[-158.85,384.28],[-158.38,383.92],[-158.32,383.13],[-157.55,384.37],[-158.14,384.58],[-156.62,385.71],[-155.67,385.19],[-154.78,385.39],[-154.22,385.85],[-153.88,385.18],[-156.47,384.6],[-157.25,383.4],[-155.61,381.9],[-156.14,381.48],[-157.48,382.09],[-158.11,382.08],[-158.63,381.52],[-158.65,380.81],[-158.1,380.35],[-158.93,379.78],[-157.9,379.81],[-157.42,379.35],[-157.01,378.29],[-156,378.77],[-155.16,378.21]]],[[[-148.44,386.93],[-148.73,387.5],[-149.49,387.25],[-149.97,387.67],[-150.72,387.69],[-151.51,386.91],[-151.1,386.62],[-149,386.35]]],[[[-178.9,346.64],[-179.87,346.95],[-180.83,346.49],[-180.72,345.2],[-181.36,342.64],[-181.5,340.94],[-179.88,340.94],[-179.17,342.33],[-179.05,343.07],[-179.83,343.76],[-178.39,344.83],[-179.04,345.92]]],[[[-173.7,369.01],[-173.21,370.81],[-172.96,371.02],[-172.86,372.21],[-173.34,372.43],[-174.01,371.45],[-174.04,370.22],[-174.47,370.79],[-174.33,372.05],[-175.65,372.17],[-175.81,371.52],[-175.32,371.41],[-175.42,370.89],[-176.01,370.51],[-175.14,369.9],[-175.64,369.28],[-175.19,368.65],[-175.45,368.14],[-175.1,367.58],[-174.44,367.61]]],[[[-176.92,368.32],[-177.52,367.76],[-177.52,366.71],[-177.96,365.78],[-177.58,365.46],[-176.43,366.8],[-176.18,367.54]]],[[[-168.58,382.94],[-167.75,382.88],[-166.02,383.13],[-165.02,383.67],[-166.14,383.79],[-166.88,383.27],[-168.1,383.44],[-169.01,383.04],[-169.53,382.43]]],[[[-174.65,367],[-175.55,367.38],[-176.95,365.79],[-177.13,365.15],[-176.29,364.42]]],[[[-164.31,384.05],[-164.09,384.37],[-163.11,384.16],[-162.17,384.79],[-162.71,386],[-163.67,386.22],[-163.45,385.35],[-164.16,385.41],[-164.12,386.11],[-164.66,385.99],[-164.95,385.2],[-165.32,385.33],[-165.94,384.83],[-166.46,384.87],[-166.23,384.33],[-165.67,384.11],[-164.71,384.27]]],[[[-171.36,378.46],[-171.01,379.15],[-170.17,379.6],[-170.19,380.77],[-170.59,380.85],[-171.86,379.25]]],[[[-154.91,387.44],[-152.89,387.37],[-151.9,386.92],[-152.06,387.62],[-151.19,387.92],[-151.14,388.31],[-150.51,388.65],[-150.25,389.24],[-151.72,388.81],[-152.37,388.96],[-152.61,388.27],[-153.68,388.13],[-153.68,388.67],[-153.08,389.22],[-153.65,389.22],[-154.53,388.54],[-155.31,388.44],[-155.38,387.41]]],[[[-159.94,385.13],[-158.97,385.21],[-158.95,386.25],[-159.91,385.92],[-160.96,386.46],[-161.9,385.69],[-161.58,384.95]]],[[[-177.54,350.6],[-178.12,351.16],[-176.65,353.34],[-176.73,354.26],[-177.44,354.39],[-178.66,353.01],[-179.73,352.21],[-179.62,351.47],[-178.58,350.84],[-178.78,350.06],[-178.32,349.74],[-177.59,350.12]]],[[[-174.95,351.52],[-175.92,351.98],[-176.42,351.32],[-176.11,349.99],[-174.59,350.48]]],[[[-217,127.6],[-219.47,128.85],[-220.37,130.91],[-221.12,131.38],[-221.95,132.66],[-222.49,134.14],[-222.66,136.99],[-223.75,139.47],[-222.57,139.11],[-221.45,139.49],[-220.64,141.28],[-219.51,142.05],[-219.11,143.16],[-219.39,143.7],[-219.24,145.45],[-218.09,145.85],[-217.44,146.83],[-216.6,147.1],[-215.54,146.72],[-213.07,146.39],[-211.69,145.77],[-209.34,145.92],[-206.18,148.61],[-204.85,148.12],[-202.34,147.77],[-200.24,147.04],[-198.74,146.77],[-198.09,147.52],[-199.21,150.77],[-198.87,153.79],[-197.69,156.17],[-196.01,157.68],[-196.07,157.99],[-197.79,160.12],[-194.97,161.65],[-193,165.48],[-192.89,166],[-193.75,166.21],[-193.99,164.61],[-195.35,162.95],[-195.95,162.97],[-197.03,164.45],[-197.7,164.73],[-198.68,163.96],[-198.44,165],[-203.04,165.85],[-204.12,165.85],[-205.16,166.3],[-204.76,168.87],[-202.78,168.47],[-201.86,169.12],[-201.69,169.98],[-203.02,169.88],[-205.26,170.93],[-204.85,173.77],[-203.01,174.82],[-202.23,176.45],[-201.47,177.44],[-201.61,189.77],[-201.66,189.92],[-203.44,188.55],[-204.16,188.9],[-205.03,188.73],[-203.11,184.12],[-203.26,183.77],[-206.83,182.67],[-208.67,183.52],[-210.22,183.08],[-211.01,183.96],[-212.58,184.7],[-213.54,184.58],[-214.55,185.03],[-215.7,184.73],[-216.18,182.99],[-217.47,182.69],[-217.56,182.07],[-218.45,181.07],[-219.27,181.03],[-220.94,180.45],[-221.9,179.05],[-223.69,177.87],[-225.13,177.56],[-225.67,177.91],[-228.21,177.4],[-229.09,176.79],[-230.13,176.6],[-230.71,177.61],[-232.04,177.85],[-234.52,177.68],[-234.84,176.87],[-238.46,176],[-240.91,174.87],[-241.68,174.35],[-240.91,173.24],[-240,173.35],[-240.52,171.26],[-240.27,170.72],[-238.67,170.09],[-237.15,168.14],[-236.21,166],[-235.47,163.52],[-236.6,163.64],[-237,162.49],[-236.81,160.49],[-237.69,157.84],[-238.3,157.49],[-237.3,156.27],[-238.43,154.89],[-238.18,153.51],[-240.75,151.1],[-240.24,149.11],[-239.51,149.46],[-238.85,148.75],[-238.48,147.34],[-239.8,145.73],[-239.47,145.01],[-236.59,147.06],[-237.16,145.3],[-237.62,144.96],[-235.28,142.78],[-234.87,141.58],[-234.04,140.74],[-232.99,140.44],[-233.32,139.38],[-233.12,136.92],[-232.85,135.73],[-230.7,133.28],[-229.09,133.44],[-228.76,134.28],[-227.69,131.76],[-226.61,131.8],[-224.69,131.35],[-222.55,129.26],[-220.85,128.23],[-220.45,126.95],[-218.88,125.73],[-218.01,125.52],[-217.02,125.72],[-216.38,126.75]]],[[[-225.67,177.91],[-227.01,178.41],[-225.28,179.67],[-224.94,181.24],[-225.59,181.26],[-225.8,183.81],[-227.42,186.66],[-229.43,188.89],[-233.76,191.62],[-234.76,193.38],[-235.35,193.72],[-235.36,195.31],[-235.94,197.73],[-235.78,198.68],[-236.38,199.26],[-236.96,200.75],[-238,200.74],[-239.57,199.15],[-240.17,199.38],[-241.65,198.99],[-242.47,199.89],[-242.93,199.71],[-242.56,198.85],[-243.27,198.44],[-242.14,197.36],[-243.1,195.54],[-242.06,194.62],[-241.76,193.97],[-241.39,191.75],[-241.93,190.95],[-242.59,191.94],[-242.65,191.11],[-243.48,192.79],[-244.19,192.62],[-246.52,191.36],[-245.85,190.73],[-246.44,189.02],[-246.5,187.99],[-247.12,186.87],[-245.93,185.62],[-245.74,184.48],[-246,183.63],[-244.9,181.87],[-244.76,180.1],[-245.28,178.67],[-244.06,177.57],[-240.89,175.9],[-240.91,174.87],[-238.46,176],[-234.84,176.87],[-234.52,177.68],[-232.04,177.85],[-230.71,177.61],[-230.13,176.6],[-229.09,176.79],[-228.21,177.4]]],[[[-170.47,146.24],[-173.46,143.88],[-172.65,142.52],[-173.16,141.1],[-172.99,140.65],[-171.29,140.1],[-170.09,139.21],[-169.91,138.42],[-171.22,138.32],[-171.74,137.25],[-171.09,135.89],[-170.56,135.75],[-169.27,134.65],[-168.6,133.55],[-169.5,132.72],[-168.67,133.29],[-167.96,133.23],[-165.9,134.07],[-164.12,135.15],[-162.52,136.55],[-162.36,137.68],[-162.66,138.5],[-162.59,139.85],[-161.99,138.37],[-160.19,138.37],[-158.12,139.89],[-156.76,140.31],[-156.33,141.42],[-156.25,142.75],[-156.62,143.66],[-156.1,144.15],[-156.5,144.9],[-158.02,145.23],[-158.75,146.02],[-158.38,146.58],[-158.94,148.65],[-158.74,149.3],[-157.74,150.47],[-156.39,151.57],[-155.41,151.33],[-154.74,153.23],[-152.2,156.27],[-151.24,156.52],[-152.63,156.96],[-153.87,156.59],[-154.99,157.18],[-155.62,158.09],[-157.16,158.53],[-157.29,159.07],[-158.57,158.98],[-159.16,159.67],[-159.1,160.27],[-160.47,160.8],[-162.06,160.34],[-164.5,158.59],[-164.72,157.12],[-165.32,156.85],[-165.93,155.63],[-166.03,154.44],[-165.68,152.75],[-165.91,152.02],[-165.26,151.47],[-164.87,150.47],[-165.81,149.44],[-165.77,148.81],[-167.5,148.55],[-167.34,146.23],[-168.05,145.72]]],[[[-145.31,245.55],[-144.55,246.67],[-143.61,248.71],[-143.46,253.23],[-139.59,253.36],[-138.49,253.07],[-137.68,252.39],[-136.82,253.04],[-135.54,252.98],[-134.51,254.34],[-134.57,254.91],[-133.14,259.38],[-132.29,259.54],[-130.3,258.47],[-128.79,259.24],[-129.1,264.05],[-129.45,265.54],[-129.36,268.51],[-129.73,269.95],[-130.72,271.21],[-131.45,271.46],[-132.15,272.27],[-132.3,273.13],[-132.84,273.44],[-133.88,273.13],[-134.85,274.18],[-138.53,274.23],[-141.39,273.99],[-142.93,274.37],[-143.13,273.92],[-141.84,271.43],[-142.01,270.44],[-141.71,269.41],[-141.09,268.79],[-140.76,267.48],[-140.19,266.74],[-141.31,265.28],[-142.54,264.8],[-143.39,264.84],[-146.6,263.69],[-149.45,262.2],[-151.77,262.02],[-153.84,261.49],[-154.61,260.8],[-155.8,260.31],[-157.57,259.24],[-158.91,257.63],[-160.77,256.39],[-160.16,251.5],[-160.49,249.49],[-159.48,247.25],[-159.15,245.52],[-152.77,243.09],[-149.31,242.54],[-145.57,244.17]]],[[[-201.66,189.92],[-202.7,190.4],[-203.46,189.93],[-205.02,190.33],[-205.58,191.17],[-208.92,192.49],[-210.38,193.8],[-211.88,195.42],[-212.6,195.8],[-212.57,197.91],[-213.24,199.97],[-212.57,201.35],[-213.84,202.5],[-214.68,203.62],[-214.3,205.32],[-215.12,205.68],[-215.12,206.42],[-213.85,207.07],[-213.95,207.74],[-212.74,209.17],[-211.9,209.54],[-211.54,210.19],[-209.99,211.26],[-209.88,211.77],[-210.57,213.13],[-209.04,212.79],[-207.28,212.83],[-206.12,214.62],[-202.48,213.7],[-200.16,211.05],[-200.25,212.66],[-199.35,217.38],[-198.35,217.38],[-196.77,216.52],[-195.27,216.31],[-190.65,221.79],[-190.78,222.59],[-191.49,223.52],[-191.03,225.98],[-191.25,226.79],[-190.11,228.69],[-191.15,230.55],[-191.4,232.11],[-190.42,233.04],[-191.07,234.69],[-189.87,236.71],[-188.63,236.93],[-188.74,238.52],[-189.31,239.16],[-189.97,240.61],[-190.58,241.2],[-189.9,242.32],[-191.03,243.37],[-190.68,244.12],[-190.89,245.43],[-192.62,246.37],[-194.92,245.14],[-196.62,244.46],[-197.07,243.48],[-197.67,243.08],[-200.1,242.39],[-201.69,241.52],[-203.01,241.42],[-205.55,240.69],[-207.29,240.45],[-208.72,239.78],[-212.77,238.62],[-214.85,236.97],[-216.6,236.27],[-218.97,233.6],[-218.57,233.25],[-218.55,232.05],[-220.24,230.22],[-222.06,228],[-223.54,227.14],[-224.14,225.62],[-226.05,224.51],[-226.85,222.81],[-229.23,220.25],[-230.86,217.63],[-232.59,215.41],[-232.73,214.92],[-234.03,213.54],[-235.77,212.39],[-237.9,209.69],[-239.6,208.36],[-242.62,207.57],[-244.1,206.99],[-244.11,205.97],[-243.34,205.55],[-243.8,204.47],[-244.94,203.46],[-244.82,202.85],[-246,201.64],[-246.08,200.2],[-244.67,197.37],[-243.1,195.54],[-242.14,197.36],[-243.27,198.44],[-242.56,198.85],[-242.93,199.71],[-242.47,199.89],[-241.65,198.99],[-240.17,199.38],[-239.57,199.15],[-238,200.74],[-236.96,200.75],[-236.38,199.26],[-235.78,198.68],[-235.94,197.73],[-235.36,195.31],[-235.35,193.72],[-234.76,193.38],[-233.76,191.62],[-229.43,188.89],[-227.42,186.66],[-225.8,183.81],[-225.59,181.26],[-224.94,181.24],[-225.28,179.67],[-227.01,178.41],[-225.67,177.91],[-225.13,177.56],[-223.69,177.87],[-221.9,179.05],[-220.94,180.45],[-219.27,181.03],[-218.45,181.07],[-217.56,182.07],[-217.47,182.69],[-216.18,182.99],[-215.7,184.73],[-214.55,185.03],[-213.54,184.58],[-212.58,184.7],[-211.01,183.96],[-210.22,183.08],[-208.67,183.52],[-206.83,182.67],[-203.26,183.77],[-203.11,184.12],[-205.03,188.73],[-204.16,188.9],[-203.44,188.55]]],[[[-143.77,141.82],[-144.77,143.34],[-144.44,145.41],[-143.8,147.05],[-142.06,148.69],[-142.63,150.41],[-142.45,151.84],[-143.08,153.34],[-143.88,153.99],[-145.5,153.12],[-147.06,153.95],[-148.45,154.27],[-149.35,153.96],[-150.01,154.92],[-148.98,155.82],[-149.29,156.66],[-151.24,156.52],[-152.2,156.27],[-154.74,153.23],[-155.41,151.33],[-156.39,151.57],[-157.74,150.47],[-158.74,149.3],[-158.94,148.65],[-158.38,146.58],[-158.75,146.02],[-158.02,145.23],[-156.5,144.9],[-156.1,144.15],[-156.62,143.66],[-156.25,142.75],[-155.91,141.14],[-155.59,140.88],[-153.51,140.82],[-151.28,141.08],[-150.93,140.37],[-146.9,139.72],[-144.9,139.77],[-143.61,140.01]]],[[[-174.46,127.18],[-175.09,127.5],[-178.04,127.99],[-176.51,126.96],[-176.73,125.53],[-177.4,125.31],[-174.49,124.38],[-174.86,125.11],[-174.4,126.42]]],[[[-121.75,297.77],[-122.9,300.47],[-124.07,301.77],[-126.41,303.09],[-127.54,303.08],[-129.04,302.77],[-130.46,303.48],[-133.02,302.87],[-134.19,302.12],[-136.37,302.52],[-138.59,300.54],[-138.81,299.79],[-138.85,297.62],[-138.4,297.34],[-138.05,296.34],[-138.68,294.72],[-138.51,294.09],[-138.94,292.54],[-138.41,291.23],[-138.7,290.77],[-138.21,288.12],[-138.56,287.08],[-137.86,285.35],[-136.43,285.55],[-136.18,284.95],[-135.19,284.66],[-132.66,286.45],[-131.95,287.21],[-131.85,288.18],[-130.4,287.17],[-129.2,288.44],[-126.79,289.21],[-125.37,290.54],[-123.71,291.17],[-123.03,292.5],[-121.28,293.66],[-122.5,295.54],[-122.35,297.35]]],[[[-169.5,132.72],[-168.6,133.55],[-169.27,134.65],[-170.56,135.75],[-171.09,135.89],[-171.74,137.25],[-171.22,138.32],[-169.91,138.42],[-170.09,139.21],[-171.29,140.1],[-172.99,140.65],[-173.16,141.1],[-172.65,142.52],[-173.46,143.88],[-170.47,146.24],[-169.79,146.96],[-170.21,147.91],[-171.14,149.01],[-172.25,149.26],[-173.23,150.33],[-175.54,151.46],[-176.63,151.4],[-177.76,152.14],[-177.77,153.53],[-178.55,153.97],[-180.06,152.9],[-183.01,153.36],[-184.09,152.69],[-185.39,152.91],[-186.42,152.71],[-185.21,153.85],[-183.63,154.84],[-183.38,156.34],[-182.41,157.8],[-182.28,158.9],[-181.73,159.1],[-179.53,158.9],[-179.45,159.65],[-181.85,161.33],[-181.99,162.51],[-182.66,163.28],[-183.39,163.42],[-184.25,164.37],[-185.68,165.2],[-187.23,167.17],[-187.42,166.24],[-188.06,166.14],[-189.32,167.14],[-190.27,167.45],[-192.89,166],[-193,165.48],[-194.97,161.65],[-197.79,160.12],[-196.07,157.99],[-196.01,157.68],[-197.69,156.17],[-198.87,153.79],[-199.21,150.77],[-198.09,147.52],[-198.74,146.77],[-200.24,147.04],[-202.34,147.77],[-204.85,148.12],[-206.18,148.61],[-209.34,145.92],[-211.69,145.77],[-213.07,146.39],[-215.54,146.72],[-216.6,147.1],[-217.44,146.83],[-218.09,145.85],[-219.24,145.45],[-219.39,143.7],[-219.11,143.16],[-219.51,142.05],[-220.64,141.28],[-221.45,139.49],[-222.57,139.11],[-223.75,139.47],[-222.66,136.99],[-222.49,134.14],[-221.95,132.66],[-221.12,131.38],[-220.37,130.91],[-219.47,128.85],[-217,127.6],[-217.61,128.29],[-219.09,128.94],[-219.29,129.82],[-217.52,132.25],[-217.63,133.39],[-218.62,134.93],[-219.09,136.19],[-218.4,137.11],[-217.41,137.8],[-216.96,138.77],[-215.43,138.27],[-214.7,137.23],[-214.77,135.81],[-215.85,134.26],[-216.42,133.89],[-217.34,131.99],[-217.13,131.22],[-216.33,130.92],[-214.66,129.77],[-212.38,128.69],[-211.73,127.94],[-211.03,128.16],[-210.88,127.22],[-212.36,127.68],[-212.87,126.74],[-212.65,125.85],[-211.9,125.39],[-211.11,125.97],[-210.4,127.56],[-210.02,127.83],[-208.45,127.39],[-206.77,127.43],[-204.9,128.17],[-204.4,129.49],[-203.49,130.59],[-202.4,130.48],[-198.91,129.31],[-195.93,128.71],[-194.12,129.89],[-191.1,130.12],[-189.98,129.82],[-187.51,127.98],[-186.08,127.78],[-186.26,127.37],[-188.06,127.36],[-184.82,126.8],[-181.67,125.87],[-179.78,125.77],[-178.33,125.37],[-180.25,126.45],[-182.39,126.85],[-181.45,127.49],[-181.42,128.59],[-180.59,127.98],[-179.57,129.37],[-178.87,128.46],[-177.34,128.9],[-176.66,128.47],[-175.38,129.31],[-174.13,129.42],[-173.12,130.04],[-174.03,131.24],[-174.52,133.28],[-176.03,133.53],[-174.64,134.06],[-172.7,133.04],[-171.39,133.01],[-170.86,132.61]]],[[[-143.88,153.99],[-143.08,153.34],[-142.45,151.84],[-142.63,150.41],[-142.06,148.69],[-143.8,147.05],[-144.44,145.41],[-144.77,143.34],[-143.77,141.82],[-143.27,140.5],[-142.76,140.01],[-141.03,140.66],[-138.69,140.92],[-136.64,142.28],[-134.85,143.28],[-134.15,144.32],[-133.65,143.72],[-132.81,145.66],[-133.98,147.24],[-135.1,149.99],[-136.1,152.87],[-137.08,153.71],[-138.16,153.75],[-138.66,153.28],[-139.33,153.71],[-140.44,153.44],[-141.77,154.55]]]],nld:[[[[64.98,64.86],[58.57,64.68],[56.91,64.41],[55.13,63.6],[53.36,60.07],[53.59,58.8],[56.56,55.44],[57.03,52.44],[59.29,47.35],[59.52,45.26],[58.57,43.8],[57.03,42.98],[52.29,41.43],[50.03,39.33],[49.09,37.41],[48.02,36.86],[46.48,37.5],[42.56,38.23],[39.36,37.22],[35.56,33.65],[34.26,28.06],[33.31,27.14],[30.46,30.45],[27.26,30.63],[26.43,30.17],[26.08,28.06],[24.3,26.04],[20.26,29.71],[18.72,29.62],[16.82,28.25],[15.88,26.87],[13.86,27.7],[11.96,29.35],[12.67,32.56],[11.61,33.11],[9.35,32.83],[6.74,31.55],[3.9,30.72],[-.49,28.52],[-6.54,30.36],[-10.81,28.15],[-14.25,27.97],[-16.51,26.23],[-18.76,23.38],[-17.1,21.45],[-15.56,20.8],[-9.15,20.43],[-4.41,21.63],[4.01,27.88],[6.15,27.79],[8.4,27.05],[7.22,25.31],[5.08,24.48],[2,22.83],[-.49,20.43],[5.32,19.7],[4.49,18.5],[3.78,16.38],[-2.39,9.08],[-1.32,7.04],[.22,2.78],[2.12,-.75],[3.66,-1.67],[6.27,-4.18],[11.72,-11.64],[15.28,-17.71],[17.89,-24.83],[21.69,-44.81],[22.87,-48.22],[24.65,-52.01],[27.02,-51.25],[28.57,-50.21],[34.26,-53.05],[44.1,-60.47],[46.95,-66.96],[49.8,-69.92],[61.07,-75.86],[67.23,-77.58],[76.84,-78.06],[83.84,-79.12],[92.14,-79.5],[95.34,-75.86],[97.12,-73.17],[100.09,-71.74],[104.71,-70.69],[104.36,-65.43],[104.48,-55.14],[104.12,-53.34],[101.99,-48.97],[99.85,-41.31],[99.26,-36.21],[98.66,-35.18],[89.89,-35.27],[88.7,-34.33],[88.94,-31.97],[87.99,-29.62],[88.35,-27.93],[89.89,-26.05],[92.62,-24.83],[97.12,-24.93],[99.38,-21.55],[98.78,-15.37],[97.48,-12.1],[93.45,-8.37],[89.89,-6.33],[89.06,-5.39],[88.82,-2.98],[91.67,0],[90.72,2.23],[89.65,3.71],[82.3,6.77],[79.21,6.49],[76.96,8.34],[75.06,6.86],[70.67,5.28],[69.13,5.84],[68.18,6.77],[65.45,7.79],[63.56,9.45],[63.56,11.58],[67,17.12],[68.18,18.22],[68.18,20.34],[71.62,26.13],[71.62,30.26],[70.67,33.2],[67.71,40.06],[67.94,42.43],[69.72,43.25],[69.49,44.16],[63.91,48.9],[63.2,49.72],[60.95,49.44],[60.83,51.54],[61.78,52.72],[63.79,53.26],[65.45,54.44],[66.88,56.8]]],[[[6.74,31.55],[6.27,33.56],[5.08,35.76],[.69,38.87],[-3.93,40.97],[-6.19,40.7],[-7.85,39.6],[-8.68,38.5],[-11.17,37.41],[-14.49,36.86],[-18.05,39.14],[-19.35,38.96],[-21.13,36.58],[-22.08,32.01],[-19.59,31.18],[-14.13,30.81],[-9.98,32.46],[-4.53,33.2],[-.26,31],[3.07,32.92]]],[[[76.25,-83.35],[71.62,-81.42],[70.79,-82.39],[74.82,-83.54]]],[[[62.96,-80.46],[56.44,-79.6],[54.19,-80.27],[53.83,-80.85],[55.61,-81.23],[61.18,-81.33]]],[[[35.92,-72.12],[29.75,-68.1],[29.28,-68.68],[33.19,-72.22]]],[[[43.04,-76.43],[39.95,-75.95],[38.53,-76.72],[46,-78.93],[50.63,-79.6],[51.46,-79.31]]],[[[28.57,-59.04],[25.25,-55.14],[23.23,-56.28],[22.75,-57.14],[23.7,-60.19],[28.57,-65.24]]],[[[-2.39,12.87],[.93,15.73],[1.76,17.67],[-2.27,18.77],[-6.66,15.27],[-9.51,16.1],[-10.57,14.44],[-10.57,13.33],[-7.61,12.5]]],[[[89.41,-87.29],[86.45,-87.1],[87.28,-88.55],[90.12,-89.7],[91.67,-89.7]]]],nei:[[[[6.74,31.55],[12.67,32.56],[11.96,29.35],[15.88,26.87],[20.26,29.71],[24.3,26.04],[27.26,30.63],[30.46,30.45],[33.31,27.14],[35.56,33.65],[39.36,37.22],[42.56,38.23],[48.02,36.86],[52.29,41.43],[57.03,42.98],[59.52,45.26],[56.56,55.44],[53.36,60.07],[55.13,63.6],[64.98,64.86],[73.04,72.89],[70.79,75.51],[71.98,77.93],[76.48,80.36],[77.2,87.36],[71.03,91.74],[69.13,97.46],[64.5,95.05],[60.83,99.42],[56.8,107.78],[56.2,113.46],[61.3,121.78],[58.34,127.25],[48.97,128.57],[41.49,120.1],[32.48,114.97],[27.97,114.53],[27.02,108.05],[25.36,105.74],[27.74,96.66],[26.31,95.76],[22.64,98.71],[20.98,103.52],[17.3,105.65],[11.49,106.45],[3.9,104.5],[5.67,98.8],[3.78,96.3],[5.08,91.03],[.81,87.09],[-8.91,86.01],[-11.64,86.91],[-12.95,80.09],[-24.57,76.23],[-25.88,69.47],[-30.03,63.41],[-38.92,66.94],[-44.5,61.7],[-47.46,56.44],[-46.75,54.17],[-49.24,46.8],[-34.89,37.95],[-26.23,33.38],[-22.08,32.01],[-21.13,36.58],[-18.05,39.14],[-14.49,36.86],[-3.93,40.97],[5.08,35.76]]],[[[181.33,227.46],[170.07,220.25],[160.1,221.01],[157.26,218.04],[155.12,218.8],[151.45,215.57],[147.89,215.57],[144.45,219.4],[149.55,222.54],[144.8,224.24],[137.69,223.39],[134.25,224.92],[121.2,225.17],[118.47,224.07],[115.63,220.16],[115.98,215.23],[117.76,208.76],[117.4,200.98],[118.47,196.35],[121.44,190.26],[125.83,172.58],[135.79,160.08],[135.55,155.73],[131.16,153.81],[118.35,151.28],[113.02,146.74],[104.71,148.66],[98.9,148.23],[98.19,145.34],[94.63,143.94],[89.41,146.3],[84.19,138.24],[82.89,134.47],[80.28,132.09],[76.6,131.57],[78.62,121.78],[81.23,118.6],[81.35,113.99],[75.89,111.96],[69.84,104.94],[69.13,97.46],[71.03,91.74],[77.2,87.36],[76.48,80.36],[71.98,77.93],[70.79,75.51],[73.04,72.89],[64.98,64.86],[66.88,56.8],[61.78,52.72],[60.95,49.44],[63.2,49.72],[69.49,44.16],[67.71,40.06],[71.62,30.26],[71.62,26.13],[63.56,11.58],[63.56,9.45],[70.67,5.28],[76.96,8.34],[89.65,3.71],[91.67,0],[88.82,-2.98],[89.06,-5.39],[97.48,-12.1],[99.38,-21.55],[97.12,-24.93],[89.89,-26.05],[87.99,-29.62],[89.89,-35.27],[98.66,-35.18],[101.99,-48.97],[104.48,-55.14],[104.71,-70.69],[99.97,-75.86],[101.75,-85.85],[104.95,-91.34],[107.56,-92.79],[118.95,-93.66],[131.4,-93.27],[136.62,-85.18],[134.72,-80.94],[139.23,-79.69],[142.08,-88.64],[147.41,-83.54],[147.41,-76.91],[148.84,-85.85],[147.77,-92.21],[148.48,-98.3],[151.56,-103.63],[160.7,-101.4],[170.9,-102.57],[174.69,-100.14],[183.35,-88.26],[184.89,-88.26],[174.34,-102.66],[171.25,-104.51],[163.31,-106.45],[160.93,-110.63],[161.05,-125.27],[156.78,-128.21],[152.39,-127.13],[152.51,-133.02],[162.48,-136.95],[162.71,-140.99],[160.1,-144.15],[153.58,-155.43],[153.22,-161.79],[160.93,-161.39],[175.29,-156.22],[184.42,-159],[188.45,-157.32],[193.43,-154.74],[197.7,-148.69],[197.94,-143.36],[192.72,-137.25],[201.74,-138.13],[203.99,-133.61],[208.85,-135.28],[221.07,-128.41],[230.44,-131.94],[232.1,-126.35],[230.2,-120.77],[223.68,-114.82],[227.24,-110.34],[233.4,-111.11],[243.13,-107.52],[245.15,-108.59],[253.09,-116.96],[256.18,-118.72],[266.61,-120.09],[281.92,-136.95],[296.86,-133.71],[300.77,-126.45],[310.62,-118.52],[319.75,-119.21],[322.95,-111.7],[324.38,-102.37],[329.6,-97.63],[337.31,-95.5],[338.61,-85.85],[342.52,-70.78],[340.98,-60.95],[338.49,-56.66],[333.39,-51.53],[333.04,-48.5],[337.19,-43.29],[345.73,-35.83],[349.17,-29.53],[347.03,-20.43],[352.01,-12.2],[352.01,-6.98],[353.56,-5.49],[351.06,3.99],[348.57,7.88],[353.2,18.77],[352.73,24.3],[358.66,27.51],[362.33,38.59],[360.55,46.9],[355.45,59.25],[352.61,61.51],[349.05,59.43],[349.4,56.35],[345.49,51.35],[339.32,49.9],[337.19,51.72],[340.98,57.17],[335.41,59.07],[325.44,64.32],[313.23,67.84],[311.45,71.81],[308.25,71.54],[303.74,73.88],[301.84,77.39],[296.39,78.38],[294.01,82.7],[288.08,81.44],[280.97,83.41],[277.88,85.66],[272.07,94.33],[267.33,87.63],[265.9,89.86],[269.82,98.62],[272.07,101.47],[278,105.92],[279.78,109.03],[275.75,117.01],[279.42,122.05],[283.69,131.13],[289.74,137.8],[293.06,137.72],[300.54,146.39],[307.06,151.37],[310.38,156.6],[313.94,156.43],[318.45,160.61],[322.72,166.08],[321.77,175],[318.09,178.2],[311.92,175.26],[310.97,176.12],[309.31,184.67],[306.47,187.77],[298.52,190.52],[289.74,196.18],[287.96,200.38],[294.37,209.52],[294.37,213.53],[292.47,217.78],[296.98,218.89],[297.69,221.01],[296.39,229.66],[291.88,228.3],[288.68,225.51],[288.32,221.78],[285.47,220.33],[278.83,221.95],[274.92,219.4],[269.82,217.95],[268.99,222.79],[253.57,224.58],[242.89,229.24],[239.81,232.28],[229.37,233.55],[225.81,227.63],[218.7,226.27],[211.22,226.61],[210.28,232.62],[207.31,237.69],[203.04,239.37],[203.63,235.24],[199.24,233.8],[198.18,229.91],[188.81,224.92],[185.49,227.37]]],[[[319.28,-132.14],[319.16,-126.45],[315.48,-129.58],[311.69,-129.58],[309.55,-124.59],[307.89,-124.39],[302.08,-128.9],[301.01,-132.92],[301.72,-141.29],[303.74,-146.62],[306.94,-149.98],[309.79,-150.08],[312.04,-145.33],[316.79,-143.16],[317.97,-140.79],[315.01,-136.76]]],[[[335.76,-107.81],[335.88,-103.34],[326.39,-103.83],[326.28,-110.43],[323.07,-113.94],[323.07,-117.74]]],[[[239.33,-134.1],[234.23,-134],[230.32,-136.85],[232.81,-140.7],[237.67,-138.82]]],[[[141.25,-155.13],[140.89,-162.09],[144.45,-170.66],[143.62,-161.59],[151.92,-161.09],[150.97,-159.6],[142.55,-158.61]]],[[[150.5,-150.87],[146.11,-149.68],[144.92,-152.36],[147.89,-153.64]]]]},places:{can:{halifax:[-225.95,-9.71],toronto:[-267.87,2.08],montreal:[-253.09,-7.75],vancouver:[-376.25,-31.88],calgary:[-354.37,-31.85],winnipeg:[-314.2,-22.21],quebec:[-251.04,-20.88],sudbury:[-273.16,-10.26],saskatoon:[-335.91,-34.3],leamington:[-271.82,6.03],label:[-318.86,-51.67]},usa:{newyork:[-252.02,12.63],houston:[-313.74,63.03],miami:[-263.29,74.44],chicago:[-290.26,15.24],sanfrancisco:[-388.25,19.31],boston:[-246.32,3.6],iowa:[-307.32,12.84],kansas:[-322.69,29.3],detroit:[-279.1,11.94],neworleans:[-298.35,59.87],texas:[-330.86,51.73],losangeles:[-380.16,35.91],label:[-322.37,25.03]},mex:{veracruz:[-318.89,107.83],cdmx:[-329.82,105.13],monterrey:[-331.51,81.16],queretaro:[-334.53,98.21],guadalajara:[-345.24,99.51],tijuana:[-379.22,47.57],sonora:[-364.17,59.64],chihuahua:[-349.58,67.28],puebla:[-324.08,111.18],yucatan:[-291.83,103.66],sinaloa:[-355.2,80.72],label:[-338.31,91.27]},later:{label:[-157.76,209.94]},nld:{rotterdam:[10.87,2.67],maasvlakte:[1.98,2.14],amsterdam:[28.99,-20.95],westland:[7.25,-1.07],denhaag:[10.21,-5.89],bollen:[17.46,-16.1],alkmaar:[25.04,-34.48],flevo:[50.41,-27.98],friesland:[57,-60.67],groningen:[85,-66.17],twente:[88.3,-17.18],utrecht:[36.24,-5.36],eindhoven:[47.11,28.18],kinderdijk:[21.09,6.41],zeeland:[-5.6,25.54],veluwe:[60.29,-11.8]}},ranges:{rockies:[[-383.83,-81.72,6],[-378.03,-63.54,7],[-369.68,-47.16,8],[-362.23,-35.18,9],[-358.05,-21.76,8],[-352.4,-5.11,7],[-348.03,8.85,7],[-343.51,20.48,8.5],[-344.53,33.33,6]],coast:[[-381.91,-53.83,5],[-378.19,-39.76,6.5],[-375.12,-25.66,6],[-380.87,-10.36,5],[-382.59,18.35,7],[-382.11,26.52,6]],appal:[[-245.9,-3.54,2.6],[-255.15,9.7,2.2],[-263.96,24.98,2.8],[-274.35,38.65,3]],smocc:[[-358.18,60.77,4.5],[-354.03,73.35,5.5],[-348.9,87.5,5],[-345.8,94.93,4]],smori:[[-330.51,86.23,4],[-328.63,94.62,4.4],[-324.3,102.27,3.8]],andes:[[-223.06,148.33,4],[-231.39,166.38,5],[-236.6,186.12,6],[-233.46,208.32,6],[-219.62,223.86,6.5],[-200.78,233.39,7],[-184.93,245.44,7],[-178.71,264.86,7.5],[-179.02,287.61,8],[-177.61,305.86,8],[-175.38,327.96,6],[-172.47,351.8,5.5],[-168.78,371.17,5]]},boxNA:[-480,-190,-160,230],boxSA:[-264,107,-43,406],boxNL:[-48,-97,122,73],rangeNA:14,rangeNL:8};var at=1.1,yr=(i,e,t)=>{let n=!1;for(let s of i)for(let r of s)for(let a=0,o=r.length-1;a<r.length;o=a++)r[a][1]>t!=r[o][1]>t&&e<(r[o][0]-r[a][0])*(t-r[a][1])/(r[o][1]-r[a][1])+r[a][0]&&(n=!n);return n};function b3(i,e){let t=i.map(s=>{let r=new Vt(s[0].map(([a,o])=>new he(a,-o)));return r.holes=s.slice(1).map(a=>new Ei(a.map(([o,l])=>new he(o,-l)))),r}),n=new nn(t,{depth:e+.8,bevelEnabled:!0,bevelThickness:.3,bevelSize:.28,bevelOffset:-.28,bevelSegments:1});return n.rotateX(-Math.PI/2),n.translate(0,-1.1,0),n}var gi=[],ft=Ss(5),wc={agri(i,e){for(let t=0;t<4;t++){let n=(t-1.5)*1.15;i.box(4.6,.9,1.1,"#8fcfc6",0,0,n).gable(4.6,.55,1.12,"#b5e0d6",0,.9,n);for(let s=0;s<6;s++)i.box(.05,.95,1.16,O.white,-2.3+s*.92,0,n);e.box(4.3,.1,.8,"#fff",0,.93,n)}for(let t=0;t<5;t++)i.box(4.8,.14,.5,t%2?"#3f8f5b":"#8cc06a",0,0,3.2+t*.62)},energy(i,e,t){for(let[n,s,r]of[[-1.6,-1,1],[.8,.6,1.2],[2.6,-1.8,.9]])i.at(n,0,s,0,r,()=>$u(i,5.2,2.3,-.6));for(let n=0;n<3;n++)for(let s=0;s<4;s++)i.at(-2.6+s*1.2,.35,2.4+n*.95,0,1,()=>i.add(new en(1.05,.06,.7),"#1f4e79",0,0,0,.5).box(.06,.4,.06,O.steel,0,-.35,0))},industry(i,e){for(let t=0;t<4;t++){let n=(t-1.5)*1.2;i.box(1.18,1.5,3,O.cream,n,0,0);let s=new Vt([[-.59,0],[.59,0],[-.59,.85]].map(a=>new he(...a))),r=new nn(s,{depth:3,bevelEnabled:!1});r.translate(0,0,-1.5),i.add(r,O.red,n,1.5,0),e.box(.8,.3,.04,"#fff",n,.8,1.51)}for(let t of[-.8,.3])i.cyl(.3,.22,4.2,O.brick,3.1,0,t).cyl(.235,.23,.4,O.white,3.1,3.4,t);i.box(1.6,.9,1.4,O.steel,3,0,1.6)},trade(i,e){Mr(i,0,0),Mr(i,0,2.6),Ku(i,2.6,-.6,4,5),e.box(.2,.2,.2,"#fff",-2.6,4.1,0).box(.2,.2,.2,"#fff",-2.6,4.1,2.6)},water(i,e){for(let[t,n,s]of[[-1.7,-.6,1.25],[1.1,-1,1.25],[-.4,1.7,1.05]])i.cyl(s,s,.6,O.white,t,0,n,22).cyl(s*.86,s*.86,.06,"#2aa7b8",t,.58,n,22).box(s*1.8,.1,.12,O.ink,t,.66,n,.6).cyl(.12,.12,.3,O.red,t,.6,n,8);i.cyl(.16,.16,2.8,O.white,2.7,0,1.2,10).cyl(.35,1.05,.9,"#3aa0c0",2.7,2.6,1.2).cyl(1.05,1.05,.5,O.white,2.7,3.5,1.2).cone(1.1,.5,O.red,2.7,4,1.2,14)},health(i,e){i.box(3.4,2.4,1.6,O.white,0,0,-.6).box(1.5,3.4,1.5,O.white,-1.4,0,1).box(1.52,.5,1.52,O.teal,-1.4,3,1).box(3,1,1.7,O.glass,.9,0,1);for(let t=0;t<3;t++)i.box(3.44,.28,1.64,"#5fb3b3",0,.45+t*.7,-.6),e.box(3.1,.16,.03,"#fff",0,.5+t*.7,.23);i.box(.9,.3,.06,O.teal,-1.4,2.1,1.77).box(.3,.9,.06,O.teal,-1.4,1.8,1.77)},tech(i,e){i.box(3.8,.45,3.8,O.ink,0,0,0).box(2.5,.3,2.5,O.teal,0,.45,0).box(1.3,.35,1.3,O.sun,0,.75,0);for(let t=0;t<7;t++){let n=(t-3)*.52;for(let s of[1,-1])i.box(.8,.12,.2,O.sun,s*2.2,.1,n).box(.2,.12,.8,O.sun,n,.1,s*2.2)}e.box(1,.05,1,"#fff",0,1.1,0),i.cyl(.1,.04,4,O.white,2.9,0,-2.6,8).box(.7,.08,.7,O.red,2.9,2.6,-2.6).cyl(.1,.5,.3,O.cream,2.9,3,-2.6),e.box(.16,.16,.16,"#fff",2.9,4,-2.6)}};function $u(i,e,t,n){i.cyl(.13,.07,e,O.white,0,0,0,10).box(.5,.22,.22,O.white,0,e-.08,0,n);let s=new L(Math.cos(n)*-.32,e+.03,Math.sin(n)*.32).applyMatrix4(i.m),r=new L().setFromMatrixScale(i.m).x;gi.push([s.x,s.y,s.z,n+Math.PI,t*r,1+ft()*.5,0])}function Tc(i,e=O.brick){i.facet(new mn(.42,.75,2,8),e,0,1,0).cyl(1,1,.1,O.cream,0,.75,0,16).facet(new Kn(.47,8,4,0,7,0,1.6),O.ink,0,2,0).box(.3,.5,.05,O.white,0,.1,.7);let t=new L(-.55,2.12,0).applyMatrix4(i.m),n=new L().setFromMatrixScale(i.m).x;gi.push([t.x,t.y,t.z,Math.PI,1.65*n,.55,1])}function Mr(i,e,t){for(let n of[-1,1])for(let s of[-.6,.6])i.box(.16,2.6,.16,O.red,e+n*.8,0,t+s);i.box(1.8,.2,1.4,O.red,e,2.5,t).box(5.6,.2,.22,O.red,e-.7,3.3,t-.25).box(5.6,.2,.22,O.red,e-.7,3.3,t+.25).box(.14,1.7,.14,O.red,e+.4,2.6,t),i.beam(e+.4,4.3,t,e-3.3,3.4,t,.06,O.ink).beam(e+.4,4.3,t,e+2,3.4,t,.06,O.ink).box(.5,.4,.5,O.white,e-1.5,2.95,t).box(.03,1.1,.03,O.ink,e-2.4,2.2,t).box(.42,.3,.9,O.sun,e-2.4,1.9,t)}function Ku(i,e,t,n,s){let r=[O.red,O.sun,O.teal,O.cream,O.deep,O.pink];for(let a=0;a<n;a++)for(let o=0;o<s;o++)for(let l=0;l<1+ft()*3;l++)i.box(.95,.36,.4,r[Math.floor(ft()*6)],e+a*1.02-1,l*.37,t+o*.46)}function rn(i,e,t,n,s,r=.1){for(let a=0;a<e;a++){let o=ft()*7,l=Math.sqrt(ft())*t,c=n*(.25+.75*ft())*(1-l/t*.65),h=.5+ft()*.55,d=Math.cos(o)*l,u=Math.sin(o)*l,f=s[Math.floor(ft()*s.length)];i.box(h,c,h*(.8+ft()*.4),f,d,0,u),ft()<.4&&i.box(h*.6,c*.18,h*.6,f,d,c,u)}}function ko(i,e,t,n,s,r,a,o=at){let c=[],h=(p,m,y)=>Array.from({length:7},(T,b)=>{let R=(b+ft()*.5)/7*6.283,w=p*(1-y+ft()*2*y);return[Math.cos(R)*w,m*(1-y*.4+ft()*y*.8),Math.sin(R)*w]}),d=h(s,0,.12),u=h(s*.42,n*.58,.16),f=[s*(ft()-.5)*.15,n,s*(ft()-.5)*.15],g=[],S=[];for(let p=0;p<7;p++){let m=(p+1)%7;g.push(...d[p],...u[p],...d[m],...d[m],...u[p],...u[m]),(a?S:g).push(...u[p],...f,...u[m])}for(let[p,m]of[[g,r],[S,a]])if(p.length){let y=new wt;y.setAttribute("position",new tt(p,3)),y.computeVertexNormals(),i.add(y,m,e,o,t)}}function mi(i,e,t,n,s,r,a=()=>!0){for(let o=0;o+1<e.length;o++){let[l,c]=[e[o],e[o+1]],h=Math.hypot(c[0]-l[0],c[1]-l[1]),d=Math.max(1,Math.round(h/t));for(let u=0;u<d;u++)for(let f=0;f<2;f++){let g=(u+ft()*.8)/d,S=(l[2]+(c[2]-l[2])*g)*(f?.45+ft()*.3:.7+ft()*.4),p=f?(ft()<.5?-1:1)*(2.5+ft()*2.5):(ft()-.5)*2,m=l[0]+(c[0]-l[0])*g+p,y=l[1]+(c[1]-l[1])*g+(ft()-.5)*2;(!n||yr(n,m,y))&&a(m,y)&&ko(i,m,y,S,S*.72+.8,s,S>4.2?r:null)}}}function Qu(i,e){let t={group:new Pt,countries:{},pins:[],spin:gi},n=En.land,s=En.places,r=(Z,W,ne,Ce,Me,Ne,Xe,G)=>{let J=new Pt,V=[],pe=Bt({land:{tex:G.tex,box:G.box,sand:Ne,vary:Me,snow:Xe}});V.push(pe);let K=new ut().add(b3(W,ne),Ce).mesh(pe);J.add(K),t.group.add(J);let Ue={g:J,mats:V,add(Ie,He){let Ze=Bt(He);V.push(Ze);let je=Ie.mesh(Ze);return J.add(je),je},light(Ie){J.add(new _t(Ie.geo(),Oi("#ffcf78",.8)))}};return t.countries[Z]=Ue,Ue},a=r("nld",n.nld,at,"#86a884","#a5b98a","#ead9b4",-1,i.nl);r("nei",n.nei,.7,"#a3b3a0","#b0bca8","#ddd2b4",-1,i.nl);let o=new ut,l=new ut,c=new ut,h=[O.red,O.sun,O.pink,"#efe6d3","#a65368","#c9794e"];for(let[Z,W,ne,Ce]of[["bollen",1.25,9,9],["flevo",1.5,11,10],["alkmaar",1.1,7,7]])o.at(s.nld[Z][0],at,s.nld[Z][1],.35,1,()=>{for(let Me=0;Me<Ce;Me++)yr(n.nld,s.nld[Z][0]+(Me-Ce/2)*W*.9,s.nld[Z][1])&&o.box(W*.82,.22,ne,h[Me%6],(Me-Ce/2)*W,0,0)});o.at(s.nld.maasvlakte[0]+2,at,s.nld.maasvlakte[1]+1,0,.8,()=>{Mr(o,0,0),Mr(o,0,2.4),Mr(o,0,-2.4),Ku(o,3,-2,5,9)}),o.at(s.nld.westland[0]+2,at,s.nld.westland[1]-3,.4,.62,()=>{wc.agri(o,l),o.at(5.4,0,0,0,1,()=>wc.agri(o,l))});for(let[Z,W,ne]of[[0,0,.85],[2.2,1.6,.75]])o.at(s.nld.kinderdijk[0]-3+Z,at,s.nld.kinderdijk[1]+W,0,ne,()=>Tc(o,ne>1.1?O.brick:"#5b7f4e"));o.at(s.nld.bollen[0]-1,at,s.nld.bollen[1]-7.4,0,.9,()=>Tc(o,"#e9dfca")),o.at(s.nld.friesland[0]-6,at,s.nld.friesland[1]+6,0,1.4,()=>Tc(o,O.brick));for(let Z=0;Z<9;Z++){let W=-11+Z%3*5.4+Math.floor(Z/3)*1.6,ne=-17-Math.floor(Z/3)*7;o.at(W,.1,ne,0,1.25,()=>{o.cyl(.3,.3,.9,O.sun,0,-.5,0,10),$u(o,5.4,2.5,-.35)})}let[d,u]=s.nld.rotterdam;o.at(d+1.2,at,u+1.6,-.25,1.15,()=>{o.box(8,.18,.7,O.white,0,.7,0).beam(-1.3,0,0,-.6,3,0,.34,O.white).beam(-.6,3,0,-1.5,5.2,0,.3,O.white);for(let Z=0;Z<7;Z++)o.beam(-1.45,5-Z*.13,0,.6+Z*.52,.8,0,.035,O.white);o.beam(-1.5,5.1,0,-3.6,.8,0,.06,O.white),o.box(9,.05,2.4,"#2a8aa0",0,.02,0)}),c.at(d+2.4,at,u-2.4,0,1,()=>rn(c,15,2.6,4.6,[O.white,O.steel,O.cream,"#c9d8d6"])),c.at(d+6.5,at,u+.6,0,1,()=>rn(c,9,1.8,3.6,[O.white,O.steel,O.red]));let f=[O.brick,"#7d3b2c",O.ink,"#c98a4b",O.cream,"#46614f"];for(let Z=0;Z<3;Z++)for(let W=0;W<9;W++){let ne=1.1+ft()*.8,Ce=f[Math.floor(ft()*6)],Me=s.nld.amsterdam[0]-1+W*.62,Ne=s.nld.amsterdam[1]-2+Z*1.9;c.box(.6,ne,1,Ce,Me,at,Ne),o.gable(1,.55,.6,"#8b3a2a",Me,at+ne,Ne,Math.PI/2).box(.44,.5,.05,O.white,Me,at+ne-.35,Ne+.5)}for(let Z=0;Z<2;Z++)o.box(7,.06,.6,"#2a8aa0",s.nld.amsterdam[0]+1.4,at,s.nld.amsterdam[1]-1.05+Z*1.9);c.at(s.nld.utrecht[0],at,s.nld.utrecht[1],0,1,()=>rn(c,12,2.4,2.4,f)),c.at(s.nld.eindhoven[0],at,s.nld.eindhoven[1],0,1,()=>rn(c,14,2.8,3,[O.white,O.steel,O.teal])),c.at(s.nld.denhaag[0]+2,at,s.nld.denhaag[1]-2,0,1,()=>rn(c,10,1.8,3.4,[O.white,O.brick,O.steel])),a.add(o),a.add(c,{city:!0});let g=[],S=(Z,W,ne,Ce,Me,Ne=at)=>{let Xe=0,G=0;for(;Xe<W&&G++<W*12;){let J=ne[0]+ft()*(ne[2]-ne[0]),V=ne[1]+ft()*(ne[3]-ne[1]);yr(Z,J,V)&&(!Me||Me(J,V))&&(g.push([J,Ne,V,Ce*(.42+ft()*.4),Z===n.can?1:Z===n.usa?2:0]),Xe++)}},[p,m]=s.nld.veluwe;S(n.nld,e?160:380,[p-10,m-9,p+12,m+11],.8),S(n.nld,e?90:260,[30,0,80,50],.7),a.light(l);let y=r("can",n.can,at,"#3f7772","#639088","#e2dcc6",1,i.na),T=r("usa",n.usa,at,"#d9b26a","#cdb979","#f0e0ba",.8,i.na),b=r("mex",n.mex,at,"#bd6248","#cf8560","#efd6a8",0,i.na);r("cam",n.cam,.6,"#aab3a6","#b9bfae","#ded6bd",0,i.na);let R=r("sam",n.sam,.8,"#9db096","#b7bd9f","#e2d9bd",0,i.sa),w={can:{agri:[-334,-30],energy:[-249,-27],industry:[-279,-17],trade:[-226.6,-9.8],water:[-311,-24],health:[-256,-8.5],tech:[-352,-37]},usa:{agri:[-309,10],energy:[-333,49],industry:[-286,20],trade:[-315,62.5],water:[-294,57],health:[-249,5],tech:[-383,23]},mex:{agri:[-341.5,86.5],energy:[-364,58],industry:[-332.5,95],trade:[-321,105.6],water:[-292,104],health:[-346,65],tech:[-343,97.5]}},_={can:1.05,usa:1.05,mex:.86},x=[];for(let Z of["can","usa","mex"]){let W=t.countries[Z];W.marks={};for(let ne in w[Z]){let[Ce,Me]=w[Z][ne],Ne=new Pt;x.push([Ce,Me,4.6]);let Xe=new ut,G=new ut,J=gi.length;wc[ne](Xe,G),Ne.position.set(Ce,at,Me),Ne.scale.setScalar(_[Z]),Ne.rotation.y=ne==="trade"?{can:Math.PI,usa:-Math.PI/2,mex:Math.PI}[Z]:.3;let V=Bt();W.mats.push(V);let pe=Xe.mesh(V);Ne.add(pe),G.parts.length&&Ne.add(new _t(G.geo(),Oi("#ffcf78",.8))),W.g.add(Ne),W.marks[ne]={g:Ne,mt:V,base:_[Z],pop:0,spin:[J,gi.length]};for(let K=J;K<gi.length;K++)gi[K].parent=Ne;t.pins.push({c:Z,s:ne,pos:new L(Ce,at+5.2*_[Z],Me)})}}let C=(Z,W)=>!x.some(ne=>Math.hypot(ne[0]-Z,ne[1]-W)<ne[2]),A=En.ranges,U=[...n.can,...n.usa];o=new ut,mi(o,A.rockies,3.6,n.can,"#5a7280","#f8faf9",C),mi(o,A.coast,3.4,n.can,"#4c6a70","#f8faf9"),y.add(o),o=new ut,mi(o,A.rockies,3.6,n.usa,"#a5785a","#f8f2e6",C),mi(o,A.coast,3.4,n.usa,"#987253","#f8f2e6",C),mi(o,A.appal,2.6,n.usa,"#98985f"),T.add(o),o=new ut,mi(o,A.smocc,4.2,n.mex,"#8f4638",null,C),mi(o,A.smori,4,n.mex,"#9a4e3e",null,C),ko(o,-328,111,5,3,"#6b3d44","#f5eee2"),ko(o,-331.4,109.6,4,2.6,"#754247","#f5eee2");{let Z=new ut;mi(Z,A.andes,4.4,n.sam,"#8b9088","#f1efe6"),R.add(Z)}for(let Z=0;Z<90;Z++){let W=-352+Z%10*.85,ne=88+Math.floor(Z/10)*.8;yr(n.mex,W,ne)&&C(W,ne)&&o.facet(new $n(.3,.7,5),"#2f9d94",W,at+.3,ne).facet(new $n(.38,.4,5),"#1f8a8c",W,at+.16,ne,0,.6)}b.add(o),o=new ut,o.at(-327.6,at,103.6,0,.8,()=>rn(o,26,3,5,[O.cream,O.pink,O.white,"#f3b562",O.teal])),o.at(-333,at,79,0,.8,()=>rn(o,14,2.2,4,[O.cream,O.white,O.sun])),b.add(o,{city:!0}),o=new ut;let I=["#96a566","#7d9664","#c0925a","#e2c687","#aba86c"];for(let Z=0;Z<8;Z++)for(let W=0;W<6;W++){let ne=-337+Z*3.1,Ce=20+W*3.1;ft()<.82&&C(ne,Ce)&&o.cyl(1.36,1.36,.12,I[Math.floor(ft()*5)],ne,at-.02,Ce,24)}for(let Z=0;Z<9;Z++)for(let W=0;W<4;W++){let ne=-318+Z*3.2,Ce=3+W*2.9-6;C(ne,Ce)&&yr(n.usa,ne,Ce)&&o.box(2.9,.1,2.6,I[Math.floor(ft()*5)],ne,at,Ce)}T.add(o),o=new ut,o.at(-252.6,at,12.4,0,1,()=>{rn(o,40,3.4,9,[O.ink,O.steel,O.cream,O.white,"#3b5f78",O.brick]),o.box(1.1,8,1.1,O.cream,.4,0,.6).box(.75,1.6,.75,O.cream,.4,8,.6).box(.14,1.8,.14,O.steel,.4,9.6,.6)}),o.at(-291,at,13.4,0,1,()=>rn(o,14,2,6,[O.ink,O.steel,O.white])),o.at(-380,at,36,0,1,()=>rn(o,16,2.6,4,[O.white,O.cream,O.pink])),o.at(-264.6,at,73,0,1,()=>rn(o,9,1.5,3.4,[O.white,O.pink,O.glass])),o.at(-306,at,58,0,1,()=>rn(o,12,2,4.6,[O.steel,O.white,O.ink])),T.add(o,{city:!0}),o=new ut,o.at(-268,at,.6,0,1,()=>{rn(o,20,2.3,4.6,[O.white,O.steel,O.glass,O.ink]),o.cyl(.26,.1,7,O.white,.3,0,1.4,10).cyl(.3,.6,.4,O.red,.3,5,1.4).cyl(.6,.3,.35,O.white,.3,5.4,1.4)}),o.at(-376,at,-30.5,0,1,()=>rn(o,12,1.7,4,[O.glass,O.white,O.steel])),y.add(o,{city:!0});let D=[[-287,-4.5,7,2,.12],[-283.6,9.5,1.7,5.6,-.05],[-275,2.2,2.8,3.8,.5],[-268.6,10.6,4.4,1.2,-.42],[-262,4.6,3.4,1.1,-.12],[-314,-31,1.7,5,.25],[-343,-73,5,1.7,-.4],[-352,-88,3.6,2.6,.2]];o=new ut;for(let[Z,W,ne,Ce,Me]of D){let Ne=new Vt,Xe=26;for(let J=0;J<Xe;J++){let V=J/Xe*6.283,pe=1+Math.sin(V*3+Z)*.12+Math.sin(V*5+W)*.07,K=Math.cos(V)*ne*pe,Ue=Math.sin(V)*Ce*pe;J?Ne.lineTo(K,Ue):Ne.moveTo(K,Ue)}let G=new er(Ne);G.rotateX(-Math.PI/2),o.add(G,"#3b7a96",Z,at+.05,W,0,Me),x.push([Z,W,Math.max(ne,Ce)+.6])}{let Z=o.mesh(Bt({polygonOffset:!0,polygonOffsetFactor:-1}),!1);t.group.add(Z)}let z=(Z,W,ne,Ce)=>Z.some(Me=>Math.hypot(Me[0]-W,Me[1]-ne)<Ce),Y=[...A.rockies,...A.coast];S(n.can,e?1100:2600,[-400,-62,-205,4],1,(Z,W)=>C(Z,W)&&!z(Y,Z,W,5)),S(n.usa,e?120:300,[-396,-14,-372,18],1,(Z,W)=>C(Z,W)&&!z(A.coast,Z,W,3)),S(n.usa,e?150:380,[-288,10,-240,52],.8,(Z,W)=>C(Z,W)&&Math.hypot(Z+252,W-12)>5);{let[Z,W]=s.later.label;S(n.sam,e?420:1e3,[Z-50,W-46,Z+42,W+24],1.15,(ne,Ce)=>!z(A.andes,ne,Ce,9)&&((ne-Z+4)/44)**2+((Ce-W+12)/30)**2<.7+ft()*.5,.8)}let j=new ut().cone(.62,1.5,"#fff",0,.25,0,6).cone(.46,1.1,"#fff",0,1,0,6,.5).box(.14,.3,.14,"#7a5a3c").geo(),k=new lt,se=["#2a5550","#36655a","#244a4a","#4a7567"];for(let Z of[0,1,2]){let W=g.filter(Me=>Me[4]===Z),ne=Bt(),Ce=new oi(j,ne,W.length);Z&&[y,T][Z-1].mats.push(ne),W.forEach(([Me,Ne,Xe,G],J)=>{Ce.setMatrixAt(J,k.makeScale(G,G*(1+ft()*.4),G).setPosition(Me,Ne,Xe)),Ce.setColorAt(J,new $e(se[J%4]))}),Ce.castShadow=!0,Ce.receiveShadow=!0,Ce.frustumCulled=!1,(Z?[y,T][Z-1].g:t.group).add(Ce)}let $=Z=>{let W=new ut;if(Z)for(let ne=0;ne<4;ne++){let Ce=ne*Math.PI/2+.4;W.add(new en(.03,1,.05).translate(0,.5,0),O.ink,0,0,0,Ce).add(new en(.03,.74,.22).translate(.02,.6,.1),O.cream,0,0,0,Ce)}else{for(let ne=0;ne<3;ne++){let Ce=new Vt([[-.03,0],[.05,0],[.075,.2],[.015,1],[-.015,1]].map(Ne=>new he(...Ne))),Me=new nn(Ce,{depth:.03,bevelEnabled:!1});Me.rotateY(Math.PI/2),W.add(Me,O.white,0,0,0,ne*2.0944)}W.add(new Kn(.075,10,8),O.red)}return W.geo()},le=Bt({side:Ht});t.rotors=[0,1].map(Z=>{let W=gi.filter(Ce=>Ce[6]===Z),ne=new oi($(Z),le,W.length);return ne.castShadow=!0,ne.frustumCulled=!1,ne.userData.l=W,t.group.add(ne),ne});let ve=new Dt,Te=new Dt,Ve=new L(1,0,0),ee=new L(0,1,0),me=new L,Ae=new L;return t.tick=Z=>{for(let W of t.rotors)W.userData.l.forEach((ne,Ce)=>{ve.setFromAxisAngle(ee,-ne[3]*0+ne[3]).multiply(Te.setFromAxisAngle(Ve,Z*ne[5]+Ce*1.7)),k.compose(me.set(ne[0],ne[1],ne[2]),ve,Ae.setScalar(ne[4])),ne.parent&&(ne.parent.updateMatrixWorld(),k.premultiply(ne.parent.matrixWorld)),W.setMatrixAt(Ce,k)}),W.instanceMatrix.needsUpdate=!0},t}function ju(){let i=new ut,e=Ss(77),t=[[-122,-13,7],[-158,22,6],[-164,-14,8.5],[-172,34,7],[-178,-30,9],[-106,-28,5],[-136,44,6]];for(let[s,r,a]of t){let o=new us(1,1),l=o.attributes.position,c={};for(let h=0;h<l.count;h++){let d=[0,1,2].map(g=>l.array[h*3+g].toFixed(2)).join(),u=c[d]??(c[d]=.72+e()*.55),f=l.getY(h)*u;l.setXYZ(h,l.getX(h)*u*a*.75,(f>0?Math.pow(f,.8):f*.4)*a,l.getZ(h)*u*a*.6)}o.computeVertexNormals(),i.add(o,"#e9f5f3",s,-.4,r,0,e()*6),i.facet(new us(a*.16,0),"#d6ecec",s+a*.9,.1,r+a*.4)}return{mesh:i.mesh(Bt()),tops:[[-128,9,8],[-136,15,2],[-126,11.5,-13],null,[-125,2.5,11],[-150,21,-16]].map(s=>s&&new L(...s))}}function ed(){let i=new Pt,e=new ut;for(let[a,o,l,c]of[[0,0,2.6,4.4],[3,1.4,1.5,2.6],[-3,.8,1.8,2.8],[.8,3,1.1,2.4]])ko(e,a,o,l,c,"#47616b",null,-.4);e.cyl(1.05,.85,2,O.white,0,1.4,0,18).cyl(.86,.76,1.7,O.red,0,3.4,0,18).cyl(.77,.67,1.7,O.white,0,5.1,0,18).cyl(.67,.58,1.6,O.red,0,6.8,0,18).cyl(.95,.95,.14,O.ink,0,8.4,0,18).cyl(.9,.9,.06,O.ink,0,8.9,0,18).cyl(.36,.36,.95,"#ffe9a8",0,8.5,0,12).cone(.75,.75,O.red,0,9.4,0,14).box(1.6,1.1,1.3,O.white,1.8,1.4,.6).gable(1.7,.6,1.5,O.red,1.8,2.5,.6),i.add(e.mesh(Bt())),i.add(new _t(new ut().cyl(.4,.4,.8,"#fff",0,8.55,0).geo(),Oi("#ffe9a0",1)));let t={value:0},n=new $n(9,90,40,1,!0);n.translate(0,-45,0),n.rotateZ(Math.PI/2);let s=new Ot({uniforms:{...Rt,uB:t},transparent:!0,depthWrite:!1,blending:or,side:Ht,vertexShader:"varying float vL;varying vec3 vN,vV;void main(){vL=abs(position.x)/90.;vec4 w=modelMatrix*vec4(position,1.);vN=mat3(modelMatrix)*normal;vV=w.xyz-cameraPosition;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying float vL;varying vec3 vN,vV;uniform float uB;${Fi}void main(){float g=grain();float a=pow(abs(dot(normalize(vN),normalize(vV))),1.4);float b=pow(1.-vL,1.6)*a*uB;gl_FragColor=vec4(vec3(1.,.8,.42)*max(0.,b*(1.+g*.6)),1.);}`}),r=new Pt;for(let a of[Math.PI]){let o=new _t(n,s);o.rotation.y=a,r.add(o)}return r.position.y=8.95,r.rotation.z=-.05,i.add(r),i.userData={beams:r,uB:t},i}function td(i){let e=new Pt;e.userData.r=[];for(let{pts:s,main:r}of i){let a=new Ai(s.map(p=>new L(p[0],.55,p[1]))),o=160,l=a.getLength(),c=[],h=[],d=[],u=[];for(let p=0;p<=o;p++){let m=a.getPointAt(p/o),y=a.getTangentAt(p/o);c.push(m.x,m.y,m.z,m.x,m.y,m.z),u.push(-y.z,y.x,y.z,-y.x),h.push(p/o*l,0,p/o*l,1),p<o&&d.push(p*2,p*2+1,p*2+2,p*2+1,p*2+3,p*2+2)}let f=new wt;f.setAttribute("position",new tt(c,3)),f.setAttribute("uv",new tt(h,2)),f.setAttribute("side",new tt(u,2)),f.setIndex(d);let g={uW:{value:.85},uDraw:{value:0},uOn:{value:1},uFlow:{value:1},uFade:{value:1}},S=new _t(f,new Ot({uniforms:{...Rt,...g,uLen:{value:l}},transparent:!0,side:Ht,depthWrite:!1,vertexShader:"varying vec2 vU;attribute vec2 side;uniform float uW;void main(){vU=uv;vec3 p=position;p.xz+=side*uW;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:"varying vec2 vU;uniform float uFade,uTime,uDraw,uOn,uW,uFlow,uLen;void main(){float d=fract((vU.x-uTime*3.*uFlow)/(4.*max(1.,uW/1.1)));float a=smoothstep(.0,.04,d)*smoothstep(.62,.58,d);float e=smoothstep(.0,.12,vU.y)*smoothstep(1.,.88,vU.y);a*=step(vU.x,uDraw*uLen)*e;vec3 c=mix(vec3(.96,.93,.87),vec3(.88,.38,.24),uOn);gl_FragColor=vec4(c,a*mix(.75,1.,uOn)*uFade);}"}));S.renderOrder=3,S.frustumCulled=!1,e.add(S),e.userData.r.push({...g,main:r,curve:a,end:s[s.length-1]})}let t=i[0].pts,n={};return["can","usa","mex"].forEach((s,r)=>{n[s]=new Ai([...t,...i[r+1].pts.slice(1)].map(a=>new L(a[0],0,a[1])))}),e.userData.full=n,e}function nd(){let i=new Pt,e=Ss(21),t=Bt();for(let[n,s,r,a]of[[-246,22,66,5],[-392,24,74,7],[-408,22,4,6],[-286,26,-112,8],[-352,22,134,6],[-276,22,128,6],[-22,17,-52,5],[30,22,40,5],[66,24,-40,6]]){let o=new ut;for(let c=0;c<6;c++){let h=a*(.45+e()*.4)*(1-Math.abs(c-2.5)*.14);o.add(new Kn(h,18,10,0,Math.PI*2,0,Math.PI/2).scale(1.15,.62,.9),"#fffaf0",(c-2.5)*a*.52,0,(e()-.5)*a*.5)}o.add(new mn(a*.2,a*.2,.01,8),"#fffaf0");let l=o.mesh(t);l.receiveShadow=!1,l.position.set(n,s,r),l.userData.x=n,i.add(l)}return i}var w3=i=>i.cyl(6.6,6.6,.9,O.ink,0,-.3,0,40).cyl(6.15,6.15,.25,O.cream,0,.6,0,40),Sr=(i,e,t,n,s,r)=>{let a=new L(...n),o=new L(...s),l=o.clone().sub(a),c=new mn(t,e,l.length(),20);c.applyQuaternion(new Dt().setFromUnitVectors(new L(0,1,0),l.normalize())),a.add(o).multiplyScalar(.5),i.add(c,r,a.x,a.y,a.z)},T3=[i=>{let e=[0,6,0];for(let[n,s]of[[-3,1.6],[2.6,2.4],[.4,-3.2]])i.beam(...e,n,.8,s,.42,"#6d4a38");let t=n=>[-4.6+n*9.2,5.2+n*3.1,.9-n*1.8];Sr(i,.7,.8,t(0),t(.28),O.ink),Sr(i,.95,1.05,t(.26),t(.6),O.red),Sr(i,1.25,1.35,t(.58),t(1),O.sun),Sr(i,1.5,1.5,t(.95),t(1.02),O.ink),Sr(i,1.2,1.2,t(1.01),t(1.03),O.glass),i.cyl(.7,.5,1,O.ink,0,5.6,0)},i=>{i.box(3,4,3,O.white,-3,.8,-.8).box(3.06,1.3,2.2,"#4a627f",-3,2.7,-.8).box(3.8,.5,3.8,O.red,-3,4.8,-.8),i.box(.8,3,.8,O.ink,-.3,.8,2.1);let e=.42;for(let t=0;t<7;t++){let n=.2+t*.92;i.at(-.3,3.3,2.1,0,1,s=>s.add(new en(.93,.5,.4),t%2?O.white:O.red,n*Math.cos(e),n*Math.sin(e),0,0,0,e))}i.box(3.4,1.5,1.6,O.teal,2.6,.8,-2.2).box(3.4,1.5,1.6,O.sun,2.3,2.3,-2.2)},i=>{i.at(0,.8,0,.25,1,e=>{e.box(6.4,8.2,.4,O.ink,0,0,-.1).box(5.8,7.5,.3,O.white,0,.3,.2),e.box(2.2,.8,.7,O.sun,0,7.6,.15);for(let n=0;n<4;n++)e.box(.7,.7,.12,n<3?O.teal:"#c9d0d6",-2,5.9-n*1.15,.38).box(2.9-n%2*.7,.34,.12,"#8b9aa8",.3-n%2*.35,6.08-n*1.15,.38);let t=new mn(1.05,1.05,.3,18);e.add(t,O.red,1.5,1.7,.45,Math.PI/2)})},i=>{for(let t=0;t<8;t++){let n=t%2?3:5.6,s=new Vt([new he(0,-.95),new he(n,0),new he(0,.95)]),r=new nn(s,{depth:.18,bevelEnabled:!1});r.rotateX(-Math.PI/2),r.rotateY(t*Math.PI/4),i.add(r,t%2?"#a9b4bf":t?O.teal:O.red,0,.86+(t%2?0:.04),0)}i.cyl(.36,.36,8.4,O.ink,0,.8,0).cyl(.6,.1,.8,O.sun,0,9.1,0);let e=(t,n,s)=>{let r=new Vt([new he(-1,-.75),new he(3.6,-.75),new he(4.6,0),new he(3.6,.75),new he(-1,.75)]),a=new nn(r,{depth:.35,bevelEnabled:!1});a.translate(0,0,.36),i.add(a,s,0,t,0,0,n)};e(7.6,.35,O.red),e(5.7,Math.PI+.5,O.cream)}];function id(){let i=new Pt,e=Bt({});return i.userData.items=T3.map(t=>{let n=new ut;w3(n),t(n);let s=n.mesh(e);return s.scale.setScalar(.001),s.visible=!1,s.userData.s=0,i.add(s),s}),i}var ws=[{id:"start",top:"#22375c",mid:"#c26a50",hor:"#f2c394",sun:"#fbe6c4",sunAt:[1,.19,-.36],sunR:.17,rays:.12,glow:.85,light:[-.75,.55,.5],lt:"#ffe9cf",sd:"#5a5f80",fog:.0062,cloud:0,deep:"#14253f",sea:"#2a4a63",crest:"#efcda3",shal:"#5f8f96",night:.15,pos:[-21.7,1.6,8.9],look:[0,3.5,.3],rel:1,fov:40,sh:[-.235,.02,.03,.06],size:20,m:{pos:[-28.5,1.7,9.7],sunR:.12,sunAt:[1,.13,-.42]}},{id:"vertrek",top:"#508796",mid:"#9fbbb9",hor:"#f2e2c5",sun:"#fbf1d3",sunAt:[1,.3,-.5],sunR:.06,rays:0,glow:.8,light:[-.45,.75,.5],lt:"#fcf2df",sd:"#677c89",fog:.0035,cloud:1,deep:"#204d5b",sea:"#316b76",crest:"#e6f1e8",shal:"#89bdb3",night:0,pos:[-46,27,41],look:[16,0,-9],fov:36,sh:[-.21,0,0,-.16],size:75,m:{pos:[-62,40,52]}},{id:"mist",top:"#79878e",mid:"#9aa6aa",hor:"#cbd1ce",sun:"#dfe4df",sunAt:[-1,.25,.2],sunR:.05,rays:0,glow:.4,light:[-.5,.7,.4],lt:"#e5eae6",sd:"#829096",fog:.019,cloud:0,deep:"#4a5c65",sea:"#697c83",crest:"#d5dcda",shal:"#95aaa9",night:.1,pos:[26,9.2,9.9],look:[-20,2.6,-1],rel:1,fov:42,sh:[.25,.06,.04,-.2],size:32,m:{pos:[37.2,11.9,11.2],look:[-20,2.6,1.5]}},{id:"licht",top:"#192a3c",mid:"#2c4f5e",hor:"#d9b68f",sun:"#f8e0ad",sunAt:[-1,.06,-.75],sunR:.07,rays:.08,glow:.9,light:[-.6,.5,.55],lt:"#f9dbb4",sd:"#4c6071",fog:.0055,cloud:.3,deep:"#162a38",sea:"#274958",crest:"#e5ccaa",shal:"#4e7d81",night:.75,pos:[-97,4.6,34],look:[-131,5.6,-3],fov:42,sh:[.25,.17,.02,-.13],size:40,m:{pos:[-108,5,33]}},{id:"koers",top:"#2c4f78",mid:"#4f7699",hor:"#a9c3cd",sun:"#fcf4db",sunAt:[-.8,.5,-.4],sunR:.05,rays:0,glow:.5,light:[-.35,.8,.5],lt:"#fefaf1",sd:"#667a92",fog:.0023,cloud:.8,deep:"#23496f",sea:"#35648f",crest:"#ebf3f2",shal:"#7fb5bc",night:0,pos:[-128,66,78],look:[-236,-4,18],fov:40,sh:[.28,.1,.02,-.03],size:130,m:{pos:[-118,92,96]}},{id:"loods",top:"#40748d",mid:"#91b2b8",hor:"#efddbd",sun:"#fbeec8",sunAt:[-1,.14,.55],sunR:.08,rays:0,glow:1,light:[.35,.6,.75],lt:"#fcefd9",sd:"#677a89",fog:.0062,cloud:1,deep:"#1f4756",sea:"#2f6671",crest:"#f3e9d4",shal:"#86b8b2",night:0,pos:[16.1,3.2,22.9],look:[-3,3.4,-1],rel:1,fov:42,sh:[.25,.16,.02,-.14],size:32,m:{pos:[16.1,3.7,23.6]}},{id:"overzicht",top:"#345d8a",mid:"#86abc0",hor:"#d4e4e5",sun:"#fcf4db",sunAt:[-.8,.5,-.4],sunR:.05,rays:0,glow:.3,light:[-.5,.75,.35],lt:"#fefaf1",sd:"#63778f",fog:5e-4,cloud:0,deep:"#235171",sea:"#32688a",crest:"#ddebeb",shal:"#7ab3b9",night:0,pos:[-240,625,520],look:[-254,0,144],fov:40,sh:[-.17,0,0,-.19],size:330,m:{pos:[-240,960,640],look:[-248,0,100]}},{id:"canada",top:"#577e8f",mid:"#a2bbc0",hor:"#edf1e8",sun:"#fdfae8",sunAt:[.6,.35,-.8],sunR:.05,rays:0,glow:.5,light:[-.6,.55,.5],lt:"#fafaef",sd:"#597183",fog:.0024,cloud:.9,deep:"#1f4454",sea:"#2c5f6d",crest:"#e9f1ee",shal:"#89b6b4",night:0,pos:[-258,88,78],look:[-285,0,-20],fov:40,sh:[-.17,.02,0,-.17],size:95,m:{pos:[-250,128,104],look:[-290,0,-18]}},{id:"vs",top:"#477896",mid:"#9fbabd",hor:"#f0e2bf",sun:"#faf0c5",sunAt:[-.7,.3,-.7],sunR:.06,rays:0,glow:.9,light:[.6,.55,.5],lt:"#fcf3d9",sd:"#7b7586",fog:.002,cloud:.9,deep:"#23526b",sea:"#336f85",crest:"#efefe0",shal:"#8abbb9",night:0,pos:[-298,108,148],look:[-309,0,30],fov:42,sh:[-.17,.02,0,-.17],size:95,m:{pos:[-292,138,176],look:[-308,0,34]}},{id:"mexico",top:"#8d4a48",mid:"#d69372",hor:"#f1d3a4",sun:"#faedbd",sunAt:[-.35,.2,-1],sunR:.1,rays:.08,glow:1,light:[-.65,.5,.45],lt:"#fae8c4",sd:"#755c72",fog:.0042,cloud:0,deep:"#215964",sea:"#2c787a",crest:"#f2e5ca",shal:"#9ecdbc",night:.1,pos:[-298,46,146],look:[-329,0,85],fov:42,sh:[-.17,.02,0,-.17],size:75,m:{pos:[-292,50,160],look:[-330,0,84]}},{id:"demo",top:"#1b2a49",mid:"#35507a",hor:"#8fa6bd",sun:"#fbe6c4",sunAt:[-.8,.5,-.4],sunR:.02,rays:0,glow:.1,light:[-.5,.75,.35],lt:"#f4f1ea",sd:"#4d6288",fog:4e-4,cloud:0,deep:"#1c3157",sea:"#27436e",crest:"#7f9abb",shal:"#4d7295",night:.1,pos:[-160,760,610],look:[-168,0,112],fov:36,sh:[-.23,0,0,-.2],size:330,m:{pos:[-165,1130,780],look:[-172,0,84]}},{id:"samen",top:"#172645",mid:"#6a4457",hor:"#e59468",sun:"#fbd3a2",sunAt:[-.8,.13,-.62],sunR:.15,rays:.1,glow:1,light:[.7,.5,.55],lt:"#f7caa2",sd:"#42435a",fog:.0062,cloud:0,deep:"#141d2c",sea:"#253648",crest:"#e4b28d",shal:"#3f5662",night:.8,pos:[21.1,5,18.6],look:[0,3.2,0],rel:1,fov:42,sh:[-.19,0,.02,-.27],size:24,m:{pos:[33.5,6.5,28.5]}},{id:"aanbod",top:"#101625",mid:"#1c283c",hor:"#354e62",sun:"#fbeed0",sunAt:[-.9,.42,.3],sunR:.035,rays:0,glow:.45,light:[.3,.8,.45],lt:"#adc0dc",sd:"#353f58",fog:.008,cloud:.5,deep:"#0f1624",sea:"#1c2b3d",crest:"#9bb2c0",shal:"#354e62",night:1,pos:[42.2,28.1,37.2],look:[-4,1,0],rel:1,fov:44,sh:[0,.62,0,.5],size:34},{id:"aan-boord",top:"#152544",mid:"#3a5474",hor:"#eab183",sun:"#f9e1b4",sunAt:[-1,.14,.5],sunR:.15,rays:.1,glow:1,light:[.7,.5,-.6],lt:"#f8d3ab",sd:"#484c65",fog:.0062,cloud:0,deep:"#152032",sea:"#273e52",crest:"#e9c5a2",shal:"#3f5662",night:1,pos:[21.1,1.5,-10.2],look:[0,3.4,0],rel:1,fov:42,sh:[-.2,.02,0,-.27],size:22,m:{pos:[36,2.4,-14.9],sunR:.14}}],Vo=[[-37,-1],[-46,0],[-92,4],[-118,9],[-142,10],[-226,23],[-233,25],[-233,25],[-236,40],[-300,95],[-60,4],[-190,56],[-176,48],[-160,40]],Ac=[1,1,1,1,1,1.04,1.04,1.04,1.45,1.12,1,2,2,2].map(i=>i*Math.PI),br={can:[[-150,10],[-176,6],[-200,-2],[-215,-5],[-221.5,-8]],usa:[[-150,10],[-182,17],[-214,25],[-236,23],[-246,17.5]],mex:[[-150,10],[-190,34],[-224,62],[-246,82],[-262,92],[-284,88],[-303,95],[-315,104.5]],nl:[[-3,2],[-50,3],[-100,8],[-150,10]]};var Gn=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),gt=(i,e,t)=>i+(e-i)*t,zt=(i,e,t)=>(t=Gn((t-i)/(e-i)),t*t*(3-2*t)),Go={top:"uTop",mid:"uMid",hor:"uHor",sun:"uSun",lt:"uLight",sd:"uShade",deep:"uDeep",sea:"uSea",crest:"uCrest",shal:"uShal"},wr={fog:"uFog",night:"uNight",cloud:"uCloud",rays:"uRays",glow:"uGlow",sunR:"uSunR"},Ec=i=>new Promise((e,t)=>new ir().load(i,n=>{n.generateMipmaps=!1,n.minFilter=kt,e(n)},void 0,t)),sd=(i,e,t,n,s)=>.5*(2*e+(t-i)*s+(2*i-5*e+4*t-n)*s*s+(3*e-i-3*t+n)*s*s*s);async function s5(i,{base:e="/assets/sea/",logo:t="/assets/logo.svg",small:n=!1,reduced:s=!1}={}){let r=new Oo({canvas:i,antialias:!0,powerPreference:"high-performance"});r.outputColorSpace=Ti,r.shadowMap.enabled=!0,r.shadowMap.type=Ci;let a=new Image;a.src=t;let[o,l,c]=await Promise.all([Ec(e+"coast-na.png"),Ec(e+"coast-sa.png"),Ec(e+"coast-nl.png"),a.decode().catch(()=>{})]),h={na:{tex:o,box:En.boxNA},sa:{tex:l,box:En.boxSA},nl:{tex:c,box:En.boxNL}},d=new zs,u=new Kt(40,1,.3,2600),f=new ar("#fff",Math.PI);f.castShadow=!0,f.shadow.mapSize.setScalar(n?1024:2048),f.shadow.bias=-6e-4,f.shadow.normalBias=.04,d.add(f,f.target);let g=()=>new Promise(G=>setTimeout(G));d.add(Wu());let S=Hu(h,n);d.add(S),await g();let p=Zu(a.width?a:null);d.add(p),await g();let m=Qu(h,n);d.add(m.group),await g();let y=ju(),T=ed(),b=Ju(),R=nd();T.position.set(-143,0,-12),d.add(y.mesh,T,b,R);let w=td([{pts:br.nl,main:!0},{pts:br.can},{pts:br.usa},{pts:br.mex}]);d.add(w);let _=id();d.add(_);let x=1,C=1,A=!1,U=1,I={p:0,lands:m,bergs:y,cam:u,rd:r,scene:d,pick:null,dir:1,mouse:[0,0],renderer:r},D=[0,0];I.places=En.places,I.vec=(G,J,V)=>new L(G,J,V),I.size=(G,J,V)=>{x=G,C=J,U=V,A=G/J<.8,r.setPixelRatio(V),r.setSize(G,J,!1),Rt.uPx.value=Math.max(1,Math.round(V*.9))};let z=new $e,Y=new $e,j=new L,k=new L,se=new L,$=new L,le=G=>{let J=ws[Gn(G,0,ws.length-1)];return A&&J.m?{...J,...J.m}:J},ve=G=>{let J=Gn(Math.floor(G),0,Vo.length-2),V=Gn(G-J),pe=K=>Vo[Gn(K,0,Vo.length-1)];return[0,1].map(K=>sd(pe(J-1)[K],pe(J)[K],pe(J+1)[K],pe(J+2)[K],V))},Te=ws.find(G=>G.id==="demo"),Ve=0,ee=new L,me=new L,Ae=new L,Z=new L,W=new L;I.demo={on:!1,c:"mex",s:"agri",dir:1,phase:"kies",t:0,focus:null},I.STOPS=[.1,.31,.52,.73,1];let ne=new L(En.places.nld.rotterdam[0],2,En.places.nld.rotterdam[1]);I.stop=(G,J=new L)=>{let V=I.demo,pe=w.userData.full[V.c];if(G===4)return V.dir>0?J.copy(m.countries[V.c].marks[V.s].g.position).setY(4):J.copy(ne);let K=I.STOPS[G];return pe.getPointAt(V.dir>0?K:1-K,J)};let Ce=(G,J)=>Math.max(J,G/.65*C/(x*(1-2*Math.abs(A?0:I.demo.shift||0)))),Me=new L(.01,.84,.545).normalize(),Ne=[-1,1,-1,1];I.piece=(G,J=new L)=>{if(I.stop(G,J),G===4)return J;let V=I.demo,pe=I.STOPS[G];w.userData.full[V.c].getTangentAt(V.dir>0?pe:1-pe,W);let K=Math.sign(W.x)*Ne[G]*(6+7*(V.ps||1));return J.x+=-W.z*K,J.z+=W.x*K,J};let Xe=(G,J)=>{let V=I.demo,pe=w.userData.full[V.c],K=A?{...Te,...Te.m}:Te;if(V.phase==="vaar"){let Ie=V.dir>0?V.t:1-V.t;pe.getPointAt(Gn(Ie),Ae),pe.getTangentAt(Gn(Ie),W).multiplyScalar(V.dir),me.copy(Ae).addScaledVector(W,A?6:14),ee.copy(Ae).addScaledVector(W,A?-78:-58),ee.y=A?104:62,ee.z+=30}else if(V.phase==="plan"&&V.focus!=null){I.piece(V.focus,me),V.focus<4&&(me.y=5);let Ie=V.focus===4?.8:.82;ee.copy(me).add(Ae.set(14,52,56).multiplyScalar(Ie*(A?1.2:1)))}else V.phase==="plan"?(pe.getPointAt(0,Ae),pe.getPointAt(1,Z),me.copy(Ae).lerp(Z,.5),me.z+=V.c==="mex"?-8:4,ee.copy(me).addScaledVector(Me,Ce(Math.abs(Ae.x-Z.x)+(A?56:96),380))):(me.set(A?-170:-172,0,A?96:124),ee.copy(me).addScaledVector(Me,Ce(A?505:440,A?1300:860)));let Ue=J?1:1-Math.exp(-G*(V.phase==="vaar"?3.2:2.1));V.pos=(V.pos||ee.clone()).lerp(ee,Ue),V.look=(V.look||me.clone()).lerp(me,Ue)};return I.frame=(G,J)=>{Ve=s?+I.demo.on:Gn(Ve+(I.demo.on?J*1.1:-J*1.6));let V=zt(0,1,Ve),pe=1-Math.exp(-J*3);(I.demo.on||Ve)&&Xe(J,s||!I.demo.pos),!Ve&&!I.demo.on&&(I.demo.pos=I.demo.look=null);let K=Gn(I.p,0,ws.length-1),Ue=Math.min(Math.floor(K),ws.length-2),Ie=K-Ue,He=zt(0,1,Ie),Ze=le(Ue),je=le(Ue+1),N=s?0:G;Rt.uTime.value=N,Rt.uSeed.value=s?0:Math.floor(G*8)%7*1.37;for(let X in Go)Rt[Go[X]].value.copy(z.set(Ze[X])).lerp(Y.set(je[X]),He);for(let X in wr)Rt[wr[X]].value=gt(Ze[X],je[X],He);if(Rt.uSunDir.value.set(...Ze.sunAt).normalize().lerp(j.set(...je.sunAt).normalize(),He),Rt.uSunDir.value.lengthSq()<.05&&(Rt.uSunDir.value.y+=.4),Rt.uSunDir.value.normalize(),V){for(let X in Go)Rt[Go[X]].value.lerp(z.set(Te[X]),V);for(let X in wr)Rt[wr[X]].value=gt(Rt[wr[X]].value,X==="fog"?Te.fog*Math.min(1,480/I.demo.pos.distanceTo(I.demo.look)):Te[X],V)}let[vt,Qe]=ve(K),dt=gt(Ac[Ue],Ac[Ue+1],He),ge=N,yt=K>9.3&&K<10.6?1+3*zt(9.4,9.9,K)*(1-zt(10.1,10.5,K)):1;if(V>.3){let X=I.demo,ce=w.userData.full[X.c],Pe=X.phase==="kies"?.04:X.phase==="plan"?.97:Gn(X.t,.01,.985),ae=X.dir>0?Pe:1-Pe;ce.getPointAt(ae,Ae),ce.getTangentAt(ae,W).multiplyScalar(X.dir),vt=Ae.x,Qe=Ae.z,dt=Math.atan2(-W.z,W.x);let Ge=X.phase==="vaar"?1.5:X.phase==="plan"&&X.focus!=null?1.1:3.6;X.big=gt(X.big||Ge,Ge,pe*.8),yt=X.big}p.scale.setScalar(yt),Ms.uShipS.value=yt,p.position.set(vt,Math.sin(ge*.8)*.07,Qe),p.rotation.set(Math.sin(ge*.55)*.012,dt,Math.sin(ge*.7)*.009,"YXZ"),Ms.uShip.value.set(vt,Qe,Math.cos(dt),-Math.sin(dt)),Ms.uWake.value=1-zt(5.3,6,K)*(1-zt(7.4,7.9,K)),p.userData.bow.visible=Ms.uWake.value>.2;let ze=(X,ce)=>{let Pe=le(X),ae=Pe.rel?1:0;return[Pe[ce][0]+ae*vt,Pe[ce][1],Pe[ce][2]+ae*Qe]},qe=Ie<.5?4*Ie*Ie*Ie:1-Math.pow(-2*Ie+2,3)/2,E=gt(Ie,qe,.75),v=X=>{let ce=ze(Ue-1,X),Pe=ze(Ue,X),ae=ze(Ue+1,X),Ge=ze(Ue+2,X);return[0,1,2].map(Ee=>gt(gt(Pe[Ee],ae[Ee],E),sd(ce[Ee],Pe[Ee],ae[Ee],Ge[Ee],E),.3))};se.set(...v("pos")),k.set(...v("look")),V&&(se.lerp(I.demo.pos,V),k.lerp(I.demo.look,V)),se.y=Math.max(se.y,1.1);let B=1-Math.exp(-J*3);D[0]+=(I.mouse[0]-D[0])*B,D[1]+=(I.mouse[1]-D[1])*B;let de=se.distanceTo(k);if(s||(j.subVectors(se,k).applyAxisAngle(jt.DEFAULT_UP,-D[0]*.07+Math.sin(G*.13)*.012),se.copy(k).add(j),se.y=Math.max(1,se.y+(D[1]*.03+Math.sin(G*.21)*.006)*de)),I.pick){let X=m.countries[I.pick.c].marks[I.pick.s].g;I.zoom=Math.min(1,(I.zoom||0)+J*1.1),I.zp=X.position}else I.zoom=Math.max(0,(I.zoom||0)-J*1.4);if(I.zoom>0&&I.zp){let X=zt(0,1,I.zoom);j.copy(I.zp),$.subVectors(se,k).multiplyScalar(A?.5:.42).add(j),se.lerp($,X),k.lerp(j,X)}u.fov=gt(gt(Ze.fov,je.fov,He),Te.fov,V),A&&(u.fov*=1.08),u.aspect=x/C,u.position.copy(se);let oe=Ze.sh,xe=je.sh,ye=A?2:0,re=gt(oe[ye],xe[ye],He),ie=gt(oe[ye+1],xe[ye+1],He);I.zoom&&A&&(ie=gt(ie,-.2,zt(0,1,I.zoom))),re=gt(re,A?0:I.demo.shift||0,V),ie=gt(ie,A?-.25:0,V),u.setViewOffset(x,C,re*x,-ie*C,x,C),u.lookAt(k),u.updateMatrixWorld();let Se=I.demo.phase==="vaar"?90:I.demo.focus!=null?70:330,De=gt(gt(gt(Ze.size,je.size,He),Se,V),34,zt(0,1,I.zoom||0)*(Ze.size>40?1:0)),P=f.shadow.camera;j.set(...Ze.light).normalize().lerp($.set(...je.light).normalize(),He).normalize(),$.copy(k),De<60&&$.lerp(se,.15),$.y=0,f.target.position.copy($),f.position.copy($).addScaledVector(j,De*2+30),P.left=P.bottom=-De,P.right=P.top=De,P.near=1,P.far=De*4+80,P.updateProjectionMatrix(),S.position.set(gt(se.x,k.x,.25),0,gt(se.z,k.z,.25)),m.tick(N),T.userData.uB.value=zt(1.9,2.6,K)*(1-zt(3.45,3.9,K))*.5,T.userData.beams.visible=T.userData.uB.value>.01,T.userData.beams.rotation.y=.66+Math.sin(N*.35)*.4;let te=zt(4.3,5,K);b.visible=K>4.1&&K<6.4&&!V,b.position.set(vt-9+te*9.6,.12+Math.sin(ge*1.4)*.08,Qe+14-te*7),b.rotation.set(Math.sin(ge*1.2)*.04,Math.PI+.7-te*.3,Math.sin(ge*1.7)*.05,"YXZ"),T.visible=!V&&K<6;let ue=K>5.4?{7:1,8:2,9:3}[Math.round(K)]:0;{let X=I.demo,ce=X.focus!=null||X.phase==="vaar"?1:A?3.4:2.7;X.ps=gt(X.ps||ce,ce,pe);let Pe=!V&&Math.abs(K-10)<.42;_.visible=V>.4||Pe,_.userData.items.forEach((ae,Ge)=>{let Ee=Pe||V>.4&&!X.compare&&(X.phase==="plan"||X.phase==="vaar"&&X.t>I.STOPS[Ge]-.06);ae.userData.s=s?+Ee:gt(ae.userData.s,+Ee,1-Math.exp(-J*5));let _e=ae.userData.s;ae.visible=_e>.01,ae.visible&&(I.piece(Ge,ae.position),ae.position.y=Math.sin(N*1.3+Ge*2)*.18-(1-_e)*6,ae.scale.setScalar(Math.max(.01,X.ps*_e)),ae.rotation.y=.1+Math.sin(N*.5+Ge)*.07)})}w.visible=K>3.3&&K<10.6||V>0,w.userData.r.forEach((X,ce)=>{if(X.uDraw.value=ce?zt(3.3+ce*.08,3.75+ce*.08,K):K>5.5?1:0,X.uW.value=gt(K>9.4?gt(.85,2.3,zt(9.4,9.9,K)):.85,I.demo.phase==="vaar"||I.demo.focus!=null?1:2.1,V),X.uFade.value=K>9.5?1-zt(10.2,10.6,K):K<4.7?1-zt(4.25,4.6,K):zt(5.4,5.9,K),V){let Pe=I.demo,ae=ce===0||["","can","usa","mex"][ce]===Pe.c;X.uDraw.value=1,X.uFade.value=gt(X.uFade.value,1,V),Pe["f"+ce]=gt(Pe["f"+ce]??1,ae?1:Pe.phase==="kies"||Pe.compare?.55:0,B),X.uFade.value*=gt(1,Pe["f"+ce],V),X.uOn.value+=(+ae-X.uOn.value)*B,X.uFlow.value+=(Pe.dir-X.uFlow.value)*B;return}X.uFlow.value+=(I.dir-X.uFlow.value)*B,X.uOn.value+=((!ue&&ce!==0||ue===ce?1:0)-X.uOn.value)*B}),R.children.forEach((X,ce)=>{X.position.x=X.userData.x+Math.sin(N*.02+ce)*6}),R.visible=K>.4&&K<1.7||K>3.55&&K<4.5||K>5.4&&K<9.5,V&&(R.visible=!1),y.mesh.visible=K>1&&K<3.94&&!V,y.mesh.position.y=-9*zt(3.4,3.95,K);let fe=V>.5?I.demo.phase==="kies"||I.demo.compare?null:I.demo.c:K>6.45&&K<9.5?["can","usa","mex"][Math.round(K)-7]:null;for(let X of["can","usa","mex"]){let ce=m.countries[X],Pe=!fe||fe===X||I.hover===X,ae=Pe?0:.8;ce.dim=gt(ce.dim??0,ae,B),ce.mats.forEach(Ee=>{Ee.userData.u.uDim.value=ce.dim});let Ge=I.hover===X||fe===X?V>.5?2.2:.9:V>.5&&I.demo.c===X?2.2:0;ce.up=gt(ce.up??0,Ge,B),ce.g.position.y=ce.up;for(let Ee in ce.marks){let _e=ce.marks[Ee],et=V>.5?I.demo.c===X&&I.demo.s===Ee?I.demo.phase==="plan"&&I.demo.focus===4?1.2:4:0:I.pick&&I.pick.c===X&&I.pick.s===Ee?1:I.hot===X+Ee?.5:0;_e.pop=gt(_e.pop,et,B*1.3),_e.g.scale.setScalar(_e.base*(1+_e.pop*.38)),_e.mt.userData.u.uPop.value=_e.pop}}r.render(d,u)},I.project=(G,J={})=>(j.copy(G).project(u),J.x=(j.x*.5+.5)*x,J.y=(-j.y*.5+.5)*C,J.on=j.z<1&&Math.abs(j.x)<1.05&&Math.abs(j.y)<1.05,J),I}export{s5 as createWorld};
/*! For license information please see world-WTEMFCTL.js.LEGAL.txt */
