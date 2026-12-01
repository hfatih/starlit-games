(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const yo="181",Xh=0,cc=1,qh=2,Bl=1,zl=2,wn=3,Hn=0,Ot=1,ut=2,An=0,Hi=1,Ma=2,lc=3,hc=4,Yh=5,ai=100,$h=101,Kh=102,Zh=103,jh=104,Jh=200,Qh=201,eu=202,tu=203,ya=204,Sa=205,nu=206,iu=207,su=208,ru=209,au=210,ou=211,cu=212,lu=213,hu=214,wa=0,Ea=1,Ta=2,$i=3,Aa=4,Ra=5,Ca=6,Pa=7,So=0,uu=1,fu=2,Vn=0,du=1,pu=2,mu=3,kl=4,xu=5,gu=6,vu=7,Vl=300,Ki=301,Zi=302,La=303,Da=304,Cr=306,Ms=1e3,Tn=1001,Ia=1002,jt=1003,_u=1004,Ns=1005,Wt=1006,Nr=1007,li=1008,xn=1009,Gl=1010,Hl=1011,ys=1012,wo=1013,fi=1014,dn=1015,es=1016,Eo=1017,To=1018,Ss=1020,Wl=35902,Xl=35899,ql=1021,Yl=1022,hn=1023,ws=1026,Es=1027,Ao=1028,Ro=1029,Co=1030,Po=1031,Lo=1033,dr=33776,pr=33777,mr=33778,xr=33779,Ua=35840,Na=35841,Fa=35842,Oa=35843,Ba=36196,za=37492,ka=37496,Va=37808,Ga=37809,Ha=37810,Wa=37811,Xa=37812,qa=37813,Ya=37814,$a=37815,Ka=37816,Za=37817,ja=37818,Ja=37819,Qa=37820,eo=37821,to=36492,no=36494,io=36495,so=36283,ro=36284,ao=36285,oo=36286,bu=3200,Mu=3201,Do=0,yu=1,zn="",Vt="srgb",ji="srgb-linear",br="linear",ht="srgb",Mi=7680,uc=519,Su=512,wu=513,Eu=514,$l=515,Tu=516,Au=517,Ru=518,Cu=519,fc=35044,Pu=35048,dc="300 es",pn=2e3,Mr=2001;function Kl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function yr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Lu(){const i=yr("canvas");return i.style.display="block",i}const pc={};function mc(...i){const e="THREE."+i.shift();console.log(e,...i)}function Ye(...i){const e="THREE."+i.shift();console.warn(e,...i)}function Mt(...i){const e="THREE."+i.shift();console.error(e,...i)}function Ts(...i){const e=i.join(" ");e in pc||(pc[e]=!0,Ye(...i))}function Du(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}class ts{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const It=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let xc=1234567;const Wi=Math.PI/180,As=180/Math.PI;function gi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(It[i&255]+It[i>>8&255]+It[i>>16&255]+It[i>>24&255]+"-"+It[e&255]+It[e>>8&255]+"-"+It[e>>16&15|64]+It[e>>24&255]+"-"+It[t&63|128]+It[t>>8&255]+"-"+It[t>>16&255]+It[t>>24&255]+It[n&255]+It[n>>8&255]+It[n>>16&255]+It[n>>24&255]).toLowerCase()}function et(i,e,t){return Math.max(e,Math.min(t,i))}function Io(i,e){return(i%e+e)%e}function Iu(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Uu(i,e,t){return i!==e?(t-i)/(e-i):0}function gs(i,e,t){return(1-t)*i+t*e}function Nu(i,e,t,n){return gs(i,e,1-Math.exp(-t*n))}function Fu(i,e=1){return e-Math.abs(Io(i,e*2)-e)}function Ou(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Bu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function zu(i,e){return i+Math.floor(Math.random()*(e-i+1))}function ku(i,e){return i+Math.random()*(e-i)}function Vu(i){return i*(.5-Math.random())}function Gu(i){i!==void 0&&(xc=i);let e=xc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Hu(i){return i*Wi}function Wu(i){return i*As}function Xu(i){return(i&i-1)===0&&i!==0}function qu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Yu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function $u(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*u,c*h,c*d,o*l);break;case"YZY":i.set(c*d,o*u,c*h,o*l);break;case"ZXZ":i.set(c*h,c*d,o*u,o*l);break;case"XZX":i.set(o*u,c*g,c*f,o*l);break;case"YXY":i.set(c*f,o*u,c*g,o*l);break;case"ZYZ":i.set(c*g,c*f,o*u,o*l);break;default:Ye("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Vi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function zt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Lt={DEG2RAD:Wi,RAD2DEG:As,generateUUID:gi,clamp:et,euclideanModulo:Io,mapLinear:Iu,inverseLerp:Uu,lerp:gs,damp:Nu,pingpong:Fu,smoothstep:Ou,smootherstep:Bu,randInt:zu,randFloat:ku,randFloatSpread:Vu,seededRandom:Gu,degToRad:Hu,radToDeg:Wu,isPowerOfTwo:Xu,ceilPowerOfTwo:qu,floorPowerOfTwo:Yu,setQuaternionFromProperEuler:$u,normalize:zt,denormalize:Vi};class ye{constructor(e=0,t=0){ye.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Cn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],m=r[a+3];if(o<=0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(o>=1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=m;return}if(h!==m||c!==d||l!==f||u!==g){let x=c*d+l*f+u*g+h*m;x<0&&(d=-d,f=-f,g=-g,m=-m,x=-x);let p=1-o;if(x<.9995){const y=Math.acos(x),M=Math.sin(y);p=Math.sin(p*y)/M,o=Math.sin(o*y)/M,c=c*p+d*o,l=l*p+f*o,u=u*p+g*o,h=h*p+m*o}else{c=c*p+d*o,l=l*p+f*o,u=u*p+g*o,h=h*p+m*o;const y=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=y,l*=y,u*=y,h*=y}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+u*h+c*f-l*d,e[t+1]=c*g+u*d+l*h-o*f,e[t+2]=l*g+u*f+o*d-c*h,e[t+3]=u*g-o*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),h=o(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"YZX":this._x=d*u*h+l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h-d*f*g;break;case"XZY":this._x=d*u*h-l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h+d*f*g;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>h){const f=2*Math.sqrt(1+n-o-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>h){const f=2*Math.sqrt(1+o-n-h);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+u)/f}else{const f=2*Math.sqrt(1+h-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{constructor(e=0,t=0,n=0){z.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+c*l+a*h-o*u,this.y=n+c*u+o*l-r*h,this.z=s+c*h+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Fr.copy(this).projectOnVector(e),this.sub(Fr)}reflect(e){return this.sub(Fr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Fr=new z,gc=new Cn;class Je{constructor(e,t,n,s,r,a,o,c,l){Je.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],m=s[0],x=s[3],p=s[6],y=s[1],M=s[4],S=s[7],L=s[2],T=s[5],C=s[8];return r[0]=a*m+o*y+c*L,r[3]=a*x+o*M+c*T,r[6]=a*p+o*S+c*C,r[1]=l*m+u*y+h*L,r[4]=l*x+u*M+h*T,r[7]=l*p+u*S+h*C,r[2]=d*m+f*y+g*L,r[5]=d*x+f*M+g*T,r[8]=d*p+f*S+g*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,d=o*c-u*r,f=l*r-a*c,g=t*h+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const m=1/g;return e[0]=h*m,e[1]=(s*l-u*n)*m,e[2]=(o*n-s*a)*m,e[3]=d*m,e[4]=(u*t-s*c)*m,e[5]=(s*r-o*t)*m,e[6]=f*m,e[7]=(n*c-l*t)*m,e[8]=(a*t-n*r)*m,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Or.makeScale(e,t)),this}rotate(e){return this.premultiply(Or.makeRotation(-e)),this}translate(e,t){return this.premultiply(Or.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Or=new Je,vc=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_c=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ku(){const i={enabled:!0,workingColorSpace:ji,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ht&&(s.r=Rn(s.r),s.g=Rn(s.g),s.b=Rn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ht&&(s.r=Xi(s.r),s.g=Xi(s.g),s.b=Xi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zn?br:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ts("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ts("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ji]:{primaries:e,whitePoint:n,transfer:br,toXYZ:vc,fromXYZ:_c,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:n,transfer:ht,toXYZ:vc,fromXYZ:_c,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),i}const rt=Ku();function Rn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let yi;class Zu{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{yi===void 0&&(yi=yr("canvas")),yi.width=e.width,yi.height=e.height;const s=yi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=yi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=yr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Rn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Rn(t[n]/255)*255):t[n]=Rn(t[n]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ju=0;class Uo{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=gi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Br(s[a].image)):r.push(Br(s[a]))}else r=Br(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Br(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Zu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}let Ju=0;const zr=new z;class Pt extends ts{constructor(e=Pt.DEFAULT_IMAGE,t=Pt.DEFAULT_MAPPING,n=Tn,s=Tn,r=Wt,a=li,o=hn,c=xn,l=Pt.DEFAULT_ANISOTROPY,u=zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ju++}),this.uuid=gi(),this.name="",this.source=new Uo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(zr).x}get height(){return this.source.getSize(zr).y}get depth(){return this.source.getSize(zr).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ms:e.x=e.x-Math.floor(e.x);break;case Tn:e.x=e.x<0?0:1;break;case Ia:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ms:e.y=e.y-Math.floor(e.y);break;case Tn:e.y=e.y<0?0:1;break;case Ia:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Pt.DEFAULT_IMAGE=null;Pt.DEFAULT_MAPPING=Vl;Pt.DEFAULT_ANISOTROPY=1;class yt{constructor(e=0,t=0,n=0,s=1){yt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],g=c[9],m=c[2],x=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-m)<.01&&Math.abs(g-x)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+m)<.1&&Math.abs(g+x)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(l+1)/2,S=(f+1)/2,L=(p+1)/2,T=(u+d)/4,C=(h+m)/4,U=(g+x)/4;return M>S&&M>L?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=T/n,r=C/n):S>L?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=T/s,r=U/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=C/r,s=U/r),this.set(n,s,r,t),this}let y=Math.sqrt((x-g)*(x-g)+(h-m)*(h-m)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(x-g)/y,this.y=(h-m)/y,this.z=(d-u)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Qu extends ts{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new Pt(s);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Uo(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class di extends Qu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Zl extends Pt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ef extends Pt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vi{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(on.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(on.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=on.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,on):on.fromBufferAttribute(r,a),on.applyMatrix4(e.matrixWorld),this.expandByPoint(on);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fs.copy(n.boundingBox)),Fs.applyMatrix4(e.matrixWorld),this.union(Fs)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,on),on.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(rs),Os.subVectors(this.max,rs),Si.subVectors(e.a,rs),wi.subVectors(e.b,rs),Ei.subVectors(e.c,rs),Dn.subVectors(wi,Si),In.subVectors(Ei,wi),Kn.subVectors(Si,Ei);let t=[0,-Dn.z,Dn.y,0,-In.z,In.y,0,-Kn.z,Kn.y,Dn.z,0,-Dn.x,In.z,0,-In.x,Kn.z,0,-Kn.x,-Dn.y,Dn.x,0,-In.y,In.x,0,-Kn.y,Kn.x,0];return!kr(t,Si,wi,Ei,Os)||(t=[1,0,0,0,1,0,0,0,1],!kr(t,Si,wi,Ei,Os))?!1:(Bs.crossVectors(Dn,In),t=[Bs.x,Bs.y,Bs.z],kr(t,Si,wi,Ei,Os))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,on).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(on).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const vn=[new z,new z,new z,new z,new z,new z,new z,new z],on=new z,Fs=new vi,Si=new z,wi=new z,Ei=new z,Dn=new z,In=new z,Kn=new z,rs=new z,Os=new z,Bs=new z,Zn=new z;function kr(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Zn.fromArray(i,r);const o=s.x*Math.abs(Zn.x)+s.y*Math.abs(Zn.y)+s.z*Math.abs(Zn.z),c=e.dot(Zn),l=t.dot(Zn),u=n.dot(Zn);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}const tf=new vi,as=new z,Vr=new z;class _i{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):tf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;as.subVectors(e,this.center);const t=as.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(as,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(as.copy(e.center).add(Vr)),this.expandByPoint(as.copy(e.center).sub(Vr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const _n=new z,Gr=new z,zs=new z,Un=new z,Hr=new z,ks=new z,Wr=new z;class No{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_n)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=_n.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_n.copy(this.origin).addScaledVector(this.direction,t),_n.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Gr.copy(e).add(t).multiplyScalar(.5),zs.copy(t).sub(e).normalize(),Un.copy(this.origin).sub(Gr);const r=e.distanceTo(t)*.5,a=-this.direction.dot(zs),o=Un.dot(this.direction),c=-Un.dot(zs),l=Un.lengthSq(),u=Math.abs(1-a*a);let h,d,f,g;if(u>0)if(h=a*c-o,d=a*o-c,g=r*u,h>=0)if(d>=-g)if(d<=g){const m=1/u;h*=m,d*=m,f=h*(h+a*d+2*o)+d*(a*h+d+2*c)+l}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Gr).addScaledVector(zs,d),f}intersectSphere(e,t){_n.subVectors(e.center,this.origin);const n=_n.dot(this.direction),s=_n.dot(_n)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,_n)!==null}intersectTriangle(e,t,n,s,r){Hr.subVectors(t,e),ks.subVectors(n,e),Wr.crossVectors(Hr,ks);let a=this.direction.dot(Wr),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Un.subVectors(this.origin,e);const c=o*this.direction.dot(ks.crossVectors(Un,ks));if(c<0)return null;const l=o*this.direction.dot(Hr.cross(Un));if(l<0||c+l>a)return null;const u=-o*Un.dot(Wr);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ft{constructor(e,t,n,s,r,a,o,c,l,u,h,d,f,g,m,x){ft.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,u,h,d,f,g,m,x)}set(e,t,n,s,r,a,o,c,l,u,h,d,f,g,m,x){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=m,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ft().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Ti.setFromMatrixColumn(e,0).length(),r=1/Ti.setFromMatrixColumn(e,1).length(),a=1/Ti.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const d=a*u,f=a*h,g=o*u,m=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+g*l,t[5]=d-m*l,t[9]=-o*c,t[2]=m-d*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){const d=c*u,f=c*h,g=l*u,m=l*h;t[0]=d+m*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=m+d*o,t[10]=a*c}else if(e.order==="ZXY"){const d=c*u,f=c*h,g=l*u,m=l*h;t[0]=d-m*o,t[4]=-a*h,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=m-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const d=a*u,f=a*h,g=o*u,m=o*h;t[0]=c*u,t[4]=g*l-f,t[8]=d*l+m,t[1]=c*h,t[5]=m*l+d,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const d=a*c,f=a*l,g=o*c,m=o*l;t[0]=c*u,t[4]=m-d*h,t[8]=g*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=f*h+g,t[10]=d-m*h}else if(e.order==="XZY"){const d=a*c,f=a*l,g=o*c,m=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+m,t[5]=a*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=o*u,t[10]=m*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nf,e,sf)}lookAt(e,t,n){const s=this.elements;return $t.subVectors(e,t),$t.lengthSq()===0&&($t.z=1),$t.normalize(),Nn.crossVectors(n,$t),Nn.lengthSq()===0&&(Math.abs(n.z)===1?$t.x+=1e-4:$t.z+=1e-4,$t.normalize(),Nn.crossVectors(n,$t)),Nn.normalize(),Vs.crossVectors($t,Nn),s[0]=Nn.x,s[4]=Vs.x,s[8]=$t.x,s[1]=Nn.y,s[5]=Vs.y,s[9]=$t.y,s[2]=Nn.z,s[6]=Vs.z,s[10]=$t.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],m=n[6],x=n[10],p=n[14],y=n[3],M=n[7],S=n[11],L=n[15],T=s[0],C=s[4],U=s[8],w=s[12],b=s[1],E=s[5],P=s[9],O=s[13],W=s[2],G=s[6],I=s[10],V=s[14],B=s[3],$=s[7],ne=s[11],_e=s[15];return r[0]=a*T+o*b+c*W+l*B,r[4]=a*C+o*E+c*G+l*$,r[8]=a*U+o*P+c*I+l*ne,r[12]=a*w+o*O+c*V+l*_e,r[1]=u*T+h*b+d*W+f*B,r[5]=u*C+h*E+d*G+f*$,r[9]=u*U+h*P+d*I+f*ne,r[13]=u*w+h*O+d*V+f*_e,r[2]=g*T+m*b+x*W+p*B,r[6]=g*C+m*E+x*G+p*$,r[10]=g*U+m*P+x*I+p*ne,r[14]=g*w+m*O+x*V+p*_e,r[3]=y*T+M*b+S*W+L*B,r[7]=y*C+M*E+S*G+L*$,r[11]=y*U+M*P+S*I+L*ne,r[15]=y*w+M*O+S*V+L*_e,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],m=e[7],x=e[11],p=e[15];return g*(+r*c*h-s*l*h-r*o*d+n*l*d+s*o*f-n*c*f)+m*(+t*c*f-t*l*d+r*a*d-s*a*f+s*l*u-r*c*u)+x*(+t*l*h-t*o*f-r*a*h+n*a*f+r*o*u-n*l*u)+p*(-s*o*u-t*c*h+t*o*d+s*a*h-n*a*d+n*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],m=e[13],x=e[14],p=e[15],y=h*x*l-m*d*l+m*c*f-o*x*f-h*c*p+o*d*p,M=g*d*l-u*x*l-g*c*f+a*x*f+u*c*p-a*d*p,S=u*m*l-g*h*l+g*o*f-a*m*f-u*o*p+a*h*p,L=g*h*c-u*m*c-g*o*d+a*m*d+u*o*x-a*h*x,T=t*y+n*M+s*S+r*L;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/T;return e[0]=y*C,e[1]=(m*d*r-h*x*r-m*s*f+n*x*f+h*s*p-n*d*p)*C,e[2]=(o*x*r-m*c*r+m*s*l-n*x*l-o*s*p+n*c*p)*C,e[3]=(h*c*r-o*d*r-h*s*l+n*d*l+o*s*f-n*c*f)*C,e[4]=M*C,e[5]=(u*x*r-g*d*r+g*s*f-t*x*f-u*s*p+t*d*p)*C,e[6]=(g*c*r-a*x*r-g*s*l+t*x*l+a*s*p-t*c*p)*C,e[7]=(a*d*r-u*c*r+u*s*l-t*d*l-a*s*f+t*c*f)*C,e[8]=S*C,e[9]=(g*h*r-u*m*r-g*n*f+t*m*f+u*n*p-t*h*p)*C,e[10]=(a*m*r-g*o*r+g*n*l-t*m*l-a*n*p+t*o*p)*C,e[11]=(u*o*r-a*h*r-u*n*l+t*h*l+a*n*f-t*o*f)*C,e[12]=L*C,e[13]=(u*m*s-g*h*s+g*n*d-t*m*d-u*n*x+t*h*x)*C,e[14]=(g*o*s-a*m*s-g*n*c+t*m*c+a*n*x-t*o*x)*C,e[15]=(a*h*s-u*o*s+u*n*c-t*h*c-a*n*d+t*o*d)*C,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,h=o+o,d=r*l,f=r*u,g=r*h,m=a*u,x=a*h,p=o*h,y=c*l,M=c*u,S=c*h,L=n.x,T=n.y,C=n.z;return s[0]=(1-(m+p))*L,s[1]=(f+S)*L,s[2]=(g-M)*L,s[3]=0,s[4]=(f-S)*T,s[5]=(1-(d+p))*T,s[6]=(x+y)*T,s[7]=0,s[8]=(g+M)*C,s[9]=(x-y)*C,s[10]=(1-(d+m))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=Ti.set(s[0],s[1],s[2]).length();const a=Ti.set(s[4],s[5],s[6]).length(),o=Ti.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],cn.copy(this);const l=1/r,u=1/a,h=1/o;return cn.elements[0]*=l,cn.elements[1]*=l,cn.elements[2]*=l,cn.elements[4]*=u,cn.elements[5]*=u,cn.elements[6]*=u,cn.elements[8]*=h,cn.elements[9]*=h,cn.elements[10]*=h,t.setFromRotationMatrix(cn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=pn,c=!1){const l=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s);let g,m;if(c)g=r/(a-r),m=a*r/(a-r);else if(o===pn)g=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Mr)g=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=pn,c=!1){const l=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s);let g,m;if(c)g=1/(a-r),m=a/(a-r);else if(o===pn)g=-2/(a-r),m=-(a+r)/(a-r);else if(o===Mr)g=-1/(a-r),m=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ti=new z,cn=new ft,nf=new z(0,0,0),sf=new z(1,1,1),Nn=new z,Vs=new z,$t=new z,bc=new ft,Mc=new Cn;class rn{constructor(e=0,t=0,n=0,s=rn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(et(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return bc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mc.setFromEuler(this),this.setFromQuaternion(Mc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}rn.DEFAULT_ORDER="XYZ";class jl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let rf=0;const yc=new z,Ai=new Cn,bn=new ft,Gs=new z,os=new z,af=new z,of=new Cn,Sc=new z(1,0,0),wc=new z(0,1,0),Ec=new z(0,0,1),Tc={type:"added"},cf={type:"removed"},Ri={type:"childadded",child:null},Xr={type:"childremoved",child:null};class St extends ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=St.DEFAULT_UP.clone();const e=new z,t=new rn,n=new Cn,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new Je}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=St.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ai.setFromAxisAngle(e,t),this.quaternion.multiply(Ai),this}rotateOnWorldAxis(e,t){return Ai.setFromAxisAngle(e,t),this.quaternion.premultiply(Ai),this}rotateX(e){return this.rotateOnAxis(Sc,e)}rotateY(e){return this.rotateOnAxis(wc,e)}rotateZ(e){return this.rotateOnAxis(Ec,e)}translateOnAxis(e,t){return yc.copy(e).applyQuaternion(this.quaternion),this.position.add(yc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sc,e)}translateY(e){return this.translateOnAxis(wc,e)}translateZ(e){return this.translateOnAxis(Ec,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Gs.copy(e):Gs.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bn.lookAt(os,Gs,this.up):bn.lookAt(Gs,os,this.up),this.quaternion.setFromRotationMatrix(bn),s&&(bn.extractRotation(s.matrixWorld),Ai.setFromRotationMatrix(bn),this.quaternion.premultiply(Ai.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Mt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tc),Ri.child=e,this.dispatchEvent(Ri),Ri.child=null):Mt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cf),Xr.child=e,this.dispatchEvent(Xr),Xr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bn.multiply(e.parent.matrixWorld)),e.applyMatrix4(bn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tc),Ri.child=e,this.dispatchEvent(Ri),Ri.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(os,e,af),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(os,of,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const c=[];for(const l in o){const u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}St.DEFAULT_UP=new z(0,1,0);St.DEFAULT_MATRIX_AUTO_UPDATE=!0;St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ln=new z,Mn=new z,qr=new z,yn=new z,Ci=new z,Pi=new z,Ac=new z,Yr=new z,$r=new z,Kr=new z,Zr=new yt,jr=new yt,Jr=new yt;class nn{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ln.subVectors(e,t),s.cross(ln);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ln.subVectors(s,t),Mn.subVectors(n,t),qr.subVectors(e,t);const a=ln.dot(ln),o=ln.dot(Mn),c=ln.dot(qr),l=Mn.dot(Mn),u=Mn.dot(qr),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;const d=1/h,f=(l*c-o*u)*d,g=(a*u-o*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,yn)===null?!1:yn.x>=0&&yn.y>=0&&yn.x+yn.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,yn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,yn.x),c.addScaledVector(a,yn.y),c.addScaledVector(o,yn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Zr.setScalar(0),jr.setScalar(0),Jr.setScalar(0),Zr.fromBufferAttribute(e,t),jr.fromBufferAttribute(e,n),Jr.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Zr,r.x),a.addScaledVector(jr,r.y),a.addScaledVector(Jr,r.z),a}static isFrontFacing(e,t,n,s){return ln.subVectors(n,t),Mn.subVectors(e,t),ln.cross(Mn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ln.subVectors(this.c,this.b),Mn.subVectors(this.a,this.b),ln.cross(Mn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return nn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return nn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return nn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return nn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return nn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Ci.subVectors(s,n),Pi.subVectors(r,n),Yr.subVectors(e,n);const c=Ci.dot(Yr),l=Pi.dot(Yr);if(c<=0&&l<=0)return t.copy(n);$r.subVectors(e,s);const u=Ci.dot($r),h=Pi.dot($r);if(u>=0&&h<=u)return t.copy(s);const d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(n).addScaledVector(Ci,a);Kr.subVectors(e,r);const f=Ci.dot(Kr),g=Pi.dot(Kr);if(g>=0&&f<=g)return t.copy(r);const m=f*l-c*g;if(m<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Pi,o);const x=u*g-f*h;if(x<=0&&h-u>=0&&f-g>=0)return Ac.subVectors(r,s),o=(h-u)/(h-u+(f-g)),t.copy(s).addScaledVector(Ac,o);const p=1/(x+m+d);return a=m*p,o=d*p,t.copy(n).addScaledVector(Ci,a).addScaledVector(Pi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Jl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fn={h:0,s:0,l:0},Hs={h:0,s:0,l:0};function Qr(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class ke{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=rt.workingColorSpace){if(e=Io(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Qr(a,r,e+1/3),this.g=Qr(a,r,e),this.b=Qr(a,r,e-1/3)}return rt.colorSpaceToWorking(this,s),this}setStyle(e,t=Vt){function n(r){r!==void 0&&parseFloat(r)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){const n=Jl[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Rn(e.r),this.g=Rn(e.g),this.b=Rn(e.b),this}copyLinearToSRGB(e){return this.r=Xi(e.r),this.g=Xi(e.g),this.b=Xi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return rt.workingToColorSpace(Ut.copy(this),e),Math.round(et(Ut.r*255,0,255))*65536+Math.round(et(Ut.g*255,0,255))*256+Math.round(et(Ut.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(Ut.copy(this),t);const n=Ut.r,s=Ut.g,r=Ut.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const u=(o+a)/2;if(o===a)c=0,l=0;else{const h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(Ut.copy(this),t),e.r=Ut.r,e.g=Ut.g,e.b=Ut.b,e}getStyle(e=Vt){rt.workingToColorSpace(Ut.copy(this),e);const t=Ut.r,n=Ut.g,s=Ut.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Fn),this.setHSL(Fn.h+e,Fn.s+t,Fn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Fn),e.getHSL(Hs);const n=gs(Fn.h,Hs.h,t),s=gs(Fn.s,Hs.s,t),r=gs(Fn.l,Hs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ut=new ke;ke.NAMES=Jl;let lf=0;class Wn extends ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=gi(),this.name="",this.type="Material",this.blending=Hi,this.side=Hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ya,this.blendDst=Sa,this.blendEquation=ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=$i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mi,this.stencilZFail=Mi,this.stencilZPass=Mi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Hi&&(n.blending=this.blending),this.side!==Hn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ya&&(n.blendSrc=this.blendSrc),this.blendDst!==Sa&&(n.blendDst=this.blendDst),this.blendEquation!==ai&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==$i&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==uc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Mi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Mi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Mi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Nt extends Wn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=So,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Et=new z,Ws=new ye;let hf=0;class Xt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=fc,this.updateRanges=[],this.gpuType=dn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ws.fromBufferAttribute(this,t),Ws.applyMatrix3(e),this.setXY(t,Ws.x,Ws.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Vi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=zt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Vi(t,this.array)),t}setX(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Vi(t,this.array)),t}setY(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Vi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Vi(t,this.array)),t}setW(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),n=zt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),n=zt(n,this.array),s=zt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),n=zt(n,this.array),s=zt(s,this.array),r=zt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==fc&&(e.usage=this.usage),e}}class Ql extends Xt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class eh extends Xt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class qe extends Xt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let uf=0;const Qt=new ft,ea=new St,Li=new z,Kt=new vi,cs=new vi,Ct=new z;class ot extends ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Kl(e)?eh:Ql)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Qt.makeRotationFromQuaternion(e),this.applyMatrix4(Qt),this}rotateX(e){return Qt.makeRotationX(e),this.applyMatrix4(Qt),this}rotateY(e){return Qt.makeRotationY(e),this.applyMatrix4(Qt),this}rotateZ(e){return Qt.makeRotationZ(e),this.applyMatrix4(Qt),this}translate(e,t,n){return Qt.makeTranslation(e,t,n),this.applyMatrix4(Qt),this}scale(e,t,n){return Qt.makeScale(e,t,n),this.applyMatrix4(Qt),this}lookAt(e){return ea.lookAt(e),ea.updateMatrix(),this.applyMatrix4(ea.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Li).negate(),this.translate(Li.x,Li.y,Li.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qe(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Kt.setFromBufferAttribute(r),this.morphTargetsRelative?(Ct.addVectors(this.boundingBox.min,Kt.min),this.boundingBox.expandByPoint(Ct),Ct.addVectors(this.boundingBox.max,Kt.max),this.boundingBox.expandByPoint(Ct)):(this.boundingBox.expandByPoint(Kt.min),this.boundingBox.expandByPoint(Kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _i);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){const n=this.boundingSphere.center;if(Kt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];cs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ct.addVectors(Kt.min,cs.min),Kt.expandByPoint(Ct),Ct.addVectors(Kt.max,cs.max),Kt.expandByPoint(Ct)):(Kt.expandByPoint(cs.min),Kt.expandByPoint(cs.max))}Kt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ct.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ct));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Ct.fromBufferAttribute(o,l),c&&(Li.fromBufferAttribute(e,l),Ct.add(Li)),s=Math.max(s,n.distanceToSquared(Ct))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let U=0;U<n.count;U++)o[U]=new z,c[U]=new z;const l=new z,u=new z,h=new z,d=new ye,f=new ye,g=new ye,m=new z,x=new z;function p(U,w,b){l.fromBufferAttribute(n,U),u.fromBufferAttribute(n,w),h.fromBufferAttribute(n,b),d.fromBufferAttribute(r,U),f.fromBufferAttribute(r,w),g.fromBufferAttribute(r,b),u.sub(l),h.sub(l),f.sub(d),g.sub(d);const E=1/(f.x*g.y-g.x*f.y);isFinite(E)&&(m.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(E),x.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(E),o[U].add(m),o[w].add(m),o[b].add(m),c[U].add(x),c[w].add(x),c[b].add(x))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let U=0,w=y.length;U<w;++U){const b=y[U],E=b.start,P=b.count;for(let O=E,W=E+P;O<W;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const M=new z,S=new z,L=new z,T=new z;function C(U){L.fromBufferAttribute(s,U),T.copy(L);const w=o[U];M.copy(w),M.sub(L.multiplyScalar(L.dot(w))).normalize(),S.crossVectors(T,w);const E=S.dot(c[U])<0?-1:1;a.setXYZW(U,M.x,M.y,M.z,E)}for(let U=0,w=y.length;U<w;++U){const b=y[U],E=b.start,P=b.count;for(let O=E,W=E+P;O<W;O+=3)C(e.getX(O+0)),C(e.getX(O+1)),C(e.getX(O+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Xt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new z,r=new z,a=new z,o=new z,c=new z,l=new z,u=new z,h=new z;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),m=e.getX(d+1),x=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,m),a.fromBufferAttribute(t,x),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),o.add(u),c.add(u),l.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ct.fromBufferAttribute(e,t),Ct.normalize(),e.setXYZ(t,Ct.x,Ct.y,Ct.z)}toNonIndexed(){function e(o,c){const l=o.array,u=o.itemSize,h=o.normalized,d=new l.constructor(c.length*u);let f=0,g=0;for(let m=0,x=c.length;m<x;m++){o.isInterleavedBufferAttribute?f=c[m]*o.data.stride+o.offset:f=c[m]*u;for(let p=0;p<u;p++)d[g++]=l[f++]}return new Xt(d,u,h)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ot,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){const d=l[u],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){const f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,u=a.length;l<u;l++){const h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Rc=new ft,jn=new No,Xs=new _i,Cc=new z,qs=new z,Ys=new z,$s=new z,ta=new z,Ks=new z,Pc=new z,Zs=new z;class at extends St{constructor(e=new ot,t=new Nt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Ks.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=o[c],h=r[c];u!==0&&(ta.fromBufferAttribute(h,e),a?Ks.addScaledVector(ta,u):Ks.addScaledVector(ta.sub(t),u))}t.add(Ks)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xs.copy(n.boundingSphere),Xs.applyMatrix4(r),jn.copy(e.ray).recast(e.near),!(Xs.containsPoint(jn.origin)===!1&&(jn.intersectSphere(Xs,Cc)===null||jn.origin.distanceToSquared(Cc)>(e.far-e.near)**2))&&(Rc.copy(r).invert(),jn.copy(e.ray).applyMatrix4(Rc),!(n.boundingBox!==null&&jn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,jn)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,m=d.length;g<m;g++){const x=d[g],p=a[x.materialIndex],y=Math.max(x.start,f.start),M=Math.min(o.count,Math.min(x.start+x.count,f.start+f.count));for(let S=y,L=M;S<L;S+=3){const T=o.getX(S),C=o.getX(S+1),U=o.getX(S+2);s=js(this,p,e,n,l,u,h,T,C,U),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),m=Math.min(o.count,f.start+f.count);for(let x=g,p=m;x<p;x+=3){const y=o.getX(x),M=o.getX(x+1),S=o.getX(x+2);s=js(this,a,e,n,l,u,h,y,M,S),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,m=d.length;g<m;g++){const x=d[g],p=a[x.materialIndex],y=Math.max(x.start,f.start),M=Math.min(c.count,Math.min(x.start+x.count,f.start+f.count));for(let S=y,L=M;S<L;S+=3){const T=S,C=S+1,U=S+2;s=js(this,p,e,n,l,u,h,T,C,U),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),m=Math.min(c.count,f.start+f.count);for(let x=g,p=m;x<p;x+=3){const y=x,M=x+1,S=x+2;s=js(this,a,e,n,l,u,h,y,M,S),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}}function ff(i,e,t,n,s,r,a,o){let c;if(e.side===Ot?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Hn,o),c===null)return null;Zs.copy(o),Zs.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Zs);return l<t.near||l>t.far?null:{distance:l,point:Zs.clone(),object:i}}function js(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,qs),i.getVertexPosition(c,Ys),i.getVertexPosition(l,$s);const u=ff(i,e,t,n,qs,Ys,$s,Pc);if(u){const h=new z;nn.getBarycoord(Pc,qs,Ys,$s,h),s&&(u.uv=nn.getInterpolatedAttribute(s,o,c,l,h,new ye)),r&&(u.uv1=nn.getInterpolatedAttribute(r,o,c,l,h,new ye)),a&&(u.normal=nn.getInterpolatedAttribute(a,o,c,l,h,new z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:c,c:l,normal:new z,materialIndex:0};nn.getNormal(qs,Ys,$s,d.normal),u.face=d,u.barycoord=h}return u}class Ln extends ot{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],u=[],h=[];let d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new qe(l,3)),this.setAttribute("normal",new qe(u,3)),this.setAttribute("uv",new qe(h,2));function g(m,x,p,y,M,S,L,T,C,U,w){const b=S/C,E=L/U,P=S/2,O=L/2,W=T/2,G=C+1,I=U+1;let V=0,B=0;const $=new z;for(let ne=0;ne<I;ne++){const _e=ne*E-O;for(let Be=0;Be<G;Be++){const Ge=Be*b-P;$[m]=Ge*y,$[x]=_e*M,$[p]=W,l.push($.x,$.y,$.z),$[m]=0,$[x]=0,$[p]=T>0?1:-1,u.push($.x,$.y,$.z),h.push(Be/C),h.push(1-ne/U),V+=1}}for(let ne=0;ne<U;ne++)for(let _e=0;_e<C;_e++){const Be=d+_e+G*ne,Ge=d+_e+G*(ne+1),Fe=d+(_e+1)+G*(ne+1),Ve=d+(_e+1)+G*ne;c.push(Be,Ge,Ve),c.push(Ge,Fe,Ve),B+=6}o.addGroup(f,B,w),f+=B,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ln(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ji(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function kt(i){const e={};for(let t=0;t<i.length;t++){const n=Ji(i[t]);for(const s in n)e[s]=n[s]}return e}function df(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function th(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}const pf={clone:Ji,merge:kt};var mf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ft extends Wn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mf,this.fragmentShader=xf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ji(e.uniforms),this.uniformsGroups=df(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class nh extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const On=new z,Lc=new ye,Dc=new ye;class en extends nh{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=As*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Wi*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return As*2*Math.atan(Math.tan(Wi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){On.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(On.x,On.y).multiplyScalar(-e/On.z),On.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(On.x,On.y).multiplyScalar(-e/On.z)}getViewSize(e,t){return this.getViewBounds(e,Lc,Dc),t.subVectors(Dc,Lc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Wi*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Di=-90,Ii=1;class gf extends St{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new en(Di,Ii,e,t);s.layers=this.layers,this.add(s);const r=new en(Di,Ii,e,t);r.layers=this.layers,this.add(r);const a=new en(Di,Ii,e,t);a.layers=this.layers,this.add(a);const o=new en(Di,Ii,e,t);o.layers=this.layers,this.add(o);const c=new en(Di,Ii,e,t);c.layers=this.layers,this.add(c);const l=new en(Di,Ii,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class ih extends Pt{constructor(e=[],t=Ki,n,s,r,a,o,c,l,u){super(e,t,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class vf extends di{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ih(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ln(5,5,5),r=new Ft({name:"CubemapFromEquirect",uniforms:Ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ot,blending:An});r.uniforms.tEquirect.value=t;const a=new at(s,r),o=t.minFilter;return t.minFilter===li&&(t.minFilter=Wt),new gf(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class mn extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}}const _f={type:"move"};class na{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const m of e.hand.values()){const x=t.getJointPose(m,n),p=this._getHandJoint(l,m);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_f)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new mn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Fo{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ke(e),this.density=t}clone(){return new Fo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Oo{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ke(e),this.near=t,this.far=n}clone(){return new Oo(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Ic extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Bo extends Pt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=jt,u=jt,h,d){super(null,a,o,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Uc extends Xt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ui=new ft,Nc=new ft,Js=[],Fc=new vi,bf=new ft,ls=new at,hs=new _i;class Pr extends at{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Uc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,bf)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new vi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ui),Fc.copy(e.boundingBox).applyMatrix4(Ui),this.boundingBox.union(Fc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _i),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ui),hs.copy(e.boundingSphere).applyMatrix4(Ui),this.boundingSphere.union(hs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(ls.geometry=this.geometry,ls.material=this.material,ls.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hs.copy(this.boundingSphere),hs.applyMatrix4(n),e.ray.intersectsSphere(hs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ui),Nc.multiplyMatrices(n,Ui),ls.matrixWorld=Nc,ls.raycast(e,Js);for(let a=0,o=Js.length;a<o;a++){const c=Js[a];c.instanceId=r,c.object=this,t.push(c)}Js.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Uc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Bo(new Float32Array(s*this.count),s,this.count,Ao,dn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ia=new z,Mf=new z,yf=new Je;class ri{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=ia.subVectors(n,t).cross(Mf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(ia),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||yf.getNormalMatrix(e),s=this.coplanarPoint(ia).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Jn=new _i,Sf=new ye(.5,.5),Qs=new z;class zo{constructor(e=new ri,t=new ri,n=new ri,s=new ri,r=new ri,a=new ri){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=pn,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],f=r[7],g=r[8],m=r[9],x=r[10],p=r[11],y=r[12],M=r[13],S=r[14],L=r[15];if(s[0].setComponents(l-a,f-u,p-g,L-y).normalize(),s[1].setComponents(l+a,f+u,p+g,L+y).normalize(),s[2].setComponents(l+o,f+h,p+m,L+M).normalize(),s[3].setComponents(l-o,f-h,p-m,L-M).normalize(),n)s[4].setComponents(c,d,x,S).normalize(),s[5].setComponents(l-c,f-d,p-x,L-S).normalize();else if(s[4].setComponents(l-c,f-d,p-x,L-S).normalize(),t===pn)s[5].setComponents(l+c,f+d,p+x,L+S).normalize();else if(t===Mr)s[5].setComponents(c,d,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Jn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Jn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Jn)}intersectsSprite(e){Jn.center.set(0,0,0);const t=Sf.distanceTo(e.center);return Jn.radius=.7071067811865476+t,Jn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Jn)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Qs.x=s.normal.x>0?e.max.x:e.min.x,Qs.y=s.normal.y>0?e.max.y:e.min.y,Qs.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Qs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ko extends Wn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Sr=new z,wr=new z,Oc=new ft,us=new No,er=new _i,sa=new z,Bc=new z;class wf extends St{constructor(e=new ot,t=new ko){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Sr.fromBufferAttribute(t,s-1),wr.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Sr.distanceTo(wr);e.setAttribute("lineDistance",new qe(n,1))}else Ye("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),er.copy(n.boundingSphere),er.applyMatrix4(s),er.radius+=r,e.ray.intersectsSphere(er)===!1)return;Oc.copy(s).invert(),us.copy(e.ray).applyMatrix4(Oc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let m=f,x=g-1;m<x;m+=l){const p=u.getX(m),y=u.getX(m+1),M=tr(this,e,us,c,p,y,m);M&&t.push(M)}if(this.isLineLoop){const m=u.getX(g-1),x=u.getX(f),p=tr(this,e,us,c,m,x,g-1);p&&t.push(p)}}else{const f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let m=f,x=g-1;m<x;m+=l){const p=tr(this,e,us,c,m,m+1,m);p&&t.push(p)}if(this.isLineLoop){const m=tr(this,e,us,c,g-1,f,g-1);m&&t.push(m)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function tr(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(Sr.fromBufferAttribute(o,s),wr.fromBufferAttribute(o,r),t.distanceSqToSegment(Sr,wr,sa,Bc)>n)return;sa.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(sa);if(!(l<e.near||l>e.far))return{distance:l,point:Bc.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const zc=new z,kc=new z;class Vo extends wf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)zc.fromBufferAttribute(t,s),kc.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+zc.distanceTo(kc);e.setAttribute("lineDistance",new qe(n,1))}else Ye("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ef extends Wn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Vc=new ft,co=new No,nr=new _i,ir=new z;class Gc extends St{constructor(e=new ot,t=new Ef){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),nr.copy(n.boundingSphere),nr.applyMatrix4(s),nr.radius+=r,e.ray.intersectsSphere(nr)===!1)return;Vc.copy(s).invert(),co.copy(e.ray).applyMatrix4(Vc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){const d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=d,m=f;g<m;g++){const x=l.getX(g);ir.fromBufferAttribute(h,x),Hc(ir,x,c,s,e,t,this)}}else{const d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let g=d,m=f;g<m;g++)ir.fromBufferAttribute(h,g),Hc(ir,g,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Hc(i,e,t,n,s,r,a){const o=co.distanceSqToPoint(i);if(o<t){const c=new z;co.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Go extends Pt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class sh extends Pt{constructor(e,t,n=fi,s,r,a,o=jt,c=jt,l,u=ws,h=1){if(u!==ws&&u!==Es)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Uo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class rh extends Pt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class pi extends ot{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],d=[],f=[];let g=0;const m=[],x=n/2;let p=0;y(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new qe(h,3)),this.setAttribute("normal",new qe(d,3)),this.setAttribute("uv",new qe(f,2));function y(){const S=new z,L=new z;let T=0;const C=(t-e)/n;for(let U=0;U<=r;U++){const w=[],b=U/r,E=b*(t-e)+e;for(let P=0;P<=s;P++){const O=P/s,W=O*c+o,G=Math.sin(W),I=Math.cos(W);L.x=E*G,L.y=-b*n+x,L.z=E*I,h.push(L.x,L.y,L.z),S.set(G,C,I).normalize(),d.push(S.x,S.y,S.z),f.push(O,1-b),w.push(g++)}m.push(w)}for(let U=0;U<s;U++)for(let w=0;w<r;w++){const b=m[w][U],E=m[w+1][U],P=m[w+1][U+1],O=m[w][U+1];(e>0||w!==0)&&(u.push(b,E,O),T+=3),(t>0||w!==r-1)&&(u.push(E,P,O),T+=3)}l.addGroup(p,T,0),p+=T}function M(S){const L=g,T=new ye,C=new z;let U=0;const w=S===!0?e:t,b=S===!0?1:-1;for(let P=1;P<=s;P++)h.push(0,x*b,0),d.push(0,b,0),f.push(.5,.5),g++;const E=g;for(let P=0;P<=s;P++){const W=P/s*c+o,G=Math.cos(W),I=Math.sin(W);C.x=w*I,C.y=x*b,C.z=w*G,h.push(C.x,C.y,C.z),d.push(0,b,0),T.x=G*.5+.5,T.y=I*.5*b+.5,f.push(T.x,T.y),g++}for(let P=0;P<s;P++){const O=L+P,W=E+P;S===!0?u.push(W,W+1,O):u.push(W+1,W,O),U+=3}l.addGroup(p,U,S===!0?1:2),p+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ho extends pi{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Ho(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Wo extends ot{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),l(n),u(),this.setAttribute("position",new qe(r,3)),this.setAttribute("normal",new qe(r.slice(),3)),this.setAttribute("uv",new qe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const M=new z,S=new z,L=new z;for(let T=0;T<t.length;T+=3)f(t[T+0],M),f(t[T+1],S),f(t[T+2],L),c(M,S,L,y)}function c(y,M,S,L){const T=L+1,C=[];for(let U=0;U<=T;U++){C[U]=[];const w=y.clone().lerp(S,U/T),b=M.clone().lerp(S,U/T),E=T-U;for(let P=0;P<=E;P++)P===0&&U===T?C[U][P]=w:C[U][P]=w.clone().lerp(b,P/E)}for(let U=0;U<T;U++)for(let w=0;w<2*(T-U)-1;w++){const b=Math.floor(w/2);w%2===0?(d(C[U][b+1]),d(C[U+1][b]),d(C[U][b])):(d(C[U][b+1]),d(C[U+1][b+1]),d(C[U+1][b]))}}function l(y){const M=new z;for(let S=0;S<r.length;S+=3)M.x=r[S+0],M.y=r[S+1],M.z=r[S+2],M.normalize().multiplyScalar(y),r[S+0]=M.x,r[S+1]=M.y,r[S+2]=M.z}function u(){const y=new z;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];const S=x(y)/2/Math.PI+.5,L=p(y)/Math.PI+.5;a.push(S,1-L)}g(),h()}function h(){for(let y=0;y<a.length;y+=6){const M=a[y+0],S=a[y+2],L=a[y+4],T=Math.max(M,S,L),C=Math.min(M,S,L);T>.9&&C<.1&&(M<.2&&(a[y+0]+=1),S<.2&&(a[y+2]+=1),L<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,M){const S=y*3;M.x=e[S+0],M.y=e[S+1],M.z=e[S+2]}function g(){const y=new z,M=new z,S=new z,L=new z,T=new ye,C=new ye,U=new ye;for(let w=0,b=0;w<r.length;w+=9,b+=6){y.set(r[w+0],r[w+1],r[w+2]),M.set(r[w+3],r[w+4],r[w+5]),S.set(r[w+6],r[w+7],r[w+8]),T.set(a[b+0],a[b+1]),C.set(a[b+2],a[b+3]),U.set(a[b+4],a[b+5]),L.copy(y).add(M).add(S).divideScalar(3);const E=x(L);m(T,b+0,y,E),m(C,b+2,M,E),m(U,b+4,S,E)}}function m(y,M,S,L){L<0&&y.x===1&&(a[M]=y.x-1),S.x===0&&S.z===0&&(a[M]=L/2/Math.PI+.5)}function x(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wo(e.vertices,e.indices,e.radius,e.details)}}const sr=new z,rr=new z,ra=new z,ar=new nn;class Tf extends ot{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const s=Math.pow(10,4),r=Math.cos(Wi*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],u=["a","b","c"],h=new Array(3),d={},f=[];for(let g=0;g<c;g+=3){a?(l[0]=a.getX(g),l[1]=a.getX(g+1),l[2]=a.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);const{a:m,b:x,c:p}=ar;if(m.fromBufferAttribute(o,l[0]),x.fromBufferAttribute(o,l[1]),p.fromBufferAttribute(o,l[2]),ar.getNormal(ra),h[0]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,h[1]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,h[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let y=0;y<3;y++){const M=(y+1)%3,S=h[y],L=h[M],T=ar[u[y]],C=ar[u[M]],U=`${S}_${L}`,w=`${L}_${S}`;w in d&&d[w]?(ra.dot(d[w].normal)<=r&&(f.push(T.x,T.y,T.z),f.push(C.x,C.y,C.z)),d[w]=null):U in d||(d[U]={index0:l[y],index1:l[M],normal:ra.clone()})}}for(const g in d)if(d[g]){const{index0:m,index1:x}=d[g];sr.fromBufferAttribute(o,m),rr.fromBufferAttribute(o,x),f.push(sr.x,sr.y,sr.z),f.push(rr.x,rr.y,rr.z)}this.setAttribute("position",new qe(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class gn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ye("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);const u=n[s],d=n[s+1]-u,f=(a-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new ye:new z);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new z,s=[],r=[],a=[],o=new z,c=new ft;for(let f=0;f<=e;f++){const g=f/e;s[f]=this.getTangentAt(g,new z)}r[0]=new z,a[0]=new z;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(et(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(et(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Xo extends gn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ye){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*u-f*h+this.aX,l=d*h+f*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Af extends Xo{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function qo(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,h){let d=(a-r)/l-(o-r)/(l+u)+(o-a)/u,f=(o-a)/u-(c-a)/(u+h)+(c-o)/h;d*=u,f*=u,s(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const or=new z,aa=new qo,oa=new qo,ca=new qo;class ah extends gn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new z){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%r]:(or.subVectors(s[0],s[1]).add(s[0]),l=or);const h=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(or.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=or),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f);m<1e-4&&(m=1),g<1e-4&&(g=m),x<1e-4&&(x=m),aa.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,g,m,x),oa.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,g,m,x),ca.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,g,m,x)}else this.curveType==="catmullrom"&&(aa.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),oa.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),ca.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(aa.calc(c),oa.calc(c),ca.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Wc(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function Rf(i,e){const t=1-i;return t*t*e}function Cf(i,e){return 2*(1-i)*i*e}function Pf(i,e){return i*i*e}function vs(i,e,t,n){return Rf(i,e)+Cf(i,t)+Pf(i,n)}function Lf(i,e){const t=1-i;return t*t*t*e}function Df(i,e){const t=1-i;return 3*t*t*i*e}function If(i,e){return 3*(1-i)*i*i*e}function Uf(i,e){return i*i*i*e}function _s(i,e,t,n,s){return Lf(i,e)+Df(i,t)+If(i,n)+Uf(i,s)}class oh extends gn{constructor(e=new ye,t=new ye,n=new ye,s=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ye){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(_s(e,s.x,r.x,a.x,o.x),_s(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Nf extends gn{constructor(e=new z,t=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new z){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(_s(e,s.x,r.x,a.x,o.x),_s(e,s.y,r.y,a.y,o.y),_s(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ch extends gn{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ff extends gn{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class lh extends gn{constructor(e=new ye,t=new ye,n=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ye){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(vs(e,s.x,r.x,a.x),vs(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Of extends gn{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(vs(e,s.x,r.x,a.x),vs(e,s.y,r.y,a.y),vs(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class hh extends gn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(Wc(o,c.x,l.x,u.x,h.x),Wc(o,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new ye().fromArray(s))}return this}}var lo=Object.freeze({__proto__:null,ArcCurve:Af,CatmullRomCurve3:ah,CubicBezierCurve:oh,CubicBezierCurve3:Nf,EllipseCurve:Xo,LineCurve:ch,LineCurve3:Ff,QuadraticBezierCurve:lh,QuadraticBezierCurve3:Of,SplineCurve:hh});class Bf extends gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new lo[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new lo[s.type]().fromJSON(s))}return this}}class Xc extends Bf{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new ch(this.currentPoint.clone(),new ye(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new lh(this.currentPoint.clone(),new ye(e,t),new ye(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new oh(this.currentPoint.clone(),new ye(e,t),new ye(n,s),new ye(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new hh(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){const l=new Xo(e,t,n,s,r,a,o,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class uh extends Xc{constructor(e){super(e),this.uuid=gi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Xc().fromJSON(s))}return this}}function zf(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=fh(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=Wf(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let u=o,h=c;for(let d=t;d<s;d+=t){const f=i[d],g=i[d+1];f<o&&(o=f),g<c&&(c=g),f>u&&(u=f),g>h&&(h=g)}l=Math.max(u-o,h-c),l=l!==0?32767/l:0}return Rs(r,a,t,o,c,l,0),a}function fh(i,e,t,n,s){let r;if(s===td(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=qc(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=qc(a/n|0,i[a],i[a+1],r);return r&&Qi(r,r.next)&&(Ps(r),r=r.next),r}function mi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Qi(t,t.next)||vt(t.prev,t,t.next)===0)){if(Ps(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Rs(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Kf(i,n,s,r);let o=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?Vf(i,n,s,r):kf(i)){e.push(c.i,i.i,l.i),Ps(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Gf(mi(i),e),Rs(i,e,t,n,s,r,2)):a===2&&Hf(i,e,t,n,s,r):Rs(mi(i),e,t,n,s,r,1);break}}}function kf(i){const e=i.prev,t=i,n=i.next;if(vt(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,u=Math.min(s,r,a),h=Math.min(o,c,l),d=Math.max(s,r,a),f=Math.max(o,c,l);let g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=f&&ps(s,o,r,c,a,l,g.x,g.y)&&vt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Vf(i,e,t,n){const s=i.prev,r=i,a=i.next;if(vt(s,r,a)>=0)return!1;const o=s.x,c=r.x,l=a.x,u=s.y,h=r.y,d=a.y,f=Math.min(o,c,l),g=Math.min(u,h,d),m=Math.max(o,c,l),x=Math.max(u,h,d),p=ho(f,g,e,t,n),y=ho(m,x,e,t,n);let M=i.prevZ,S=i.nextZ;for(;M&&M.z>=p&&S&&S.z<=y;){if(M.x>=f&&M.x<=m&&M.y>=g&&M.y<=x&&M!==s&&M!==a&&ps(o,u,c,h,l,d,M.x,M.y)&&vt(M.prev,M,M.next)>=0||(M=M.prevZ,S.x>=f&&S.x<=m&&S.y>=g&&S.y<=x&&S!==s&&S!==a&&ps(o,u,c,h,l,d,S.x,S.y)&&vt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;M&&M.z>=p;){if(M.x>=f&&M.x<=m&&M.y>=g&&M.y<=x&&M!==s&&M!==a&&ps(o,u,c,h,l,d,M.x,M.y)&&vt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;S&&S.z<=y;){if(S.x>=f&&S.x<=m&&S.y>=g&&S.y<=x&&S!==s&&S!==a&&ps(o,u,c,h,l,d,S.x,S.y)&&vt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Gf(i,e){let t=i;do{const n=t.prev,s=t.next.next;!Qi(n,s)&&ph(n,t,t.next,s)&&Cs(n,s)&&Cs(s,n)&&(e.push(n.i,t.i,s.i),Ps(t),Ps(t.next),t=i=s),t=t.next}while(t!==i);return mi(t)}function Hf(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Jf(a,o)){let c=mh(a,o);a=mi(a,a.next),c=mi(c,c.next),Rs(a,e,t,n,s,r,0),Rs(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Wf(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=fh(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(jf(l))}s.sort(Xf);for(let r=0;r<s.length;r++)t=qf(s[r],t);return t}function Xf(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function qf(i,e){const t=Yf(i,e);if(!t)return e;const n=mh(t,i);return mi(n,n.next),mi(t,t.next)}function Yf(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(Qi(i,t))return t;do{if(Qi(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,c=a.x,l=a.y;let u=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&dh(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){const h=Math.abs(s-t.y)/(n-t.x);Cs(t,i)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&$f(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function $f(i,e){return vt(i.prev,i,e.prev)<0&&vt(e.next,i,i.next)<0}function Kf(i,e,t,n){let s=i;do s.z===0&&(s.z=ho(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Zf(s)}function Zf(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function ho(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function jf(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function dh(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function ps(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&dh(i,e,t,n,s,r,a,o)}function Jf(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Qf(i,e)&&(Cs(i,e)&&Cs(e,i)&&ed(i,e)&&(vt(i.prev,i,e.prev)||vt(i,e.prev,e))||Qi(i,e)&&vt(i.prev,i,i.next)>0&&vt(e.prev,e,e.next)>0)}function vt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Qi(i,e){return i.x===e.x&&i.y===e.y}function ph(i,e,t,n){const s=lr(vt(i,e,t)),r=lr(vt(i,e,n)),a=lr(vt(t,n,i)),o=lr(vt(t,n,e));return!!(s!==r&&a!==o||s===0&&cr(i,t,e)||r===0&&cr(i,n,e)||a===0&&cr(t,i,n)||o===0&&cr(t,e,n))}function cr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function lr(i){return i>0?1:i<0?-1:0}function Qf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ph(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Cs(i,e){return vt(i.prev,i,i.next)<0?vt(i,e,i.next)>=0&&vt(i,i.prev,e)>=0:vt(i,e,i.prev)<0||vt(i,i.next,e)<0}function ed(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function mh(i,e){const t=uo(i.i,i.x,i.y),n=uo(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function qc(i,e,t,n){const s=uo(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ps(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function uo(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function td(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class nd{static triangulate(e,t,n=2){return zf(e,t,n)}}class Gi{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return Gi.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];Yc(e),$c(n,e);let a=e.length;t.forEach(Yc);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,$c(n,t[c]);const o=nd.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function Yc(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function $c(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Yo extends ot{constructor(e=new uh([new ye(.5,.5),new ye(-.5,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){const l=e[o];a(l)}this.setAttribute("position",new qe(s,3)),this.setAttribute("uv",new qe(r,2)),this.computeVertexNormals();function a(o){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,m=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:id;let M,S=!1,L,T,C,U;p&&(M=p.getSpacedPoints(u),S=!0,d=!1,L=p.computeFrenetFrames(u,!1),T=new z,C=new z,U=new z),d||(x=0,f=0,g=0,m=0);const w=o.extractPoints(l);let b=w.shape;const E=w.holes;if(!Gi.isClockWise(b)){b=b.reverse();for(let ce=0,R=E.length;ce<R;ce++){const re=E[ce];Gi.isClockWise(re)&&(E[ce]=re.reverse())}}function O(ce){const re=10000000000000001e-36;let fe=ce[0];for(let xe=1;xe<=ce.length;xe++){const ue=xe%ce.length,Te=ce[ue],me=Te.x-fe.x,Ee=Te.y-fe.y,_=me*me+Ee*Ee,v=Math.max(Math.abs(Te.x),Math.abs(Te.y),Math.abs(fe.x),Math.abs(fe.y)),D=re*v*v;if(_<=D){ce.splice(ue,1),xe--;continue}fe=Te}}O(b),E.forEach(O);const W=E.length,G=b;for(let ce=0;ce<W;ce++){const R=E[ce];b=b.concat(R)}function I(ce,R,re){return R||Mt("ExtrudeGeometry: vec does not exist"),ce.clone().addScaledVector(R,re)}const V=b.length;function B(ce,R,re){let fe,xe,ue;const Te=ce.x-R.x,me=ce.y-R.y,Ee=re.x-ce.x,_=re.y-ce.y,v=Te*Te+me*me,D=Te*_-me*Ee;if(Math.abs(D)>Number.EPSILON){const N=Math.sqrt(v),X=Math.sqrt(Ee*Ee+_*_),k=R.x-me/N,oe=R.y+Te/N,H=re.x-_/X,Q=re.y+Ee/X,se=((H-k)*_-(Q-oe)*Ee)/(Te*_-me*Ee);fe=k+Te*se-ce.x,xe=oe+me*se-ce.y;const te=fe*fe+xe*xe;if(te<=2)return new ye(fe,xe);ue=Math.sqrt(te/2)}else{let N=!1;Te>Number.EPSILON?Ee>Number.EPSILON&&(N=!0):Te<-Number.EPSILON?Ee<-Number.EPSILON&&(N=!0):Math.sign(me)===Math.sign(_)&&(N=!0),N?(fe=-me,xe=Te,ue=Math.sqrt(v)):(fe=Te,xe=me,ue=Math.sqrt(v/2))}return new ye(fe/ue,xe/ue)}const $=[];for(let ce=0,R=G.length,re=R-1,fe=ce+1;ce<R;ce++,re++,fe++)re===R&&(re=0),fe===R&&(fe=0),$[ce]=B(G[ce],G[re],G[fe]);const ne=[];let _e,Be=$.concat();for(let ce=0,R=W;ce<R;ce++){const re=E[ce];_e=[];for(let fe=0,xe=re.length,ue=xe-1,Te=fe+1;fe<xe;fe++,ue++,Te++)ue===xe&&(ue=0),Te===xe&&(Te=0),_e[fe]=B(re[fe],re[ue],re[Te]);ne.push(_e),Be=Be.concat(_e)}let Ge;if(x===0)Ge=Gi.triangulateShape(G,E);else{const ce=[],R=[];for(let re=0;re<x;re++){const fe=re/x,xe=f*Math.cos(fe*Math.PI/2),ue=g*Math.sin(fe*Math.PI/2)+m;for(let Te=0,me=G.length;Te<me;Te++){const Ee=I(G[Te],$[Te],ue);Le(Ee.x,Ee.y,-xe),fe===0&&ce.push(Ee)}for(let Te=0,me=W;Te<me;Te++){const Ee=E[Te];_e=ne[Te];const _=[];for(let v=0,D=Ee.length;v<D;v++){const N=I(Ee[v],_e[v],ue);Le(N.x,N.y,-xe),fe===0&&_.push(N)}fe===0&&R.push(_)}}Ge=Gi.triangulateShape(ce,R)}const Fe=Ge.length,Ve=g+m;for(let ce=0;ce<V;ce++){const R=d?I(b[ce],Be[ce],Ve):b[ce];S?(C.copy(L.normals[0]).multiplyScalar(R.x),T.copy(L.binormals[0]).multiplyScalar(R.y),U.copy(M[0]).add(C).add(T),Le(U.x,U.y,U.z)):Le(R.x,R.y,0)}for(let ce=1;ce<=u;ce++)for(let R=0;R<V;R++){const re=d?I(b[R],Be[R],Ve):b[R];S?(C.copy(L.normals[ce]).multiplyScalar(re.x),T.copy(L.binormals[ce]).multiplyScalar(re.y),U.copy(M[ce]).add(C).add(T),Le(U.x,U.y,U.z)):Le(re.x,re.y,h/u*ce)}for(let ce=x-1;ce>=0;ce--){const R=ce/x,re=f*Math.cos(R*Math.PI/2),fe=g*Math.sin(R*Math.PI/2)+m;for(let xe=0,ue=G.length;xe<ue;xe++){const Te=I(G[xe],$[xe],fe);Le(Te.x,Te.y,h+re)}for(let xe=0,ue=E.length;xe<ue;xe++){const Te=E[xe];_e=ne[xe];for(let me=0,Ee=Te.length;me<Ee;me++){const _=I(Te[me],_e[me],fe);S?Le(_.x,_.y+M[u-1].y,M[u-1].x+re):Le(_.x,_.y,h+re)}}}J(),j();function J(){const ce=s.length/3;if(d){let R=0,re=V*R;for(let fe=0;fe<Fe;fe++){const xe=Ge[fe];Se(xe[2]+re,xe[1]+re,xe[0]+re)}R=u+x*2,re=V*R;for(let fe=0;fe<Fe;fe++){const xe=Ge[fe];Se(xe[0]+re,xe[1]+re,xe[2]+re)}}else{for(let R=0;R<Fe;R++){const re=Ge[R];Se(re[2],re[1],re[0])}for(let R=0;R<Fe;R++){const re=Ge[R];Se(re[0]+V*u,re[1]+V*u,re[2]+V*u)}}n.addGroup(ce,s.length/3-ce,0)}function j(){const ce=s.length/3;let R=0;Me(G,R),R+=G.length;for(let re=0,fe=E.length;re<fe;re++){const xe=E[re];Me(xe,R),R+=xe.length}n.addGroup(ce,s.length/3-ce,1)}function Me(ce,R){let re=ce.length;for(;--re>=0;){const fe=re;let xe=re-1;xe<0&&(xe=ce.length-1);for(let ue=0,Te=u+x*2;ue<Te;ue++){const me=V*ue,Ee=V*(ue+1),_=R+fe+me,v=R+xe+me,D=R+xe+Ee,N=R+fe+Ee;$e(_,v,D,N)}}}function Le(ce,R,re){c.push(ce),c.push(R),c.push(re)}function Se(ce,R,re){it(ce),it(R),it(re);const fe=s.length/3,xe=y.generateTopUV(n,s,fe-3,fe-2,fe-1);Oe(xe[0]),Oe(xe[1]),Oe(xe[2])}function $e(ce,R,re,fe){it(ce),it(R),it(fe),it(R),it(re),it(fe);const xe=s.length/3,ue=y.generateSideWallUV(n,s,xe-6,xe-3,xe-2,xe-1);Oe(ue[0]),Oe(ue[1]),Oe(ue[3]),Oe(ue[1]),Oe(ue[2]),Oe(ue[3])}function it(ce){s.push(c[ce*3+0]),s.push(c[ce*3+1]),s.push(c[ce*3+2])}function Oe(ce){r.push(ce.x),r.push(ce.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return sd(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new lo[s.type]().fromJSON(s)),new Yo(n,e.options)}}const id={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new ye(r,a),new ye(o,c),new ye(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],m=e[r*3],x=e[r*3+1],p=e[r*3+2];return Math.abs(o-u)<Math.abs(a-l)?[new ye(a,1-c),new ye(l,1-h),new ye(d,1-g),new ye(m,1-p)]:[new ye(o,1-c),new ye(u,1-h),new ye(f,1-g),new ye(x,1-p)]}};function sd(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class $o extends Wo{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new $o(e.radius,e.detail)}}class sn extends ot{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,h=e/o,d=t/c,f=[],g=[],m=[],x=[];for(let p=0;p<u;p++){const y=p*d-a;for(let M=0;M<l;M++){const S=M*h-r;g.push(S,-y,0),m.push(0,0,1),x.push(M/o),x.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<o;y++){const M=y+l*p,S=y+l*(p+1),L=y+1+l*(p+1),T=y+1+l*p;f.push(M,S,T),f.push(S,L,T)}this.setIndex(f),this.setAttribute("position",new qe(g,3)),this.setAttribute("normal",new qe(m,3)),this.setAttribute("uv",new qe(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ko extends ot{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],c=[],l=[],u=[];let h=e;const d=(t-e)/s,f=new z,g=new ye;for(let m=0;m<=s;m++){for(let x=0;x<=n;x++){const p=r+x/n*a;f.x=h*Math.cos(p),f.y=h*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}h+=d}for(let m=0;m<s;m++){const x=m*(n+1);for(let p=0;p<n;p++){const y=p+x,M=y,S=y+n+1,L=y+n+2,T=y+1;o.push(M,S,T),o.push(S,L,T)}}this.setIndex(o),this.setAttribute("position",new qe(c,3)),this.setAttribute("normal",new qe(l,3)),this.setAttribute("uv",new qe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ko(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Xn extends ot{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const u=[],h=new z,d=new z,f=[],g=[],m=[],x=[];for(let p=0;p<=n;p++){const y=[],M=p/n;let S=0;p===0&&a===0?S=.5/t:p===n&&c===Math.PI&&(S=-.5/t);for(let L=0;L<=t;L++){const T=L/t;h.x=-e*Math.cos(s+T*r)*Math.sin(a+M*o),h.y=e*Math.cos(a+M*o),h.z=e*Math.sin(s+T*r)*Math.sin(a+M*o),g.push(h.x,h.y,h.z),d.copy(h).normalize(),m.push(d.x,d.y,d.z),x.push(T+S,1-M),y.push(l++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){const M=u[p][y+1],S=u[p][y],L=u[p+1][y],T=u[p+1][y+1];(p!==0||a>0)&&f.push(M,S,T),(p!==n-1||c<Math.PI)&&f.push(S,L,T)}this.setIndex(f),this.setAttribute("position",new qe(g,3)),this.setAttribute("normal",new qe(m,3)),this.setAttribute("uv",new qe(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Zo extends ot{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],c=[],l=[],u=new z,h=new z,d=new z;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const m=g/s*r,x=f/n*Math.PI*2;h.x=(e+t*Math.cos(x))*Math.cos(m),h.y=(e+t*Math.cos(x))*Math.sin(m),h.z=t*Math.sin(x),o.push(h.x,h.y,h.z),u.x=e*Math.cos(m),u.y=e*Math.sin(m),d.subVectors(h,u).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const m=(s+1)*f+g-1,x=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,y=(s+1)*f+g;a.push(m,x,y),a.push(x,p,y)}this.setIndex(a),this.setAttribute("position",new qe(o,3)),this.setAttribute("normal",new qe(c,3)),this.setAttribute("uv",new qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zo(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class En extends Wn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Do,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Pn extends Wn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Do,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=So,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class rd extends Wn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ad extends Wn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class jo extends St{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class xh extends jo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const la=new ft,Kc=new z,Zc=new z;class od{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.mapType=xn,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zo,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Kc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Kc),Zc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Zc),t.updateMatrixWorld(),la.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(la,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(la)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class gh extends nh{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class cd extends od{constructor(){super(new gh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class fo extends jo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.shadow=new cd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class ld extends en{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function jc(i,e,t,n){const s=hd(n);switch(t){case ql:return i*e;case Ao:return i*e/s.components*s.byteLength;case Ro:return i*e/s.components*s.byteLength;case Co:return i*e*2/s.components*s.byteLength;case Po:return i*e*2/s.components*s.byteLength;case Yl:return i*e*3/s.components*s.byteLength;case hn:return i*e*4/s.components*s.byteLength;case Lo:return i*e*4/s.components*s.byteLength;case dr:case pr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case mr:case xr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Na:case Oa:return Math.max(i,16)*Math.max(e,8)/4;case Ua:case Fa:return Math.max(i,8)*Math.max(e,8)/2;case Ba:case za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Va:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ga:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ha:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Wa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Xa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case qa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ya:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case $a:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ka:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Za:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ja:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ja:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Qa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case eo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case to:case no:case io:return Math.ceil(i/4)*Math.ceil(e/4)*16;case so:case ro:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ao:case oo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hd(i){switch(i){case xn:case Gl:return{byteLength:1,components:1};case ys:case Hl:case es:return{byteLength:2,components:1};case Eo:case To:return{byteLength:2,components:4};case fi:case wo:case dn:return{byteLength:4,components:1};case Wl:case Xl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:yo}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=yo);function vh(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function ud(i){const e=new WeakMap;function t(o,c){const l=o.array,u=o.usage,h=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){const u=c.array,h=c.updateRanges;if(i.bindBuffer(l,o),h.length===0)i.bufferSubData(l,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){const g=h[d],m=h[f];m.start<=g.start+g.count+1?g.count=Math.max(g.count,m.start+m.count-g.start):(++d,h[d]=m)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){const m=h[f];i.bufferSubData(l,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var fd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dd=`#ifdef USE_ALPHAHASH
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
#endif`,pd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,md=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vd=`#ifdef USE_AOMAP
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
#endif`,_d=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bd=`#ifdef USE_BATCHING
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
#endif`,Md=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ed=`#ifdef USE_IRIDESCENCE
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
#endif`,Td=`#ifdef USE_BUMPMAP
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
#endif`,Ad=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ld=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Dd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Id=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ud=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Nd=`#define PI 3.141592653589793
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
} // validated`,Fd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Od=`vec3 transformedNormal = objectNormal;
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
#endif`,Bd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wd=`#ifdef USE_ENVMAP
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
#endif`,Xd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,qd=`#ifdef USE_ENVMAP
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
#endif`,Yd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$d=`#ifdef USE_ENVMAP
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
#endif`,Kd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qd=`#ifdef USE_GRADIENTMAP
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
}`,e0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,t0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,n0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,i0=`uniform bool receiveShadow;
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
#endif`,s0=`#ifdef USE_ENVMAP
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
#endif`,r0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,a0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,o0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,c0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,l0=`PhysicalMaterial material;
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
#endif`,h0=`uniform sampler2D dfgLUT;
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
}`,u0=`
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
#endif`,f0=`#if defined( RE_IndirectDiffuse )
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
#endif`,d0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,m0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,v0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,M0=`#if defined( USE_POINTS_UV )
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
#endif`,y0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,S0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,w0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,E0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,T0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A0=`#ifdef USE_MORPHTARGETS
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
#endif`,R0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,P0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,L0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,U0=`#ifdef USE_NORMALMAP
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
#endif`,N0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,F0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,O0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,B0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,k0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,V0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,G0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,H0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,W0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,X0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,q0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Z0=`float getShadowMask() {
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
}`,j0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J0=`#ifdef USE_SKINNING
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
#endif`,Q0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ep=`#ifdef USE_SKINNING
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
#endif`,tp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,np=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ip=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rp=`#ifdef USE_TRANSMISSION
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
#endif`,ap=`#ifdef USE_TRANSMISSION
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
#endif`,op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const up=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fp=`uniform sampler2D t2D;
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
}`,dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gp=`#include <common>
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
}`,vp=`#if DEPTH_PACKING == 3200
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
}`,_p=`#define DISTANCE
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
}`,bp=`#define DISTANCE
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
}`,Mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sp=`uniform float scale;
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
}`,wp=`uniform vec3 diffuse;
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
}`,Ep=`#include <common>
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
}`,Tp=`uniform vec3 diffuse;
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
}`,Ap=`#define LAMBERT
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
}`,Rp=`#define LAMBERT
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
}`,Cp=`#define MATCAP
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
}`,Pp=`#define MATCAP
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
}`,Lp=`#define NORMAL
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
}`,Dp=`#define NORMAL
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
}`,Ip=`#define PHONG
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
}`,Up=`#define PHONG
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
}`,Np=`#define STANDARD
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
}`,Fp=`#define STANDARD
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
}`,Op=`#define TOON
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
}`,Bp=`#define TOON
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
}`,zp=`uniform float size;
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
}`,kp=`uniform vec3 diffuse;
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
}`,Vp=`#include <common>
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
}`,Gp=`uniform vec3 color;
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
}`,Hp=`uniform float rotation;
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
}`,Wp=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:fd,alphahash_pars_fragment:dd,alphamap_fragment:pd,alphamap_pars_fragment:md,alphatest_fragment:xd,alphatest_pars_fragment:gd,aomap_fragment:vd,aomap_pars_fragment:_d,batching_pars_vertex:bd,batching_vertex:Md,begin_vertex:yd,beginnormal_vertex:Sd,bsdfs:wd,iridescence_fragment:Ed,bumpmap_pars_fragment:Td,clipping_planes_fragment:Ad,clipping_planes_pars_fragment:Rd,clipping_planes_pars_vertex:Cd,clipping_planes_vertex:Pd,color_fragment:Ld,color_pars_fragment:Dd,color_pars_vertex:Id,color_vertex:Ud,common:Nd,cube_uv_reflection_fragment:Fd,defaultnormal_vertex:Od,displacementmap_pars_vertex:Bd,displacementmap_vertex:zd,emissivemap_fragment:kd,emissivemap_pars_fragment:Vd,colorspace_fragment:Gd,colorspace_pars_fragment:Hd,envmap_fragment:Wd,envmap_common_pars_fragment:Xd,envmap_pars_fragment:qd,envmap_pars_vertex:Yd,envmap_physical_pars_fragment:s0,envmap_vertex:$d,fog_vertex:Kd,fog_pars_vertex:Zd,fog_fragment:jd,fog_pars_fragment:Jd,gradientmap_pars_fragment:Qd,lightmap_pars_fragment:e0,lights_lambert_fragment:t0,lights_lambert_pars_fragment:n0,lights_pars_begin:i0,lights_toon_fragment:r0,lights_toon_pars_fragment:a0,lights_phong_fragment:o0,lights_phong_pars_fragment:c0,lights_physical_fragment:l0,lights_physical_pars_fragment:h0,lights_fragment_begin:u0,lights_fragment_maps:f0,lights_fragment_end:d0,logdepthbuf_fragment:p0,logdepthbuf_pars_fragment:m0,logdepthbuf_pars_vertex:x0,logdepthbuf_vertex:g0,map_fragment:v0,map_pars_fragment:_0,map_particle_fragment:b0,map_particle_pars_fragment:M0,metalnessmap_fragment:y0,metalnessmap_pars_fragment:S0,morphinstance_vertex:w0,morphcolor_vertex:E0,morphnormal_vertex:T0,morphtarget_pars_vertex:A0,morphtarget_vertex:R0,normal_fragment_begin:C0,normal_fragment_maps:P0,normal_pars_fragment:L0,normal_pars_vertex:D0,normal_vertex:I0,normalmap_pars_fragment:U0,clearcoat_normal_fragment_begin:N0,clearcoat_normal_fragment_maps:F0,clearcoat_pars_fragment:O0,iridescence_pars_fragment:B0,opaque_fragment:z0,packing:k0,premultiplied_alpha_fragment:V0,project_vertex:G0,dithering_fragment:H0,dithering_pars_fragment:W0,roughnessmap_fragment:X0,roughnessmap_pars_fragment:q0,shadowmap_pars_fragment:Y0,shadowmap_pars_vertex:$0,shadowmap_vertex:K0,shadowmask_pars_fragment:Z0,skinbase_vertex:j0,skinning_pars_vertex:J0,skinning_vertex:Q0,skinnormal_vertex:ep,specularmap_fragment:tp,specularmap_pars_fragment:np,tonemapping_fragment:ip,tonemapping_pars_fragment:sp,transmission_fragment:rp,transmission_pars_fragment:ap,uv_pars_fragment:op,uv_pars_vertex:cp,uv_vertex:lp,worldpos_vertex:hp,background_vert:up,background_frag:fp,backgroundCube_vert:dp,backgroundCube_frag:pp,cube_vert:mp,cube_frag:xp,depth_vert:gp,depth_frag:vp,distanceRGBA_vert:_p,distanceRGBA_frag:bp,equirect_vert:Mp,equirect_frag:yp,linedashed_vert:Sp,linedashed_frag:wp,meshbasic_vert:Ep,meshbasic_frag:Tp,meshlambert_vert:Ap,meshlambert_frag:Rp,meshmatcap_vert:Cp,meshmatcap_frag:Pp,meshnormal_vert:Lp,meshnormal_frag:Dp,meshphong_vert:Ip,meshphong_frag:Up,meshphysical_vert:Np,meshphysical_frag:Fp,meshtoon_vert:Op,meshtoon_frag:Bp,points_vert:zp,points_frag:kp,shadow_vert:Vp,shadow_frag:Gp,sprite_vert:Hp,sprite_frag:Wp},we={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},fn={basic:{uniforms:kt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:kt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new ke(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:kt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:kt([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:kt([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new ke(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:kt([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:kt([we.points,we.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:kt([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:kt([we.common,we.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:kt([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:kt([we.sprite,we.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:kt([we.common,we.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:kt([we.lights,we.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};fn.physical={uniforms:kt([fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};const hr={r:0,b:0,g:0},Qn=new rn,Xp=new ft;function qp(i,e,t,n,s,r,a){const o=new ke(0);let c=r===!0?0:1,l,u,h=null,d=0,f=null;function g(M){let S=M.isScene===!0?M.background:null;return S&&S.isTexture&&(S=(M.backgroundBlurriness>0?t:e).get(S)),S}function m(M){let S=!1;const L=g(M);L===null?p(o,c):L&&L.isColor&&(p(L,1),S=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(M,S){const L=g(S);L&&(L.isCubeTexture||L.mapping===Cr)?(u===void 0&&(u=new at(new Ln(1,1,1),new Ft({name:"BackgroundCubeMaterial",uniforms:Ji(fn.backgroundCube.uniforms),vertexShader:fn.backgroundCube.vertexShader,fragmentShader:fn.backgroundCube.fragmentShader,side:Ot,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,C,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Qn.copy(S.backgroundRotation),Qn.x*=-1,Qn.y*=-1,Qn.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Qn.y*=-1,Qn.z*=-1),u.material.uniforms.envMap.value=L,u.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Xp.makeRotationFromEuler(Qn)),u.material.toneMapped=rt.getTransfer(L.colorSpace)!==ht,(h!==L||d!==L.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=L,d=L.version,f=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):L&&L.isTexture&&(l===void 0&&(l=new at(new sn(2,2),new Ft({name:"BackgroundMaterial",uniforms:Ji(fn.background.uniforms),vertexShader:fn.background.vertexShader,fragmentShader:fn.background.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=L,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=rt.getTransfer(L.colorSpace)!==ht,L.matrixAutoUpdate===!0&&L.updateMatrix(),l.material.uniforms.uvTransform.value.copy(L.matrix),(h!==L||d!==L.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=L,d=L.version,f=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,S){M.getRGB(hr,th(i)),n.buffers.color.setClear(hr.r,hr.g,hr.b,S,a)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,S=1){o.set(M),c=S,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(o,c)},render:m,addToRenderList:x,dispose:y}}function Yp(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(b,E,P,O,W){let G=!1;const I=h(O,P,E);r!==I&&(r=I,l(r.object)),G=f(b,O,P,W),G&&g(b,O,P,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,S(b,E,P,O),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function u(b){return i.deleteVertexArray(b)}function h(b,E,P){const O=P.wireframe===!0;let W=n[b.id];W===void 0&&(W={},n[b.id]=W);let G=W[E.id];G===void 0&&(G={},W[E.id]=G);let I=G[O];return I===void 0&&(I=d(c()),G[O]=I),I}function d(b){const E=[],P=[],O=[];for(let W=0;W<t;W++)E[W]=0,P[W]=0,O[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:P,attributeDivisors:O,object:b,attributes:{},index:null}}function f(b,E,P,O){const W=r.attributes,G=E.attributes;let I=0;const V=P.getAttributes();for(const B in V)if(V[B].location>=0){const ne=W[B];let _e=G[B];if(_e===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(_e=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(_e=b.instanceColor)),ne===void 0||ne.attribute!==_e||_e&&ne.data!==_e.data)return!0;I++}return r.attributesNum!==I||r.index!==O}function g(b,E,P,O){const W={},G=E.attributes;let I=0;const V=P.getAttributes();for(const B in V)if(V[B].location>=0){let ne=G[B];ne===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(ne=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(ne=b.instanceColor));const _e={};_e.attribute=ne,ne&&ne.data&&(_e.data=ne.data),W[B]=_e,I++}r.attributes=W,r.attributesNum=I,r.index=O}function m(){const b=r.newAttributes;for(let E=0,P=b.length;E<P;E++)b[E]=0}function x(b){p(b,0)}function p(b,E){const P=r.newAttributes,O=r.enabledAttributes,W=r.attributeDivisors;P[b]=1,O[b]===0&&(i.enableVertexAttribArray(b),O[b]=1),W[b]!==E&&(i.vertexAttribDivisor(b,E),W[b]=E)}function y(){const b=r.newAttributes,E=r.enabledAttributes;for(let P=0,O=E.length;P<O;P++)E[P]!==b[P]&&(i.disableVertexAttribArray(P),E[P]=0)}function M(b,E,P,O,W,G,I){I===!0?i.vertexAttribIPointer(b,E,P,W,G):i.vertexAttribPointer(b,E,P,O,W,G)}function S(b,E,P,O){m();const W=O.attributes,G=P.getAttributes(),I=E.defaultAttributeValues;for(const V in G){const B=G[V];if(B.location>=0){let $=W[V];if($===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&($=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&($=b.instanceColor)),$!==void 0){const ne=$.normalized,_e=$.itemSize,Be=e.get($);if(Be===void 0)continue;const Ge=Be.buffer,Fe=Be.type,Ve=Be.bytesPerElement,J=Fe===i.INT||Fe===i.UNSIGNED_INT||$.gpuType===wo;if($.isInterleavedBufferAttribute){const j=$.data,Me=j.stride,Le=$.offset;if(j.isInstancedInterleavedBuffer){for(let Se=0;Se<B.locationSize;Se++)p(B.location+Se,j.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Se=0;Se<B.locationSize;Se++)x(B.location+Se);i.bindBuffer(i.ARRAY_BUFFER,Ge);for(let Se=0;Se<B.locationSize;Se++)M(B.location+Se,_e/B.locationSize,Fe,ne,Me*Ve,(Le+_e/B.locationSize*Se)*Ve,J)}else{if($.isInstancedBufferAttribute){for(let j=0;j<B.locationSize;j++)p(B.location+j,$.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let j=0;j<B.locationSize;j++)x(B.location+j);i.bindBuffer(i.ARRAY_BUFFER,Ge);for(let j=0;j<B.locationSize;j++)M(B.location+j,_e/B.locationSize,Fe,ne,_e*Ve,_e/B.locationSize*j*Ve,J)}}else if(I!==void 0){const ne=I[V];if(ne!==void 0)switch(ne.length){case 2:i.vertexAttrib2fv(B.location,ne);break;case 3:i.vertexAttrib3fv(B.location,ne);break;case 4:i.vertexAttrib4fv(B.location,ne);break;default:i.vertexAttrib1fv(B.location,ne)}}}}y()}function L(){U();for(const b in n){const E=n[b];for(const P in E){const O=E[P];for(const W in O)u(O[W].object),delete O[W];delete E[P]}delete n[b]}}function T(b){if(n[b.id]===void 0)return;const E=n[b.id];for(const P in E){const O=E[P];for(const W in O)u(O[W].object),delete O[W];delete E[P]}delete n[b.id]}function C(b){for(const E in n){const P=n[E];if(P[b.id]===void 0)continue;const O=P[b.id];for(const W in O)u(O[W].object),delete O[W];delete P[b.id]}}function U(){w(),a=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:w,dispose:L,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:m,enableAttribute:x,disableUnusedAttributes:y}}function $p(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function a(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function o(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];t.update(f,n,1)}function c(l,u,h,d){if(h===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)a(l[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,h);let g=0;for(let m=0;m<h;m++)g+=u[m]*d[m];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Kp(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==hn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const U=C===es&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==xn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==dn&&!U)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(Ye("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:m,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:S,vertexTextures:L,maxSamples:T}}function Zp(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new ri,o=new Je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){const g=h.clippingPlanes,m=h.clipIntersection,x=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!x)r?u(null):l();else{const y=r?0:n,M=y*4;let S=p.clippingState||null;c.value=S,S=u(g,d,M,f);for(let L=0;L!==M;++L)S[L]=t[L];p.clippingState=S,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){const m=h!==null?h.length:0;let x=null;if(m!==0){if(x=c.value,g!==!0||x===null){const p=f+m*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(x===null||x.length<p)&&(x=new Float32Array(p));for(let M=0,S=f;M!==m;++M,S+=4)a.copy(h[M]).applyMatrix4(y,o),a.normal.toArray(x,S),x[S+3]=a.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,x}}function jp(i){let e=new WeakMap;function t(a,o){return o===La?a.mapping=Ki:o===Da&&(a.mapping=Zi),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===La||o===Da)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new vf(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const kn=4,Jc=[.125,.215,.35,.446,.526,.582],oi=20,Jp=256,fs=new gh,Qc=new ke;let ha=null,ua=0,fa=0,da=!1;const Qp=new z;class el{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=Qp}=r;ha=this._renderer.getRenderTarget(),ua=this._renderer.getActiveCubeFace(),fa=this._renderer.getActiveMipmapLevel(),da=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=il(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(ha,ua,fa),this._renderer.xr.enabled=da,e.scissorTest=!1,Ni(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ki||e.mapping===Zi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ha=this._renderer.getRenderTarget(),ua=this._renderer.getActiveCubeFace(),fa=this._renderer.getActiveMipmapLevel(),da=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Wt,minFilter:Wt,generateMipmaps:!1,type:es,format:hn,colorSpace:ji,depthBuffer:!1},s=tl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tl(e,t,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=em(r)),this._blurMaterial=nm(r,e,t),this._ggxMaterial=tm(r,e,t)}return s}_compileMaterial(e){const t=new at(new ot,e);this._renderer.compile(t,fs)}_sceneToCubeUV(e,t,n,s,r){const c=new en(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Qc),h.toneMapping=Vn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new at(new Ln,new Nt({name:"PMREM.Background",side:Ot,depthWrite:!1,depthTest:!1})));const m=this._backgroundBox,x=m.material;let p=!1;const y=e.background;y?y.isColor&&(x.color.copy(y),e.background=null,p=!0):(x.color.copy(Qc),p=!0);for(let M=0;M<6;M++){const S=M%3;S===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[M],r.y,r.z)):S===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[M]));const L=this._cubeSize;Ni(s,S*L,M>2?L:0,L,L),h.setRenderTarget(s),p&&h.render(m,c),h.render(e,c)}h.toneMapping=f,h.autoClear=d,e.background=y}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Ki||e.mapping===Zi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=il()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nl());const r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;const o=r.uniforms;o.envMap.value=e;const c=this._cubeSize;Ni(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,fs)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){const s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const c=a.uniforms,l=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),h=Math.sqrt(l*l-u*u),d=.05+l*.95,f=h*d,{_lodMax:g}=this,m=this._sizeLods[n],x=3*m*(n>g-kn?n-g+kn:0),p=4*(this._cubeSize-m);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=g-t,Ni(r,x,p,3*m,2*m),s.setRenderTarget(r),s.render(o,fs),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=g-n,Ni(e,x,p,3*m,2*m),s.setRenderTarget(e),s.render(o,fs)}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Mt("blur direction must be either latitudinal or longitudinal!");const u=3,h=this._lodMeshes[s];h.material=l;const d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*oi-1),m=r/g,x=isFinite(r)?1+Math.floor(u*m):oi;x>oi&&Ye(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${oi}`);const p=[];let y=0;for(let C=0;C<oi;++C){const U=C/m,w=Math.exp(-U*U/2);p.push(w),C===0?y+=w:C<x&&(y+=2*w)}for(let C=0;C<p.length;C++)p[C]=p[C]/y;d.envMap.value=e.texture,d.samples.value=x,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-n;const S=this._sizeLods[s],L=3*S*(s>M-kn?s-M+kn:0),T=4*(this._cubeSize-S);Ni(t,L,T,3*S,2*S),c.setRenderTarget(t),c.render(h,fs)}}function em(i){const e=[],t=[],n=[];let s=i;const r=i-kn+1+Jc.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let c=1/o;a>i-kn?c=Jc[a-i+kn-1]:a===0&&(c=0),t.push(c);const l=1/(o-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,m=3,x=2,p=1,y=new Float32Array(m*g*f),M=new Float32Array(x*g*f),S=new Float32Array(p*g*f);for(let T=0;T<f;T++){const C=T%3*2/3-1,U=T>2?0:-1,w=[C,U,0,C+2/3,U,0,C+2/3,U+1,0,C,U,0,C+2/3,U+1,0,C,U+1,0];y.set(w,m*g*T),M.set(d,x*g*T);const b=[T,T,T,T,T,T];S.set(b,p*g*T)}const L=new ot;L.setAttribute("position",new Xt(y,m)),L.setAttribute("uv",new Xt(M,x)),L.setAttribute("faceIndex",new Xt(S,p)),n.push(new at(L,null)),s>kn&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function tl(i,e,t){const n=new di(i,e,t);return n.texture.mapping=Cr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ni(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function tm(i,e,t){return new Ft({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Jp,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Lr(),fragmentShader:`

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
		`,blending:An,depthTest:!1,depthWrite:!1})}function nm(i,e,t){const n=new Float32Array(oi),s=new z(0,1,0);return new Ft({name:"SphericalGaussianBlur",defines:{n:oi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Lr(),fragmentShader:`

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
		`,blending:An,depthTest:!1,depthWrite:!1})}function nl(){return new Ft({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lr(),fragmentShader:`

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
		`,blending:An,depthTest:!1,depthWrite:!1})}function il(){return new Ft({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:An,depthTest:!1,depthWrite:!1})}function Lr(){return`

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
	`}function im(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===La||c===Da,u=c===Ki||c===Zi;if(l||u){let h=e.get(o);const d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new el(i)),h=l?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const f=o.image;return l&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new el(i)),h=l?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let c=0;const l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function sm(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Ts("WebGLRenderer: "+n+" extension not supported."),s}}}function rm(i,e,t,n){const s={},r=new WeakMap;function a(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(h,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function c(h){const d=h.attributes;for(const f in d)e.update(d[f],i.ARRAY_BUFFER)}function l(h){const d=[],f=h.index,g=h.attributes.position;let m=0;if(f!==null){const y=f.array;m=f.version;for(let M=0,S=y.length;M<S;M+=3){const L=y[M+0],T=y[M+1],C=y[M+2];d.push(L,T,T,C,C,L)}}else if(g!==void 0){const y=g.array;m=g.version;for(let M=0,S=y.length/3-1;M<S;M+=3){const L=M+0,T=M+1,C=M+2;d.push(L,T,T,C,C,L)}}else return;const x=new(Kl(d)?eh:Ql)(d,1);x.version=m;const p=r.get(h);p&&e.remove(p),r.set(h,x)}function u(h){const d=r.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&l(h)}else l(h);return r.get(h)}return{get:o,update:c,getWireframeAttribute:u}}function am(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*a),t.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*a,g),t.update(f,n,g))}function u(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let x=0;for(let p=0;p<g;p++)x+=f[p];t.update(x,n,1)}function h(d,f,g,m){if(g===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<d.length;p++)l(d[p]/a,f[p],m[p]);else{x.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,m,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*m[y];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function om(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Mt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function cm(i,e,t){const n=new WeakMap,s=new yt;function r(a,o,c){const l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(o);if(d===void 0||d.count!==h){let b=function(){U.dispose(),n.delete(o),o.removeEventListener("dispose",b)};var f=b;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let S=0;g===!0&&(S=1),m===!0&&(S=2),x===!0&&(S=3);let L=o.attributes.position.count*S,T=1;L>e.maxTextureSize&&(T=Math.ceil(L/e.maxTextureSize),L=e.maxTextureSize);const C=new Float32Array(L*T*4*h),U=new Zl(C,L,T,h);U.type=dn,U.needsUpdate=!0;const w=S*4;for(let E=0;E<h;E++){const P=p[E],O=y[E],W=M[E],G=L*T*4*E;for(let I=0;I<P.count;I++){const V=I*w;g===!0&&(s.fromBufferAttribute(P,I),C[G+V+0]=s.x,C[G+V+1]=s.y,C[G+V+2]=s.z,C[G+V+3]=0),m===!0&&(s.fromBufferAttribute(O,I),C[G+V+4]=s.x,C[G+V+5]=s.y,C[G+V+6]=s.z,C[G+V+7]=0),x===!0&&(s.fromBufferAttribute(W,I),C[G+V+8]=s.x,C[G+V+9]=s.y,C[G+V+10]=s.z,C[G+V+11]=W.itemSize===4?s.w:1)}}d={count:h,texture:U,size:new ye(L,T)},n.set(o,d),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let x=0;x<l.length;x++)g+=l[x];const m=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function lm(i,e,t,n){let s=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return h}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}const _h=new Pt,sl=new sh(1,1),bh=new Zl,Mh=new ef,yh=new ih,rl=[],al=[],ol=new Float32Array(16),cl=new Float32Array(9),ll=new Float32Array(4);function ns(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=rl[s];if(r===void 0&&(r=new Float32Array(s),rl[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function At(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Rt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Dr(i,e){let t=al[e];t===void 0&&(t=new Int32Array(e),al[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function hm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function um(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2fv(this.addr,e),Rt(t,e)}}function fm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(At(t,e))return;i.uniform3fv(this.addr,e),Rt(t,e)}}function dm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4fv(this.addr,e),Rt(t,e)}}function pm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Rt(t,e)}else{if(At(t,n))return;ll.set(n),i.uniformMatrix2fv(this.addr,!1,ll),Rt(t,n)}}function mm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Rt(t,e)}else{if(At(t,n))return;cl.set(n),i.uniformMatrix3fv(this.addr,!1,cl),Rt(t,n)}}function xm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Rt(t,e)}else{if(At(t,n))return;ol.set(n),i.uniformMatrix4fv(this.addr,!1,ol),Rt(t,n)}}function gm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function vm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2iv(this.addr,e),Rt(t,e)}}function _m(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;i.uniform3iv(this.addr,e),Rt(t,e)}}function bm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4iv(this.addr,e),Rt(t,e)}}function Mm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ym(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2uiv(this.addr,e),Rt(t,e)}}function Sm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;i.uniform3uiv(this.addr,e),Rt(t,e)}}function wm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4uiv(this.addr,e),Rt(t,e)}}function Em(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(sl.compareFunction=$l,r=sl):r=_h,t.setTexture2D(e||r,s)}function Tm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Mh,s)}function Am(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||yh,s)}function Rm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||bh,s)}function Cm(i){switch(i){case 5126:return hm;case 35664:return um;case 35665:return fm;case 35666:return dm;case 35674:return pm;case 35675:return mm;case 35676:return xm;case 5124:case 35670:return gm;case 35667:case 35671:return vm;case 35668:case 35672:return _m;case 35669:case 35673:return bm;case 5125:return Mm;case 36294:return ym;case 36295:return Sm;case 36296:return wm;case 35678:case 36198:case 36298:case 36306:case 35682:return Em;case 35679:case 36299:case 36307:return Tm;case 35680:case 36300:case 36308:case 36293:return Am;case 36289:case 36303:case 36311:case 36292:return Rm}}function Pm(i,e){i.uniform1fv(this.addr,e)}function Lm(i,e){const t=ns(e,this.size,2);i.uniform2fv(this.addr,t)}function Dm(i,e){const t=ns(e,this.size,3);i.uniform3fv(this.addr,t)}function Im(i,e){const t=ns(e,this.size,4);i.uniform4fv(this.addr,t)}function Um(i,e){const t=ns(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Nm(i,e){const t=ns(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Fm(i,e){const t=ns(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Om(i,e){i.uniform1iv(this.addr,e)}function Bm(i,e){i.uniform2iv(this.addr,e)}function zm(i,e){i.uniform3iv(this.addr,e)}function km(i,e){i.uniform4iv(this.addr,e)}function Vm(i,e){i.uniform1uiv(this.addr,e)}function Gm(i,e){i.uniform2uiv(this.addr,e)}function Hm(i,e){i.uniform3uiv(this.addr,e)}function Wm(i,e){i.uniform4uiv(this.addr,e)}function Xm(i,e,t){const n=this.cache,s=e.length,r=Dr(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Rt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||_h,r[a])}function qm(i,e,t){const n=this.cache,s=e.length,r=Dr(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Rt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Mh,r[a])}function Ym(i,e,t){const n=this.cache,s=e.length,r=Dr(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Rt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||yh,r[a])}function $m(i,e,t){const n=this.cache,s=e.length,r=Dr(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Rt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||bh,r[a])}function Km(i){switch(i){case 5126:return Pm;case 35664:return Lm;case 35665:return Dm;case 35666:return Im;case 35674:return Um;case 35675:return Nm;case 35676:return Fm;case 5124:case 35670:return Om;case 35667:case 35671:return Bm;case 35668:case 35672:return zm;case 35669:case 35673:return km;case 5125:return Vm;case 36294:return Gm;case 36295:return Hm;case 36296:return Wm;case 35678:case 36198:case 36298:case 36306:case 35682:return Xm;case 35679:case 36299:case 36307:return qm;case 35680:case 36300:case 36308:case 36293:return Ym;case 36289:case 36303:case 36311:case 36292:return $m}}class Zm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Cm(t.type)}}class jm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Km(t.type)}}class Jm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const pa=/(\w+)(\])?(\[|\.)?/g;function hl(i,e){i.seq.push(e),i.map[e.id]=e}function Qm(i,e,t){const n=i.name,s=n.length;for(pa.lastIndex=0;;){const r=pa.exec(n),a=pa.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){hl(t,l===void 0?new Zm(o,i,e):new jm(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new Jm(o),hl(t,h)),t=h}}}class gr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Qm(r,a,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function ul(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const ex=37297;let tx=0;function nx(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const fl=new Je;function ix(i){rt._getMatrix(fl,rt.workingColorSpace,i);const e=`mat3( ${fl.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(i)){case br:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function dl(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+nx(i.getShaderSource(e),o)}else return r}function sx(i,e){const t=ix(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function rx(i,e){let t;switch(e){case du:t="Linear";break;case pu:t="Reinhard";break;case mu:t="Cineon";break;case kl:t="ACESFilmic";break;case gu:t="AgX";break;case vu:t="Neutral";break;case xu:t="Custom";break;default:Ye("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ur=new z;function ax(){rt.getLuminanceCoefficients(ur);const i=ur.x.toFixed(4),e=ur.y.toFixed(4),t=ur.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ox(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ms).join(`
`)}function cx(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function lx(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ms(i){return i!==""}function pl(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ml(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const hx=/^[ \t]*#include +<([\w\d./]+)>/gm;function po(i){return i.replace(hx,fx)}const ux=new Map;function fx(i,e){let t=Qe[e];if(t===void 0){const n=ux.get(e);if(n!==void 0)t=Qe[n],Ye('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return po(t)}const dx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xl(i){return i.replace(dx,px)}function px(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gl(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function mx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Bl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===zl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===wn&&(e="SHADOWMAP_TYPE_VSM"),e}function xx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ki:case Zi:e="ENVMAP_TYPE_CUBE";break;case Cr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function gx(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Zi:e="ENVMAP_MODE_REFRACTION";break}return e}function vx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case So:e="ENVMAP_BLENDING_MULTIPLY";break;case uu:e="ENVMAP_BLENDING_MIX";break;case fu:e="ENVMAP_BLENDING_ADD";break}return e}function _x(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function bx(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=mx(t),l=xx(t),u=gx(t),h=vx(t),d=_x(t),f=ox(t),g=cx(r),m=s.createProgram();let x,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ms).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ms).join(`
`),p.length>0&&(p+=`
`)):(x=[gl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ms).join(`
`),p=[gl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vn?"#define TONE_MAPPING":"",t.toneMapping!==Vn?Qe.tonemapping_pars_fragment:"",t.toneMapping!==Vn?rx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,sx("linearToOutputTexel",t.outputColorSpace),ax(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ms).join(`
`)),a=po(a),a=pl(a,t),a=ml(a,t),o=po(o),o=pl(o,t),o=ml(o,t),a=xl(a),o=xl(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===dc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===dc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=y+x+a,S=y+p+o,L=ul(s,s.VERTEX_SHADER,M),T=ul(s,s.FRAGMENT_SHADER,S);s.attachShader(m,L),s.attachShader(m,T),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function C(E){if(i.debug.checkShaderErrors){const P=s.getProgramInfoLog(m)||"",O=s.getShaderInfoLog(L)||"",W=s.getShaderInfoLog(T)||"",G=P.trim(),I=O.trim(),V=W.trim();let B=!0,$=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,L,T);else{const ne=dl(s,L,"vertex"),_e=dl(s,T,"fragment");Mt("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+G+`
`+ne+`
`+_e)}else G!==""?Ye("WebGLProgram: Program Info Log:",G):(I===""||V==="")&&($=!1);$&&(E.diagnostics={runnable:B,programLog:G,vertexShader:{log:I,prefix:x},fragmentShader:{log:V,prefix:p}})}s.deleteShader(L),s.deleteShader(T),U=new gr(s,m),w=lx(s,m)}let U;this.getUniforms=function(){return U===void 0&&C(this),U};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(m,ex)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=tx++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=L,this.fragmentShader=T,this}let Mx=0;class yx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Sx(e),t.set(e,n)),n}}class Sx{constructor(e){this.id=Mx++,this.code=e,this.usedTimes=0}}function wx(i,e,t,n,s,r,a){const o=new jl,c=new yx,l=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(w){return l.add(w),w===0?"uv":`uv${w}`}function x(w,b,E,P,O){const W=P.fog,G=O.geometry,I=w.isMeshStandardMaterial?P.environment:null,V=(w.isMeshStandardMaterial?t:e).get(w.envMap||I),B=V&&V.mapping===Cr?V.image.height:null,$=g[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&Ye("WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const ne=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,_e=ne!==void 0?ne.length:0;let Be=0;G.morphAttributes.position!==void 0&&(Be=1),G.morphAttributes.normal!==void 0&&(Be=2),G.morphAttributes.color!==void 0&&(Be=3);let Ge,Fe,Ve,J;if($){const ct=fn[$];Ge=ct.vertexShader,Fe=ct.fragmentShader}else Ge=w.vertexShader,Fe=w.fragmentShader,c.update(w),Ve=c.getVertexShaderID(w),J=c.getFragmentShaderID(w);const j=i.getRenderTarget(),Me=i.state.buffers.depth.getReversed(),Le=O.isInstancedMesh===!0,Se=O.isBatchedMesh===!0,$e=!!w.map,it=!!w.matcap,Oe=!!V,ce=!!w.aoMap,R=!!w.lightMap,re=!!w.bumpMap,fe=!!w.normalMap,xe=!!w.displacementMap,ue=!!w.emissiveMap,Te=!!w.metalnessMap,me=!!w.roughnessMap,Ee=w.anisotropy>0,_=w.clearcoat>0,v=w.dispersion>0,D=w.iridescence>0,N=w.sheen>0,X=w.transmission>0,k=Ee&&!!w.anisotropyMap,oe=_&&!!w.clearcoatMap,H=_&&!!w.clearcoatNormalMap,Q=_&&!!w.clearcoatRoughnessMap,se=D&&!!w.iridescenceMap,te=D&&!!w.iridescenceThicknessMap,he=N&&!!w.sheenColorMap,Ne=N&&!!w.sheenRoughnessMap,De=!!w.specularMap,ee=!!w.specularColorMap,Re=!!w.specularIntensityMap,F=X&&!!w.transmissionMap,de=X&&!!w.thicknessMap,ge=!!w.gradientMap,be=!!w.alphaMap,pe=w.alphaTest>0,ae=!!w.alphaHash,Ie=!!w.extensions;let Ze=Vn;w.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ze=i.toneMapping);const pt={shaderID:$,shaderType:w.type,shaderName:w.name,vertexShader:Ge,fragmentShader:Fe,defines:w.defines,customVertexShaderID:Ve,customFragmentShaderID:J,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Se,batchingColor:Se&&O._colorsTexture!==null,instancing:Le,instancingColor:Le&&O.instanceColor!==null,instancingMorph:Le&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ji,alphaToCoverage:!!w.alphaToCoverage,map:$e,matcap:it,envMap:Oe,envMapMode:Oe&&V.mapping,envMapCubeUVHeight:B,aoMap:ce,lightMap:R,bumpMap:re,normalMap:fe,displacementMap:d&&xe,emissiveMap:ue,normalMapObjectSpace:fe&&w.normalMapType===yu,normalMapTangentSpace:fe&&w.normalMapType===Do,metalnessMap:Te,roughnessMap:me,anisotropy:Ee,anisotropyMap:k,clearcoat:_,clearcoatMap:oe,clearcoatNormalMap:H,clearcoatRoughnessMap:Q,dispersion:v,iridescence:D,iridescenceMap:se,iridescenceThicknessMap:te,sheen:N,sheenColorMap:he,sheenRoughnessMap:Ne,specularMap:De,specularColorMap:ee,specularIntensityMap:Re,transmission:X,transmissionMap:F,thicknessMap:de,gradientMap:ge,opaque:w.transparent===!1&&w.blending===Hi&&w.alphaToCoverage===!1,alphaMap:be,alphaTest:pe,alphaHash:ae,combine:w.combine,mapUv:$e&&m(w.map.channel),aoMapUv:ce&&m(w.aoMap.channel),lightMapUv:R&&m(w.lightMap.channel),bumpMapUv:re&&m(w.bumpMap.channel),normalMapUv:fe&&m(w.normalMap.channel),displacementMapUv:xe&&m(w.displacementMap.channel),emissiveMapUv:ue&&m(w.emissiveMap.channel),metalnessMapUv:Te&&m(w.metalnessMap.channel),roughnessMapUv:me&&m(w.roughnessMap.channel),anisotropyMapUv:k&&m(w.anisotropyMap.channel),clearcoatMapUv:oe&&m(w.clearcoatMap.channel),clearcoatNormalMapUv:H&&m(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&m(w.clearcoatRoughnessMap.channel),iridescenceMapUv:se&&m(w.iridescenceMap.channel),iridescenceThicknessMapUv:te&&m(w.iridescenceThicknessMap.channel),sheenColorMapUv:he&&m(w.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&m(w.sheenRoughnessMap.channel),specularMapUv:De&&m(w.specularMap.channel),specularColorMapUv:ee&&m(w.specularColorMap.channel),specularIntensityMapUv:Re&&m(w.specularIntensityMap.channel),transmissionMapUv:F&&m(w.transmissionMap.channel),thicknessMapUv:de&&m(w.thicknessMap.channel),alphaMapUv:be&&m(w.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(fe||Ee),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!G.attributes.uv&&($e||be),fog:!!W,useFog:w.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Me,skinning:O.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:Be,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ze,decodeVideoTexture:$e&&w.map.isVideoTexture===!0&&rt.getTransfer(w.map.colorSpace)===ht,decodeVideoTextureEmissive:ue&&w.emissiveMap.isVideoTexture===!0&&rt.getTransfer(w.emissiveMap.colorSpace)===ht,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===ut,flipSided:w.side===Ot,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ie&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&w.extensions.multiDraw===!0||Se)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return pt.vertexUv1s=l.has(1),pt.vertexUv2s=l.has(2),pt.vertexUv3s=l.has(3),l.clear(),pt}function p(w){const b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(const E in w.defines)b.push(E),b.push(w.defines[E]);return w.isRawShaderMaterial===!1&&(y(b,w),M(b,w),b.push(i.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function y(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function M(w,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),b.gradientMap&&o.enable(22),w.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),w.push(o.mask)}function S(w){const b=g[w.type];let E;if(b){const P=fn[b];E=pf.clone(P.uniforms)}else E=w.uniforms;return E}function L(w,b){let E;for(let P=0,O=u.length;P<O;P++){const W=u[P];if(W.cacheKey===b){E=W,++E.usedTimes;break}}return E===void 0&&(E=new bx(i,b,w,r),u.push(E)),E}function T(w){if(--w.usedTimes===0){const b=u.indexOf(w);u[b]=u[u.length-1],u.pop(),w.destroy()}}function C(w){c.remove(w)}function U(){c.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:S,acquireProgram:L,releaseProgram:T,releaseShaderCache:C,programs:u,dispose:U}}function Ex(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Tx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function vl(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function _l(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h,d,f,g,m,x){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:m,group:x},i[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=m,p.group=x),e++,p}function o(h,d,f,g,m,x){const p=a(h,d,f,g,m,x);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(h,d,f,g,m,x){const p=a(h,d,f,g,m,x);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,d){t.length>1&&t.sort(h||Tx),n.length>1&&n.sort(d||vl),s.length>1&&s.sort(d||vl)}function u(){for(let h=e,d=i.length;h<d;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:u,sort:l}}function Ax(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new _l,i.set(n,[a])):s>=r.length?(a=new _l,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Rx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new ke};break;case"SpotLight":t={position:new z,direction:new z,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function Cx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Px=0;function Lx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Dx(i){const e=new Rx,t=Cx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new z);const s=new z,r=new ft,a=new ft;function o(l){let u=0,h=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,g=0,m=0,x=0,p=0,y=0,M=0,S=0,L=0,T=0,C=0;l.sort(Lx);for(let w=0,b=l.length;w<b;w++){const E=l[w],P=E.color,O=E.intensity,W=E.distance,G=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)u+=P.r*O,h+=P.g*O,d+=P.b*O;else if(E.isLightProbe){for(let I=0;I<9;I++)n.probe[I].addScaledVector(E.sh.coefficients[I],O);C++}else if(E.isDirectionalLight){const I=e.get(E);if(I.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const V=E.shadow,B=t.get(E);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize=V.mapSize,n.directionalShadow[f]=B,n.directionalShadowMap[f]=G,n.directionalShadowMatrix[f]=E.shadow.matrix,y++}n.directional[f]=I,f++}else if(E.isSpotLight){const I=e.get(E);I.position.setFromMatrixPosition(E.matrixWorld),I.color.copy(P).multiplyScalar(O),I.distance=W,I.coneCos=Math.cos(E.angle),I.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),I.decay=E.decay,n.spot[m]=I;const V=E.shadow;if(E.map&&(n.spotLightMap[L]=E.map,L++,V.updateMatrices(E),E.castShadow&&T++),n.spotLightMatrix[m]=V.matrix,E.castShadow){const B=t.get(E);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize=V.mapSize,n.spotShadow[m]=B,n.spotShadowMap[m]=G,S++}m++}else if(E.isRectAreaLight){const I=e.get(E);I.color.copy(P).multiplyScalar(O),I.halfWidth.set(E.width*.5,0,0),I.halfHeight.set(0,E.height*.5,0),n.rectArea[x]=I,x++}else if(E.isPointLight){const I=e.get(E);if(I.color.copy(E.color).multiplyScalar(E.intensity),I.distance=E.distance,I.decay=E.decay,E.castShadow){const V=E.shadow,B=t.get(E);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize=V.mapSize,B.shadowCameraNear=V.camera.near,B.shadowCameraFar=V.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=E.shadow.matrix,M++}n.point[g]=I,g++}else if(E.isHemisphereLight){const I=e.get(E);I.skyColor.copy(E.color).multiplyScalar(O),I.groundColor.copy(E.groundColor).multiplyScalar(O),n.hemi[p]=I,p++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const U=n.hash;(U.directionalLength!==f||U.pointLength!==g||U.spotLength!==m||U.rectAreaLength!==x||U.hemiLength!==p||U.numDirectionalShadows!==y||U.numPointShadows!==M||U.numSpotShadows!==S||U.numSpotMaps!==L||U.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=m,n.rectArea.length=x,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=S+L-T,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,U.directionalLength=f,U.pointLength=g,U.spotLength=m,U.rectAreaLength=x,U.hemiLength=p,U.numDirectionalShadows=y,U.numPointShadows=M,U.numSpotShadows=S,U.numSpotMaps=L,U.numLightProbes=C,n.version=Px++)}function c(l,u){let h=0,d=0,f=0,g=0,m=0;const x=u.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){const M=l[p];if(M.isDirectionalLight){const S=n.directional[h];S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(x),h++}else if(M.isSpotLight){const S=n.spot[f];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(x),S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(x),f++}else if(M.isRectAreaLight){const S=n.rectArea[g];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(x),a.identity(),r.copy(M.matrixWorld),r.premultiply(x),a.extractRotation(r),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){const S=n.point[d];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(x),d++}else if(M.isHemisphereLight){const S=n.hemi[m];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(x),m++}}}return{setup:o,setupView:c,state:n}}function bl(i){const e=new Dx(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Ix(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new bl(i),e.set(s,[o])):r>=a.length?(o=new bl(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Ux=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nx=`uniform sampler2D shadow_pass;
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
}`;function Fx(i,e,t){let n=new zo;const s=new ye,r=new ye,a=new yt,o=new rd({depthPacking:Mu}),c=new ad,l={},u=t.maxTextureSize,h={[Hn]:Ot,[Ot]:Hn,[ut]:ut},d=new Ft({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:Ux,fragmentShader:Nx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new ot;g.setAttribute("position",new Xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const m=new at(g,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bl;let p=this.type;this.render=function(T,C,U){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||T.length===0)return;const w=i.getRenderTarget(),b=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),P=i.state;P.setBlending(An),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const O=p!==wn&&this.type===wn,W=p===wn&&this.type!==wn;for(let G=0,I=T.length;G<I;G++){const V=T[G],B=V.shadow;if(B===void 0){Ye("WebGLShadowMap:",V,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const $=B.getFrameExtents();if(s.multiply($),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/$.x),s.x=r.x*$.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/$.y),s.y=r.y*$.y,B.mapSize.y=r.y)),B.map===null||O===!0||W===!0){const _e=this.type!==wn?{minFilter:jt,magFilter:jt}:{};B.map!==null&&B.map.dispose(),B.map=new di(s.x,s.y,_e),B.map.texture.name=V.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();const ne=B.getViewportCount();for(let _e=0;_e<ne;_e++){const Be=B.getViewport(_e);a.set(r.x*Be.x,r.y*Be.y,r.x*Be.z,r.y*Be.w),P.viewport(a),B.updateMatrices(V,_e),n=B.getFrustum(),S(C,U,B.camera,V,this.type)}B.isPointLightShadow!==!0&&this.type===wn&&y(B,U),B.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(w,b,E)};function y(T,C){const U=e.update(m);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new di(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(C,null,U,d,m,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(C,null,U,f,m,null)}function M(T,C,U,w){let b=null;const E=U.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(E!==void 0)b=E;else if(b=U.isPointLight===!0?c:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const P=b.uuid,O=C.uuid;let W=l[P];W===void 0&&(W={},l[P]=W);let G=W[O];G===void 0&&(G=b.clone(),W[O]=G,C.addEventListener("dispose",L)),b=G}if(b.visible=C.visible,b.wireframe=C.wireframe,w===wn?b.side=C.shadowSide!==null?C.shadowSide:C.side:b.side=C.shadowSide!==null?C.shadowSide:h[C.side],b.alphaMap=C.alphaMap,b.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,b.map=C.map,b.clipShadows=C.clipShadows,b.clippingPlanes=C.clippingPlanes,b.clipIntersection=C.clipIntersection,b.displacementMap=C.displacementMap,b.displacementScale=C.displacementScale,b.displacementBias=C.displacementBias,b.wireframeLinewidth=C.wireframeLinewidth,b.linewidth=C.linewidth,U.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const P=i.properties.get(b);P.light=U}return b}function S(T,C,U,w,b){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===wn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,T.matrixWorld);const O=e.update(T),W=T.material;if(Array.isArray(W)){const G=O.groups;for(let I=0,V=G.length;I<V;I++){const B=G[I],$=W[B.materialIndex];if($&&$.visible){const ne=M(T,$,w,b);T.onBeforeShadow(i,T,C,U,O,ne,B),i.renderBufferDirect(U,null,O,ne,T,B),T.onAfterShadow(i,T,C,U,O,ne,B)}}}else if(W.visible){const G=M(T,W,w,b);T.onBeforeShadow(i,T,C,U,O,G,null),i.renderBufferDirect(U,null,O,G,T,null),T.onAfterShadow(i,T,C,U,O,G,null)}}const P=T.children;for(let O=0,W=P.length;O<W;O++)S(P[O],C,U,w,b)}function L(T){T.target.removeEventListener("dispose",L);for(const U in l){const w=l[U],b=T.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}const Ox={[wa]:Ea,[Ta]:Ca,[Aa]:Pa,[$i]:Ra,[Ea]:wa,[Ca]:Ta,[Pa]:Aa,[Ra]:$i};function Bx(i,e){function t(){let F=!1;const de=new yt;let ge=null;const be=new yt(0,0,0,0);return{setMask:function(pe){ge!==pe&&!F&&(i.colorMask(pe,pe,pe,pe),ge=pe)},setLocked:function(pe){F=pe},setClear:function(pe,ae,Ie,Ze,pt){pt===!0&&(pe*=Ze,ae*=Ze,Ie*=Ze),de.set(pe,ae,Ie,Ze),be.equals(de)===!1&&(i.clearColor(pe,ae,Ie,Ze),be.copy(de))},reset:function(){F=!1,ge=null,be.set(-1,0,0,0)}}}function n(){let F=!1,de=!1,ge=null,be=null,pe=null;return{setReversed:function(ae){if(de!==ae){const Ie=e.get("EXT_clip_control");ae?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),de=ae;const Ze=pe;pe=null,this.setClear(Ze)}},getReversed:function(){return de},setTest:function(ae){ae?j(i.DEPTH_TEST):Me(i.DEPTH_TEST)},setMask:function(ae){ge!==ae&&!F&&(i.depthMask(ae),ge=ae)},setFunc:function(ae){if(de&&(ae=Ox[ae]),be!==ae){switch(ae){case wa:i.depthFunc(i.NEVER);break;case Ea:i.depthFunc(i.ALWAYS);break;case Ta:i.depthFunc(i.LESS);break;case $i:i.depthFunc(i.LEQUAL);break;case Aa:i.depthFunc(i.EQUAL);break;case Ra:i.depthFunc(i.GEQUAL);break;case Ca:i.depthFunc(i.GREATER);break;case Pa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=ae}},setLocked:function(ae){F=ae},setClear:function(ae){pe!==ae&&(de&&(ae=1-ae),i.clearDepth(ae),pe=ae)},reset:function(){F=!1,ge=null,be=null,pe=null,de=!1}}}function s(){let F=!1,de=null,ge=null,be=null,pe=null,ae=null,Ie=null,Ze=null,pt=null;return{setTest:function(ct){F||(ct?j(i.STENCIL_TEST):Me(i.STENCIL_TEST))},setMask:function(ct){de!==ct&&!F&&(i.stencilMask(ct),de=ct)},setFunc:function(ct,un,an){(ge!==ct||be!==un||pe!==an)&&(i.stencilFunc(ct,un,an),ge=ct,be=un,pe=an)},setOp:function(ct,un,an){(ae!==ct||Ie!==un||Ze!==an)&&(i.stencilOp(ct,un,an),ae=ct,Ie=un,Ze=an)},setLocked:function(ct){F=ct},setClear:function(ct){pt!==ct&&(i.clearStencil(ct),pt=ct)},reset:function(){F=!1,de=null,ge=null,be=null,pe=null,ae=null,Ie=null,Ze=null,pt=null}}}const r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap;let u={},h={},d=new WeakMap,f=[],g=null,m=!1,x=null,p=null,y=null,M=null,S=null,L=null,T=null,C=new ke(0,0,0),U=0,w=!1,b=null,E=null,P=null,O=null,W=null;const G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,V=0;const B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(B)[1]),I=V>=1):B.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),I=V>=2);let $=null,ne={};const _e=i.getParameter(i.SCISSOR_BOX),Be=i.getParameter(i.VIEWPORT),Ge=new yt().fromArray(_e),Fe=new yt().fromArray(Be);function Ve(F,de,ge,be){const pe=new Uint8Array(4),ae=i.createTexture();i.bindTexture(F,ae),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ie=0;Ie<ge;Ie++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(de,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,pe):i.texImage2D(de+Ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pe);return ae}const J={};J[i.TEXTURE_2D]=Ve(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=Ve(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=Ve(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=Ve(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(i.DEPTH_TEST),a.setFunc($i),re(!1),fe(cc),j(i.CULL_FACE),ce(An);function j(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function Me(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function Le(F,de){return h[F]!==de?(i.bindFramebuffer(F,de),h[F]=de,F===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=de),F===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=de),!0):!1}function Se(F,de){let ge=f,be=!1;if(F){ge=d.get(de),ge===void 0&&(ge=[],d.set(de,ge));const pe=F.textures;if(ge.length!==pe.length||ge[0]!==i.COLOR_ATTACHMENT0){for(let ae=0,Ie=pe.length;ae<Ie;ae++)ge[ae]=i.COLOR_ATTACHMENT0+ae;ge.length=pe.length,be=!0}}else ge[0]!==i.BACK&&(ge[0]=i.BACK,be=!0);be&&i.drawBuffers(ge)}function $e(F){return g!==F?(i.useProgram(F),g=F,!0):!1}const it={[ai]:i.FUNC_ADD,[$h]:i.FUNC_SUBTRACT,[Kh]:i.FUNC_REVERSE_SUBTRACT};it[Zh]=i.MIN,it[jh]=i.MAX;const Oe={[Jh]:i.ZERO,[Qh]:i.ONE,[eu]:i.SRC_COLOR,[ya]:i.SRC_ALPHA,[au]:i.SRC_ALPHA_SATURATE,[su]:i.DST_COLOR,[nu]:i.DST_ALPHA,[tu]:i.ONE_MINUS_SRC_COLOR,[Sa]:i.ONE_MINUS_SRC_ALPHA,[ru]:i.ONE_MINUS_DST_COLOR,[iu]:i.ONE_MINUS_DST_ALPHA,[ou]:i.CONSTANT_COLOR,[cu]:i.ONE_MINUS_CONSTANT_COLOR,[lu]:i.CONSTANT_ALPHA,[hu]:i.ONE_MINUS_CONSTANT_ALPHA};function ce(F,de,ge,be,pe,ae,Ie,Ze,pt,ct){if(F===An){m===!0&&(Me(i.BLEND),m=!1);return}if(m===!1&&(j(i.BLEND),m=!0),F!==Yh){if(F!==x||ct!==w){if((p!==ai||S!==ai)&&(i.blendEquation(i.FUNC_ADD),p=ai,S=ai),ct)switch(F){case Hi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ma:i.blendFunc(i.ONE,i.ONE);break;case lc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Mt("WebGLState: Invalid blending: ",F);break}else switch(F){case Hi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ma:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case lc:Mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hc:Mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Mt("WebGLState: Invalid blending: ",F);break}y=null,M=null,L=null,T=null,C.set(0,0,0),U=0,x=F,w=ct}return}pe=pe||de,ae=ae||ge,Ie=Ie||be,(de!==p||pe!==S)&&(i.blendEquationSeparate(it[de],it[pe]),p=de,S=pe),(ge!==y||be!==M||ae!==L||Ie!==T)&&(i.blendFuncSeparate(Oe[ge],Oe[be],Oe[ae],Oe[Ie]),y=ge,M=be,L=ae,T=Ie),(Ze.equals(C)===!1||pt!==U)&&(i.blendColor(Ze.r,Ze.g,Ze.b,pt),C.copy(Ze),U=pt),x=F,w=!1}function R(F,de){F.side===ut?Me(i.CULL_FACE):j(i.CULL_FACE);let ge=F.side===Ot;de&&(ge=!ge),re(ge),F.blending===Hi&&F.transparent===!1?ce(An):ce(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);const be=F.stencilWrite;o.setTest(be),be&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ue(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):Me(i.SAMPLE_ALPHA_TO_COVERAGE)}function re(F){b!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),b=F)}function fe(F){F!==Xh?(j(i.CULL_FACE),F!==E&&(F===cc?i.cullFace(i.BACK):F===qh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Me(i.CULL_FACE),E=F}function xe(F){F!==P&&(I&&i.lineWidth(F),P=F)}function ue(F,de,ge){F?(j(i.POLYGON_OFFSET_FILL),(O!==de||W!==ge)&&(i.polygonOffset(de,ge),O=de,W=ge)):Me(i.POLYGON_OFFSET_FILL)}function Te(F){F?j(i.SCISSOR_TEST):Me(i.SCISSOR_TEST)}function me(F){F===void 0&&(F=i.TEXTURE0+G-1),$!==F&&(i.activeTexture(F),$=F)}function Ee(F,de,ge){ge===void 0&&($===null?ge=i.TEXTURE0+G-1:ge=$);let be=ne[ge];be===void 0&&(be={type:void 0,texture:void 0},ne[ge]=be),(be.type!==F||be.texture!==de)&&($!==ge&&(i.activeTexture(ge),$=ge),i.bindTexture(F,de||J[F]),be.type=F,be.texture=de)}function _(){const F=ne[$];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function v(){try{i.compressedTexImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function D(){try{i.compressedTexImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function N(){try{i.texSubImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function X(){try{i.texSubImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function k(){try{i.compressedTexSubImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function oe(){try{i.compressedTexSubImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function H(){try{i.texStorage2D(...arguments)}catch(F){F("WebGLState:",F)}}function Q(){try{i.texStorage3D(...arguments)}catch(F){F("WebGLState:",F)}}function se(){try{i.texImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function te(){try{i.texImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function he(F){Ge.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Ge.copy(F))}function Ne(F){Fe.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Fe.copy(F))}function De(F,de){let ge=l.get(de);ge===void 0&&(ge=new WeakMap,l.set(de,ge));let be=ge.get(F);be===void 0&&(be=i.getUniformBlockIndex(de,F.name),ge.set(F,be))}function ee(F,de){const be=l.get(de).get(F);c.get(de)!==be&&(i.uniformBlockBinding(de,be,F.__bindingPointIndex),c.set(de,be))}function Re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},$=null,ne={},h={},d=new WeakMap,f=[],g=null,m=!1,x=null,p=null,y=null,M=null,S=null,L=null,T=null,C=new ke(0,0,0),U=0,w=!1,b=null,E=null,P=null,O=null,W=null,Ge.set(0,0,i.canvas.width,i.canvas.height),Fe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:j,disable:Me,bindFramebuffer:Le,drawBuffers:Se,useProgram:$e,setBlending:ce,setMaterial:R,setFlipSided:re,setCullFace:fe,setLineWidth:xe,setPolygonOffset:ue,setScissorTest:Te,activeTexture:me,bindTexture:Ee,unbindTexture:_,compressedTexImage2D:v,compressedTexImage3D:D,texImage2D:se,texImage3D:te,updateUBOMapping:De,uniformBlockBinding:ee,texStorage2D:H,texStorage3D:Q,texSubImage2D:N,texSubImage3D:X,compressedTexSubImage2D:k,compressedTexSubImage3D:oe,scissor:he,viewport:Ne,reset:Re}}function zx(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ye,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(_,v){return f?new OffscreenCanvas(_,v):yr("canvas")}function m(_,v,D){let N=1;const X=Ee(_);if((X.width>D||X.height>D)&&(N=D/Math.max(X.width,X.height)),N<1)if(typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&_ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&_ instanceof ImageBitmap||typeof VideoFrame<"u"&&_ instanceof VideoFrame){const k=Math.floor(N*X.width),oe=Math.floor(N*X.height);h===void 0&&(h=g(k,oe));const H=v?g(k,oe):h;return H.width=k,H.height=oe,H.getContext("2d").drawImage(_,0,0,k,oe),Ye("WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+k+"x"+oe+")."),H}else return"data"in _&&Ye("WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),_;return _}function x(_){return _.generateMipmaps}function p(_){i.generateMipmap(_)}function y(_){return _.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:_.isWebGL3DRenderTarget?i.TEXTURE_3D:_.isWebGLArrayRenderTarget||_.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(_,v,D,N,X=!1){if(_!==null){if(i[_]!==void 0)return i[_];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+_+"'")}let k=v;if(v===i.RED&&(D===i.FLOAT&&(k=i.R32F),D===i.HALF_FLOAT&&(k=i.R16F),D===i.UNSIGNED_BYTE&&(k=i.R8)),v===i.RED_INTEGER&&(D===i.UNSIGNED_BYTE&&(k=i.R8UI),D===i.UNSIGNED_SHORT&&(k=i.R16UI),D===i.UNSIGNED_INT&&(k=i.R32UI),D===i.BYTE&&(k=i.R8I),D===i.SHORT&&(k=i.R16I),D===i.INT&&(k=i.R32I)),v===i.RG&&(D===i.FLOAT&&(k=i.RG32F),D===i.HALF_FLOAT&&(k=i.RG16F),D===i.UNSIGNED_BYTE&&(k=i.RG8)),v===i.RG_INTEGER&&(D===i.UNSIGNED_BYTE&&(k=i.RG8UI),D===i.UNSIGNED_SHORT&&(k=i.RG16UI),D===i.UNSIGNED_INT&&(k=i.RG32UI),D===i.BYTE&&(k=i.RG8I),D===i.SHORT&&(k=i.RG16I),D===i.INT&&(k=i.RG32I)),v===i.RGB_INTEGER&&(D===i.UNSIGNED_BYTE&&(k=i.RGB8UI),D===i.UNSIGNED_SHORT&&(k=i.RGB16UI),D===i.UNSIGNED_INT&&(k=i.RGB32UI),D===i.BYTE&&(k=i.RGB8I),D===i.SHORT&&(k=i.RGB16I),D===i.INT&&(k=i.RGB32I)),v===i.RGBA_INTEGER&&(D===i.UNSIGNED_BYTE&&(k=i.RGBA8UI),D===i.UNSIGNED_SHORT&&(k=i.RGBA16UI),D===i.UNSIGNED_INT&&(k=i.RGBA32UI),D===i.BYTE&&(k=i.RGBA8I),D===i.SHORT&&(k=i.RGBA16I),D===i.INT&&(k=i.RGBA32I)),v===i.RGB&&(D===i.UNSIGNED_INT_5_9_9_9_REV&&(k=i.RGB9_E5),D===i.UNSIGNED_INT_10F_11F_11F_REV&&(k=i.R11F_G11F_B10F)),v===i.RGBA){const oe=X?br:rt.getTransfer(N);D===i.FLOAT&&(k=i.RGBA32F),D===i.HALF_FLOAT&&(k=i.RGBA16F),D===i.UNSIGNED_BYTE&&(k=oe===ht?i.SRGB8_ALPHA8:i.RGBA8),D===i.UNSIGNED_SHORT_4_4_4_4&&(k=i.RGBA4),D===i.UNSIGNED_SHORT_5_5_5_1&&(k=i.RGB5_A1)}return(k===i.R16F||k===i.R32F||k===i.RG16F||k===i.RG32F||k===i.RGBA16F||k===i.RGBA32F)&&e.get("EXT_color_buffer_float"),k}function S(_,v){let D;return _?v===null||v===fi||v===Ss?D=i.DEPTH24_STENCIL8:v===dn?D=i.DEPTH32F_STENCIL8:v===ys&&(D=i.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===fi||v===Ss?D=i.DEPTH_COMPONENT24:v===dn?D=i.DEPTH_COMPONENT32F:v===ys&&(D=i.DEPTH_COMPONENT16),D}function L(_,v){return x(_)===!0||_.isFramebufferTexture&&_.minFilter!==jt&&_.minFilter!==Wt?Math.log2(Math.max(v.width,v.height))+1:_.mipmaps!==void 0&&_.mipmaps.length>0?_.mipmaps.length:_.isCompressedTexture&&Array.isArray(_.image)?v.mipmaps.length:1}function T(_){const v=_.target;v.removeEventListener("dispose",T),U(v),v.isVideoTexture&&u.delete(v)}function C(_){const v=_.target;v.removeEventListener("dispose",C),b(v)}function U(_){const v=n.get(_);if(v.__webglInit===void 0)return;const D=_.source,N=d.get(D);if(N){const X=N[v.__cacheKey];X.usedTimes--,X.usedTimes===0&&w(_),Object.keys(N).length===0&&d.delete(D)}n.remove(_)}function w(_){const v=n.get(_);i.deleteTexture(v.__webglTexture);const D=_.source,N=d.get(D);delete N[v.__cacheKey],a.memory.textures--}function b(_){const v=n.get(_);if(_.depthTexture&&(_.depthTexture.dispose(),n.remove(_.depthTexture)),_.isWebGLCubeRenderTarget)for(let N=0;N<6;N++){if(Array.isArray(v.__webglFramebuffer[N]))for(let X=0;X<v.__webglFramebuffer[N].length;X++)i.deleteFramebuffer(v.__webglFramebuffer[N][X]);else i.deleteFramebuffer(v.__webglFramebuffer[N]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[N])}else{if(Array.isArray(v.__webglFramebuffer))for(let N=0;N<v.__webglFramebuffer.length;N++)i.deleteFramebuffer(v.__webglFramebuffer[N]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let N=0;N<v.__webglColorRenderbuffer.length;N++)v.__webglColorRenderbuffer[N]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[N]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const D=_.textures;for(let N=0,X=D.length;N<X;N++){const k=n.get(D[N]);k.__webglTexture&&(i.deleteTexture(k.__webglTexture),a.memory.textures--),n.remove(D[N])}n.remove(_)}let E=0;function P(){E=0}function O(){const _=E;return _>=s.maxTextures&&Ye("WebGLTextures: Trying to use "+_+" texture units while this GPU supports only "+s.maxTextures),E+=1,_}function W(_){const v=[];return v.push(_.wrapS),v.push(_.wrapT),v.push(_.wrapR||0),v.push(_.magFilter),v.push(_.minFilter),v.push(_.anisotropy),v.push(_.internalFormat),v.push(_.format),v.push(_.type),v.push(_.generateMipmaps),v.push(_.premultiplyAlpha),v.push(_.flipY),v.push(_.unpackAlignment),v.push(_.colorSpace),v.join()}function G(_,v){const D=n.get(_);if(_.isVideoTexture&&Te(_),_.isRenderTargetTexture===!1&&_.isExternalTexture!==!0&&_.version>0&&D.__version!==_.version){const N=_.image;if(N===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(N.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{J(D,_,v);return}}else _.isExternalTexture&&(D.__webglTexture=_.sourceTexture?_.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,D.__webglTexture,i.TEXTURE0+v)}function I(_,v){const D=n.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&D.__version!==_.version){J(D,_,v);return}else _.isExternalTexture&&(D.__webglTexture=_.sourceTexture?_.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,D.__webglTexture,i.TEXTURE0+v)}function V(_,v){const D=n.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&D.__version!==_.version){J(D,_,v);return}t.bindTexture(i.TEXTURE_3D,D.__webglTexture,i.TEXTURE0+v)}function B(_,v){const D=n.get(_);if(_.version>0&&D.__version!==_.version){j(D,_,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+v)}const $={[Ms]:i.REPEAT,[Tn]:i.CLAMP_TO_EDGE,[Ia]:i.MIRRORED_REPEAT},ne={[jt]:i.NEAREST,[_u]:i.NEAREST_MIPMAP_NEAREST,[Ns]:i.NEAREST_MIPMAP_LINEAR,[Wt]:i.LINEAR,[Nr]:i.LINEAR_MIPMAP_NEAREST,[li]:i.LINEAR_MIPMAP_LINEAR},_e={[Su]:i.NEVER,[Cu]:i.ALWAYS,[wu]:i.LESS,[$l]:i.LEQUAL,[Eu]:i.EQUAL,[Ru]:i.GEQUAL,[Tu]:i.GREATER,[Au]:i.NOTEQUAL};function Be(_,v){if(v.type===dn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Wt||v.magFilter===Nr||v.magFilter===Ns||v.magFilter===li||v.minFilter===Wt||v.minFilter===Nr||v.minFilter===Ns||v.minFilter===li)&&Ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(_,i.TEXTURE_WRAP_S,$[v.wrapS]),i.texParameteri(_,i.TEXTURE_WRAP_T,$[v.wrapT]),(_===i.TEXTURE_3D||_===i.TEXTURE_2D_ARRAY)&&i.texParameteri(_,i.TEXTURE_WRAP_R,$[v.wrapR]),i.texParameteri(_,i.TEXTURE_MAG_FILTER,ne[v.magFilter]),i.texParameteri(_,i.TEXTURE_MIN_FILTER,ne[v.minFilter]),v.compareFunction&&(i.texParameteri(_,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(_,i.TEXTURE_COMPARE_FUNC,_e[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===jt||v.minFilter!==Ns&&v.minFilter!==li||v.type===dn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const D=e.get("EXT_texture_filter_anisotropic");i.texParameterf(_,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Ge(_,v){let D=!1;_.__webglInit===void 0&&(_.__webglInit=!0,v.addEventListener("dispose",T));const N=v.source;let X=d.get(N);X===void 0&&(X={},d.set(N,X));const k=W(v);if(k!==_.__cacheKey){X[k]===void 0&&(X[k]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,D=!0),X[k].usedTimes++;const oe=X[_.__cacheKey];oe!==void 0&&(X[_.__cacheKey].usedTimes--,oe.usedTimes===0&&w(v)),_.__cacheKey=k,_.__webglTexture=X[k].texture}return D}function Fe(_,v,D){return Math.floor(Math.floor(_/D)/v)}function Ve(_,v,D,N){const k=_.updateRanges;if(k.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,D,N,v.data);else{k.sort((te,he)=>te.start-he.start);let oe=0;for(let te=1;te<k.length;te++){const he=k[oe],Ne=k[te],De=he.start+he.count,ee=Fe(Ne.start,v.width,4),Re=Fe(he.start,v.width,4);Ne.start<=De+1&&ee===Re&&Fe(Ne.start+Ne.count-1,v.width,4)===ee?he.count=Math.max(he.count,Ne.start+Ne.count-he.start):(++oe,k[oe]=Ne)}k.length=oe+1;const H=i.getParameter(i.UNPACK_ROW_LENGTH),Q=i.getParameter(i.UNPACK_SKIP_PIXELS),se=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let te=0,he=k.length;te<he;te++){const Ne=k[te],De=Math.floor(Ne.start/4),ee=Math.ceil(Ne.count/4),Re=De%v.width,F=Math.floor(De/v.width),de=ee,ge=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Re),i.pixelStorei(i.UNPACK_SKIP_ROWS,F),t.texSubImage2D(i.TEXTURE_2D,0,Re,F,de,ge,D,N,v.data)}_.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,H),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),i.pixelStorei(i.UNPACK_SKIP_ROWS,se)}}function J(_,v,D){let N=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(N=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(N=i.TEXTURE_3D);const X=Ge(_,v),k=v.source;t.bindTexture(N,_.__webglTexture,i.TEXTURE0+D);const oe=n.get(k);if(k.version!==oe.__version||X===!0){t.activeTexture(i.TEXTURE0+D);const H=rt.getPrimaries(rt.workingColorSpace),Q=v.colorSpace===zn?null:rt.getPrimaries(v.colorSpace),se=v.colorSpace===zn||H===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let te=m(v.image,!1,s.maxTextureSize);te=me(v,te);const he=r.convert(v.format,v.colorSpace),Ne=r.convert(v.type);let De=M(v.internalFormat,he,Ne,v.colorSpace,v.isVideoTexture);Be(N,v);let ee;const Re=v.mipmaps,F=v.isVideoTexture!==!0,de=oe.__version===void 0||X===!0,ge=k.dataReady,be=L(v,te);if(v.isDepthTexture)De=S(v.format===Es,v.type),de&&(F?t.texStorage2D(i.TEXTURE_2D,1,De,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,De,te.width,te.height,0,he,Ne,null));else if(v.isDataTexture)if(Re.length>0){F&&de&&t.texStorage2D(i.TEXTURE_2D,be,De,Re[0].width,Re[0].height);for(let pe=0,ae=Re.length;pe<ae;pe++)ee=Re[pe],F?ge&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,ee.width,ee.height,he,Ne,ee.data):t.texImage2D(i.TEXTURE_2D,pe,De,ee.width,ee.height,0,he,Ne,ee.data);v.generateMipmaps=!1}else F?(de&&t.texStorage2D(i.TEXTURE_2D,be,De,te.width,te.height),ge&&Ve(v,te,he,Ne)):t.texImage2D(i.TEXTURE_2D,0,De,te.width,te.height,0,he,Ne,te.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){F&&de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,be,De,Re[0].width,Re[0].height,te.depth);for(let pe=0,ae=Re.length;pe<ae;pe++)if(ee=Re[pe],v.format!==hn)if(he!==null)if(F){if(ge)if(v.layerUpdates.size>0){const Ie=jc(ee.width,ee.height,v.format,v.type);for(const Ze of v.layerUpdates){const pt=ee.data.subarray(Ze*Ie/ee.data.BYTES_PER_ELEMENT,(Ze+1)*Ie/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,Ze,ee.width,ee.height,1,he,pt)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,ee.width,ee.height,te.depth,he,ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pe,De,ee.width,ee.height,te.depth,0,ee.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?ge&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,ee.width,ee.height,te.depth,he,Ne,ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,pe,De,ee.width,ee.height,te.depth,0,he,Ne,ee.data)}else{F&&de&&t.texStorage2D(i.TEXTURE_2D,be,De,Re[0].width,Re[0].height);for(let pe=0,ae=Re.length;pe<ae;pe++)ee=Re[pe],v.format!==hn?he!==null?F?ge&&t.compressedTexSubImage2D(i.TEXTURE_2D,pe,0,0,ee.width,ee.height,he,ee.data):t.compressedTexImage2D(i.TEXTURE_2D,pe,De,ee.width,ee.height,0,ee.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?ge&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,ee.width,ee.height,he,Ne,ee.data):t.texImage2D(i.TEXTURE_2D,pe,De,ee.width,ee.height,0,he,Ne,ee.data)}else if(v.isDataArrayTexture)if(F){if(de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,be,De,te.width,te.height,te.depth),ge)if(v.layerUpdates.size>0){const pe=jc(te.width,te.height,v.format,v.type);for(const ae of v.layerUpdates){const Ie=te.data.subarray(ae*pe/te.data.BYTES_PER_ELEMENT,(ae+1)*pe/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ae,te.width,te.height,1,he,Ne,Ie)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,he,Ne,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,De,te.width,te.height,te.depth,0,he,Ne,te.data);else if(v.isData3DTexture)F?(de&&t.texStorage3D(i.TEXTURE_3D,be,De,te.width,te.height,te.depth),ge&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,he,Ne,te.data)):t.texImage3D(i.TEXTURE_3D,0,De,te.width,te.height,te.depth,0,he,Ne,te.data);else if(v.isFramebufferTexture){if(de)if(F)t.texStorage2D(i.TEXTURE_2D,be,De,te.width,te.height);else{let pe=te.width,ae=te.height;for(let Ie=0;Ie<be;Ie++)t.texImage2D(i.TEXTURE_2D,Ie,De,pe,ae,0,he,Ne,null),pe>>=1,ae>>=1}}else if(Re.length>0){if(F&&de){const pe=Ee(Re[0]);t.texStorage2D(i.TEXTURE_2D,be,De,pe.width,pe.height)}for(let pe=0,ae=Re.length;pe<ae;pe++)ee=Re[pe],F?ge&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,he,Ne,ee):t.texImage2D(i.TEXTURE_2D,pe,De,he,Ne,ee);v.generateMipmaps=!1}else if(F){if(de){const pe=Ee(te);t.texStorage2D(i.TEXTURE_2D,be,De,pe.width,pe.height)}ge&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he,Ne,te)}else t.texImage2D(i.TEXTURE_2D,0,De,he,Ne,te);x(v)&&p(N),oe.__version=k.version,v.onUpdate&&v.onUpdate(v)}_.__version=v.version}function j(_,v,D){if(v.image.length!==6)return;const N=Ge(_,v),X=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,_.__webglTexture,i.TEXTURE0+D);const k=n.get(X);if(X.version!==k.__version||N===!0){t.activeTexture(i.TEXTURE0+D);const oe=rt.getPrimaries(rt.workingColorSpace),H=v.colorSpace===zn?null:rt.getPrimaries(v.colorSpace),Q=v.colorSpace===zn||oe===H?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);const se=v.isCompressedTexture||v.image[0].isCompressedTexture,te=v.image[0]&&v.image[0].isDataTexture,he=[];for(let ae=0;ae<6;ae++)!se&&!te?he[ae]=m(v.image[ae],!0,s.maxCubemapSize):he[ae]=te?v.image[ae].image:v.image[ae],he[ae]=me(v,he[ae]);const Ne=he[0],De=r.convert(v.format,v.colorSpace),ee=r.convert(v.type),Re=M(v.internalFormat,De,ee,v.colorSpace),F=v.isVideoTexture!==!0,de=k.__version===void 0||N===!0,ge=X.dataReady;let be=L(v,Ne);Be(i.TEXTURE_CUBE_MAP,v);let pe;if(se){F&&de&&t.texStorage2D(i.TEXTURE_CUBE_MAP,be,Re,Ne.width,Ne.height);for(let ae=0;ae<6;ae++){pe=he[ae].mipmaps;for(let Ie=0;Ie<pe.length;Ie++){const Ze=pe[Ie];v.format!==hn?De!==null?F?ge&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ie,0,0,Ze.width,Ze.height,De,Ze.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ie,Re,Ze.width,Ze.height,0,Ze.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ie,0,0,Ze.width,Ze.height,De,ee,Ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ie,Re,Ze.width,Ze.height,0,De,ee,Ze.data)}}}else{if(pe=v.mipmaps,F&&de){pe.length>0&&be++;const ae=Ee(he[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,be,Re,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(te){F?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,he[ae].width,he[ae].height,De,ee,he[ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Re,he[ae].width,he[ae].height,0,De,ee,he[ae].data);for(let Ie=0;Ie<pe.length;Ie++){const pt=pe[Ie].image[ae].image;F?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ie+1,0,0,pt.width,pt.height,De,ee,pt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ie+1,Re,pt.width,pt.height,0,De,ee,pt.data)}}else{F?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,De,ee,he[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Re,De,ee,he[ae]);for(let Ie=0;Ie<pe.length;Ie++){const Ze=pe[Ie];F?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ie+1,0,0,De,ee,Ze.image[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ie+1,Re,De,ee,Ze.image[ae])}}}x(v)&&p(i.TEXTURE_CUBE_MAP),k.__version=X.version,v.onUpdate&&v.onUpdate(v)}_.__version=v.version}function Me(_,v,D,N,X,k){const oe=r.convert(D.format,D.colorSpace),H=r.convert(D.type),Q=M(D.internalFormat,oe,H,D.colorSpace),se=n.get(v),te=n.get(D);if(te.__renderTarget=v,!se.__hasExternalTextures){const he=Math.max(1,v.width>>k),Ne=Math.max(1,v.height>>k);X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?t.texImage3D(X,k,Q,he,Ne,v.depth,0,oe,H,null):t.texImage2D(X,k,Q,he,Ne,0,oe,H,null)}t.bindFramebuffer(i.FRAMEBUFFER,_),ue(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,N,X,te.__webglTexture,0,xe(v)):(X===i.TEXTURE_2D||X>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,N,X,te.__webglTexture,k),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Le(_,v,D){if(i.bindRenderbuffer(i.RENDERBUFFER,_),v.depthBuffer){const N=v.depthTexture,X=N&&N.isDepthTexture?N.type:null,k=S(v.stencilBuffer,X),oe=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=xe(v);ue(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,H,k,v.width,v.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,H,k,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,k,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,_)}else{const N=v.textures;for(let X=0;X<N.length;X++){const k=N[X],oe=r.convert(k.format,k.colorSpace),H=r.convert(k.type),Q=M(k.internalFormat,oe,H,k.colorSpace),se=xe(v);D&&ue(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,se,Q,v.width,v.height):ue(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se,Q,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Q,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Se(_,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,_),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const N=n.get(v.depthTexture);N.__renderTarget=v,(!N.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),G(v.depthTexture,0);const X=N.__webglTexture,k=xe(v);if(v.depthTexture.format===ws)ue(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,X,0,k):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,X,0);else if(v.depthTexture.format===Es)ue(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,X,0,k):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,X,0);else throw new Error("Unknown depthTexture format")}function $e(_){const v=n.get(_),D=_.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==_.depthTexture){const N=_.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),N){const X=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,N.removeEventListener("dispose",X)};N.addEventListener("dispose",X),v.__depthDisposeCallback=X}v.__boundDepthTexture=N}if(_.depthTexture&&!v.__autoAllocateDepthBuffer){if(D)throw new Error("target.depthTexture not supported in Cube render targets");const N=_.texture.mipmaps;N&&N.length>0?Se(v.__webglFramebuffer[0],_):Se(v.__webglFramebuffer,_)}else if(D){v.__webglDepthbuffer=[];for(let N=0;N<6;N++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[N]),v.__webglDepthbuffer[N]===void 0)v.__webglDepthbuffer[N]=i.createRenderbuffer(),Le(v.__webglDepthbuffer[N],_,!1);else{const X=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=v.__webglDepthbuffer[N];i.bindRenderbuffer(i.RENDERBUFFER,k),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,k)}}else{const N=_.texture.mipmaps;if(N&&N.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Le(v.__webglDepthbuffer,_,!1);else{const X=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,k),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,k)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function it(_,v,D){const N=n.get(_);v!==void 0&&Me(N.__webglFramebuffer,_,_.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),D!==void 0&&$e(_)}function Oe(_){const v=_.texture,D=n.get(_),N=n.get(v);_.addEventListener("dispose",C);const X=_.textures,k=_.isWebGLCubeRenderTarget===!0,oe=X.length>1;if(oe||(N.__webglTexture===void 0&&(N.__webglTexture=i.createTexture()),N.__version=v.version,a.memory.textures++),k){D.__webglFramebuffer=[];for(let H=0;H<6;H++)if(v.mipmaps&&v.mipmaps.length>0){D.__webglFramebuffer[H]=[];for(let Q=0;Q<v.mipmaps.length;Q++)D.__webglFramebuffer[H][Q]=i.createFramebuffer()}else D.__webglFramebuffer[H]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){D.__webglFramebuffer=[];for(let H=0;H<v.mipmaps.length;H++)D.__webglFramebuffer[H]=i.createFramebuffer()}else D.__webglFramebuffer=i.createFramebuffer();if(oe)for(let H=0,Q=X.length;H<Q;H++){const se=n.get(X[H]);se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture(),a.memory.textures++)}if(_.samples>0&&ue(_)===!1){D.__webglMultisampledFramebuffer=i.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let H=0;H<X.length;H++){const Q=X[H];D.__webglColorRenderbuffer[H]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,D.__webglColorRenderbuffer[H]);const se=r.convert(Q.format,Q.colorSpace),te=r.convert(Q.type),he=M(Q.internalFormat,se,te,Q.colorSpace,_.isXRRenderTarget===!0),Ne=xe(_);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,he,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.RENDERBUFFER,D.__webglColorRenderbuffer[H])}i.bindRenderbuffer(i.RENDERBUFFER,null),_.depthBuffer&&(D.__webglDepthRenderbuffer=i.createRenderbuffer(),Le(D.__webglDepthRenderbuffer,_,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(k){t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture),Be(i.TEXTURE_CUBE_MAP,v);for(let H=0;H<6;H++)if(v.mipmaps&&v.mipmaps.length>0)for(let Q=0;Q<v.mipmaps.length;Q++)Me(D.__webglFramebuffer[H][Q],_,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+H,Q);else Me(D.__webglFramebuffer[H],_,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0);x(v)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(oe){for(let H=0,Q=X.length;H<Q;H++){const se=X[H],te=n.get(se);let he=i.TEXTURE_2D;(_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(he=_.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,te.__webglTexture),Be(he,se),Me(D.__webglFramebuffer,_,se,i.COLOR_ATTACHMENT0+H,he,0),x(se)&&p(he)}t.unbindTexture()}else{let H=i.TEXTURE_2D;if((_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(H=_.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(H,N.__webglTexture),Be(H,v),v.mipmaps&&v.mipmaps.length>0)for(let Q=0;Q<v.mipmaps.length;Q++)Me(D.__webglFramebuffer[Q],_,v,i.COLOR_ATTACHMENT0,H,Q);else Me(D.__webglFramebuffer,_,v,i.COLOR_ATTACHMENT0,H,0);x(v)&&p(H),t.unbindTexture()}_.depthBuffer&&$e(_)}function ce(_){const v=_.textures;for(let D=0,N=v.length;D<N;D++){const X=v[D];if(x(X)){const k=y(_),oe=n.get(X).__webglTexture;t.bindTexture(k,oe),p(k),t.unbindTexture()}}}const R=[],re=[];function fe(_){if(_.samples>0){if(ue(_)===!1){const v=_.textures,D=_.width,N=_.height;let X=i.COLOR_BUFFER_BIT;const k=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=n.get(_),H=v.length>1;if(H)for(let se=0;se<v.length;se++)t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer);const Q=_.texture.mipmaps;Q&&Q.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let se=0;se<v.length;se++){if(_.resolveDepthBuffer&&(_.depthBuffer&&(X|=i.DEPTH_BUFFER_BIT),_.stencilBuffer&&_.resolveStencilBuffer&&(X|=i.STENCIL_BUFFER_BIT)),H){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,oe.__webglColorRenderbuffer[se]);const te=n.get(v[se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,te,0)}i.blitFramebuffer(0,0,D,N,0,0,D,N,X,i.NEAREST),c===!0&&(R.length=0,re.length=0,R.push(i.COLOR_ATTACHMENT0+se),_.depthBuffer&&_.resolveDepthBuffer===!1&&(R.push(k),re.push(k),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,re)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,R))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),H)for(let se=0;se<v.length;se++){t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,oe.__webglColorRenderbuffer[se]);const te=n.get(v[se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.TEXTURE_2D,te,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}else if(_.depthBuffer&&_.resolveDepthBuffer===!1&&c){const v=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function xe(_){return Math.min(s.maxSamples,_.samples)}function ue(_){const v=n.get(_);return _.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Te(_){const v=a.render.frame;u.get(_)!==v&&(u.set(_,v),_.update())}function me(_,v){const D=_.colorSpace,N=_.format,X=_.type;return _.isCompressedTexture===!0||_.isVideoTexture===!0||D!==ji&&D!==zn&&(rt.getTransfer(D)===ht?(N!==hn||X!==xn)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Mt("WebGLTextures: Unsupported texture color space:",D)),v}function Ee(_){return typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement?(l.width=_.naturalWidth||_.width,l.height=_.naturalHeight||_.height):typeof VideoFrame<"u"&&_ instanceof VideoFrame?(l.width=_.displayWidth,l.height=_.displayHeight):(l.width=_.width,l.height=_.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=P,this.setTexture2D=G,this.setTexture2DArray=I,this.setTexture3D=V,this.setTextureCube=B,this.rebindTextures=it,this.setupRenderTarget=Oe,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=ue}function kx(i,e){function t(n,s=zn){let r;const a=rt.getTransfer(s);if(n===xn)return i.UNSIGNED_BYTE;if(n===Eo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===To)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Xl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Gl)return i.BYTE;if(n===Hl)return i.SHORT;if(n===ys)return i.UNSIGNED_SHORT;if(n===wo)return i.INT;if(n===fi)return i.UNSIGNED_INT;if(n===dn)return i.FLOAT;if(n===es)return i.HALF_FLOAT;if(n===ql)return i.ALPHA;if(n===Yl)return i.RGB;if(n===hn)return i.RGBA;if(n===ws)return i.DEPTH_COMPONENT;if(n===Es)return i.DEPTH_STENCIL;if(n===Ao)return i.RED;if(n===Ro)return i.RED_INTEGER;if(n===Co)return i.RG;if(n===Po)return i.RG_INTEGER;if(n===Lo)return i.RGBA_INTEGER;if(n===dr||n===pr||n===mr||n===xr)if(a===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===dr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===dr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ua||n===Na||n===Fa||n===Oa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ua)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Na)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Oa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ba||n===za||n===ka)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ba||n===za)return a===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ka)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Va||n===Ga||n===Ha||n===Wa||n===Xa||n===qa||n===Ya||n===$a||n===Ka||n===Za||n===ja||n===Ja||n===Qa||n===eo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Va)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ga)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ha)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wa)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xa)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qa)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ya)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$a)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ka)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Za)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ja)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ja)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qa)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===eo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===to||n===no||n===io)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===to)return a===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===no)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===io)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===so||n===ro||n===ao||n===oo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===so)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ro)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ao)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===oo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ss?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Vx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gx=`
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

}`;class Hx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new rh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Ft({vertexShader:Vx,fragmentShader:Gx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new at(new sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Wx extends ts{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,g=null;const m=typeof XRWebGLBinding<"u",x=new Hx,p={},y=t.getContextAttributes();let M=null,S=null;const L=[],T=[],C=new ye;let U=null;const w=new en;w.viewport=new yt;const b=new en;b.viewport=new yt;const E=[w,b],P=new ld;let O=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let j=L[J];return j===void 0&&(j=new na,L[J]=j),j.getTargetRaySpace()},this.getControllerGrip=function(J){let j=L[J];return j===void 0&&(j=new na,L[J]=j),j.getGripSpace()},this.getHand=function(J){let j=L[J];return j===void 0&&(j=new na,L[J]=j),j.getHandSpace()};function G(J){const j=T.indexOf(J.inputSource);if(j===-1)return;const Me=L[j];Me!==void 0&&(Me.update(J.inputSource,J.frame,l||a),Me.dispatchEvent({type:J.type,data:J.inputSource}))}function I(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",V);for(let J=0;J<L.length;J++){const j=T[J];j!==null&&(T[J]=null,L[J].disconnect(j))}O=null,W=null,x.reset();for(const J in p)delete p[J];e.setRenderTarget(M),f=null,d=null,h=null,s=null,S=null,Ve.stop(),n.isPresenting=!1,e.setPixelRatio(U),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&m&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",I),s.addEventListener("inputsourceschange",V),y.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(C),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Le=null,Se=null;y.depth&&(Se=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=y.stencil?Es:ws,Le=y.stencil?Ss:fi);const $e={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer($e),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new di(d.textureWidth,d.textureHeight,{format:hn,type:xn,depthTexture:new sh(d.textureWidth,d.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const Me={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Me),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new di(f.framebufferWidth,f.framebufferHeight,{format:hn,type:xn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ve.setContext(s),Ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function V(J){for(let j=0;j<J.removed.length;j++){const Me=J.removed[j],Le=T.indexOf(Me);Le>=0&&(T[Le]=null,L[Le].disconnect(Me))}for(let j=0;j<J.added.length;j++){const Me=J.added[j];let Le=T.indexOf(Me);if(Le===-1){for(let $e=0;$e<L.length;$e++)if($e>=T.length){T.push(Me),Le=$e;break}else if(T[$e]===null){T[$e]=Me,Le=$e;break}if(Le===-1)break}const Se=L[Le];Se&&Se.connect(Me)}}const B=new z,$=new z;function ne(J,j,Me){B.setFromMatrixPosition(j.matrixWorld),$.setFromMatrixPosition(Me.matrixWorld);const Le=B.distanceTo($),Se=j.projectionMatrix.elements,$e=Me.projectionMatrix.elements,it=Se[14]/(Se[10]-1),Oe=Se[14]/(Se[10]+1),ce=(Se[9]+1)/Se[5],R=(Se[9]-1)/Se[5],re=(Se[8]-1)/Se[0],fe=($e[8]+1)/$e[0],xe=it*re,ue=it*fe,Te=Le/(-re+fe),me=Te*-re;if(j.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(me),J.translateZ(Te),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Se[10]===-1)J.projectionMatrix.copy(j.projectionMatrix),J.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const Ee=it+Te,_=Oe+Te,v=xe-me,D=ue+(Le-me),N=ce*Oe/_*Ee,X=R*Oe/_*Ee;J.projectionMatrix.makePerspective(v,D,N,X,Ee,_),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function _e(J,j){j===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(j.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let j=J.near,Me=J.far;x.texture!==null&&(x.depthNear>0&&(j=x.depthNear),x.depthFar>0&&(Me=x.depthFar)),P.near=b.near=w.near=j,P.far=b.far=w.far=Me,(O!==P.near||W!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),O=P.near,W=P.far),P.layers.mask=J.layers.mask|6,w.layers.mask=P.layers.mask&3,b.layers.mask=P.layers.mask&5;const Le=J.parent,Se=P.cameras;_e(P,Le);for(let $e=0;$e<Se.length;$e++)_e(Se[$e],Le);Se.length===2?ne(P,w,b):P.projectionMatrix.copy(w.projectionMatrix),Be(J,P,Le)};function Be(J,j,Me){Me===null?J.matrix.copy(j.matrixWorld):(J.matrix.copy(Me.matrixWorld),J.matrix.invert(),J.matrix.multiply(j.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(j.projectionMatrix),J.projectionMatrixInverse.copy(j.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=As*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(J){c=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(P)},this.getCameraTexture=function(J){return p[J]};let Ge=null;function Fe(J,j){if(u=j.getViewerPose(l||a),g=j,u!==null){const Me=u.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let Le=!1;Me.length!==P.cameras.length&&(P.cameras.length=0,Le=!0);for(let Oe=0;Oe<Me.length;Oe++){const ce=Me[Oe];let R=null;if(f!==null)R=f.getViewport(ce);else{const fe=h.getViewSubImage(d,ce);R=fe.viewport,Oe===0&&(e.setRenderTargetTextures(S,fe.colorTexture,fe.depthStencilTexture),e.setRenderTarget(S))}let re=E[Oe];re===void 0&&(re=new en,re.layers.enable(Oe),re.viewport=new yt,E[Oe]=re),re.matrix.fromArray(ce.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(ce.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(R.x,R.y,R.width,R.height),Oe===0&&(P.matrix.copy(re.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Le===!0&&P.cameras.push(re)}const Se=s.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){h=n.getBinding();const Oe=h.getDepthInformation(Me[0]);Oe&&Oe.isValid&&Oe.texture&&x.init(Oe,s.renderState)}if(Se&&Se.includes("camera-access")&&m){e.state.unbindTexture(),h=n.getBinding();for(let Oe=0;Oe<Me.length;Oe++){const ce=Me[Oe].camera;if(ce){let R=p[ce];R||(R=new rh,p[ce]=R);const re=h.getCameraImage(ce);R.sourceTexture=re}}}}for(let Me=0;Me<L.length;Me++){const Le=T[Me],Se=L[Me];Le!==null&&Se!==void 0&&Se.update(Le,j,l||a)}Ge&&Ge(J,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}const Ve=new vh;Ve.setAnimationLoop(Fe),this.setAnimationLoop=function(J){Ge=J},this.dispose=function(){}}}const ei=new rn,Xx=new ft;function qx(i,e){function t(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,th(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,y,M,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(x,p):p.isMeshToonMaterial?(r(x,p),h(x,p)):p.isMeshPhongMaterial?(r(x,p),u(x,p)):p.isMeshStandardMaterial?(r(x,p),d(x,p),p.isMeshPhysicalMaterial&&f(x,p,S)):p.isMeshMatcapMaterial?(r(x,p),g(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),m(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(a(x,p),p.isLineDashedMaterial&&o(x,p)):p.isPointsMaterial?c(x,p,y,M):p.isSpriteMaterial?l(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,t(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===Ot&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,t(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===Ot&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,t(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,t(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);const y=e.get(p),M=y.envMap,S=y.envMapRotation;M&&(x.envMap.value=M,ei.copy(S),ei.x*=-1,ei.y*=-1,ei.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ei.y*=-1,ei.z*=-1),x.envMapRotation.value.setFromMatrix4(Xx.makeRotationFromEuler(ei)),x.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,x.aoMapTransform))}function a(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform))}function o(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function c(x,p,y,M){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*y,x.scale.value=M*.5,p.map&&(x.map.value=p.map,t(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function l(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function u(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function h(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function d(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function f(x,p,y){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ot&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=y.texture,x.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,p){p.matcap&&(x.matcap.value=p.matcap)}function m(x,p){const y=e.get(p).light;x.referencePosition.value.setFromMatrixPosition(y.matrixWorld),x.nearDistance.value=y.shadow.camera.near,x.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Yx(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,M){const S=M.program;n.uniformBlockBinding(y,S)}function l(y,M){let S=s[y.id];S===void 0&&(g(y),S=u(y),s[y.id]=S,y.addEventListener("dispose",x));const L=M.program;n.updateUBOMapping(y,L);const T=e.render.frame;r[y.id]!==T&&(d(y),r[y.id]=T)}function u(y){const M=h();y.__bindingPointIndex=M;const S=i.createBuffer(),L=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,L,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,S),S}function h(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return Mt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const M=s[y.id],S=y.uniforms,L=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let T=0,C=S.length;T<C;T++){const U=Array.isArray(S[T])?S[T]:[S[T]];for(let w=0,b=U.length;w<b;w++){const E=U[w];if(f(E,T,w,L)===!0){const P=E.__offset,O=Array.isArray(E.value)?E.value:[E.value];let W=0;for(let G=0;G<O.length;G++){const I=O[G],V=m(I);typeof I=="number"||typeof I=="boolean"?(E.__data[0]=I,i.bufferSubData(i.UNIFORM_BUFFER,P+W,E.__data)):I.isMatrix3?(E.__data[0]=I.elements[0],E.__data[1]=I.elements[1],E.__data[2]=I.elements[2],E.__data[3]=0,E.__data[4]=I.elements[3],E.__data[5]=I.elements[4],E.__data[6]=I.elements[5],E.__data[7]=0,E.__data[8]=I.elements[6],E.__data[9]=I.elements[7],E.__data[10]=I.elements[8],E.__data[11]=0):(I.toArray(E.__data,W),W+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,M,S,L){const T=y.value,C=M+"_"+S;if(L[C]===void 0)return typeof T=="number"||typeof T=="boolean"?L[C]=T:L[C]=T.clone(),!0;{const U=L[C];if(typeof T=="number"||typeof T=="boolean"){if(U!==T)return L[C]=T,!0}else if(U.equals(T)===!1)return U.copy(T),!0}return!1}function g(y){const M=y.uniforms;let S=0;const L=16;for(let C=0,U=M.length;C<U;C++){const w=Array.isArray(M[C])?M[C]:[M[C]];for(let b=0,E=w.length;b<E;b++){const P=w[b],O=Array.isArray(P.value)?P.value:[P.value];for(let W=0,G=O.length;W<G;W++){const I=O[W],V=m(I),B=S%L,$=B%V.boundary,ne=B+$;S+=$,ne!==0&&L-ne<V.storage&&(S+=L-ne),P.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=S,S+=V.storage}}}const T=S%L;return T>0&&(S+=L-T),y.__size=S,y.__cache={},this}function m(y){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Ye("WebGLRenderer: Unsupported uniform value type.",y),M}function x(y){const M=y.target;M.removeEventListener("dispose",x);const S=a.indexOf(M.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(const y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}const $x=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]);let Sn=null;function Kx(){return Sn===null&&(Sn=new Bo($x,32,32,Co,es),Sn.minFilter=Wt,Sn.magFilter=Wt,Sn.wrapS=Tn,Sn.wrapT=Tn,Sn.generateMipmaps=!1,Sn.needsUpdate=!0),Sn}class Zx{constructor(e={}){const{canvas:t=Lu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=new Set([Lo,Po,Ro]),m=new Set([xn,fi,ys,Ss,Eo,To]),x=new Uint32Array(4),p=new Int32Array(4);let y=null,M=null;const S=[],L=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let C=!1;this._outputColorSpace=Vt;let U=0,w=0,b=null,E=-1,P=null;const O=new yt,W=new yt;let G=null;const I=new ke(0);let V=0,B=t.width,$=t.height,ne=1,_e=null,Be=null;const Ge=new yt(0,0,B,$),Fe=new yt(0,0,B,$);let Ve=!1;const J=new zo;let j=!1,Me=!1;const Le=new ft,Se=new z,$e=new yt,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Oe=!1;function ce(){return b===null?ne:1}let R=n;function re(A,q){return t.getContext(A,q)}try{const A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${yo}`),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",ae,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),R===null){const q="webgl2";if(R=re(q,A),R===null)throw re(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw A("WebGLRenderer: "+A.message),A}let fe,xe,ue,Te,me,Ee,_,v,D,N,X,k,oe,H,Q,se,te,he,Ne,De,ee,Re,F,de;function ge(){fe=new sm(R),fe.init(),Re=new kx(R,fe),xe=new Kp(R,fe,e,Re),ue=new Bx(R,fe),xe.reversedDepthBuffer&&d&&ue.buffers.depth.setReversed(!0),Te=new om(R),me=new Ex,Ee=new zx(R,fe,ue,me,xe,Re,Te),_=new jp(T),v=new im(T),D=new ud(R),F=new Yp(R,D),N=new rm(R,D,Te,F),X=new lm(R,N,D,Te),Ne=new cm(R,xe,Ee),se=new Zp(me),k=new wx(T,_,v,fe,xe,F,se),oe=new qx(T,me),H=new Ax,Q=new Ix(fe),he=new qp(T,_,v,ue,X,f,c),te=new Fx(T,X,xe),de=new Yx(R,Te,xe,ue),De=new $p(R,fe,Te),ee=new am(R,fe,Te),Te.programs=k.programs,T.capabilities=xe,T.extensions=fe,T.properties=me,T.renderLists=H,T.shadowMap=te,T.state=ue,T.info=Te}ge();const be=new Wx(T,R);this.xr=be,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const A=fe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=fe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(A){A!==void 0&&(ne=A,this.setSize(B,$,!1))},this.getSize=function(A){return A.set(B,$)},this.setSize=function(A,q,K=!0){if(be.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}B=A,$=q,t.width=Math.floor(A*ne),t.height=Math.floor(q*ne),K===!0&&(t.style.width=A+"px",t.style.height=q+"px"),this.setViewport(0,0,A,q)},this.getDrawingBufferSize=function(A){return A.set(B*ne,$*ne).floor()},this.setDrawingBufferSize=function(A,q,K){B=A,$=q,ne=K,t.width=Math.floor(A*K),t.height=Math.floor(q*K),this.setViewport(0,0,A,q)},this.getCurrentViewport=function(A){return A.copy(O)},this.getViewport=function(A){return A.copy(Ge)},this.setViewport=function(A,q,K,Z){A.isVector4?Ge.set(A.x,A.y,A.z,A.w):Ge.set(A,q,K,Z),ue.viewport(O.copy(Ge).multiplyScalar(ne).round())},this.getScissor=function(A){return A.copy(Fe)},this.setScissor=function(A,q,K,Z){A.isVector4?Fe.set(A.x,A.y,A.z,A.w):Fe.set(A,q,K,Z),ue.scissor(W.copy(Fe).multiplyScalar(ne).round())},this.getScissorTest=function(){return Ve},this.setScissorTest=function(A){ue.setScissorTest(Ve=A)},this.setOpaqueSort=function(A){_e=A},this.setTransparentSort=function(A){Be=A},this.getClearColor=function(A){return A.copy(he.getClearColor())},this.setClearColor=function(){he.setClearColor(...arguments)},this.getClearAlpha=function(){return he.getClearAlpha()},this.setClearAlpha=function(){he.setClearAlpha(...arguments)},this.clear=function(A=!0,q=!0,K=!0){let Z=0;if(A){let Y=!1;if(b!==null){const ve=b.texture.format;Y=g.has(ve)}if(Y){const ve=b.texture.type,Ae=m.has(ve),Ue=he.getClearColor(),Pe=he.getClearAlpha(),We=Ue.r,Xe=Ue.g,ze=Ue.b;Ae?(x[0]=We,x[1]=Xe,x[2]=ze,x[3]=Pe,R.clearBufferuiv(R.COLOR,0,x)):(p[0]=We,p[1]=Xe,p[2]=ze,p[3]=Pe,R.clearBufferiv(R.COLOR,0,p))}else Z|=R.COLOR_BUFFER_BIT}q&&(Z|=R.DEPTH_BUFFER_BIT),K&&(Z|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",ae,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),he.dispose(),H.dispose(),Q.dispose(),me.dispose(),_.dispose(),v.dispose(),X.dispose(),F.dispose(),de.dispose(),k.dispose(),be.dispose(),be.removeEventListener("sessionstart",tc),be.removeEventListener("sessionend",nc),Yn.stop()};function pe(A){A.preventDefault(),mc("WebGLRenderer: Context Lost."),C=!0}function ae(){mc("WebGLRenderer: Context Restored."),C=!1;const A=Te.autoReset,q=te.enabled,K=te.autoUpdate,Z=te.needsUpdate,Y=te.type;ge(),Te.autoReset=A,te.enabled=q,te.autoUpdate=K,te.needsUpdate=Z,te.type=Y}function Ie(A){Mt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ze(A){const q=A.target;q.removeEventListener("dispose",Ze),pt(q)}function pt(A){ct(A),me.remove(A)}function ct(A){const q=me.get(A).programs;q!==void 0&&(q.forEach(function(K){k.releaseProgram(K)}),A.isShaderMaterial&&k.releaseShaderCache(A))}this.renderBufferDirect=function(A,q,K,Z,Y,ve){q===null&&(q=it);const Ae=Y.isMesh&&Y.matrixWorld.determinant()<0,Ue=zh(A,q,K,Z,Y);ue.setMaterial(Z,Ae);let Pe=K.index,We=1;if(Z.wireframe===!0){if(Pe=N.getWireframeAttribute(K),Pe===void 0)return;We=2}const Xe=K.drawRange,ze=K.attributes.position;let tt=Xe.start*We,lt=(Xe.start+Xe.count)*We;ve!==null&&(tt=Math.max(tt,ve.start*We),lt=Math.min(lt,(ve.start+ve.count)*We)),Pe!==null?(tt=Math.max(tt,0),lt=Math.min(lt,Pe.count)):ze!=null&&(tt=Math.max(tt,0),lt=Math.min(lt,ze.count));const _t=lt-tt;if(_t<0||_t===1/0)return;F.setup(Y,Z,Ue,K,Pe);let bt,dt=De;if(Pe!==null&&(bt=D.get(Pe),dt=ee,dt.setIndex(bt)),Y.isMesh)Z.wireframe===!0?(ue.setLineWidth(Z.wireframeLinewidth*ce()),dt.setMode(R.LINES)):dt.setMode(R.TRIANGLES);else if(Y.isLine){let He=Z.linewidth;He===void 0&&(He=1),ue.setLineWidth(He*ce()),Y.isLineSegments?dt.setMode(R.LINES):Y.isLineLoop?dt.setMode(R.LINE_LOOP):dt.setMode(R.LINE_STRIP)}else Y.isPoints?dt.setMode(R.POINTS):Y.isSprite&&dt.setMode(R.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)Ts("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),dt.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(fe.get("WEBGL_multi_draw"))dt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const He=Y._multiDrawStarts,mt=Y._multiDrawCounts,st=Y._multiDrawCount,qt=Pe?D.get(Pe).bytesPerElement:1,bi=me.get(Z).currentProgram.getUniforms();for(let Yt=0;Yt<st;Yt++)bi.setValue(R,"_gl_DrawID",Yt),dt.render(He[Yt]/qt,mt[Yt])}else if(Y.isInstancedMesh)dt.renderInstances(tt,_t,Y.count);else if(K.isInstancedBufferGeometry){const He=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,mt=Math.min(K.instanceCount,He);dt.renderInstances(tt,_t,mt)}else dt.render(tt,_t)};function un(A,q,K){A.transparent===!0&&A.side===ut&&A.forceSinglePass===!1?(A.side=Ot,A.needsUpdate=!0,Us(A,q,K),A.side=Hn,A.needsUpdate=!0,Us(A,q,K),A.side=ut):Us(A,q,K)}this.compile=function(A,q,K=null){K===null&&(K=A),M=Q.get(K),M.init(q),L.push(M),K.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),A!==K&&A.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),M.setupLights();const Z=new Set;return A.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const ve=Y.material;if(ve)if(Array.isArray(ve))for(let Ae=0;Ae<ve.length;Ae++){const Ue=ve[Ae];un(Ue,K,Y),Z.add(Ue)}else un(ve,K,Y),Z.add(ve)}),M=L.pop(),Z},this.compileAsync=function(A,q,K=null){const Z=this.compile(A,q,K);return new Promise(Y=>{function ve(){if(Z.forEach(function(Ae){me.get(Ae).currentProgram.isReady()&&Z.delete(Ae)}),Z.size===0){Y(A);return}setTimeout(ve,10)}fe.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let an=null;function Bh(A){an&&an(A)}function tc(){Yn.stop()}function nc(){Yn.start()}const Yn=new vh;Yn.setAnimationLoop(Bh),typeof self<"u"&&Yn.setContext(self),this.setAnimationLoop=function(A){an=A,be.setAnimationLoop(A),A===null?Yn.stop():Yn.start()},be.addEventListener("sessionstart",tc),be.addEventListener("sessionend",nc),this.render=function(A,q){if(q!==void 0&&q.isCamera!==!0){Mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),be.enabled===!0&&be.isPresenting===!0&&(be.cameraAutoUpdate===!0&&be.updateCamera(q),q=be.getCamera()),A.isScene===!0&&A.onBeforeRender(T,A,q,b),M=Q.get(A,L.length),M.init(q),L.push(M),Le.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),J.setFromProjectionMatrix(Le,pn,q.reversedDepth),Me=this.localClippingEnabled,j=se.init(this.clippingPlanes,Me),y=H.get(A,S.length),y.init(),S.push(y),be.enabled===!0&&be.isPresenting===!0){const ve=T.xr.getDepthSensingMesh();ve!==null&&Ir(ve,q,-1/0,T.sortObjects)}Ir(A,q,0,T.sortObjects),y.finish(),T.sortObjects===!0&&y.sort(_e,Be),Oe=be.enabled===!1||be.isPresenting===!1||be.hasDepthSensing()===!1,Oe&&he.addToRenderList(y,A),this.info.render.frame++,j===!0&&se.beginShadows();const K=M.state.shadowsArray;te.render(K,A,q),j===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=y.opaque,Y=y.transmissive;if(M.setupLights(),q.isArrayCamera){const ve=q.cameras;if(Y.length>0)for(let Ae=0,Ue=ve.length;Ae<Ue;Ae++){const Pe=ve[Ae];sc(Z,Y,A,Pe)}Oe&&he.render(A);for(let Ae=0,Ue=ve.length;Ae<Ue;Ae++){const Pe=ve[Ae];ic(y,A,Pe,Pe.viewport)}}else Y.length>0&&sc(Z,Y,A,q),Oe&&he.render(A),ic(y,A,q);b!==null&&w===0&&(Ee.updateMultisampleRenderTarget(b),Ee.updateRenderTargetMipmap(b)),A.isScene===!0&&A.onAfterRender(T,A,q),F.resetDefaultState(),E=-1,P=null,L.pop(),L.length>0?(M=L[L.length-1],j===!0&&se.setGlobalState(T.clippingPlanes,M.state.camera)):M=null,S.pop(),S.length>0?y=S[S.length-1]:y=null};function Ir(A,q,K,Z){if(A.visible===!1)return;if(A.layers.test(q.layers)){if(A.isGroup)K=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(q);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||J.intersectsSprite(A)){Z&&$e.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Le);const Ae=X.update(A),Ue=A.material;Ue.visible&&y.push(A,Ae,Ue,K,$e.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||J.intersectsObject(A))){const Ae=X.update(A),Ue=A.material;if(Z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),$e.copy(A.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),$e.copy(Ae.boundingSphere.center)),$e.applyMatrix4(A.matrixWorld).applyMatrix4(Le)),Array.isArray(Ue)){const Pe=Ae.groups;for(let We=0,Xe=Pe.length;We<Xe;We++){const ze=Pe[We],tt=Ue[ze.materialIndex];tt&&tt.visible&&y.push(A,Ae,tt,K,$e.z,ze)}}else Ue.visible&&y.push(A,Ae,Ue,K,$e.z,null)}}const ve=A.children;for(let Ae=0,Ue=ve.length;Ae<Ue;Ae++)Ir(ve[Ae],q,K,Z)}function ic(A,q,K,Z){const{opaque:Y,transmissive:ve,transparent:Ae}=A;M.setupLightsView(K),j===!0&&se.setGlobalState(T.clippingPlanes,K),Z&&ue.viewport(O.copy(Z)),Y.length>0&&Is(Y,q,K),ve.length>0&&Is(ve,q,K),Ae.length>0&&Is(Ae,q,K),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function sc(A,q,K,Z){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;M.state.transmissionRenderTarget[Z.id]===void 0&&(M.state.transmissionRenderTarget[Z.id]=new di(1,1,{generateMipmaps:!0,type:fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float")?es:xn,minFilter:li,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:rt.workingColorSpace}));const ve=M.state.transmissionRenderTarget[Z.id],Ae=Z.viewport||O;ve.setSize(Ae.z*T.transmissionResolutionScale,Ae.w*T.transmissionResolutionScale);const Ue=T.getRenderTarget(),Pe=T.getActiveCubeFace(),We=T.getActiveMipmapLevel();T.setRenderTarget(ve),T.getClearColor(I),V=T.getClearAlpha(),V<1&&T.setClearColor(16777215,.5),T.clear(),Oe&&he.render(K);const Xe=T.toneMapping;T.toneMapping=Vn;const ze=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),M.setupLightsView(Z),j===!0&&se.setGlobalState(T.clippingPlanes,Z),Is(A,K,Z),Ee.updateMultisampleRenderTarget(ve),Ee.updateRenderTargetMipmap(ve),fe.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let lt=0,_t=q.length;lt<_t;lt++){const bt=q[lt],{object:dt,geometry:He,material:mt,group:st}=bt;if(mt.side===ut&&dt.layers.test(Z.layers)){const qt=mt.side;mt.side=Ot,mt.needsUpdate=!0,rc(dt,K,Z,He,mt,st),mt.side=qt,mt.needsUpdate=!0,tt=!0}}tt===!0&&(Ee.updateMultisampleRenderTarget(ve),Ee.updateRenderTargetMipmap(ve))}T.setRenderTarget(Ue,Pe,We),T.setClearColor(I,V),ze!==void 0&&(Z.viewport=ze),T.toneMapping=Xe}function Is(A,q,K){const Z=q.isScene===!0?q.overrideMaterial:null;for(let Y=0,ve=A.length;Y<ve;Y++){const Ae=A[Y],{object:Ue,geometry:Pe,group:We}=Ae;let Xe=Ae.material;Xe.allowOverride===!0&&Z!==null&&(Xe=Z),Ue.layers.test(K.layers)&&rc(Ue,q,K,Pe,Xe,We)}}function rc(A,q,K,Z,Y,ve){A.onBeforeRender(T,q,K,Z,Y,ve),A.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Y.onBeforeRender(T,q,K,Z,A,ve),Y.transparent===!0&&Y.side===ut&&Y.forceSinglePass===!1?(Y.side=Ot,Y.needsUpdate=!0,T.renderBufferDirect(K,q,Z,Y,A,ve),Y.side=Hn,Y.needsUpdate=!0,T.renderBufferDirect(K,q,Z,Y,A,ve),Y.side=ut):T.renderBufferDirect(K,q,Z,Y,A,ve),A.onAfterRender(T,q,K,Z,Y,ve)}function Us(A,q,K){q.isScene!==!0&&(q=it);const Z=me.get(A),Y=M.state.lights,ve=M.state.shadowsArray,Ae=Y.state.version,Ue=k.getParameters(A,Y.state,ve,q,K),Pe=k.getProgramCacheKey(Ue);let We=Z.programs;Z.environment=A.isMeshStandardMaterial?q.environment:null,Z.fog=q.fog,Z.envMap=(A.isMeshStandardMaterial?v:_).get(A.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&A.envMap===null?q.environmentRotation:A.envMapRotation,We===void 0&&(A.addEventListener("dispose",Ze),We=new Map,Z.programs=We);let Xe=We.get(Pe);if(Xe!==void 0){if(Z.currentProgram===Xe&&Z.lightsStateVersion===Ae)return oc(A,Ue),Xe}else Ue.uniforms=k.getUniforms(A),A.onBeforeCompile(Ue,T),Xe=k.acquireProgram(Ue,Pe),We.set(Pe,Xe),Z.uniforms=Ue.uniforms;const ze=Z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ze.clippingPlanes=se.uniform),oc(A,Ue),Z.needsLights=Vh(A),Z.lightsStateVersion=Ae,Z.needsLights&&(ze.ambientLightColor.value=Y.state.ambient,ze.lightProbe.value=Y.state.probe,ze.directionalLights.value=Y.state.directional,ze.directionalLightShadows.value=Y.state.directionalShadow,ze.spotLights.value=Y.state.spot,ze.spotLightShadows.value=Y.state.spotShadow,ze.rectAreaLights.value=Y.state.rectArea,ze.ltc_1.value=Y.state.rectAreaLTC1,ze.ltc_2.value=Y.state.rectAreaLTC2,ze.pointLights.value=Y.state.point,ze.pointLightShadows.value=Y.state.pointShadow,ze.hemisphereLights.value=Y.state.hemi,ze.directionalShadowMap.value=Y.state.directionalShadowMap,ze.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,ze.spotShadowMap.value=Y.state.spotShadowMap,ze.spotLightMatrix.value=Y.state.spotLightMatrix,ze.spotLightMap.value=Y.state.spotLightMap,ze.pointShadowMap.value=Y.state.pointShadowMap,ze.pointShadowMatrix.value=Y.state.pointShadowMatrix),Z.currentProgram=Xe,Z.uniformsList=null,Xe}function ac(A){if(A.uniformsList===null){const q=A.currentProgram.getUniforms();A.uniformsList=gr.seqWithValue(q.seq,A.uniforms)}return A.uniformsList}function oc(A,q){const K=me.get(A);K.outputColorSpace=q.outputColorSpace,K.batching=q.batching,K.batchingColor=q.batchingColor,K.instancing=q.instancing,K.instancingColor=q.instancingColor,K.instancingMorph=q.instancingMorph,K.skinning=q.skinning,K.morphTargets=q.morphTargets,K.morphNormals=q.morphNormals,K.morphColors=q.morphColors,K.morphTargetsCount=q.morphTargetsCount,K.numClippingPlanes=q.numClippingPlanes,K.numIntersection=q.numClipIntersection,K.vertexAlphas=q.vertexAlphas,K.vertexTangents=q.vertexTangents,K.toneMapping=q.toneMapping}function zh(A,q,K,Z,Y){q.isScene!==!0&&(q=it),Ee.resetTextureUnits();const ve=q.fog,Ae=Z.isMeshStandardMaterial?q.environment:null,Ue=b===null?T.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:ji,Pe=(Z.isMeshStandardMaterial?v:_).get(Z.envMap||Ae),We=Z.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Xe=!!K.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),ze=!!K.morphAttributes.position,tt=!!K.morphAttributes.normal,lt=!!K.morphAttributes.color;let _t=Vn;Z.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(_t=T.toneMapping);const bt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,dt=bt!==void 0?bt.length:0,He=me.get(Z),mt=M.state.lights;if(j===!0&&(Me===!0||A!==P)){const Bt=A===P&&Z.id===E;se.setState(Z,A,Bt)}let st=!1;Z.version===He.__version?(He.needsLights&&He.lightsStateVersion!==mt.state.version||He.outputColorSpace!==Ue||Y.isBatchedMesh&&He.batching===!1||!Y.isBatchedMesh&&He.batching===!0||Y.isBatchedMesh&&He.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&He.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&He.instancing===!1||!Y.isInstancedMesh&&He.instancing===!0||Y.isSkinnedMesh&&He.skinning===!1||!Y.isSkinnedMesh&&He.skinning===!0||Y.isInstancedMesh&&He.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&He.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&He.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&He.instancingMorph===!1&&Y.morphTexture!==null||He.envMap!==Pe||Z.fog===!0&&He.fog!==ve||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==se.numPlanes||He.numIntersection!==se.numIntersection)||He.vertexAlphas!==We||He.vertexTangents!==Xe||He.morphTargets!==ze||He.morphNormals!==tt||He.morphColors!==lt||He.toneMapping!==_t||He.morphTargetsCount!==dt)&&(st=!0):(st=!0,He.__version=Z.version);let qt=He.currentProgram;st===!0&&(qt=Us(Z,q,Y));let bi=!1,Yt=!1,ss=!1;const xt=qt.getUniforms(),Gt=He.uniforms;if(ue.useProgram(qt.program)&&(bi=!0,Yt=!0,ss=!0),Z.id!==E&&(E=Z.id,Yt=!0),bi||P!==A){ue.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),xt.setValue(R,"projectionMatrix",A.projectionMatrix),xt.setValue(R,"viewMatrix",A.matrixWorldInverse);const Ht=xt.map.cameraPosition;Ht!==void 0&&Ht.setValue(R,Se.setFromMatrixPosition(A.matrixWorld)),xe.logarithmicDepthBuffer&&xt.setValue(R,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&xt.setValue(R,"isOrthographic",A.isOrthographicCamera===!0),P!==A&&(P=A,Yt=!0,ss=!0)}if(Y.isSkinnedMesh){xt.setOptional(R,Y,"bindMatrix"),xt.setOptional(R,Y,"bindMatrixInverse");const Bt=Y.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),xt.setValue(R,"boneTexture",Bt.boneTexture,Ee))}Y.isBatchedMesh&&(xt.setOptional(R,Y,"batchingTexture"),xt.setValue(R,"batchingTexture",Y._matricesTexture,Ee),xt.setOptional(R,Y,"batchingIdTexture"),xt.setValue(R,"batchingIdTexture",Y._indirectTexture,Ee),xt.setOptional(R,Y,"batchingColorTexture"),Y._colorsTexture!==null&&xt.setValue(R,"batchingColorTexture",Y._colorsTexture,Ee));const Jt=K.morphAttributes;if((Jt.position!==void 0||Jt.normal!==void 0||Jt.color!==void 0)&&Ne.update(Y,K,qt),(Yt||He.receiveShadow!==Y.receiveShadow)&&(He.receiveShadow=Y.receiveShadow,xt.setValue(R,"receiveShadow",Y.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Gt.envMap.value=Pe,Gt.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&q.environment!==null&&(Gt.envMapIntensity.value=q.environmentIntensity),Gt.dfgLUT!==void 0&&(Gt.dfgLUT.value=Kx()),Yt&&(xt.setValue(R,"toneMappingExposure",T.toneMappingExposure),He.needsLights&&kh(Gt,ss),ve&&Z.fog===!0&&oe.refreshFogUniforms(Gt,ve),oe.refreshMaterialUniforms(Gt,Z,ne,$,M.state.transmissionRenderTarget[A.id]),gr.upload(R,ac(He),Gt,Ee)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(gr.upload(R,ac(He),Gt,Ee),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&xt.setValue(R,"center",Y.center),xt.setValue(R,"modelViewMatrix",Y.modelViewMatrix),xt.setValue(R,"normalMatrix",Y.normalMatrix),xt.setValue(R,"modelMatrix",Y.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const Bt=Z.uniformsGroups;for(let Ht=0,Ur=Bt.length;Ht<Ur;Ht++){const $n=Bt[Ht];de.update($n,qt),de.bind($n,qt)}}return qt}function kh(A,q){A.ambientLightColor.needsUpdate=q,A.lightProbe.needsUpdate=q,A.directionalLights.needsUpdate=q,A.directionalLightShadows.needsUpdate=q,A.pointLights.needsUpdate=q,A.pointLightShadows.needsUpdate=q,A.spotLights.needsUpdate=q,A.spotLightShadows.needsUpdate=q,A.rectAreaLights.needsUpdate=q,A.hemisphereLights.needsUpdate=q}function Vh(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(A,q,K){const Z=me.get(A);Z.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),me.get(A.texture).__webglTexture=q,me.get(A.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:K,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,q){const K=me.get(A);K.__webglFramebuffer=q,K.__useDefaultFramebuffer=q===void 0};const Gh=R.createFramebuffer();this.setRenderTarget=function(A,q=0,K=0){b=A,U=q,w=K;let Z=!0,Y=null,ve=!1,Ae=!1;if(A){const Pe=me.get(A);if(Pe.__useDefaultFramebuffer!==void 0)ue.bindFramebuffer(R.FRAMEBUFFER,null),Z=!1;else if(Pe.__webglFramebuffer===void 0)Ee.setupRenderTarget(A);else if(Pe.__hasExternalTextures)Ee.rebindTextures(A,me.get(A.texture).__webglTexture,me.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const ze=A.depthTexture;if(Pe.__boundDepthTexture!==ze){if(ze!==null&&me.has(ze)&&(A.width!==ze.image.width||A.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ee.setupDepthRenderbuffer(A)}}const We=A.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Ae=!0);const Xe=me.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Xe[q])?Y=Xe[q][K]:Y=Xe[q],ve=!0):A.samples>0&&Ee.useMultisampledRTT(A)===!1?Y=me.get(A).__webglMultisampledFramebuffer:Array.isArray(Xe)?Y=Xe[K]:Y=Xe,O.copy(A.viewport),W.copy(A.scissor),G=A.scissorTest}else O.copy(Ge).multiplyScalar(ne).floor(),W.copy(Fe).multiplyScalar(ne).floor(),G=Ve;if(K!==0&&(Y=Gh),ue.bindFramebuffer(R.FRAMEBUFFER,Y)&&Z&&ue.drawBuffers(A,Y),ue.viewport(O),ue.scissor(W),ue.setScissorTest(G),ve){const Pe=me.get(A.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+q,Pe.__webglTexture,K)}else if(Ae){const Pe=q;for(let We=0;We<A.textures.length;We++){const Xe=me.get(A.textures[We]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+We,Xe.__webglTexture,K,Pe)}}else if(A!==null&&K!==0){const Pe=me.get(A.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Pe.__webglTexture,K)}E=-1},this.readRenderTargetPixels=function(A,q,K,Z,Y,ve,Ae,Ue=0){if(!(A&&A.isWebGLRenderTarget)){Mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=me.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ae!==void 0&&(Pe=Pe[Ae]),Pe){ue.bindFramebuffer(R.FRAMEBUFFER,Pe);try{const We=A.textures[Ue],Xe=We.format,ze=We.type;if(!xe.textureFormatReadable(Xe)){Mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xe.textureTypeReadable(ze)){Mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=A.width-Z&&K>=0&&K<=A.height-Y&&(A.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ue),R.readPixels(q,K,Z,Y,Re.convert(Xe),Re.convert(ze),ve))}finally{const We=b!==null?me.get(b).__webglFramebuffer:null;ue.bindFramebuffer(R.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(A,q,K,Z,Y,ve,Ae,Ue=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=me.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ae!==void 0&&(Pe=Pe[Ae]),Pe)if(q>=0&&q<=A.width-Z&&K>=0&&K<=A.height-Y){ue.bindFramebuffer(R.FRAMEBUFFER,Pe);const We=A.textures[Ue],Xe=We.format,ze=We.type;if(!xe.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xe.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const tt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,tt),R.bufferData(R.PIXEL_PACK_BUFFER,ve.byteLength,R.STREAM_READ),A.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ue),R.readPixels(q,K,Z,Y,Re.convert(Xe),Re.convert(ze),0);const lt=b!==null?me.get(b).__webglFramebuffer:null;ue.bindFramebuffer(R.FRAMEBUFFER,lt);const _t=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Du(R,_t,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,tt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,ve),R.deleteBuffer(tt),R.deleteSync(_t),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,q=null,K=0){const Z=Math.pow(2,-K),Y=Math.floor(A.image.width*Z),ve=Math.floor(A.image.height*Z),Ae=q!==null?q.x:0,Ue=q!==null?q.y:0;Ee.setTexture2D(A,0),R.copyTexSubImage2D(R.TEXTURE_2D,K,0,0,Ae,Ue,Y,ve),ue.unbindTexture()};const Hh=R.createFramebuffer(),Wh=R.createFramebuffer();this.copyTextureToTexture=function(A,q,K=null,Z=null,Y=0,ve=null){ve===null&&(Y!==0?(Ts("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ve=Y,Y=0):ve=0);let Ae,Ue,Pe,We,Xe,ze,tt,lt,_t;const bt=A.isCompressedTexture?A.mipmaps[ve]:A.image;if(K!==null)Ae=K.max.x-K.min.x,Ue=K.max.y-K.min.y,Pe=K.isBox3?K.max.z-K.min.z:1,We=K.min.x,Xe=K.min.y,ze=K.isBox3?K.min.z:0;else{const Jt=Math.pow(2,-Y);Ae=Math.floor(bt.width*Jt),Ue=Math.floor(bt.height*Jt),A.isDataArrayTexture?Pe=bt.depth:A.isData3DTexture?Pe=Math.floor(bt.depth*Jt):Pe=1,We=0,Xe=0,ze=0}Z!==null?(tt=Z.x,lt=Z.y,_t=Z.z):(tt=0,lt=0,_t=0);const dt=Re.convert(q.format),He=Re.convert(q.type);let mt;q.isData3DTexture?(Ee.setTexture3D(q,0),mt=R.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Ee.setTexture2DArray(q,0),mt=R.TEXTURE_2D_ARRAY):(Ee.setTexture2D(q,0),mt=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,q.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,q.unpackAlignment);const st=R.getParameter(R.UNPACK_ROW_LENGTH),qt=R.getParameter(R.UNPACK_IMAGE_HEIGHT),bi=R.getParameter(R.UNPACK_SKIP_PIXELS),Yt=R.getParameter(R.UNPACK_SKIP_ROWS),ss=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,bt.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,bt.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,We),R.pixelStorei(R.UNPACK_SKIP_ROWS,Xe),R.pixelStorei(R.UNPACK_SKIP_IMAGES,ze);const xt=A.isDataArrayTexture||A.isData3DTexture,Gt=q.isDataArrayTexture||q.isData3DTexture;if(A.isDepthTexture){const Jt=me.get(A),Bt=me.get(q),Ht=me.get(Jt.__renderTarget),Ur=me.get(Bt.__renderTarget);ue.bindFramebuffer(R.READ_FRAMEBUFFER,Ht.__webglFramebuffer),ue.bindFramebuffer(R.DRAW_FRAMEBUFFER,Ur.__webglFramebuffer);for(let $n=0;$n<Pe;$n++)xt&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,me.get(A).__webglTexture,Y,ze+$n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,me.get(q).__webglTexture,ve,_t+$n)),R.blitFramebuffer(We,Xe,Ae,Ue,tt,lt,Ae,Ue,R.DEPTH_BUFFER_BIT,R.NEAREST);ue.bindFramebuffer(R.READ_FRAMEBUFFER,null),ue.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(Y!==0||A.isRenderTargetTexture||me.has(A)){const Jt=me.get(A),Bt=me.get(q);ue.bindFramebuffer(R.READ_FRAMEBUFFER,Hh),ue.bindFramebuffer(R.DRAW_FRAMEBUFFER,Wh);for(let Ht=0;Ht<Pe;Ht++)xt?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Jt.__webglTexture,Y,ze+Ht):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Jt.__webglTexture,Y),Gt?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Bt.__webglTexture,ve,_t+Ht):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Bt.__webglTexture,ve),Y!==0?R.blitFramebuffer(We,Xe,Ae,Ue,tt,lt,Ae,Ue,R.COLOR_BUFFER_BIT,R.NEAREST):Gt?R.copyTexSubImage3D(mt,ve,tt,lt,_t+Ht,We,Xe,Ae,Ue):R.copyTexSubImage2D(mt,ve,tt,lt,We,Xe,Ae,Ue);ue.bindFramebuffer(R.READ_FRAMEBUFFER,null),ue.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Gt?A.isDataTexture||A.isData3DTexture?R.texSubImage3D(mt,ve,tt,lt,_t,Ae,Ue,Pe,dt,He,bt.data):q.isCompressedArrayTexture?R.compressedTexSubImage3D(mt,ve,tt,lt,_t,Ae,Ue,Pe,dt,bt.data):R.texSubImage3D(mt,ve,tt,lt,_t,Ae,Ue,Pe,dt,He,bt):A.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,ve,tt,lt,Ae,Ue,dt,He,bt.data):A.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,ve,tt,lt,bt.width,bt.height,dt,bt.data):R.texSubImage2D(R.TEXTURE_2D,ve,tt,lt,Ae,Ue,dt,He,bt);R.pixelStorei(R.UNPACK_ROW_LENGTH,st),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,qt),R.pixelStorei(R.UNPACK_SKIP_PIXELS,bi),R.pixelStorei(R.UNPACK_SKIP_ROWS,Yt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,ss),ve===0&&q.generateMipmaps&&R.generateMipmap(mt),ue.unbindTexture()},this.initRenderTarget=function(A){me.get(A).__webglFramebuffer===void 0&&Ee.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ee.setTextureCube(A,0):A.isData3DTexture?Ee.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ee.setTexture2DArray(A,0):Ee.setTexture2D(A,0),ue.unbindTexture()},this.resetState=function(){U=0,w=0,b=null,ue.reset(),F.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}}function Fi(...i){return i.map(([e,t,n],s)=>({start:e,name:t,width:n,end:i[s+1]?.[0]??1}))}const qi=[{id:"sahil",name:"Fener Sahili",surface:"Asfalt",color:"#168e9b",description:"Rıhtımdan Fener Burnu’na, Ayışığı Koyu çevresindeki uzun kıyı yoluna uzan.",waypoints:[[0,4,0],[0,4,78],[20,5,143],[78,8,187],[147,13,176],[199,18,118],[241,15,77],[239,11,24],[247,10,-28],[275,11,-68],[297,13,-111],[300,16,-153],[284,18,-190],[255,17,-216],[222,13,-219],[200,10,-196],[187,8,-158],[187,8,-112],[191,8,-8],[121,5,-22],[83,4,-66],[39,4,-90],[3,4,-61],[0,4,-28]],sectors:Fi([0,"Rıhtım",19],[.17,"Sahil Yolu",18],[.37,"Fener Burnu",17.2],[.51,"Ayışığı Koyu",16.8],[.7,"Lodos Feneri",17.2],[.79,"Mendirek",18],[.9,"Balıkçı Koyu",18.4]),charges:[.43,.77]},{id:"orman",name:"Kereste Ormanı",surface:"Ahşap",color:"#568153",description:"Tomruk iskelesinden geç. Yüksek ahşap köprüde çizgini koru.",waypoints:[[0,6,0],[1,6,62],[-25,8,114],[-70,11,151],[-123,17,141],[-157,21,92],[-145,23,41],[-158,20,-9],[-210,14,-45],[-235,9,-101],[-201,7,-148],[-128,6,-148],[-78,7,-113],[-27,7,-84],[-2,6,-45]],sectors:Fi([0,"Tomruk İskelesi",17.6],[.18,"Orman Sırtı",16.6],[.37,"Yüksek Köprü",15.9],[.59,"Testere Bendi",16.4],[.82,"Kereste Deposu",17.2]),charges:[.28,.72]},{id:"kanyon",name:"Kızıl Kanyon",surface:"Sıkıştırılmış toprak",color:"#c45d37",description:"Dar boğazı çık, masa kayasının çevresindeki çift virajı dön.",waypoints:[[0,6,0],[0,8,77],[32,11,129],[86,16,145],[144,24,128],[190,27,163],[233,31,198],[283,33,183],[303,29,131],[278,24,75],[217,17,47],[177,12,21],[178,9,-31],[143,7,-77],[85,5,-96],[25,5,-82],[1,6,-43]],sectors:Fi([0,"Kuru Dere",18.6],[.19,"Dar Boğaz",16.3],[.37,"Masa Kayası",17.4],[.58,"Kızıl Yamaç",17.9],[.81,"Dere Yatağı",18.6]),charges:[.31,.68]},{id:"kar",name:"Çamlı Geçit",surface:"Karlı asfalt",color:"#5893ba",description:"Kar sınırına tırman. İnişteki iki uzun firketeye erken frenle.",waypoints:[[0,9,0],[0,12,67],[-23,17,124],[-76,22,137],[-137,28,105],[-191,34,105],[-220,38,146],[-258,42,176],[-303,39,156],[-317,34,107],[-286,28,49],[-231,22,19],[-164,20,27],[-119,16,5],[-121,13,-44],[-96,10,-89],[-48,8,-97],[-9,8,-67],[0,8,-28]],sectors:Fi([0,"Kayak İstasyonu",18],[.18,"Çam Sınırı",16.1],[.38,"Zirve Firkete",16.5],[.61,"Dağ Evleri",17.2],[.82,"Vadi İnişi",18.1]),charges:[.24,.71]},{id:"bag",name:"Bağ Yolu",surface:"Köy asfaltı",color:"#9669a4",description:"Taş evlerin arasından geçip bağ teraslarındaki S virajına gir.",waypoints:[[0,5,0],[0,6,57],[29,8,103],[86,11,107],[121,15,143],[157,19,183],[216,22,177],[244,19,128],[232,14,76],[199,11,21],[223,8,-22],[218,7,-71],[171,8,-95],[119,9,-81],[69,8,-105],[20,6,-91],[0,5,-47]],sectors:Fi([0,"Köy Meydanı",17.7],[.18,"Taş Duvar",16.1],[.35,"Bağ Terasları",16.7],[.59,"Zeytinlik",17.3],[.8,"Harman Yolu",18]),charges:[.28,.68]},{id:"liman",name:"Gece Limanı",surface:"Islak asfalt",color:"#30718c",description:"Islak viyadüğü geçip pompa istasyonunda art arda yön değiştir.",waypoints:[[0,4,0],[0,4,95],[42,5,180],[135,7,205],[235,10,175],[270,17,112],[320,28,55],[320,30,-30],[278,25,-98],[186,18,-117],[120,11,-84],[60,6,-135],[12,4,-104],[-4,4,-52]],sectors:Fi([0,"İskele Düzlüğü",19],[.22,"Konteyner Geçidi",16.3],[.41,"Asma Viyadük",17.8],[.66,"Pompa İstasyonu",16.1],[.88,"Finiş Koridoru",18.5]),charges:[.628,.864]}];function mo(i){const e=qi.find(t=>t.id===i);if(!e)throw new RangeError("Bilinmeyen pist: "+i);return e}const Er=3;function Gn(){return{s:0,u:0,width:0,heading:0,curvature:0,sector:0,center:new z,tangent:new z,right:new z}}function xo(i,e){return Math.atan2(Math.sin(i-e),Math.cos(i-e))}function Sh(i,e,t){const n=t.center,s=t.tangent,r=i.x-n.x,a=i.y-n.y,o=i.z-n.z,c=e.x-i.x,l=e.y-i.y,u=e.z-i.z,h=r*s.x+a*s.y+o*s.z,d=c*s.x+l*s.y+u*s.z;if(d<=1e-7||h>=0||h+d<0)return null;const f=-h/d,g=(r+f*c)*t.right.x+(o+f*u)*t.right.z;return Math.abs(g)>t.halfWidth||Math.abs(a+f*l)>3.5?null:f}function Ml(i,e,t){return Sh(i,e,t)!==null}function jx(i){const e=i.sectors,t=new ah(i.waypoints.map(([f,g,m])=>new z(f,g,m)),!0,"centripetal");t.arcLengthDivisions=8192,t.updateArcLengths();const n=t.getLength(),s=Math.ceil(n/.74),r=n/s,a=[],o=f=>(f%n+n)%n;function c(f){const g=e.findIndex(y=>f<y.end),m=e[g],x=.008,p=(y,M,S)=>y+(M-y)*S*S*(3-2*S);return f<m.start+x?p(e[(g+e.length-1)%e.length].width,m.width,(f-m.start+x)/(2*x)):f>m.end-x?p(m.width,e[(g+1)%e.length].width,(f-m.end+x)/(2*x)):m.width}for(let f=0;f<s;f++){const g=Gn();g.s=f*r,g.u=f/s,t.getPointAt(g.u,g.center),g.width=c(g.u),g.sector=e.findIndex(m=>g.u<m.end),a.push(g)}for(let f=0;f<s;f++){const g=a[f],m=a[(f+s-1)%s],x=a[(f+1)%s];g.tangent.subVectors(x.center,m.center).normalize(),g.heading=Math.atan2(g.tangent.x,g.tangent.z),g.right.set(-g.tangent.z,0,g.tangent.x).normalize()}for(let f=0;f<s;f++){const g=a[(f+s-1)%s],m=a[(f+1)%s];a[f].curvature=xo(m.heading,g.heading)/(2*r)}function l(f,g=Gn()){const m=o(f),x=Math.min(s-1,Math.floor(m/r)),p=m/r-x,y=a[x],M=a[(x+1)%s];return g.s=m,g.u=m/n,g.sector=e.findIndex(S=>g.u<S.end),g.center.lerpVectors(y.center,M.center,p),g.tangent.lerpVectors(y.tangent,M.tangent,p).normalize(),g.right.set(-g.tangent.z,0,g.tangent.x).normalize(),g.width=y.width+(M.width-y.width)*p,g.heading=Math.atan2(g.tangent.x,g.tangent.z),g.curvature=y.curvature+(M.curvature-y.curvature)*p,g}function u(f,g,m,x=Gn()){let p=1/0,y=0;function M(S,L){for(let T=0;T<L;T++){const C=(S+T+s)%s,U=a[C].center,w=a[(C+1)%s].center,b=w.x-U.x,E=w.z-U.z,P=Math.max(0,Math.min(1,((f-U.x)*b+(g-U.z)*E)/(b*b+E*E))),O=f-U.x-P*b,W=g-U.z-P*E,G=O*O+W*W;G<p&&(p=G,y=(C+P)*r)}}return m!==void 0&&M(Math.floor(o(m)/r)-18,37),p>625&&M(0,s),l(y,x)}function h(f,g=0,m){const x=l(f);return{s:x.s,center:x.center.addScaledVector(x.right,g),tangent:x.tangent,right:x.right,halfWidth:(m??x.width)/2}}function d(f,g,m,x,p){const y=g*n;return{id:f,s:y,length:p,offset:m,width:x,gate:h(y,m,x)}}return{course:i,length:n,at:l,near:u,sectors:e,finish:h(0),gates:[.105,.23,.35,.47,.6,.72,.84,.94].map(f=>h(f*n)),strips:[d(0,i.charges[0],2,8.4,13),d(1,i.charges[1],-4.1,4.3,10)]}}const yl=new Map;function Jo(i){const e=yl.get(i);if(e)return e;const t=jx(mo(i));return yl.set(i,t),t}let le=Jo(qi[0].id);function Jx(i){return le=Jo(i),le}function go(i){const e=Jo(i),t=96,n=Array.from({length:t},(m,x)=>e.at(x/t*e.length).center),s=n.map(m=>m.x),r=n.map(m=>m.z),a=Math.min(...s),o=Math.max(...s),c=Math.min(...r),l=Math.max(...r),u=Math.min(100/(o-a),68/(l-c)),h=(a+o)/2,d=(c+l)/2,f=n.map(m=>({x:56+(m.x-h)*u,y:40-(m.z-d)*u}));return{path:f.map((m,x)=>(x===0?"M":"L")+m.x.toFixed(1)+","+m.y.toFixed(1)).join(" ")+" Z",start:f[0],length:e.length}}const Tr=2,Zt=1/60,ma=(i,e,t)=>Math.max(e,Math.min(t,i)),fr=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),Qx={rally:{top:52,acceleration:11,steer:1,grip:1},hatch:{top:49,acceleration:12.4,steer:1.1,grip:1.05},gt:{top:58,acceleration:11.6,steer:.93,grip:.97},roadster:{top:55,acceleration:12.2,steer:1.13,grip:1.06},pickup:{top:46,acceleration:10.5,steer:.84,grip:1.08},muscle:{top:61,acceleration:12,steer:.88,grip:.91},buggy:{top:50,acceleration:13,steer:1.04,grip:.96}},eg={sahil:1,liman:1,orman:.91,kanyon:.84,kar:.78,bag:.98};class tg{kind="rally";position=new z;previous=new z;velocity=new z;frame=Gn();yaw=0;previousYaw=0;pitch=0;roll=0;s=0;speed=0;energy=45;drift=!1;turbo=!1;contact=!1;impact=!1;lateral=0;steering=0;grip=0;driftTime=0;impactCooldown=0;constructor(){this.reset()}reset(e=0,t=0){this.energy=45,this.place(e,t)}recover(e){this.place(e,12)}charge(e){this.energy=ma(this.energy+e,0,100)}place(e,t){const n=le.at(e,this.frame);this.s=n.s,this.speed=t,this.position.copy(n.center),this.position.y+=.8,this.previous.copy(this.position),this.previousYaw=this.yaw=n.heading,this.velocity.set(Math.sin(this.yaw)*t,0,Math.cos(this.yaw)*t),this.pitch=-Math.asin(n.tangent.y),this.roll=this.steering=this.grip=this.driftTime=this.impactCooldown=this.lateral=0,this.turbo=this.contact=this.impact=this.drift=!1}step(e,t){this.previous.copy(this.position),this.previousYaw=this.yaw,this.impact=this.contact=!1,this.impactCooldown=Math.max(0,this.impactCooldown-e),this.turbo=t.turbo&&this.energy>1e-4&&!t.brake,this.turbo&&this.charge(-32*e),this.steering=fr(this.steering,ma(t.steer,-1,1),10,e);const n=t.brake&&Math.abs(t.steer)>.32&&this.speed>=20;this.grip=fr(this.grip,Number(n),n?5:3.5,e);const s=ma(this.speed/5,.34,1)*(2.13-.014*Math.min(this.speed,58)),r=Qx[this.kind],a=this.steering*r.steer*s*(1+.32*this.grip);this.yaw-=a*e;const o=Math.sin(this.yaw),c=Math.cos(this.yaw);let l=this.velocity.x*o+this.velocity.z*c,u=-this.velocity.x*c+this.velocity.z*o;if(u*=Math.exp(-(7.1-5.15*this.grip)*eg[le.course.id]*r.grip*e),t.brake)l=Math.sign(l)*Math.max(0,Math.abs(l)-(n?13.8:22)*e);else if(t.gas||this.turbo){const x=this.turbo?r.top+20:r.top;if(l<x){const p=r.acceleration*(1-.52*Math.max(0,l)/r.top)+(this.turbo?13:0);l=Math.min(x,l+p*e)}else l=Math.max(x,l-6*e)}else l=Math.sign(l)*Math.max(0,Math.abs(l)-(1.15+57e-5*l*l)*e);const h=Math.abs(a)*(.66-.38*this.grip);l*=Math.exp(-h*e),this.velocity.set(o*l-c*u,0,c*l+o*u);const d=Math.max(1,Math.ceil(this.velocity.length()*e/.66)),f=e/d;for(let x=0;x<d;x++)this.move(f);const g=this.frame;this.speed=this.velocity.length(),this.drift=n&&!this.contact&&this.velocity.dot(g.tangent)>10,this.driftTime=this.drift&&!this.turbo?this.driftTime+e:0,this.driftTime>.5&&this.charge(14*e);const m=o*Math.sin(g.heading)+c*Math.cos(g.heading);this.pitch=fr(this.pitch,-Math.asin(g.tangent.y)*m,9,e),this.roll=fr(this.roll,this.steering*(.08+.17*this.grip)*Math.min(this.speed/30,1),6,e)}move(e){const t=this.position,n=this.velocity;t.x+=n.x*e,t.z+=n.z*e;const s=le.near(t.x,t.z,this.s,this.frame);this.s=s.s,t.y=s.center.y+.8,this.lateral=(t.x-s.center.x)*s.right.x+(t.z-s.center.z)*s.right.z;const r=s.width*.5-1.36;if(Math.abs(this.lateral)<r)return;const a=Math.sign(this.lateral),o=a*s.right.x,c=a*s.right.z,l=Math.abs(this.lateral)-r;t.x-=l*o,t.z-=l*c,this.lateral=a*r;const u=n.x*o+n.z*c;u>0&&(n.x-=u*o,n.z-=u*c,this.impactCooldown<=0&&u>2&&(n.multiplyScalar(1-Math.min(.24,.055+u/130)),this.impact=!0,this.impactCooldown=.55)),this.contact=!0}}const xa=i=>"starlit.neon-akinti.circuit.v2."+i,wh=12002;function ng(){try{return globalThis.localStorage??null}catch{return null}}function xs(i){return typeof i=="number"&&Number.isFinite(i)&&i>0}function ig(i,e){return{courseId:le.course.id,trackVersion:Er,physicsVersion:Tr,count:e.length,duration:i,samples:e}}function Sl(i,e,t=le.course.id){if(!i||typeof i!="object"||e===null)return!1;const n=i;if(n.courseId!==t||n.trackVersion!==Er||n.physicsVersion!==Tr||!xs(n.duration)||Math.abs(n.duration-e)>5e-4||!Array.isArray(n.samples)||n.count!==n.samples.length||n.samples.length<2||n.samples.length>wh)return!1;let s=-1;for(const r of n.samples){if(!Array.isArray(r)||r.length!==5||!r.every(h=>typeof h=="number"&&Number.isFinite(h)))return!1;const[a,o,c,l,u]=r;if(a<0||a<=s||a>n.duration+5e-4||Math.max(Math.abs(o),Math.abs(l),Math.abs(c))>5e3||Math.abs(u)>1e5)return!1;s=a}return n.samples[0][0]===0&&Math.abs(s-n.duration)<=5e-4}function Ar(i,e,t){const n=Math.atan2(Math.sin(e-i),Math.cos(e-i));return i+n*t}function sg(i,e){if(!i||!Number.isFinite(e)||e<0||e>=i.duration)return null;const t=i.samples;let n=0,s=t.length-1;for(;s-n>1;){const c=n+s>>>1;t[c][0]<=e?n=c:s=c}const r=t[n],a=t[s],o=(e-r[0])/(a[0]-r[0]);return{x:r[1]+(a[1]-r[1])*o,y:r[2]+(a[2]-r[2])*o,z:r[3]+(a[3]-r[3])*o,yaw:Ar(r[4],a[4],o)}}class vo{constructor(e=ng(),t=le.course.id){this.courseId=t,this.storage=e;try{const n=e?.getItem(xa(this.courseId));if(!n||n.length>3e6)return;const s=JSON.parse(n);if(s?.trackVersion!==Er||s?.physicsVersion!==Tr)return;xs(s.bestRace)&&(this.bestRace=s.bestRace),xs(s.bestLap)&&(this.bestLap=s.bestLap),Sl(s.ghost,this.bestLap,this.courseId)&&(this.ghost=s.ghost)}catch{}}bestRace=null;bestLap=null;ghost=null;storage;finish(e,t,n){const s=xs(e)&&(this.bestRace===null||e<this.bestRace),r=xs(t)&&(this.bestLap===null||t<this.bestLap);if(s&&(this.bestRace=e),r&&(this.bestLap=t,this.ghost=Sl(n,t,this.courseId)?n:null),(s||r)&&this.storage){const a={trackVersion:Er,physicsVersion:Tr,bestLap:this.bestLap,bestRace:this.bestRace};try{this.storage.setItem(xa(this.courseId),JSON.stringify({...a,ghost:this.ghost}))}catch{try{this.storage.setItem(xa(this.courseId),JSON.stringify(a))}catch{}}}return{newRaceRecord:s,newLapRecord:r}}}const wl=20;function ti(i){if(i==null||!Number.isFinite(i)||i<0)return"—";const e=Math.round(i*1e3);return String(Math.floor(e/6e4)).padStart(2,"0")+":"+String(Math.floor(e/1e3)%60).padStart(2,"0")+"."+String(e%1e3).padStart(3,"0")}function rg(i){return i<=95?"Altın":i<=110?"Gümüş":i<=135?"Bronz":null}function El(i,e,t){const n=i.previous,s=i.position,r=a=>Math.round(a*1e3)/1e3;return[t,r(n.x+(s.x-n.x)*e),r(n.y+(s.y-n.y)*e),r(n.z+(s.z-n.z)*e),Math.round(Ar(i.previousYaw,i.yaw,e)*1e4)/1e4]}class Tl{records;lap=1;elapsed=0;lapTime=0;nextGate=1;wrongWay=!1;missedGate=!1;lapValid=!0;valid=!0;usedStrips=new Set;result=null;laps=[];active=!1;lapStart=0;lastGateDistance=0;reverseSeconds=0;warningUntil=0;referenceGhost=null;samples=[];nextSampleTick=1;fastestLap=null;fastestGhost=null;constructor(e=new vo){this.records=e}start(e){this.active=!0,this.lap=1,this.lapStart=this.elapsed=this.lapTime=0,this.nextGate=1,this.lapValid=this.valid=!0,this.lastGateDistance=this.reverseSeconds=this.warningUntil=0,this.wrongWay=this.missedGate=!1,this.usedStrips.clear(),this.result=null,this.fastestLap=null,this.fastestGhost=null,this.laps=[],this.referenceGhost=this.records.ghost,this.nextSampleTick=1;const t=e.position;this.samples=[[0,t.x,t.y,t.z,e.yaw]]}recover(){return this.active&&(this.valid=this.lapValid=!1,this.samples=null,this.wrongWay=this.missedGate=!1,this.reverseSeconds=this.warningUntil=0),this.lastGateDistance+4}ghostPose(e=this.lapTime){return this.active?sg(this.referenceGhost,e):null}sampleUntil(e,t,n,s){if(this.samples)for(;this.nextSampleTick/wl<=s-this.lapStart+1e-10;){if(this.nextSampleTick>=wh-1){this.samples=null;return}const r=this.nextSampleTick++/wl,a=Math.min(1,Math.max(0,(r+this.lapStart-t)/n));this.samples.push(El(e,a,r))}}finishLap(e,t,n){const s=n-this.lapStart;this.laps.push({time:s,valid:this.lapValid});const r=El(e,t,s);if(this.lapValid&&(this.fastestLap===null||s<this.fastestLap)&&(this.fastestLap=s,this.fastestGhost=null,this.samples&&(this.samples[this.samples.length-1][0]>=s-1e-8&&this.samples.pop(),this.samples.push(r),this.fastestGhost=ig(s,this.samples))),this.lap===3){this.active=!1,this.elapsed=n,this.lapTime=s;const a=this.records.finish(this.valid?n:null,this.fastestLap,this.fastestGhost);this.result={total:n,laps:[...this.laps],bestLap:this.fastestLap,bestRace:this.records.bestRace,recordLap:this.records.bestLap,valid:this.valid,medal:this.valid?rg(n):null,...a};return}this.lap++,this.lapStart=n,this.nextGate=1,this.lastGateDistance=0,this.lapValid=!0,this.usedStrips.clear(),this.missedGate=!1,this.warningUntil=0,this.nextSampleTick=1,this.samples=[[0,r[1],r[2],r[3],r[4]]]}step(e,t){const n={lapCompleted:!1,finished:!1,charge:0};if(!this.active||e<=0||!Number.isFinite(e))return n;const s=this.elapsed,r=s+e,a=t.previous,o=t.position,c=t.frame.tangent;((o.x-a.x)*c.x+(o.y-a.y)*c.y+(o.z-a.z)*c.z)/e<-2.5?this.reverseSeconds=Math.min(1,this.reverseSeconds+e):this.reverseSeconds=Math.max(0,this.reverseSeconds-e*2),this.reverseSeconds>=.65&&(this.wrongWay=!0),this.reverseSeconds<=.1&&(this.wrongWay=!1);for(const h of le.strips)!this.usedStrips.has(h.id)&&Ml(a,o,h.gate)&&(this.usedStrips.add(h.id),t.charge(25),n.charge+=25);for(let h=0;h<le.gates.length;h++){const d=le.gates[h];Ml(a,o,d)&&(h+1===this.nextGate?(this.lastGateDistance=d.s,this.nextGate=h+1===le.gates.length?0:h+2,this.warningUntil=0):this.nextGate!==0&&h+1>this.nextGate&&(this.warningUntil=r+4))}const u=Sh(a,o,le.finish);if(u!==null)if(this.nextGate===0){const h=s+e*u;if(this.sampleUntil(t,s,e,h),this.finishLap(t,u,h),n.lapCompleted=!0,n.finished=!this.active,n.finished)return n}else s>2&&(this.warningUntil=r+4);return this.sampleUntil(t,s,e,r),this.elapsed=r,this.lapTime=r-this.lapStart,this.missedGate=this.warningUntil>r,n}}const Eh={nitro:"Nitro",kalkan:"Kalkan",dalga:"Dalga"},Al=["nitro","kalkan","dalga"],Th=[["Defne","roadster","#dbb448",17,40.8],["Mert","gt","#4b88b9",4,42.4],["Ece","hatch","#d34c58",23,41.4],["Bora","pickup","#7c99ba",71,39.2],["Sena","muscle","#46846e",9,43.3],["Aras","buggy","#bc7951",36,38.4],["Ada","rally","#e7d3b0",52,40.1]],ci=(i,e,t)=>Math.max(e,Math.min(t,i)),ag=(i,e,t)=>i+ci(e-i,-t,t),Bn=(i,e)=>{const t=le.length;return((e-i+t*.5)%t+t)%t-t*.5};function Rl(i,e){if(e.result)return le.length*3;let t=i.s;e.nextGate===1&&t>le.length*.65&&(t-=le.length);const n=e.nextGate===0?le.length:le.gates[e.nextGate-1].s+1;return(e.lap-1)*le.length+Math.min(t,n)}class og{id;name;kind;color;number;pace;position=new z;previous=new z;frame=Gn();look=Gn();yaw=0;previousYaw=0;pitch=0;roll=0;steer=0;speed=0;turbo=!1;shield=0;pulse=0;boost=0;finishTime=null;distance;lane;lateral;decision=0;slow=0;item=null;itemHold=0;claimNo=0;constructor(e){this.id=e,[this.name,this.kind,this.color,this.number,this.pace]=Th[e],this.distance=5+Math.floor(e/2)*6,this.lane=[-1,1,0,-1,1,0,-1][e],le.at(this.distance,this.frame),this.lateral=this.lane*this.frame.width/3,this.yaw=this.previousYaw=this.frame.heading,this.locate(0),this.previous.copy(this.position),this.decision=.27+e*.11}locate(e){const t=le.at(this.distance,this.frame);this.position.copy(t.center).addScaledVector(t.right,this.lateral),this.position.y+=.8,this.yaw=t.heading-Math.atan2(e,Math.max(this.speed,6)),this.pitch=-Math.asin(t.tangent.y),this.steer=ci(-t.curvature*this.speed*.7+e*.13,-1,1),this.roll=.055*this.steer}}class cg{rivals=[];pickups=[];item=null;shield=0;pulse=0;boost=0;nearby=0;position=8;notice="";bumped=!1;clock=0;playerProgress=0;playerTime=null;playerPrevS=0;cooldown=0;noticeTime=0;claimNo=0;started=!1;constructor(){this.reset()}reset(){this.rivals=Th.map((e,t)=>new og(t)),this.pickups=[];for(const e of[.095,.32,.56,.8])for(const t of[-1,0,1]){const n=le.length*e+t*1.7,s=le.at(n),r=s.center.addScaledVector(s.right,t*s.width/3);r.y+=1.1,this.pickups.push({id:this.pickups.length,s:n,lane:t,position:r,ready:!0,cooldown:0})}this.item=this.playerTime=null,this.shield=this.pulse=this.boost=this.nearby=this.clock=0,this.cooldown=this.noticeTime=this.claimNo=this.playerPrevS=this.playerProgress=0,this.started=this.bumped=!1,this.notice="",this.position=8}recover(e,t){this.playerPrevS=e.s,this.playerProgress=Rl(e,t),this.cooldown=1}message(e){this.notice=e,this.noticeTime=1.5}useItem(e){if(!this.item||this.playerTime!==null||!this.started)return!1;const t=this.item;if(this.item=null,t==="nitro"&&(this.boost=1.9,this.message("Nitro devrede")),t==="kalkan"&&(this.shield=5,this.message("Kalkan açık")),t==="dalga"){this.pulse=.72;let n=0;for(const s of this.rivals)if(s.finishTime===null&&s.position.distanceToSquared(e.position)<324){if(s.shield>0){s.shield=0;continue}s.slow=1.7,s.speed*=.75,n++}this.message(n?"Dalga · "+n+" rakip yavaşladı":"Dalga yayıldı")}return!0}chooseLane(e,t){const n=le.at(e.distance+22,e.look).curvature,s=Math.abs(n)>.009?-Math.sign(n):0;let r=e.lane,a=-1/0;for(const o of[-1,0,1]){if(Math.abs(o-e.lane)>1)continue;const c=o*e.frame.width/3;let l=o===e.lane?5:0;l+=o===s?10:0;for(const u of this.rivals){if(u===e||u.finishTime!==null||Math.abs(u.lateral-c)>3.3)continue;const h=Bn(e.distance,u.distance);h>-5&&h<24&&(l-=(24-h)*(u.speed<e.speed+1?2.1:1.1))}if(t&&Math.abs(t.lateral-c)<3.3){const u=Bn(e.distance,t.s);u>-5&&u<25&&(l-=(25-u)*1.8)}if(!e.item){for(const u of this.pickups)if(u.ready&&u.lane===o){const h=Bn(e.distance,u.s);h>4&&h<27&&(l+=7)}}l>a&&(r=o,a=l)}e.lane=r,e.decision=.46+e.id*.036}rivalItem(e,t){if(!e.item||e.itemHold>0)return;const n=t&&t.position.distanceToSquared(e.position)<196;if(e.item==="nitro"){if(Math.abs(e.frame.curvature)>.018&&e.itemHold>-2)return;e.boost=1.75}else if(e.item==="kalkan")e.shield=5;else{const s=this.rivals.filter(r=>r!==e&&r.finishTime===null&&r.position.distanceToSquared(e.position)<196);if(!n&&!s.length)return;for(const r of s){if(r.shield>0){r.shield=0;continue}r.speed*=.79,r.slow=1.1}n&&t&&this.cooldown<=0&&(this.shield>0?(this.shield=0,this.message("Kalkan darbeyi tuttu")):(t.velocity.multiplyScalar(.82),t.speed=t.velocity.length(),this.message("Rakip dalgası")),this.cooldown=1),e.pulse=.72}e.item=null}pickup(e,t,n){const s=t-e;if(!(s<=0||s>8))for(const r of this.pickups){if(!r.ready)continue;const a=Bn(e,r.s);if(a<0||a>s)continue;const o=le.at(r.s,this.sample);if(!(Math.abs(n-r.lane*o.width/3)>2.5))return r.cooldown=1.05,r.ready=!1,r}}sample=Gn();advanceField(e,t){for(const n of this.pickups)n.cooldown=Math.max(0,n.cooldown-e),n.ready=n.cooldown===0;for(const n of this.rivals){if(n.previous.copy(n.position),n.previousYaw=n.yaw,n.finishTime!==null)continue;n.shield=Math.max(0,n.shield-e),n.boost=Math.max(0,n.boost-e),n.pulse=Math.max(0,n.pulse-e),n.turbo=n.boost>0,n.slow=Math.max(0,n.slow-e),n.itemHold-=e,n.decision-=e,n.decision<=0&&this.chooseLane(n,t),this.rivalItem(n,t);const s=le.at(n.distance+Math.min(23,n.speed*.56),n.look),r=Math.max(Math.abs(n.frame.curvature),Math.abs(s.curvature)*.88),a=Math.sqrt((14.8+n.id*.45)/Math.max(.003,r));let o=Math.max(15,Math.min(n.pace+(n.turbo?12:0),a))*(n.slow>0?.73:1);for(const d of this.rivals){if(d===n||d.finishTime!==null||Math.abs(d.lateral-n.lateral)>2)continue;const f=Bn(n.distance,d.distance);f>0&&f<6.1&&(o=Math.min(o,Math.max(8,d.speed+(f-4)*2.5)))}if(t&&Math.abs(t.lateral-n.lateral)<2.1){const d=Bn(n.distance,t.s);d>0&&d<6.2&&(o=Math.min(o,Math.max(9,t.speed+(d-4)*2)))}n.speed=ag(n.speed,o,e*(o<n.speed?20:n.turbo?17:10+n.id*.35));const c=n.distance,l=n.lane*n.frame.width/3,u=ci((l-n.lateral)*2,-4.7,4.7);n.lateral+=u*e;const h=n.speed*e/ci(1+n.lateral*n.frame.curvature,.76,1.24);if(n.distance+=h,n.locate(u),!n.item){const d=this.pickup(c,n.distance,n.lateral);d&&(n.item=Al[(d.id+n.id+n.claimNo++)%3],n.itemHold=.7+.23*n.id)}if(n.distance>=3*le.length){const d=ci((3*le.length-c)/h,0,1);n.finishTime=this.clock+e*d}}this.clock+=e}step(e,t,n){if(this.playerTime!==null||!Number.isFinite(e)||e<=0)return;if(!this.started){this.started=!0;for(const r of this.rivals)r.speed=15+r.id*.48}if(this.bumped=!1,this.cooldown=Math.max(0,this.cooldown-e),this.shield=Math.max(0,this.shield-e),this.pulse=Math.max(0,this.pulse-e),this.noticeTime=Math.max(0,this.noticeTime-e),this.noticeTime||(this.notice=""),this.playerProgress=Rl(t,n),!this.item&&!n.result){const r=Bn(this.playerPrevS,t.s),a=this.pickup(this.playerPrevS,this.playerPrevS+r,t.lateral);a&&(this.item=Al[(this.claimNo+++Math.floor(a.id/3))%3],this.message(Eh[this.item]+" alındı"))}this.playerPrevS=t.s,this.boost>0&&(t.velocity.dot(t.frame.tangent)>0&&t.speed<66&&(t.velocity.addScaledVector(t.frame.tangent,Math.min(66-t.speed,16*e)),t.velocity.y=0,t.speed=t.velocity.length()),this.boost=Math.max(0,this.boost-e)),this.advanceField(e,t);let s=1/0;for(const r of this.rivals){if(r.finishTime!==null)continue;const a=Bn(t.s,r.distance),o=t.lateral-r.lateral;if(s=Math.min(s,r.position.distanceTo(t.position)),!(this.cooldown>0||Math.abs(a)>3.6||Math.abs(o)>1.7)){if(this.cooldown=.65,this.bumped=!0,this.shield>0){this.shield=0,r.speed*=.86;continue}t.velocity.multiplyScalar(a>0?.89:.98).addScaledVector(t.frame.right,(o>=0?1:-1)*2.6),t.speed=t.velocity.length(),r.speed*=a>0?.98:.86,r.lane=ci(r.lane+(o>=0?-1:1),-1,1),r.decision=.5}}this.nearby=ci(1-s/30,0,1),n.result&&(this.playerTime=n.result.total),this.position=1+this.rivals.filter(r=>r.finishTime!==null?this.playerTime===null||r.finishTime<this.playerTime:r.distance>this.playerProgress).length}finalize(e,t){if(!t.result)return;this.playerTime=t.result.total;const n=this.rivals.map(s=>({p:s.position.clone(),q:s.previous.clone(),y:s.yaw,py:s.previousYaw,pitch:s.pitch,roll:s.roll}));for(let s=0;s<2400&&this.rivals.some(r=>r.finishTime===null);s++)this.advanceField(.1,null);this.rivals.forEach((s,r)=>{const a=n[r];s.position.copy(a.p),s.previous.copy(a.q),s.yaw=a.y,s.previousYaw=a.py,s.pitch=a.pitch,s.roll=a.roll}),this.position=this.standings().find(s=>s.player).rank}standings(){const e=[{name:"Sen",color:"#dd5d3a",player:!0,time:this.playerTime,distance:this.playerProgress},...this.rivals.map(t=>({name:t.name,color:t.color,player:!1,time:t.finishTime,distance:t.distance}))];return e.sort((t,n)=>t.time!==null&&n.time!==null?t.time-n.time:t.time!==null?-1:n.time!==null?1:n.distance-t.distance),e.map(({name:t,color:n,player:s,time:r},a)=>({name:t,color:n,player:s,time:r,rank:a+1}))}}const lg=[12,9,7,5,4,3,2,1];function hg(i){const e=qi.findIndex(t=>t.id===i);return[0,2,3].map(t=>qi[(e+t)%qi.length].id)}class ug{field=new Map;scored=new Set;clear(){this.field.clear(),this.scored.clear()}score(e,t){if(!this.scored.has(e)){this.scored.add(e);for(const n of t){const s=this.field.get(n.name)??{name:n.name,player:n.player,points:0,total:0,wins:0};s.points+=lg[n.rank-1]??0,s.total+=n.time??1/0,n.rank===1&&s.wins++,this.field.set(s.name,s)}}}standings(){return[...this.field.values()].sort((e,t)=>t.points-e.points||t.wins-e.wins||e.total-t.total||e.name.localeCompare(t.name,"tr")).map((e,t)=>({...e,rank:t+1}))}}function fg(){const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.fillStyle="#edb539",e.fillRect(0,0,128,128),e.strokeStyle="#403c31",e.lineWidth=8,e.strokeRect(6,6,116,116),e.save(),e.translate(66,65),e.rotate(.65),e.fillStyle="#343529",e.beginPath(),e.roundRect(-8,-5,16,46,8),e.fill(),e.beginPath(),e.arc(0,-13,20,-Math.PI*.26,Math.PI*1.28),e.lineTo(-6,-15),e.lineTo(6,-15),e.closePath(),e.fill(),e.fillStyle="#edb539",e.beginPath(),e.arc(0,32,3,0,Math.PI*2),e.fill(),e.restore();const t=new Go(i);return t.colorSpace=Vt,t}class dg{group=new mn;tokens=[];shields=[];waves=[];constructor(e){const t=fg(),n=new En({map:t,roughness:.65,emissive:"#65390a",emissiveIntensity:.3}),s=new En({color:"#e7a739",metalness:.24,roughness:.55}),r=new Ln(1.5,1.5,.36),a=[s,s,s,s,n,n];for(const h of e.pickups){const d=new at(r,a);this.tokens.push(d),this.group.add(d),this.place(d,h,0)}const o=new Xn(1,20,10),c=new Ko(.9,1,40),l=new Nt({color:"#69d2dc",transparent:!0,opacity:.18,depthWrite:!1,wireframe:!0}),u=new Nt({color:"#ffd35b",transparent:!0,opacity:.56,depthWrite:!1,side:ut});for(let h=0;h<=e.rivals.length;h++){const d=new at(o,l);d.scale.set(1.65,1.35,2.5),d.visible=!1;const f=new at(c,u);f.rotation.x=-Math.PI/2,f.visible=!1,this.group.add(d,f),this.shields.push(d),this.waves.push(f)}}place(e,t,n){e.position.copy(t.position),e.position.y+=.16*Math.sin(n*2.4+t.s),e.rotation.set(.08,n*1.45+t.lane,.12)}update(e,t,n,s){if(this.group.visible=s,!!s){for(let r=0;r<this.tokens.length;r++){const a=this.tokens[r],o=e.pickups[r];a.visible=o.ready&&t.distanceToSquared(o.position)<25e3,a.visible&&this.place(a,o,n)}for(let r=0;r<this.shields.length;r++){const a=e.rivals[r-1],o=r===0?e:a,c=r===0?t:a.position,l=this.shields[r],u=this.waves[r];l.visible=o.shield>0,u.visible=o.pulse>0,l.visible&&l.position.copy(c),u.visible&&(u.position.copy(c),u.position.y-=.55,u.scale.setScalar(1+14*Math.max(0,1-o.pulse)))}}}}function ga(i){const e=new Set,t=new Set,n=new Set;i.traverse(s=>{s instanceof jo&&"shadow"in s&&s.shadow.dispose(),s instanceof Pr&&s.dispose();const r=s;if(r.geometry&&e.add(r.geometry),r.material)for(const a of Array.isArray(r.material)?r.material:[r.material])t.add(a)});for(const s of t){for(const r of Object.values(s))r instanceof Pt&&n.add(r);if(s instanceof Ft)for(const r of Object.values(s.uniforms))r.value instanceof Pt&&n.add(r.value);s.dispose()}for(const s of n)s.dispose();for(const s of e)s.dispose();i.clear()}const ie=(i=0,e=0,t=0)=>new z(i,e,t),Ah=ie(0,1,0),Tt=Math.PI*2;function gt(i,e,t=0,n=0){return i.center.clone().addScaledVector(i.right,e).addScaledVector(i.tangent,n).addScaledVector(Ah,t)}function qn(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}function hi(i,e,t){const n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"));const s=new Go(n);return s.colorSpace=Vt,s.anisotropy=4,s}class ni{constructor(e,t){this.geometry=e,this.mat=t}matrices=[];colors=[];object=new St;add(e,t,n,s=0){this.object.position.copy(e),this.object.scale.copy(t),typeof s=="number"?this.object.rotation.set(0,s,0):this.object.quaternion.copy(s),this.object.updateMatrix(),this.matrices.push(this.object.matrix.clone()),this.colors.push(new ke(n))}flush(e){if(!this.matrices.length){this.geometry.dispose();return}const t=new Pr(this.geometry,this.mat,this.matrices.length);for(let n=0;n<this.matrices.length;n++)t.setMatrixAt(n,this.matrices[n]),t.setColorAt(n,this.colors[n]);t.receiveShadow=t.castShadow=!0,e.add(t),this.matrices.length=this.colors.length=0}}function pg(){const i=[-.5,0,-.5,0,.5,-.5,.5,0,-.5,-.5,0,.5,0,.5,.5,.5,0,.5],e=new ot;e.setAttribute("position",new qe(i,3)),e.setIndex([0,1,2,3,5,4,0,3,4,0,4,1,1,4,5,1,5,2,0,2,5,0,5,3]);const t=e.toNonIndexed();return e.dispose(),t.computeVertexNormals(),t}function mg(){const i=[],e=[];for(let n=0;n<=8;n++){const s=n/8,r=.5*Math.pow(Math.sin(Math.PI*s),.72),a=.35*Math.sin(s*Math.PI)-.21*s*s;if(i.push(-r,a,s,0,a+.09*r,s,r,a-.035*Math.sin(s*17),s),n<8){const o=n*3;e.push(o,o+3,o+1,o+1,o+3,o+4,o+1,o+4,o+2,o+2,o+4,o+5)}}const t=new ot;return t.setAttribute("position",new qe(i,3)),t.setIndex(e),t.computeVertexNormals(),t}class xg{mat=new Pn({color:"white",flatShading:!0,side:ut});box=new ni(new Ln(1,1,1),this.mat);pole=new ni(new pi(.5,.5,1,12),this.mat);cone=new ni(new Ho(.5,1,10),this.mat);rock=new ni(new $o(.55,0),this.mat);leaf=new ni(mg(),this.mat);roof=new ni(pg(),this.mat);oval=new ni(new Xn(.5,9,5),this.mat);beam(e,t,n,s,r,a=!1){const o=t.clone().sub(e);(a?this.pole:this.box).add(e.clone().lerp(t,.5),ie(n,o.length(),s),r,new Cn().setFromUnitVectors(Ah,o.normalize()))}finish(e){for(const t of[this.box,this.pole,this.cone,this.rock,this.leaf,this.roof,this.oval])t.flush(e)}}function ii(i,e,t,n,s=0,r=le.length,a=8){const o=[],c=[],l=[],u=Math.max(1,Math.ceil((r-s)/2));for(let f=0;f<=u;f++){const g=s+(r-s)*f/u,m=le.at(g),x=e(m);for(let p=0;p<2;p++){const y=gt(m,x[p],t[p]);o.push(y.x,y.y,y.z),c.push(p,(g-s)/a)}if(f<u){const p=f*2;l.push(p,p+1,p+2,p+1,p+3,p+2)}}const h=new ot;h.setAttribute("position",new qe(o,3)),h.setAttribute("uv",new qe(c,2)),h.setIndex(l),h.computeVertexNormals();const d=new at(h,n);return d.receiveShadow=!0,i.add(d),d}function gg(i,e,t,n,s,r,a,o){const c=qn(a),l=88,u=[],h=[],d=[],f=[],g=[],m=[];for(let M=0;M<l;M++){const S=M/l*Tt,L=Math.cos(S),T=Math.sin(S),C=Math.pow(.5+.5*Math.sin(S*7+1.1),2),U=s*(.37+C*.48+c()*.22+.19*Math.sin(3*S)),w=t*(.95+c()*.1);d.push(ie(e.x+w*.76*L,n-28,e.z+w*.76*T)),f.push(ie(e.x+(w-30)*L,n+U*.38,e.z+(w-30)*T)),m.push(ie(e.x+(w-7)*L,n+U*(.77+c()*.1),e.z+(w-7)*T)),g.push(ie(e.x+w*L,n+U,e.z+w*T))}function x(M,S,L,T){u.push(...M.toArray(),...S.toArray(),...L.toArray());for(let C=0;C<3;C++)h.push(T.r,T.g,T.b)}const p=[new ke(r),new ke(r).multiplyScalar(.83),new ke("#fbfcff")];for(let M=0;M<l;M++){const S=(M+1)%l;for(const[L,T]of[[d,f],[f,m],[m,g]].entries()){const C=T[0],U=T[1],w=(o&&L===2?p[2]:p[M%2]).clone();w.multiplyScalar(.83+.2*c()),x(C[M],C[S],U[M],w),x(C[S],U[S],U[M],w.clone().multiplyScalar(.93))}}const y=new ot;y.setAttribute("position",new qe(u,3)),y.setAttribute("color",new qe(h,3)),y.computeVertexNormals(),i.add(new at(y,new Pn({vertexColors:!0,flatShading:!0,side:ut})))}function vg(i,e,t,n){const s=qn(n),r=hi(1536,512,o=>{const c=o.createLinearGradient(0,0,0,512);c.addColorStop(0,e),c.addColorStop(.31,e),c.addColorStop(.58,t),c.addColorStop(1,t),o.fillStyle=c,o.fillRect(0,0,1536,512);for(let l=0;l<48;l++){const u=s()*1536,h=146+s()*91,d=3+s()*14,f=Array.from({length:7},()=>({dx:(s()-.5)*d*4.5,dy:s()*d*.36,rad:d*(.3+s()*.65)}));for(const g of[-1536,0,1536])for(const m of f)o.fillStyle="rgba(255,250,230,.53)",o.beginPath(),o.ellipse(u+g+m.dx,h+m.dy,m.rad*1.9,m.rad*.65,0,0,Tt),o.fill()}}),a=new at(new Xn(1250,36,16),new Nt({map:r,side:Ot,depthWrite:!1,fog:!1,toneMapped:!1}));return a.renderOrder=-100,a.frustumCulled=!1,i.add(a),a}function Rh(i,e,t,n,s=!1){i.pole.add(e.clone().add(ie(0,t*.25,0)),ie(t*.081,t*.52,t*.081),"#72573d",n);const r=s?["#244f51","#346865","#477c76"]:["#234d3b","#39684b","#588459"];for(let a=0;a<3;a++){const o=t*(.47-a*.085),c=t*(.53-a*.065),l=e.clone().add(ie(a*.04,t*(.37+a*.195),0));i.cone.add(l,ie(o,c,o),r[a],n+a*.53),s&&i.cone.add(l.clone().add(ie(0,.085*c,0)),ie(o*.87,c*.91,o*.87),"#def1ed",n+a*.53)}}function _g(i,e,t,n){const s=ie(Math.cos(n)*t*.09,0,Math.sin(n)*t*.09),r=e.clone().add(ie(0,t*.48,0)).addScaledVector(s,.23),a=e.clone().add(ie(0,t,0)).add(s);i.beam(e,r,t*.052,t*.052,"#8f674a",!0),i.beam(r,a,t*.044,t*.044,"#a87e50",!0);for(let o=0;o<8;o++){const c=n+o*Tt/8,l=t*(.36+.065*(o%3));i.leaf.add(a,ie(l*.39,l*.86,l),["#397950","#2f7547","#5b9056"][o%3],c)}i.oval.add(a,ie(t*.11,t*.115,t*.12),"#88774a")}function bg(i,e,t,n){i.pole.add(e.clone().add(ie(0,t*.28,0)),ie(t*.087,t*.56,t*.087),"#6f6043",n),i.rock.add(e.clone().add(ie(0,t*.69,0)),ie(t*.71,t*.6,t*.75),"#7c9551",n),i.rock.add(e.clone().add(ie(t*.13,t*.64,-t*.11)),ie(t*.57,t*.52,t*.62),"#66844c",n+.7)}function Mg(i,e,t,n){i.pole.add(e.clone().add(ie(0,t*.3,0)),ie(.35,t*.6,.35),"#705c47"),i.oval.add(e.clone().add(ie(0,t*.55,0)),ie(t*.21,t*.93,t*.21),"#436b47",n)}function is(i,e,t,n,s){return ie(i.x+Math.cos(e)*t+Math.sin(e)*s,i.y+n,i.z-Math.sin(e)*t+Math.cos(e)*s)}function Ds(i,e,t,n,s,r,a,o,c){const l=(u,h,d)=>is(e,t,u,h,d);i.box.add(l(0,s*.5,0),ie(n,s,r),a,t),i.box.add(l(0,s*.075,0),ie(n*1.021,s*.15,r*1.022),"#aa987f",t),i.roof.add(l(0,s,0),ie(n*1.16,n*.66,r*1.12),o,t),i.box.add(l(n*.25,s+n*.15,r*.24),ie(n*.085,n*.32,n*.085),"#c8a684",t),i.box.add(l(0,s*.22,-r*.506),ie(n*.16,s*.44,.14),c,t);for(const u of[-1,1]){const h=u*n*.31;i.box.add(l(h,s*.61,-r*.513),ie(n*.18,s*.27,.13),"#f8e3bc",t),i.box.add(l(h,s*.61,-r*.523),ie(n*.126,s*.22,.09),"#284b58",t);for(const d of[-1,1])i.box.add(l(h+d*n*.091,s*.61,-r*.528),ie(n*.047,s*.265,.08),c,t);i.box.add(l(u*n*.507,s*.64,-r*.11),ie(.15,s*.25,r*.19),c,t)}}function Cl(i,e,t){const n=r=>e.clone().add(ie(0,r,0));i.rock.add(n(-.84),ie(t*1.05,4.6,t*.96),"#c69c74",.38),i.pole.add(n(1.1),ie(t*.38,2.3,t*.38),"#f1e4d4");for(let r=0;r<5;r++){const a=t*(.22-.017*r);i.pole.add(n(2+t*(.076+r*.148)),ie(a,t*.151,a),r%2?"#c84f38":"#f6ecdd")}const s=2+.74*t;i.pole.add(n(s),ie(t*.246,t*.036,t*.246),"#334f56"),i.pole.add(n(s+.083*t),ie(t*.126,t*.13,t*.126),"#ffcc73");for(let r=0;r<8;r++){const a=r*Tt/8;i.pole.add(e.clone().add(ie(Math.cos(a)*t*.069,s+t*.075,Math.sin(a)*t*.069)),ie(.19,t*.15,.19),"#314d54")}i.cone.add(n(s+t*.18),ie(t*.217,t*.114,t*.217),"#913f31"),i.pole.add(n(s+t*.26),ie(.22,t*.12,.22),"#354a4e"),i.box.add(e.clone().add(ie(0,t*.43,-t*.092)),ie(t*.042,t*.091,.14),"#294c5c"),Ds(i,e.clone().add(ie(t*.22,0,0)),.2,t*.33,t*.17,t*.39,"#eee1c4","#b85e3d","#336665")}function va(i,e,t,n,s){const r=(a,o,c)=>is(e,n,a,o,c);i.oval.add(r(0,.42,0),ie(t*.35,t*.13,t),"#fff2d2",n),i.oval.add(r(0,.54,0),ie(t*.26,t*.12,t*.8),s,n),i.pole.add(r(0,t*.43,0),ie(.15,t*.85,.15),"#e8d5aa"),i.roof.add(r(0,t*.12,-t*.16),ie(t*.39,t*1.24,.11),"#fdf0ce",n+.18)}function Ch(i,e,t,n=1){const s=(r,a,o)=>is(e,t,r*n,a*n,o*n);for(let r=0;r<3;r++)for(let a=0;a<4-r;a++){const o=a*1.03+r*.51-1.55,c=.49+r*.82,l=5.7+.45*Math.sin(a*.91+r);i.beam(s(o,c,-l/2),s(o,c,l/2),n,n,"#8b5937",!0);for(const u of[-1,1])i.beam(s(o,c,u*l/2),s(o,c,u*(l/2+.04)),.89*n,.89*n,"#e0ad71",!0)}}function yg(i,e,t){const n=(r,a,o)=>is(e,t,r,a,o);Ds(i,e,t,11,5.1,14,"#935338","#514c44","#32514c");const s=n(6,3.4,.5);i.beam(n(5.4,3.4,.5),n(6.8,3.4,.5),.41,.41,"#544837",!0);for(let r=0;r<12;r++){const a=r*Tt/12,o=n(6,3.4+3.2*Math.cos(a),.5+3.2*Math.sin(a)),c=n(6,3.4+3.2*Math.cos(a+Tt/12),.5+3.2*Math.sin(a+Tt/12));i.beam(s,o,.17,.17,"#725439"),i.beam(o,c,.32,.34,"#4c4637"),i.box.add(o,ie(1.2,.35,.5),"#9c7954",t)}Ch(i,n(-8,0,-2),t+.34,1.3)}function Sg(i,e,t,n){const s=(r,a,o)=>is(e,n,r*t,a*t,o*t);i.pole.add(s(0,.49,0),ie(t*.134,t*.98,t*.134),"#668561"),i.oval.add(s(0,.98,0),ie(t*.134,t*.13,t*.134),"#718f64");for(const r of[-1,1]){const a=r>0?.35:.52;i.beam(s(0,a,0),s(r*.24,a+.08,0),t*.098,t*.098,"#688761",!0),i.beam(s(r*.24,a+.08,0),s(r*.24,a+.3,0),t*.097,t*.097,"#759365",!0),i.oval.add(s(r*.24,a+.3,0),ie(t*.095,t*.11,t*.095),"#769564")}}function _a(i,e,t,n,s,r){i.rock.add(e.clone().add(ie(0,n*.19,0)),ie(t*1.68,n*.67,s*1.63),"#cf8054",r);for(let a=0;a<4;a++){const o=[.83,.73,.79,.66][a];i.pole.add(e.clone().add(ie(t*(a%2)*.02,n*(.23+a*.176),0)),ie(t*o,n*.19,s*o),["#ad5944","#c67951","#aa5840","#ce8c63"][a],r)}i.pole.add(e.clone().add(ie(0,n*.848,0)),ie(t*.7,n*.057,s*.7),"#e1a477",r)}function wg(i,e,t,n){const s=(a,o,c)=>is(e,t,a*n,o*n,c*n);i.pole.add(s(0,.42,0),ie(n*.42,n*.84,n*.42),"#e4cd9d",t),i.cone.add(s(0,.95,0),ie(n*.55,n*.33,n*.55),"#977051",t);const r=s(0,.8,-.27);for(let a=0;a<4;a++){const o=.53+a*Math.PI*.5,c=Math.sin(o),l=Math.cos(o);i.beam(r,s(c*.58,.8+l*.58,-.27),.2,.2,"#685645"),i.beam(s(c*.2,.8+l*.2,-.275),s(c*.57,.8+l*.57,-.275),n*.084,n*.062,"#f2e2b9")}}const Qo={sahil:{pavement:"#576368",stripe:"#f3ecce",curb:"#ce5440",base:"#d0b799",rail:"#e7ddc5"},orman:{pavement:"#987149",stripe:"#f1dc9f",curb:"#4f7055",base:"#74533b",rail:"#9c7048"},kanyon:{pavement:"#b47c51",stripe:"#ffedc9",curb:"#aa4833",base:"#9f6045",rail:"#aa8162"},kar:{pavement:"#6f7980",stripe:"#f3d574",curb:"#537caa",base:"#939b9c",rail:"#899ba4"},bag:{pavement:"#74736b",stripe:"#eee4bd",curb:"#925666",base:"#b19c7b",rail:"#aa9577"}};function Ph(i,e,t){const n=hi(i,e,t);return n.wrapT=Ms,n}function Eg(i){const e=Qo[i],t=qn(5391),n=Ph(512,256,s=>{if(s.fillStyle=e.pavement,s.fillRect(0,0,512,256),i==="orman")for(let r=0;r<256;r+=16){const a=75+t()*355;s.fillStyle="rgba(39,23,10,"+(.05+.1*t())+")",s.fillRect(0,r,512,16),s.fillStyle="#67513a",s.fillRect(0,r,512,1.3),s.fillRect(a,r,1.6,16),s.fillStyle="#c09b70",s.fillRect(0,r+1.3,512,.8);for(let o=0;o<15;o++){const c=t()*512,l=r+3+t()*11,u=8+t()*77;s.strokeStyle=t()<.55?"rgba(64,40,22,.24)":"rgba(244,221,172,.32)",s.lineWidth=.5+t()*.6,s.beginPath(),s.moveTo(c,l),s.bezierCurveTo(c+u*.29,l-1.7,c+u*.6,l+1.8,c+u,l),s.stroke()}for(const o of[13,a-5,a+7,497])s.fillStyle="#55493d",s.fillRect(o,r+6,2.1,2.2)}else{for(let r=0;r<12e3;r++){const a=t()<.52;s.fillStyle=a?"rgba(255,254,226,.088)":"rgba(21,24,22,.105)",s.fillRect(t()*512,t()*256,1+t()*1.6,1+t()*1.5)}for(const r of[42,126,213,296,383,465]){const a=s.createLinearGradient(r-12,0,r+12,0);a.addColorStop(0,"rgba(30,25,27,0)"),a.addColorStop(.5,"rgba(30,25,27,.102)"),a.addColorStop(1,"rgba(30,25,27,0)"),s.fillStyle=a,s.fillRect(r-12,0,24,256)}if(i==="kar")for(let r=0;r<1150;r++){const a=Math.pow(t(),2)*22;s.fillStyle="rgba(219,227,225,.33)",s.fillRect(t()<.5?a:510-a,t()*256,1+t()*4,1+t()*7)}}s.fillStyle=e.stripe;for(const r of[512/3,1024/3]){s.fillRect(r-2,0,4,116);for(let a=0;a<75;a++)s.fillStyle="rgba(81,75,64,.15)",s.fillRect(r-2+t()*4,t()*116,.8,1.8);s.fillStyle=e.stripe}s.fillStyle="#f4ebdc",s.fillRect(4,0,3,256),s.fillRect(505,0,3,256)});return new Pn({map:n,side:ut})}function Pl(i,e,t,n,s,r,a){const o=new at(new sn(s,r),new Nt({map:a,side:ut}));o.rotation.y=e.heading+Math.PI,o.position.copy(gt(e,t,n)),i.add(o)}function Ll(i){return hi(192,64,e=>{e.fillStyle="#292e2d",e.fillRect(0,0,192,64),e.fillStyle="#f5c95d",e.fillRect(2,2,188,3),e.fillRect(2,59,188,3),i<0&&(e.translate(192,0),e.scale(-1,1));for(const t of[8,70,132])e.beginPath(),e.moveTo(t,10),e.lineTo(t+21,10),e.lineTo(t+43,32),e.lineTo(t+21,54),e.lineTo(t,54),e.lineTo(t+22,32),e.closePath(),e.fill()})}function Tg(i){const e=Qo[i];return new Pn({side:ut,map:Ph(16,64,t=>{t.fillStyle="#e8dec8",t.fillRect(0,0,16,64),t.fillStyle=e.curb,t.fillRect(0,0,16,32),t.fillStyle="rgba(60,55,44,.19)",t.fillRect(0,0,16,1),t.fillRect(0,32,16,1)})})}function Ag(i,e,t){const n=Qo[t],s=m=>[-m.width*.5,m.width*.5];ii(i,s,[0,0],Eg(t),0,le.length,le.length/Math.round(le.length/8));const r=Tg(t),a=new Pn({color:n.base,side:ut});for(const m of[-1,1]){ii(i,p=>[m*(p.width*.5-.4),m*p.width*.5],[.028,.065],r,0,le.length,le.length/Math.round(le.length/5.2)),ii(i,p=>[m*p.width*.5,m*(p.width*.5+.24)],[.068,-.59],a),ii(i,p=>[m*p.width*.5,m*p.width*.5],[.067,.5],a),ii(i,p=>[m*p.width*.5,m*(p.width*.5+.35)],[.5,.5],a);const x=Math.ceil(le.length/(t==="orman"?5.2:8.7));for(let p=0;p<x;p++){const y=le.at(p/x*le.length),M=le.at((p+1)/x*le.length),S=m*(y.width*.5+.2),L=m*(M.width*.5+.2);if(t==="orman"||t==="kar"||t==="sahil"&&y.sector===0){const C=t==="orman"?1.08:.86;e.box.add(gt(y,S,C*.5),ie(.22,C,.25),n.rail,y.heading),e.beam(gt(y,S,C),gt(M,L,C),t==="orman"?.21:.12,t==="orman"?.19:.11,n.rail),t==="orman"&&e.beam(gt(y,S,.48),gt(M,L,.48),.13,.15,"#71513a")}else e.box.add(gt(y,S,.56),ie(.32,.38,.31),n.rail,y.heading),e.box.add(gt(y,S,.75),ie(.36,.065,.35),p%2?"#eee4d1":n.curb,y.heading)}}const o=new Pn({side:ut,map:hi(256,32,m=>{for(let x=0;x<2;x++)for(let p=0;p<16;p++)m.fillStyle=(x+p)%2?"#292d31":"#f6efe0",m.fillRect(p*16,x*16,16,16)})});ii(i,s,[.035,.035],o,-.6,.6,1.2);const c=hi(768,96,m=>{m.fillStyle=n.curb,m.fillRect(0,0,768,96),m.fillStyle="#f5ead6",m.fillRect(0,7,768,2),m.fillRect(0,86,768,2),m.textBaseline="middle",m.textAlign="center",m.font="bold 49px sans-serif",m.fillText(le.course.name.toLocaleUpperCase("tr-TR"),384,49);for(const x of[18,708])for(let p=0;p<4;p++)m.fillStyle=p%2?"#fff1d6":"#2c3a37",m.fillRect(x+p*9,31,9,17),m.fillStyle=p%2?"#2c3a37":"#fff1d6",m.fillRect(x+p*9,48,9,17)}),l=le.at(14),u=l.width+2.9;for(const m of[-1,1]){const x=m*(u/2);e.box.add(gt(l,x,3.03),ie(.38,6.1,.47),t==="orman"?"#69503b":"#52625e",l.heading),e.box.add(gt(l,x,.58),ie(.82,1.16,.94),n.base,l.heading),e.beam(gt(l,x,4.7),gt(l,x-m*1.3,5.98),.19,.19,n.rail)}e.box.add(gt(l,0,6.2),ie(u+.48,.29,.46),n.rail,l.heading),Pl(i,l,0,5.91,u*.68,1.46,c);const h=[Ll(-1),Ll(1)];let d=-100;for(let m=38;m<le.length-24;m+=4){const x=le.at(m),p=le.at(m+10).heading-le.at(m-10).heading,y=Math.atan2(Math.sin(p),Math.cos(p));if(Math.abs(y)<.35||m-d<68||Math.abs(x.curvature)<.015)continue;const M=le.at(m-23),S=y<0?1:-1,L=-S*(M.width/2+1.8);e.box.add(gt(M,L,1.4),ie(.16,2.8,.18),"#525b53",M.heading),Pl(i,M,L,2.4,3.55,1.18,h[S>0?1:0]),d=m}const f=hi(128,256,m=>{m.fillStyle="#488b79",m.fillRect(0,0,128,256),m.strokeStyle="#eff4bb",m.lineWidth=3,m.strokeRect(3,3,122,250),m.fillStyle="#ccefbc";for(const x of[34,108,182])for(const p of[31,91])m.beginPath(),m.moveTo(p-20,x+30),m.lineTo(p,x),m.lineTo(p+20,x+30),m.lineTo(p,x+18),m.closePath(),m.fill()}),g=le.strips.map(m=>{const x=new Nt({map:f,side:ut});return ii(i,()=>[m.offset-m.width/2,m.offset+m.width/2],[.044,.044],x,m.s,m.s+m.length,m.length),x});return{update(m){g.forEach((x,p)=>x.color.setHex(m?.[p]?6912366:16777215))}}}const Lh={sahil:{sky:"#478dbb",haze:"#c3e8df",land:"#bdc487",ridge:"#6a9da1",seed:14},orman:{sky:"#79a6ad",haze:"#d4ddba",land:"#87965c",ridge:"#597b66",seed:72},kanyon:{sky:"#66a5b9",haze:"#f5d5a1",land:"#d4a278",ridge:"#bb8064",seed:39},kar:{sky:"#5795bb",haze:"#d8e9ed",land:"#d4e6e9",ridge:"#7599ad",seed:68},bag:{sky:"#7faebf",haze:"#f3dfaf",land:"#c2b370",ridge:"#99a37a",seed:22}},Oi=Lt.smoothstep;function Rg(i,e){const t=Math.ceil(le.length/5),n=Array.from({length:t},(b,E)=>le.at(E/t*le.length)),s=n.map(b=>b.center.x),r=n.map(b=>b.center.z),a=Math.min(...s)-107,o=Math.max(...s)+107,c=Math.min(...r)-107,l=Math.max(...r)+107,u=ie((a+o)/2,0,(c+l)/2);function h(b,E){let P=0,O=1/0;for(let W=0;W<n.length;W++){const G=n[W].center,I=G.x-b,V=G.z-E,B=I*I+V*V;B<O&&(P=W,O=B)}return n[P]}function d(b,E){const P=h(b,E),O=b-P.center.x,W=E-P.center.z,G=Math.hypot(O,W),I=O*P.right.x+W*P.right.z,V=Oi(G,10,68),B=1.8*Math.sin(b*.07+E*.037)+4*Math.cos(E*.034-b*.016)+2.7*Math.sin(b*.025+E*.021),$=(O*P.tangent.x+W*P.tangent.z)*P.tangent.y;if(e==="sahil"){const ne=P.center.y-.85+$+V*(B+4);return Lt.lerp(ne,-4.1+.35*Math.sin(E*.16),Oi(I,9,24+3*Math.sin(P.u*60)))}return e==="orman"?P.center.y-4.1+$+V*B-4*Oi(P.u,.32,.42)*(1-Oi(P.u,.49,.63)):P.center.y-1.25+$+V*(B+(e==="kar"?5:2))}function f(b,E){const P=h(b.x,b.z);return Math.hypot(P.center.x-b.x,P.center.z-b.z)>P.width*.5+E}const g=[],m=[],x=[],p=Math.ceil((o-a)/5),y=Math.ceil((l-c)/5),M=new ke,S=new ke(Lh[e].land),L=new ke("#dfc596"),T=new ke("#77a99d");for(let b=0;b<=y;b++)for(let E=0;E<=p;E++){const P=a+(o-a)*E/p,O=c+(l-c)*b/y,W=d(P,O);if(g.push(P,W,O),M.copy(S),e==="sahil"&&(M.lerp(L,1-Oi(W,1,4.1)),M.lerp(T,1-Oi(W,-2,0))),M.multiplyScalar(1+.036*Math.sin(P*.13+O*.08)+.035*Math.cos(P*.022-O*.05)),m.push(M.r,M.g,M.b),E<p&&b<y){const G=b*(p+1)+E;x.push(G,G+p+1,G+1,G+1,G+p+1,G+p+2)}}const C=new ot;C.setAttribute("position",new qe(g,3)),C.setAttribute("color",new qe(m,3)),C.setIndex(x),C.computeVertexNormals();const U=new at(C,new Pn({vertexColors:!0}));if(U.receiveShadow=!0,i.add(U),e!=="sahil"){const b=new at(new sn(2200,2200),new Pn({color:S}));b.rotation.x=-Math.PI/2,b.position.set(u.x,-7,u.z),i.add(b)}function w(b,E,P){const O=le.at(b*le.length),W=gt(O,E*(O.width*.5+P));return W.y=d(W.x,W.z)-.15,W}return{center:u,height:d,clear:f,beside:w}}function Cg(i,e,t,n,s){i.rock.add(ie(e,.4,t),ie(n*1.42,s*2.3,n*1.15),"#a89170",.31),i.pole.add(ie(e,s*.65,t),ie(n*.79,s*.65,n*.68),"#d3b690",.3),i.pole.add(ie(e,s*.96,t),ie(n*.8,.5,n*.69),"#98975b",.3)}function Pg(i,e,t){const n=qn(552),s=hi(384,256,o=>{o.fillStyle="#4aa7aa",o.fillRect(0,0,384,256);for(let c=0;c<440;c++){const l=n()*384,u=n()*256,h=2+n()**3*52;o.fillStyle=n()>.4?"rgba(204,240,215,.30)":"rgba(26,121,139,.21)";for(const d of[l,l-384])o.beginPath(),o.ellipse(d,u,h,.35+n()*.82,-.08,0,Tt),o.fill()}});s.wrapS=s.wrapT=Ms,s.repeat.set(75,75);const r=new at(new sn(2150,2150),new Pn({map:s,color:"#f0ffff"}));r.rotation.x=-Math.PI/2,r.position.set(t.center.x,.18,t.center.z),i.add(r),Cg(e,-31,55,24,3),Cl(e,ie(-31,3,55),22.5);const a=t.beside(.64,-1,27);t.clear(a,5)&&Cl(e,a,17.5),va(e,ie(-24,.2,31),5.7,1.85,"#bc593c"),va(e,ie(-47,.2,47),8.2,.35,"#487b86");for(let o=0;o<34;o++){const c=o%4?-1:1,l=(o*.14857+.015)%1,u=t.beside(l,c,5+n()*6);u.y>1&&t.clear(u,2.2)&&_g(e,u,6.1+n()*3.7,n()*Tt)}for(let o=0;o<5;o++)for(let c=0;c<7;c++){const l=(.04+o*.187+c*.011)%1,u=t.beside(l,-1,17+c%3*9);if(!t.clear(u,6))continue;const h=le.at(l*le.length).heading+Math.PI/2;Ds(e,u,h+(n()-.5)*.3,5+n()*2.4,3.7+n()*3.8,5+n()*3.3,["#f5e9c9","#e5d0a6","#eac9a8","#f3e4ce"][c%4],["#b96742","#a55437","#c4784b"][c%3],c%3?"#387878":"#59708a")}for(let o=0;o<27;o++){const c=t.beside((o+.81)/27,1,18+n()*31);c.y>0||!t.clear(c,4)||(o%5===1?va(e,ie(c.x,.16,c.z),5+n()*3,n()*Tt,"#367a8e"):e.rock.add(ie(c.x,-.32,c.z),ie(2+n()*5,1+n()*2,2+n()*5),"#a79883",n()*Tt))}for(const o of[.09,.68,.78]){const c=le.at(o*le.length),l=gt(c,c.width/2+1.5,-1.15),u=gt(c,c.width/2+17,-1.15);e.beam(l,u,.28,2.6,"#ac8258");for(let h=0;h<=4;h++)for(const d of[-1,1]){const f=gt(c,c.width/2+2+h*3.55,-1.15,d*1.1);e.pole.add(ie(f.x,(f.y+.04)*.5,f.z),ie(.25,f.y+.9,.25),"#705b46")}}return o=>{s.offset.set(o*.0016,o*8e-4)}}function Lg(i,e){const t=qn(155),n=e.beside(.048,1,11);yg(i,n,-.48);for(let s=0;s<155;s++){const r=t(),a=t()<.5?-1:1,o=e.beside(r,a,4.5+Math.pow(t(),.68)*63);!e.clear(o,2.6)||o.distanceTo(n)<12||(Rh(i,o,7+t()*9,t()*Tt),s%6===0&&i.rock.add(o.clone().add(ie(2,.5,2)),ie(2.2,1.2,2.8),"#899080",t()*Tt))}for(let s=2;s<le.length;s+=14){const r=le.at(s),a=gt(r,-r.width*.41,-.65),o=gt(r,r.width*.41,-.65),c=ie(a.x,e.height(a.x,a.z)-.45,a.z),l=ie(o.x,e.height(o.x,o.z)-.45,o.z);i.beam(c,a,.54,.54,"#816347"),i.beam(l,o,.54,.54,"#816347"),i.beam(a,o,.82,.55,"#79553c"),i.beam(c,o,.26,.26,"#a07d57"),i.beam(l,a,.26,.26,"#a07d57")}for(const s of[.08,.18,.7,.74,.83,.88]){const r=e.beside(s,-1,5);e.clear(r,4)&&Ch(i,r,le.at(s*le.length).heading+.4,1.25)}}function Dg(i,e){const t=qn(844);for(let r=0;r<64;r++){const a=(r+.38)/64,o=e.beside(a,r%2?1:-1,13+t()*49),c=10+t()*17,l=9+t()*18;e.clear(o,c*.75)&&_a(i,o,c,l,c*(.65+t()*.4),t()*Tt)}const n=e.beside(.065,1,11),s=n.clone().add(ie(-17,0,6));s.y=e.height(s.x,s.z),_a(i,n,9,16,9,.1),_a(i,s,11,17,10,.8),i.beam(n.clone().add(ie(0,13.7,0)),s.clone().add(ie(0,14.5,0)),3.4,3.5,"#c5835c");for(let r=0;r<93;r++){const a=t(),o=e.beside(a,r%2?1:-1,3+t()*23);e.clear(o,1.8)&&(r%3?Sg(i,o,1.4+t()*2.6,t()*Tt):i.rock.add(o.clone().add(ie(0,.45,0)),ie(2+t()*3,1.5+t(),2+t()*2),"#b97854",t()*Tt))}}function Ig(i,e){const t=qn(439);for(let r=0;r<138;r++){const a=e.beside(t(),r%2?1:-1,5+t()*47);e.clear(a,2.5)&&Rh(i,a,6+t()*8,t()*Tt,!0)}for(let r=0;r<11;r++){const a=(.064+r*.117)%1,o=e.beside(a,r%3?-1:1,12+r%3*5);e.clear(o,5.8)&&Ds(i,o,.27+r*.48,7.5,4.4,9,"#956f52","#e3eff2","#805449")}const n=le.at(le.length*.074),s=[];for(const r of[-1,1]){const a=gt(n,r*(n.width/2+12),0,r*6);a.y=e.height(a.x,a.z);const o=r===1?14:11;i.pole.add(a.clone().add(ie(0,o/2,0)),ie(.54,o,.54),"#6a767a");const c=a.clone().add(ie(0,o,0));i.box.add(c,ie(.7,.6,3.2),"#626c72",n.heading),s.push(c)}for(const r of[-1.1,1.1]){const a=s[0].clone().addScaledVector(n.tangent,r),o=s[1].clone().addScaledVector(n.tangent,r),c=a.clone().lerp(o,.5).add(ie(0,-1,0));i.beam(a,c,.074,.074,"#48525a"),i.beam(c,o,.074,.074,"#48525a");for(let l=0;l<3;l++){const u=.17+l*.31+(r>0?.06:0),h=a.clone().lerp(o,u);h.y-=1-Math.abs(u-.5)*2,i.beam(h,h.clone().add(ie(0,-1.65,0)),.09,.09,"#46595c"),i.box.add(h.clone().add(ie(0,-1.75,0)),ie(1.64,.2,.64),"#b2483a",n.heading)}}}function Ug(i,e){const t=qn(366);wg(i,e.beside(.055,1,14),-.35,12);for(let n=0;n<42;n++){const s=(n+.4)/42,r=e.beside(s,n%3?1:-1,4+t()*11);e.clear(r,1.6)&&Mg(i,r,5+t()*4,t()*Tt)}for(let n=0;n<21;n++){const s=(.028+Math.floor(n/7)*.335+n%7*.013)%1,r=e.beside(s,-1,8+n%3*8);e.clear(r,5)&&Ds(i,r,le.at(s*le.length).heading+1,5+t()*2.5,3.7+t()*3.2,6+t()*2.5,n%3?"#e2cb9d":"#eac6a6","#aa6346","#5a7163")}for(let n=0;n<12;n++){const s=le.at((.13+n*.072)%1*le.length),r=n%3?1:-1;for(let a=0;a<5;a++)for(let o=0;o<10;o++){const c=gt(s,r*(s.width/2+11+a*3.1),0,(o-5)*2.2);e.clear(c,2)&&(c.y=e.height(c.x,c.z)-.1,(o===0||o===9)&&i.pole.add(c.clone().add(ie(0,.84,0)),ie(.14,1.78,.14),"#84694d"),i.pole.add(c.clone().add(ie(0,.48,0)),ie(.15,1.02,.15),"#756143"),i.rock.add(c.clone().add(ie(0,1.16,0)),ie(1.25,1.05,2.35),["#79864c","#6d834c","#8a914c"][o%3],s.heading))}}for(let n=0;n<17;n++){const s=e.beside(t(),n%2?1:-1,26+t()*25);e.clear(s,3.6)&&bg(i,s,4.3+t()*3,t()*Tt)}}function Ng(i,e){const t=Lh[e];i.background=new ke(t.haze),i.fog=new Oo(t.haze,100,e==="kar"?550:630);const n=vg(i,t.sky,t.haze,t.seed),s=new xh("#eef7ff",e==="kar"?"#cbd8dd":"#c2ad82",1.84),r=new fo(e==="kar"?"#fff3dc":"#fff0cf",1.76);r.shadow.mapSize.set(768,768),r.shadow.camera.left=-26,r.shadow.camera.right=26,r.shadow.camera.top=26,r.shadow.camera.bottom=-26,r.shadow.camera.near=1,r.shadow.camera.far=133,r.shadow.normalBias=.08,r.shadow.bias=-3e-4,i.add(r,r.target,s);const a=Rg(i,e),o=new xg;gg(i,a.center,354,-14,e==="kar"?115:e==="kanyon"?66:e==="sahil"?40:57,t.ridge,t.seed+2,e==="kar");const c=e==="sahil"?Pg(i,o,a):null;e==="orman"&&Lg(o,a),e==="kanyon"&&Dg(o,a),e==="kar"&&Ig(o,a),e==="bag"&&Ug(o,a);const l=Ag(i,o,e);o.finish(i);const u=ie(42,72,28);r.position.copy(u);let h=!0;return{update(d,f,g){n.position.copy(f),c?.(d),l.update(g),h&&(r.position.copy(f).add(u),r.target.position.copy(f))},setQuality(d){h=d,r.castShadow=d}}}const Ce=(i,e,t)=>new z(i,e,t),vr=Ce(0,1,0),Fg=Math.PI*2;function Dh(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296)}function Ke(i,e,t=0,n=0){return i.center.clone().addScaledVector(i.right,e).addScaledVector(i.tangent,n).addScaledVector(vr,t)}function Ls(i,e,t){const n=document.createElement("canvas");n.width=i,n.height=e;const s=n.getContext("2d");t(s);const r=new Go(n);return r.colorSpace=Vt,r.anisotropy=4,r}function Og(){const i=Dh(8221);return Ls(256,100,e=>{e.fillStyle="#bcc4c7",e.fillRect(0,0,256,100);for(let t=5;t<253;t+=8)e.fillStyle="#64727b",e.fillRect(t,3,3,94),e.fillStyle="#d1d9d9",e.fillRect(t+3,4,1,91);e.fillStyle="#8b969c",e.fillRect(0,0,256,4),e.fillRect(0,94,256,6),e.fillStyle="#949fa3",e.fillRect(0,3,5,93),e.fillRect(251,3,5,93);for(let t=0;t<270;t++)e.fillStyle=i()>.45?"rgba(30,29,28,.18)":"rgba(245,240,220,.17)",e.fillRect(i()*256,i()*100,1,i()*6);e.fillStyle="#ecf0ec",e.font="bold 13px monospace",e.fillText("NK",13,24),e.fillStyle="#dadfdc",e.font="6px monospace",e.fillText("SNLU 017 2",152,18),e.fillRect(221,66,13,2),e.fillRect(221,71,9,1),e.fillRect(221,75,11,1);for(const t of[2,246])for(const n of[2,93])e.fillStyle="#5d696e",e.fillRect(t,n,7,4)})}const Bg=()=>Ls(64,64,i=>{const e=i.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"white"),e.addColorStop(.075,"rgba(255,255,255,.88)"),e.addColorStop(.2,"rgba(255,255,255,.33)"),e.addColorStop(.52,"rgba(255,255,255,.08)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,64,64)});class Bi{constructor(e,t,n=!1){this.geom=e,this.mat=t,this.shadow=n}items=[];orientation=new St;add(e,t,n,s=0,r){const a=this.orientation;a.position.copy(e),a.scale.copy(t),r?a.quaternion.copy(r):a.rotation.set(0,s,0),a.updateMatrix(),this.items.push({matrix:a.matrix.clone(),color:new ke(n)})}finish(e){if(!this.items.length)return;const t=new Pr(this.geom,this.mat,this.items.length);for(let n=0;n<this.items.length;n++)t.setMatrixAt(n,this.items[n].matrix),t.setColorAt(n,this.items[n].color);t.castShadow=this.shadow,t.receiveShadow=this.shadow,e.add(t),this.items.length=0}}function zg(i){const e=new at(new Xn(1500,36,16),new Ft({side:Ot,depthWrite:!1,fog:!1,vertexShader:"varying vec3 ray; void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 ray;
      float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float noise(vec2 p){vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
      float fbm(vec2 p){return .53*noise(p)+.26*noise(p*2.1+9.)+.13*noise(p*4.4)+.08*noise(p*9.);}
      void main(){vec3 r=normalize(ray);float h=max(r.y,0.);
        vec3 horizon=mix(vec3(.040,.108,.19),vec3(.145,.079,.148),smoothstep(.1,.98,dot(r,normalize(vec3(-.32,.08,1.))))*.33);
        vec3 col=mix(horizon,vec3(.007,.019,.069),smoothstep(-.028,.57,h));
        vec2 uv=r.xz*1.9/(h+.14);
        float cloud=fbm(uv*vec2(.82,1.36));
        col=mix(col,col*.47+vec3(.008,.012,.022),smoothstep(.39,.85,cloud)*smoothstep(.005,.13,h));
        vec3 m=normalize(vec3(-.38,.229,1.));float d=length(r-m);
        float moon=1.-smoothstep(.024,.0258,d);
        col+=vec3(.22,.25,.32)*exp(-d*17.)*.36;
        col=mix(col,vec3(.85,.87,.9)*(1.-.11*noise(r.xz*825.)),moon*(1.-.64*smoothstep(.35,.78,cloud)));
        float stars=step(.997,hash(floor(r.xz*570.)))*smoothstep(.14,.5,h)*(1.-cloud)*.18;col+=stars;
        gl_FragColor=vec4(col,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));return e.frustumCulled=!1,e.renderOrder=-10,i.add(e),e}function si(i,e,t,n,s=0){const r=[],a=[],o=[],c=Math.ceil(le.length/1.65);for(let h=0;h<=c;h++){const d=h/c*le.length,f=le.at(h===c?0:d),[g,m]=e(f);for(const[x,p]of[g,m].entries()){const y=Ke(f,p,t+x*s);r.push(y.x,y.y,y.z),a.push(x,d)}if(h<c){const x=h*2;o.push(x,x+2,x+1,x+1,x+2,x+3)}}const l=new ot;l.setAttribute("position",new qe(r,3)),l.setAttribute("uv",new qe(a,2)),l.setIndex(o),l.computeVertexNormals();const u=new at(l,n);return u.receiveShadow=!0,i.add(u),u}function kg(){return new Ft({side:ut,vertexShader:"varying vec2 road;varying vec3 wp;void main(){road=uv;wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}",fragmentShader:`varying vec2 road;varying vec3 wp;
      float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
      void main(){float u=road.x,s=road.y;float x=(u-.5)*15.;
        float n=noise(vec2(x*.94,s*.65));float broad=noise(vec2(x*.47,s*.091));float broken=noise(vec2(x*3.7,s*2.8));
        float puddle=smoothstep(.46,.74,broad*.70+n*.22+broken*.08);
        float grazing=1.-clamp(normalize(cameraPosition-wp).y,0.,1.);
        vec3 c=mix(vec3(.012,.020,.032),vec3(.034,.048,.07),broad)+vec3(.005,.007,.008)*n;
        c+=vec3(.025,.043,.067)*pow(grazing,2.)*(.35+puddle*.85);
        float edge=1.-abs(u*2.-1.);float turquoise=exp(-edge*5.7)*(.18+.82*noise(vec2(x*1.5,s*.26)));
        float marker=pow(max(0.,cos(s*1.122+x*.38+n*.6)),3.);
        c+=vec3(.002,.27,.26)*turquoise*(.45+.7*puddle)*(.48+marker);
        float edgeStreak=exp(-edge*13.)*marker*(.55+.45*broken);
        c+=vec3(.006,.21,.19)*edgeStreak;
        float poleIndex=floor((s-13.)/38.+.5);
        float nearPole=abs((s-13.)-38.*poleIndex);
        float litSide=mod(poleIndex+3.,3.)==1. ? .10 : .90;
        float glint=exp(-nearPole*.14-abs(u-litSide)*7.5);
        c+=vec3(.44,.18,.045)*glint*(.24+.96*puddle)*(.30+.70*broken);
        float grain=noise(vec2(x*26.,s*17.)); c+=(grain-.5)*.013*clamp(34./max(12.,distance(wp,cameraPosition)),.05,1.);
        float fog=1.-exp(-pow(distance(wp,cameraPosition)*.0028,2.));c=mix(c,vec3(.070,.109,.165),fog);
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function Vg(i){return Ls(256,80,e=>{e.fillStyle="#121d25",e.fillRect(0,0,256,80),e.strokeStyle="#8c6942",e.lineWidth=3,e.strokeRect(2,2,252,76),i<0&&(e.translate(256,0),e.scale(-1,1)),e.fillStyle="#ffc376";for(let t=20;t<230;t+=77)e.beginPath(),e.moveTo(t,11),e.lineTo(t+25,11),e.lineTo(t+55,40),e.lineTo(t+25,69),e.lineTo(t,69),e.lineTo(t+30,40),e.closePath(),e.fill()})}function Gg(i,e="liman"){if(e!=="liman")return Ng(i,e);const t=Dh(67123),n=zg(i);i.background=new ke("#345676"),i.fog=new Fo("#416380",.0025);const s=new xh("#cbdaf9","#35455a",1.6);i.add(s);const r=new fo("#d7dff5",1.95);r.position.set(-90,150,65),r.target.position.set(0,4,0),i.add(r,r.target),r.shadow.mapSize.set(1024,1024),r.shadow.camera.left=-27,r.shadow.camera.right=27,r.shadow.camera.top=27,r.shadow.camera.bottom=-27,r.shadow.camera.far=260,r.shadow.normalBias=.06;const a=new fo("#ffa86d",.76);a.position.set(100,55,25),i.add(a);const o=new En({color:"white",roughness:.7,metalness:.25}),c=new En({color:"white",roughness:.82,metalness:.06}),l=new Nt({color:"white",toneMapped:!1}),u=new Ln(1,1,1),h=new Bi(u,o,!0),d=new Bi(u,c),f=new Bi(new pi(.5,.5,1,12),o,!0),g=new Bi(u,l),m=new Bi(new Xn(.5,8,5),l),x=new Bi(u,new En({map:Og(),roughness:.72,metalness:.17}),!0),p=(_,v,D,N,X,k=h)=>{const oe=v.clone().sub(_);oe.lengthSq()<1e-4||k.add(_.clone().lerp(v,.5),Ce(D,oe.length(),N),X,0,new Cn().setFromUnitVectors(vr,oe.normalize()))},y=(_,v,D,N)=>p(_,v,D,D,N,f),M=[],S=[],L=[],T=(_,v,D=.7)=>{const N=new ke(v).convertLinearToSRGB();m.add(_,Ce(.26,.21,.26).multiplyScalar(D),v),M.push(_.x,_.y,_.z),S.push(N.r,N.g,N.b),L.push(D)},C=new at(new sn(2500,2500),new Ft({uniforms:{time:{value:0}},vertexShader:"varying vec3 wp;void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}",fragmentShader:`varying vec3 wp;uniform float time;
      float wave(vec2 p){return .5+.5*sin(p.y*2.6+.52*sin(p.x*.87+time*.5)+.75*sin(p.y*.94-time*.7)+time*.65);}
      void main(){vec2 p=wp.xz;float d=length(cameraPosition-wp);
        float a=wave(p)*wave(p*vec2(.57,1.33));
        float glint=pow(a,5.)*(.6+.4*sin(p.x*.17+p.y*.063));
        vec3 c=mix(vec3(.005,.036,.059),vec3(.025,.095,.124),a*.43);
        c+=vec3(.034,.112,.12)*glint*clamp(190./max(52.,d),.1,1.);
        float breakUp=.22+.78*wave(p*vec2(1.1,.74));
        float amberLane=exp(-abs(p.x+54.)*.075)*exp(-abs(mod(p.y+8.,18.)-9.)*.39);
        float aquaLane=exp(-abs(p.x-25.)*.11)*exp(-abs(mod(p.y+3.,19.)-9.5)*.31);
        c+=(vec3(.88,.32,.035)*amberLane+vec3(.005,.34,.34)*aquaLane)*pow(a,.92)*breakUp;
        c=mix(c,vec3(.067,.112,.168),1.-exp(-pow(d*.00265,2.)));
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));C.rotation.x=-Math.PI/2,C.position.y=-2.5,i.add(C);const U=kg();si(i,_=>[-_.width/2,_.width/2],0,U);const w=_=>new En({color:_,side:ut,roughness:.8,metalness:.12}),b=w("#4c5f70"),E=w("#435c6a"),P=w("#6a8996"),O=new Nt({color:"#b4c3c8",side:ut}),W=new Nt({color:"#24ccc8",side:ut,toneMapped:!1});for(const _ of[-1,1])si(i,v=>[_*(v.width/2+.46),_*(v.width/2+.46)],-1.25,b,1.25),si(i,v=>[_*(v.width/2-.04),_*(v.width/2+.4)],.58,P),si(i,v=>[_*(v.width/2-.04),_*(v.width/2-.04)],0,E,.59),si(i,v=>[_*(v.width/2+.4),_*(v.width/2+.4)],0,E,.58),si(i,v=>[_*(v.width/2-.08),_*(v.width/2-.08)],.28,W,.055),si(i,v=>[_*(v.width/2-.57),_*(v.width/2-.47)],.018,O);const G=["#a0ffff","#5c888b"];for(let _=0;_<le.length;_+=5.6){const v=le.at(_),D=v.sector===1||v.sector===3;for(const N of[-1,1]){const X=N*(v.width/2-.055);if(g.add(Ke(v,X,.49),Ce(.075,.12,D?1.12:1.65),D?"#ffc075":"#45fff0",v.heading),Math.round(_/5.6)%2===0&&h.add(Ke(v,N*(v.width/2+.17),.37),Ce(.16,.75,.13),"#394c59",v.heading),v.sector===2){const k=le.at(_+5.6),oe=N*(k.width/2+.16);p(Ke(v,N*(v.width/2+.16),1.17),Ke(k,oe,1.17),.1,.12,"#839ba7"),h.add(Ke(v,N*(v.width/2+.16),.9),Ce(.13,.65,.12),"#73848b",v.heading)}}}for(let _=1;_<le.length;_+=11){const v=le.at(_);for(const D of[-1,1])g.add(Ke(v,D*v.width/6,.025),Ce(.16,.03,3.5),"#b0bcb6",v.heading)}for(let _=0;_<le.length;_+=24){const v=le.at(_),D=Ke(v,-v.width*.31,-1.05),N=Ke(v,v.width*.31,-1.05);p(D,N,.82,.8,"#52616e",d);for(const X of[D,N]){const k=X.y+3;d.add(Ce(X.x,X.y-k/2,X.z),Ce(1.72,k,2),"#566775",v.heading),d.add(Ce(X.x,-2.12,X.z),Ce(2.65,.68,3.15),"#525e65",v.heading)}}const I=[-1,1].map(_=>new Nt({map:Vg(_),side:ut}));for(const _ of[.16,.235,.365,.475,.59,.687,.742,.815,.865,.924]){const v=le.at(_*le.length),D=v.curvature>=0?-1:1,N=le.at(_*le.length-32),X=-D,k=Ke(N,X*(N.width/2+1.12),2.32),oe=new at(new sn(4.5,1.4),I[D===1?1:0]);oe.position.copy(k),oe.rotation.y=N.heading+Math.PI,i.add(oe);for(const H of[-1.4,1.4]){const Q=Ke(N,X*(N.width/2+1.15)+H,.1);Q.copy(k).addScaledVector(N.right,H),Q.y-=1.6,Math.abs(Q.clone().sub(N.center).dot(N.right))<N.width/2&&Q.addScaledVector(N.right,X*.85),h.add(Q,Ce(.12,1.8,.18),"#576679",N.heading)}}const V=[],B=Ls(128,256,_=>{_.fillStyle="#0c6869",_.fillRect(0,0,128,256),_.strokeStyle="#6af3ed",_.lineWidth=5,_.strokeRect(3,3,122,250),_.strokeStyle="#b1ffec",_.lineWidth=9,_.lineJoin="miter";for(const v of[45,122,199])for(const D of[37,90])_.beginPath(),_.moveTo(D-16,v+12),_.lineTo(D,v-10),_.lineTo(D+16,v+12),_.stroke()});for(const _ of le.strips){const v=new mn,D=[],N=[],X=[],k=12;for(let se=0;se<=k;se++){const te=le.at(_.s+se/k*_.length);for(const[he,Ne]of[-1,1].entries()){const De=Ke(te,_.offset+Ne*_.width/2,.031);D.push(De.x,De.y,De.z),N.push(he,se/k)}if(se<k){const he=se*2;X.push(he,he+1,he+2,he+1,he+3,he+2)}}const oe=new ot;oe.setAttribute("position",new qe(D,3)),oe.setAttribute("uv",new qe(N,2)),oe.setIndex(X),v.add(new at(oe,new Nt({map:B,color:G[0],side:ut})));const H=le.at(_.s+_.length*.51),Q=new at(new sn(_.width*.85,.2),new Nt({color:"#9bafae",side:ut}));Q.rotation.order="YXZ",Q.rotation.y=H.heading,Q.rotation.x=-Math.PI/2,Q.position.copy(Ke(H,_.offset,.058)),Q.visible=!1,v.add(Q),V.push(v),i.add(v)}const $=le.at(0);for(let _=0;_<28;_++)for(let v=0;v<3;v++)(_+v)%2===0&&g.add(Ke($,(_-13.5)*.52,.026,(v-1)*.48),Ce(.5,.024,.47),"#d9e1df",$.heading);for(const _ of[-1,1]){const v=_*($.width/2+1.15);h.add(Ke($,v,3.25),Ce(.72,7,1),"#46525f",$.heading);for(const D of[-.45,.45])p(Ke($,v,0,D),Ke($,v-_*1.5,6.64,D),.14,.16,"#9a785d");g.add(Ke($,v-_*.39,3.6),Ce(.06,4.2,.24),"#78e4d9",$.heading)}for(const _ of[-.48,.48])p(Ke($,-9.1,7.14,_),Ke($,9.1,7.14,_),.27,.22,"#53626b");for(let _=-9;_<9;_+=1.5)p(Ke($,_,6.38,.49),Ke($,_+1.5,7.14,.49),.1,.11,"#9da9a9"),p(Ke($,_+1.5,7.14,.49),Ke($,_+1.5,6.38,.49),.1,.11,"#7e9196");p(Ke($,-9.15,6.37,.48),Ke($,9.15,6.37,.48),.18,.2,"#657a80");const ne=(_,v,D,N,X)=>{const k=Ls(512,96,oe=>{oe.fillStyle=X,oe.fillRect(0,0,512,96),oe.fillStyle=N,oe.fillRect(0,91,512,3),oe.font="bold 48px sans-serif",oe.textAlign="center",oe.textBaseline="middle",oe.fillText(D,256,48,470)});return new at(new sn(_,v),new Nt({map:k,side:ut}))},_e=ne(6.7,1.23,"BAŞLANGIÇ","#c8fcf0","#1a333c");_e.position.copy(Ke($,0,6.79,-.59)),_e.rotation.y=$.heading+Math.PI,i.add(_e);const Be=(_,v,D)=>{const N=le.near(_,v,0);return Math.hypot(N.center.x-_,N.center.z-v)>N.width/2+D},Ge=(_,v,D,N,X=1.85)=>{d.add(Ce(_,-.7,v),Ce(D,X+2.8,N),"#415361"),d.add(Ce(_,.79+X*.45,v),Ce(D+.38,.22,N+.48),"#758088")};Ge(-66,55,25,152),Ge(-149,132,55,102),Ge(38,63,26,94);for(const[_,v,D,N,X]of[[-53.35,-9,124,18,"#ffb366"],[24.8,25,108,19,"#47e2d7"]])for(let k=v;k<=D;k+=N)h.add(Ce(_,2.12,k),Ce(.46,.57,1.7),"#394f62"),g.add(Ce(_+(_<0?.25:-.25),2.13,k),Ce(.1,.18,1.26),X),T(Ce(_+(_<0?.34:-.34),2.14,k),X,.9);const Fe=(_,v,D,N,X,k)=>{const oe=(H,Q,se)=>Ce(_+H*Math.cos(k)+se*Math.sin(k),Q,v-H*Math.sin(k)+se*Math.cos(k));d.add(oe(0,N*.5,0),Ce(D,N,X),"#384d5f",k),h.add(oe(0,N+.35,0),Ce(D+1.3,.7,X+.9),"#5c6f7a",k);for(let H=-D/2+2;H<D/2;H+=4)d.add(oe(H,N*.5,-X/2-.08),Ce(.23,N,.24),"#61727c",k),g.add(oe(H,N*.69,-X/2-.16),Ce(1.5,.58,.1),t()>.4?"#ffd191":"#91d0e2",k);for(let H=0;H<4;H++)h.add(oe((t()-.5)*D*.68,N+1.05,(t()-.5)*X*.63),Ce(2+t()*3,1.45,2),"#657780",k)};Fe(-102,81,42,13,20,-.16),Fe(-171,151,31,18,25,.06),Fe(88,66,43,15,26,-.2);const Ve=["#654c4b","#916551","#536777","#435b69","#5e7376","#817057","#3b6167","#53586c"],J=(_,v,D=1)=>{for(let N=0;N<D;N++){const X=_.clone();X.y+=N*2.66,x.add(X,Ce(12,2.6,2.55),Ve[Math.floor(t()*Ve.length)],v)}};for(let _=-70;_<=-58;_+=3.2)for(let v=-9;v<120;v+=13)t()>.19&&J(Ce(_,3.18,v),Math.PI/2,1+Math.floor(t()*3));for(let _=30;_<47;_+=3.2)for(let v=25;v<108;v+=13)t()>.23&&Be(_,v,8)&&J(Ce(_,3.2,v),Math.PI/2,1+Math.floor(t()*3));for(let _=.211*le.length;_<.414*le.length;_+=13.4){const v=le.at(_);for(const D of[-1,1]){const N=Ke(v,D*(v.width/2+6.2));N.y=v.center.y-.8,d.add(N,Ce(8.4,2,14.3),"#54616c",v.heading);for(let X=0;X<2;X++){const k=Ke(v,D*(v.width/2+4+2.9*X),1.54);J(k,v.heading+Math.PI/2,t()>.44?3:2)}}}function j(_,v,D,N,X,k){const oe=(ee,Re,F)=>Ce(_+D*(ee*Math.cos(N)+F*Math.sin(N)),1.62+Re*D,v+D*(-ee*Math.sin(N)+F*Math.cos(N))),H=(ee,Re,F,de=X)=>p(oe(ee[0],ee[1],ee[2]),oe(Re[0],Re[1],Re[2]),F*D,F*D,de),Q=(ee,Re,F,de,ge,be,pe,ae=h)=>ae.add(oe(ee,Re,F),Ce(de*D,ge*D,be*D),pe,N),se="#646c72",te="#7c6257",he="#916752";for(const ee of[-1,1]){for(const Re of[-1,1]){const F=ee*5,de=Re*4.2;Q(F,.52,de,3.5,1.04,2.13,"#364753"),Q(F,1.43,de,1.55,1.24,1.4,"#7d7667"),H([F,1.7,de],[ee*3.6,19.3,Re*3.2],1.03),Q(F,.46,de+1.03,1.45,.36,.15,"#bf965f")}H([ee*4.86,3.2,-4.1],[ee*3.65,18.3,3.3],.31,te),H([ee*4.86,3.2,4.1],[ee*3.65,18.3,-3.3],.31,te)}for(const ee of[-1,1]){H([-4.75,4.1,ee*4.05],[3.6,19,ee*3.23],.48),H([4.75,4.1,ee*4.05],[-3.6,19,ee*3.23],.48),H([-10,19.35,ee*2.16],[28,19.35,ee*2.16],.54,he),H([-10,21.8,ee*2.16],[28,21.32,ee*2.16],.36,he);for(let Re=-10;Re<27.5;Re+=3.8)H([Re,19.4,ee*2.16],[Re+1.9,21.57,ee*2.16],.158,he),H([Re+1.9,21.57,ee*2.16],[Re+3.8,19.4,ee*2.16],.158,he);H([-2.8,20,ee*2.11],[-2.6,33.8,ee*1.4],.41,he),H([1.2,20,ee*2.1],[-2.6,33.8,ee*1.4],.22,he),H([-2.6,33.8,ee*1.4],[26.5,21.3,ee*2.1],.12,se),H([-2.6,33.8,ee*1.4],[14.6,21.43,ee*2.1],.093,se),H([-2.6,33.8,ee*1.4],[-9.6,21.8,ee*2.1],.12,se)}for(let ee=-10;ee<28;ee+=3.8)H([ee,19.45,-2.12],[ee,19.45,2.12],.22,he);Q(-6.2,22.32,0,5,2.68,4.23,"#8e7267"),Q(-6.2,23.84,0,5.49,.42,4.74,"#4d606d");for(const ee of[-1,1])Q(-6.2,22.44,ee*2.13,3.67,.59,.06,"#b2cacd",g);Q(13.6,19.04,0,3.5,.87,4.57,"#64727a"),Q(13.6,17.9,2.35,1.23,1.55,1.05,"#a58a69"),Q(13.6,18.11,2.9,.97,.47,.06,"#b9dccf",g);const Ne=7+k%3*1.25;for(const ee of[-1,1])H([13.6,18.9,ee*1.3],[13.6,Ne,ee*1.3],.058,"#798890");Q(13.6,Ne,0,2.55,.42,4.4,"#b78756"),T(oe(-2.6,34,0),"#ff7a64",D*1.5),T(oe(27.7,21.7,0),"#ff8d64",D);for(const ee of[-8,3,24])Q(ee,19,-2.35,1.02,.19,.46,"#ffd293",g),T(oe(ee,18.86,-2.51),"#ffb86d",D*1.7);const De=ne(3.5*D,.84*D,"NK / "+String(k).padStart(2,"0"),"#e2d4be","#4f5559");De.position.copy(oe(-6,21.7,-2.15)),De.rotation.y=N+Math.PI,i.add(De)}j(-56,28,1.29,-.17,"#4c5965",4),j(-59,76,1.08,-.1,"#596675",6),j(-65,117,.96,.04,"#505a68",8),j(42,104,1.05,2.65,"#596471",9),j(-149,136,1.48,-.32,"#4e5e6b",12),j(214,223,.96,2.8,"#596576",15),j(310,-152,1.3,-.45,"#576471",18);for(const _ of[.666,.706,.748,.786,.838,.869]){const v=le.at(_*le.length),D=_<.755?1:-1,N=Ke(v,D*(v.width/2+14)),X=8+t()*5;d.add(Ce(N.x,N.y-1.8,N.z),Ce(20,3.2,22),"#4b5864",v.heading),f.add(Ce(N.x,N.y+X/2,N.z),Ce(6.8,X,6.8),"#687680",v.heading),f.add(Ce(N.x,N.y+X,N.z),Ce(7.18,.24,7.18),"#92a0a8",v.heading);for(let H=1;H<=3;H++)f.add(Ce(N.x,N.y+X*H/4,N.z),Ce(6.91,.14,6.91),"#414f5d",v.heading);const k=Ke(v,D*(v.width/2+21)),oe=14+t()*11;f.add(Ce(k.x,k.y+oe/2,k.z),Ce(2,oe,2),"#6c717a");for(let H=0;H<3;H++)f.add(Ce(k.x,k.y+oe-1-H*1.48,k.z),Ce(2.03,.65,2.03),"#98685f");if(T(Ce(k.x,k.y+oe+.21,k.z),"#ff6859",1.27),y(Ke(v,D*(v.width/2+3),2.1),Ke(v,D*(v.width/2+8),2.1),.66,"#8a8074"),_===.706||_===.838){for(const H of[-1,1]){const Q=H*(v.width/2+2.1);for(const se of[-1.08,1.08])h.add(Ke(v,Q,3.43,se),Ce(.38,7.45,.42),"#687681",v.heading)}for(const[H,Q]of[-1.05,0,1.03].entries())y(Ke(v,-v.width/2-3.6,7.1,Q),Ke(v,v.width/2+3.6,7.1,Q),H===1?.71:.44,"#857d74");for(let H=-v.width/2;H<=v.width/2;H+=2.7)p(Ke(v,H,6.7,-1.31),Ke(v,H,6.7,1.32),.14,.18,"#475865");T(Ke(v,v.width/2+1.67,7.62),"#f78368",.95)}}for(let _=0;_<141;_++){const v=_/141*Fg+.013*t(),D=270+t()*168,N=138+Math.cos(v)*D,X=27+Math.sin(v)*D,k=7+t()*16,oe=8+t()*18,H=4+Math.pow(t(),2)*32,Q=t()>.48?"#475768":"#3a4e62";d.add(Ce(N,H/2-2.4,X),Ce(k,H,oe),Q),_%7===0&&(h.add(Ce(N,H+.4,X),Ce(.35,6,.35),"#5e6874"),T(Ce(N,H+3.43,X),"#f08269",1.24));for(let se=0;se<Math.min(6,H/3);se++)for(let te=0;te<Math.min(5,k/3);te++)t()>.6&&g.add(Ce(N-k/2+1.35+te*2.75,se*2.8+.65,X-oe/2-.04),Ce(1.18,.58,.08),t()>.63?"#ffce96":"#9bd2df"),t()>.72&&g.add(Ce(N+k/2+.04,se*2.8+.62,X-oe/2+1.4+te*2.48),Ce(.08,.58,1.12),"#b5d7dc")}const Me=new mn;i.add(Me);const Le=(_,v,D,N,X)=>{const k=new at(u,new En({color:X,roughness:.65,metalness:.25}));k.scale.set(_,v,D),k.position.copy(N),Me.add(k)},Se=new uh;Se.moveTo(-15,-2.3),Se.lineTo(10,-2.3),Se.lineTo(16.5,-.77),Se.lineTo(18,0),Se.lineTo(16.5,.77),Se.lineTo(10,2.3),Se.lineTo(-15,2.3),Se.closePath();const $e=new at(new Yo(Se,{depth:2,bevelEnabled:!0,bevelSegments:1,steps:1,bevelSize:.44,bevelThickness:.39}),new En({color:"#354f5b",roughness:.6}));$e.rotation.x=-Math.PI/2,$e.position.y=-.15,Me.add($e),Le(4.6,3.45,4,Ce(-10.2,3.1,0),"#928e87"),Le(5.3,.5,4.6,Ce(-10.2,5.06,0),"#3b535f"),Le(3.8,.64,.09,Ce(-10.1,4.26,-2.04),"#d9b784");for(let _=0;_<3;_++)Le(5,2,3.5,Ce(-3+_*5.34,2.8,0),Ve[_]);Me.rotation.y=-.24,Me.position.set(-103,-2.1,82);for(let _=13;_<le.length;_+=38){const v=le.at(_),D=Math.floor(_/38)%3===1?-1:1,N=D*(v.width/2+1),X=Ke(v,N,0),k=Ke(v,N-D*.8,5.65,.12);h.add(Ke(v,N,.36),Ce(.42,.72,.44),"#53636c",v.heading),y(X,Ke(v,N,5.05),.148,"#66757e"),p(Ke(v,N,5),k,.105,.12,"#80929a"),h.add(k,Ce(.65,.14,.46),"#51616e",v.heading),g.add(k.clone().addScaledVector(vr,-.072),Ce(.55,.04,.37),"#ffddaf",v.heading),T(k.clone().addScaledVector(vr,-.1),"#ffd09c",1.22)}const it=new ot;it.setAttribute("position",new qe(M,3)),it.setAttribute("tint",new qe(S,3)),it.setAttribute("size",new qe(L,1));const Oe=new Gc(it,new Ft({uniforms:{density:{value:1}},transparent:!0,depthWrite:!1,blending:Ma,vertexShader:`attribute vec3 tint;attribute float size;varying vec3 c;uniform float density;
      void main(){c=tint;vec4 mv=modelViewMatrix*vec4(position,1.);mv.z+=.24;gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp(size*1050.*density/max(8.,-mv.z),5.,90.);}`,fragmentShader:`varying vec3 c;void main(){
      vec2 p=gl_PointCoord*2.-1.;float r=length(p);
      float lens=exp(-r*5.2)*(1.-smoothstep(.65,1.,r));
      float core=exp(-r*22.);
      gl_FragColor=vec4(mix(c,vec3(1.,.96,.83),core*.64),lens*.89+core*.40);}`}));i.add(Oe);const ce=[],R=[];for(const _ of[.731,.804,.861]){const v=le.at(_*le.length);for(let D=0;D<7;D++){const N=Ke(v,v.width/2+3.8+D*.15,1+D*.52,D*.31);ce.push(N.x,N.y,N.z),R.push(1.05+D*.14)}}const re=new ot;re.setAttribute("position",new qe(ce,3)),re.setAttribute("size",new qe(R,1));const fe=new Gc(re,new Ft({uniforms:{time:{value:0},sprite:{value:Bg()}},transparent:!0,depthWrite:!1,vertexShader:"attribute float size;uniform float time;void main(){vec3 p=position;p.x+=sin(time*.49+p.y)*.47;p.y+=sin(time*.66+p.z)*.4;vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;gl_PointSize=clamp(740.*size/max(7.,-mv.z),2.,70.);}",fragmentShader:"uniform sampler2D sprite;void main(){gl_FragColor=vec4(.63,.73,.8,texture2D(sprite,gl_PointCoord).a*.16);}"}));i.add(fe);const xe=[],ue=[];for(let _=0;_<300;_++){const v=(t()-.5)*46,D=(t()-.5)*46,N=t()*25;for(const X of[0,1])xe.push(v+X*.037,N-X*.38,D+X*.021),ue.push(N)}const Te=new ot;Te.setAttribute("position",new qe(xe,3)),Te.setAttribute("fall",new qe(ue,1));const me=new Vo(Te,new Ft({uniforms:{time:{value:0}},transparent:!0,depthWrite:!1,vertexShader:"attribute float fall;uniform float time;varying float fade;void main(){vec3 p=position;p.y+=mod(fall-time*13.,25.)-fall-5.;vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;fade=smoothstep(1.,9.,-mv.z);}",fragmentShader:"varying float fade;void main(){gl_FragColor=vec4(.55,.75,.84,.15*fade);}"}));me.frustumCulled=!1,i.add(me);for(const _ of[h,d,f,g,m,x])_.finish(i);let Ee=!0;return{update(_,v,D){n.position.copy(v),Me.position.x=-113+Math.sin(_*.022)*27,Me.position.y=-2.11+Math.sin(_*.68)*.07,C.material.uniforms.time.value=_,fe.material.uniforms.time.value=_,me.material.uniforms.time.value=_,me.position.set(Math.round(v.x/12)*12,v.y,Math.round(v.z/12)*12),Ee&&(r.position.set(v.x-64,v.y+112,v.z+53),r.target.position.copy(v));for(let N=0;N<V.length;N++){const X=!!D?.[N],k=V[N];k.children[1].visible!==X&&(k.children[1].visible=X,k.children[0].material.color.set(X?G[1]:G[0]))}},setQuality(_){Ee=_,r.castShadow=_,Oe.material.uniforms.density.value=_?1:.69,fe.visible=_,me.geometry.setDrawRange(0,_?600:120)}}}function Hg(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new ot;let l=0;for(let u=0;u<i.length;++u){const h=i[u];let d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in h.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(h.morphAttributes[f])}if(e){let f;if(t)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,u),l+=f}}if(t){let u=0;const h=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let g=0;g<f.count;++g)h.push(f.getX(g)+u);u+=i[d].attributes.position.count}c.setIndex(h)}for(const u in r){const h=Dl(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(const u in a){const h=a[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<h;++d){const f=[];for(let m=0;m<a[u].length;++m)f.push(a[u][m][d]);const g=Dl(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Dl(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){const u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const a=new e(r),o=new Xt(a,t,n);let c=0;for(let l=0;l<i.length;++l){const u=i[l];if(u.isInterleavedBufferAttribute){const h=c/t;for(let d=0,f=u.count;d<f;d++)for(let g=0;g<t;g++){const m=u.getComponent(d,g);o.setComponent(d+h,g,m)}}else a.set(u.array,c);c+=u.count*t}return s!==void 0&&(o.gpuType=s),o}const _o=[{id:"rally",name:"Yelkovan RS",description:"Klasik ralli kupesi",color:"#e35e33"},{id:"hatch",name:"Çakıl 5",description:"Kısa dingilli hatchback",color:"#22a88e"},{id:"gt",name:"Poyraz GT",description:"Arkadan motorlu spor otomobil",color:"#f3ae2d"},{id:"roadster",name:"Lodos S",description:"İki koltuklu açık roadster",color:"#77b7d2"},{id:"pickup",name:"Toros 4×4",description:"Yüksek şasili arazi pikabı",color:"#507157"},{id:"muscle",name:"Barut V8",description:"Uzun kaputlu V8 fastback",color:"#a2323b"},{id:"buggy",name:"Kumul XR",description:"Açık şasili kum yarışçısı",color:"#edbc4c"}],je="#202431",_r="#23252b",Dt="#fff0cf",nt="#bdc7c5",Rr="#272936",bs=(i,e,t)=>"#"+new ke(i).lerp(new ke(e),t).getHexString(),ba=i=>new z(...i);class Ih{geometries=[];add(e,t,n=[0,0,0],s=[0,0,0]){const r=e.index?e.toNonIndexed():e;r!==e&&e.dispose();const a=new ft().compose(ba(n),new Cn().setFromEuler(new rn(...s)),new z(1,1,1));r.applyMatrix4(a);for(const l of Object.keys(r.attributes))l!=="position"&&l!=="normal"&&r.deleteAttribute(l);r.hasAttribute("normal")||r.computeVertexNormals();const o=new ke(t),c=new Float32Array(r.getAttribute("position").count*3);for(let l=0;l<c.length;l+=3)c[l]=o.r,c[l+1]=o.g,c[l+2]=o.b;r.setAttribute("color",new Xt(c,3)),this.geometries.push(r)}box(e,t,n,s=[0,0,0]){this.add(new Ln(...t),n,e,s)}quad(e,t,n,s,r){const a=new ot;a.setAttribute("position",new qe([...e,...t,...s,...t,...n,...s],3)),this.add(a,r)}cylinder(e,t,n,s,r,a,o=18){this.add(new pi(t,n,s,o),a,e,r)}beam(e,t,n,s,r=6){const a=ba(t).sub(ba(e)),o=new pi(n,n,a.length(),r);o.applyQuaternion(new Cn().setFromUnitVectors(new z(0,1,0),a.normalize())),this.add(o,s,[(e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2])}finish(){const e=Hg(this.geometries);return this.geometries.forEach(t=>t.dispose()),this.geometries=[],e}}const Uh={rally:{length:4.22,width:1.94,axle:1.26,radius:.36,roof:1.43,winBack:-1.44,roofBack:-.72,roofFront:.21,winFront:.91,sill:.86,tail:.81,nose:.76},hatch:{length:3.55,width:1.86,axle:1.17,radius:.355,roof:1.54,winBack:-1.58,roofBack:-1.32,roofFront:.21,winFront:.85,sill:.9,tail:.94,nose:.76},roadster:{length:3.78,width:1.76,axle:1.15,radius:.33,roof:1.1,winBack:-.92,roofBack:-.74,roofFront:.05,winFront:.46,sill:.7,tail:.66,nose:.62},pickup:{length:4.72,width:2,axle:1.43,radius:.443,roof:1.78,winBack:-.28,roofBack:-.2,roofFront:.56,winFront:.96,sill:1.11,tail:1.08,nose:1.07},muscle:{length:4.75,width:2.02,axle:1.44,radius:.374,roof:1.3,winBack:-1.75,roofBack:-.88,roofFront:.04,winFront:.73,sill:.86,tail:.83,nose:.8},buggy:{length:3.6,width:2,axle:1.22,radius:.42,roof:1.59,winBack:-.65,roofBack:-.46,roofFront:.14,winFront:.51,sill:.71,tail:.68,nose:.66},gt:{length:4.47,width:2.02,axle:1.32,radius:.365,roof:1.18,winBack:-1,roofBack:-.51,roofFront:.23,winFront:1.01,sill:.73,tail:.76,nose:.54}},tn=(i,e,t)=>[i[0]+(e[0]-i[0])*t,i[1]+(e[1]-i[1])*t,i[2]+(e[2]-i[2])*t],Wg=["1110111","0010010","1011101","1011011","0111010","1101011","1101111","1010010","1111111","1111011"];function xi(i,e,t,n,s,r){const a=[[0,2,1.5,.36],[-.85,1,.35,1.65],[.85,1,.35,1.65],[0,0,1.5,.36],[-.85,-1,.35,1.65],[.85,-1,.35,1.65],[0,-2,1.5,.36]];[...e].forEach((o,c)=>{[...Wg[Number(o)]].forEach((l,u)=>{if(l!=="1")return;const[h,d,f,g]=a[u],m=(h+2.9*(c-(e.length-1)/2))*n;s==="tail"?i.box([t[0]-m,t[1]+d*n,t[2]],[f*n,g*n,.006],r):i.box([t[0],t[1]+d*n,t[2]+(s==="right"?-m:m)],[.006,g*n,f*n],r)})})}function Xg(i,e,t,n){const s=Uh[e],r=s.length/2,a=s.width/2,o=String(n).padStart(2,"0").slice(-2);if(e==="buggy"){Kg(i,t,o);return}const c=e==="pickup"?.5:e==="gt"?.21:.29,l=s.radius+.046,u=I=>a*(1-.09*Math.pow(Math.abs(I/r),3)),h=I=>I<0?Lt.lerp(s.sill,s.tail,Math.pow(-I/r,2)):Lt.lerp(s.sill,s.nose,Math.pow(I/r,1.65)),d=I=>Math.min(Math.abs(I-s.axle),Math.abs(I+s.axle)),f=I=>{const V=d(I);return V<l?s.radius+Math.sqrt(Math.max(0,l*l-V*V)):c},g=new Set([-r,-r+.09,-r+.25,-.63,0,.63,r-.25,r-.09,r]),m=e==="roadster"?{rear:-.88,front:.45,halfWidth:.63}:e==="pickup"?{rear:-r+.11,front:s.winBack-.06,halfWidth:.79}:null;m&&(g.add(m.rear),g.add(m.front));for(const I of[-s.axle,s.axle]){g.add(I-l-.012),g.add(I+l+.012);for(let V=0;V<=12;V++)g.add(I+l*Math.cos(V*Math.PI/12))}const x=[...g].sort((I,V)=>I-V);function p(I,V){const B=u(I),$=h(I),ne=f(I),_e=Math.max($-.105,ne+.068);return[[V*B*.8,$,I],[V*B*.925,$+.021,I],[V*B,_e,I],[V*B*.985,ne,I],[V*(B-.185),ne+.015,I]]}for(let I=0;I+1<x.length;I++){const V=x[I],B=x[I+1],$=p(V,-1),ne=p(V,1),_e=p(B,-1),Be=p(B,1);if(m&&V>=m.rear&&B<=m.front)for(const Fe of[-1,1]){const Ve=Fe>0?ne:$,J=Fe>0?Be:_e,j=Fe*m.halfWidth;i.quad(Ve[0],J[0],[j,h(B),B],[j,h(V),V],t),i.quad([j,h(V),V],[j,h(B),B],[j,c+.14,B],[j,c+.14,V],e==="pickup"?bs(t,je,.55):"#493a32")}else i.quad($[0],_e[0],Be[0],ne[0],t);for(const Fe of[-1,1]){const Ve=Fe===1?ne:$,J=Fe===1?Be:_e;for(let j=0;j<4;j++){const Me=j===3?je:j===1?bs(t,Dt,.07):t;Fe===1?i.quad(Ve[j],J[j],J[j+1],Ve[j+1],Me):i.quad(Ve[j+1],J[j+1],J[j],Ve[j],Me)}}if((B<=s.winBack||V>=s.winFront)&&(e==="rally"||e==="gt"||e==="muscle")){const Fe=e==="gt"?[[-.23,-.085],[.085,.23]]:[[-.2,.045],[.07,.095]];for(const[Ve,J]of Fe)i.quad([Ve,h(V)+.005,V],[Ve,h(B)+.005,B],[J,h(B)+.005,B],[J,h(V)+.005,V],Dt)}}for(const I of[-1,1]){const V=r*I,B=u(V),$=h(V);i.quad([-B*.985,c,V],[B*.985,c,V],[B,$-.09,V],[-B,$-.09,V],t),i.quad([-B,$-.09,V],[B,$-.09,V],[B*.8,$,V],[-B*.8,$,V],t);for(const ne of[-s.axle,s.axle])for(let _e=0;_e<12;_e++){const Be=Ge=>{const Fe=Ge*Math.PI/12,Ve=ne+l*Math.cos(Fe);return[I*(u(Ve)+.006),s.radius+l*Math.sin(Fe),Ve]};i.beam(Be(_e),Be(_e+1),.023,e==="gt"?t:je,4)}}if(i.box([0,c+.1,0],[s.width-.41,.18,s.length-.11],je),e==="roadster"){qg(i,s,t,o);return}if(e==="pickup"){Yg(i,s,t,o);return}if(e==="muscle"){$g(i,s,t,o);return}const y=e==="rally"?.8:e==="gt"?.88:.86,M=a*(e==="gt"?.92:.88),S=M*y,L=s.sill+.024,T=s.roof-.038,C=I=>[I*M,L,s.winBack],U=I=>[I*S,T,s.roofBack],w=I=>[I*M,L,s.winFront],b=I=>[I*S,T,s.roofFront],E=(I,V,B,$,ne)=>{const _e=ne?"#253b49":"#304b59",Be=ne?"#405b6c":"#6b91a3",Ge=.72,Fe=tn(I,$,Ge),Ve=tn(V,B,Ge);i.quad(I,V,Ve,Fe,_e),i.quad(Fe,Ve,B,$,Be),i.beam(I,V,.024,e==="rally"?nt:je),i.beam($,B,.031,t),i.beam(I,$,.043,t),i.beam(V,B,.043,t)};E(w(1),w(-1),b(-1),b(1),!1),E(C(-1),C(1),U(1),U(-1),!1);for(let I=1;I<=4;I++){const V=I*.16,B=tn(C(-1),U(-1),V),$=tn(C(1),U(1),V);B[2]-=.007,$[2]-=.007,i.beam(B,$,.005,"#70858a",4)}for(const I of[-1,1]){E(C(I),w(I),b(I),U(I),!0),i.beam(tn(C(I),w(I),.43),tn(U(I),b(I),.41),e==="hatch"?.057:.037,e==="rally"?nt:je,5);const V=u(0);i.box([I*(V-.014),.45,0],[.052,.075,s.axle*1.37],e==="gt"?je:Dt),i.box([I*V,.755,-.23],[.032,.033,.16],nt);const B=w(I);i.beam([B[0],s.sill+.055,B[2]-.17],[I*(a+.065),s.sill+.142,B[2]-.21],.025,je),i.box([I*(a+.09),s.sill+.156,B[2]-.215],[.14,.1,.19],e==="rally"?nt:t),i.box([I*(a+.089),s.sill+.157,B[2]-.314],[.113,.073,.01],"#657f8a");const $=I*(V+.02),ne=e==="gt"?.54:.605;i.cylinder([$,ne,0],.192,.192,.013,[0,0,Math.PI/2],Dt,20),xi(i,o,[$+I*.014,ne,0],.04,I>0?"right":"left","#26313b")}const P=e==="hatch"?"#f5edcf":t;if(i.box([0,s.roof-.026,(s.roofBack+s.roofFront)/2],[S*2,.069,s.roofFront-s.roofBack+.032],P),e!=="hatch"){const I=(s.roofBack+s.roofFront)/2,V=s.roofFront-s.roofBack+.025;for(const B of e==="gt"?[-.16,.16]:[-.077,.084])i.box([B,s.roof+.012,I],[e==="gt"?.14:B<0?.25:.028,.008,V],Dt)}const O=-r-.018,W=r+.018,G=(I,V,B,$,ne)=>{i.cylinder([I,V,B],$+.031,$+.031,.06,[Math.PI/2,0,0],je,16),i.cylinder([I,V,B+Math.sign(B)*.04],$,$,.032,[Math.PI/2,0,0],ne,16)};i.box([0,c+.043,O],[s.width*.91,.1,.12],e==="rally"?nt:je),i.box([0,c+.043,W],[s.width*.91,.1,.12],e==="rally"?nt:je),i.box([0,s.nose-.18,W],[s.width*.7,.17,.04],Rr);for(let I=0;I<3;I++)i.box([0,s.nose-.235+I*.047,W+.026],[s.width*.62,.012,.016],nt);i.box([0,s.tail-.23,O],[.61,.187,.045],Dt),i.box([.269,s.tail-.231,O-.025],[.054,.164,.01],"#38618a"),xi(i,"06"+o,[0,s.tail-.23,O-.03],.024,"tail",je);for(const I of[-1,1])if(e==="rally")G(I*.7,s.nose-.11,W,.128,"#fff3cf"),G(I*.32,s.nose-.19,W+.083,.103,"#ffd979"),i.box([I*.645,s.tail-.12,O],[.42,.14,.052],je),i.box([I*.68,s.tail-.12,O-.03],[.23,.095,.039],"#df3026"),i.box([I*.519,s.tail-.12,O-.031],[.08,.095,.04],"#ffac39"),i.box([I*.6,c+.055,O-.07],[.09,.16,.082],je),i.box([I*.84,.225,-s.axle-.32],[.24,.25,.052],"#30323a");else if(e==="hatch")i.box([I*.63,s.nose-.13,W+.024],[.32,.176,.058],Dt),i.box([I*.76,s.tail-.16,O-.024],[.174,.3,.055],je),i.box([I*.76,s.tail-.1,O-.061],[.14,.14,.045],"#f04337"),i.box([I*.76,s.tail-.235,O-.061],[.14,.083,.045],"#ff9c3b"),i.box([I*.83,.286,0],[.12,.13,1.62],je);else{i.box([I*.64,s.nose-.095,W+.024],[.38,.06,.057],"#f0fcf5",[0,0,-I*.1]);for(const V of[.55,.79])G(I*V,s.tail-.14,O,.071,"#ff493c");i.box([I*.72,s.tail+.12,-r+.235],[.064,.27,.13],je);for(let V=0;V<3;V++)i.box([I*.67,s.tail+.024,-1.64+V*.075],[.31,.02,.027],Rr)}if(e==="gt"&&i.box([0,s.tail+.256,-r+.19],[1.89,.076,.255],je,[-.11,0,0]),e==="hatch"&&i.box([0,s.roof-.01,s.roofBack-.105],[1.49,.078,.26],t,[.11,0,0]),e==="rally"){i.box([0,s.tail+.043,-r+.105],[1.43,.096,.14],t,[-.12,0,0]);for(const I of[-1,1])i.box([I*.29,s.sill+.008,1.03],[.32,.022,.07],je)}for(const I of e==="gt"?[-.48,.48]:[-.57])i.cylinder([I,.25,O-.06],.075,.078,.19,[Math.PI/2,0,0],nt,12),i.cylinder([I,.25,O-.162],.052,.052,.01,[Math.PI/2,0,0],je,12)}function Yi(i,e,t,n){const s=Math.sign(e[2]);i.cylinder(e,t+.022,t+.023,.078,[Math.PI/2,0,0],"#4c5052",14),i.cylinder([e[0],e[1],e[2]+s*.043],t,t,.016,[Math.PI/2,0,0],n,14)}function Nh(i,e,t,n,s,r=.17){for(const a of[-1,1])i.cylinder([a*e,t,n],r,r,.012,[0,0,Math.PI/2],Dt,18),xi(i,s,[a*(e+.009),t,n],r*.2,a>0?"right":"left",je)}function ui(i,e,t,n,s,r){const a=tn(e,s,.67),o=tn(t,n,.67);i.quad(e,t,o,a,"#2c4956"),i.quad(a,o,n,s,"#7798a1"),i.beam(e,t,.02,r),i.beam(t,n,.028,r),i.beam(n,s,.026,r),i.beam(s,e,.028,r)}function Fh(i,e,t,n,s){for(const a of[-1,1]){const o=a*n;i.box([o,e,t],[.45,.12,.43],"#4b403a"),i.box([o,e+.17,t-.2],[.43,.42,.105],"#805a48",[-.14,0,0]),i.box([o,e+.395,t-.228],[.26,.12,.1],"#57423a")}const r=n;i.box([r,e+.23,t],[.33,.32,.22],s,[-.12,0,0]);for(const a of[-.092,.092])i.box([r+a,e+.24,t+.119],[.046,.27,.018],"#353c40",[-.12,0,0]),i.beam([r+a*1.55,e+.3,t+.02],[r+a*1.65,e+.21,t+.27],.047,s),i.beam([r+a*1.65,e+.21,t+.27],[r+a*1.2,e+.27,t+.35],.045,"#473b36");i.add(new Xn(.17,12,8),Dt,[r,e+.54,t]),i.box([r,e+.55,t+.116],[.266,.066,.083],"#314654",[-.12,0,0]),i.add(new Zo(.137,.019,5,14),je,[r,e+.27,t+.36],[-.42,0,0]),i.beam([r,e+.27,t+.36],[r,e+.17,t+.48],.028,je)}function qg(i,e,t,n){const s=e.length/2,r=e.width/2;i.box([0,.43,-.18],[1.24,.09,1.3],"#725244"),i.box([0,.57,-.863],[1.2,.23,.045],"#4c3932"),i.box([0,.63,.432],[1.27,.18,.1],"#845b44"),Fh(i,.47,-.31,.295,"#566b70"),ui(i,[-.665,.727,.455],[.665,.727,.455],[.59,1.125,.285],[-.59,1.125,.285],nt);for(const a of[-1,1])i.beam([a*.53,.72,.46],[a*.28,.736,.39],.013,je),i.beam([a*.66,.74,.34],[a*.785,.81,.32],.018,nt),i.cylinder([a*.8,.824,.32],.066,.053,.08,[0,0,Math.PI/2],nt),i.beam([a*.4,.73,-.68],[a*.4,.96,-.7],.025,nt),i.beam([a*.4,.96,-.7],[a*.18,.96,-.7],.025,nt),i.beam([a*.18,.96,-.7],[a*.18,.73,-.68],.025,nt),i.beam([a*.819,.635,.34],[a*.843,.637,-.55],.012,nt),i.beam([a*.84,.536,-.53],[a*.84,.536,-.43],.019,nt),i.box([a*.47,.317,-s-.085],[.34,.078,.11],nt),i.box([a*.52,.3,s+.065],[.34,.065,.116],nt),Yi(i,[a*.679,.535,s+.027],.113,"#fff5d5"),Yi(i,[a*.64,.537,-s-.017],.074,"#d83a2e"),Yi(i,[a*.64,.402,-s-.02],.043,"#ffb14c"),i.beam([a*.44,.681,-1.05],[a*.44,.661,-1.59],.019,nt);for(let a=0;a<4;a++){const o=-1.08-a*.153;i.beam([-.46,.69,o],[.46,.69,o],.018,nt)}for(const a of[-.24,.24])i.box([a,.708,-1.307],[.044,.032,.55],"#915b35");i.box([0,.43,s+.02],[.88,.16,.043],je);for(const a of[-.32,-.16,0,.16,.32])i.box([a,.43,s+.046],[.021,.12,.014],nt);i.box([0,.45,-s-.025],[.42,.13,.02],Dt),xi(i,"06"+n,[0,.451,-s-.04],.018,"tail",je);for(const a of[-.122,.122])i.box([a,.688,.8],[.13,.015,.056],nt);Nh(i,r+.009,.49,-.09,n,.14)}function Yg(i,e,t,n){const s=e.length/2,r=e.width/2,a=-s+.115,o=e.winBack-.055,c=.694,l=(o+a)/2,u=o-a;i.box([0,c,l],[1.58,.07,u],"#7e6748");for(let m=-3;m<=3;m++)i.box([m*.2,c+.037,l],[.016,.007,u-.02],"#49473a");i.box([0,1,e.winBack-.015],[1.63,.62,.054],t),i.box([0,.88,a],[1.55,.34,.052],bs(t,je,.38));for(const m of[-1,1]){i.box([m*.702,c+.1,-e.axle],[.16,.25,.75],bs(t,je,.42)),i.box([m*.82,1.105,l],[.07,.054,u],nt);for(const x of[o-.12,a+.12])i.beam([m*.8,1.12,x],[m*.8,1.17,x],.018,je),i.beam([m*.8,1.17,x-.04],[m*.8,1.17,x+.04],.018,je)}const h=m=>[m*.8,1.25,e.winBack-.042],d=m=>[m*.754,1.69,e.roofBack],f=m=>[m*.83,1.14,e.winFront],g=m=>[m*.752,1.69,e.roofFront];ui(i,f(1),f(-1),g(-1),g(1),t),ui(i,h(-1),h(1),d(1),d(-1),t),i.beam([0,1.245,e.winBack-.055],[0,1.69,e.roofBack-.012],.018,"#424a4f");for(const m of[-1,1])ui(i,[m*.82,1.145,e.winBack],f(m),g(m),d(m),t),i.box([m*.845,1.068,.08],[.045,.04,.17],nt),i.beam([m*.82,1.22,.69],[m*1.04,1.33,.69],.026,je),i.box([m*1.04,1.36,.71],[.14,.17,.1],je),i.box([m*.94,.47,.07],[.23,.077,1.55],nt),i.box([m*.89,.285,-1.78],[.25,.3,.065],_r),i.box([m*.72,.89,-s-.04],[.22,.31,.06],je),i.box([m*.72,.925,-s-.076],[.17,.14,.018],"#dd4336"),i.box([m*.72,.817,-s-.076],[.17,.058,.018],"#e9a044"),i.box([m*.7,.89,s+.041],[.295,.225,.07],Dt),i.box([m*.76,.735,s+.044],[.18,.073,.06],"#e9a044");i.box([0,1.737,(e.roofBack+e.roofFront)/2],[1.67,.092,e.roofFront-e.roofBack+.15],bs(t,Dt,.57)),i.box([0,.875,s+.027],[.95,.224,.07],je);for(let m=0;m<4;m++)i.box([0,.796+m*.05,s+.074],[.87,.016,.02],nt);for(const m of[-s,s])i.box([0,.545,m+Math.sign(m)*.08],[1.83,.13,.14],nt);i.box([0,.984,-s-.036],[.27,.045,.032],je),i.box([0,.747,-s-.022],[.48,.135,.048],Dt),xi(i,"06"+n,[0,.745,-s-.051],.019,"tail",je),Nh(i,r+.012,.865,.24,n,.16)}function $g(i,e,t,n){const s=e.length/2,r="#a9acac",a="#27272c",o=h=>[h*.83,.882,-1.77],c=h=>[h*.67,1.292,-.89],l=h=>[h*.872,.873,.71],u=h=>[h*.7,1.288,.1];ui(i,l(1),l(-1),u(-1),u(1),r),ui(i,o(-1),o(1),c(1),c(-1),a),i.box([0,1.302,-.388],[1.415,.058,1.035],a);for(const h of[-1,1]){i.quad(o(h),c(h),[h*.68,1.3,-.63],[h*.86,.872,-.993],t),ui(i,[h*.864,.873,-.993],l(h),u(h),[h*.68,1.3,-.63],r),i.beam([h*.855,.88,-.73],[h*.679,1.286,-.57],.023,a),i.box([h*.96,.756,-.24],[.035,.04,.16],nt),i.box([h*.976,.704,-.48],[.04,.07,1.09],a,[.04,0,0]),i.beam([h*.82,.88,.51],[h*.949,.944,.48],.023,nt),i.box([h*.99,.96,.48],[.13,.09,.167],t);for(const d of[.53,.793])Yi(i,[h*d,.665,s+.01],.104,"#f7e6b5");for(let d=0;d<3;d++)i.box([h*(.53+d*.11),.668,-s-.061],[.072,.17,.045],"#dd392d",[0,0,h*.12]);i.box([h*.61,.38,-s-.06],[.48,.074,.12],nt),i.box([h*.57,.34,s+.064],[.54,.075,.12],nt),i.cylinder([h*.67,.229,-s-.08],.082,.08,.19,[Math.PI/2,0,0],nt),i.cylinder([h*.67,.229,-s-.182],.059,.058,.012,[Math.PI/2,0,0],je)}for(let h=1;h<7;h++){const d=h/7,f=tn(o(-1),c(-1),d),g=tn(o(1),c(1),d);i.box([0,f[1]+.009,f[2]-.017],[g[0]-f[0],.026,.112],a,[.12,0,0])}i.box([0,.917,1.315],[.45,.124,.61],a,[-.04,0,0]),i.box([0,.93,1.628],[.37,.063,.024],Rr),i.box([0,.655,s+.013],[.81,.176,.068],a);for(let h=0;h<4;h++)i.box([0,.595+h*.042,s+.052],[.75,.008,.021],r);i.box([0,.69,-s-.029],[1.7,.23,.042],a),i.box([0,.61,-s-.063],[.44,.135,.032],Dt),xi(i,"06"+n,[0,.606,-s-.082],.017,"tail",je)}function Kg(i,e,t){const n="#414a4c",s="#62686c",r="#514a43";i.box([0,.47,-.02],[1.07,.15,2.73],s),i.box([0,.56,-.055],[1.07,.07,1.24],"#6c5c48"),Fh(i,.55,-.19,.268,"#a25c3b"),i.box([0,.81,-1.12],[.54,.37,.61],"#636567");for(const a of[-1,1]){i.box([a*.4,.835,-1.13],[.31,.26,.52],je);for(let d=0;d<5;d++)i.box([a*.41,.852,-1.31+d*.088],[.34,.267,.024],"#98a2a0");i.beam([a*.37,.824,-1.355],[a*.26,.71,-1.59],.052,"#846c51"),i.beam([a*.26,.71,-1.59],[a*.23,.86,-1.63],.054,"#846c51");const o=[a*.59,.54,-1.64],c=[a*.57,.55,1.54],l=[a*.55,1.56,-.48],u=[a*.48,1.51,.17],h=[a*.6,.92,.5];i.beam(o,c,.058,n),i.beam(o,l,.049,n),i.beam([a*.62,.58,-.58],l,.054,n),i.beam(l,u,.047,n),i.beam(u,h,.047,n),i.beam(h,c,.039,n),i.beam([a*.62,.6,-.53],[a*.66,.85,.41],.044,e),i.beam([a*.66,.85,.41],h,.044,e),i.quad([a*.63,.56,-.54],[a*.58,.556,.62],[a*.66,.84,.41],[a*.63,.682,-.44],e);for(const d of[-1.22,1.22]){for(const m of[-.21,.21])i.beam([a*.38,.52,d+m],[a*.88,.427,d],.036,s);i.beam([a*.5,.782,d-.12],[a*.88,.45,d],.051,"#31424c");const f=[a*.76,.55,d-.037],g=[a*.55,.737,d-.1];i.beam(f,g,.071,"#c86239",8);for(let m=0;m<4;m++)i.beam(tn(f,g,m/4),tn(f,g,m/4+.075),.074,r,8)}Yi(i,[a*.47,.899,1.24],.123,"#ffe9b4"),i.beam([a*.48,.74,1.12],[a*.47,.89,1.24],.025,n),Yi(i,[a*.49,.756,-1.655],.064,"#f04b3b"),i.beam([a*.58,.56,1.54],[a*.53,.672,1.69],.043,n),i.beam([a*.59,.54,-1.64],[a*.53,.69,-1.68],.043,n)}i.beam([-.55,1.56,-.48],[.55,1.56,-.48],.06,n),i.beam([-.48,1.51,.17],[.48,1.51,.17],.047,n),i.beam([-.55,1.56,-.48],[.48,1.51,.17],.034,n),i.beam([-.405,.815,-.82],[.48,1.46,-.49],.033,n),i.beam([.405,.815,-.82],[-.48,1.46,-.49],.033,n),i.beam([-.53,.672,1.69],[.53,.672,1.69],.044,n),i.beam([-.53,.69,-1.68],[.53,.69,-1.68],.046,n),i.beam([-.37,.9,-1.6],[.37,.9,-1.6],.077,nt,12),i.cylinder([0,1.07,-1.14],.12,.11,.17,[0,0,0],je,12),i.cylinder([0,1.164,-1.14],.14,.14,.033,[0,0,0],nt,12),i.quad([-.5,.89,.53],[.5,.89,.53],[.36,.726,1.44],[-.36,.726,1.44],e),i.quad([-.36,.726,1.44],[.36,.726,1.44],[.29,.59,1.49],[-.29,.59,1.49],e),i.quad([-.115,.897,.54],[.115,.897,.54],[.08,.73,1.43],[-.08,.73,1.43],Dt),i.box([0,.831,.467],[1.06,.126,.088],n),i.box([0,.722,-1.704],[.36,.14,.032],Dt),xi(i,t,[0,.721,-1.723],.022,"tail",je)}function Zg(i,e){const t=new Ih,n=[0,0,-Math.PI/2];if(t.cylinder([0,0,0],e*.93,e*.93,.278,n,_r,22),t.cylinder([0,0,0],e,e,.195,n,"#29292c",24),t.cylinder([.114,0,0],e*.91,e,.046,n,_r,24),t.cylinder([.142,0,0],e*.685,e*.72,.018,n,nt,22),t.cylinder([.154,0,0],e*.565,e*.565,.01,n,Rr,20),i==="pickup"||i==="buggy")for(let a=0;a<22;a++){const o=a*Math.PI/11;for(const c of[-1,1])t.box([c*.072,Math.cos(o)*(e-.018),Math.sin(o)*(e-.018)],[.12,.032,.075],_r,[o,c*.25,0])}const r=i==="rally"?8:i==="gt"||i==="muscle"||i==="buggy"?5:6;for(let a=0;a<r;a++){const o=a*Math.PI*2/r;t.box([.164,Math.cos(o)*e*.34,Math.sin(o)*e*.34],[.024,e*.58,e*(i==="gt"?.13:.16)],i==="buggy"?"#b5996f":i==="muscle"||i==="gt"?"#b7b3a7":i==="pickup"?"#73756d":Dt,[o,0,0])}return t.cylinder([.179,0,0],e*.18,e*.18,.028,n,i==="gt"?"#ed7e39":nt,10),t.finish()}function jg(){const e=new Uint8Array(4096);for(let n=0;n<32;n++)for(let s=0;s<32;s++){const r=(s+.5)/32*2-1,a=(n+.5)/32*2-1,o=Math.pow(Math.abs(r),3.6)+Math.pow(Math.abs(a),4);e[(n*32+s)*4+3]=Math.round(175*(1-Lt.smoothstep(o,.31,1)))}const t=new Bo(e,32,32);return t.magFilter=Wt,t.minFilter=Wt,t.needsUpdate=!0,t}function ds(i=!1,e="rally",t,n=7){const s=Uh[e],r=new mn,a=new mn,o=new mn;r.rotation.order="YXZ",r.name=e,o.position.y=-.8,r.add(o),o.add(a);const c=new Ih;Xg(c,e,t??_o.find(x=>x.id===e).color,n);const l=i?new Nt({color:"#b6edf8",transparent:!0,opacity:.23,depthWrite:!1,side:ut}):new En({vertexColors:!0,roughness:.55,metalness:.085,side:ut}),u=new at(c.finish(),l);u.castShadow=!i,a.add(u),i&&a.add(new Vo(new Tf(u.geometry,34),new ko({color:"#e6f7ff",transparent:!0,opacity:.34,depthWrite:!1})));const h=new Pr(Zg(e,s.radius),l,4);if(h.castShadow=!i,h.instanceMatrix.setUsage(Pu),o.add(h),!i){const x=new at(new sn(s.width*1.22,s.length*1.12),new Nt({map:jg(),transparent:!0,opacity:.8,depthWrite:!1}));x.rotation.x=-Math.PI/2,x.position.y=.046,x.renderOrder=1,o.add(x)}const d=new St;let f=0,g=0;function m(x,p,y,M,S=0,L=0){const T=Lt.clamp(x-f,0,.16);f=x,g=(g+p*T/s.radius)%(Math.PI*2);const C=Lt.clamp(S*.27,-.055,.055);a.rotation.z=C,a.rotation.x=M?-.009:0,a.position.y=Math.min(Math.abs(p)/40,1)*.008*Math.sin(x*22);let U=0;for(const w of[-1,1])for(const b of[-1,1]){d.position.set(b*(s.width*.5-.089),s.radius,w*s.axle);const E=w===1?-Lt.clamp(L||S*4,-1,1)*(y?.34:.25):0;d.rotation.set(g*(b===1?1:-1),E+(b===1?0:Math.PI),0,"YXZ"),d.updateMatrix(),h.setMatrixAt(U++,d.matrix)}h.instanceMatrix.needsUpdate=!0}return m(0,0,!1,!1),h.computeBoundingSphere(),{group:r,update:m}}const zi=(i,e)=>1-Math.exp(-i*e),Jg=i=>i*i*(3-2*i);class Qg{constructor(e){this.camera=e}initialized=!1;mode="menu";yaw=0;gazeYaw=0;menuTime=0;distance=6.5;bankFrame=Gn();subject=new z;dest=new z;aim=new z;target=new z;offsetX=0;offsetY=0;lastAspect=0;reset(){this.initialized=!1,this.menuTime=0,this.distance=6.5}update(e,t,n,s,r=0){n=Lt.clamp(n,0,.1),this.subject.set(t.x,t.y,t.z);const a=Math.abs(t.speed??0),o=!this.initialized||this.camera.position.distanceToSquared(this.subject)>1024;e==="menu"&&this.mode!=="menu"&&(this.menuTime=0),e==="menu"&&!s&&(this.menuTime+=n);const c=xo(t.yaw,this.yaw);if(o)this.yaw=t.yaw,this.gazeYaw=t.yaw;else{this.yaw+=c*zi(10,n);const W=Lt.clamp(c*.65,-.17,.17)*Math.min(a/30,1);this.gazeYaw+=xo(t.yaw+W,this.gazeYaw)*zi(8,n)}const l=this.camera.aspect<.82;let u=0;(e==="menu"||e==="results")&&(u=1),e==="countdown"&&(u=s?0:1-Jg(Lt.clamp(r*1.17,0,1)));const h=this.yaw,d=Math.sin(h),f=Math.cos(h),g=-Math.sin(t.pitch??0);let m=l?7.15:6.5,x=l?2.8:2.55;if(u<1){const W=G=>{const I=t.x-d*G,V=t.z-f*G,B=le.near(I,V,t.s,this.bankFrame),$=(I-B.center.x)*B.right.x+(V-B.center.z)*B.right.z;return Math.abs($)<B.width*.5-.37};if(!W(m)){let G=0,I=m;for(let V=0;V<6;V++){const B=(G+I)*.5;W(B)?G=B:I=B}m=Math.max(.65,G)}this.distance=o?m:Lt.lerp(this.distance,m,m<this.distance?1:zi(5,n)),m=this.distance,x+=.12*(6.5-m)}const p=s?0:Math.sin(this.menuTime*.13)*.25,y=l?3.7:3.65+p,M=l?9:6.25,S=Lt.lerp(m,M,u),L=y*u,T=Lt.lerp(x,l?2.7:2.13,u);this.dest.set(t.x-d*S+f*L,t.y+T-S*g,t.z-f*S-d*L);const C=Lt.lerp(6.4,.45,u);this.aim.set(t.x+Math.sin(this.gazeYaw)*C,t.y+.47+g*C,t.z+Math.cos(this.gazeYaw)*C);const U=o||s&&this.mode!==e||e==="menu"&&this.mode!=="menu";U?(this.camera.position.copy(this.dest),this.target.copy(this.aim)):(this.camera.position.lerp(this.dest,zi(e==="race"?24:7,n)),this.target.lerp(this.aim,zi(e==="race"?22:8,n))),this.mode==="countdown"&&e==="race"&&s&&this.camera.position.copy(this.dest),this.camera.up.set(0,1,0),this.camera.lookAt(this.target);const w=s?62:59+Math.min(a/60,1)*5+(t.turbo?3:0),b=Lt.lerp(w,l?49:43.5,u),E=U?b:Lt.lerp(this.camera.fov,b,zi(5,n)),P=-(l?.045:.198)*u,O=(l?.155:-.064)*u;if(Math.abs(E-this.camera.fov)>.005||Math.abs(P-this.offsetX)>15e-5||Math.abs(O-this.offsetY)>15e-5||this.lastAspect!==this.camera.aspect||!this.initialized){this.camera.fov=E;const W=this.camera.aspect;Math.abs(P)+Math.abs(O)>1e-4?this.camera.setViewOffset(W,1,P*W,O,W,1):this.camera.clearViewOffset(),this.camera.updateProjectionMatrix(),this.offsetX=P,this.offsetY=O,this.lastAspect=W}this.initialized=!0,this.mode=e}}const e1={trophy:'<path d="M7 4h10v5c0 3-2 5-5 6-3-1-5-3-5-6ZM7 6H4v2c0 2 1.5 3.5 4 4m9-6h3v2c0 2-1.5 3.5-4 4m-4 3v4m-4 1h8"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.6 2.6 0 1 1 3.6 2.4c-.95.44-1.2 1.1-1.2 2.2m0 2.5h.02"/>',edit:'<path d="M4 7h16M4 17h16"/><rect x="7" y="4" width="3" height="6" rx=".7" fill="currentColor"/><rect x="14" y="14" width="3" height="6" rx=".7" fill="currentColor"/>',box:'<path d="m3.5 7.5 8.5-4 8.5 4v9l-8.5 4-8.5-4zM3.5 7.5l8.5 4 8.5-4m-8.5 4v9"/>',shield:'<path d="M12 2.5 20 6v6c0 4.1-3.8 7.2-8 9.5-4.2-2.3-8-5.4-8-9.5V6z"/>',wave:'<path d="M2 12c3-6 5-6 8 0s5 6 8 0l4-4M2 18c3-6 5-6 8 0"/>',check:'<path d="m5 12 4.3 4.2L19 7"/>',volume:'<path d="M4 10h3l5-4v12l-5-4H4z"/><path d="M16 8.5a5 5 0 0 1 0 7m2-10a8.5 8.5 0 0 1 0 13"/>',mute:'<path d="M4 10h3l5-4v12l-5-4H4z"/><path d="m17 10 4 4m0-4-4 4"/>',full:'<path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/>',exitfull:'<path d="M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5"/>',gamepad:'<path d="M7.3 7h9.4c1.8 0 2.8 1.3 3.4 3.8l1 4.5c.7 3.1-1.7 4.3-3.6 2.4L15 15H9l-2.6 2.7c-2 1.9-4.3.7-3.6-2.4l1-4.5C4.4 8.3 5.5 7 7.3 7Z"/><path d="M6 11h4m-2-2v4m7.5-2h.2m2.1 1.7h.2"/>',settings:'<path d="M4 7h8m5 0h3M4 17h3m5 0h8"/><circle cx="14.5" cy="7" r="2.5"/><circle cx="9.5" cy="17" r="2.5"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',play:'<path d="m7 4 13 8-13 8Z" fill="currentColor" stroke="none"/>',pause:'<path d="M8 5v14m8-14v14" stroke-width="3.5"/>',bolt:'<path d="m14 2-9 12h6l-1 8 9-13h-6z" fill="currentColor" stroke="none"/>',keyboard:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M5.5 9h.4m3.4 0h.4m3.4 0h.4m3.4 0h.4M6 12h.4m3.4 0h.4m3.4 0h.4M8 15h8"/>',flag:'<path d="M5 21V4m0 1c5-4 9 3 15-1v10c-6 4-10-3-15 1"/>',clock:'<circle cx="12" cy="13" r="7.5"/><path d="M10 2h4m-2 0v3m0 3v5l3.5 2"/>',left:'<path d="m15 5-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>',touch:'<path d="M8 12V5a2 2 0 0 1 4 0v7-3a2 2 0 0 1 3.7-1 2 2 0 0 1 3.1 1.7c1.7-.2 2.2 1.5 2.2 2.9v1.5c0 4.3-2 7.4-5.3 7.4h-2.8c-2 0-3.5-.8-5-2.8L4 14c-1.6-2.2 1.2-4 3-2.4L8 13"/>'},wt=i=>'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+e1[i]+"</svg>",t1='<span class="brand" aria-label="Starlit Games"><svg viewBox="0 0 50 40" aria-hidden="true"><path fill="#dd422d" d="m0 32 11-25h15l-4 8h-7l-3 5h9l-5 12z"/><path fill="currentColor" d="m23 32 11-25h15l-4 8h-7l-2 4h7l-6 13z"/><path fill="#dd422d" d="M5 36h32l-1.4 3H3.5z"/></svg><span>STARLIT <b>GAMES</b></span></span>';function n1(){const i={sound:!0,ghost:!0,reducedMotion:matchMedia("(prefers-reduced-motion: reduce)").matches,quality:matchMedia("(pointer: coarse)").matches?"low":"high"};try{const e=JSON.parse(localStorage.getItem("neon-akinti:settings")||"{}");for(const t of["sound","ghost","reducedMotion"])typeof e?.[t]=="boolean"&&(i[t]=e[t]);(e?.quality==="high"||e?.quality==="low")&&(i.quality=e.quality)}catch{}return i}const Il=i=>(i/1e3).toLocaleString("tr-TR",{minimumFractionDigits:2,maximumFractionDigits:2})+" km",Ul=i=>i.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");function Nl(i){const e=go(i);return`<svg viewBox="0 0 112 80" aria-hidden="true"><path d="${e.path}" fill="none" stroke="currentColor" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${e.start.x}" cy="${e.start.y}" r="4.8" fill="var(--red)" stroke="var(--paper)" stroke-width="2"/></svg>`}function i1(i){return`<svg viewBox="0 0 120 60" aria-hidden="true"><path d="${{rally:"M8 37 14 30 35 26 48 13 70 13 87 26 105 28 113 34 112 41 8 41Z",hatch:"M12 38 17 19 30 15 57 15 73 27 99 30 105 36 105 42 12 42Z",gt:"M5 37 13 32 39 27 57 18 80 19 95 27 109 29 116 34 113 41 5 41Z",roadster:"M7 38 14 33 32 30 44 23 55 22 61 28 101 30 111 35 111 41 7 41Z",pickup:"M6 36 10 28 43 27 51 13 75 13 84 27 103 28 114 34 112 42 6 42Z",muscle:"M4 37 11 33 39 30 56 22 79 22 91 28 109 29 117 34 114 41 4 41Z",buggy:"M6 38 13 35 25 35 37 22 83 22 97 31 110 33 115 37 111 41 6 41Z"}[i]}" fill="var(--livery)" stroke="currentColor" stroke-width="2.5"/><path d="${{rally:"M43 26 50 16 68 16 79 26Z",hatch:"M26 19 H55 L65 26 H24Z",gt:"M47 26 59 21 77 22 84 26Z",roadster:"M48 25 51 20 60 20 65 25Z",pickup:"M47 25 51 16 70 16 75 25Z",muscle:"M48 26 58 22 78 22 87 27Z",buggy:"M37 25 43 18 59 18 64 25Z"}[i]}" fill="currentColor"/><path d="M14 33 H98" stroke="#fff5d7" stroke-width="2.7"/>${[30,91].map(s=>`<circle cx="${s}" cy="40" r="8.5" fill="currentColor"/><circle cx="${s}" cy="40" r="4" fill="#dfd8c6"/>`).join("")}</svg>`}const s1=[["sound","Ses","Motor ve yarış sesleri"],["ghost","Hayalet araç","En iyi turunun izini göster"],["reducedMotion","Azaltılmış hareket","Sabit görüş açısı ve sakin geçişler"]];function r1(i){const e=document.querySelector("#ui"),t=n1(),n={courseId:"sahil",carKind:"rally",mode:"single"};e.innerHTML=`
    <div class="scene-shade" aria-hidden="true"></div>
    <header class="topbar"><div class="identity">${t1}</div><div class="utilities">
      <button type="button" class="square" data-action="controls" aria-label="Kontroller" title="Kontroller">${wt("gamepad")}</button>
      <button type="button" class="square" data-action="settings" aria-label="Ayarlar" title="Ayarlar">${wt("settings")}</button>
      <button type="button" class="square" data-action="sound"></button>
      <button type="button" class="square" data-action="fullscreen" aria-label="Tam ekran" title="Tam ekran">${wt("full")}</button>
    </div></header>
    <section class="home-view" aria-label="Ana menü">
      <div class="menu-copy">
        <div class="edition"><i class="checker"></i> KULÜP YARIŞLARI</div>
        <h1 aria-label="Neon Akıntı"><span>NEON</span><span>AKINTI</span></h1>
        <p class="format">8 sürücü <i></i> 3 tur</p>
        <div class="menu-actions">
          <div class="mode-switch" role="group" aria-label="Yarış biçimi"><button type="button" data-mode="single">Tek yarış</button><button type="button" data-mode="cup">${wt("trophy")} Sprint Kupası</button></div>
          <div class="picks"><button type="button" data-action="courses" class="choice" aria-label="Pist seç"><small>Pist seç</small><b data-chosen="course"></b></button>
            <button type="button" data-action="garage" class="choice" aria-label="Garaj"><small>Garaj</small><b data-chosen="car"></b></button></div>
          <button type="button" class="start-btn" data-action="start">${wt("play")}<span>Yarışa başla</span><kbd>ENTER</kbd></button>
        </div>
      </div>
      <aside class="route-slip"><div class="route-art"></div><div><span class="micro">PİST KARTI</span><strong data-sheet="name"></strong><small data-sheet="info"></small></div></aside>
      <div class="menu-record" hidden>${wt("clock")}<span>En iyi yarış</span> <strong></strong></div>
    </section>
    <section class="race-view" aria-label="Yarış göstergeleri">
      <div class="race-top"><div class="race-left"><div class="place-stamp" aria-label="Yarış sırası"><span>SIRA</span><b data-hud="position">8</b><small>/8</small></div><div class="timing"><div class="lap-label"><span>TUR</span> <b data-hud="lap">1</b><small>/ 3</small></div><time data-hud="time">00:00.000</time><div class="sector-name" data-hud="sector"></div><div class="round" data-hud="round"></div></div></div>
      <button class="square pause-btn" type="button" data-action="pause" aria-label="Duraklat" title="Duraklat (Esc)">${wt("pause")}</button></div>
      <div class="countdown" role="status"></div>
      <div class="race-bottom"><button class="item-slot" data-action="item" type="button" disabled><span class="slot-symbol">${wt("box")}</span><span data-hud="item">Eşya yok</span><kbd>E</kbd></button><div class="dash"><div class="speed-readout"><strong data-hud="speed">0</strong><span>KM/SA</span></div><div class="turbo-gauge"><div><span>${wt("bolt")} TURBO</span><b data-hud="energy">45%</b></div><div class="energy-track" role="meter" aria-label="Turbo enerjisi" aria-valuemin="0" aria-valuemax="100"><i></i></div></div></div></div>
      <div class="alerts" aria-live="polite"><span data-hud="warning" class="warning"></span><span data-hud="hint"></span><span data-hud="invalid" class="warning"></span></div>
      <div class="touch-controls"><div><button data-drive="left" aria-label="Sola dön">${wt("left")}</button><button data-drive="right" aria-label="Sağa dön">${wt("right")}</button></div><div><button data-drive="brake">Fren</button><button data-drive="turbo">${wt("bolt")} Turbo</button></div></div>
    </section>
    <section class="panel-wrap" hidden><div class="game-panel"></div></section>
    <dialog class="game-dialog" aria-labelledby="dialog-title"><div class="dialog-head"><h2 id="dialog-title"></h2><button class="square close" type="button" data-action="close-dialog" aria-label="Kapat">${wt("close")}</button></div><div class="dialog-body"></div></dialog>`;const s=E=>e.querySelector(E),r=s("dialog"),a=s(".dialog-body"),o=s(".game-panel"),c=s(".energy-track"),l=s(".energy-track i"),u=new Map(Array.from(e.querySelectorAll("[data-hud]")).map(E=>[E.dataset.hud,E])),h=s('[data-action="sound"]'),d=s('[data-action="fullscreen"]'),f=s(".countdown"),g=(E,P)=>{E.textContent!==P&&(E.textContent=P)},m=(E,P)=>g(u.get(E),P);let x="menu";function p(E){r.open&&r.close(),x=E,e.dataset.screen=E,s(".panel-wrap").hidden=!["pause","results","error"].includes(E),E==="race"&&document.activeElement instanceof HTMLElement&&document.activeElement.blur()}function y(E=!0){if(document.documentElement.classList.toggle("reduced-motion",t.reducedMotion),h.innerHTML=wt(t.sound?"volume":"mute"),h.setAttribute("aria-pressed",String(t.sound)),h.title=t.sound?"Sesi kapat":"Sesi aç",h.setAttribute("aria-label",h.title),E){try{localStorage.setItem("neon-akinti:settings",JSON.stringify(t))}catch{}i.settings({...t})}}function M(){const E=!!document.fullscreenElement;d.title=E?"Tam ekrandan çık":"Tam ekran",d.setAttribute("aria-label",d.title),d.setAttribute("aria-pressed",String(E)),d.innerHTML=wt(E?"exitfull":"full")}d.hidden=!document.fullscreenEnabled,document.addEventListener("fullscreenchange",M),y(!1);function S(E){if(r.dataset.type=E,s("#dialog-title").textContent={settings:"Ayarlar",controls:"Kontroller",courses:"Pist seç",garage:"Garaj"}[E],E==="settings")a.innerHTML=s1.map(([P,O,W])=>`<label class="pref"><span><b>${O}</b><small>${W}</small></span><input type="checkbox" data-pref="${P}" ${t[P]?"checked":""}/><i aria-hidden="true"></i></label>`).join("")+'<label class="pref"><span><b>Görüntü kalitesi</b></span><span class="select-wrap"><select data-pref="quality" aria-label="Görüntü kalitesi"><option value="high">Yüksek</option><option value="low">Düşük</option></select></span></label>',s('[data-pref="quality"]').value=t.quality;else if(E==="courses")a.innerHTML='<div class="pick-grid">'+qi.map(P=>{const O=n.courseId===P.id,W=go(P.id);return`<button type="button" class="picker-card" style="--livery:${P.color}" data-course="${P.id}" aria-pressed="${O}"><span class="preview">${Nl(P.id)}</span><span class="picker-details"><b>${P.name}</b><small>${Il(W.length)} · ${P.surface}</small><span>${P.description}</span></span>${O?wt("check"):""}</button>`}).join("")+"</div>";else if(E==="garage")a.innerHTML='<div class="garage-list">'+_o.map(P=>`<button type="button" class="picker-card" data-car="${P.id}" style="--livery:${P.color}" aria-pressed="${P.id===n.carKind}"><span class="car-plate">${i1(P.id)}</span><span class="picker-details"><b>${P.name}</b><small>${P.description}</small></span>${P.id===n.carKind?wt("check"):""}</button>`).join("")+"</div>";else{const P=[["Yön ver","A / D","← / →"],["Hızlan","W","↑"],["Fren · yönle birlikte drift","S","↓"],["Turbo","SPACE"],["Eşyayı kullan","E"],["Piste dön","R"],["Duraklat","ESC"]];a.innerHTML='<div class="controls-list">'+P.map(([O,...W])=>"<div><span>"+O+"</span><span>"+W.map(G=>"<kbd>"+G+"</kbd>").join(" ")+"</span></div>").join("")+'</div><p class="touch-explain">'+wt("touch")+"<span>Dokunmatikte gaz otomatik. Sol düğmelerle dön, sağdaki düğmelerle fren veya turbo kullan. Eşya kutusundan aldığın gücü kullanmak için eşya simgesine dokun.</span></p>"}r.showModal()}a.addEventListener("change",E=>{const P=E.target;if(P.dataset.pref==="quality")t.quality=P.value==="low"?"low":"high";else if(P instanceof HTMLInputElement){const O=P.dataset.pref;(O==="sound"||O==="reducedMotion"||O==="ghost")&&(t[O]=P.checked)}y()}),r.addEventListener("click",E=>{if(E.target!==r)return;const P=r.getBoundingClientRect();(E.clientX<P.left||E.clientX>P.right||E.clientY<P.top||E.clientY>P.bottom)&&r.close()}),e.addEventListener("click",E=>{const P=E.target.closest("button");if(!P)return;const O=P.dataset;if(x==="menu"&&(O.course||O.car||O.mode)){O.course&&(n.courseId=O.course),O.car&&(n.carKind=O.car),O.mode&&(n.mode=O.mode),r.open&&r.close(),C(),i.choose(n.courseId,n.carKind,n.mode);return}const W=O.action;switch(W){case"start":i.start();break;case"resume":i.resume();break;case"pause":i.pause();break;case"recover":i.recover();break;case"menu":i.menu();break;case"retry":i.retry();break;case"sound":t.sound=!t.sound,y();break;case"item":i.useItem();break;case"next":i.nextRound();break;case"garage":case"courses":case"controls":case"settings":S(W);break;case"close-dialog":r.close();break;case"fullscreen":document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen().catch(()=>{});break}}),window.addEventListener("keydown",E=>{E.code==="Enter"&&!E.repeat&&x==="menu"&&!r.open&&!E.target.closest?.("button, input, select")&&(E.preventDefault(),i.start())});const L=(E,P,O=!1)=>`<button type="button" class="${O?"start-btn":"secondary"}" data-action="${E}">${O?wt("play"):""}${P}</button>`,T=()=>o.querySelector("button")?.focus({preventScroll:!0});function C(){const E=mo(n.courseId),P=_o.find(O=>O.id===n.carKind);s("[data-chosen=course]").textContent=E.name,s("[data-chosen=car]").textContent=P.name,s("[data-sheet=name]").textContent=E.name,s("[data-sheet=info]").textContent=Il(go(E.id).length)+" · "+E.surface,s(".route-art").innerHTML=Nl(E.id),e.querySelectorAll("button[data-mode]").forEach(O=>O.setAttribute("aria-pressed",String(O.dataset.mode===n.mode))),s(".format").innerHTML=n.mode==="cup"?"3 etap <i></i> 8 sürücü <i></i> 3 tur":"8 sürücü <i></i> 3 tur"}C();const U=s(".item-slot");let w=null;function b(E){p("menu"),s(".menu-record").hidden=E==null,s(".menu-record strong").textContent=ti(E),f.textContent=""}return b(),{settings:t,selection:n,menu:b,escape(){return r.open?(r.close(),!0):!1},countdown(E){x!=="race"&&p("race"),g(f,E),f.classList.toggle("go",E==="BAŞLA")},race(){x!=="race"&&p("race"),f.textContent=""},hud(E){m("position",String(E.position??8)),m("round",E.round?`Kupa · Etap ${E.round}/3`:""),m("lap",String(E.lap));const P=E.item||null;w!==P&&(w=P,U.disabled=!P,U.setAttribute("aria-label",P?P+" kullan":"Eşya yok"),m("item",P||"Eşya yok"),s(".slot-symbol").innerHTML=wt(P==="Kalkan"?"shield":P==="Dalga"?"wave":P==="Nitro"?"bolt":"box")),m("time",ti(E.time)),m("speed",String(Math.round(Math.abs(E.speed)*3.6))),m("sector",E.sector);const O=Math.round(Math.max(0,Math.min(100,E.energy)));m("energy",O+"%"),c.getAttribute("aria-valuenow")!==String(O)&&(l.style.transform="scaleX("+O/100+")",c.setAttribute("aria-valuenow",String(O))),c.classList.toggle("boosting",!!E.turbo),m("hint",E.hint||""),m("warning",E.warning||""),m("invalid",E.invalid?"Rekor dışı":"")},pause(E=!0){p("pause"),o.innerHTML='<h2>Yarış duraklatıldı</h2><div class="panel-actions">'+L("resume","Devam et",!0)+(E?L("recover","Piste dön"):"")+'<div class="paired">'+L("settings","Ayarlar")+L("controls","Kontroller")+"</div>"+L("menu","Ana menü")+"</div>",T()},results(E){p("results");const P=E.laps.map((V,B)=>`<div><span>Tur ${B+1} ${V.valid?"":"<small>Rekor dışı</small>"}</span><strong>${ti(V.time)}</strong></div>`).join(""),O=!!E.cupStandings?.length,W=(V,B)=>'<ol class="standings">'+V.map($=>`<li class="${$.player?"player":""}"><span>${Ul($.name)}</span><strong>${B?($.points??0)+" puan":ti($.time)}</strong></li>`).join("")+"</ol>",G=E.courseName||mo(n.courseId).name;o.innerHTML=`<div class="small-title">${wt("flag")} ${Ul(G)}${E.round?" · Etap "+E.round+"/3":""}</div><h2>${E.position?E.position+". sırada finiş":"Finiş"}</h2>
        <div class="finish-time">${ti(E.total)}</div><div class="result-tags"></div>
        <div class="panel-actions results-actions">${E.hasNextRound?L("next","Sonraki etap",!0):L("start",O?"Kupayı tekrar koş":"Tekrar yarış",!0)}${L("menu","Ana menü")}</div>
        <div class="result-columns"><section><h3>Yarış sıralaması</h3>${W(E.standings??[],!1)}</section>${O?"<section><h3>Kupa puanları</h3>"+W(E.cupStandings,!0)+"</section>":""}</div>
        <details class="lap-details"><summary>Tur süreleri</summary><div class="result-table">${P}<div><span>En hızlı geçerli tur</span><strong>${ti(E.bestLap)}</strong></div><div><span>En iyi yarış</span><strong>${ti(E.bestRace)}</strong></div></div></details>`;const I=[E.valid?E.medal:"Rekor dışı",E.newRace?"Yeni yarış rekoru":"",E.newLap?"Yeni tur rekoru":""].filter(Boolean);for(const V of I){const B=document.createElement("span");B.textContent=V,s(".result-tags").append(B)}T()},error(E){p("error"),o.innerHTML='<h2>Oyun görüntülenemiyor</h2><p class="error-message"></p><div class="panel-actions">'+L("retry","Yeniden dene",!0)+"</div>",s(".error-message").textContent=E,T()}}}const a1=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"]);function o1(i){const e=new Set,t=new Map,n=new Set,s=window.matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0;let r=window.matchMedia("(pointer: coarse)").matches;document.documentElement.classList.toggle("touch",s);function a(){n.clear(),t.forEach(h=>{h.dataset.drive&&n.add(h.dataset.drive)}),document.querySelectorAll("[data-drive]").forEach(h=>{h.classList.toggle("held",n.has(h.dataset.drive))})}function o(){e.clear(),t.clear(),a()}function c(h){t.delete(h.pointerId)&&a()}window.addEventListener("keydown",h=>{if(!(h.isComposing||h.altKey||h.ctrlKey||h.metaKey)){if(h.code==="Escape"&&!h.repeat){if(i.escape?.()){h.preventDefault();return}i.pause();return}if(i.isDriving()){if(h.code==="KeyE"&&!h.repeat){h.preventDefault(),i.useItem?.();return}h.code==="KeyR"&&!h.repeat&&(h.preventDefault(),o(),i.recover()),a1.has(h.code)&&(h.code==="Space"&&h.target instanceof HTMLButtonElement||(h.preventDefault(),!h.repeat&&(r=!1,e.add(h.code))))}}}),window.addEventListener("keyup",h=>e.delete(h.code)),document.addEventListener("pointerdown",h=>{const d=h.target.closest("button[data-drive]");if(!(!d||!i.isDriving())){if(h.preventDefault(),d.hasPointerCapture&&!d.hasPointerCapture(h.pointerId))try{d.setPointerCapture(h.pointerId)}catch{}t.set(h.pointerId,d),r=!0,a()}}),window.addEventListener("pointerup",c),window.addEventListener("pointercancel",o),document.addEventListener("lostpointercapture",c);const l=()=>{o(),i.blur()};window.addEventListener("blur",l),document.addEventListener("visibilitychange",()=>{document.hidden&&l()});const u={gas:!1,brake:!1,steer:0,turbo:!1};return{get touch(){return r},clear:o,read(){const h=e.has("KeyD")||e.has("ArrowRight")||n.has("right"),d=e.has("KeyA")||e.has("ArrowLeft")||n.has("left");return u.steer=Number(h)-Number(d),u.brake=e.has("KeyS")||e.has("ArrowDown")||n.has("brake"),u.gas=!u.brake&&(r||e.has("KeyW")||e.has("ArrowUp")),u.turbo=e.has("Space")||n.has("turbo"),u}}}const bo={rally:{pulses:[1,.86,.96,.9],drift:[0,.01,-.008,.004],pipe:145,bite:.62,redline:6500,idle:930},hatch:{pulses:[.94,1,.91,.96],drift:[0,.003,.002,-.003],pipe:203,bite:.84,redline:7350,idle:1020},gt:{pulses:[.94,.84,1,.91,.83,.99],drift:[0,.007,-.006,.002,.005,-.004],pipe:111,bite:.47,redline:6950,idle:810}},Oh=2880,Fl=[390,269,202,159,130,109],Mo=Math.PI*2,Ol=.7,ki=(i,e,t)=>Math.min(t,Math.max(e,i));function ec(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0,i/2147483648-1)}function c1(i,e){const s=120/Oh,r=i.createBuffer(1,Math.round(24e3*s*12),24e3),a=r.getChannelData(0),o=bo[e],c=ec(Math.round(o.pipe*657));for(let h=0;h<12;h++)for(let d=0;d<o.pulses.length;d++){const f=(h+(d+o.drift[d]+c()*.007)/o.pulses.length)*s,g=Math.round(f*24e3),m=o.pulses[d]*(1+c()*.1),x=o.pipe*(1+c()*.027);let p=0;for(let y=0;y<24e3*.035;y++){const M=y/24e3,S=1-Math.exp(-M*3600),L=Math.exp(-M*147)*Math.sin(Mo*x*M+.22),T=Math.exp(-M*345)*Math.sin(Mo*x*3.8*M);p=.62*p+.38*c();const C=.63*p*Math.exp(-M*272),U=(g+y+a.length)%a.length;a[U]+=S*m*(L+o.bite*(T+C))}}let l=0,u=0;for(const h of a)l+=h;l/=a.length;for(let h=0;h<a.length;h++)a[h]-=l,u=Math.max(u,Math.abs(a[h]));for(let h=0;h<a.length;h++)a[h]/=u;return r}function l1(i){const t=i.createBuffer(1,24e3,24e3),n=t.getChannelData(0),s=ec(2609);let r=0;for(let a=0;a<n.length;a++)r=r*.95+s()*.16,n[a]=r+s()*.32;return t}function h1(i){const t=i.createBuffer(1,Math.round(18720),24e3),n=t.getChannelData(0),s=ec(8401);for(const r of[.011,.109,.211,.276,.442,.531,.616,.716]){const a=Math.floor(r*24e3),o=.72+.25*s(),c=82+24*s();for(let l=0;l<24e3*.045;l++){const u=l/24e3;n[(a+l)%n.length]+=o*(Math.sin(Mo*c*u)*Math.exp(-u*83)+.45*s()*Math.exp(-u*370))}}return t}class u1{ctx;master;noise;voices=new Map;own;road;planks;slide;rival;kind="rally";gear=0;shiftTime=-1;lastUpdate=-1;active=!1;enabled=!0;unlock(){if(this.enabled)try{this.ctx||this.build(),this.ctx?.state==="suspended"&&this.ctx.resume().catch(()=>{})}catch{}}loop(e,t,n,s){const r=this.ctx,a=r.createBufferSource(),o=r.createBiquadFilter(),c=r.createGain();return a.buffer=e,a.loop=!0,o.type=t,o.frequency.value=n,o.Q.value=s,c.gain.value=0,a.connect(o).connect(c).connect(this.master),a.start(),{source:a,filter:o,gain:c}}build(){const e=this.ctx=new AudioContext;this.master=e.createGain(),this.master.gain.value=Ol;const t=e.createDynamicsCompressor();t.threshold.value=-12,t.knee.value=8,t.ratio.value=4,this.master.connect(t).connect(e.destination);for(const n of Object.keys(bo))this.voices.set(n,c1(e,n));this.noise=l1(e),this.own=this.loop(this.voices.get(this.kind),"lowpass",1800,.67),this.rival=this.loop(this.voices.get("gt"),"bandpass",640,.77),this.road=this.loop(this.noise,"lowpass",350,.68),this.slide=this.loop(this.noise,"bandpass",1250,5.8),this.planks=this.loop(h1(e),"lowpass",970,.71)}toggle(e){this.enabled=e,e&&this.unlock();const t=this.ctx;t&&this.master.gain.setTargetAtTime(e?Ol:0,t.currentTime,.022)}engine(e,t,n,s=!0,r=!1,a=!1,o=0,c="rally",l=!1){const u=this.ctx;if(!u||!this.enabled)return;const h=u.currentTime;if(!n){if(this.active){for(const U of[this.own,this.rival,this.slide,this.road,this.planks])U.gain.gain.setTargetAtTime(0,h,.025);this.active=!1,this.lastUpdate=-1,this.gear=0,this.shiftTime=-1}return}if(this.active&&h-this.lastUpdate<.024)return;if(this.active=!0,this.lastUpdate=h,c!==this.kind){const U=this.own;U.gain.gain.setTargetAtTime(0,h,.011),U.source.onended=()=>{U.source.disconnect(),U.filter.disconnect(),U.gain.disconnect()},U.source.stop(h+.05),this.kind=c,this.own=this.loop(this.voices.get(c),"lowpass",1700,.67)}const d=bo[c],f=Math.abs(e),g=s||t,m=()=>d.idle*.45+f*Fl[this.gear],x=this.gear;if(h-this.shiftTime>.19){for(;this.gear<Fl.length-1&&m()>d.redline*.93;)this.gear++;for(;this.gear>0&&m()<d.redline*.46;)this.gear--;x!==this.gear&&f>2&&(this.shiftTime=h)}const p=h-this.shiftTime<.092,y=ki(m()+(g?210:0)+Math.sin(15*h)*19,d.idle,d.redline),M=y/d.redline,S=this.own;S.source.playbackRate.setTargetAtTime(y/Oh,h,.048),S.filter.frequency.setTargetAtTime((g?1150:540)+M*(g?2300:900)+(t?330:0),h,.055),S.gain.gain.setTargetAtTime((.25+(g?.22:.08)+M*.06)*(p?.53:1),h,.029),this.road.source.playbackRate.setTargetAtTime(.66+.013*f,h,.11),this.road.filter.frequency.setTargetAtTime(150+f*(a?8:16),h,.12),this.road.gain.gain.setTargetAtTime(ki(f/42,0,1)*(t?.22:a?.065:.13),h,.075),this.planks.source.playbackRate.setTargetAtTime(ki(f/18,.19,3.8),h,.036),this.planks.gain.gain.setTargetAtTime(a?ki(f/22,0,1)*.27:0,h,.04);const L=r?a?.17:.53:l?ki((f-7)/30,0,1)*(a?.07:.16):0,T=r?790+f*12+Math.sin(h*23)*80:620+f*9;this.slide.filter.frequency.setTargetAtTime(T,h,.038),this.slide.gain.gain.setTargetAtTime(L,h,.036);const C=ki(o,0,1);this.rival.source.playbackRate.setTargetAtTime(.78+M*1.02+C*.17,h,.15),this.rival.filter.frequency.setTargetAtTime(425+C*510,h,.15),this.rival.gain.gain.setTargetAtTime(C*.28,h,.11)}tone(e,t,n,s,r=e){const a=this.ctx;if(!a||!this.enabled)return;const o=a.currentTime+t,c=a.createOscillator(),l=a.createGain();c.type="sine",c.frequency.setValueAtTime(e,o),c.frequency.exponentialRampToValueAtTime(r,o+n),l.gain.setValueAtTime(1e-4,o),l.gain.exponentialRampToValueAtTime(s,o+.008),l.gain.exponentialRampToValueAtTime(1e-4,o+n),c.connect(l).connect(this.master),c.onended=()=>{c.disconnect(),l.disconnect()},c.start(o),c.stop(o+n+.01)}count(e=!1){this.tone(e?880:440,0,e?.34:.12,.15)}charge(){this.tone(630,0,.17,.09,900)}item(){this.tone(610,0,.1,.1),this.tone(920,.08,.16,.09)}finish(){[392,494,587,784].forEach((e,t)=>this.tone(e,.11*t,.37,.13))}scrape(){const e=this.ctx;if(!e||!this.enabled||!this.noise)return;const t=e.currentTime,n=e.createBufferSource(),s=e.createBiquadFilter(),r=e.createGain();n.buffer=this.noise,s.type="bandpass",s.frequency.setValueAtTime(1540,t),s.frequency.exponentialRampToValueAtTime(380,t+.22),s.Q.value=.82,r.gain.setValueAtTime(.8,t),r.gain.exponentialRampToValueAtTime(.001,t+.25),n.connect(s).connect(r).connect(this.master),n.onended=()=>{n.disconnect(),r.disconnect(),s.disconnect()},n.start(t,.11),n.stop(t+.27),this.tone(122,0,.11,.35,49)}}class f1{count=12;origins=new Float32Array(3*this.count);velocities=new Float32Array(3*this.count);positions=new Float32Array(6*this.count);buffer=new Xt(this.positions,3);age=1;lines=new Vo(new ot,new ko({color:16760951,transparent:!0,opacity:.85,depthWrite:!1}));constructor(){this.lines.geometry.setAttribute("position",this.buffer),this.lines.frustumCulled=!1,this.lines.visible=!1}burst(e,t,n){this.age=0;const s=Math.sign(n);for(let r=0;r<this.count;r++){const a=r*3;this.origins[a]=e.x-Math.cos(t)*s*1.22,this.origins[a+1]=e.y-.12,this.origins[a+2]=e.z+Math.sin(t)*s*1.22;const o=3+Math.random()*9;this.velocities[a]=-Math.sin(t)*o+(Math.random()-.5)*2,this.velocities[a+1]=1+Math.random()*4,this.velocities[a+2]=-Math.cos(t)*o+(Math.random()-.5)*2}}update(e){if(this.age+=e,this.lines.visible=this.age<.29,!!this.lines.visible){for(let t=0;t<this.count;t++)for(let n=0;n<2;n++){const s=Math.max(0,this.age-n*.027);for(let r=0;r<3;r++)this.positions[t*6+n*3+r]=this.origins[t*3+r]+this.velocities[t*3+r]*s-(r===1?10*s*s:0)}this.buffer.needsUpdate=!0}}}function d1(i){return i==="roadster"||i==="muscle"?"gt":i==="pickup"?"rally":i==="buggy"?"hatch":i}function p1(){const i=document.querySelector("#game"),e=new tg,t=new cg,n=new ug,s=new Map;let r=new vo,a=new Tl(r);s.set(le.course.id,r);let o=[],c=0,l=0,u=!1,h=!1;const d=new u1;let f="menu",g="race",m=0,x=0,p=3,y=0,M=0,S=0,L=0,T=0,C=0,U=!0,w=!1,b=!1,E=!1,P,O,W=!1;const G=r1({start:xe,pause:me,resume:Ee,recover:_,menu:fe,choose:j,useItem:Me,nextRound:ue,settings:H=>{d.toggle(H.sound),P&&O&&R()},retry:()=>location.reload()});d.enabled=G.settings.sound;const I=o1({isDriving:()=>f==="race"||f==="countdown",recover:_,useItem:Me,pause:()=>f==="paused"?Ee():me(),escape:()=>G.escape(),blur:me});try{const H=i.getContext("webgl2",{alpha:!1,antialias:!0,powerPreference:"high-performance"});if(!H)throw new Error("webgl2");P=new Zx({canvas:i,context:H,antialias:!0,alpha:!1})}catch{G.error("Bu tarayıcıda WebGL 2 açılamadı. Donanım hızlandırmasını etkinleştirip tekrar dene.");return}P.toneMapping=kl,P.toneMappingExposure=1.07,P.shadowMap.type=zl;const V=new en(56,1,.12,2300);let B=new Ic,$,ne,_e=[],Be,Ge;const Fe=new Qg(V),Ve={x:0,y:0,z:0,yaw:0,pitch:0,s:0,speed:0,turbo:!1};function J(H,Q){!O||H!==le.course.id?(ga(B),B=new Ic,Jx(H),t.reset(),r=s.get(H)??new vo(void 0,H),s.set(H,r),a=new Tl(r),O=Gg(B,H),Be=new dg(t),Ge=new f1,B.add(Be.group,Ge.lines),_e=t.rivals.map(se=>ds(!1,se.kind,se.color,se.number)),B.add(..._e.map(se=>se.group)),$=ds(!1,Q),ne=ds(!0,Q),B.add($.group,ne.group),e.kind=Q,R()):Q!==e.kind&&(B.remove($.group,ne.group),ga($.group),ga(ne.group),e.kind=Q,$=ds(!1,Q),ne=ds(!0,Q),B.add($.group,ne.group)),ne.group.visible=!1,e.reset(),Fe.reset()}function j(H,Q,se){f==="menu"&&(J(H,Q),G.menu(r.bestRace))}function Me(){f==="race"&&t.useItem(e)&&(d.item(),v())}const Le=[!1,!1],Se=new z;let $e=0,it=0,Oe=1;function ce(){const H=i.clientWidth||innerWidth,Q=i.clientHeight||innerHeight;if(!H||!Q)return;const se=G.settings.quality==="high",he=Math.min(devicePixelRatio||1,se?1.6:1,Math.sqrt((se?22e5:68e4)/(H*Q)))*Oe;P.setPixelRatio(he),P.setSize(H,Q,!1),V.aspect=H/Q,V.updateProjectionMatrix(),$e=H,it=Q}function R(){const H=G.settings.quality==="high";P.shadowMap.enabled=H,O.setQuality(H),Oe=1,ce()}function re(){M=0,S=0}function fe(){f="menu",o=[],c=0,n.clear(),J(G.selection.courseId,G.selection.carKind),I.clear(),re(),d.engine(0,!1,!1),ne.group.visible=!1,Fe.reset(),G.menu(r.bestRace),L=0}function xe(){o=G.selection.mode==="cup"?hg(G.selection.courseId):[G.selection.courseId],n.clear(),c=0,Te()}function ue(){f!=="results"||c+1>=o.length||(c++,Te())}function Te(){J(o[c],G.selection.carKind),t.reset(),l=0,u=!1,h=!1,d.unlock(),f="countdown",e.reset(),p=3,y=0,m=0,re(),I.clear(),ne.group.visible=!1,w=b=E=!1,C=T=0;try{U=!localStorage.getItem("starlit.neon-akinti.tutorial")}catch{U=!W}G.race(),v(),G.countdown("3"),d.count()}function me(){f!=="countdown"&&f!=="race"||(g=f,f="paused",I.clear(),re(),d.engine(0,!1,!1),G.pause(g==="race"))}function Ee(){f==="paused"&&(f=g,I.clear(),re(),d.unlock(),G.race(),v(),f==="countdown"&&G.countdown(String(Math.ceil(p))))}function _(){f==="paused"&&g==="race"&&Ee(),f==="race"&&(I.clear(),T=0,e.recover(a.recover()),t.recover(e,a),Fe.reset(),S=0,v())}function v(){const H=f!=="countdown",Q=e.frame.u;let se="";U&&H&&a.lap===1&&(!w&&Q<.095?se=I.touch?"Yön vermek için sol ve sağ düğmelerine dokun.":"W ile hızlan, A ve D ile yön ver.":!b&&Q>.155&&Q<.25?se=I.touch?"Viraj yaklaşıyor · Fren ve yön ile kay.":"Viraj yaklaşıyor · S ve yön ile kay.":!E&&C>0&&(se=I.touch?"Şerit doldu · Turbo düğmesini basılı tut.":"Şerit doldu · Turbo için Boşluk tuşunu basılı tut."));const te=H&&a.wrongWay?"Ters yön":H&&a.missedGate?a.nextGate?"Sıradaki kontrol kapısı "+a.nextGate+"/8":"Sıradaki kapı finiş çizgisi":"";t.notice&&H?se=t.notice:t.item&&U&&H&&a.lap===1&&(se=I.touch?"Aldığın ekipmanı kullanmak için simgesine dokun.":"Aldığın ekipmanı E ile kullan."),G.hud({position:t.position,item:t.item?Eh[t.item]:null,round:o.length>1?c+1:void 0,courseName:le.course.name,lap:H?a.lap:1,time:H?a.elapsed:0,speed:e.speed,energy:e.energy,sector:le.sectors[e.frame.sector].name,invalid:H&&!a.valid,turbo:e.turbo||t.boost>0,warning:te,hint:se})}function D(){if(f==="countdown"){const se=Math.ceil(p);p-=Zt,p<=1e-8?(f="race",e.reset(0,22),a.start(e),G.race(),G.countdown("BAŞLA"),d.count(!0),v()):Math.ceil(p)!==se&&(G.countdown(String(Math.ceil(p))),d.count());return}if(f==="finish"){if(y+=Zt,y>=(G.settings.reducedMotion?.16:1.15)){f="results";const se=a.result,te=o.length>1;G.results({...se,medal:["Altın","Gümüş","Bronz"][t.position-1]??null,newRace:se.newRaceRecord,newLap:se.newLapRecord,courseName:le.course.name,position:t.position,standings:t.standings(),round:te?c+1:void 0,hasNextRound:c+1<o.length,cupStandings:te?n.standings():void 0})}return}if(f!=="race")return;const H=I.read();if(l=H.steer,u=H.gas,h=H.brake,w||=H.steer!==0,b||=H.brake,E||=H.turbo,e.step(Zt,H),!Number.isFinite(e.position.x+e.position.z+e.speed)){_();return}const Q=a.step(Zt,e);if(t.step(Zt,e,a),t.bumped&&!e.impact&&d.scrape(),T=H.gas&&e.contact&&e.speed<1.8?T+Zt:0,T>=4&&!Q.finished&&_(),m=a.elapsed,C=Math.max(0,C-Zt),Q.charge&&(d.charge(),C=5),e.impact&&(d.scrape(),G.settings.reducedMotion||Ge.burst(e.position,e.yaw,e.lateral)),m>=.8&&m<.8+Zt&&G.countdown(""),Q.finished){t.finalize(e,a),o.length>1&&n.score(le.course.id,t.standings()),v(),f="finish",W=!0,y=0,I.clear(),d.finish();try{localStorage.setItem("starlit.neon-akinti.tutorial","1")}catch{}}}function N(H,Q){const se=f==="paused"||f==="lost";se||(x+=H),Se.lerpVectors(e.previous,e.position,Q);const te=Ar(e.previousYaw,e.yaw,Q);$.group.position.copy(Se),$.group.rotation.set(e.pitch,te,0,"YXZ"),$.update(x,f==="finish"||f==="results"?0:e.speed,e.drift,e.turbo||t.boost>0,e.roll,l);const he=f!=="menu";for(let Re=0;Re<_e.length;Re++){const F=_e[Re],de=t.rivals[Re],ge=f==="race"&&de.finishTime!==null&&a.elapsed-de.finishTime>1.1;F.group.visible=he&&!ge&&de.position.distanceToSquared(Se)<370*370,F.group.visible&&(F.group.position.lerpVectors(de.previous,de.position,Q),F.group.rotation.set(de.pitch,Ar(de.previousYaw,de.yaw,Q),0,"YXZ"),F.update(x,de.speed,!1,de.turbo,de.roll,de.steer))}Be.update(t,Se,x,he);const Ne=(f==="race"||f==="paused"&&g==="race")&&G.settings.ghost?a.ghostPose(Math.max(0,a.lapTime-(1-Q)*Zt)):null;ne.group.visible=!!Ne,Ne&&(ne.group.position.set(Ne.x,Ne.y,Ne.z),ne.group.rotation.set(0,Ne.yaw,0,"YXZ"),ne.update(x,0,!1,!1));const De=f==="race"||f==="paused"&&g==="race"||f==="finish"||f==="results";Le[0]=De&&a.usedStrips.has(0),Le[1]=De&&a.usedStrips.has(1),O.update(x,Se,Le),Ge.update(se?0:H),Object.assign(Ve,{x:Se.x,y:Se.y,z:Se.z,yaw:te,pitch:e.pitch,s:e.s,speed:e.speed,turbo:e.turbo||t.boost>0});const ee=f==="paused"?g:f==="finish"||f==="results"?"results":f==="lost"?"menu":f;se||Fe.update(ee,Ve,H,G.settings.reducedMotion,Math.min(1,1-p/3)),P.render(B,V)}let X=0,k=0;function oe(H){if(requestAnimationFrame(oe),document.hidden||f==="lost")return;const Q=M?Math.max(0,(H-M)/1e3):0;M=H,(i.clientWidth!==$e||i.clientHeight!==it)&&ce();const se=Math.min(Q,.15);if(f!=="paused")for(S=Math.min(S+se,Zt*9);S>=Zt;)D(),S-=Zt;f==="race"&&H-L>=50&&(v(),L=H),d.engine(e.speed,e.turbo||t.boost>0,f==="race"||f==="countdown",u,e.drift,le.course.id==="orman",t.nearby,d1(e.kind),h),N(se,f==="paused"||f==="finish"||f==="results"?1:Math.min(1,S/Zt)),Q>0&&Q<1&&f!=="paused"&&(X+=Q,k++,X>=3&&(k/X<26&&Oe>.58&&(Oe=Math.max(.56,Oe*.84),ce()),X=k=0))}i.addEventListener("webglcontextlost",H=>{H.preventDefault(),me(),f="lost",I.clear(),d.engine(0,!1,!1),G.error("Grafik bağlantısı kesildi. Oyunu yeniden açmak için tekrar dene.")}),fe(),requestAnimationFrame(oe)}p1();
