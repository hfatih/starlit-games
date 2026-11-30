(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const go="181",Bh=0,nc=1,zh=2,Il=1,Ul=2,yn=3,Gn=0,Ne=1,le=2,wn=0,Vi=1,ma=2,ic=3,sc=4,kh=5,si=100,Vh=101,Gh=102,Hh=103,Wh=104,Xh=200,qh=201,Yh=202,$h=203,xa=204,ga=205,Kh=206,Zh=207,jh=208,Jh=209,Qh=210,tu=211,eu=212,nu=213,iu=214,_a=0,va=1,Ma=2,Xi=3,ba=4,ya=5,Sa=6,Ea=7,_o=0,su=1,ru=2,kn=0,au=1,ou=2,cu=3,Nl=4,lu=5,hu=6,uu=7,Fl=300,qi=301,Yi=302,wa=303,Ta=304,Sr=306,gs=1e3,En=1001,Aa=1002,Ke=1003,fu=1004,Ls=1005,Ge=1006,Cr=1007,oi=1008,pn=1009,Ol=1010,Bl=1011,_s=1012,vo=1013,li=1014,un=1015,ji=1016,Mo=1017,bo=1018,vs=1020,zl=35902,kl=35899,Vl=1021,Gl=1022,on=1023,Ms=1026,bs=1027,yo=1028,So=1029,Eo=1030,wo=1031,To=1033,lr=33776,hr=33777,ur=33778,fr=33779,Ra=35840,Ca=35841,Pa=35842,La=35843,Da=36196,Ia=37492,Ua=37496,Na=37808,Fa=37809,Oa=37810,Ba=37811,za=37812,ka=37813,Va=37814,Ga=37815,Ha=37816,Wa=37817,Xa=37818,qa=37819,Ya=37820,$a=37821,Ka=36492,Za=36494,ja=36495,Ja=36283,Qa=36284,to=36285,eo=36286,du=3200,pu=3201,Ao=0,mu=1,Bn="",ze="srgb",$i="srgb-linear",mr="linear",ce="srgb",_i=7680,rc=519,xu=512,gu=513,_u=514,Hl=515,vu=516,Mu=517,bu=518,yu=519,ac=35044,Su=35048,oc="300 es",fn=2e3,xr=2001;function Wl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function gr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Eu(){const i=gr("canvas");return i.style.display="block",i}const cc={};function lc(...i){const t="THREE."+i.shift();console.log(t,...i)}function qt(...i){const t="THREE."+i.shift();console.warn(t,...i)}function ve(...i){const t="THREE."+i.shift();console.error(t,...i)}function ys(...i){const t=i.join(" ");t in cc||(cc[t]=!0,qt(...i))}function wu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}class Ji{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Le=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let hc=1234567;const Gi=Math.PI/180,Ss=180/Math.PI;function di(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Le[i&255]+Le[i>>8&255]+Le[i>>16&255]+Le[i>>24&255]+"-"+Le[t&255]+Le[t>>8&255]+"-"+Le[t>>16&15|64]+Le[t>>24&255]+"-"+Le[e&63|128]+Le[e>>8&255]+"-"+Le[e>>16&255]+Le[e>>24&255]+Le[n&255]+Le[n>>8&255]+Le[n>>16&255]+Le[n>>24&255]).toLowerCase()}function Qt(i,t,e){return Math.max(t,Math.min(e,i))}function Ro(i,t){return(i%t+t)%t}function Tu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Au(i,t,e){return i!==t?(e-i)/(t-i):0}function ps(i,t,e){return(1-e)*i+e*t}function Ru(i,t,e,n){return ps(i,t,1-Math.exp(-e*n))}function Cu(i,t=1){return t-Math.abs(Ro(i,t*2)-t)}function Pu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Lu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Du(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Iu(i,t){return i+Math.random()*(t-i)}function Uu(i){return i*(.5-Math.random())}function Nu(i){i!==void 0&&(hc=i);let t=hc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Fu(i){return i*Gi}function Ou(i){return i*Ss}function Bu(i){return(i&i-1)===0&&i!==0}function zu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ku(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Vu(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),u=a((t+n)/2),h=r((t-n)/2),d=a((t-n)/2),f=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*u,c*h,c*d,o*l);break;case"YZY":i.set(c*d,o*u,c*h,o*l);break;case"ZXZ":i.set(c*h,c*d,o*u,o*l);break;case"XZX":i.set(o*u,c*g,c*f,o*l);break;case"YXY":i.set(c*f,o*u,c*g,o*l);break;case"ZYZ":i.set(c*g,c*f,o*u,o*l);break;default:qt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function zi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Oe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Pe={DEG2RAD:Gi,RAD2DEG:Ss,generateUUID:di,clamp:Qt,euclideanModulo:Ro,mapLinear:Tu,inverseLerp:Au,lerp:ps,damp:Ru,pingpong:Cu,smoothstep:Pu,smootherstep:Lu,randInt:Du,randFloat:Iu,randFloatSpread:Uu,seededRandom:Nu,degToRad:Fu,radToDeg:Ou,isPowerOfTwo:Bu,ceilPowerOfTwo:zu,floorPowerOfTwo:ku,setQuaternionFromProperEuler:Vu,normalize:Oe,denormalize:zi};class Mt{constructor(t=0,e=0){Mt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class An{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(o<=0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(o>=1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(h!==_||c!==d||l!==f||u!==g){let m=c*d+l*f+u*g+h*_;m<0&&(d=-d,f=-f,g=-g,_=-_,m=-m);let p=1-o;if(m<.9995){const y=Math.acos(m),b=Math.sin(y);p=Math.sin(p*y)/b,o=Math.sin(o*y)/b,c=c*p+d*o,l=l*p+f*o,u=u*p+g*o,h=h*p+_*o}else{c=c*p+d*o,l=l*p+f*o,u=u*p+g*o,h=h*p+_*o;const y=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=y,l*=y,u*=y,h*=y}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+u*h+c*f-l*d,t[e+1]=c*g+u*d+l*h-o*f,t[e+2]=l*g+u*f+o*d-c*h,t[e+3]=u*g-o*h-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),h=o(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"YZX":this._x=d*u*h+l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h-d*f*g;break;case"XZY":this._x=d*u*h-l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h+d*f*g;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],u=e[6],h=e[10],d=n+o+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>h){const f=2*Math.sqrt(1+n-o-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>h){const f=2*Math.sqrt(1+o-n-h);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+u)/f}else{const f=2*Math.sqrt(1+h-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e<=0)return this;if(e>=1)return this.copy(t);let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){const l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,e=Math.sin(e*l)/u,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(t=0,e=0,n=0){k.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(uc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(uc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),u=2*(o*e-r*s),h=2*(r*n-a*e);return this.x=e+c*l+a*h-o*u,this.y=n+c*u+o*l-r*h,this.z=s+c*h+r*u-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Pr.copy(this).projectOnVector(t),this.sub(Pr)}reflect(t){return this.sub(Pr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Pr=new k,uc=new An;class jt{constructor(t,e,n,s,r,a,o,c,l){jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){const u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],y=s[1],b=s[4],S=s[7],D=s[2],T=s[5],L=s[8];return r[0]=a*_+o*y+c*D,r[3]=a*m+o*b+c*T,r[6]=a*p+o*S+c*L,r[1]=l*_+u*y+h*D,r[4]=l*m+u*b+h*T,r[7]=l*p+u*S+h*L,r[2]=d*_+f*y+g*D,r[5]=d*m+f*b+g*T,r[8]=d*p+f*S+g*L,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8];return e*a*u-e*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],h=u*a-o*l,d=o*c-u*r,f=l*r-a*c,g=e*h+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=h*_,t[1]=(s*l-u*n)*_,t[2]=(o*n-s*a)*_,t[3]=d*_,t[4]=(u*e-s*c)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(n*c-l*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Lr.makeScale(t,e)),this}rotate(t){return this.premultiply(Lr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Lr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Lr=new jt,fc=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dc=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gu(){const i={enabled:!0,workingColorSpace:$i,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ce&&(s.r=Tn(s.r),s.g=Tn(s.g),s.b=Tn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ce&&(s.r=Hi(s.r),s.g=Hi(s.g),s.b=Hi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bn?mr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ys("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ys("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$i]:{primaries:t,whitePoint:n,transfer:mr,toXYZ:fc,fromXYZ:dc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:n,transfer:ce,toXYZ:fc,fromXYZ:dc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),i}const ie=Gu();function Tn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let vi;class Hu{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{vi===void 0&&(vi=gr("canvas")),vi.width=t.width,vi.height=t.height;const s=vi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=vi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=gr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Tn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Tn(e[n]/255)*255):e[n]=Tn(e[n]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Wu=0;class Co{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=di(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Dr(s[a].image)):r.push(Dr(s[a]))}else r=Dr(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Dr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Hu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}let Xu=0;const Ir=new k;class Ce extends Ji{constructor(t=Ce.DEFAULT_IMAGE,e=Ce.DEFAULT_MAPPING,n=En,s=En,r=Ge,a=oi,o=on,c=pn,l=Ce.DEFAULT_ANISOTROPY,u=Bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xu++}),this.uuid=di(),this.name="",this.source=new Co(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ir).x}get height(){return this.source.getSize(Ir).y}get depth(){return this.source.getSize(Ir).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case gs:t.x=t.x-Math.floor(t.x);break;case En:t.x=t.x<0?0:1;break;case Aa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case gs:t.y=t.y-Math.floor(t.y);break;case En:t.y=t.y<0?0:1;break;case Aa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ce.DEFAULT_IMAGE=null;Ce.DEFAULT_MAPPING=Fl;Ce.DEFAULT_ANISOTROPY=1;class Me{constructor(t=0,e=0,n=0,s=1){Me.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(l+1)/2,S=(f+1)/2,D=(p+1)/2,T=(u+d)/4,L=(h+_)/4,U=(g+m)/4;return b>S&&b>D?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=T/n,r=L/n):S>D?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=T/s,r=U/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=L/r,s=U/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(h-_)/y,this.z=(d-u)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class qu extends Ji{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ge,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new Ce(s);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Ge,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Co(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hi extends qu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Xl extends Ce{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Yu extends Ce{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class pi{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,sn):sn.fromBufferAttribute(r,a),sn.applyMatrix4(t.matrixWorld),this.expandByPoint(sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ds.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ds.copy(n.boundingBox)),Ds.applyMatrix4(t.matrixWorld),this.union(Ds)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,sn),sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ns),Is.subVectors(this.max,ns),Mi.subVectors(t.a,ns),bi.subVectors(t.b,ns),yi.subVectors(t.c,ns),Pn.subVectors(bi,Mi),Ln.subVectors(yi,bi),Yn.subVectors(Mi,yi);let e=[0,-Pn.z,Pn.y,0,-Ln.z,Ln.y,0,-Yn.z,Yn.y,Pn.z,0,-Pn.x,Ln.z,0,-Ln.x,Yn.z,0,-Yn.x,-Pn.y,Pn.x,0,-Ln.y,Ln.x,0,-Yn.y,Yn.x,0];return!Ur(e,Mi,bi,yi,Is)||(e=[1,0,0,0,1,0,0,0,1],!Ur(e,Mi,bi,yi,Is))?!1:(Us.crossVectors(Pn,Ln),e=[Us.x,Us.y,Us.z],Ur(e,Mi,bi,yi,Is))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const xn=[new k,new k,new k,new k,new k,new k,new k,new k],sn=new k,Ds=new pi,Mi=new k,bi=new k,yi=new k,Pn=new k,Ln=new k,Yn=new k,ns=new k,Is=new k,Us=new k,$n=new k;function Ur(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){$n.fromArray(i,r);const o=s.x*Math.abs($n.x)+s.y*Math.abs($n.y)+s.z*Math.abs($n.z),c=t.dot($n),l=e.dot($n),u=n.dot($n);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}const $u=new pi,is=new k,Nr=new k;class mi{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):$u.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;is.subVectors(t,this.center);const e=is.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(is,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Nr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(is.copy(t.center).add(Nr)),this.expandByPoint(is.copy(t.center).sub(Nr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const gn=new k,Fr=new k,Ns=new k,Dn=new k,Or=new k,Fs=new k,Br=new k;class Po{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=gn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gn.copy(this.origin).addScaledVector(this.direction,e),gn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Fr.copy(t).add(e).multiplyScalar(.5),Ns.copy(e).sub(t).normalize(),Dn.copy(this.origin).sub(Fr);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Ns),o=Dn.dot(this.direction),c=-Dn.dot(Ns),l=Dn.lengthSq(),u=Math.abs(1-a*a);let h,d,f,g;if(u>0)if(h=a*c-o,d=a*o-c,g=r*u,h>=0)if(d>=-g)if(d<=g){const _=1/u;h*=_,d*=_,f=h*(h+a*d+2*o)+d*(a*h+d+2*c)+l}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Fr).addScaledVector(Ns,d),f}intersectSphere(t,e){gn.subVectors(t.center,this.origin);const n=gn.dot(this.direction),s=gn.dot(gn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-d.z)*h,c=(t.max.z-d.z)*h):(o=(t.max.z-d.z)*h,c=(t.min.z-d.z)*h),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,gn)!==null}intersectTriangle(t,e,n,s,r){Or.subVectors(e,t),Fs.subVectors(n,t),Br.crossVectors(Or,Fs);let a=this.direction.dot(Br),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Dn.subVectors(this.origin,t);const c=o*this.direction.dot(Fs.crossVectors(Dn,Fs));if(c<0)return null;const l=o*this.direction.dot(Or.cross(Dn));if(l<0||c+l>a)return null;const u=-o*Dn.dot(Br);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class he{constructor(t,e,n,s,r,a,o,c,l,u,h,d,f,g,_,m){he.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,u,h,d,f,g,_,m)}set(t,e,n,s,r,a,o,c,l,u,h,d,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new he().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Si.setFromMatrixColumn(t,0).length(),r=1/Si.setFromMatrixColumn(t,1).length(),a=1/Si.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const d=a*u,f=a*h,g=o*u,_=o*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=f+g*l,e[5]=d-_*l,e[9]=-o*c,e[2]=_-d*l,e[6]=g+f*l,e[10]=a*c}else if(t.order==="YXZ"){const d=c*u,f=c*h,g=l*u,_=l*h;e[0]=d+_*o,e[4]=g*o-f,e[8]=a*l,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=f*o-g,e[6]=_+d*o,e[10]=a*c}else if(t.order==="ZXY"){const d=c*u,f=c*h,g=l*u,_=l*h;e[0]=d-_*o,e[4]=-a*h,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*u,e[9]=_-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const d=a*u,f=a*h,g=o*u,_=o*h;e[0]=c*u,e[4]=g*l-f,e[8]=d*l+_,e[1]=c*h,e[5]=_*l+d,e[9]=f*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const d=a*c,f=a*l,g=o*c,_=o*l;e[0]=c*u,e[4]=_-d*h,e[8]=g*h+f,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-l*u,e[6]=f*h+g,e[10]=d-_*h}else if(t.order==="XZY"){const d=a*c,f=a*l,g=o*c,_=o*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=d*h+_,e[5]=a*u,e[9]=f*h-g,e[2]=g*h-f,e[6]=o*u,e[10]=_*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ku,t,Zu)}lookAt(t,e,n){const s=this.elements;return qe.subVectors(t,e),qe.lengthSq()===0&&(qe.z=1),qe.normalize(),In.crossVectors(n,qe),In.lengthSq()===0&&(Math.abs(n.z)===1?qe.x+=1e-4:qe.z+=1e-4,qe.normalize(),In.crossVectors(n,qe)),In.normalize(),Os.crossVectors(qe,In),s[0]=In.x,s[4]=Os.x,s[8]=qe.x,s[1]=In.y,s[5]=Os.y,s[9]=qe.y,s[2]=In.z,s[6]=Os.z,s[10]=qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],y=n[3],b=n[7],S=n[11],D=n[15],T=s[0],L=s[4],U=s[8],E=s[12],M=s[1],w=s[5],P=s[9],O=s[13],q=s[2],R=s[6],B=s[10],H=s[14],V=s[3],$=s[7],et=s[11],bt=s[15];return r[0]=a*T+o*M+c*q+l*V,r[4]=a*L+o*w+c*R+l*$,r[8]=a*U+o*P+c*B+l*et,r[12]=a*E+o*O+c*H+l*bt,r[1]=u*T+h*M+d*q+f*V,r[5]=u*L+h*w+d*R+f*$,r[9]=u*U+h*P+d*B+f*et,r[13]=u*E+h*O+d*H+f*bt,r[2]=g*T+_*M+m*q+p*V,r[6]=g*L+_*w+m*R+p*$,r[10]=g*U+_*P+m*B+p*et,r[14]=g*E+_*O+m*H+p*bt,r[3]=y*T+b*M+S*q+D*V,r[7]=y*L+b*w+S*R+D*$,r[11]=y*U+b*P+S*B+D*et,r[15]=y*E+b*O+S*H+D*bt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],u=t[2],h=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*c*h-s*l*h-r*o*d+n*l*d+s*o*f-n*c*f)+_*(+e*c*f-e*l*d+r*a*d-s*a*f+s*l*u-r*c*u)+m*(+e*l*h-e*o*f-r*a*h+n*a*f+r*o*u-n*l*u)+p*(-s*o*u-e*c*h+e*o*d+s*a*h-n*a*d+n*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],h=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],y=h*m*l-_*d*l+_*c*f-o*m*f-h*c*p+o*d*p,b=g*d*l-u*m*l-g*c*f+a*m*f+u*c*p-a*d*p,S=u*_*l-g*h*l+g*o*f-a*_*f-u*o*p+a*h*p,D=g*h*c-u*_*c-g*o*d+a*_*d+u*o*m-a*h*m,T=e*y+n*b+s*S+r*D;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/T;return t[0]=y*L,t[1]=(_*d*r-h*m*r-_*s*f+n*m*f+h*s*p-n*d*p)*L,t[2]=(o*m*r-_*c*r+_*s*l-n*m*l-o*s*p+n*c*p)*L,t[3]=(h*c*r-o*d*r-h*s*l+n*d*l+o*s*f-n*c*f)*L,t[4]=b*L,t[5]=(u*m*r-g*d*r+g*s*f-e*m*f-u*s*p+e*d*p)*L,t[6]=(g*c*r-a*m*r-g*s*l+e*m*l+a*s*p-e*c*p)*L,t[7]=(a*d*r-u*c*r+u*s*l-e*d*l-a*s*f+e*c*f)*L,t[8]=S*L,t[9]=(g*h*r-u*_*r-g*n*f+e*_*f+u*n*p-e*h*p)*L,t[10]=(a*_*r-g*o*r+g*n*l-e*_*l-a*n*p+e*o*p)*L,t[11]=(u*o*r-a*h*r-u*n*l+e*h*l+a*n*f-e*o*f)*L,t[12]=D*L,t[13]=(u*_*s-g*h*s+g*n*d-e*_*d-u*n*m+e*h*m)*L,t[14]=(g*o*s-a*_*s-g*n*c+e*_*c+a*n*m-e*o*m)*L,t[15]=(a*h*s-u*o*s+u*n*c-e*h*c-a*n*d+e*o*d)*L,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,u=a+a,h=o+o,d=r*l,f=r*u,g=r*h,_=a*u,m=a*h,p=o*h,y=c*l,b=c*u,S=c*h,D=n.x,T=n.y,L=n.z;return s[0]=(1-(_+p))*D,s[1]=(f+S)*D,s[2]=(g-b)*D,s[3]=0,s[4]=(f-S)*T,s[5]=(1-(d+p))*T,s[6]=(m+y)*T,s[7]=0,s[8]=(g+b)*L,s[9]=(m-y)*L,s[10]=(1-(d+_))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Si.set(s[0],s[1],s[2]).length();const a=Si.set(s[4],s[5],s[6]).length(),o=Si.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],rn.copy(this);const l=1/r,u=1/a,h=1/o;return rn.elements[0]*=l,rn.elements[1]*=l,rn.elements[2]*=l,rn.elements[4]*=u,rn.elements[5]*=u,rn.elements[6]*=u,rn.elements[8]*=h,rn.elements[9]*=h,rn.elements[10]*=h,e.setFromRotationMatrix(rn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=fn,c=!1){const l=this.elements,u=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s);let g,_;if(c)g=r/(a-r),_=a*r/(a-r);else if(o===fn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===xr)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=fn,c=!1){const l=this.elements,u=2/(e-t),h=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s);let g,_;if(c)g=1/(a-r),_=a/(a-r);else if(o===fn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===xr)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Si=new k,rn=new he,Ku=new k(0,0,0),Zu=new k(1,1,1),In=new k,Os=new k,qe=new k,pc=new he,mc=new An;class en{constructor(t=0,e=0,n=0,s=en.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Qt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mc.setFromEuler(this),this.setFromQuaternion(mc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}en.DEFAULT_ORDER="XYZ";class ql{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ju=0;const xc=new k,Ei=new An,_n=new he,Bs=new k,ss=new k,Ju=new k,Qu=new An,gc=new k(1,0,0),_c=new k(0,1,0),vc=new k(0,0,1),Mc={type:"added"},tf={type:"removed"},wi={type:"childadded",child:null},zr={type:"childremoved",child:null};class be extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=be.DEFAULT_UP.clone();const t=new k,e=new en,n=new An,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new jt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=be.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ql,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ei.setFromAxisAngle(t,e),this.quaternion.multiply(Ei),this}rotateOnWorldAxis(t,e){return Ei.setFromAxisAngle(t,e),this.quaternion.premultiply(Ei),this}rotateX(t){return this.rotateOnAxis(gc,t)}rotateY(t){return this.rotateOnAxis(_c,t)}rotateZ(t){return this.rotateOnAxis(vc,t)}translateOnAxis(t,e){return xc.copy(t).applyQuaternion(this.quaternion),this.position.add(xc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gc,t)}translateY(t){return this.translateOnAxis(_c,t)}translateZ(t){return this.translateOnAxis(vc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_n.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Bs.copy(t):Bs.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_n.lookAt(ss,Bs,this.up):_n.lookAt(Bs,ss,this.up),this.quaternion.setFromRotationMatrix(_n),s&&(_n.extractRotation(s.matrixWorld),Ei.setFromRotationMatrix(_n),this.quaternion.premultiply(Ei.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ve("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mc),wi.child=t,this.dispatchEvent(wi),wi.child=null):ve("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(tf),zr.child=t,this.dispatchEvent(zr),zr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_n.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_n.multiply(t.parent.matrixWorld)),t.applyMatrix4(_n),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mc),wi.child=t,this.dispatchEvent(wi),wi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ss,t,Ju),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ss,Qu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),u=a(t.images),h=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const c=[];for(const l in o){const u=o[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}be.DEFAULT_UP=new k(0,1,0);be.DEFAULT_MATRIX_AUTO_UPDATE=!0;be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const an=new k,vn=new k,kr=new k,Mn=new k,Ti=new k,Ai=new k,bc=new k,Vr=new k,Gr=new k,Hr=new k,Wr=new Me,Xr=new Me,qr=new Me;class Qe{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),an.subVectors(t,e),s.cross(an);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){an.subVectors(s,e),vn.subVectors(n,e),kr.subVectors(t,e);const a=an.dot(an),o=an.dot(vn),c=an.dot(kr),l=vn.dot(vn),u=vn.dot(kr),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;const d=1/h,f=(l*c-o*u)*d,g=(a*u-o*c)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Mn)===null?!1:Mn.x>=0&&Mn.y>=0&&Mn.x+Mn.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Mn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Mn.x),c.addScaledVector(a,Mn.y),c.addScaledVector(o,Mn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Wr.setScalar(0),Xr.setScalar(0),qr.setScalar(0),Wr.fromBufferAttribute(t,e),Xr.fromBufferAttribute(t,n),qr.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Wr,r.x),a.addScaledVector(Xr,r.y),a.addScaledVector(qr,r.z),a}static isFrontFacing(t,e,n,s){return an.subVectors(n,e),vn.subVectors(t,e),an.cross(vn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return an.subVectors(this.c,this.b),vn.subVectors(this.a,this.b),an.cross(vn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Qe.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Qe.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Qe.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Qe.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Qe.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;Ti.subVectors(s,n),Ai.subVectors(r,n),Vr.subVectors(t,n);const c=Ti.dot(Vr),l=Ai.dot(Vr);if(c<=0&&l<=0)return e.copy(n);Gr.subVectors(t,s);const u=Ti.dot(Gr),h=Ai.dot(Gr);if(u>=0&&h<=u)return e.copy(s);const d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return a=c/(c-u),e.copy(n).addScaledVector(Ti,a);Hr.subVectors(t,r);const f=Ti.dot(Hr),g=Ai.dot(Hr);if(g>=0&&f<=g)return e.copy(r);const _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(Ai,o);const m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return bc.subVectors(r,s),o=(h-u)/(h-u+(f-g)),e.copy(s).addScaledVector(bc,o);const p=1/(m+_+d);return a=_*p,o=d*p,e.copy(n).addScaledVector(Ti,a).addScaledVector(Ai,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Yl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},zs={h:0,s:0,l:0};function Yr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Vt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ie.workingColorSpace){if(t=Ro(t,1),e=Qt(e,0,1),n=Qt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Yr(a,r,t+1/3),this.g=Yr(a,r,t),this.b=Yr(a,r,t-1/3)}return ie.colorSpaceToWorking(this,s),this}setStyle(t,e=ze){function n(r){r!==void 0&&parseFloat(r)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){const n=Yl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Tn(t.r),this.g=Tn(t.g),this.b=Tn(t.b),this}copyLinearToSRGB(t){return this.r=Hi(t.r),this.g=Hi(t.g),this.b=Hi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return ie.workingToColorSpace(De.copy(this),t),Math.round(Qt(De.r*255,0,255))*65536+Math.round(Qt(De.g*255,0,255))*256+Math.round(Qt(De.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(De.copy(this),e);const n=De.r,s=De.g,r=De.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const u=(o+a)/2;if(o===a)c=0,l=0;else{const h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(De.copy(this),e),t.r=De.r,t.g=De.g,t.b=De.b,t}getStyle(t=ze){ie.workingToColorSpace(De.copy(this),t);const e=De.r,n=De.g,s=De.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Un),this.setHSL(Un.h+t,Un.s+e,Un.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Un),t.getHSL(zs);const n=ps(Un.h,zs.h,e),s=ps(Un.s,zs.s,e),r=ps(Un.l,zs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const De=new Vt;Vt.NAMES=Yl;let ef=0;class Hn extends Ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=di(),this.name="",this.type="Material",this.blending=Vi,this.side=Gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xa,this.blendDst=ga,this.blendEquation=si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=Xi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_i,this.stencilZFail=_i,this.stencilZPass=_i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vi&&(n.blending=this.blending),this.side!==Gn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==xa&&(n.blendSrc=this.blendSrc),this.blendDst!==ga&&(n.blendDst=this.blendDst),this.blendEquation!==si&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Xi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_i&&(n.stencilFail=this.stencilFail),this.stencilZFail!==_i&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==_i&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ie extends Hn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=_o,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Se=new k,ks=new Mt;let nf=0;class He{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ac,this.updateRanges=[],this.gpuType=un,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ks.fromBufferAttribute(this,e),ks.applyMatrix3(t),this.setXY(e,ks.x,ks.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=zi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Oe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=zi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=zi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=zi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=zi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),s=Oe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),s=Oe(s,this.array),r=Oe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ac&&(t.usage=this.usage),t}}class $l extends He{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Kl extends He{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Zt extends He{constructor(t,e,n){super(new Float32Array(t),e,n)}}let sf=0;const je=new he,$r=new be,Ri=new k,Ye=new pi,rs=new pi,Re=new k;class re extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wl(t)?Kl:$l)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return je.makeRotationFromQuaternion(t),this.applyMatrix4(je),this}rotateX(t){return je.makeRotationX(t),this.applyMatrix4(je),this}rotateY(t){return je.makeRotationY(t),this.applyMatrix4(je),this}rotateZ(t){return je.makeRotationZ(t),this.applyMatrix4(je),this}translate(t,e,n){return je.makeTranslation(t,e,n),this.applyMatrix4(je),this}scale(t,e,n){return je.makeScale(t,e,n),this.applyMatrix4(je),this}lookAt(t){return $r.lookAt(t),$r.updateMatrix(),this.applyMatrix4($r.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ri).negate(),this.translate(Ri.x,Ri.y,Ri.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Zt(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Ye.setFromBufferAttribute(r),this.morphTargetsRelative?(Re.addVectors(this.boundingBox.min,Ye.min),this.boundingBox.expandByPoint(Re),Re.addVectors(this.boundingBox.max,Ye.max),this.boundingBox.expandByPoint(Re)):(this.boundingBox.expandByPoint(Ye.min),this.boundingBox.expandByPoint(Ye.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){const n=this.boundingSphere.center;if(Ye.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];rs.setFromBufferAttribute(o),this.morphTargetsRelative?(Re.addVectors(Ye.min,rs.min),Ye.expandByPoint(Re),Re.addVectors(Ye.max,rs.max),Ye.expandByPoint(Re)):(Ye.expandByPoint(rs.min),Ye.expandByPoint(rs.max))}Ye.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Re.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Re));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Re.fromBufferAttribute(o,l),c&&(Ri.fromBufferAttribute(t,l),Re.add(Ri)),s=Math.max(s,n.distanceToSquared(Re))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new He(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let U=0;U<n.count;U++)o[U]=new k,c[U]=new k;const l=new k,u=new k,h=new k,d=new Mt,f=new Mt,g=new Mt,_=new k,m=new k;function p(U,E,M){l.fromBufferAttribute(n,U),u.fromBufferAttribute(n,E),h.fromBufferAttribute(n,M),d.fromBufferAttribute(r,U),f.fromBufferAttribute(r,E),g.fromBufferAttribute(r,M),u.sub(l),h.sub(l),f.sub(d),g.sub(d);const w=1/(f.x*g.y-g.x*f.y);isFinite(w)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(w),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(w),o[U].add(_),o[E].add(_),o[M].add(_),c[U].add(m),c[E].add(m),c[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let U=0,E=y.length;U<E;++U){const M=y[U],w=M.start,P=M.count;for(let O=w,q=w+P;O<q;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const b=new k,S=new k,D=new k,T=new k;function L(U){D.fromBufferAttribute(s,U),T.copy(D);const E=o[U];b.copy(E),b.sub(D.multiplyScalar(D.dot(E))).normalize(),S.crossVectors(T,E);const w=S.dot(c[U])<0?-1:1;a.setXYZW(U,b.x,b.y,b.z,w)}for(let U=0,E=y.length;U<E;++U){const M=y[U],w=M.start,P=M.count;for(let O=w,q=w+P;O<q;O+=3)L(t.getX(O+0)),L(t.getX(O+1)),L(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new k,r=new k,a=new k,o=new k,c=new k,l=new k,u=new k,h=new k;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),o.add(u),c.add(u),l.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Re.fromBufferAttribute(t,e),Re.normalize(),t.setXYZ(e,Re.x,Re.y,Re.z)}toNonIndexed(){function t(o,c){const l=o.array,u=o.itemSize,h=o.normalized,d=new l.constructor(c.length*u);let f=0,g=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?f=c[_]*o.data.stride+o.offset:f=c[_]*u;for(let p=0;p<u;p++)d[g++]=l[f++]}return new He(d,u,h)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new re,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,n);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){const d=l[u],f=t(d,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){const f=l[h];u.push(f.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(e))}const r=t.morphAttributes;for(const l in r){const u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,u=a.length;l<u;l++){const h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const yc=new he,Kn=new Po,Vs=new mi,Sc=new k,Gs=new k,Hs=new k,Ws=new k,Kr=new k,Xs=new k,Ec=new k,qs=new k;class se extends be{constructor(t=new re,e=new Ie){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Xs.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=o[c],h=r[c];u!==0&&(Kr.fromBufferAttribute(h,t),a?Xs.addScaledVector(Kr,u):Xs.addScaledVector(Kr.sub(e),u))}e.add(Xs)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vs.copy(n.boundingSphere),Vs.applyMatrix4(r),Kn.copy(t.ray).recast(t.near),!(Vs.containsPoint(Kn.origin)===!1&&(Kn.intersectSphere(Vs,Sc)===null||Kn.origin.distanceToSquared(Sc)>(t.far-t.near)**2))&&(yc.copy(r).invert(),Kn.copy(t.ray).applyMatrix4(yc),!(n.boundingBox!==null&&Kn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Kn)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),b=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let S=y,D=b;S<D;S+=3){const T=o.getX(S),L=o.getX(S+1),U=o.getX(S+2);s=Ys(this,p,t,n,l,u,h,T,L,U),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const y=o.getX(m),b=o.getX(m+1),S=o.getX(m+2);s=Ys(this,a,t,n,l,u,h,y,b,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),b=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let S=y,D=b;S<D;S+=3){const T=S,L=S+1,U=S+2;s=Ys(this,p,t,n,l,u,h,T,L,U),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const y=m,b=m+1,S=m+2;s=Ys(this,a,t,n,l,u,h,y,b,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function rf(i,t,e,n,s,r,a,o){let c;if(t.side===Ne?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Gn,o),c===null)return null;qs.copy(o),qs.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(qs);return l<e.near||l>e.far?null:{distance:l,point:qs.clone(),object:i}}function Ys(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Gs),i.getVertexPosition(c,Hs),i.getVertexPosition(l,Ws);const u=rf(i,t,e,n,Gs,Hs,Ws,Ec);if(u){const h=new k;Qe.getBarycoord(Ec,Gs,Hs,Ws,h),s&&(u.uv=Qe.getInterpolatedAttribute(s,o,c,l,h,new Mt)),r&&(u.uv1=Qe.getInterpolatedAttribute(r,o,c,l,h,new Mt)),a&&(u.normal=Qe.getInterpolatedAttribute(a,o,c,l,h,new k),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:c,c:l,normal:new k,materialIndex:0};Qe.getNormal(Gs,Hs,Ws,d.normal),u.face=d,u.barycoord=h}return u}class Cn extends re{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],u=[],h=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(h,2));function g(_,m,p,y,b,S,D,T,L,U,E){const M=S/L,w=D/U,P=S/2,O=D/2,q=T/2,R=L+1,B=U+1;let H=0,V=0;const $=new k;for(let et=0;et<B;et++){const bt=et*w-O;for(let Ot=0;Ot<R;Ot++){const Ft=Ot*M-P;$[_]=Ft*y,$[m]=bt*b,$[p]=q,l.push($.x,$.y,$.z),$[_]=0,$[m]=0,$[p]=T>0?1:-1,u.push($.x,$.y,$.z),h.push(Ot/L),h.push(1-et/U),H+=1}}for(let et=0;et<U;et++)for(let bt=0;bt<L;bt++){const Ot=d+bt+R*et,Ft=d+bt+R*(et+1),zt=d+(bt+1)+R*(et+1),Ht=d+(bt+1)+R*et;c.push(Ot,Ft,Ht),c.push(Ft,zt,Ht),V+=6}o.addGroup(f,V,E),f+=V,d+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ki(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Be(i){const t={};for(let e=0;e<i.length;e++){const n=Ki(i[e]);for(const s in n)t[s]=n[s]}return t}function af(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Zl(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}const of={clone:Ki,merge:Be};var cf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ue extends Hn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cf,this.fragmentShader=lf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ki(t.uniforms),this.uniformsGroups=af(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class jl extends be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Nn=new k,wc=new Mt,Tc=new Mt;class Je extends jl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ss*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Gi*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ss*2*Math.atan(Math.tan(Gi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Nn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Nn.x,Nn.y).multiplyScalar(-t/Nn.z),Nn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Nn.x,Nn.y).multiplyScalar(-t/Nn.z)}getViewSize(t,e){return this.getViewBounds(t,wc,Tc),e.subVectors(Tc,wc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Gi*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ci=-90,Pi=1;class hf extends be{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Je(Ci,Pi,t,e);s.layers=this.layers,this.add(s);const r=new Je(Ci,Pi,t,e);r.layers=this.layers,this.add(r);const a=new Je(Ci,Pi,t,e);a.layers=this.layers,this.add(a);const o=new Je(Ci,Pi,t,e);o.layers=this.layers,this.add(o);const c=new Je(Ci,Pi,t,e);c.layers=this.layers,this.add(c);const l=new Je(Ci,Pi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===xr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Jl extends Ce{constructor(t=[],e=qi,n,s,r,a,o,c,l,u){super(t,e,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class uf extends hi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Jl(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Cn(5,5,5),r=new Ue({name:"CubemapFromEquirect",uniforms:Ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ne,blending:wn});r.uniforms.tEquirect.value=e;const a=new se(s,r),o=e.minFilter;return e.minFilter===oi&&(e.minFilter=Ge),new hf(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class dn extends be{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ff={type:"move"};class Zr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ff)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new dn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Lo{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Vt(t),this.density=e}clone(){return new Lo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Do{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Vt(t),this.near=e,this.far=n}clone(){return new Do(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Ac extends be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new en,this.environmentIntensity=1,this.environmentRotation=new en,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Io extends Ce{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Ke,u=Ke,h,d){super(null,a,o,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Rc extends He{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Li=new he,Cc=new he,$s=[],Pc=new pi,df=new he,as=new se,os=new mi;class Er extends se{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Rc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,df)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new pi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Li),Pc.copy(t.boundingBox).applyMatrix4(Li),this.boundingBox.union(Pc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new mi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Li),os.copy(t.boundingSphere).applyMatrix4(Li),this.boundingSphere.union(os)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(as.geometry=this.geometry,as.material=this.material,as.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),os.copy(this.boundingSphere),os.applyMatrix4(n),t.ray.intersectsSphere(os)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Li),Cc.multiplyMatrices(n,Li),as.matrixWorld=Cc,as.raycast(t,$s);for(let a=0,o=$s.length;a<o;a++){const c=$s[a];c.instanceId=r,c.object=this,e.push(c)}$s.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Rc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Io(new Float32Array(s*this.count),s,this.count,yo,un));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const jr=new k,pf=new k,mf=new jt;class ii{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=jr.subVectors(n,e).cross(pf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(jr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||mf.getNormalMatrix(t),s=this.coplanarPoint(jr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Zn=new mi,xf=new Mt(.5,.5),Ks=new k;class Uo{constructor(t=new ii,e=new ii,n=new ii,s=new ii,r=new ii,a=new ii){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=fn,n=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],y=r[12],b=r[13],S=r[14],D=r[15];if(s[0].setComponents(l-a,f-u,p-g,D-y).normalize(),s[1].setComponents(l+a,f+u,p+g,D+y).normalize(),s[2].setComponents(l+o,f+h,p+_,D+b).normalize(),s[3].setComponents(l-o,f-h,p-_,D-b).normalize(),n)s[4].setComponents(c,d,m,S).normalize(),s[5].setComponents(l-c,f-d,p-m,D-S).normalize();else if(s[4].setComponents(l-c,f-d,p-m,D-S).normalize(),e===fn)s[5].setComponents(l+c,f+d,p+m,D+S).normalize();else if(e===xr)s[5].setComponents(c,d,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zn)}intersectsSprite(t){Zn.center.set(0,0,0);const e=xf.distanceTo(t.center);return Zn.radius=.7071067811865476+e,Zn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zn)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Ks.x=s.normal.x>0?t.max.x:t.min.x,Ks.y=s.normal.y>0?t.max.y:t.min.y,Ks.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ks)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class No extends Hn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const _r=new k,vr=new k,Lc=new he,cs=new Po,Zs=new mi,Jr=new k,Dc=new k;class gf extends be{constructor(t=new re,e=new No){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)_r.fromBufferAttribute(e,s-1),vr.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=_r.distanceTo(vr);t.setAttribute("lineDistance",new Zt(n,1))}else qt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zs.copy(n.boundingSphere),Zs.applyMatrix4(s),Zs.radius+=r,t.ray.intersectsSphere(Zs)===!1)return;Lc.copy(s).invert(),cs.copy(t.ray).applyMatrix4(Lc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=l){const p=u.getX(_),y=u.getX(_+1),b=js(this,t,cs,c,p,y,_);b&&e.push(b)}if(this.isLineLoop){const _=u.getX(g-1),m=u.getX(f),p=js(this,t,cs,c,_,m,g-1);p&&e.push(p)}}else{const f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=l){const p=js(this,t,cs,c,_,_+1,_);p&&e.push(p)}if(this.isLineLoop){const _=js(this,t,cs,c,g-1,f,g-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function js(i,t,e,n,s,r,a){const o=i.geometry.attributes.position;if(_r.fromBufferAttribute(o,s),vr.fromBufferAttribute(o,r),e.distanceSqToSegment(_r,vr,Jr,Dc)>n)return;Jr.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Jr);if(!(l<t.near||l>t.far))return{distance:l,point:Dc.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const Ic=new k,Uc=new k;class Fo extends gf{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Ic.fromBufferAttribute(e,s),Uc.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ic.distanceTo(Uc);t.setAttribute("lineDistance",new Zt(n,1))}else qt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class _f extends Hn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Nc=new he,no=new Po,Js=new mi,Qs=new k;class Fc extends be{constructor(t=new re,e=new _f){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Js.copy(n.boundingSphere),Js.applyMatrix4(s),Js.radius+=r,t.ray.intersectsSphere(Js)===!1)return;Nc.copy(s).invert(),no.copy(t.ray).applyMatrix4(Nc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){const d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=d,_=f;g<_;g++){const m=l.getX(g);Qs.fromBufferAttribute(h,m),Oc(Qs,m,c,s,t,e,this)}}else{const d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let g=d,_=f;g<_;g++)Qs.fromBufferAttribute(h,g),Oc(Qs,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Oc(i,t,e,n,s,r,a){const o=no.distanceSqToPoint(i);if(o<e){const c=new k;no.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Oo extends Ce{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ql extends Ce{constructor(t,e,n=li,s,r,a,o=Ke,c=Ke,l,u=Ms,h=1){if(u!==Ms&&u!==bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:h};super(d,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Co(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class th extends Ce{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ui extends re{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],d=[],f=[];let g=0;const _=[],m=n/2;let p=0;y(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new Zt(h,3)),this.setAttribute("normal",new Zt(d,3)),this.setAttribute("uv",new Zt(f,2));function y(){const S=new k,D=new k;let T=0;const L=(e-t)/n;for(let U=0;U<=r;U++){const E=[],M=U/r,w=M*(e-t)+t;for(let P=0;P<=s;P++){const O=P/s,q=O*c+o,R=Math.sin(q),B=Math.cos(q);D.x=w*R,D.y=-M*n+m,D.z=w*B,h.push(D.x,D.y,D.z),S.set(R,L,B).normalize(),d.push(S.x,S.y,S.z),f.push(O,1-M),E.push(g++)}_.push(E)}for(let U=0;U<s;U++)for(let E=0;E<r;E++){const M=_[E][U],w=_[E+1][U],P=_[E+1][U+1],O=_[E][U+1];(t>0||E!==0)&&(u.push(M,w,O),T+=3),(e>0||E!==r-1)&&(u.push(w,P,O),T+=3)}l.addGroup(p,T,0),p+=T}function b(S){const D=g,T=new Mt,L=new k;let U=0;const E=S===!0?t:e,M=S===!0?1:-1;for(let P=1;P<=s;P++)h.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),g++;const w=g;for(let P=0;P<=s;P++){const q=P/s*c+o,R=Math.cos(q),B=Math.sin(q);L.x=E*B,L.y=m*M,L.z=E*R,h.push(L.x,L.y,L.z),d.push(0,M,0),T.x=R*.5+.5,T.y=B*.5*M+.5,f.push(T.x,T.y),g++}for(let P=0;P<s;P++){const O=D+P,q=w+P;S===!0?u.push(q,q+1,O):u.push(q+1,q,O),U+=3}l.addGroup(p,U,S===!0?1:2),p+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ui(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Bo extends ui{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Bo(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class zo extends re{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),l(n),u(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const b=new k,S=new k,D=new k;for(let T=0;T<e.length;T+=3)f(e[T+0],b),f(e[T+1],S),f(e[T+2],D),c(b,S,D,y)}function c(y,b,S,D){const T=D+1,L=[];for(let U=0;U<=T;U++){L[U]=[];const E=y.clone().lerp(S,U/T),M=b.clone().lerp(S,U/T),w=T-U;for(let P=0;P<=w;P++)P===0&&U===T?L[U][P]=E:L[U][P]=E.clone().lerp(M,P/w)}for(let U=0;U<T;U++)for(let E=0;E<2*(T-U)-1;E++){const M=Math.floor(E/2);E%2===0?(d(L[U][M+1]),d(L[U+1][M]),d(L[U][M])):(d(L[U][M+1]),d(L[U+1][M+1]),d(L[U+1][M]))}}function l(y){const b=new k;for(let S=0;S<r.length;S+=3)b.x=r[S+0],b.y=r[S+1],b.z=r[S+2],b.normalize().multiplyScalar(y),r[S+0]=b.x,r[S+1]=b.y,r[S+2]=b.z}function u(){const y=new k;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];const S=m(y)/2/Math.PI+.5,D=p(y)/Math.PI+.5;a.push(S,1-D)}g(),h()}function h(){for(let y=0;y<a.length;y+=6){const b=a[y+0],S=a[y+2],D=a[y+4],T=Math.max(b,S,D),L=Math.min(b,S,D);T>.9&&L<.1&&(b<.2&&(a[y+0]+=1),S<.2&&(a[y+2]+=1),D<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,b){const S=y*3;b.x=t[S+0],b.y=t[S+1],b.z=t[S+2]}function g(){const y=new k,b=new k,S=new k,D=new k,T=new Mt,L=new Mt,U=new Mt;for(let E=0,M=0;E<r.length;E+=9,M+=6){y.set(r[E+0],r[E+1],r[E+2]),b.set(r[E+3],r[E+4],r[E+5]),S.set(r[E+6],r[E+7],r[E+8]),T.set(a[M+0],a[M+1]),L.set(a[M+2],a[M+3]),U.set(a[M+4],a[M+5]),D.copy(y).add(b).add(S).divideScalar(3);const w=m(D);_(T,M+0,y,w),_(L,M+2,b,w),_(U,M+4,S,w)}}function _(y,b,S,D){D<0&&y.x===1&&(a[b]=y.x-1),S.x===0&&S.z===0&&(a[b]=D/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zo(t.vertices,t.indices,t.radius,t.details)}}const tr=new k,er=new k,Qr=new k,nr=new Qe;class vf extends re{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const s=Math.pow(10,4),r=Math.cos(Gi*e),a=t.getIndex(),o=t.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],u=["a","b","c"],h=new Array(3),d={},f=[];for(let g=0;g<c;g+=3){a?(l[0]=a.getX(g),l[1]=a.getX(g+1),l[2]=a.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);const{a:_,b:m,c:p}=nr;if(_.fromBufferAttribute(o,l[0]),m.fromBufferAttribute(o,l[1]),p.fromBufferAttribute(o,l[2]),nr.getNormal(Qr),h[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,h[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,h[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let y=0;y<3;y++){const b=(y+1)%3,S=h[y],D=h[b],T=nr[u[y]],L=nr[u[b]],U=`${S}_${D}`,E=`${D}_${S}`;E in d&&d[E]?(Qr.dot(d[E].normal)<=r&&(f.push(T.x,T.y,T.z),f.push(L.x,L.y,L.z)),d[E]=null):U in d||(d[U]={index0:l[y],index1:l[b],normal:Qr.clone()})}}for(const g in d)if(d[g]){const{index0:_,index1:m}=d[g];tr.fromBufferAttribute(o,_),er.fromBufferAttribute(o,m),f.push(tr.x,tr.y,tr.z),f.push(er.x,er.y,er.z)}this.setAttribute("position",new Zt(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class mn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);const u=n[s],d=n[s+1]-u,f=(a-u)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new Mt:new k);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new k,s=[],r=[],a=[],o=new k,c=new he;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new k)}r[0]=new k,a[0]=new k;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Qt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Qt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ko extends mn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new Mt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*u-f*h+this.aX,l=d*h+f*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Mf extends ko{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Vo(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,h){let d=(a-r)/l-(o-r)/(l+u)+(o-a)/u,f=(o-a)/u-(c-a)/(u+h)+(c-o)/h;d*=u,f*=u,s(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const ir=new k,ta=new Vo,ea=new Vo,na=new Vo;class eh extends mn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new k){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%r]:(ir.subVectors(s[0],s[1]).add(s[0]),l=ir);const h=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(ir.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ir),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(h),f),_=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),ta.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,g,_,m),ea.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,g,_,m),na.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,g,_,m)}else this.curveType==="catmullrom"&&(ta.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),ea.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),na.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(ta.calc(c),ea.calc(c),na.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Bc(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function bf(i,t){const e=1-i;return e*e*t}function yf(i,t){return 2*(1-i)*i*t}function Sf(i,t){return i*i*t}function ms(i,t,e,n){return bf(i,t)+yf(i,e)+Sf(i,n)}function Ef(i,t){const e=1-i;return e*e*e*t}function wf(i,t){const e=1-i;return 3*e*e*i*t}function Tf(i,t){return 3*(1-i)*i*i*t}function Af(i,t){return i*i*i*t}function xs(i,t,e,n,s){return Ef(i,t)+wf(i,e)+Tf(i,n)+Af(i,s)}class nh extends mn{constructor(t=new Mt,e=new Mt,n=new Mt,s=new Mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Mt){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(xs(t,s.x,r.x,a.x,o.x),xs(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Rf extends mn{constructor(t=new k,e=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new k){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(xs(t,s.x,r.x,a.x,o.x),xs(t,s.y,r.y,a.y,o.y),xs(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ih extends mn{constructor(t=new Mt,e=new Mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Mt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Cf extends mn{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class sh extends mn{constructor(t=new Mt,e=new Mt,n=new Mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Mt){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ms(t,s.x,r.x,a.x),ms(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Pf extends mn{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ms(t,s.x,r.x,a.x),ms(t,s.y,r.y,a.y),ms(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class rh extends mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Mt){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(Bc(o,c.x,l.x,u.x,h.x),Bc(o,c.y,l.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Mt().fromArray(s))}return this}}var io=Object.freeze({__proto__:null,ArcCurve:Mf,CatmullRomCurve3:eh,CubicBezierCurve:nh,CubicBezierCurve3:Rf,EllipseCurve:ko,LineCurve:ih,LineCurve3:Cf,QuadraticBezierCurve:sh,QuadraticBezierCurve3:Pf,SplineCurve:rh});class Lf extends mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new io[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new io[s.type]().fromJSON(s))}return this}}class zc extends Lf{constructor(t){super(),this.type="Path",this.currentPoint=new Mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new ih(this.currentPoint.clone(),new Mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new sh(this.currentPoint.clone(),new Mt(t,e),new Mt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new nh(this.currentPoint.clone(),new Mt(t,e),new Mt(n,s),new Mt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new rh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){const l=new ko(t,e,n,s,r,a,o,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ah extends zc{constructor(t){super(t),this.uuid=di(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new zc().fromJSON(s))}return this}}function Df(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=oh(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=Of(i,t,r,e)),i.length>80*e){o=i[0],c=i[1];let u=o,h=c;for(let d=e;d<s;d+=e){const f=i[d],g=i[d+1];f<o&&(o=f),g<c&&(c=g),f>u&&(u=f),g>h&&(h=g)}l=Math.max(u-o,h-c),l=l!==0?32767/l:0}return Es(r,a,e,o,c,l,0),a}function oh(i,t,e,n,s){let r;if(s===$f(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=kc(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=kc(a/n|0,i[a],i[a+1],r);return r&&Zi(r,r.next)&&(Ts(r),r=r.next),r}function fi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Zi(e,e.next)||xe(e.prev,e,e.next)===0)){if(Ts(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Es(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Gf(i,n,s,r);let o=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?Uf(i,n,s,r):If(i)){t.push(c.i,i.i,l.i),Ts(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Nf(fi(i),t),Es(i,t,e,n,s,r,2)):a===2&&Ff(i,t,e,n,s,r):Es(fi(i),t,e,n,s,r,1);break}}}function If(i){const t=i.prev,e=i,n=i.next;if(xe(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,u=Math.min(s,r,a),h=Math.min(o,c,l),d=Math.max(s,r,a),f=Math.max(o,c,l);let g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=f&&us(s,o,r,c,a,l,g.x,g.y)&&xe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Uf(i,t,e,n){const s=i.prev,r=i,a=i.next;if(xe(s,r,a)>=0)return!1;const o=s.x,c=r.x,l=a.x,u=s.y,h=r.y,d=a.y,f=Math.min(o,c,l),g=Math.min(u,h,d),_=Math.max(o,c,l),m=Math.max(u,h,d),p=so(f,g,t,e,n),y=so(_,m,t,e,n);let b=i.prevZ,S=i.nextZ;for(;b&&b.z>=p&&S&&S.z<=y;){if(b.x>=f&&b.x<=_&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&us(o,u,c,h,l,d,b.x,b.y)&&xe(b.prev,b,b.next)>=0||(b=b.prevZ,S.x>=f&&S.x<=_&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&us(o,u,c,h,l,d,S.x,S.y)&&xe(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;b&&b.z>=p;){if(b.x>=f&&b.x<=_&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&us(o,u,c,h,l,d,b.x,b.y)&&xe(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;S&&S.z<=y;){if(S.x>=f&&S.x<=_&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&us(o,u,c,h,l,d,S.x,S.y)&&xe(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Nf(i,t){let e=i;do{const n=e.prev,s=e.next.next;!Zi(n,s)&&lh(n,e,e.next,s)&&ws(n,s)&&ws(s,n)&&(t.push(n.i,e.i,s.i),Ts(e),Ts(e.next),e=i=s),e=e.next}while(e!==i);return fi(e)}function Ff(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Xf(a,o)){let c=hh(a,o);a=fi(a,a.next),c=fi(c,c.next),Es(a,t,e,n,s,r,0),Es(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Of(i,t,e,n){const s=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=oh(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Wf(l))}s.sort(Bf);for(let r=0;r<s.length;r++)e=zf(s[r],e);return e}function Bf(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function zf(i,t){const e=kf(i,t);if(!e)return t;const n=hh(e,i);return fi(n,n.next),fi(e,e.next)}function kf(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,a;if(Zi(i,e))return e;do{if(Zi(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,a=e.x<e.next.x?e:e.next,h===n))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,c=a.x,l=a.y;let u=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&ch(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){const h=Math.abs(s-e.y)/(n-e.x);ws(e,i)&&(h<u||h===u&&(e.x>a.x||e.x===a.x&&Vf(a,e)))&&(a=e,u=h)}e=e.next}while(e!==o);return a}function Vf(i,t){return xe(i.prev,i,t.prev)<0&&xe(t.next,i,i.next)<0}function Gf(i,t,e,n){let s=i;do s.z===0&&(s.z=so(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Hf(s)}function Hf(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function so(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Wf(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ch(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function us(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&ch(i,t,e,n,s,r,a,o)}function Xf(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!qf(i,t)&&(ws(i,t)&&ws(t,i)&&Yf(i,t)&&(xe(i.prev,i,t.prev)||xe(i,t.prev,t))||Zi(i,t)&&xe(i.prev,i,i.next)>0&&xe(t.prev,t,t.next)>0)}function xe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Zi(i,t){return i.x===t.x&&i.y===t.y}function lh(i,t,e,n){const s=rr(xe(i,t,e)),r=rr(xe(i,t,n)),a=rr(xe(e,n,i)),o=rr(xe(e,n,t));return!!(s!==r&&a!==o||s===0&&sr(i,e,t)||r===0&&sr(i,n,t)||a===0&&sr(e,i,n)||o===0&&sr(e,t,n))}function sr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function rr(i){return i>0?1:i<0?-1:0}function qf(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&lh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ws(i,t){return xe(i.prev,i,i.next)<0?xe(i,t,i.next)>=0&&xe(i,i.prev,t)>=0:xe(i,t,i.prev)<0||xe(i,i.next,t)<0}function Yf(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function hh(i,t){const e=ro(i.i,i.x,i.y),n=ro(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function kc(i,t,e,n){const s=ro(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ts(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ro(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function $f(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Kf{static triangulate(t,e,n=2){return Df(t,e,n)}}class ki{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return ki.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Vc(t),Gc(n,t);let a=t.length;e.forEach(Vc);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Gc(n,e[c]);const o=Kf.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function Vc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Gc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Go extends re{constructor(t=new ah([new Mt(.5,.5),new Mt(-.5,.5),new Mt(-.5,-.5),new Mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){const l=t[o];a(l)}this.setAttribute("position",new Zt(s,3)),this.setAttribute("uv",new Zt(r,2)),this.computeVertexNormals();function a(o){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Zf;let b,S=!1,D,T,L,U;p&&(b=p.getSpacedPoints(u),S=!0,d=!1,D=p.computeFrenetFrames(u,!1),T=new k,L=new k,U=new k),d||(m=0,f=0,g=0,_=0);const E=o.extractPoints(l);let M=E.shape;const w=E.holes;if(!ki.isClockWise(M)){M=M.reverse();for(let ct=0,C=w.length;ct<C;ct++){const rt=w[ct];ki.isClockWise(rt)&&(w[ct]=rt.reverse())}}function O(ct){const rt=10000000000000001e-36;let ft=ct[0];for(let xt=1;xt<=ct.length;xt++){const ut=xt%ct.length,Tt=ct[ut],mt=Tt.x-ft.x,wt=Tt.y-ft.y,v=mt*mt+wt*wt,x=Math.max(Math.abs(Tt.x),Math.abs(Tt.y),Math.abs(ft.x),Math.abs(ft.y)),I=rt*x*x;if(v<=I){ct.splice(ut,1),xt--;continue}ft=Tt}}O(M),w.forEach(O);const q=w.length,R=M;for(let ct=0;ct<q;ct++){const C=w[ct];M=M.concat(C)}function B(ct,C,rt){return C||ve("ExtrudeGeometry: vec does not exist"),ct.clone().addScaledVector(C,rt)}const H=M.length;function V(ct,C,rt){let ft,xt,ut;const Tt=ct.x-C.x,mt=ct.y-C.y,wt=rt.x-ct.x,v=rt.y-ct.y,x=Tt*Tt+mt*mt,I=Tt*v-mt*wt;if(Math.abs(I)>Number.EPSILON){const N=Math.sqrt(x),W=Math.sqrt(wt*wt+v*v),z=C.x-mt/N,ot=C.y+Tt/N,G=rt.x-v/W,J=rt.y+wt/W,st=((G-z)*v-(J-ot)*wt)/(Tt*v-mt*wt);ft=z+Tt*st-ct.x,xt=ot+mt*st-ct.y;const tt=ft*ft+xt*xt;if(tt<=2)return new Mt(ft,xt);ut=Math.sqrt(tt/2)}else{let N=!1;Tt>Number.EPSILON?wt>Number.EPSILON&&(N=!0):Tt<-Number.EPSILON?wt<-Number.EPSILON&&(N=!0):Math.sign(mt)===Math.sign(v)&&(N=!0),N?(ft=-mt,xt=Tt,ut=Math.sqrt(x)):(ft=Tt,xt=mt,ut=Math.sqrt(x/2))}return new Mt(ft/ut,xt/ut)}const $=[];for(let ct=0,C=R.length,rt=C-1,ft=ct+1;ct<C;ct++,rt++,ft++)rt===C&&(rt=0),ft===C&&(ft=0),$[ct]=V(R[ct],R[rt],R[ft]);const et=[];let bt,Ot=$.concat();for(let ct=0,C=q;ct<C;ct++){const rt=w[ct];bt=[];for(let ft=0,xt=rt.length,ut=xt-1,Tt=ft+1;ft<xt;ft++,ut++,Tt++)ut===xt&&(ut=0),Tt===xt&&(Tt=0),bt[ft]=V(rt[ft],rt[ut],rt[Tt]);et.push(bt),Ot=Ot.concat(bt)}let Ft;if(m===0)Ft=ki.triangulateShape(R,w);else{const ct=[],C=[];for(let rt=0;rt<m;rt++){const ft=rt/m,xt=f*Math.cos(ft*Math.PI/2),ut=g*Math.sin(ft*Math.PI/2)+_;for(let Tt=0,mt=R.length;Tt<mt;Tt++){const wt=B(R[Tt],$[Tt],ut);Lt(wt.x,wt.y,-xt),ft===0&&ct.push(wt)}for(let Tt=0,mt=q;Tt<mt;Tt++){const wt=w[Tt];bt=et[Tt];const v=[];for(let x=0,I=wt.length;x<I;x++){const N=B(wt[x],bt[x],ut);Lt(N.x,N.y,-xt),ft===0&&v.push(N)}ft===0&&C.push(v)}}Ft=ki.triangulateShape(ct,C)}const zt=Ft.length,Ht=g+_;for(let ct=0;ct<H;ct++){const C=d?B(M[ct],Ot[ct],Ht):M[ct];S?(L.copy(D.normals[0]).multiplyScalar(C.x),T.copy(D.binormals[0]).multiplyScalar(C.y),U.copy(b[0]).add(L).add(T),Lt(U.x,U.y,U.z)):Lt(C.x,C.y,0)}for(let ct=1;ct<=u;ct++)for(let C=0;C<H;C++){const rt=d?B(M[C],Ot[C],Ht):M[C];S?(L.copy(D.normals[ct]).multiplyScalar(rt.x),T.copy(D.binormals[ct]).multiplyScalar(rt.y),U.copy(b[ct]).add(L).add(T),Lt(U.x,U.y,U.z)):Lt(rt.x,rt.y,h/u*ct)}for(let ct=m-1;ct>=0;ct--){const C=ct/m,rt=f*Math.cos(C*Math.PI/2),ft=g*Math.sin(C*Math.PI/2)+_;for(let xt=0,ut=R.length;xt<ut;xt++){const Tt=B(R[xt],$[xt],ft);Lt(Tt.x,Tt.y,h+rt)}for(let xt=0,ut=w.length;xt<ut;xt++){const Tt=w[xt];bt=et[xt];for(let mt=0,wt=Tt.length;mt<wt;mt++){const v=B(Tt[mt],bt[mt],ft);S?Lt(v.x,v.y+b[u-1].y,b[u-1].x+rt):Lt(v.x,v.y,h+rt)}}}j(),nt();function j(){const ct=s.length/3;if(d){let C=0,rt=H*C;for(let ft=0;ft<zt;ft++){const xt=Ft[ft];St(xt[2]+rt,xt[1]+rt,xt[0]+rt)}C=u+m*2,rt=H*C;for(let ft=0;ft<zt;ft++){const xt=Ft[ft];St(xt[0]+rt,xt[1]+rt,xt[2]+rt)}}else{for(let C=0;C<zt;C++){const rt=Ft[C];St(rt[2],rt[1],rt[0])}for(let C=0;C<zt;C++){const rt=Ft[C];St(rt[0]+H*u,rt[1]+H*u,rt[2]+H*u)}}n.addGroup(ct,s.length/3-ct,0)}function nt(){const ct=s.length/3;let C=0;yt(R,C),C+=R.length;for(let rt=0,ft=w.length;rt<ft;rt++){const xt=w[rt];yt(xt,C),C+=xt.length}n.addGroup(ct,s.length/3-ct,1)}function yt(ct,C){let rt=ct.length;for(;--rt>=0;){const ft=rt;let xt=rt-1;xt<0&&(xt=ct.length-1);for(let ut=0,Tt=u+m*2;ut<Tt;ut++){const mt=H*ut,wt=H*(ut+1),v=C+ft+mt,x=C+xt+mt,I=C+xt+wt,N=C+ft+wt;Yt(v,x,I,N)}}}function Lt(ct,C,rt){c.push(ct),c.push(C),c.push(rt)}function St(ct,C,rt){ee(ct),ee(C),ee(rt);const ft=s.length/3,xt=y.generateTopUV(n,s,ft-3,ft-2,ft-1);Bt(xt[0]),Bt(xt[1]),Bt(xt[2])}function Yt(ct,C,rt,ft){ee(ct),ee(C),ee(ft),ee(C),ee(rt),ee(ft);const xt=s.length/3,ut=y.generateSideWallUV(n,s,xt-6,xt-3,xt-2,xt-1);Bt(ut[0]),Bt(ut[1]),Bt(ut[3]),Bt(ut[1]),Bt(ut[2]),Bt(ut[3])}function ee(ct){s.push(c[ct*3+0]),s.push(c[ct*3+1]),s.push(c[ct*3+2])}function Bt(ct){r.push(ct.x),r.push(ct.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return jf(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new io[s.type]().fromJSON(s)),new Go(n,t.options)}}const Zf={generateTopUV:function(i,t,e,n,s){const r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],u=t[s*3+1];return[new Mt(r,a),new Mt(o,c),new Mt(l,u)]},generateSideWallUV:function(i,t,e,n,s,r){const a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],h=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-u)<Math.abs(a-l)?[new Mt(a,1-c),new Mt(l,1-h),new Mt(d,1-g),new Mt(_,1-p)]:[new Mt(o,1-c),new Mt(u,1-h),new Mt(f,1-g),new Mt(m,1-p)]}};function jf(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ho extends zo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ho(t.radius,t.detail)}}class tn extends re{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,h=t/o,d=e/c,f=[],g=[],_=[],m=[];for(let p=0;p<u;p++){const y=p*d-a;for(let b=0;b<l;b++){const S=b*h-r;g.push(S,-y,0),_.push(0,0,1),m.push(b/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<o;y++){const b=y+l*p,S=y+l*(p+1),D=y+1+l*(p+1),T=y+1+l*p;f.push(b,S,T),f.push(S,D,T)}this.setIndex(f),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(_,3)),this.setAttribute("uv",new Zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Wo extends re{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],c=[],l=[],u=[];let h=t;const d=(e-t)/s,f=new k,g=new Mt;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){const p=r+m/n*a;f.x=h*Math.cos(p),f.y=h*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,u.push(g.x,g.y)}h+=d}for(let _=0;_<s;_++){const m=_*(n+1);for(let p=0;p<n;p++){const y=p+m,b=y,S=y+n+1,D=y+n+2,T=y+1;o.push(b,S,T),o.push(S,D,T)}}this.setIndex(o),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(l,3)),this.setAttribute("uv",new Zt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wo(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class xi extends re{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const u=[],h=new k,d=new k,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const y=[],b=p/n;let S=0;p===0&&a===0?S=.5/e:p===n&&c===Math.PI&&(S=-.5/e);for(let D=0;D<=e;D++){const T=D/e;h.x=-t*Math.cos(s+T*r)*Math.sin(a+b*o),h.y=t*Math.cos(a+b*o),h.z=t*Math.sin(s+T*r)*Math.sin(a+b*o),g.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),m.push(T+S,1-b),y.push(l++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const b=u[p][y+1],S=u[p][y],D=u[p+1][y],T=u[p+1][y+1];(p!==0||a>0)&&f.push(b,S,T),(p!==n-1||c<Math.PI)&&f.push(S,D,T)}this.setIndex(f),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(_,3)),this.setAttribute("uv",new Zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Sn extends Hn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ao,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Rn extends Hn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ao,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=_o,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Jf extends Hn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=du,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Qf extends Hn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Xo extends be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class uh extends Xo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ia=new he,Hc=new k,Wc=new k;class td{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Mt(512,512),this.mapType=pn,this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Uo,this._frameExtents=new Mt(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Hc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hc),Wc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wc),e.updateMatrixWorld(),ia.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ia,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ia)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class fh extends jl{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class ed extends td{constructor(){super(new fh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ao extends Xo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.target=new be,this.shadow=new ed}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class nd extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function Xc(i,t,e,n){const s=id(n);switch(e){case Vl:return i*t;case yo:return i*t/s.components*s.byteLength;case So:return i*t/s.components*s.byteLength;case Eo:return i*t*2/s.components*s.byteLength;case wo:return i*t*2/s.components*s.byteLength;case Gl:return i*t*3/s.components*s.byteLength;case on:return i*t*4/s.components*s.byteLength;case To:return i*t*4/s.components*s.byteLength;case lr:case hr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ur:case fr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ca:case La:return Math.max(i,16)*Math.max(t,8)/4;case Ra:case Pa:return Math.max(i,8)*Math.max(t,8)/2;case Da:case Ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Oa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ba:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case za:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ka:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Va:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ga:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ha:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Wa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Xa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case qa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ya:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case $a:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ka:case Za:case ja:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ja:case Qa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case to:case eo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function id(i){switch(i){case pn:case Ol:return{byteLength:1,components:1};case _s:case Bl:case ji:return{byteLength:2,components:1};case Mo:case bo:return{byteLength:2,components:4};case li:case vo:case un:return{byteLength:4,components:1};case zl:case kl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:go}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=go);function dh(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function sd(i){const t=new WeakMap;function e(o,c){const l=o.array,u=o.usage,h=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){const u=c.array,h=c.updateRanges;if(i.bindBuffer(l,o),h.length===0)i.bufferSubData(l,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){const g=h[d],_=h[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,h[d]=_)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){const _=h[f];i.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var rd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ad=`#ifdef USE_ALPHAHASH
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
#endif`,od=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ld=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ud=`#ifdef USE_AOMAP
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
#endif`,fd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dd=`#ifdef USE_BATCHING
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
#endif`,pd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,md=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_d=`#ifdef USE_IRIDESCENCE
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
#endif`,vd=`#ifdef USE_BUMPMAP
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
#endif`,Md=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ed=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Td=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ad=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Rd=`#define PI 3.141592653589793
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
} // validated`,Cd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Pd=`vec3 transformedNormal = objectNormal;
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
#endif`,Ld=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Id=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ud=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Od=`#ifdef USE_ENVMAP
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
#endif`,Bd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,zd=`#ifdef USE_ENVMAP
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
#endif`,kd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vd=`#ifdef USE_ENVMAP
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
#endif`,Gd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qd=`#ifdef USE_GRADIENTMAP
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
}`,Yd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$d=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zd=`uniform bool receiveShadow;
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
#endif`,jd=`#ifdef USE_ENVMAP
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
#endif`,Jd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,t0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,e0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,n0=`PhysicalMaterial material;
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
#endif`,i0=`uniform sampler2D dfgLUT;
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
}`,s0=`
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
#endif`,r0=`#if defined( RE_IndirectDiffuse )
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
#endif`,a0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,o0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,c0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,u0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,f0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,d0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,p0=`#if defined( USE_POINTS_UV )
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
#endif`,m0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,x0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,g0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,v0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M0=`#ifdef USE_MORPHTARGETS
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
#endif`,b0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,S0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,E0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,A0=`#ifdef USE_NORMALMAP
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
#endif`,R0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,C0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,P0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,L0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,D0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,I0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,U0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,N0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,F0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,O0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,B0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,z0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,k0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,H0=`float getShadowMask() {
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
}`,W0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,X0=`#ifdef USE_SKINNING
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
#endif`,q0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Y0=`#ifdef USE_SKINNING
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
#endif`,$0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,K0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Z0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,j0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,J0=`#ifdef USE_TRANSMISSION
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
#endif`,Q0=`#ifdef USE_TRANSMISSION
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
#endif`,tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ip=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const sp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rp=`uniform sampler2D t2D;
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
}`,ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,op=`#ifdef ENVMAP_TYPE_CUBE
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
}`,cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hp=`#include <common>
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
}`,up=`#if DEPTH_PACKING == 3200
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
}`,fp=`#define DISTANCE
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
}`,dp=`#define DISTANCE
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
}`,pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xp=`uniform float scale;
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
}`,gp=`uniform vec3 diffuse;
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
}`,_p=`#include <common>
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
}`,vp=`uniform vec3 diffuse;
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
}`,Mp=`#define LAMBERT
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
}`,bp=`#define LAMBERT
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
}`,yp=`#define MATCAP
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
}`,Sp=`#define MATCAP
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
}`,Ep=`#define NORMAL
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
}`,wp=`#define NORMAL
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
}`,Tp=`#define PHONG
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
}`,Ap=`#define PHONG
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
}`,Rp=`#define STANDARD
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
}`,Cp=`#define STANDARD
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
}`,Pp=`#define TOON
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
}`,Lp=`#define TOON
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
}`,Dp=`uniform float size;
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
}`,Ip=`uniform vec3 diffuse;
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
}`,Up=`#include <common>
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
}`,Np=`uniform vec3 color;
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
}`,Fp=`uniform float rotation;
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
}`,Op=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:rd,alphahash_pars_fragment:ad,alphamap_fragment:od,alphamap_pars_fragment:cd,alphatest_fragment:ld,alphatest_pars_fragment:hd,aomap_fragment:ud,aomap_pars_fragment:fd,batching_pars_vertex:dd,batching_vertex:pd,begin_vertex:md,beginnormal_vertex:xd,bsdfs:gd,iridescence_fragment:_d,bumpmap_pars_fragment:vd,clipping_planes_fragment:Md,clipping_planes_pars_fragment:bd,clipping_planes_pars_vertex:yd,clipping_planes_vertex:Sd,color_fragment:Ed,color_pars_fragment:wd,color_pars_vertex:Td,color_vertex:Ad,common:Rd,cube_uv_reflection_fragment:Cd,defaultnormal_vertex:Pd,displacementmap_pars_vertex:Ld,displacementmap_vertex:Dd,emissivemap_fragment:Id,emissivemap_pars_fragment:Ud,colorspace_fragment:Nd,colorspace_pars_fragment:Fd,envmap_fragment:Od,envmap_common_pars_fragment:Bd,envmap_pars_fragment:zd,envmap_pars_vertex:kd,envmap_physical_pars_fragment:jd,envmap_vertex:Vd,fog_vertex:Gd,fog_pars_vertex:Hd,fog_fragment:Wd,fog_pars_fragment:Xd,gradientmap_pars_fragment:qd,lightmap_pars_fragment:Yd,lights_lambert_fragment:$d,lights_lambert_pars_fragment:Kd,lights_pars_begin:Zd,lights_toon_fragment:Jd,lights_toon_pars_fragment:Qd,lights_phong_fragment:t0,lights_phong_pars_fragment:e0,lights_physical_fragment:n0,lights_physical_pars_fragment:i0,lights_fragment_begin:s0,lights_fragment_maps:r0,lights_fragment_end:a0,logdepthbuf_fragment:o0,logdepthbuf_pars_fragment:c0,logdepthbuf_pars_vertex:l0,logdepthbuf_vertex:h0,map_fragment:u0,map_pars_fragment:f0,map_particle_fragment:d0,map_particle_pars_fragment:p0,metalnessmap_fragment:m0,metalnessmap_pars_fragment:x0,morphinstance_vertex:g0,morphcolor_vertex:_0,morphnormal_vertex:v0,morphtarget_pars_vertex:M0,morphtarget_vertex:b0,normal_fragment_begin:y0,normal_fragment_maps:S0,normal_pars_fragment:E0,normal_pars_vertex:w0,normal_vertex:T0,normalmap_pars_fragment:A0,clearcoat_normal_fragment_begin:R0,clearcoat_normal_fragment_maps:C0,clearcoat_pars_fragment:P0,iridescence_pars_fragment:L0,opaque_fragment:D0,packing:I0,premultiplied_alpha_fragment:U0,project_vertex:N0,dithering_fragment:F0,dithering_pars_fragment:O0,roughnessmap_fragment:B0,roughnessmap_pars_fragment:z0,shadowmap_pars_fragment:k0,shadowmap_pars_vertex:V0,shadowmap_vertex:G0,shadowmask_pars_fragment:H0,skinbase_vertex:W0,skinning_pars_vertex:X0,skinning_vertex:q0,skinnormal_vertex:Y0,specularmap_fragment:$0,specularmap_pars_fragment:K0,tonemapping_fragment:Z0,tonemapping_pars_fragment:j0,transmission_fragment:J0,transmission_pars_fragment:Q0,uv_pars_fragment:tp,uv_pars_vertex:ep,uv_vertex:np,worldpos_vertex:ip,background_vert:sp,background_frag:rp,backgroundCube_vert:ap,backgroundCube_frag:op,cube_vert:cp,cube_frag:lp,depth_vert:hp,depth_frag:up,distanceRGBA_vert:fp,distanceRGBA_frag:dp,equirect_vert:pp,equirect_frag:mp,linedashed_vert:xp,linedashed_frag:gp,meshbasic_vert:_p,meshbasic_frag:vp,meshlambert_vert:Mp,meshlambert_frag:bp,meshmatcap_vert:yp,meshmatcap_frag:Sp,meshnormal_vert:Ep,meshnormal_frag:wp,meshphong_vert:Tp,meshphong_frag:Ap,meshphysical_vert:Rp,meshphysical_frag:Cp,meshtoon_vert:Pp,meshtoon_frag:Lp,points_vert:Dp,points_frag:Ip,shadow_vert:Up,shadow_frag:Np,sprite_vert:Fp,sprite_frag:Op},Et={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},hn={basic:{uniforms:Be([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:Be([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:Be([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:Be([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:Be([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:Be([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:Be([Et.points,Et.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:Be([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:Be([Et.common,Et.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:Be([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:Be([Et.sprite,Et.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:Be([Et.common,Et.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:Be([Et.lights,Et.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};hn.physical={uniforms:Be([hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};const ar={r:0,b:0,g:0},jn=new en,Bp=new he;function zp(i,t,e,n,s,r,a){const o=new Vt(0);let c=r===!0?0:1,l,u,h=null,d=0,f=null;function g(b){let S=b.isScene===!0?b.background:null;return S&&S.isTexture&&(S=(b.backgroundBlurriness>0?e:t).get(S)),S}function _(b){let S=!1;const D=g(b);D===null?p(o,c):D&&D.isColor&&(p(D,1),S=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,S){const D=g(S);D&&(D.isCubeTexture||D.mapping===Sr)?(u===void 0&&(u=new se(new Cn(1,1,1),new Ue({name:"BackgroundCubeMaterial",uniforms:Ki(hn.backgroundCube.uniforms),vertexShader:hn.backgroundCube.vertexShader,fragmentShader:hn.backgroundCube.fragmentShader,side:Ne,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,L,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),jn.copy(S.backgroundRotation),jn.x*=-1,jn.y*=-1,jn.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(jn.y*=-1,jn.z*=-1),u.material.uniforms.envMap.value=D,u.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Bp.makeRotationFromEuler(jn)),u.material.toneMapped=ie.getTransfer(D.colorSpace)!==ce,(h!==D||d!==D.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=D,d=D.version,f=i.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):D&&D.isTexture&&(l===void 0&&(l=new se(new tn(2,2),new Ue({name:"BackgroundMaterial",uniforms:Ki(hn.background.uniforms),vertexShader:hn.background.vertexShader,fragmentShader:hn.background.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=D,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ie.getTransfer(D.colorSpace)!==ce,D.matrixAutoUpdate===!0&&D.updateMatrix(),l.material.uniforms.uvTransform.value.copy(D.matrix),(h!==D||d!==D.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=D,d=D.version,f=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,S){b.getRGB(ar,Zl(i)),n.buffers.color.setClear(ar.r,ar.g,ar.b,S,a)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,S=1){o.set(b),c=S,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(o,c)},render:_,addToRenderList:m,dispose:y}}function kp(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(M,w,P,O,q){let R=!1;const B=h(O,P,w);r!==B&&(r=B,l(r.object)),R=f(M,O,P,q),R&&g(M,O,P,q),q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(R||a)&&(a=!1,S(M,w,P,O),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function h(M,w,P){const O=P.wireframe===!0;let q=n[M.id];q===void 0&&(q={},n[M.id]=q);let R=q[w.id];R===void 0&&(R={},q[w.id]=R);let B=R[O];return B===void 0&&(B=d(c()),R[O]=B),B}function d(M){const w=[],P=[],O=[];for(let q=0;q<e;q++)w[q]=0,P[q]=0,O[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:P,attributeDivisors:O,object:M,attributes:{},index:null}}function f(M,w,P,O){const q=r.attributes,R=w.attributes;let B=0;const H=P.getAttributes();for(const V in H)if(H[V].location>=0){const et=q[V];let bt=R[V];if(bt===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(bt=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(bt=M.instanceColor)),et===void 0||et.attribute!==bt||bt&&et.data!==bt.data)return!0;B++}return r.attributesNum!==B||r.index!==O}function g(M,w,P,O){const q={},R=w.attributes;let B=0;const H=P.getAttributes();for(const V in H)if(H[V].location>=0){let et=R[V];et===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(et=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(et=M.instanceColor));const bt={};bt.attribute=et,et&&et.data&&(bt.data=et.data),q[V]=bt,B++}r.attributes=q,r.attributesNum=B,r.index=O}function _(){const M=r.newAttributes;for(let w=0,P=M.length;w<P;w++)M[w]=0}function m(M){p(M,0)}function p(M,w){const P=r.newAttributes,O=r.enabledAttributes,q=r.attributeDivisors;P[M]=1,O[M]===0&&(i.enableVertexAttribArray(M),O[M]=1),q[M]!==w&&(i.vertexAttribDivisor(M,w),q[M]=w)}function y(){const M=r.newAttributes,w=r.enabledAttributes;for(let P=0,O=w.length;P<O;P++)w[P]!==M[P]&&(i.disableVertexAttribArray(P),w[P]=0)}function b(M,w,P,O,q,R,B){B===!0?i.vertexAttribIPointer(M,w,P,q,R):i.vertexAttribPointer(M,w,P,O,q,R)}function S(M,w,P,O){_();const q=O.attributes,R=P.getAttributes(),B=w.defaultAttributeValues;for(const H in R){const V=R[H];if(V.location>=0){let $=q[H];if($===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&($=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&($=M.instanceColor)),$!==void 0){const et=$.normalized,bt=$.itemSize,Ot=t.get($);if(Ot===void 0)continue;const Ft=Ot.buffer,zt=Ot.type,Ht=Ot.bytesPerElement,j=zt===i.INT||zt===i.UNSIGNED_INT||$.gpuType===vo;if($.isInterleavedBufferAttribute){const nt=$.data,yt=nt.stride,Lt=$.offset;if(nt.isInstancedInterleavedBuffer){for(let St=0;St<V.locationSize;St++)p(V.location+St,nt.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let St=0;St<V.locationSize;St++)m(V.location+St);i.bindBuffer(i.ARRAY_BUFFER,Ft);for(let St=0;St<V.locationSize;St++)b(V.location+St,bt/V.locationSize,zt,et,yt*Ht,(Lt+bt/V.locationSize*St)*Ht,j)}else{if($.isInstancedBufferAttribute){for(let nt=0;nt<V.locationSize;nt++)p(V.location+nt,$.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let nt=0;nt<V.locationSize;nt++)m(V.location+nt);i.bindBuffer(i.ARRAY_BUFFER,Ft);for(let nt=0;nt<V.locationSize;nt++)b(V.location+nt,bt/V.locationSize,zt,et,bt*Ht,bt/V.locationSize*nt*Ht,j)}}else if(B!==void 0){const et=B[H];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(V.location,et);break;case 3:i.vertexAttrib3fv(V.location,et);break;case 4:i.vertexAttrib4fv(V.location,et);break;default:i.vertexAttrib1fv(V.location,et)}}}}y()}function D(){U();for(const M in n){const w=n[M];for(const P in w){const O=w[P];for(const q in O)u(O[q].object),delete O[q];delete w[P]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;const w=n[M.id];for(const P in w){const O=w[P];for(const q in O)u(O[q].object),delete O[q];delete w[P]}delete n[M.id]}function L(M){for(const w in n){const P=n[w];if(P[M.id]===void 0)continue;const O=P[M.id];for(const q in O)u(O[q].object),delete O[q];delete P[M.id]}}function U(){E(),a=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:E,dispose:D,releaseStatesOfGeometry:T,releaseStatesOfProgram:L,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function Vp(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function a(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),e.update(u,n,h))}function o(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];e.update(f,n,1)}function c(l,u,h,d){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)a(l[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*d[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Gp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const L=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(L){return!(L!==on&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(L){const U=L===ji&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==pn&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==un&&!U)}function c(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(qt("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:S,vertexTextures:D,maxSamples:T}}function Hp(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new ii,o=new jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{const y=r?0:n,b=y*4;let S=p.clippingState||null;c.value=S,S=u(g,d,b,f);for(let D=0;D!==b;++D)S[D]=e[D];p.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const p=f+_*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,S=f;b!==_;++b,S+=4)a.copy(h[b]).applyMatrix4(y,o),a.normal.toArray(m,S),m[S+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Wp(i){let t=new WeakMap;function e(a,o){return o===wa?a.mapping=qi:o===Ta&&(a.mapping=Yi),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===wa||o===Ta)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new uf(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const zn=4,qc=[.125,.215,.35,.446,.526,.582],ri=20,Xp=256,ls=new fh,Yc=new Vt;let sa=null,ra=0,aa=0,oa=!1;const qp=new k;class $c{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=qp}=r;sa=this._renderer.getRenderTarget(),ra=this._renderer.getActiveCubeFace(),aa=this._renderer.getActiveMipmapLevel(),oa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(sa,ra,aa),this._renderer.xr.enabled=oa,t.scissorTest=!1,Di(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===qi||t.mapping===Yi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),sa=this._renderer.getRenderTarget(),ra=this._renderer.getActiveCubeFace(),aa=this._renderer.getActiveMipmapLevel(),oa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ge,minFilter:Ge,generateMipmaps:!1,type:ji,format:on,colorSpace:$i,depthBuffer:!1},s=Kc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Kc(t,e,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Yp(r)),this._blurMaterial=Kp(r,t,e),this._ggxMaterial=$p(r,t,e)}return s}_compileMaterial(t){const e=new se(new re,t);this._renderer.compile(e,ls)}_sceneToCubeUV(t,e,n,s,r){const c=new Je(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Yc),h.toneMapping=kn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new se(new Cn,new Ie({name:"PMREM.Background",side:Ne,depthWrite:!1,depthTest:!1})));const _=this._backgroundBox,m=_.material;let p=!1;const y=t.background;y?y.isColor&&(m.color.copy(y),t.background=null,p=!0):(m.color.copy(Yc),p=!0);for(let b=0;b<6;b++){const S=b%3;S===0?(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[b],r.y,r.z)):S===1?(c.up.set(0,0,l[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[b],r.z)):(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[b]));const D=this._cubeSize;Di(s,S*D,b>2?D:0,D,D),h.setRenderTarget(s),p&&h.render(_,c),h.render(t,c)}h.toneMapping=f,h.autoClear=d,t.background=y}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===qi||t.mapping===Yi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=jc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zc());const r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;const o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;Di(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,ls)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){const s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const c=a.uniforms,l=n/(this._lodMeshes.length-1),u=e/(this._lodMeshes.length-1),h=Math.sqrt(l*l-u*u),d=.05+l*.95,f=h*d,{_lodMax:g}=this,_=this._sizeLods[n],m=3*_*(n>g-zn?n-g+zn:0),p=4*(this._cubeSize-_);c.envMap.value=t.texture,c.roughness.value=f,c.mipInt.value=g-e,Di(r,m,p,3*_,2*_),s.setRenderTarget(r),s.render(o,ls),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=g-n,Di(t,m,p,3*_,2*_),s.setRenderTarget(t),s.render(o,ls)}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&ve("blur direction must be either latitudinal or longitudinal!");const u=3,h=this._lodMeshes[s];h.material=l;const d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ri-1),_=r/g,m=isFinite(r)?1+Math.floor(u*_):ri;m>ri&&qt(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ri}`);const p=[];let y=0;for(let L=0;L<ri;++L){const U=L/_,E=Math.exp(-U*U/2);p.push(E),L===0?y+=E:L<m&&(y+=2*E)}for(let L=0;L<p.length;L++)p[L]=p[L]/y;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-n;const S=this._sizeLods[s],D=3*S*(s>b-zn?s-b+zn:0),T=4*(this._cubeSize-S);Di(e,D,T,3*S,2*S),c.setRenderTarget(e),c.render(h,ls)}}function Yp(i){const t=[],e=[],n=[];let s=i;const r=i-zn+1+qc.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let c=1/o;a>i-zn?c=qc[a-i+zn-1]:a===0&&(c=0),e.push(c);const l=1/(o-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,_=3,m=2,p=1,y=new Float32Array(_*g*f),b=new Float32Array(m*g*f),S=new Float32Array(p*g*f);for(let T=0;T<f;T++){const L=T%3*2/3-1,U=T>2?0:-1,E=[L,U,0,L+2/3,U,0,L+2/3,U+1,0,L,U,0,L+2/3,U+1,0,L,U+1,0];y.set(E,_*g*T),b.set(d,m*g*T);const M=[T,T,T,T,T,T];S.set(M,p*g*T)}const D=new re;D.setAttribute("position",new He(y,_)),D.setAttribute("uv",new He(b,m)),D.setAttribute("faceIndex",new He(S,p)),n.push(new se(D,null)),s>zn&&s--}return{lodMeshes:n,sizeLods:t,sigmas:e}}function Kc(i,t,e){const n=new hi(i,t,e);return n.texture.mapping=Sr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Di(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function $p(i,t,e){return new Ue({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Xp,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:wr(),fragmentShader:`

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
		`,blending:wn,depthTest:!1,depthWrite:!1})}function Kp(i,t,e){const n=new Float32Array(ri),s=new k(0,1,0);return new Ue({name:"SphericalGaussianBlur",defines:{n:ri,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:wr(),fragmentShader:`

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
		`,blending:wn,depthTest:!1,depthWrite:!1})}function Zc(){return new Ue({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wr(),fragmentShader:`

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
		`,blending:wn,depthTest:!1,depthWrite:!1})}function jc(){return new Ue({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wn,depthTest:!1,depthWrite:!1})}function wr(){return`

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
	`}function Zp(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===wa||c===Ta,u=c===qi||c===Yi;if(l||u){let h=t.get(o);const d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new $c(i)),h=l?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{const f=o.image;return l&&f&&f.height>0||u&&f&&s(f)?(e===null&&(e=new $c(i)),h=l?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let c=0;const l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function jp(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&ys("WebGLRenderer: "+n+" extension not supported."),s}}}function Jp(i,t,e,n){const s={},r=new WeakMap;function a(h){const d=h.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(h,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function c(h){const d=h.attributes;for(const f in d)t.update(d[f],i.ARRAY_BUFFER)}function l(h){const d=[],f=h.index,g=h.attributes.position;let _=0;if(f!==null){const y=f.array;_=f.version;for(let b=0,S=y.length;b<S;b+=3){const D=y[b+0],T=y[b+1],L=y[b+2];d.push(D,T,T,L,L,D)}}else if(g!==void 0){const y=g.array;_=g.version;for(let b=0,S=y.length/3-1;b<S;b+=3){const D=b+0,T=b+1,L=b+2;d.push(D,T,T,L,L,D)}}else return;const m=new(Wl(d)?Kl:$l)(d,1);m.version=_;const p=r.get(h);p&&t.remove(p),r.set(h,m)}function u(h){const d=r.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&l(h)}else l(h);return r.get(h)}return{get:o,update:c,getWireframeAttribute:u}}function Qp(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*a),e.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*a,g),e.update(f,n,g))}function u(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function h(d,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/a,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*_[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function tm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ve("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function em(i,t,e){const n=new WeakMap,s=new Me;function r(a,o,c){const l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(o);if(d===void 0||d.count!==h){let M=function(){U.dispose(),n.delete(o),o.removeEventListener("dispose",M)};var f=M;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let S=0;g===!0&&(S=1),_===!0&&(S=2),m===!0&&(S=3);let D=o.attributes.position.count*S,T=1;D>t.maxTextureSize&&(T=Math.ceil(D/t.maxTextureSize),D=t.maxTextureSize);const L=new Float32Array(D*T*4*h),U=new Xl(L,D,T,h);U.type=un,U.needsUpdate=!0;const E=S*4;for(let w=0;w<h;w++){const P=p[w],O=y[w],q=b[w],R=D*T*4*w;for(let B=0;B<P.count;B++){const H=B*E;g===!0&&(s.fromBufferAttribute(P,B),L[R+H+0]=s.x,L[R+H+1]=s.y,L[R+H+2]=s.z,L[R+H+3]=0),_===!0&&(s.fromBufferAttribute(O,B),L[R+H+4]=s.x,L[R+H+5]=s.y,L[R+H+6]=s.z,L[R+H+7]=0),m===!0&&(s.fromBufferAttribute(q,B),L[R+H+8]=s.x,L[R+H+9]=s.y,L[R+H+10]=s.z,L[R+H+11]=q.itemSize===4?s.w:1)}}d={count:h,texture:U,size:new Mt(D,T)},n.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const _=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function nm(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return h}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}const ph=new Ce,Jc=new Ql(1,1),mh=new Xl,xh=new Yu,gh=new Jl,Qc=[],tl=[],el=new Float32Array(16),nl=new Float32Array(9),il=new Float32Array(4);function Qi(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Qc[s];if(r===void 0&&(r=new Float32Array(s),Qc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Te(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ae(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Tr(i,t){let e=tl[t];e===void 0&&(e=new Int32Array(t),tl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function im(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function sm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2fv(this.addr,t),Ae(e,t)}}function rm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Te(e,t))return;i.uniform3fv(this.addr,t),Ae(e,t)}}function am(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4fv(this.addr,t),Ae(e,t)}}function om(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;il.set(n),i.uniformMatrix2fv(this.addr,!1,il),Ae(e,n)}}function cm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;nl.set(n),i.uniformMatrix3fv(this.addr,!1,nl),Ae(e,n)}}function lm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;el.set(n),i.uniformMatrix4fv(this.addr,!1,el),Ae(e,n)}}function hm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function um(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2iv(this.addr,t),Ae(e,t)}}function fm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3iv(this.addr,t),Ae(e,t)}}function dm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4iv(this.addr,t),Ae(e,t)}}function pm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function mm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2uiv(this.addr,t),Ae(e,t)}}function xm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3uiv(this.addr,t),Ae(e,t)}}function gm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4uiv(this.addr,t),Ae(e,t)}}function _m(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Jc.compareFunction=Hl,r=Jc):r=ph,e.setTexture2D(t||r,s)}function vm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||xh,s)}function Mm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||gh,s)}function bm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||mh,s)}function ym(i){switch(i){case 5126:return im;case 35664:return sm;case 35665:return rm;case 35666:return am;case 35674:return om;case 35675:return cm;case 35676:return lm;case 5124:case 35670:return hm;case 35667:case 35671:return um;case 35668:case 35672:return fm;case 35669:case 35673:return dm;case 5125:return pm;case 36294:return mm;case 36295:return xm;case 36296:return gm;case 35678:case 36198:case 36298:case 36306:case 35682:return _m;case 35679:case 36299:case 36307:return vm;case 35680:case 36300:case 36308:case 36293:return Mm;case 36289:case 36303:case 36311:case 36292:return bm}}function Sm(i,t){i.uniform1fv(this.addr,t)}function Em(i,t){const e=Qi(t,this.size,2);i.uniform2fv(this.addr,e)}function wm(i,t){const e=Qi(t,this.size,3);i.uniform3fv(this.addr,e)}function Tm(i,t){const e=Qi(t,this.size,4);i.uniform4fv(this.addr,e)}function Am(i,t){const e=Qi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Rm(i,t){const e=Qi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Cm(i,t){const e=Qi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Pm(i,t){i.uniform1iv(this.addr,t)}function Lm(i,t){i.uniform2iv(this.addr,t)}function Dm(i,t){i.uniform3iv(this.addr,t)}function Im(i,t){i.uniform4iv(this.addr,t)}function Um(i,t){i.uniform1uiv(this.addr,t)}function Nm(i,t){i.uniform2uiv(this.addr,t)}function Fm(i,t){i.uniform3uiv(this.addr,t)}function Om(i,t){i.uniform4uiv(this.addr,t)}function Bm(i,t,e){const n=this.cache,s=t.length,r=Tr(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||ph,r[a])}function zm(i,t,e){const n=this.cache,s=t.length,r=Tr(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||xh,r[a])}function km(i,t,e){const n=this.cache,s=t.length,r=Tr(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||gh,r[a])}function Vm(i,t,e){const n=this.cache,s=t.length,r=Tr(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||mh,r[a])}function Gm(i){switch(i){case 5126:return Sm;case 35664:return Em;case 35665:return wm;case 35666:return Tm;case 35674:return Am;case 35675:return Rm;case 35676:return Cm;case 5124:case 35670:return Pm;case 35667:case 35671:return Lm;case 35668:case 35672:return Dm;case 35669:case 35673:return Im;case 5125:return Um;case 36294:return Nm;case 36295:return Fm;case 36296:return Om;case 35678:case 36198:case 36298:case 36306:case 35682:return Bm;case 35679:case 36299:case 36307:return zm;case 35680:case 36300:case 36308:case 36293:return km;case 36289:case 36303:case 36311:case 36292:return Vm}}class Hm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ym(e.type)}}class Wm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Gm(e.type)}}class Xm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const ca=/(\w+)(\])?(\[|\.)?/g;function sl(i,t){i.seq.push(t),i.map[t.id]=t}function qm(i,t,e){const n=i.name,s=n.length;for(ca.lastIndex=0;;){const r=ca.exec(n),a=ca.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){sl(e,l===void 0?new Hm(o,i,t):new Wm(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new Xm(o),sl(e,h)),e=h}}}class dr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);qm(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function rl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Ym=37297;let $m=0;function Km(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const al=new jt;function Zm(i){ie._getMatrix(al,ie.workingColorSpace,i);const t=`mat3( ${al.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(i)){case mr:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ol(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Km(i.getShaderSource(t),o)}else return r}function jm(i,t){const e=Zm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Jm(i,t){let e;switch(t){case au:e="Linear";break;case ou:e="Reinhard";break;case cu:e="Cineon";break;case Nl:e="ACESFilmic";break;case hu:e="AgX";break;case uu:e="Neutral";break;case lu:e="Custom";break;default:qt("WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const or=new k;function Qm(){ie.getLuminanceCoefficients(or);const i=or.x.toFixed(4),t=or.y.toFixed(4),e=or.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fs).join(`
`)}function ex(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function nx(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function fs(i){return i!==""}function cl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ll(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const ix=/^[ \t]*#include +<([\w\d./]+)>/gm;function oo(i){return i.replace(ix,rx)}const sx=new Map;function rx(i,t){let e=Jt[t];if(e===void 0){const n=sx.get(t);if(n!==void 0)e=Jt[n],qt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return oo(e)}const ax=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hl(i){return i.replace(ax,ox)}function ox(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ul(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function cx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Il?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ul?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===yn&&(t="SHADOWMAP_TYPE_VSM"),t}function lx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case qi:case Yi:t="ENVMAP_TYPE_CUBE";break;case Sr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function hx(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Yi:t="ENVMAP_MODE_REFRACTION";break}return t}function ux(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case _o:t="ENVMAP_BLENDING_MULTIPLY";break;case su:t="ENVMAP_BLENDING_MIX";break;case ru:t="ENVMAP_BLENDING_ADD";break}return t}function fx(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function dx(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=cx(e),l=lx(e),u=hx(e),h=ux(e),d=fx(e),f=tx(e),g=ex(r),_=s.createProgram();let m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fs).join(`
`),p.length>0&&(p+=`
`)):(m=[ul(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fs).join(`
`),p=[ul(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==kn?"#define TONE_MAPPING":"",e.toneMapping!==kn?Jt.tonemapping_pars_fragment:"",e.toneMapping!==kn?Jm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,jm("linearToOutputTexel",e.outputColorSpace),Qm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fs).join(`
`)),a=oo(a),a=cl(a,e),a=ll(a,e),o=oo(o),o=cl(o,e),o=ll(o,e),a=hl(a),o=hl(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===oc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===oc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=y+m+a,S=y+p+o,D=rl(s,s.VERTEX_SHADER,b),T=rl(s,s.FRAGMENT_SHADER,S);s.attachShader(_,D),s.attachShader(_,T),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function L(w){if(i.debug.checkShaderErrors){const P=s.getProgramInfoLog(_)||"",O=s.getShaderInfoLog(D)||"",q=s.getShaderInfoLog(T)||"",R=P.trim(),B=O.trim(),H=q.trim();let V=!0,$=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,D,T);else{const et=ol(s,D,"vertex"),bt=ol(s,T,"fragment");ve("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+R+`
`+et+`
`+bt)}else R!==""?qt("WebGLProgram: Program Info Log:",R):(B===""||H==="")&&($=!1);$&&(w.diagnostics={runnable:V,programLog:R,vertexShader:{log:B,prefix:m},fragmentShader:{log:H,prefix:p}})}s.deleteShader(D),s.deleteShader(T),U=new dr(s,_),E=nx(s,_)}let U;this.getUniforms=function(){return U===void 0&&L(this),U};let E;this.getAttributes=function(){return E===void 0&&L(this),E};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,Ym)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$m++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=D,this.fragmentShader=T,this}let px=0;class mx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new xx(t),e.set(t,n)),n}}class xx{constructor(t){this.id=px++,this.code=t,this.usedTimes=0}}function gx(i,t,e,n,s,r,a){const o=new ql,c=new mx,l=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return l.add(E),E===0?"uv":`uv${E}`}function m(E,M,w,P,O){const q=P.fog,R=O.geometry,B=E.isMeshStandardMaterial?P.environment:null,H=(E.isMeshStandardMaterial?e:t).get(E.envMap||B),V=H&&H.mapping===Sr?H.image.height:null,$=g[E.type];E.precision!==null&&(f=s.getMaxPrecision(E.precision),f!==E.precision&&qt("WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));const et=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,bt=et!==void 0?et.length:0;let Ot=0;R.morphAttributes.position!==void 0&&(Ot=1),R.morphAttributes.normal!==void 0&&(Ot=2),R.morphAttributes.color!==void 0&&(Ot=3);let Ft,zt,Ht,j;if($){const ae=hn[$];Ft=ae.vertexShader,zt=ae.fragmentShader}else Ft=E.vertexShader,zt=E.fragmentShader,c.update(E),Ht=c.getVertexShaderID(E),j=c.getFragmentShaderID(E);const nt=i.getRenderTarget(),yt=i.state.buffers.depth.getReversed(),Lt=O.isInstancedMesh===!0,St=O.isBatchedMesh===!0,Yt=!!E.map,ee=!!E.matcap,Bt=!!H,ct=!!E.aoMap,C=!!E.lightMap,rt=!!E.bumpMap,ft=!!E.normalMap,xt=!!E.displacementMap,ut=!!E.emissiveMap,Tt=!!E.metalnessMap,mt=!!E.roughnessMap,wt=E.anisotropy>0,v=E.clearcoat>0,x=E.dispersion>0,I=E.iridescence>0,N=E.sheen>0,W=E.transmission>0,z=wt&&!!E.anisotropyMap,ot=v&&!!E.clearcoatMap,G=v&&!!E.clearcoatNormalMap,J=v&&!!E.clearcoatRoughnessMap,st=I&&!!E.iridescenceMap,tt=I&&!!E.iridescenceThicknessMap,ht=N&&!!E.sheenColorMap,Nt=N&&!!E.sheenRoughnessMap,Dt=!!E.specularMap,Q=!!E.specularColorMap,Rt=!!E.specularIntensityMap,F=W&&!!E.transmissionMap,dt=W&&!!E.thicknessMap,gt=!!E.gradientMap,vt=!!E.alphaMap,pt=E.alphaTest>0,at=!!E.alphaHash,It=!!E.extensions;let Kt=kn;E.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Kt=i.toneMapping);const fe={shaderID:$,shaderType:E.type,shaderName:E.name,vertexShader:Ft,fragmentShader:zt,defines:E.defines,customVertexShaderID:Ht,customFragmentShaderID:j,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:St,batchingColor:St&&O._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&O.instanceColor!==null,instancingMorph:Lt&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:nt===null?i.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:$i,alphaToCoverage:!!E.alphaToCoverage,map:Yt,matcap:ee,envMap:Bt,envMapMode:Bt&&H.mapping,envMapCubeUVHeight:V,aoMap:ct,lightMap:C,bumpMap:rt,normalMap:ft,displacementMap:d&&xt,emissiveMap:ut,normalMapObjectSpace:ft&&E.normalMapType===mu,normalMapTangentSpace:ft&&E.normalMapType===Ao,metalnessMap:Tt,roughnessMap:mt,anisotropy:wt,anisotropyMap:z,clearcoat:v,clearcoatMap:ot,clearcoatNormalMap:G,clearcoatRoughnessMap:J,dispersion:x,iridescence:I,iridescenceMap:st,iridescenceThicknessMap:tt,sheen:N,sheenColorMap:ht,sheenRoughnessMap:Nt,specularMap:Dt,specularColorMap:Q,specularIntensityMap:Rt,transmission:W,transmissionMap:F,thicknessMap:dt,gradientMap:gt,opaque:E.transparent===!1&&E.blending===Vi&&E.alphaToCoverage===!1,alphaMap:vt,alphaTest:pt,alphaHash:at,combine:E.combine,mapUv:Yt&&_(E.map.channel),aoMapUv:ct&&_(E.aoMap.channel),lightMapUv:C&&_(E.lightMap.channel),bumpMapUv:rt&&_(E.bumpMap.channel),normalMapUv:ft&&_(E.normalMap.channel),displacementMapUv:xt&&_(E.displacementMap.channel),emissiveMapUv:ut&&_(E.emissiveMap.channel),metalnessMapUv:Tt&&_(E.metalnessMap.channel),roughnessMapUv:mt&&_(E.roughnessMap.channel),anisotropyMapUv:z&&_(E.anisotropyMap.channel),clearcoatMapUv:ot&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:G&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:st&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:Nt&&_(E.sheenRoughnessMap.channel),specularMapUv:Dt&&_(E.specularMap.channel),specularColorMapUv:Q&&_(E.specularColorMap.channel),specularIntensityMapUv:Rt&&_(E.specularIntensityMap.channel),transmissionMapUv:F&&_(E.transmissionMap.channel),thicknessMapUv:dt&&_(E.thicknessMap.channel),alphaMapUv:vt&&_(E.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(ft||wt),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!R.attributes.uv&&(Yt||vt),fog:!!q,useFog:E.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:yt,skinning:O.isSkinnedMesh===!0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:Ot,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:Kt,decodeVideoTexture:Yt&&E.map.isVideoTexture===!0&&ie.getTransfer(E.map.colorSpace)===ce,decodeVideoTextureEmissive:ut&&E.emissiveMap.isVideoTexture===!0&&ie.getTransfer(E.emissiveMap.colorSpace)===ce,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===le,flipSided:E.side===Ne,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:It&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&E.extensions.multiDraw===!0||St)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return fe.vertexUv1s=l.has(1),fe.vertexUv2s=l.has(2),fe.vertexUv3s=l.has(3),l.clear(),fe}function p(E){const M=[];if(E.shaderID?M.push(E.shaderID):(M.push(E.customVertexShaderID),M.push(E.customFragmentShaderID)),E.defines!==void 0)for(const w in E.defines)M.push(w),M.push(E.defines[w]);return E.isRawShaderMaterial===!1&&(y(M,E),b(M,E),M.push(i.outputColorSpace)),M.push(E.customProgramCacheKey),M.join()}function y(E,M){E.push(M.precision),E.push(M.outputColorSpace),E.push(M.envMapMode),E.push(M.envMapCubeUVHeight),E.push(M.mapUv),E.push(M.alphaMapUv),E.push(M.lightMapUv),E.push(M.aoMapUv),E.push(M.bumpMapUv),E.push(M.normalMapUv),E.push(M.displacementMapUv),E.push(M.emissiveMapUv),E.push(M.metalnessMapUv),E.push(M.roughnessMapUv),E.push(M.anisotropyMapUv),E.push(M.clearcoatMapUv),E.push(M.clearcoatNormalMapUv),E.push(M.clearcoatRoughnessMapUv),E.push(M.iridescenceMapUv),E.push(M.iridescenceThicknessMapUv),E.push(M.sheenColorMapUv),E.push(M.sheenRoughnessMapUv),E.push(M.specularMapUv),E.push(M.specularColorMapUv),E.push(M.specularIntensityMapUv),E.push(M.transmissionMapUv),E.push(M.thicknessMapUv),E.push(M.combine),E.push(M.fogExp2),E.push(M.sizeAttenuation),E.push(M.morphTargetsCount),E.push(M.morphAttributeCount),E.push(M.numDirLights),E.push(M.numPointLights),E.push(M.numSpotLights),E.push(M.numSpotLightMaps),E.push(M.numHemiLights),E.push(M.numRectAreaLights),E.push(M.numDirLightShadows),E.push(M.numPointLightShadows),E.push(M.numSpotLightShadows),E.push(M.numSpotLightShadowsWithMaps),E.push(M.numLightProbes),E.push(M.shadowMapType),E.push(M.toneMapping),E.push(M.numClippingPlanes),E.push(M.numClipIntersection),E.push(M.depthPacking)}function b(E,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),E.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),E.push(o.mask)}function S(E){const M=g[E.type];let w;if(M){const P=hn[M];w=of.clone(P.uniforms)}else w=E.uniforms;return w}function D(E,M){let w;for(let P=0,O=u.length;P<O;P++){const q=u[P];if(q.cacheKey===M){w=q,++w.usedTimes;break}}return w===void 0&&(w=new dx(i,M,E,r),u.push(w)),w}function T(E){if(--E.usedTimes===0){const M=u.indexOf(E);u[M]=u[u.length-1],u.pop(),E.destroy()}}function L(E){c.remove(E)}function U(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:S,acquireProgram:D,releaseProgram:T,releaseShaderCache:L,programs:u,dispose:U}}function _x(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function vx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function fl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function dl(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h,d,f,g,_,m){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},i[t]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=_,p.group=m),t++,p}function o(h,d,f,g,_,m){const p=a(h,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(h,d,f,g,_,m){const p=a(h,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(h,d){e.length>1&&e.sort(h||vx),n.length>1&&n.sort(d||fl),s.length>1&&s.sort(d||fl)}function u(){for(let h=t,d=i.length;h<d;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:u,sort:l}}function Mx(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new dl,i.set(n,[a])):s>=r.length?(a=new dl,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function bx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new Vt};break;case"SpotLight":e={position:new k,direction:new k,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function yx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Sx=0;function Ex(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function wx(i){const t=new bx,e=yx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new k);const s=new k,r=new he,a=new he;function o(l){let u=0,h=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,y=0,b=0,S=0,D=0,T=0,L=0;l.sort(Ex);for(let E=0,M=l.length;E<M;E++){const w=l[E],P=w.color,O=w.intensity,q=w.distance,R=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)u+=P.r*O,h+=P.g*O,d+=P.b*O;else if(w.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(w.sh.coefficients[B],O);L++}else if(w.isDirectionalLight){const B=t.get(w);if(B.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const H=w.shadow,V=e.get(w);V.shadowIntensity=H.intensity,V.shadowBias=H.bias,V.shadowNormalBias=H.normalBias,V.shadowRadius=H.radius,V.shadowMapSize=H.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=R,n.directionalShadowMatrix[f]=w.shadow.matrix,y++}n.directional[f]=B,f++}else if(w.isSpotLight){const B=t.get(w);B.position.setFromMatrixPosition(w.matrixWorld),B.color.copy(P).multiplyScalar(O),B.distance=q,B.coneCos=Math.cos(w.angle),B.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),B.decay=w.decay,n.spot[_]=B;const H=w.shadow;if(w.map&&(n.spotLightMap[D]=w.map,D++,H.updateMatrices(w),w.castShadow&&T++),n.spotLightMatrix[_]=H.matrix,w.castShadow){const V=e.get(w);V.shadowIntensity=H.intensity,V.shadowBias=H.bias,V.shadowNormalBias=H.normalBias,V.shadowRadius=H.radius,V.shadowMapSize=H.mapSize,n.spotShadow[_]=V,n.spotShadowMap[_]=R,S++}_++}else if(w.isRectAreaLight){const B=t.get(w);B.color.copy(P).multiplyScalar(O),B.halfWidth.set(w.width*.5,0,0),B.halfHeight.set(0,w.height*.5,0),n.rectArea[m]=B,m++}else if(w.isPointLight){const B=t.get(w);if(B.color.copy(w.color).multiplyScalar(w.intensity),B.distance=w.distance,B.decay=w.decay,w.castShadow){const H=w.shadow,V=e.get(w);V.shadowIntensity=H.intensity,V.shadowBias=H.bias,V.shadowNormalBias=H.normalBias,V.shadowRadius=H.radius,V.shadowMapSize=H.mapSize,V.shadowCameraNear=H.camera.near,V.shadowCameraFar=H.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=R,n.pointShadowMatrix[g]=w.shadow.matrix,b++}n.point[g]=B,g++}else if(w.isHemisphereLight){const B=t.get(w);B.skyColor.copy(w.color).multiplyScalar(O),B.groundColor.copy(w.groundColor).multiplyScalar(O),n.hemi[p]=B,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const U=n.hash;(U.directionalLength!==f||U.pointLength!==g||U.spotLength!==_||U.rectAreaLength!==m||U.hemiLength!==p||U.numDirectionalShadows!==y||U.numPointShadows!==b||U.numSpotShadows!==S||U.numSpotMaps!==D||U.numLightProbes!==L)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=S+D-T,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=L,U.directionalLength=f,U.pointLength=g,U.spotLength=_,U.rectAreaLength=m,U.hemiLength=p,U.numDirectionalShadows=y,U.numPointShadows=b,U.numSpotShadows=S,U.numSpotMaps=D,U.numLightProbes=L,n.version=Sx++)}function c(l,u){let h=0,d=0,f=0,g=0,_=0;const m=u.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){const b=l[p];if(b.isDirectionalLight){const S=n.directional[h];S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),h++}else if(b.isSpotLight){const S=n.spot[f];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),f++}else if(b.isRectAreaLight){const S=n.rectArea[g];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){const S=n.point[d];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){const S=n.hemi[_];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(m),_++}}}return{setup:o,setupView:c,state:n}}function pl(i){const t=new wx(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function a(u){n.push(u)}function o(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Tx(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new pl(i),t.set(s,[o])):r>=a.length?(o=new pl(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Ax=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rx=`uniform sampler2D shadow_pass;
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
}`;function Cx(i,t,e){let n=new Uo;const s=new Mt,r=new Mt,a=new Me,o=new Jf({depthPacking:pu}),c=new Qf,l={},u=e.maxTextureSize,h={[Gn]:Ne,[Ne]:Gn,[le]:le},d=new Ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:Ax,fragmentShader:Rx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new re;g.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new se(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Il;let p=this.type;this.render=function(T,L,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const E=i.getRenderTarget(),M=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),P=i.state;P.setBlending(wn),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const O=p!==yn&&this.type===yn,q=p===yn&&this.type!==yn;for(let R=0,B=T.length;R<B;R++){const H=T[R],V=H.shadow;if(V===void 0){qt("WebGLShadowMap:",H,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const $=V.getFrameExtents();if(s.multiply($),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/$.x),s.x=r.x*$.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/$.y),s.y=r.y*$.y,V.mapSize.y=r.y)),V.map===null||O===!0||q===!0){const bt=this.type!==yn?{minFilter:Ke,magFilter:Ke}:{};V.map!==null&&V.map.dispose(),V.map=new hi(s.x,s.y,bt),V.map.texture.name=H.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();const et=V.getViewportCount();for(let bt=0;bt<et;bt++){const Ot=V.getViewport(bt);a.set(r.x*Ot.x,r.y*Ot.y,r.x*Ot.z,r.y*Ot.w),P.viewport(a),V.updateMatrices(H,bt),n=V.getFrustum(),S(L,U,V.camera,H,this.type)}V.isPointLightShadow!==!0&&this.type===yn&&y(V,U),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(E,M,w)};function y(T,L){const U=t.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new hi(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(L,null,U,d,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(L,null,U,f,_,null)}function b(T,L,U,E){let M=null;const w=U.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(w!==void 0)M=w;else if(M=U.isPointLight===!0?c:o,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){const P=M.uuid,O=L.uuid;let q=l[P];q===void 0&&(q={},l[P]=q);let R=q[O];R===void 0&&(R=M.clone(),q[O]=R,L.addEventListener("dispose",D)),M=R}if(M.visible=L.visible,M.wireframe=L.wireframe,E===yn?M.side=L.shadowSide!==null?L.shadowSide:L.side:M.side=L.shadowSide!==null?L.shadowSide:h[L.side],M.alphaMap=L.alphaMap,M.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,M.map=L.map,M.clipShadows=L.clipShadows,M.clippingPlanes=L.clippingPlanes,M.clipIntersection=L.clipIntersection,M.displacementMap=L.displacementMap,M.displacementScale=L.displacementScale,M.displacementBias=L.displacementBias,M.wireframeLinewidth=L.wireframeLinewidth,M.linewidth=L.linewidth,U.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const P=i.properties.get(M);P.light=U}return M}function S(T,L,U,E,M){if(T.visible===!1)return;if(T.layers.test(L.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===yn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,T.matrixWorld);const O=t.update(T),q=T.material;if(Array.isArray(q)){const R=O.groups;for(let B=0,H=R.length;B<H;B++){const V=R[B],$=q[V.materialIndex];if($&&$.visible){const et=b(T,$,E,M);T.onBeforeShadow(i,T,L,U,O,et,V),i.renderBufferDirect(U,null,O,et,T,V),T.onAfterShadow(i,T,L,U,O,et,V)}}}else if(q.visible){const R=b(T,q,E,M);T.onBeforeShadow(i,T,L,U,O,R,null),i.renderBufferDirect(U,null,O,R,T,null),T.onAfterShadow(i,T,L,U,O,R,null)}}const P=T.children;for(let O=0,q=P.length;O<q;O++)S(P[O],L,U,E,M)}function D(T){T.target.removeEventListener("dispose",D);for(const U in l){const E=l[U],M=T.target.uuid;M in E&&(E[M].dispose(),delete E[M])}}}const Px={[_a]:va,[Ma]:Sa,[ba]:Ea,[Xi]:ya,[va]:_a,[Sa]:Ma,[Ea]:ba,[ya]:Xi};function Lx(i,t){function e(){let F=!1;const dt=new Me;let gt=null;const vt=new Me(0,0,0,0);return{setMask:function(pt){gt!==pt&&!F&&(i.colorMask(pt,pt,pt,pt),gt=pt)},setLocked:function(pt){F=pt},setClear:function(pt,at,It,Kt,fe){fe===!0&&(pt*=Kt,at*=Kt,It*=Kt),dt.set(pt,at,It,Kt),vt.equals(dt)===!1&&(i.clearColor(pt,at,It,Kt),vt.copy(dt))},reset:function(){F=!1,gt=null,vt.set(-1,0,0,0)}}}function n(){let F=!1,dt=!1,gt=null,vt=null,pt=null;return{setReversed:function(at){if(dt!==at){const It=t.get("EXT_clip_control");at?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),dt=at;const Kt=pt;pt=null,this.setClear(Kt)}},getReversed:function(){return dt},setTest:function(at){at?nt(i.DEPTH_TEST):yt(i.DEPTH_TEST)},setMask:function(at){gt!==at&&!F&&(i.depthMask(at),gt=at)},setFunc:function(at){if(dt&&(at=Px[at]),vt!==at){switch(at){case _a:i.depthFunc(i.NEVER);break;case va:i.depthFunc(i.ALWAYS);break;case Ma:i.depthFunc(i.LESS);break;case Xi:i.depthFunc(i.LEQUAL);break;case ba:i.depthFunc(i.EQUAL);break;case ya:i.depthFunc(i.GEQUAL);break;case Sa:i.depthFunc(i.GREATER);break;case Ea:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}vt=at}},setLocked:function(at){F=at},setClear:function(at){pt!==at&&(dt&&(at=1-at),i.clearDepth(at),pt=at)},reset:function(){F=!1,gt=null,vt=null,pt=null,dt=!1}}}function s(){let F=!1,dt=null,gt=null,vt=null,pt=null,at=null,It=null,Kt=null,fe=null;return{setTest:function(ae){F||(ae?nt(i.STENCIL_TEST):yt(i.STENCIL_TEST))},setMask:function(ae){dt!==ae&&!F&&(i.stencilMask(ae),dt=ae)},setFunc:function(ae,cn,nn){(gt!==ae||vt!==cn||pt!==nn)&&(i.stencilFunc(ae,cn,nn),gt=ae,vt=cn,pt=nn)},setOp:function(ae,cn,nn){(at!==ae||It!==cn||Kt!==nn)&&(i.stencilOp(ae,cn,nn),at=ae,It=cn,Kt=nn)},setLocked:function(ae){F=ae},setClear:function(ae){fe!==ae&&(i.clearStencil(ae),fe=ae)},reset:function(){F=!1,dt=null,gt=null,vt=null,pt=null,at=null,It=null,Kt=null,fe=null}}}const r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap;let u={},h={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,y=null,b=null,S=null,D=null,T=null,L=new Vt(0,0,0),U=0,E=!1,M=null,w=null,P=null,O=null,q=null;const R=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,H=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(V)[1]),B=H>=1):V.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),B=H>=2);let $=null,et={};const bt=i.getParameter(i.SCISSOR_BOX),Ot=i.getParameter(i.VIEWPORT),Ft=new Me().fromArray(bt),zt=new Me().fromArray(Ot);function Ht(F,dt,gt,vt){const pt=new Uint8Array(4),at=i.createTexture();i.bindTexture(F,at),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let It=0;It<gt;It++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(dt,0,i.RGBA,1,1,vt,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D(dt+It,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return at}const j={};j[i.TEXTURE_2D]=Ht(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=Ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=Ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=Ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),nt(i.DEPTH_TEST),a.setFunc(Xi),rt(!1),ft(nc),nt(i.CULL_FACE),ct(wn);function nt(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function yt(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function Lt(F,dt){return h[F]!==dt?(i.bindFramebuffer(F,dt),h[F]=dt,F===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=dt),F===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=dt),!0):!1}function St(F,dt){let gt=f,vt=!1;if(F){gt=d.get(dt),gt===void 0&&(gt=[],d.set(dt,gt));const pt=F.textures;if(gt.length!==pt.length||gt[0]!==i.COLOR_ATTACHMENT0){for(let at=0,It=pt.length;at<It;at++)gt[at]=i.COLOR_ATTACHMENT0+at;gt.length=pt.length,vt=!0}}else gt[0]!==i.BACK&&(gt[0]=i.BACK,vt=!0);vt&&i.drawBuffers(gt)}function Yt(F){return g!==F?(i.useProgram(F),g=F,!0):!1}const ee={[si]:i.FUNC_ADD,[Vh]:i.FUNC_SUBTRACT,[Gh]:i.FUNC_REVERSE_SUBTRACT};ee[Hh]=i.MIN,ee[Wh]=i.MAX;const Bt={[Xh]:i.ZERO,[qh]:i.ONE,[Yh]:i.SRC_COLOR,[xa]:i.SRC_ALPHA,[Qh]:i.SRC_ALPHA_SATURATE,[jh]:i.DST_COLOR,[Kh]:i.DST_ALPHA,[$h]:i.ONE_MINUS_SRC_COLOR,[ga]:i.ONE_MINUS_SRC_ALPHA,[Jh]:i.ONE_MINUS_DST_COLOR,[Zh]:i.ONE_MINUS_DST_ALPHA,[tu]:i.CONSTANT_COLOR,[eu]:i.ONE_MINUS_CONSTANT_COLOR,[nu]:i.CONSTANT_ALPHA,[iu]:i.ONE_MINUS_CONSTANT_ALPHA};function ct(F,dt,gt,vt,pt,at,It,Kt,fe,ae){if(F===wn){_===!0&&(yt(i.BLEND),_=!1);return}if(_===!1&&(nt(i.BLEND),_=!0),F!==kh){if(F!==m||ae!==E){if((p!==si||S!==si)&&(i.blendEquation(i.FUNC_ADD),p=si,S=si),ae)switch(F){case Vi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ma:i.blendFunc(i.ONE,i.ONE);break;case ic:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ve("WebGLState: Invalid blending: ",F);break}else switch(F){case Vi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ma:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ic:ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sc:ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ve("WebGLState: Invalid blending: ",F);break}y=null,b=null,D=null,T=null,L.set(0,0,0),U=0,m=F,E=ae}return}pt=pt||dt,at=at||gt,It=It||vt,(dt!==p||pt!==S)&&(i.blendEquationSeparate(ee[dt],ee[pt]),p=dt,S=pt),(gt!==y||vt!==b||at!==D||It!==T)&&(i.blendFuncSeparate(Bt[gt],Bt[vt],Bt[at],Bt[It]),y=gt,b=vt,D=at,T=It),(Kt.equals(L)===!1||fe!==U)&&(i.blendColor(Kt.r,Kt.g,Kt.b,fe),L.copy(Kt),U=fe),m=F,E=!1}function C(F,dt){F.side===le?yt(i.CULL_FACE):nt(i.CULL_FACE);let gt=F.side===Ne;dt&&(gt=!gt),rt(gt),F.blending===Vi&&F.transparent===!1?ct(wn):ct(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);const vt=F.stencilWrite;o.setTest(vt),vt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ut(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?nt(i.SAMPLE_ALPHA_TO_COVERAGE):yt(i.SAMPLE_ALPHA_TO_COVERAGE)}function rt(F){M!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),M=F)}function ft(F){F!==Bh?(nt(i.CULL_FACE),F!==w&&(F===nc?i.cullFace(i.BACK):F===zh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):yt(i.CULL_FACE),w=F}function xt(F){F!==P&&(B&&i.lineWidth(F),P=F)}function ut(F,dt,gt){F?(nt(i.POLYGON_OFFSET_FILL),(O!==dt||q!==gt)&&(i.polygonOffset(dt,gt),O=dt,q=gt)):yt(i.POLYGON_OFFSET_FILL)}function Tt(F){F?nt(i.SCISSOR_TEST):yt(i.SCISSOR_TEST)}function mt(F){F===void 0&&(F=i.TEXTURE0+R-1),$!==F&&(i.activeTexture(F),$=F)}function wt(F,dt,gt){gt===void 0&&($===null?gt=i.TEXTURE0+R-1:gt=$);let vt=et[gt];vt===void 0&&(vt={type:void 0,texture:void 0},et[gt]=vt),(vt.type!==F||vt.texture!==dt)&&($!==gt&&(i.activeTexture(gt),$=gt),i.bindTexture(F,dt||j[F]),vt.type=F,vt.texture=dt)}function v(){const F=et[$];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function x(){try{i.compressedTexImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function I(){try{i.compressedTexImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function N(){try{i.texSubImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function W(){try{i.texSubImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function z(){try{i.compressedTexSubImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function ot(){try{i.compressedTexSubImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function G(){try{i.texStorage2D(...arguments)}catch(F){F("WebGLState:",F)}}function J(){try{i.texStorage3D(...arguments)}catch(F){F("WebGLState:",F)}}function st(){try{i.texImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function tt(){try{i.texImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function ht(F){Ft.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Ft.copy(F))}function Nt(F){zt.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),zt.copy(F))}function Dt(F,dt){let gt=l.get(dt);gt===void 0&&(gt=new WeakMap,l.set(dt,gt));let vt=gt.get(F);vt===void 0&&(vt=i.getUniformBlockIndex(dt,F.name),gt.set(F,vt))}function Q(F,dt){const vt=l.get(dt).get(F);c.get(dt)!==vt&&(i.uniformBlockBinding(dt,vt,F.__bindingPointIndex),c.set(dt,vt))}function Rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},$=null,et={},h={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,y=null,b=null,S=null,D=null,T=null,L=new Vt(0,0,0),U=0,E=!1,M=null,w=null,P=null,O=null,q=null,Ft.set(0,0,i.canvas.width,i.canvas.height),zt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:nt,disable:yt,bindFramebuffer:Lt,drawBuffers:St,useProgram:Yt,setBlending:ct,setMaterial:C,setFlipSided:rt,setCullFace:ft,setLineWidth:xt,setPolygonOffset:ut,setScissorTest:Tt,activeTexture:mt,bindTexture:wt,unbindTexture:v,compressedTexImage2D:x,compressedTexImage3D:I,texImage2D:st,texImage3D:tt,updateUBOMapping:Dt,uniformBlockBinding:Q,texStorage2D:G,texStorage3D:J,texSubImage2D:N,texSubImage3D:W,compressedTexSubImage2D:z,compressedTexSubImage3D:ot,scissor:ht,viewport:Nt,reset:Rt}}function Dx(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Mt,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(v,x){return f?new OffscreenCanvas(v,x):gr("canvas")}function _(v,x,I){let N=1;const W=wt(v);if((W.width>I||W.height>I)&&(N=I/Math.max(W.width,W.height)),N<1)if(typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&v instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&v instanceof ImageBitmap||typeof VideoFrame<"u"&&v instanceof VideoFrame){const z=Math.floor(N*W.width),ot=Math.floor(N*W.height);h===void 0&&(h=g(z,ot));const G=x?g(z,ot):h;return G.width=z,G.height=ot,G.getContext("2d").drawImage(v,0,0,z,ot),qt("WebGLRenderer: Texture has been resized from ("+W.width+"x"+W.height+") to ("+z+"x"+ot+")."),G}else return"data"in v&&qt("WebGLRenderer: Image in DataTexture is too big ("+W.width+"x"+W.height+")."),v;return v}function m(v){return v.generateMipmaps}function p(v){i.generateMipmap(v)}function y(v){return v.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:v.isWebGL3DRenderTarget?i.TEXTURE_3D:v.isWebGLArrayRenderTarget||v.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(v,x,I,N,W=!1){if(v!==null){if(i[v]!==void 0)return i[v];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+v+"'")}let z=x;if(x===i.RED&&(I===i.FLOAT&&(z=i.R32F),I===i.HALF_FLOAT&&(z=i.R16F),I===i.UNSIGNED_BYTE&&(z=i.R8)),x===i.RED_INTEGER&&(I===i.UNSIGNED_BYTE&&(z=i.R8UI),I===i.UNSIGNED_SHORT&&(z=i.R16UI),I===i.UNSIGNED_INT&&(z=i.R32UI),I===i.BYTE&&(z=i.R8I),I===i.SHORT&&(z=i.R16I),I===i.INT&&(z=i.R32I)),x===i.RG&&(I===i.FLOAT&&(z=i.RG32F),I===i.HALF_FLOAT&&(z=i.RG16F),I===i.UNSIGNED_BYTE&&(z=i.RG8)),x===i.RG_INTEGER&&(I===i.UNSIGNED_BYTE&&(z=i.RG8UI),I===i.UNSIGNED_SHORT&&(z=i.RG16UI),I===i.UNSIGNED_INT&&(z=i.RG32UI),I===i.BYTE&&(z=i.RG8I),I===i.SHORT&&(z=i.RG16I),I===i.INT&&(z=i.RG32I)),x===i.RGB_INTEGER&&(I===i.UNSIGNED_BYTE&&(z=i.RGB8UI),I===i.UNSIGNED_SHORT&&(z=i.RGB16UI),I===i.UNSIGNED_INT&&(z=i.RGB32UI),I===i.BYTE&&(z=i.RGB8I),I===i.SHORT&&(z=i.RGB16I),I===i.INT&&(z=i.RGB32I)),x===i.RGBA_INTEGER&&(I===i.UNSIGNED_BYTE&&(z=i.RGBA8UI),I===i.UNSIGNED_SHORT&&(z=i.RGBA16UI),I===i.UNSIGNED_INT&&(z=i.RGBA32UI),I===i.BYTE&&(z=i.RGBA8I),I===i.SHORT&&(z=i.RGBA16I),I===i.INT&&(z=i.RGBA32I)),x===i.RGB&&(I===i.UNSIGNED_INT_5_9_9_9_REV&&(z=i.RGB9_E5),I===i.UNSIGNED_INT_10F_11F_11F_REV&&(z=i.R11F_G11F_B10F)),x===i.RGBA){const ot=W?mr:ie.getTransfer(N);I===i.FLOAT&&(z=i.RGBA32F),I===i.HALF_FLOAT&&(z=i.RGBA16F),I===i.UNSIGNED_BYTE&&(z=ot===ce?i.SRGB8_ALPHA8:i.RGBA8),I===i.UNSIGNED_SHORT_4_4_4_4&&(z=i.RGBA4),I===i.UNSIGNED_SHORT_5_5_5_1&&(z=i.RGB5_A1)}return(z===i.R16F||z===i.R32F||z===i.RG16F||z===i.RG32F||z===i.RGBA16F||z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),z}function S(v,x){let I;return v?x===null||x===li||x===vs?I=i.DEPTH24_STENCIL8:x===un?I=i.DEPTH32F_STENCIL8:x===_s&&(I=i.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===li||x===vs?I=i.DEPTH_COMPONENT24:x===un?I=i.DEPTH_COMPONENT32F:x===_s&&(I=i.DEPTH_COMPONENT16),I}function D(v,x){return m(v)===!0||v.isFramebufferTexture&&v.minFilter!==Ke&&v.minFilter!==Ge?Math.log2(Math.max(x.width,x.height))+1:v.mipmaps!==void 0&&v.mipmaps.length>0?v.mipmaps.length:v.isCompressedTexture&&Array.isArray(v.image)?x.mipmaps.length:1}function T(v){const x=v.target;x.removeEventListener("dispose",T),U(x),x.isVideoTexture&&u.delete(x)}function L(v){const x=v.target;x.removeEventListener("dispose",L),M(x)}function U(v){const x=n.get(v);if(x.__webglInit===void 0)return;const I=v.source,N=d.get(I);if(N){const W=N[x.__cacheKey];W.usedTimes--,W.usedTimes===0&&E(v),Object.keys(N).length===0&&d.delete(I)}n.remove(v)}function E(v){const x=n.get(v);i.deleteTexture(x.__webglTexture);const I=v.source,N=d.get(I);delete N[x.__cacheKey],a.memory.textures--}function M(v){const x=n.get(v);if(v.depthTexture&&(v.depthTexture.dispose(),n.remove(v.depthTexture)),v.isWebGLCubeRenderTarget)for(let N=0;N<6;N++){if(Array.isArray(x.__webglFramebuffer[N]))for(let W=0;W<x.__webglFramebuffer[N].length;W++)i.deleteFramebuffer(x.__webglFramebuffer[N][W]);else i.deleteFramebuffer(x.__webglFramebuffer[N]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[N])}else{if(Array.isArray(x.__webglFramebuffer))for(let N=0;N<x.__webglFramebuffer.length;N++)i.deleteFramebuffer(x.__webglFramebuffer[N]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let N=0;N<x.__webglColorRenderbuffer.length;N++)x.__webglColorRenderbuffer[N]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[N]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const I=v.textures;for(let N=0,W=I.length;N<W;N++){const z=n.get(I[N]);z.__webglTexture&&(i.deleteTexture(z.__webglTexture),a.memory.textures--),n.remove(I[N])}n.remove(v)}let w=0;function P(){w=0}function O(){const v=w;return v>=s.maxTextures&&qt("WebGLTextures: Trying to use "+v+" texture units while this GPU supports only "+s.maxTextures),w+=1,v}function q(v){const x=[];return x.push(v.wrapS),x.push(v.wrapT),x.push(v.wrapR||0),x.push(v.magFilter),x.push(v.minFilter),x.push(v.anisotropy),x.push(v.internalFormat),x.push(v.format),x.push(v.type),x.push(v.generateMipmaps),x.push(v.premultiplyAlpha),x.push(v.flipY),x.push(v.unpackAlignment),x.push(v.colorSpace),x.join()}function R(v,x){const I=n.get(v);if(v.isVideoTexture&&Tt(v),v.isRenderTargetTexture===!1&&v.isExternalTexture!==!0&&v.version>0&&I.__version!==v.version){const N=v.image;if(N===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(N.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{j(I,v,x);return}}else v.isExternalTexture&&(I.__webglTexture=v.sourceTexture?v.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,I.__webglTexture,i.TEXTURE0+x)}function B(v,x){const I=n.get(v);if(v.isRenderTargetTexture===!1&&v.version>0&&I.__version!==v.version){j(I,v,x);return}else v.isExternalTexture&&(I.__webglTexture=v.sourceTexture?v.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,I.__webglTexture,i.TEXTURE0+x)}function H(v,x){const I=n.get(v);if(v.isRenderTargetTexture===!1&&v.version>0&&I.__version!==v.version){j(I,v,x);return}e.bindTexture(i.TEXTURE_3D,I.__webglTexture,i.TEXTURE0+x)}function V(v,x){const I=n.get(v);if(v.version>0&&I.__version!==v.version){nt(I,v,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+x)}const $={[gs]:i.REPEAT,[En]:i.CLAMP_TO_EDGE,[Aa]:i.MIRRORED_REPEAT},et={[Ke]:i.NEAREST,[fu]:i.NEAREST_MIPMAP_NEAREST,[Ls]:i.NEAREST_MIPMAP_LINEAR,[Ge]:i.LINEAR,[Cr]:i.LINEAR_MIPMAP_NEAREST,[oi]:i.LINEAR_MIPMAP_LINEAR},bt={[xu]:i.NEVER,[yu]:i.ALWAYS,[gu]:i.LESS,[Hl]:i.LEQUAL,[_u]:i.EQUAL,[bu]:i.GEQUAL,[vu]:i.GREATER,[Mu]:i.NOTEQUAL};function Ot(v,x){if(x.type===un&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Ge||x.magFilter===Cr||x.magFilter===Ls||x.magFilter===oi||x.minFilter===Ge||x.minFilter===Cr||x.minFilter===Ls||x.minFilter===oi)&&qt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(v,i.TEXTURE_WRAP_S,$[x.wrapS]),i.texParameteri(v,i.TEXTURE_WRAP_T,$[x.wrapT]),(v===i.TEXTURE_3D||v===i.TEXTURE_2D_ARRAY)&&i.texParameteri(v,i.TEXTURE_WRAP_R,$[x.wrapR]),i.texParameteri(v,i.TEXTURE_MAG_FILTER,et[x.magFilter]),i.texParameteri(v,i.TEXTURE_MIN_FILTER,et[x.minFilter]),x.compareFunction&&(i.texParameteri(v,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(v,i.TEXTURE_COMPARE_FUNC,bt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Ke||x.minFilter!==Ls&&x.minFilter!==oi||x.type===un&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const I=t.get("EXT_texture_filter_anisotropic");i.texParameterf(v,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Ft(v,x){let I=!1;v.__webglInit===void 0&&(v.__webglInit=!0,x.addEventListener("dispose",T));const N=x.source;let W=d.get(N);W===void 0&&(W={},d.set(N,W));const z=q(x);if(z!==v.__cacheKey){W[z]===void 0&&(W[z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,I=!0),W[z].usedTimes++;const ot=W[v.__cacheKey];ot!==void 0&&(W[v.__cacheKey].usedTimes--,ot.usedTimes===0&&E(x)),v.__cacheKey=z,v.__webglTexture=W[z].texture}return I}function zt(v,x,I){return Math.floor(Math.floor(v/I)/x)}function Ht(v,x,I,N){const z=v.updateRanges;if(z.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,I,N,x.data);else{z.sort((tt,ht)=>tt.start-ht.start);let ot=0;for(let tt=1;tt<z.length;tt++){const ht=z[ot],Nt=z[tt],Dt=ht.start+ht.count,Q=zt(Nt.start,x.width,4),Rt=zt(ht.start,x.width,4);Nt.start<=Dt+1&&Q===Rt&&zt(Nt.start+Nt.count-1,x.width,4)===Q?ht.count=Math.max(ht.count,Nt.start+Nt.count-ht.start):(++ot,z[ot]=Nt)}z.length=ot+1;const G=i.getParameter(i.UNPACK_ROW_LENGTH),J=i.getParameter(i.UNPACK_SKIP_PIXELS),st=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let tt=0,ht=z.length;tt<ht;tt++){const Nt=z[tt],Dt=Math.floor(Nt.start/4),Q=Math.ceil(Nt.count/4),Rt=Dt%x.width,F=Math.floor(Dt/x.width),dt=Q,gt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Rt),i.pixelStorei(i.UNPACK_SKIP_ROWS,F),e.texSubImage2D(i.TEXTURE_2D,0,Rt,F,dt,gt,I,N,x.data)}v.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,G),i.pixelStorei(i.UNPACK_SKIP_PIXELS,J),i.pixelStorei(i.UNPACK_SKIP_ROWS,st)}}function j(v,x,I){let N=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(N=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(N=i.TEXTURE_3D);const W=Ft(v,x),z=x.source;e.bindTexture(N,v.__webglTexture,i.TEXTURE0+I);const ot=n.get(z);if(z.version!==ot.__version||W===!0){e.activeTexture(i.TEXTURE0+I);const G=ie.getPrimaries(ie.workingColorSpace),J=x.colorSpace===Bn?null:ie.getPrimaries(x.colorSpace),st=x.colorSpace===Bn||G===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let tt=_(x.image,!1,s.maxTextureSize);tt=mt(x,tt);const ht=r.convert(x.format,x.colorSpace),Nt=r.convert(x.type);let Dt=b(x.internalFormat,ht,Nt,x.colorSpace,x.isVideoTexture);Ot(N,x);let Q;const Rt=x.mipmaps,F=x.isVideoTexture!==!0,dt=ot.__version===void 0||W===!0,gt=z.dataReady,vt=D(x,tt);if(x.isDepthTexture)Dt=S(x.format===bs,x.type),dt&&(F?e.texStorage2D(i.TEXTURE_2D,1,Dt,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,Dt,tt.width,tt.height,0,ht,Nt,null));else if(x.isDataTexture)if(Rt.length>0){F&&dt&&e.texStorage2D(i.TEXTURE_2D,vt,Dt,Rt[0].width,Rt[0].height);for(let pt=0,at=Rt.length;pt<at;pt++)Q=Rt[pt],F?gt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Q.width,Q.height,ht,Nt,Q.data):e.texImage2D(i.TEXTURE_2D,pt,Dt,Q.width,Q.height,0,ht,Nt,Q.data);x.generateMipmaps=!1}else F?(dt&&e.texStorage2D(i.TEXTURE_2D,vt,Dt,tt.width,tt.height),gt&&Ht(x,tt,ht,Nt)):e.texImage2D(i.TEXTURE_2D,0,Dt,tt.width,tt.height,0,ht,Nt,tt.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){F&&dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,Dt,Rt[0].width,Rt[0].height,tt.depth);for(let pt=0,at=Rt.length;pt<at;pt++)if(Q=Rt[pt],x.format!==on)if(ht!==null)if(F){if(gt)if(x.layerUpdates.size>0){const It=Xc(Q.width,Q.height,x.format,x.type);for(const Kt of x.layerUpdates){const fe=Q.data.subarray(Kt*It/Q.data.BYTES_PER_ELEMENT,(Kt+1)*It/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,Kt,Q.width,Q.height,1,ht,fe)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,Q.width,Q.height,tt.depth,ht,Q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,Dt,Q.width,Q.height,tt.depth,0,Q.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?gt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,Q.width,Q.height,tt.depth,ht,Nt,Q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,Dt,Q.width,Q.height,tt.depth,0,ht,Nt,Q.data)}else{F&&dt&&e.texStorage2D(i.TEXTURE_2D,vt,Dt,Rt[0].width,Rt[0].height);for(let pt=0,at=Rt.length;pt<at;pt++)Q=Rt[pt],x.format!==on?ht!==null?F?gt&&e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,Q.width,Q.height,ht,Q.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,Dt,Q.width,Q.height,0,Q.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?gt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Q.width,Q.height,ht,Nt,Q.data):e.texImage2D(i.TEXTURE_2D,pt,Dt,Q.width,Q.height,0,ht,Nt,Q.data)}else if(x.isDataArrayTexture)if(F){if(dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,Dt,tt.width,tt.height,tt.depth),gt)if(x.layerUpdates.size>0){const pt=Xc(tt.width,tt.height,x.format,x.type);for(const at of x.layerUpdates){const It=tt.data.subarray(at*pt/tt.data.BYTES_PER_ELEMENT,(at+1)*pt/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,at,tt.width,tt.height,1,ht,Nt,It)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,ht,Nt,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Dt,tt.width,tt.height,tt.depth,0,ht,Nt,tt.data);else if(x.isData3DTexture)F?(dt&&e.texStorage3D(i.TEXTURE_3D,vt,Dt,tt.width,tt.height,tt.depth),gt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,ht,Nt,tt.data)):e.texImage3D(i.TEXTURE_3D,0,Dt,tt.width,tt.height,tt.depth,0,ht,Nt,tt.data);else if(x.isFramebufferTexture){if(dt)if(F)e.texStorage2D(i.TEXTURE_2D,vt,Dt,tt.width,tt.height);else{let pt=tt.width,at=tt.height;for(let It=0;It<vt;It++)e.texImage2D(i.TEXTURE_2D,It,Dt,pt,at,0,ht,Nt,null),pt>>=1,at>>=1}}else if(Rt.length>0){if(F&&dt){const pt=wt(Rt[0]);e.texStorage2D(i.TEXTURE_2D,vt,Dt,pt.width,pt.height)}for(let pt=0,at=Rt.length;pt<at;pt++)Q=Rt[pt],F?gt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,ht,Nt,Q):e.texImage2D(i.TEXTURE_2D,pt,Dt,ht,Nt,Q);x.generateMipmaps=!1}else if(F){if(dt){const pt=wt(tt);e.texStorage2D(i.TEXTURE_2D,vt,Dt,pt.width,pt.height)}gt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht,Nt,tt)}else e.texImage2D(i.TEXTURE_2D,0,Dt,ht,Nt,tt);m(x)&&p(N),ot.__version=z.version,x.onUpdate&&x.onUpdate(x)}v.__version=x.version}function nt(v,x,I){if(x.image.length!==6)return;const N=Ft(v,x),W=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,v.__webglTexture,i.TEXTURE0+I);const z=n.get(W);if(W.version!==z.__version||N===!0){e.activeTexture(i.TEXTURE0+I);const ot=ie.getPrimaries(ie.workingColorSpace),G=x.colorSpace===Bn?null:ie.getPrimaries(x.colorSpace),J=x.colorSpace===Bn||ot===G?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);const st=x.isCompressedTexture||x.image[0].isCompressedTexture,tt=x.image[0]&&x.image[0].isDataTexture,ht=[];for(let at=0;at<6;at++)!st&&!tt?ht[at]=_(x.image[at],!0,s.maxCubemapSize):ht[at]=tt?x.image[at].image:x.image[at],ht[at]=mt(x,ht[at]);const Nt=ht[0],Dt=r.convert(x.format,x.colorSpace),Q=r.convert(x.type),Rt=b(x.internalFormat,Dt,Q,x.colorSpace),F=x.isVideoTexture!==!0,dt=z.__version===void 0||N===!0,gt=W.dataReady;let vt=D(x,Nt);Ot(i.TEXTURE_CUBE_MAP,x);let pt;if(st){F&&dt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,Rt,Nt.width,Nt.height);for(let at=0;at<6;at++){pt=ht[at].mipmaps;for(let It=0;It<pt.length;It++){const Kt=pt[It];x.format!==on?Dt!==null?F?gt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,It,0,0,Kt.width,Kt.height,Dt,Kt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,It,Rt,Kt.width,Kt.height,0,Kt.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,It,0,0,Kt.width,Kt.height,Dt,Q,Kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,It,Rt,Kt.width,Kt.height,0,Dt,Q,Kt.data)}}}else{if(pt=x.mipmaps,F&&dt){pt.length>0&&vt++;const at=wt(ht[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,Rt,at.width,at.height)}for(let at=0;at<6;at++)if(tt){F?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,ht[at].width,ht[at].height,Dt,Q,ht[at].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Rt,ht[at].width,ht[at].height,0,Dt,Q,ht[at].data);for(let It=0;It<pt.length;It++){const fe=pt[It].image[at].image;F?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,It+1,0,0,fe.width,fe.height,Dt,Q,fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,It+1,Rt,fe.width,fe.height,0,Dt,Q,fe.data)}}else{F?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Dt,Q,ht[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Rt,Dt,Q,ht[at]);for(let It=0;It<pt.length;It++){const Kt=pt[It];F?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,It+1,0,0,Dt,Q,Kt.image[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,It+1,Rt,Dt,Q,Kt.image[at])}}}m(x)&&p(i.TEXTURE_CUBE_MAP),z.__version=W.version,x.onUpdate&&x.onUpdate(x)}v.__version=x.version}function yt(v,x,I,N,W,z){const ot=r.convert(I.format,I.colorSpace),G=r.convert(I.type),J=b(I.internalFormat,ot,G,I.colorSpace),st=n.get(x),tt=n.get(I);if(tt.__renderTarget=x,!st.__hasExternalTextures){const ht=Math.max(1,x.width>>z),Nt=Math.max(1,x.height>>z);W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?e.texImage3D(W,z,J,ht,Nt,x.depth,0,ot,G,null):e.texImage2D(W,z,J,ht,Nt,0,ot,G,null)}e.bindFramebuffer(i.FRAMEBUFFER,v),ut(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,N,W,tt.__webglTexture,0,xt(x)):(W===i.TEXTURE_2D||W>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&W<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,N,W,tt.__webglTexture,z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(v,x,I){if(i.bindRenderbuffer(i.RENDERBUFFER,v),x.depthBuffer){const N=x.depthTexture,W=N&&N.isDepthTexture?N.type:null,z=S(x.stencilBuffer,W),ot=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=xt(x);ut(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,G,z,x.width,x.height):I?i.renderbufferStorageMultisample(i.RENDERBUFFER,G,z,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,z,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,v)}else{const N=x.textures;for(let W=0;W<N.length;W++){const z=N[W],ot=r.convert(z.format,z.colorSpace),G=r.convert(z.type),J=b(z.internalFormat,ot,G,z.colorSpace),st=xt(x);I&&ut(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,st,J,x.width,x.height):ut(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st,J,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,J,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function St(v,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,v),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const N=n.get(x.depthTexture);N.__renderTarget=x,(!N.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),R(x.depthTexture,0);const W=N.__webglTexture,z=xt(x);if(x.depthTexture.format===Ms)ut(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,W,0,z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,W,0);else if(x.depthTexture.format===bs)ut(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,W,0,z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,W,0);else throw new Error("Unknown depthTexture format")}function Yt(v){const x=n.get(v),I=v.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==v.depthTexture){const N=v.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),N){const W=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,N.removeEventListener("dispose",W)};N.addEventListener("dispose",W),x.__depthDisposeCallback=W}x.__boundDepthTexture=N}if(v.depthTexture&&!x.__autoAllocateDepthBuffer){if(I)throw new Error("target.depthTexture not supported in Cube render targets");const N=v.texture.mipmaps;N&&N.length>0?St(x.__webglFramebuffer[0],v):St(x.__webglFramebuffer,v)}else if(I){x.__webglDepthbuffer=[];for(let N=0;N<6;N++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[N]),x.__webglDepthbuffer[N]===void 0)x.__webglDepthbuffer[N]=i.createRenderbuffer(),Lt(x.__webglDepthbuffer[N],v,!1);else{const W=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,z=x.__webglDepthbuffer[N];i.bindRenderbuffer(i.RENDERBUFFER,z),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,z)}}else{const N=v.texture.mipmaps;if(N&&N.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Lt(x.__webglDepthbuffer,v,!1);else{const W=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,z=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,z),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,z)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ee(v,x,I){const N=n.get(v);x!==void 0&&yt(N.__webglFramebuffer,v,v.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),I!==void 0&&Yt(v)}function Bt(v){const x=v.texture,I=n.get(v),N=n.get(x);v.addEventListener("dispose",L);const W=v.textures,z=v.isWebGLCubeRenderTarget===!0,ot=W.length>1;if(ot||(N.__webglTexture===void 0&&(N.__webglTexture=i.createTexture()),N.__version=x.version,a.memory.textures++),z){I.__webglFramebuffer=[];for(let G=0;G<6;G++)if(x.mipmaps&&x.mipmaps.length>0){I.__webglFramebuffer[G]=[];for(let J=0;J<x.mipmaps.length;J++)I.__webglFramebuffer[G][J]=i.createFramebuffer()}else I.__webglFramebuffer[G]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){I.__webglFramebuffer=[];for(let G=0;G<x.mipmaps.length;G++)I.__webglFramebuffer[G]=i.createFramebuffer()}else I.__webglFramebuffer=i.createFramebuffer();if(ot)for(let G=0,J=W.length;G<J;G++){const st=n.get(W[G]);st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture(),a.memory.textures++)}if(v.samples>0&&ut(v)===!1){I.__webglMultisampledFramebuffer=i.createFramebuffer(),I.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let G=0;G<W.length;G++){const J=W[G];I.__webglColorRenderbuffer[G]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,I.__webglColorRenderbuffer[G]);const st=r.convert(J.format,J.colorSpace),tt=r.convert(J.type),ht=b(J.internalFormat,st,tt,J.colorSpace,v.isXRRenderTarget===!0),Nt=xt(v);i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,ht,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.RENDERBUFFER,I.__webglColorRenderbuffer[G])}i.bindRenderbuffer(i.RENDERBUFFER,null),v.depthBuffer&&(I.__webglDepthRenderbuffer=i.createRenderbuffer(),Lt(I.__webglDepthRenderbuffer,v,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(z){e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture),Ot(i.TEXTURE_CUBE_MAP,x);for(let G=0;G<6;G++)if(x.mipmaps&&x.mipmaps.length>0)for(let J=0;J<x.mipmaps.length;J++)yt(I.__webglFramebuffer[G][J],v,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+G,J);else yt(I.__webglFramebuffer[G],v,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+G,0);m(x)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ot){for(let G=0,J=W.length;G<J;G++){const st=W[G],tt=n.get(st);let ht=i.TEXTURE_2D;(v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(ht=v.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,tt.__webglTexture),Ot(ht,st),yt(I.__webglFramebuffer,v,st,i.COLOR_ATTACHMENT0+G,ht,0),m(st)&&p(ht)}e.unbindTexture()}else{let G=i.TEXTURE_2D;if((v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(G=v.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(G,N.__webglTexture),Ot(G,x),x.mipmaps&&x.mipmaps.length>0)for(let J=0;J<x.mipmaps.length;J++)yt(I.__webglFramebuffer[J],v,x,i.COLOR_ATTACHMENT0,G,J);else yt(I.__webglFramebuffer,v,x,i.COLOR_ATTACHMENT0,G,0);m(x)&&p(G),e.unbindTexture()}v.depthBuffer&&Yt(v)}function ct(v){const x=v.textures;for(let I=0,N=x.length;I<N;I++){const W=x[I];if(m(W)){const z=y(v),ot=n.get(W).__webglTexture;e.bindTexture(z,ot),p(z),e.unbindTexture()}}}const C=[],rt=[];function ft(v){if(v.samples>0){if(ut(v)===!1){const x=v.textures,I=v.width,N=v.height;let W=i.COLOR_BUFFER_BIT;const z=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=n.get(v),G=x.length>1;if(G)for(let st=0;st<x.length;st++)e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ot.__webglMultisampledFramebuffer);const J=v.texture.mipmaps;J&&J.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let st=0;st<x.length;st++){if(v.resolveDepthBuffer&&(v.depthBuffer&&(W|=i.DEPTH_BUFFER_BIT),v.stencilBuffer&&v.resolveStencilBuffer&&(W|=i.STENCIL_BUFFER_BIT)),G){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ot.__webglColorRenderbuffer[st]);const tt=n.get(x[st]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,tt,0)}i.blitFramebuffer(0,0,I,N,0,0,I,N,W,i.NEAREST),c===!0&&(C.length=0,rt.length=0,C.push(i.COLOR_ATTACHMENT0+st),v.depthBuffer&&v.resolveDepthBuffer===!1&&(C.push(z),rt.push(z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,rt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,C))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),G)for(let st=0;st<x.length;st++){e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,ot.__webglColorRenderbuffer[st]);const tt=n.get(x[st]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,tt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglMultisampledFramebuffer)}else if(v.depthBuffer&&v.resolveDepthBuffer===!1&&c){const x=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function xt(v){return Math.min(s.maxSamples,v.samples)}function ut(v){const x=n.get(v);return v.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Tt(v){const x=a.render.frame;u.get(v)!==x&&(u.set(v,x),v.update())}function mt(v,x){const I=v.colorSpace,N=v.format,W=v.type;return v.isCompressedTexture===!0||v.isVideoTexture===!0||I!==$i&&I!==Bn&&(ie.getTransfer(I)===ce?(N!==on||W!==pn)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ve("WebGLTextures: Unsupported texture color space:",I)),x}function wt(v){return typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement?(l.width=v.naturalWidth||v.width,l.height=v.naturalHeight||v.height):typeof VideoFrame<"u"&&v instanceof VideoFrame?(l.width=v.displayWidth,l.height=v.displayHeight):(l.width=v.width,l.height=v.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=P,this.setTexture2D=R,this.setTexture2DArray=B,this.setTexture3D=H,this.setTextureCube=V,this.rebindTextures=ee,this.setupRenderTarget=Bt,this.updateRenderTargetMipmap=ct,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=ut}function Ix(i,t){function e(n,s=Bn){let r;const a=ie.getTransfer(s);if(n===pn)return i.UNSIGNED_BYTE;if(n===Mo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===bo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===kl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ol)return i.BYTE;if(n===Bl)return i.SHORT;if(n===_s)return i.UNSIGNED_SHORT;if(n===vo)return i.INT;if(n===li)return i.UNSIGNED_INT;if(n===un)return i.FLOAT;if(n===ji)return i.HALF_FLOAT;if(n===Vl)return i.ALPHA;if(n===Gl)return i.RGB;if(n===on)return i.RGBA;if(n===Ms)return i.DEPTH_COMPONENT;if(n===bs)return i.DEPTH_STENCIL;if(n===yo)return i.RED;if(n===So)return i.RED_INTEGER;if(n===Eo)return i.RG;if(n===wo)return i.RG_INTEGER;if(n===To)return i.RGBA_INTEGER;if(n===lr||n===hr||n===ur||n===fr)if(a===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===lr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===lr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ra||n===Ca||n===Pa||n===La)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ra)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ca)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===La)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Da||n===Ia||n===Ua)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Da||n===Ia)return a===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ua)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Na||n===Fa||n===Oa||n===Ba||n===za||n===ka||n===Va||n===Ga||n===Ha||n===Wa||n===Xa||n===qa||n===Ya||n===$a)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Na)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fa)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oa)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ba)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===za)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ka)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Va)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ga)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ha)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wa)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xa)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qa)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ya)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$a)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ka||n===Za||n===ja)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ka)return a===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Za)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ja)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ja||n===Qa||n===to||n===eo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ja)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===to)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===eo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Ux=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Nx=`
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

}`;class Fx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new th(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ue({vertexShader:Ux,fragmentShader:Nx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ox extends Ji{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,g=null;const _=typeof XRWebGLBinding<"u",m=new Fx,p={},y=e.getContextAttributes();let b=null,S=null;const D=[],T=[],L=new Mt;let U=null;const E=new Je;E.viewport=new Me;const M=new Je;M.viewport=new Me;const w=[E,M],P=new nd;let O=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let nt=D[j];return nt===void 0&&(nt=new Zr,D[j]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(j){let nt=D[j];return nt===void 0&&(nt=new Zr,D[j]=nt),nt.getGripSpace()},this.getHand=function(j){let nt=D[j];return nt===void 0&&(nt=new Zr,D[j]=nt),nt.getHandSpace()};function R(j){const nt=T.indexOf(j.inputSource);if(nt===-1)return;const yt=D[nt];yt!==void 0&&(yt.update(j.inputSource,j.frame,l||a),yt.dispatchEvent({type:j.type,data:j.inputSource}))}function B(){s.removeEventListener("select",R),s.removeEventListener("selectstart",R),s.removeEventListener("selectend",R),s.removeEventListener("squeeze",R),s.removeEventListener("squeezestart",R),s.removeEventListener("squeezeend",R),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",H);for(let j=0;j<D.length;j++){const nt=T[j];nt!==null&&(T[j]=null,D[j].disconnect(nt))}O=null,q=null,m.reset();for(const j in p)delete p[j];t.setRenderTarget(b),f=null,d=null,h=null,s=null,S=null,Ht.stop(),n.isPresenting=!1,t.setPixelRatio(U),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",R),s.addEventListener("selectstart",R),s.addEventListener("selectend",R),s.addEventListener("squeeze",R),s.addEventListener("squeezestart",R),s.addEventListener("squeezeend",R),s.addEventListener("end",B),s.addEventListener("inputsourceschange",H),y.xrCompatible!==!0&&await e.makeXRCompatible(),U=t.getPixelRatio(),t.getSize(L),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,Lt=null,St=null;y.depth&&(St=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=y.stencil?bs:Ms,Lt=y.stencil?vs:li);const Yt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Yt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new hi(d.textureWidth,d.textureHeight,{format:on,type:pn,depthTexture:new Ql(d.textureWidth,d.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const yt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,yt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new hi(f.framebufferWidth,f.framebufferHeight,{format:on,type:pn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ht.setContext(s),Ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(j){for(let nt=0;nt<j.removed.length;nt++){const yt=j.removed[nt],Lt=T.indexOf(yt);Lt>=0&&(T[Lt]=null,D[Lt].disconnect(yt))}for(let nt=0;nt<j.added.length;nt++){const yt=j.added[nt];let Lt=T.indexOf(yt);if(Lt===-1){for(let Yt=0;Yt<D.length;Yt++)if(Yt>=T.length){T.push(yt),Lt=Yt;break}else if(T[Yt]===null){T[Yt]=yt,Lt=Yt;break}if(Lt===-1)break}const St=D[Lt];St&&St.connect(yt)}}const V=new k,$=new k;function et(j,nt,yt){V.setFromMatrixPosition(nt.matrixWorld),$.setFromMatrixPosition(yt.matrixWorld);const Lt=V.distanceTo($),St=nt.projectionMatrix.elements,Yt=yt.projectionMatrix.elements,ee=St[14]/(St[10]-1),Bt=St[14]/(St[10]+1),ct=(St[9]+1)/St[5],C=(St[9]-1)/St[5],rt=(St[8]-1)/St[0],ft=(Yt[8]+1)/Yt[0],xt=ee*rt,ut=ee*ft,Tt=Lt/(-rt+ft),mt=Tt*-rt;if(nt.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(mt),j.translateZ(Tt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),St[10]===-1)j.projectionMatrix.copy(nt.projectionMatrix),j.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{const wt=ee+Tt,v=Bt+Tt,x=xt-mt,I=ut+(Lt-mt),N=ct*Bt/v*wt,W=C*Bt/v*wt;j.projectionMatrix.makePerspective(x,I,N,W,wt,v),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function bt(j,nt){nt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(nt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let nt=j.near,yt=j.far;m.texture!==null&&(m.depthNear>0&&(nt=m.depthNear),m.depthFar>0&&(yt=m.depthFar)),P.near=M.near=E.near=nt,P.far=M.far=E.far=yt,(O!==P.near||q!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),O=P.near,q=P.far),P.layers.mask=j.layers.mask|6,E.layers.mask=P.layers.mask&3,M.layers.mask=P.layers.mask&5;const Lt=j.parent,St=P.cameras;bt(P,Lt);for(let Yt=0;Yt<St.length;Yt++)bt(St[Yt],Lt);St.length===2?et(P,E,M):P.projectionMatrix.copy(E.projectionMatrix),Ot(j,P,Lt)};function Ot(j,nt,yt){yt===null?j.matrix.copy(nt.matrixWorld):(j.matrix.copy(yt.matrixWorld),j.matrix.invert(),j.matrix.multiply(nt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(nt.projectionMatrix),j.projectionMatrixInverse.copy(nt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Ss*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(j){c=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(j){return p[j]};let Ft=null;function zt(j,nt){if(u=nt.getViewerPose(l||a),g=nt,u!==null){const yt=u.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let Lt=!1;yt.length!==P.cameras.length&&(P.cameras.length=0,Lt=!0);for(let Bt=0;Bt<yt.length;Bt++){const ct=yt[Bt];let C=null;if(f!==null)C=f.getViewport(ct);else{const ft=h.getViewSubImage(d,ct);C=ft.viewport,Bt===0&&(t.setRenderTargetTextures(S,ft.colorTexture,ft.depthStencilTexture),t.setRenderTarget(S))}let rt=w[Bt];rt===void 0&&(rt=new Je,rt.layers.enable(Bt),rt.viewport=new Me,w[Bt]=rt),rt.matrix.fromArray(ct.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(ct.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(C.x,C.y,C.width,C.height),Bt===0&&(P.matrix.copy(rt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Lt===!0&&P.cameras.push(rt)}const St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();const Bt=h.getDepthInformation(yt[0]);Bt&&Bt.isValid&&Bt.texture&&m.init(Bt,s.renderState)}if(St&&St.includes("camera-access")&&_){t.state.unbindTexture(),h=n.getBinding();for(let Bt=0;Bt<yt.length;Bt++){const ct=yt[Bt].camera;if(ct){let C=p[ct];C||(C=new th,p[ct]=C);const rt=h.getCameraImage(ct);C.sourceTexture=rt}}}}for(let yt=0;yt<D.length;yt++){const Lt=T[yt],St=D[yt];Lt!==null&&St!==void 0&&St.update(Lt,nt,l||a)}Ft&&Ft(j,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),g=null}const Ht=new dh;Ht.setAnimationLoop(zt),this.setAnimationLoop=function(j){Ft=j},this.dispose=function(){}}}const Jn=new en,Bx=new he;function zx(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Zl(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,b,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,y,b):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ne&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ne&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=t.get(p),b=y.envMap,S=y.envMapRotation;b&&(m.envMap.value=b,Jn.copy(S),Jn.x*=-1,Jn.y*=-1,Jn.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Jn.y*=-1,Jn.z*=-1),m.envMapRotation.value.setFromMatrix4(Bx.makeRotationFromEuler(Jn)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=b*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ne&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function kx(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,b){const S=b.program;n.uniformBlockBinding(y,S)}function l(y,b){let S=s[y.id];S===void 0&&(g(y),S=u(y),s[y.id]=S,y.addEventListener("dispose",m));const D=b.program;n.updateUBOMapping(y,D);const T=t.render.frame;r[y.id]!==T&&(d(y),r[y.id]=T)}function u(y){const b=h();y.__bindingPointIndex=b;const S=i.createBuffer(),D=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,D,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,S),S}function h(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return ve("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const b=s[y.id],S=y.uniforms,D=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let T=0,L=S.length;T<L;T++){const U=Array.isArray(S[T])?S[T]:[S[T]];for(let E=0,M=U.length;E<M;E++){const w=U[E];if(f(w,T,E,D)===!0){const P=w.__offset,O=Array.isArray(w.value)?w.value:[w.value];let q=0;for(let R=0;R<O.length;R++){const B=O[R],H=_(B);typeof B=="number"||typeof B=="boolean"?(w.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,P+q,w.__data)):B.isMatrix3?(w.__data[0]=B.elements[0],w.__data[1]=B.elements[1],w.__data[2]=B.elements[2],w.__data[3]=0,w.__data[4]=B.elements[3],w.__data[5]=B.elements[4],w.__data[6]=B.elements[5],w.__data[7]=0,w.__data[8]=B.elements[6],w.__data[9]=B.elements[7],w.__data[10]=B.elements[8],w.__data[11]=0):(B.toArray(w.__data,q),q+=H.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,b,S,D){const T=y.value,L=b+"_"+S;if(D[L]===void 0)return typeof T=="number"||typeof T=="boolean"?D[L]=T:D[L]=T.clone(),!0;{const U=D[L];if(typeof T=="number"||typeof T=="boolean"){if(U!==T)return D[L]=T,!0}else if(U.equals(T)===!1)return U.copy(T),!0}return!1}function g(y){const b=y.uniforms;let S=0;const D=16;for(let L=0,U=b.length;L<U;L++){const E=Array.isArray(b[L])?b[L]:[b[L]];for(let M=0,w=E.length;M<w;M++){const P=E[M],O=Array.isArray(P.value)?P.value:[P.value];for(let q=0,R=O.length;q<R;q++){const B=O[q],H=_(B),V=S%D,$=V%H.boundary,et=V+$;S+=$,et!==0&&D-et<H.storage&&(S+=D-et),P.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=S,S+=H.storage}}}const T=S%D;return T>0&&(S+=D-T),y.__size=S,y.__cache={},this}function _(y){const b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):qt("WebGLRenderer: Unsupported uniform value type.",y),b}function m(y){const b=y.target;b.removeEventListener("dispose",m);const S=a.indexOf(b.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(const y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}const Vx=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]);let bn=null;function Gx(){return bn===null&&(bn=new Io(Vx,32,32,Eo,ji),bn.minFilter=Ge,bn.magFilter=Ge,bn.wrapS=En,bn.wrapT=En,bn.generateMipmaps=!1,bn.needsUpdate=!0),bn}class Hx{constructor(t={}){const{canvas:e=Eu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=new Set([To,wo,So]),_=new Set([pn,li,_s,vs,Mo,bo]),m=new Uint32Array(4),p=new Int32Array(4);let y=null,b=null;const S=[],D=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let L=!1;this._outputColorSpace=ze;let U=0,E=0,M=null,w=-1,P=null;const O=new Me,q=new Me;let R=null;const B=new Vt(0);let H=0,V=e.width,$=e.height,et=1,bt=null,Ot=null;const Ft=new Me(0,0,V,$),zt=new Me(0,0,V,$);let Ht=!1;const j=new Uo;let nt=!1,yt=!1;const Lt=new he,St=new k,Yt=new Me,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Bt=!1;function ct(){return M===null?et:1}let C=n;function rt(A,X){return e.getContext(A,X)}try{const A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${go}`),e.addEventListener("webglcontextlost",pt,!1),e.addEventListener("webglcontextrestored",at,!1),e.addEventListener("webglcontextcreationerror",It,!1),C===null){const X="webgl2";if(C=rt(X,A),C===null)throw rt(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw A("WebGLRenderer: "+A.message),A}let ft,xt,ut,Tt,mt,wt,v,x,I,N,W,z,ot,G,J,st,tt,ht,Nt,Dt,Q,Rt,F,dt;function gt(){ft=new jp(C),ft.init(),Rt=new Ix(C,ft),xt=new Gp(C,ft,t,Rt),ut=new Lx(C,ft),xt.reversedDepthBuffer&&d&&ut.buffers.depth.setReversed(!0),Tt=new tm(C),mt=new _x,wt=new Dx(C,ft,ut,mt,xt,Rt,Tt),v=new Wp(T),x=new Zp(T),I=new sd(C),F=new kp(C,I),N=new Jp(C,I,Tt,F),W=new nm(C,N,I,Tt),Nt=new em(C,xt,wt),st=new Hp(mt),z=new gx(T,v,x,ft,xt,F,st),ot=new zx(T,mt),G=new Mx,J=new Tx(ft),ht=new zp(T,v,x,ut,W,f,c),tt=new Cx(T,W,xt),dt=new kx(C,Tt,xt,ut),Dt=new Vp(C,ft,Tt),Q=new Qp(C,ft,Tt),Tt.programs=z.programs,T.capabilities=xt,T.extensions=ft,T.properties=mt,T.renderLists=G,T.shadowMap=tt,T.state=ut,T.info=Tt}gt();const vt=new Ox(T,C);this.xr=vt,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const A=ft.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ft.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(A){A!==void 0&&(et=A,this.setSize(V,$,!1))},this.getSize=function(A){return A.set(V,$)},this.setSize=function(A,X,K=!0){if(vt.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}V=A,$=X,e.width=Math.floor(A*et),e.height=Math.floor(X*et),K===!0&&(e.style.width=A+"px",e.style.height=X+"px"),this.setViewport(0,0,A,X)},this.getDrawingBufferSize=function(A){return A.set(V*et,$*et).floor()},this.setDrawingBufferSize=function(A,X,K){V=A,$=X,et=K,e.width=Math.floor(A*K),e.height=Math.floor(X*K),this.setViewport(0,0,A,X)},this.getCurrentViewport=function(A){return A.copy(O)},this.getViewport=function(A){return A.copy(Ft)},this.setViewport=function(A,X,K,Z){A.isVector4?Ft.set(A.x,A.y,A.z,A.w):Ft.set(A,X,K,Z),ut.viewport(O.copy(Ft).multiplyScalar(et).round())},this.getScissor=function(A){return A.copy(zt)},this.setScissor=function(A,X,K,Z){A.isVector4?zt.set(A.x,A.y,A.z,A.w):zt.set(A,X,K,Z),ut.scissor(q.copy(zt).multiplyScalar(et).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(A){ut.setScissorTest(Ht=A)},this.setOpaqueSort=function(A){bt=A},this.setTransparentSort=function(A){Ot=A},this.getClearColor=function(A){return A.copy(ht.getClearColor())},this.setClearColor=function(){ht.setClearColor(...arguments)},this.getClearAlpha=function(){return ht.getClearAlpha()},this.setClearAlpha=function(){ht.setClearAlpha(...arguments)},this.clear=function(A=!0,X=!0,K=!0){let Z=0;if(A){let Y=!1;if(M!==null){const _t=M.texture.format;Y=g.has(_t)}if(Y){const _t=M.texture.type,At=_.has(_t),Ut=ht.getClearColor(),Pt=ht.getClearAlpha(),Wt=Ut.r,Xt=Ut.g,kt=Ut.b;At?(m[0]=Wt,m[1]=Xt,m[2]=kt,m[3]=Pt,C.clearBufferuiv(C.COLOR,0,m)):(p[0]=Wt,p[1]=Xt,p[2]=kt,p[3]=Pt,C.clearBufferiv(C.COLOR,0,p))}else Z|=C.COLOR_BUFFER_BIT}X&&(Z|=C.DEPTH_BUFFER_BIT),K&&(Z|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",at,!1),e.removeEventListener("webglcontextcreationerror",It,!1),ht.dispose(),G.dispose(),J.dispose(),mt.dispose(),v.dispose(),x.dispose(),W.dispose(),F.dispose(),dt.dispose(),z.dispose(),vt.dispose(),vt.removeEventListener("sessionstart",Ko),vt.removeEventListener("sessionend",Zo),Xn.stop()};function pt(A){A.preventDefault(),lc("WebGLRenderer: Context Lost."),L=!0}function at(){lc("WebGLRenderer: Context Restored."),L=!1;const A=Tt.autoReset,X=tt.enabled,K=tt.autoUpdate,Z=tt.needsUpdate,Y=tt.type;gt(),Tt.autoReset=A,tt.enabled=X,tt.autoUpdate=K,tt.needsUpdate=Z,tt.type=Y}function It(A){ve("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Kt(A){const X=A.target;X.removeEventListener("dispose",Kt),fe(X)}function fe(A){ae(A),mt.remove(A)}function ae(A){const X=mt.get(A).programs;X!==void 0&&(X.forEach(function(K){z.releaseProgram(K)}),A.isShaderMaterial&&z.releaseShaderCache(A))}this.renderBufferDirect=function(A,X,K,Z,Y,_t){X===null&&(X=ee);const At=Y.isMesh&&Y.matrixWorld.determinant()<0,Ut=Dh(A,X,K,Z,Y);ut.setMaterial(Z,At);let Pt=K.index,Wt=1;if(Z.wireframe===!0){if(Pt=N.getWireframeAttribute(K),Pt===void 0)return;Wt=2}const Xt=K.drawRange,kt=K.attributes.position;let te=Xt.start*Wt,oe=(Xt.start+Xt.count)*Wt;_t!==null&&(te=Math.max(te,_t.start*Wt),oe=Math.min(oe,(_t.start+_t.count)*Wt)),Pt!==null?(te=Math.max(te,0),oe=Math.min(oe,Pt.count)):kt!=null&&(te=Math.max(te,0),oe=Math.min(oe,kt.count));const ge=oe-te;if(ge<0||ge===1/0)return;F.setup(Y,Z,Ut,K,Pt);let _e,ue=Dt;if(Pt!==null&&(_e=I.get(Pt),ue=Q,ue.setIndex(_e)),Y.isMesh)Z.wireframe===!0?(ut.setLineWidth(Z.wireframeLinewidth*ct()),ue.setMode(C.LINES)):ue.setMode(C.TRIANGLES);else if(Y.isLine){let Gt=Z.linewidth;Gt===void 0&&(Gt=1),ut.setLineWidth(Gt*ct()),Y.isLineSegments?ue.setMode(C.LINES):Y.isLineLoop?ue.setMode(C.LINE_LOOP):ue.setMode(C.LINE_STRIP)}else Y.isPoints?ue.setMode(C.POINTS):Y.isSprite&&ue.setMode(C.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)ys("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ue.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(ft.get("WEBGL_multi_draw"))ue.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const Gt=Y._multiDrawStarts,de=Y._multiDrawCounts,ne=Y._multiDrawCount,We=Pt?I.get(Pt).bytesPerElement:1,gi=mt.get(Z).currentProgram.getUniforms();for(let Xe=0;Xe<ne;Xe++)gi.setValue(C,"_gl_DrawID",Xe),ue.render(Gt[Xe]/We,de[Xe])}else if(Y.isInstancedMesh)ue.renderInstances(te,ge,Y.count);else if(K.isInstancedBufferGeometry){const Gt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,de=Math.min(K.instanceCount,Gt);ue.renderInstances(te,ge,de)}else ue.render(te,ge)};function cn(A,X,K){A.transparent===!0&&A.side===le&&A.forceSinglePass===!1?(A.side=Ne,A.needsUpdate=!0,Ps(A,X,K),A.side=Gn,A.needsUpdate=!0,Ps(A,X,K),A.side=le):Ps(A,X,K)}this.compile=function(A,X,K=null){K===null&&(K=A),b=J.get(K),b.init(X),D.push(b),K.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),A!==K&&A.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),b.setupLights();const Z=new Set;return A.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const _t=Y.material;if(_t)if(Array.isArray(_t))for(let At=0;At<_t.length;At++){const Ut=_t[At];cn(Ut,K,Y),Z.add(Ut)}else cn(_t,K,Y),Z.add(_t)}),b=D.pop(),Z},this.compileAsync=function(A,X,K=null){const Z=this.compile(A,X,K);return new Promise(Y=>{function _t(){if(Z.forEach(function(At){mt.get(At).currentProgram.isReady()&&Z.delete(At)}),Z.size===0){Y(A);return}setTimeout(_t,10)}ft.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let nn=null;function Lh(A){nn&&nn(A)}function Ko(){Xn.stop()}function Zo(){Xn.start()}const Xn=new dh;Xn.setAnimationLoop(Lh),typeof self<"u"&&Xn.setContext(self),this.setAnimationLoop=function(A){nn=A,vt.setAnimationLoop(A),A===null?Xn.stop():Xn.start()},vt.addEventListener("sessionstart",Ko),vt.addEventListener("sessionend",Zo),this.render=function(A,X){if(X!==void 0&&X.isCamera!==!0){ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(X),X=vt.getCamera()),A.isScene===!0&&A.onBeforeRender(T,A,X,M),b=J.get(A,D.length),b.init(X),D.push(b),Lt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),j.setFromProjectionMatrix(Lt,fn,X.reversedDepth),yt=this.localClippingEnabled,nt=st.init(this.clippingPlanes,yt),y=G.get(A,S.length),y.init(),S.push(y),vt.enabled===!0&&vt.isPresenting===!0){const _t=T.xr.getDepthSensingMesh();_t!==null&&Ar(_t,X,-1/0,T.sortObjects)}Ar(A,X,0,T.sortObjects),y.finish(),T.sortObjects===!0&&y.sort(bt,Ot),Bt=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1,Bt&&ht.addToRenderList(y,A),this.info.render.frame++,nt===!0&&st.beginShadows();const K=b.state.shadowsArray;tt.render(K,A,X),nt===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=y.opaque,Y=y.transmissive;if(b.setupLights(),X.isArrayCamera){const _t=X.cameras;if(Y.length>0)for(let At=0,Ut=_t.length;At<Ut;At++){const Pt=_t[At];Jo(Z,Y,A,Pt)}Bt&&ht.render(A);for(let At=0,Ut=_t.length;At<Ut;At++){const Pt=_t[At];jo(y,A,Pt,Pt.viewport)}}else Y.length>0&&Jo(Z,Y,A,X),Bt&&ht.render(A),jo(y,A,X);M!==null&&E===0&&(wt.updateMultisampleRenderTarget(M),wt.updateRenderTargetMipmap(M)),A.isScene===!0&&A.onAfterRender(T,A,X),F.resetDefaultState(),w=-1,P=null,D.pop(),D.length>0?(b=D[D.length-1],nt===!0&&st.setGlobalState(T.clippingPlanes,b.state.camera)):b=null,S.pop(),S.length>0?y=S[S.length-1]:y=null};function Ar(A,X,K,Z){if(A.visible===!1)return;if(A.layers.test(X.layers)){if(A.isGroup)K=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(X);else if(A.isLight)b.pushLight(A),A.castShadow&&b.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||j.intersectsSprite(A)){Z&&Yt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Lt);const At=W.update(A),Ut=A.material;Ut.visible&&y.push(A,At,Ut,K,Yt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||j.intersectsObject(A))){const At=W.update(A),Ut=A.material;if(Z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Yt.copy(A.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Yt.copy(At.boundingSphere.center)),Yt.applyMatrix4(A.matrixWorld).applyMatrix4(Lt)),Array.isArray(Ut)){const Pt=At.groups;for(let Wt=0,Xt=Pt.length;Wt<Xt;Wt++){const kt=Pt[Wt],te=Ut[kt.materialIndex];te&&te.visible&&y.push(A,At,te,K,Yt.z,kt)}}else Ut.visible&&y.push(A,At,Ut,K,Yt.z,null)}}const _t=A.children;for(let At=0,Ut=_t.length;At<Ut;At++)Ar(_t[At],X,K,Z)}function jo(A,X,K,Z){const{opaque:Y,transmissive:_t,transparent:At}=A;b.setupLightsView(K),nt===!0&&st.setGlobalState(T.clippingPlanes,K),Z&&ut.viewport(O.copy(Z)),Y.length>0&&Cs(Y,X,K),_t.length>0&&Cs(_t,X,K),At.length>0&&Cs(At,X,K),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function Jo(A,X,K,Z){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;b.state.transmissionRenderTarget[Z.id]===void 0&&(b.state.transmissionRenderTarget[Z.id]=new hi(1,1,{generateMipmaps:!0,type:ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float")?ji:pn,minFilter:oi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));const _t=b.state.transmissionRenderTarget[Z.id],At=Z.viewport||O;_t.setSize(At.z*T.transmissionResolutionScale,At.w*T.transmissionResolutionScale);const Ut=T.getRenderTarget(),Pt=T.getActiveCubeFace(),Wt=T.getActiveMipmapLevel();T.setRenderTarget(_t),T.getClearColor(B),H=T.getClearAlpha(),H<1&&T.setClearColor(16777215,.5),T.clear(),Bt&&ht.render(K);const Xt=T.toneMapping;T.toneMapping=kn;const kt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),b.setupLightsView(Z),nt===!0&&st.setGlobalState(T.clippingPlanes,Z),Cs(A,K,Z),wt.updateMultisampleRenderTarget(_t),wt.updateRenderTargetMipmap(_t),ft.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let oe=0,ge=X.length;oe<ge;oe++){const _e=X[oe],{object:ue,geometry:Gt,material:de,group:ne}=_e;if(de.side===le&&ue.layers.test(Z.layers)){const We=de.side;de.side=Ne,de.needsUpdate=!0,Qo(ue,K,Z,Gt,de,ne),de.side=We,de.needsUpdate=!0,te=!0}}te===!0&&(wt.updateMultisampleRenderTarget(_t),wt.updateRenderTargetMipmap(_t))}T.setRenderTarget(Ut,Pt,Wt),T.setClearColor(B,H),kt!==void 0&&(Z.viewport=kt),T.toneMapping=Xt}function Cs(A,X,K){const Z=X.isScene===!0?X.overrideMaterial:null;for(let Y=0,_t=A.length;Y<_t;Y++){const At=A[Y],{object:Ut,geometry:Pt,group:Wt}=At;let Xt=At.material;Xt.allowOverride===!0&&Z!==null&&(Xt=Z),Ut.layers.test(K.layers)&&Qo(Ut,X,K,Pt,Xt,Wt)}}function Qo(A,X,K,Z,Y,_t){A.onBeforeRender(T,X,K,Z,Y,_t),A.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Y.onBeforeRender(T,X,K,Z,A,_t),Y.transparent===!0&&Y.side===le&&Y.forceSinglePass===!1?(Y.side=Ne,Y.needsUpdate=!0,T.renderBufferDirect(K,X,Z,Y,A,_t),Y.side=Gn,Y.needsUpdate=!0,T.renderBufferDirect(K,X,Z,Y,A,_t),Y.side=le):T.renderBufferDirect(K,X,Z,Y,A,_t),A.onAfterRender(T,X,K,Z,Y,_t)}function Ps(A,X,K){X.isScene!==!0&&(X=ee);const Z=mt.get(A),Y=b.state.lights,_t=b.state.shadowsArray,At=Y.state.version,Ut=z.getParameters(A,Y.state,_t,X,K),Pt=z.getProgramCacheKey(Ut);let Wt=Z.programs;Z.environment=A.isMeshStandardMaterial?X.environment:null,Z.fog=X.fog,Z.envMap=(A.isMeshStandardMaterial?x:v).get(A.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&A.envMap===null?X.environmentRotation:A.envMapRotation,Wt===void 0&&(A.addEventListener("dispose",Kt),Wt=new Map,Z.programs=Wt);let Xt=Wt.get(Pt);if(Xt!==void 0){if(Z.currentProgram===Xt&&Z.lightsStateVersion===At)return ec(A,Ut),Xt}else Ut.uniforms=z.getUniforms(A),A.onBeforeCompile(Ut,T),Xt=z.acquireProgram(Ut,Pt),Wt.set(Pt,Xt),Z.uniforms=Ut.uniforms;const kt=Z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(kt.clippingPlanes=st.uniform),ec(A,Ut),Z.needsLights=Uh(A),Z.lightsStateVersion=At,Z.needsLights&&(kt.ambientLightColor.value=Y.state.ambient,kt.lightProbe.value=Y.state.probe,kt.directionalLights.value=Y.state.directional,kt.directionalLightShadows.value=Y.state.directionalShadow,kt.spotLights.value=Y.state.spot,kt.spotLightShadows.value=Y.state.spotShadow,kt.rectAreaLights.value=Y.state.rectArea,kt.ltc_1.value=Y.state.rectAreaLTC1,kt.ltc_2.value=Y.state.rectAreaLTC2,kt.pointLights.value=Y.state.point,kt.pointLightShadows.value=Y.state.pointShadow,kt.hemisphereLights.value=Y.state.hemi,kt.directionalShadowMap.value=Y.state.directionalShadowMap,kt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,kt.spotShadowMap.value=Y.state.spotShadowMap,kt.spotLightMatrix.value=Y.state.spotLightMatrix,kt.spotLightMap.value=Y.state.spotLightMap,kt.pointShadowMap.value=Y.state.pointShadowMap,kt.pointShadowMatrix.value=Y.state.pointShadowMatrix),Z.currentProgram=Xt,Z.uniformsList=null,Xt}function tc(A){if(A.uniformsList===null){const X=A.currentProgram.getUniforms();A.uniformsList=dr.seqWithValue(X.seq,A.uniforms)}return A.uniformsList}function ec(A,X){const K=mt.get(A);K.outputColorSpace=X.outputColorSpace,K.batching=X.batching,K.batchingColor=X.batchingColor,K.instancing=X.instancing,K.instancingColor=X.instancingColor,K.instancingMorph=X.instancingMorph,K.skinning=X.skinning,K.morphTargets=X.morphTargets,K.morphNormals=X.morphNormals,K.morphColors=X.morphColors,K.morphTargetsCount=X.morphTargetsCount,K.numClippingPlanes=X.numClippingPlanes,K.numIntersection=X.numClipIntersection,K.vertexAlphas=X.vertexAlphas,K.vertexTangents=X.vertexTangents,K.toneMapping=X.toneMapping}function Dh(A,X,K,Z,Y){X.isScene!==!0&&(X=ee),wt.resetTextureUnits();const _t=X.fog,At=Z.isMeshStandardMaterial?X.environment:null,Ut=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:$i,Pt=(Z.isMeshStandardMaterial?x:v).get(Z.envMap||At),Wt=Z.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Xt=!!K.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),kt=!!K.morphAttributes.position,te=!!K.morphAttributes.normal,oe=!!K.morphAttributes.color;let ge=kn;Z.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(ge=T.toneMapping);const _e=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ue=_e!==void 0?_e.length:0,Gt=mt.get(Z),de=b.state.lights;if(nt===!0&&(yt===!0||A!==P)){const Fe=A===P&&Z.id===w;st.setState(Z,A,Fe)}let ne=!1;Z.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==de.state.version||Gt.outputColorSpace!==Ut||Y.isBatchedMesh&&Gt.batching===!1||!Y.isBatchedMesh&&Gt.batching===!0||Y.isBatchedMesh&&Gt.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Gt.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Gt.instancing===!1||!Y.isInstancedMesh&&Gt.instancing===!0||Y.isSkinnedMesh&&Gt.skinning===!1||!Y.isSkinnedMesh&&Gt.skinning===!0||Y.isInstancedMesh&&Gt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Gt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Gt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Gt.instancingMorph===!1&&Y.morphTexture!==null||Gt.envMap!==Pt||Z.fog===!0&&Gt.fog!==_t||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==st.numPlanes||Gt.numIntersection!==st.numIntersection)||Gt.vertexAlphas!==Wt||Gt.vertexTangents!==Xt||Gt.morphTargets!==kt||Gt.morphNormals!==te||Gt.morphColors!==oe||Gt.toneMapping!==ge||Gt.morphTargetsCount!==ue)&&(ne=!0):(ne=!0,Gt.__version=Z.version);let We=Gt.currentProgram;ne===!0&&(We=Ps(Z,X,Y));let gi=!1,Xe=!1,es=!1;const pe=We.getUniforms(),ke=Gt.uniforms;if(ut.useProgram(We.program)&&(gi=!0,Xe=!0,es=!0),Z.id!==w&&(w=Z.id,Xe=!0),gi||P!==A){ut.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),pe.setValue(C,"projectionMatrix",A.projectionMatrix),pe.setValue(C,"viewMatrix",A.matrixWorldInverse);const Ve=pe.map.cameraPosition;Ve!==void 0&&Ve.setValue(C,St.setFromMatrixPosition(A.matrixWorld)),xt.logarithmicDepthBuffer&&pe.setValue(C,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&pe.setValue(C,"isOrthographic",A.isOrthographicCamera===!0),P!==A&&(P=A,Xe=!0,es=!0)}if(Y.isSkinnedMesh){pe.setOptional(C,Y,"bindMatrix"),pe.setOptional(C,Y,"bindMatrixInverse");const Fe=Y.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),pe.setValue(C,"boneTexture",Fe.boneTexture,wt))}Y.isBatchedMesh&&(pe.setOptional(C,Y,"batchingTexture"),pe.setValue(C,"batchingTexture",Y._matricesTexture,wt),pe.setOptional(C,Y,"batchingIdTexture"),pe.setValue(C,"batchingIdTexture",Y._indirectTexture,wt),pe.setOptional(C,Y,"batchingColorTexture"),Y._colorsTexture!==null&&pe.setValue(C,"batchingColorTexture",Y._colorsTexture,wt));const Ze=K.morphAttributes;if((Ze.position!==void 0||Ze.normal!==void 0||Ze.color!==void 0)&&Nt.update(Y,K,We),(Xe||Gt.receiveShadow!==Y.receiveShadow)&&(Gt.receiveShadow=Y.receiveShadow,pe.setValue(C,"receiveShadow",Y.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(ke.envMap.value=Pt,ke.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&X.environment!==null&&(ke.envMapIntensity.value=X.environmentIntensity),ke.dfgLUT!==void 0&&(ke.dfgLUT.value=Gx()),Xe&&(pe.setValue(C,"toneMappingExposure",T.toneMappingExposure),Gt.needsLights&&Ih(ke,es),_t&&Z.fog===!0&&ot.refreshFogUniforms(ke,_t),ot.refreshMaterialUniforms(ke,Z,et,$,b.state.transmissionRenderTarget[A.id]),dr.upload(C,tc(Gt),ke,wt)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(dr.upload(C,tc(Gt),ke,wt),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&pe.setValue(C,"center",Y.center),pe.setValue(C,"modelViewMatrix",Y.modelViewMatrix),pe.setValue(C,"normalMatrix",Y.normalMatrix),pe.setValue(C,"modelMatrix",Y.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const Fe=Z.uniformsGroups;for(let Ve=0,Rr=Fe.length;Ve<Rr;Ve++){const qn=Fe[Ve];dt.update(qn,We),dt.bind(qn,We)}}return We}function Ih(A,X){A.ambientLightColor.needsUpdate=X,A.lightProbe.needsUpdate=X,A.directionalLights.needsUpdate=X,A.directionalLightShadows.needsUpdate=X,A.pointLights.needsUpdate=X,A.pointLightShadows.needsUpdate=X,A.spotLights.needsUpdate=X,A.spotLightShadows.needsUpdate=X,A.rectAreaLights.needsUpdate=X,A.hemisphereLights.needsUpdate=X}function Uh(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(A,X,K){const Z=mt.get(A);Z.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),mt.get(A.texture).__webglTexture=X,mt.get(A.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:K,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,X){const K=mt.get(A);K.__webglFramebuffer=X,K.__useDefaultFramebuffer=X===void 0};const Nh=C.createFramebuffer();this.setRenderTarget=function(A,X=0,K=0){M=A,U=X,E=K;let Z=!0,Y=null,_t=!1,At=!1;if(A){const Pt=mt.get(A);if(Pt.__useDefaultFramebuffer!==void 0)ut.bindFramebuffer(C.FRAMEBUFFER,null),Z=!1;else if(Pt.__webglFramebuffer===void 0)wt.setupRenderTarget(A);else if(Pt.__hasExternalTextures)wt.rebindTextures(A,mt.get(A.texture).__webglTexture,mt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const kt=A.depthTexture;if(Pt.__boundDepthTexture!==kt){if(kt!==null&&mt.has(kt)&&(A.width!==kt.image.width||A.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");wt.setupDepthRenderbuffer(A)}}const Wt=A.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(At=!0);const Xt=mt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Xt[X])?Y=Xt[X][K]:Y=Xt[X],_t=!0):A.samples>0&&wt.useMultisampledRTT(A)===!1?Y=mt.get(A).__webglMultisampledFramebuffer:Array.isArray(Xt)?Y=Xt[K]:Y=Xt,O.copy(A.viewport),q.copy(A.scissor),R=A.scissorTest}else O.copy(Ft).multiplyScalar(et).floor(),q.copy(zt).multiplyScalar(et).floor(),R=Ht;if(K!==0&&(Y=Nh),ut.bindFramebuffer(C.FRAMEBUFFER,Y)&&Z&&ut.drawBuffers(A,Y),ut.viewport(O),ut.scissor(q),ut.setScissorTest(R),_t){const Pt=mt.get(A.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+X,Pt.__webglTexture,K)}else if(At){const Pt=X;for(let Wt=0;Wt<A.textures.length;Wt++){const Xt=mt.get(A.textures[Wt]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Wt,Xt.__webglTexture,K,Pt)}}else if(A!==null&&K!==0){const Pt=mt.get(A.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Pt.__webglTexture,K)}w=-1},this.readRenderTargetPixels=function(A,X,K,Z,Y,_t,At,Ut=0){if(!(A&&A.isWebGLRenderTarget)){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=mt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&At!==void 0&&(Pt=Pt[At]),Pt){ut.bindFramebuffer(C.FRAMEBUFFER,Pt);try{const Wt=A.textures[Ut],Xt=Wt.format,kt=Wt.type;if(!xt.textureFormatReadable(Xt)){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xt.textureTypeReadable(kt)){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=A.width-Z&&K>=0&&K<=A.height-Y&&(A.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ut),C.readPixels(X,K,Z,Y,Rt.convert(Xt),Rt.convert(kt),_t))}finally{const Wt=M!==null?mt.get(M).__webglFramebuffer:null;ut.bindFramebuffer(C.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(A,X,K,Z,Y,_t,At,Ut=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=mt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&At!==void 0&&(Pt=Pt[At]),Pt)if(X>=0&&X<=A.width-Z&&K>=0&&K<=A.height-Y){ut.bindFramebuffer(C.FRAMEBUFFER,Pt);const Wt=A.textures[Ut],Xt=Wt.format,kt=Wt.type;if(!xt.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xt.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const te=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,te),C.bufferData(C.PIXEL_PACK_BUFFER,_t.byteLength,C.STREAM_READ),A.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ut),C.readPixels(X,K,Z,Y,Rt.convert(Xt),Rt.convert(kt),0);const oe=M!==null?mt.get(M).__webglFramebuffer:null;ut.bindFramebuffer(C.FRAMEBUFFER,oe);const ge=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await wu(C,ge,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,te),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,_t),C.deleteBuffer(te),C.deleteSync(ge),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,X=null,K=0){const Z=Math.pow(2,-K),Y=Math.floor(A.image.width*Z),_t=Math.floor(A.image.height*Z),At=X!==null?X.x:0,Ut=X!==null?X.y:0;wt.setTexture2D(A,0),C.copyTexSubImage2D(C.TEXTURE_2D,K,0,0,At,Ut,Y,_t),ut.unbindTexture()};const Fh=C.createFramebuffer(),Oh=C.createFramebuffer();this.copyTextureToTexture=function(A,X,K=null,Z=null,Y=0,_t=null){_t===null&&(Y!==0?(ys("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_t=Y,Y=0):_t=0);let At,Ut,Pt,Wt,Xt,kt,te,oe,ge;const _e=A.isCompressedTexture?A.mipmaps[_t]:A.image;if(K!==null)At=K.max.x-K.min.x,Ut=K.max.y-K.min.y,Pt=K.isBox3?K.max.z-K.min.z:1,Wt=K.min.x,Xt=K.min.y,kt=K.isBox3?K.min.z:0;else{const Ze=Math.pow(2,-Y);At=Math.floor(_e.width*Ze),Ut=Math.floor(_e.height*Ze),A.isDataArrayTexture?Pt=_e.depth:A.isData3DTexture?Pt=Math.floor(_e.depth*Ze):Pt=1,Wt=0,Xt=0,kt=0}Z!==null?(te=Z.x,oe=Z.y,ge=Z.z):(te=0,oe=0,ge=0);const ue=Rt.convert(X.format),Gt=Rt.convert(X.type);let de;X.isData3DTexture?(wt.setTexture3D(X,0),de=C.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(wt.setTexture2DArray(X,0),de=C.TEXTURE_2D_ARRAY):(wt.setTexture2D(X,0),de=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,X.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,X.unpackAlignment);const ne=C.getParameter(C.UNPACK_ROW_LENGTH),We=C.getParameter(C.UNPACK_IMAGE_HEIGHT),gi=C.getParameter(C.UNPACK_SKIP_PIXELS),Xe=C.getParameter(C.UNPACK_SKIP_ROWS),es=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,_e.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,_e.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Wt),C.pixelStorei(C.UNPACK_SKIP_ROWS,Xt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,kt);const pe=A.isDataArrayTexture||A.isData3DTexture,ke=X.isDataArrayTexture||X.isData3DTexture;if(A.isDepthTexture){const Ze=mt.get(A),Fe=mt.get(X),Ve=mt.get(Ze.__renderTarget),Rr=mt.get(Fe.__renderTarget);ut.bindFramebuffer(C.READ_FRAMEBUFFER,Ve.__webglFramebuffer),ut.bindFramebuffer(C.DRAW_FRAMEBUFFER,Rr.__webglFramebuffer);for(let qn=0;qn<Pt;qn++)pe&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,mt.get(A).__webglTexture,Y,kt+qn),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,mt.get(X).__webglTexture,_t,ge+qn)),C.blitFramebuffer(Wt,Xt,At,Ut,te,oe,At,Ut,C.DEPTH_BUFFER_BIT,C.NEAREST);ut.bindFramebuffer(C.READ_FRAMEBUFFER,null),ut.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(Y!==0||A.isRenderTargetTexture||mt.has(A)){const Ze=mt.get(A),Fe=mt.get(X);ut.bindFramebuffer(C.READ_FRAMEBUFFER,Fh),ut.bindFramebuffer(C.DRAW_FRAMEBUFFER,Oh);for(let Ve=0;Ve<Pt;Ve++)pe?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ze.__webglTexture,Y,kt+Ve):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ze.__webglTexture,Y),ke?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Fe.__webglTexture,_t,ge+Ve):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Fe.__webglTexture,_t),Y!==0?C.blitFramebuffer(Wt,Xt,At,Ut,te,oe,At,Ut,C.COLOR_BUFFER_BIT,C.NEAREST):ke?C.copyTexSubImage3D(de,_t,te,oe,ge+Ve,Wt,Xt,At,Ut):C.copyTexSubImage2D(de,_t,te,oe,Wt,Xt,At,Ut);ut.bindFramebuffer(C.READ_FRAMEBUFFER,null),ut.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else ke?A.isDataTexture||A.isData3DTexture?C.texSubImage3D(de,_t,te,oe,ge,At,Ut,Pt,ue,Gt,_e.data):X.isCompressedArrayTexture?C.compressedTexSubImage3D(de,_t,te,oe,ge,At,Ut,Pt,ue,_e.data):C.texSubImage3D(de,_t,te,oe,ge,At,Ut,Pt,ue,Gt,_e):A.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,_t,te,oe,At,Ut,ue,Gt,_e.data):A.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,_t,te,oe,_e.width,_e.height,ue,_e.data):C.texSubImage2D(C.TEXTURE_2D,_t,te,oe,At,Ut,ue,Gt,_e);C.pixelStorei(C.UNPACK_ROW_LENGTH,ne),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,We),C.pixelStorei(C.UNPACK_SKIP_PIXELS,gi),C.pixelStorei(C.UNPACK_SKIP_ROWS,Xe),C.pixelStorei(C.UNPACK_SKIP_IMAGES,es),_t===0&&X.generateMipmaps&&C.generateMipmap(de),ut.unbindTexture()},this.initRenderTarget=function(A){mt.get(A).__webglFramebuffer===void 0&&wt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?wt.setTextureCube(A,0):A.isData3DTexture?wt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?wt.setTexture2DArray(A,0):wt.setTexture2D(A,0),ut.unbindTexture()},this.resetState=function(){U=0,E=0,M=null,ut.reset(),F.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}}function Ii(...i){return i.map(([t,e,n],s)=>({start:t,name:e,width:n,end:i[s+1]?.[0]??1}))}const Wi=[{id:"sahil",name:"Fener Sahili",surface:"Asfalt",color:"#168e9b",description:"Rıhtımdan fener burnuna uzanan geniş ve hızlı virajlar.",waypoints:[[0,4,0],[0,4,78],[20,5,143],[78,8,187],[147,13,176],[199,18,118],[241,15,77],[239,11,24],[191,8,-8],[121,5,-22],[83,4,-66],[39,4,-90],[3,4,-61],[0,4,-28]],sectors:Ii([0,"Rıhtım",19],[.19,"Sahil Yolu",18],[.39,"Fener Burnu",16.8],[.61,"Balıkçı Koyu",17.6],[.83,"Mendirek",18.4]),charges:[.43,.77]},{id:"orman",name:"Kereste Ormanı",surface:"Ahşap",color:"#568153",description:"Tomruk iskelesinden geç. Yüksek ahşap köprüde çizgini koru.",waypoints:[[0,6,0],[1,6,62],[-25,8,114],[-70,11,151],[-123,17,141],[-157,21,92],[-145,23,41],[-158,20,-9],[-210,14,-45],[-235,9,-101],[-201,7,-148],[-128,6,-148],[-78,7,-113],[-27,7,-84],[-2,6,-45]],sectors:Ii([0,"Tomruk İskelesi",17.6],[.18,"Orman Sırtı",16.6],[.37,"Yüksek Köprü",15.9],[.59,"Testere Bendi",16.4],[.82,"Kereste Deposu",17.2]),charges:[.28,.72]},{id:"kanyon",name:"Kızıl Kanyon",surface:"Sıkıştırılmış toprak",color:"#c45d37",description:"Dar boğazı çık, masa kayasının çevresindeki çift virajı dön.",waypoints:[[0,6,0],[0,8,77],[32,11,129],[86,16,145],[144,24,128],[190,27,163],[233,31,198],[283,33,183],[303,29,131],[278,24,75],[217,17,47],[177,12,21],[178,9,-31],[143,7,-77],[85,5,-96],[25,5,-82],[1,6,-43]],sectors:Ii([0,"Kuru Dere",18.6],[.19,"Dar Boğaz",16.3],[.37,"Masa Kayası",17.4],[.58,"Kızıl Yamaç",17.9],[.81,"Dere Yatağı",18.6]),charges:[.31,.68]},{id:"kar",name:"Çamlı Geçit",surface:"Karlı asfalt",color:"#5893ba",description:"Kar sınırına tırman. İnişteki iki uzun firketeye erken frenle.",waypoints:[[0,9,0],[0,12,67],[-23,17,124],[-76,22,137],[-137,28,105],[-191,34,105],[-220,38,146],[-258,42,176],[-303,39,156],[-317,34,107],[-286,28,49],[-231,22,19],[-164,20,27],[-119,16,5],[-121,13,-44],[-96,10,-89],[-48,8,-97],[-9,8,-67],[0,8,-28]],sectors:Ii([0,"Kayak İstasyonu",18],[.18,"Çam Sınırı",16.1],[.38,"Zirve Firkete",16.5],[.61,"Dağ Evleri",17.2],[.82,"Vadi İnişi",18.1]),charges:[.24,.71]},{id:"bag",name:"Bağ Yolu",surface:"Köy asfaltı",color:"#9669a4",description:"Taş evlerin arasından geçip bağ teraslarındaki S virajına gir.",waypoints:[[0,5,0],[0,6,57],[29,8,103],[86,11,107],[121,15,143],[157,19,183],[216,22,177],[244,19,128],[232,14,76],[199,11,21],[223,8,-22],[218,7,-71],[171,8,-95],[119,9,-81],[69,8,-105],[20,6,-91],[0,5,-47]],sectors:Ii([0,"Köy Meydanı",17.7],[.18,"Taş Duvar",16.1],[.35,"Bağ Terasları",16.7],[.59,"Zeytinlik",17.3],[.8,"Harman Yolu",18]),charges:[.28,.68]},{id:"liman",name:"Gece Limanı",surface:"Islak asfalt",color:"#30718c",description:"Islak viyadüğü geçip pompa istasyonunda art arda yön değiştir.",waypoints:[[0,4,0],[0,4,95],[42,5,180],[135,7,205],[235,10,175],[270,17,112],[320,28,55],[320,30,-30],[278,25,-98],[186,18,-117],[120,11,-84],[60,6,-135],[12,4,-104],[-4,4,-52]],sectors:Ii([0,"İskele Düzlüğü",19],[.22,"Konteyner Geçidi",16.3],[.41,"Asma Viyadük",17.8],[.66,"Pompa İstasyonu",16.1],[.88,"Finiş Koridoru",18.5]),charges:[.628,.864]}];function co(i){const t=Wi.find(e=>e.id===i);if(!t)throw new RangeError("Bilinmeyen pist: "+i);return t}const Mr=2;function Vn(){return{s:0,u:0,width:0,heading:0,curvature:0,sector:0,center:new k,tangent:new k,right:new k}}function lo(i,t){return Math.atan2(Math.sin(i-t),Math.cos(i-t))}function _h(i,t,e){const n=e.center,s=e.tangent,r=i.x-n.x,a=i.y-n.y,o=i.z-n.z,c=t.x-i.x,l=t.y-i.y,u=t.z-i.z,h=r*s.x+a*s.y+o*s.z,d=c*s.x+l*s.y+u*s.z;if(d<=1e-7||h>=0||h+d<0)return null;const f=-h/d,g=(r+f*c)*e.right.x+(o+f*u)*e.right.z;return Math.abs(g)>e.halfWidth||Math.abs(a+f*l)>3.5?null:f}function ml(i,t,e){return _h(i,t,e)!==null}function Wx(i){const t=i.sectors,e=new eh(i.waypoints.map(([f,g,_])=>new k(f,g,_)),!0,"centripetal");e.arcLengthDivisions=8192,e.updateArcLengths();const n=e.getLength(),s=Math.ceil(n/.74),r=n/s,a=[],o=f=>(f%n+n)%n;function c(f){const g=t.findIndex(y=>f<y.end),_=t[g],m=.008,p=(y,b,S)=>y+(b-y)*S*S*(3-2*S);return f<_.start+m?p(t[(g+t.length-1)%t.length].width,_.width,(f-_.start+m)/(2*m)):f>_.end-m?p(_.width,t[(g+1)%t.length].width,(f-_.end+m)/(2*m)):_.width}for(let f=0;f<s;f++){const g=Vn();g.s=f*r,g.u=f/s,e.getPointAt(g.u,g.center),g.width=c(g.u),g.sector=t.findIndex(_=>g.u<_.end),a.push(g)}for(let f=0;f<s;f++){const g=a[f],_=a[(f+s-1)%s],m=a[(f+1)%s];g.tangent.subVectors(m.center,_.center).normalize(),g.heading=Math.atan2(g.tangent.x,g.tangent.z),g.right.set(-g.tangent.z,0,g.tangent.x).normalize()}for(let f=0;f<s;f++){const g=a[(f+s-1)%s],_=a[(f+1)%s];a[f].curvature=lo(_.heading,g.heading)/(2*r)}function l(f,g=Vn()){const _=o(f),m=Math.min(s-1,Math.floor(_/r)),p=_/r-m,y=a[m],b=a[(m+1)%s];return g.s=_,g.u=_/n,g.sector=t.findIndex(S=>g.u<S.end),g.center.lerpVectors(y.center,b.center,p),g.tangent.lerpVectors(y.tangent,b.tangent,p).normalize(),g.right.set(-g.tangent.z,0,g.tangent.x).normalize(),g.width=y.width+(b.width-y.width)*p,g.heading=Math.atan2(g.tangent.x,g.tangent.z),g.curvature=y.curvature+(b.curvature-y.curvature)*p,g}function u(f,g,_,m=Vn()){let p=1/0,y=0;function b(S,D){for(let T=0;T<D;T++){const L=(S+T+s)%s,U=a[L].center,E=a[(L+1)%s].center,M=E.x-U.x,w=E.z-U.z,P=Math.max(0,Math.min(1,((f-U.x)*M+(g-U.z)*w)/(M*M+w*w))),O=f-U.x-P*M,q=g-U.z-P*w,R=O*O+q*q;R<p&&(p=R,y=(L+P)*r)}}return _!==void 0&&b(Math.floor(o(_)/r)-18,37),p>625&&b(0,s),l(y,m)}function h(f,g=0,_){const m=l(f);return{s:m.s,center:m.center.addScaledVector(m.right,g),tangent:m.tangent,right:m.right,halfWidth:(_??m.width)/2}}function d(f,g,_,m,p){const y=g*n;return{id:f,s:y,length:p,offset:_,width:m,gate:h(y,_,m)}}return{course:i,length:n,at:l,near:u,sectors:t,finish:h(0),gates:[.105,.23,.35,.47,.6,.72,.84,.94].map(f=>h(f*n)),strips:[d(0,i.charges[0],2,8.4,13),d(1,i.charges[1],-4.1,4.3,10)]}}const xl=new Map;function qo(i){const t=xl.get(i);if(t)return t;const e=Wx(co(i));return xl.set(i,e),e}let lt=qo(Wi[0].id);function Xx(i){return lt=qo(i),lt}function ho(i){const t=qo(i),e=96,n=Array.from({length:e},(_,m)=>t.at(m/e*t.length).center),s=n.map(_=>_.x),r=n.map(_=>_.z),a=Math.min(...s),o=Math.max(...s),c=Math.min(...r),l=Math.max(...r),u=Math.min(100/(o-a),68/(l-c)),h=(a+o)/2,d=(c+l)/2,f=n.map(_=>({x:56+(_.x-h)*u,y:40-(_.z-d)*u}));return{path:f.map((_,m)=>(m===0?"M":"L")+_.x.toFixed(1)+","+_.y.toFixed(1)).join(" ")+" Z",start:f[0],length:t.length}}const br=2,$e=1/60,la=(i,t,e)=>Math.max(t,Math.min(e,i)),cr=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),qx={rally:{top:52,acceleration:11,steer:1,grip:1},hatch:{top:49,acceleration:12.4,steer:1.1,grip:1.05},gt:{top:58,acceleration:11.6,steer:.93,grip:.97}},Yx={sahil:1,liman:1,orman:.91,kanyon:.84,kar:.78,bag:.98};class $x{kind="rally";position=new k;previous=new k;velocity=new k;frame=Vn();yaw=0;previousYaw=0;pitch=0;roll=0;s=0;speed=0;energy=45;drift=!1;turbo=!1;contact=!1;impact=!1;lateral=0;steering=0;grip=0;driftTime=0;impactCooldown=0;constructor(){this.reset()}reset(t=0,e=0){this.energy=45,this.place(t,e)}recover(t){this.place(t,12)}charge(t){this.energy=la(this.energy+t,0,100)}place(t,e){const n=lt.at(t,this.frame);this.s=n.s,this.speed=e,this.position.copy(n.center),this.position.y+=.8,this.previous.copy(this.position),this.previousYaw=this.yaw=n.heading,this.velocity.set(Math.sin(this.yaw)*e,0,Math.cos(this.yaw)*e),this.pitch=-Math.asin(n.tangent.y),this.roll=this.steering=this.grip=this.driftTime=this.impactCooldown=this.lateral=0,this.turbo=this.contact=this.impact=this.drift=!1}step(t,e){this.previous.copy(this.position),this.previousYaw=this.yaw,this.impact=this.contact=!1,this.impactCooldown=Math.max(0,this.impactCooldown-t),this.turbo=e.turbo&&this.energy>1e-4&&!e.brake,this.turbo&&this.charge(-32*t),this.steering=cr(this.steering,la(e.steer,-1,1),10,t);const n=e.brake&&Math.abs(e.steer)>.32&&this.speed>=20;this.grip=cr(this.grip,Number(n),n?5:3.5,t);const s=la(this.speed/5,.34,1)*(2.13-.014*Math.min(this.speed,58)),r=qx[this.kind],a=this.steering*r.steer*s*(1+.32*this.grip);this.yaw-=a*t;const o=Math.sin(this.yaw),c=Math.cos(this.yaw);let l=this.velocity.x*o+this.velocity.z*c,u=-this.velocity.x*c+this.velocity.z*o;if(u*=Math.exp(-(7.1-5.15*this.grip)*Yx[lt.course.id]*r.grip*t),e.brake)l=Math.sign(l)*Math.max(0,Math.abs(l)-(n?13.8:22)*t);else if(e.gas||this.turbo){const m=this.turbo?r.top+20:r.top;if(l<m){const p=r.acceleration*(1-.52*Math.max(0,l)/r.top)+(this.turbo?13:0);l=Math.min(m,l+p*t)}else l=Math.max(m,l-6*t)}else l=Math.sign(l)*Math.max(0,Math.abs(l)-(1.15+57e-5*l*l)*t);const h=Math.abs(a)*(.66-.38*this.grip);l*=Math.exp(-h*t),this.velocity.set(o*l-c*u,0,c*l+o*u);const d=Math.max(1,Math.ceil(this.velocity.length()*t/.66)),f=t/d;for(let m=0;m<d;m++)this.move(f);const g=this.frame;this.speed=this.velocity.length(),this.drift=n&&!this.contact&&this.velocity.dot(g.tangent)>10,this.driftTime=this.drift&&!this.turbo?this.driftTime+t:0,this.driftTime>.5&&this.charge(14*t);const _=o*Math.sin(g.heading)+c*Math.cos(g.heading);this.pitch=cr(this.pitch,-Math.asin(g.tangent.y)*_,9,t),this.roll=cr(this.roll,this.steering*(.08+.17*this.grip)*Math.min(this.speed/30,1),6,t)}move(t){const e=this.position,n=this.velocity;e.x+=n.x*t,e.z+=n.z*t;const s=lt.near(e.x,e.z,this.s,this.frame);this.s=s.s,e.y=s.center.y+.8,this.lateral=(e.x-s.center.x)*s.right.x+(e.z-s.center.z)*s.right.z;const r=s.width*.5-1.36;if(Math.abs(this.lateral)<r)return;const a=Math.sign(this.lateral),o=a*s.right.x,c=a*s.right.z,l=Math.abs(this.lateral)-r;e.x-=l*o,e.z-=l*c,this.lateral=a*r;const u=n.x*o+n.z*c;u>0&&(n.x-=u*o,n.z-=u*c,this.impactCooldown<=0&&u>2&&(n.multiplyScalar(1-Math.min(.24,.055+u/130)),this.impact=!0,this.impactCooldown=.55)),this.contact=!0}}const ha=i=>"starlit.neon-akinti.circuit.v2."+i,vh=12002;function Kx(){try{return globalThis.localStorage??null}catch{return null}}function ds(i){return typeof i=="number"&&Number.isFinite(i)&&i>0}function Zx(i,t){return{courseId:lt.course.id,trackVersion:Mr,physicsVersion:br,count:t.length,duration:i,samples:t}}function gl(i,t,e=lt.course.id){if(!i||typeof i!="object"||t===null)return!1;const n=i;if(n.courseId!==e||n.trackVersion!==Mr||n.physicsVersion!==br||!ds(n.duration)||Math.abs(n.duration-t)>5e-4||!Array.isArray(n.samples)||n.count!==n.samples.length||n.samples.length<2||n.samples.length>vh)return!1;let s=-1;for(const r of n.samples){if(!Array.isArray(r)||r.length!==5||!r.every(h=>typeof h=="number"&&Number.isFinite(h)))return!1;const[a,o,c,l,u]=r;if(a<0||a<=s||a>n.duration+5e-4||Math.max(Math.abs(o),Math.abs(l),Math.abs(c))>5e3||Math.abs(u)>1e5)return!1;s=a}return n.samples[0][0]===0&&Math.abs(s-n.duration)<=5e-4}function yr(i,t,e){const n=Math.atan2(Math.sin(t-i),Math.cos(t-i));return i+n*e}function jx(i,t){if(!i||!Number.isFinite(t)||t<0||t>=i.duration)return null;const e=i.samples;let n=0,s=e.length-1;for(;s-n>1;){const c=n+s>>>1;e[c][0]<=t?n=c:s=c}const r=e[n],a=e[s],o=(t-r[0])/(a[0]-r[0]);return{x:r[1]+(a[1]-r[1])*o,y:r[2]+(a[2]-r[2])*o,z:r[3]+(a[3]-r[3])*o,yaw:yr(r[4],a[4],o)}}class uo{constructor(t=Kx(),e=lt.course.id){this.courseId=e,this.storage=t;try{const n=t?.getItem(ha(this.courseId));if(!n||n.length>3e6)return;const s=JSON.parse(n);if(s?.trackVersion!==Mr||s?.physicsVersion!==br)return;ds(s.bestRace)&&(this.bestRace=s.bestRace),ds(s.bestLap)&&(this.bestLap=s.bestLap),gl(s.ghost,this.bestLap,this.courseId)&&(this.ghost=s.ghost)}catch{}}bestRace=null;bestLap=null;ghost=null;storage;finish(t,e,n){const s=ds(t)&&(this.bestRace===null||t<this.bestRace),r=ds(e)&&(this.bestLap===null||e<this.bestLap);if(s&&(this.bestRace=t),r&&(this.bestLap=e,this.ghost=gl(n,e,this.courseId)?n:null),(s||r)&&this.storage){const a={trackVersion:Mr,physicsVersion:br,bestLap:this.bestLap,bestRace:this.bestRace};try{this.storage.setItem(ha(this.courseId),JSON.stringify({...a,ghost:this.ghost}))}catch{try{this.storage.setItem(ha(this.courseId),JSON.stringify(a))}catch{}}}return{newRaceRecord:s,newLapRecord:r}}}const _l=20;function Qn(i){if(i==null||!Number.isFinite(i)||i<0)return"—";const t=Math.round(i*1e3);return String(Math.floor(t/6e4)).padStart(2,"0")+":"+String(Math.floor(t/1e3)%60).padStart(2,"0")+"."+String(t%1e3).padStart(3,"0")}function Jx(i){return i<=95?"Altın":i<=110?"Gümüş":i<=135?"Bronz":null}function vl(i,t,e){const n=i.previous,s=i.position,r=a=>Math.round(a*1e3)/1e3;return[e,r(n.x+(s.x-n.x)*t),r(n.y+(s.y-n.y)*t),r(n.z+(s.z-n.z)*t),Math.round(yr(i.previousYaw,i.yaw,t)*1e4)/1e4]}class Ml{records;lap=1;elapsed=0;lapTime=0;nextGate=1;wrongWay=!1;missedGate=!1;lapValid=!0;valid=!0;usedStrips=new Set;result=null;laps=[];active=!1;lapStart=0;lastGateDistance=0;reverseSeconds=0;warningUntil=0;referenceGhost=null;samples=[];nextSampleTick=1;fastestLap=null;fastestGhost=null;constructor(t=new uo){this.records=t}start(t){this.active=!0,this.lap=1,this.lapStart=this.elapsed=this.lapTime=0,this.nextGate=1,this.lapValid=this.valid=!0,this.lastGateDistance=this.reverseSeconds=this.warningUntil=0,this.wrongWay=this.missedGate=!1,this.usedStrips.clear(),this.result=null,this.fastestLap=null,this.fastestGhost=null,this.laps=[],this.referenceGhost=this.records.ghost,this.nextSampleTick=1;const e=t.position;this.samples=[[0,e.x,e.y,e.z,t.yaw]]}recover(){return this.active&&(this.valid=this.lapValid=!1,this.samples=null,this.wrongWay=this.missedGate=!1,this.reverseSeconds=this.warningUntil=0),this.lastGateDistance+4}ghostPose(t=this.lapTime){return this.active?jx(this.referenceGhost,t):null}sampleUntil(t,e,n,s){if(this.samples)for(;this.nextSampleTick/_l<=s-this.lapStart+1e-10;){if(this.nextSampleTick>=vh-1){this.samples=null;return}const r=this.nextSampleTick++/_l,a=Math.min(1,Math.max(0,(r+this.lapStart-e)/n));this.samples.push(vl(t,a,r))}}finishLap(t,e,n){const s=n-this.lapStart;this.laps.push({time:s,valid:this.lapValid});const r=vl(t,e,s);if(this.lapValid&&(this.fastestLap===null||s<this.fastestLap)&&(this.fastestLap=s,this.fastestGhost=null,this.samples&&(this.samples[this.samples.length-1][0]>=s-1e-8&&this.samples.pop(),this.samples.push(r),this.fastestGhost=Zx(s,this.samples))),this.lap===3){this.active=!1,this.elapsed=n,this.lapTime=s;const a=this.records.finish(this.valid?n:null,this.fastestLap,this.fastestGhost);this.result={total:n,laps:[...this.laps],bestLap:this.fastestLap,bestRace:this.records.bestRace,recordLap:this.records.bestLap,valid:this.valid,medal:this.valid?Jx(n):null,...a};return}this.lap++,this.lapStart=n,this.nextGate=1,this.lastGateDistance=0,this.lapValid=!0,this.usedStrips.clear(),this.missedGate=!1,this.warningUntil=0,this.nextSampleTick=1,this.samples=[[0,r[1],r[2],r[3],r[4]]]}step(t,e){const n={lapCompleted:!1,finished:!1,charge:0};if(!this.active||t<=0||!Number.isFinite(t))return n;const s=this.elapsed,r=s+t,a=e.previous,o=e.position,c=e.frame.tangent;((o.x-a.x)*c.x+(o.y-a.y)*c.y+(o.z-a.z)*c.z)/t<-2.5?this.reverseSeconds=Math.min(1,this.reverseSeconds+t):this.reverseSeconds=Math.max(0,this.reverseSeconds-t*2),this.reverseSeconds>=.65&&(this.wrongWay=!0),this.reverseSeconds<=.1&&(this.wrongWay=!1);for(const h of lt.strips)!this.usedStrips.has(h.id)&&ml(a,o,h.gate)&&(this.usedStrips.add(h.id),e.charge(25),n.charge+=25);for(let h=0;h<lt.gates.length;h++){const d=lt.gates[h];ml(a,o,d)&&(h+1===this.nextGate?(this.lastGateDistance=d.s,this.nextGate=h+1===lt.gates.length?0:h+2,this.warningUntil=0):this.nextGate!==0&&h+1>this.nextGate&&(this.warningUntil=r+4))}const u=_h(a,o,lt.finish);if(u!==null)if(this.nextGate===0){const h=s+t*u;if(this.sampleUntil(e,s,t,h),this.finishLap(e,u,h),n.lapCompleted=!0,n.finished=!this.active,n.finished)return n}else s>2&&(this.warningUntil=r+4);return this.sampleUntil(e,s,t,r),this.elapsed=r,this.lapTime=r-this.lapStart,this.missedGate=this.warningUntil>r,n}}const Mh={nitro:"Nitro",kalkan:"Kalkan",dalga:"Dalga"},bl=["nitro","kalkan","dalga"],bh=[["Defne","rally","#dbb448",17,40.8],["Mert","gt","#4b88b9",4,42.4],["Ece","hatch","#d34c58",23,41.4],["Bora","rally","#7c99ba",71,39.2],["Sena","gt","#46846e",9,43.3],["Aras","hatch","#bc7951",36,38.4],["Ada","rally","#e7d3b0",52,40.1]],ai=(i,t,e)=>Math.max(t,Math.min(e,i)),Qx=(i,t,e)=>i+ai(t-i,-e,e),Fn=(i,t)=>{const e=lt.length;return((t-i+e*.5)%e+e)%e-e*.5};function yl(i,t){if(t.result)return lt.length*3;let e=i.s;t.nextGate===1&&e>lt.length*.65&&(e-=lt.length);const n=t.nextGate===0?lt.length:lt.gates[t.nextGate-1].s+1;return(t.lap-1)*lt.length+Math.min(e,n)}class tg{id;name;kind;color;number;pace;position=new k;previous=new k;frame=Vn();look=Vn();yaw=0;previousYaw=0;pitch=0;roll=0;steer=0;speed=0;turbo=!1;shield=0;pulse=0;boost=0;finishTime=null;distance;lane;lateral;decision=0;slow=0;item=null;itemHold=0;claimNo=0;constructor(t){this.id=t,[this.name,this.kind,this.color,this.number,this.pace]=bh[t],this.distance=5+Math.floor(t/2)*6,this.lane=[-1,1,0,-1,1,0,-1][t],lt.at(this.distance,this.frame),this.lateral=this.lane*this.frame.width/3,this.yaw=this.previousYaw=this.frame.heading,this.locate(0),this.previous.copy(this.position),this.decision=.27+t*.11}locate(t){const e=lt.at(this.distance,this.frame);this.position.copy(e.center).addScaledVector(e.right,this.lateral),this.position.y+=.8,this.yaw=e.heading-Math.atan2(t,Math.max(this.speed,6)),this.pitch=-Math.asin(e.tangent.y),this.steer=ai(-e.curvature*this.speed*.7+t*.13,-1,1),this.roll=.055*this.steer}}class eg{rivals=[];pickups=[];item=null;shield=0;pulse=0;boost=0;nearby=0;position=8;notice="";bumped=!1;clock=0;playerProgress=0;playerTime=null;playerPrevS=0;cooldown=0;noticeTime=0;claimNo=0;started=!1;constructor(){this.reset()}reset(){this.rivals=bh.map((t,e)=>new tg(e)),this.pickups=[];for(const t of[.095,.32,.56,.8])for(const e of[-1,0,1]){const n=lt.length*t+e*1.7,s=lt.at(n),r=s.center.addScaledVector(s.right,e*s.width/3);r.y+=1.1,this.pickups.push({id:this.pickups.length,s:n,lane:e,position:r,ready:!0,cooldown:0})}this.item=this.playerTime=null,this.shield=this.pulse=this.boost=this.nearby=this.clock=0,this.cooldown=this.noticeTime=this.claimNo=this.playerPrevS=this.playerProgress=0,this.started=this.bumped=!1,this.notice="",this.position=8}recover(t,e){this.playerPrevS=t.s,this.playerProgress=yl(t,e),this.cooldown=1}message(t){this.notice=t,this.noticeTime=1.5}useItem(t){if(!this.item||this.playerTime!==null||!this.started)return!1;const e=this.item;if(this.item=null,e==="nitro"&&(this.boost=1.9,this.message("Nitro devrede")),e==="kalkan"&&(this.shield=5,this.message("Kalkan açık")),e==="dalga"){this.pulse=.72;let n=0;for(const s of this.rivals)if(s.finishTime===null&&s.position.distanceToSquared(t.position)<324){if(s.shield>0){s.shield=0;continue}s.slow=1.7,s.speed*=.75,n++}this.message(n?"Dalga · "+n+" rakip yavaşladı":"Dalga yayıldı")}return!0}chooseLane(t,e){const n=lt.at(t.distance+22,t.look).curvature,s=Math.abs(n)>.009?-Math.sign(n):0;let r=t.lane,a=-1/0;for(const o of[-1,0,1]){if(Math.abs(o-t.lane)>1)continue;const c=o*t.frame.width/3;let l=o===t.lane?5:0;l+=o===s?10:0;for(const u of this.rivals){if(u===t||u.finishTime!==null||Math.abs(u.lateral-c)>3.3)continue;const h=Fn(t.distance,u.distance);h>-5&&h<24&&(l-=(24-h)*(u.speed<t.speed+1?2.1:1.1))}if(e&&Math.abs(e.lateral-c)<3.3){const u=Fn(t.distance,e.s);u>-5&&u<25&&(l-=(25-u)*1.8)}if(!t.item){for(const u of this.pickups)if(u.ready&&u.lane===o){const h=Fn(t.distance,u.s);h>4&&h<27&&(l+=7)}}l>a&&(r=o,a=l)}t.lane=r,t.decision=.46+t.id*.036}rivalItem(t,e){if(!t.item||t.itemHold>0)return;const n=e&&e.position.distanceToSquared(t.position)<196;if(t.item==="nitro"){if(Math.abs(t.frame.curvature)>.018&&t.itemHold>-2)return;t.boost=1.75}else if(t.item==="kalkan")t.shield=5;else{const s=this.rivals.filter(r=>r!==t&&r.finishTime===null&&r.position.distanceToSquared(t.position)<196);if(!n&&!s.length)return;for(const r of s){if(r.shield>0){r.shield=0;continue}r.speed*=.79,r.slow=1.1}n&&e&&this.cooldown<=0&&(this.shield>0?(this.shield=0,this.message("Kalkan darbeyi tuttu")):(e.velocity.multiplyScalar(.82),e.speed=e.velocity.length(),this.message("Rakip dalgası")),this.cooldown=1),t.pulse=.72}t.item=null}pickup(t,e,n){const s=e-t;if(!(s<=0||s>8))for(const r of this.pickups){if(!r.ready)continue;const a=Fn(t,r.s);if(a<0||a>s)continue;const o=lt.at(r.s,this.sample);if(!(Math.abs(n-r.lane*o.width/3)>2.5))return r.cooldown=1.05,r.ready=!1,r}}sample=Vn();advanceField(t,e){for(const n of this.pickups)n.cooldown=Math.max(0,n.cooldown-t),n.ready=n.cooldown===0;for(const n of this.rivals){if(n.previous.copy(n.position),n.previousYaw=n.yaw,n.finishTime!==null)continue;n.shield=Math.max(0,n.shield-t),n.boost=Math.max(0,n.boost-t),n.pulse=Math.max(0,n.pulse-t),n.turbo=n.boost>0,n.slow=Math.max(0,n.slow-t),n.itemHold-=t,n.decision-=t,n.decision<=0&&this.chooseLane(n,e),this.rivalItem(n,e);const s=lt.at(n.distance+Math.min(23,n.speed*.56),n.look),r=Math.max(Math.abs(n.frame.curvature),Math.abs(s.curvature)*.88),a=Math.sqrt((14.8+n.id*.45)/Math.max(.003,r));let o=Math.max(15,Math.min(n.pace+(n.turbo?12:0),a))*(n.slow>0?.73:1);for(const d of this.rivals){if(d===n||d.finishTime!==null||Math.abs(d.lateral-n.lateral)>2)continue;const f=Fn(n.distance,d.distance);f>0&&f<6.1&&(o=Math.min(o,Math.max(8,d.speed+(f-4)*2.5)))}if(e&&Math.abs(e.lateral-n.lateral)<2.1){const d=Fn(n.distance,e.s);d>0&&d<6.2&&(o=Math.min(o,Math.max(9,e.speed+(d-4)*2)))}n.speed=Qx(n.speed,o,t*(o<n.speed?20:n.turbo?17:10+n.id*.35));const c=n.distance,l=n.lane*n.frame.width/3,u=ai((l-n.lateral)*2,-4.7,4.7);n.lateral+=u*t;const h=n.speed*t/ai(1+n.lateral*n.frame.curvature,.76,1.24);if(n.distance+=h,n.locate(u),!n.item){const d=this.pickup(c,n.distance,n.lateral);d&&(n.item=bl[(d.id+n.id+n.claimNo++)%3],n.itemHold=.7+.23*n.id)}if(n.distance>=3*lt.length){const d=ai((3*lt.length-c)/h,0,1);n.finishTime=this.clock+t*d}}this.clock+=t}step(t,e,n){if(this.playerTime!==null||!Number.isFinite(t)||t<=0)return;if(!this.started){this.started=!0;for(const r of this.rivals)r.speed=15+r.id*.48}if(this.bumped=!1,this.cooldown=Math.max(0,this.cooldown-t),this.shield=Math.max(0,this.shield-t),this.pulse=Math.max(0,this.pulse-t),this.noticeTime=Math.max(0,this.noticeTime-t),this.noticeTime||(this.notice=""),this.playerProgress=yl(e,n),!this.item&&!n.result){const r=Fn(this.playerPrevS,e.s),a=this.pickup(this.playerPrevS,this.playerPrevS+r,e.lateral);a&&(this.item=bl[(this.claimNo+++Math.floor(a.id/3))%3],this.message(Mh[this.item]+" alındı"))}this.playerPrevS=e.s,this.boost>0&&(e.velocity.dot(e.frame.tangent)>0&&e.speed<66&&(e.velocity.addScaledVector(e.frame.tangent,Math.min(66-e.speed,16*t)),e.velocity.y=0,e.speed=e.velocity.length()),this.boost=Math.max(0,this.boost-t)),this.advanceField(t,e);let s=1/0;for(const r of this.rivals){if(r.finishTime!==null)continue;const a=Fn(e.s,r.distance),o=e.lateral-r.lateral;if(s=Math.min(s,r.position.distanceTo(e.position)),!(this.cooldown>0||Math.abs(a)>3.6||Math.abs(o)>1.7)){if(this.cooldown=.65,this.bumped=!0,this.shield>0){this.shield=0,r.speed*=.86;continue}e.velocity.multiplyScalar(a>0?.89:.98).addScaledVector(e.frame.right,(o>=0?1:-1)*2.6),e.speed=e.velocity.length(),r.speed*=a>0?.98:.86,r.lane=ai(r.lane+(o>=0?-1:1),-1,1),r.decision=.5}}this.nearby=ai(1-s/30,0,1),n.result&&(this.playerTime=n.result.total),this.position=1+this.rivals.filter(r=>r.finishTime!==null?this.playerTime===null||r.finishTime<this.playerTime:r.distance>this.playerProgress).length}finalize(t,e){if(!e.result)return;this.playerTime=e.result.total;const n=this.rivals.map(s=>({p:s.position.clone(),q:s.previous.clone(),y:s.yaw,py:s.previousYaw,pitch:s.pitch,roll:s.roll}));for(let s=0;s<2400&&this.rivals.some(r=>r.finishTime===null);s++)this.advanceField(.1,null);this.rivals.forEach((s,r)=>{const a=n[r];s.position.copy(a.p),s.previous.copy(a.q),s.yaw=a.y,s.previousYaw=a.py,s.pitch=a.pitch,s.roll=a.roll}),this.position=this.standings().find(s=>s.player).rank}standings(){const t=[{name:"Sen",color:"#dd5d3a",player:!0,time:this.playerTime,distance:this.playerProgress},...this.rivals.map(e=>({name:e.name,color:e.color,player:!1,time:e.finishTime,distance:e.distance}))];return t.sort((e,n)=>e.time!==null&&n.time!==null?e.time-n.time:e.time!==null?-1:n.time!==null?1:n.distance-e.distance),t.map(({name:e,color:n,player:s,time:r},a)=>({name:e,color:n,player:s,time:r,rank:a+1}))}}const ng=[12,9,7,5,4,3,2,1];function ig(i){const t=Wi.findIndex(e=>e.id===i);return[0,2,3].map(e=>Wi[(t+e)%Wi.length].id)}class sg{field=new Map;scored=new Set;clear(){this.field.clear(),this.scored.clear()}score(t,e){if(!this.scored.has(t)){this.scored.add(t);for(const n of e){const s=this.field.get(n.name)??{name:n.name,player:n.player,points:0,total:0,wins:0};s.points+=ng[n.rank-1]??0,s.total+=n.time??1/0,n.rank===1&&s.wins++,this.field.set(s.name,s)}}}standings(){return[...this.field.values()].sort((t,e)=>e.points-t.points||e.wins-t.wins||t.total-e.total||t.name.localeCompare(e.name,"tr")).map((t,e)=>({...t,rank:e+1}))}}function rg(){const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d");t.fillStyle="#edb539",t.fillRect(0,0,128,128),t.strokeStyle="#403c31",t.lineWidth=8,t.strokeRect(6,6,116,116),t.save(),t.translate(66,65),t.rotate(.65),t.fillStyle="#343529",t.beginPath(),t.roundRect(-8,-5,16,46,8),t.fill(),t.beginPath(),t.arc(0,-13,20,-Math.PI*.26,Math.PI*1.28),t.lineTo(-6,-15),t.lineTo(6,-15),t.closePath(),t.fill(),t.fillStyle="#edb539",t.beginPath(),t.arc(0,32,3,0,Math.PI*2),t.fill(),t.restore();const e=new Oo(i);return e.colorSpace=ze,e}class ag{group=new dn;tokens=[];shields=[];waves=[];constructor(t){const e=rg(),n=new Sn({map:e,roughness:.65,emissive:"#65390a",emissiveIntensity:.3}),s=new Sn({color:"#e7a739",metalness:.24,roughness:.55}),r=new Cn(1.5,1.5,.36),a=[s,s,s,s,n,n];for(const h of t.pickups){const d=new se(r,a);this.tokens.push(d),this.group.add(d),this.place(d,h,0)}const o=new xi(1,20,10),c=new Wo(.9,1,40),l=new Ie({color:"#69d2dc",transparent:!0,opacity:.18,depthWrite:!1,wireframe:!0}),u=new Ie({color:"#ffd35b",transparent:!0,opacity:.56,depthWrite:!1,side:le});for(let h=0;h<=t.rivals.length;h++){const d=new se(o,l);d.scale.set(1.65,1.35,2.5),d.visible=!1;const f=new se(c,u);f.rotation.x=-Math.PI/2,f.visible=!1,this.group.add(d,f),this.shields.push(d),this.waves.push(f)}}place(t,e,n){t.position.copy(e.position),t.position.y+=.16*Math.sin(n*2.4+e.s),t.rotation.set(.08,n*1.45+e.lane,.12)}update(t,e,n,s){if(this.group.visible=s,!!s){for(let r=0;r<this.tokens.length;r++){const a=this.tokens[r],o=t.pickups[r];a.visible=o.ready&&e.distanceToSquared(o.position)<25e3,a.visible&&this.place(a,o,n)}for(let r=0;r<this.shields.length;r++){const a=t.rivals[r-1],o=r===0?t:a,c=r===0?e:a.position,l=this.shields[r],u=this.waves[r];l.visible=o.shield>0,u.visible=o.pulse>0,l.visible&&l.position.copy(c),u.visible&&(u.position.copy(c),u.position.y-=.55,u.scale.setScalar(1+14*Math.max(0,1-o.pulse)))}}}}function ua(i){const t=new Set,e=new Set,n=new Set;i.traverse(s=>{s instanceof Xo&&"shadow"in s&&s.shadow.dispose(),s instanceof Er&&s.dispose();const r=s;if(r.geometry&&t.add(r.geometry),r.material)for(const a of Array.isArray(r.material)?r.material:[r.material])e.add(a)});for(const s of e){for(const r of Object.values(s))r instanceof Ce&&n.add(r);if(s instanceof Ue)for(const r of Object.values(s.uniforms))r.value instanceof Ce&&n.add(r.value);s.dispose()}for(const s of n)s.dispose();for(const s of t)s.dispose();i.clear()}const it=(i=0,t=0,e=0)=>new k(i,t,e),yh=it(0,1,0),we=Math.PI*2;function me(i,t,e=0,n=0){return i.center.clone().addScaledVector(i.right,t).addScaledVector(i.tangent,n).addScaledVector(yh,e)}function Wn(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}function ci(i,t,e){const n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"));const s=new Oo(n);return s.colorSpace=ze,s.anisotropy=4,s}class ti{constructor(t,e){this.geometry=t,this.mat=e}matrices=[];colors=[];object=new be;add(t,e,n,s=0){this.object.position.copy(t),this.object.scale.copy(e),typeof s=="number"?this.object.rotation.set(0,s,0):this.object.quaternion.copy(s),this.object.updateMatrix(),this.matrices.push(this.object.matrix.clone()),this.colors.push(new Vt(n))}flush(t){if(!this.matrices.length){this.geometry.dispose();return}const e=new Er(this.geometry,this.mat,this.matrices.length);for(let n=0;n<this.matrices.length;n++)e.setMatrixAt(n,this.matrices[n]),e.setColorAt(n,this.colors[n]);e.receiveShadow=e.castShadow=!0,t.add(e),this.matrices.length=this.colors.length=0}}function og(){const i=[-.5,0,-.5,0,.5,-.5,.5,0,-.5,-.5,0,.5,0,.5,.5,.5,0,.5],t=new re;t.setAttribute("position",new Zt(i,3)),t.setIndex([0,1,2,3,5,4,0,3,4,0,4,1,1,4,5,1,5,2,0,2,5,0,5,3]);const e=t.toNonIndexed();return t.dispose(),e.computeVertexNormals(),e}function cg(){const i=[],t=[];for(let n=0;n<=8;n++){const s=n/8,r=.5*Math.pow(Math.sin(Math.PI*s),.72),a=.35*Math.sin(s*Math.PI)-.21*s*s;if(i.push(-r,a,s,0,a+.09*r,s,r,a-.035*Math.sin(s*17),s),n<8){const o=n*3;t.push(o,o+3,o+1,o+1,o+3,o+4,o+1,o+4,o+2,o+2,o+4,o+5)}}const e=new re;return e.setAttribute("position",new Zt(i,3)),e.setIndex(t),e.computeVertexNormals(),e}class lg{mat=new Rn({color:"white",flatShading:!0,side:le});box=new ti(new Cn(1,1,1),this.mat);pole=new ti(new ui(.5,.5,1,12),this.mat);cone=new ti(new Bo(.5,1,10),this.mat);rock=new ti(new Ho(.55,0),this.mat);leaf=new ti(cg(),this.mat);roof=new ti(og(),this.mat);oval=new ti(new xi(.5,9,5),this.mat);beam(t,e,n,s,r,a=!1){const o=e.clone().sub(t);(a?this.pole:this.box).add(t.clone().lerp(e,.5),it(n,o.length(),s),r,new An().setFromUnitVectors(yh,o.normalize()))}finish(t){for(const e of[this.box,this.pole,this.cone,this.rock,this.leaf,this.roof,this.oval])e.flush(t)}}function ei(i,t,e,n,s=0,r=lt.length,a=8){const o=[],c=[],l=[],u=Math.max(1,Math.ceil((r-s)/2));for(let f=0;f<=u;f++){const g=s+(r-s)*f/u,_=lt.at(g),m=t(_);for(let p=0;p<2;p++){const y=me(_,m[p],e[p]);o.push(y.x,y.y,y.z),c.push(p,(g-s)/a)}if(f<u){const p=f*2;l.push(p,p+1,p+2,p+1,p+3,p+2)}}const h=new re;h.setAttribute("position",new Zt(o,3)),h.setAttribute("uv",new Zt(c,2)),h.setIndex(l),h.computeVertexNormals();const d=new se(h,n);return d.receiveShadow=!0,i.add(d),d}function hg(i,t,e,n,s,r,a,o){const c=Wn(a),l=88,u=[],h=[],d=[],f=[],g=[],_=[];for(let b=0;b<l;b++){const S=b/l*we,D=Math.cos(S),T=Math.sin(S),L=Math.pow(.5+.5*Math.sin(S*7+1.1),2),U=s*(.37+L*.48+c()*.22+.19*Math.sin(3*S)),E=e*(.95+c()*.1);d.push(it(t.x+E*.76*D,n-28,t.z+E*.76*T)),f.push(it(t.x+(E-30)*D,n+U*.38,t.z+(E-30)*T)),_.push(it(t.x+(E-7)*D,n+U*(.77+c()*.1),t.z+(E-7)*T)),g.push(it(t.x+E*D,n+U,t.z+E*T))}function m(b,S,D,T){u.push(...b.toArray(),...S.toArray(),...D.toArray());for(let L=0;L<3;L++)h.push(T.r,T.g,T.b)}const p=[new Vt(r),new Vt(r).multiplyScalar(.83),new Vt("#fbfcff")];for(let b=0;b<l;b++){const S=(b+1)%l;for(const[D,T]of[[d,f],[f,_],[_,g]].entries()){const L=T[0],U=T[1],E=(o&&D===2?p[2]:p[b%2]).clone();E.multiplyScalar(.83+.2*c()),m(L[b],L[S],U[b],E),m(L[S],U[S],U[b],E.clone().multiplyScalar(.93))}}const y=new re;y.setAttribute("position",new Zt(u,3)),y.setAttribute("color",new Zt(h,3)),y.computeVertexNormals(),i.add(new se(y,new Rn({vertexColors:!0,flatShading:!0,side:le})))}function ug(i,t,e,n){const s=Wn(n),r=ci(1536,512,o=>{const c=o.createLinearGradient(0,0,0,512);c.addColorStop(0,t),c.addColorStop(.31,t),c.addColorStop(.58,e),c.addColorStop(1,e),o.fillStyle=c,o.fillRect(0,0,1536,512);for(let l=0;l<48;l++){const u=s()*1536,h=146+s()*91,d=3+s()*14,f=Array.from({length:7},()=>({dx:(s()-.5)*d*4.5,dy:s()*d*.36,rad:d*(.3+s()*.65)}));for(const g of[-1536,0,1536])for(const _ of f)o.fillStyle="rgba(255,250,230,.53)",o.beginPath(),o.ellipse(u+g+_.dx,h+_.dy,_.rad*1.9,_.rad*.65,0,0,we),o.fill()}}),a=new se(new xi(1250,36,16),new Ie({map:r,side:Ne,depthWrite:!1,fog:!1,toneMapped:!1}));return a.renderOrder=-100,a.frustumCulled=!1,i.add(a),a}function Sh(i,t,e,n,s=!1){i.pole.add(t.clone().add(it(0,e*.25,0)),it(e*.081,e*.52,e*.081),"#72573d",n);const r=s?["#244f51","#346865","#477c76"]:["#234d3b","#39684b","#588459"];for(let a=0;a<3;a++){const o=e*(.47-a*.085),c=e*(.53-a*.065),l=t.clone().add(it(a*.04,e*(.37+a*.195),0));i.cone.add(l,it(o,c,o),r[a],n+a*.53),s&&i.cone.add(l.clone().add(it(0,.085*c,0)),it(o*.87,c*.91,o*.87),"#def1ed",n+a*.53)}}function fg(i,t,e,n){const s=it(Math.cos(n)*e*.09,0,Math.sin(n)*e*.09),r=t.clone().add(it(0,e*.48,0)).addScaledVector(s,.23),a=t.clone().add(it(0,e,0)).add(s);i.beam(t,r,e*.052,e*.052,"#8f674a",!0),i.beam(r,a,e*.044,e*.044,"#a87e50",!0);for(let o=0;o<8;o++){const c=n+o*we/8,l=e*(.36+.065*(o%3));i.leaf.add(a,it(l*.39,l*.86,l),["#397950","#2f7547","#5b9056"][o%3],c)}i.oval.add(a,it(e*.11,e*.115,e*.12),"#88774a")}function dg(i,t,e,n){i.pole.add(t.clone().add(it(0,e*.28,0)),it(e*.087,e*.56,e*.087),"#6f6043",n),i.rock.add(t.clone().add(it(0,e*.69,0)),it(e*.71,e*.6,e*.75),"#7c9551",n),i.rock.add(t.clone().add(it(e*.13,e*.64,-e*.11)),it(e*.57,e*.52,e*.62),"#66844c",n+.7)}function pg(i,t,e,n){i.pole.add(t.clone().add(it(0,e*.3,0)),it(.35,e*.6,.35),"#705c47"),i.oval.add(t.clone().add(it(0,e*.55,0)),it(e*.21,e*.93,e*.21),"#436b47",n)}function ts(i,t,e,n,s){return it(i.x+Math.cos(t)*e+Math.sin(t)*s,i.y+n,i.z-Math.sin(t)*e+Math.cos(t)*s)}function Rs(i,t,e,n,s,r,a,o,c){const l=(u,h,d)=>ts(t,e,u,h,d);i.box.add(l(0,s*.5,0),it(n,s,r),a,e),i.box.add(l(0,s*.075,0),it(n*1.021,s*.15,r*1.022),"#aa987f",e),i.roof.add(l(0,s,0),it(n*1.16,n*.66,r*1.12),o,e),i.box.add(l(n*.25,s+n*.15,r*.24),it(n*.085,n*.32,n*.085),"#c8a684",e),i.box.add(l(0,s*.22,-r*.506),it(n*.16,s*.44,.14),c,e);for(const u of[-1,1]){const h=u*n*.31;i.box.add(l(h,s*.61,-r*.513),it(n*.18,s*.27,.13),"#f8e3bc",e),i.box.add(l(h,s*.61,-r*.523),it(n*.126,s*.22,.09),"#284b58",e);for(const d of[-1,1])i.box.add(l(h+d*n*.091,s*.61,-r*.528),it(n*.047,s*.265,.08),c,e);i.box.add(l(u*n*.507,s*.64,-r*.11),it(.15,s*.25,r*.19),c,e)}}function mg(i,t,e){const n=r=>t.clone().add(it(0,r,0));i.rock.add(n(-.84),it(e*1.05,4.6,e*.96),"#c69c74",.38),i.pole.add(n(1.1),it(e*.38,2.3,e*.38),"#f1e4d4");for(let r=0;r<5;r++){const a=e*(.22-.017*r);i.pole.add(n(2+e*(.076+r*.148)),it(a,e*.151,a),r%2?"#c84f38":"#f6ecdd")}const s=2+.74*e;i.pole.add(n(s),it(e*.246,e*.036,e*.246),"#334f56"),i.pole.add(n(s+.083*e),it(e*.126,e*.13,e*.126),"#ffcc73");for(let r=0;r<8;r++){const a=r*we/8;i.pole.add(t.clone().add(it(Math.cos(a)*e*.069,s+e*.075,Math.sin(a)*e*.069)),it(.19,e*.15,.19),"#314d54")}i.cone.add(n(s+e*.18),it(e*.217,e*.114,e*.217),"#913f31"),i.pole.add(n(s+e*.26),it(.22,e*.12,.22),"#354a4e"),i.box.add(t.clone().add(it(0,e*.43,-e*.092)),it(e*.042,e*.091,.14),"#294c5c"),Rs(i,t.clone().add(it(e*.22,0,0)),.2,e*.33,e*.17,e*.39,"#eee1c4","#b85e3d","#336665")}function fa(i,t,e,n,s){const r=(a,o,c)=>ts(t,n,a,o,c);i.oval.add(r(0,.42,0),it(e*.35,e*.13,e),"#fff2d2",n),i.oval.add(r(0,.54,0),it(e*.26,e*.12,e*.8),s,n),i.pole.add(r(0,e*.43,0),it(.15,e*.85,.15),"#e8d5aa"),i.roof.add(r(0,e*.12,-e*.16),it(e*.39,e*1.24,.11),"#fdf0ce",n+.18)}function Eh(i,t,e,n=1){const s=(r,a,o)=>ts(t,e,r*n,a*n,o*n);for(let r=0;r<3;r++)for(let a=0;a<4-r;a++){const o=a*1.03+r*.51-1.55,c=.49+r*.82,l=5.7+.45*Math.sin(a*.91+r);i.beam(s(o,c,-l/2),s(o,c,l/2),n,n,"#8b5937",!0);for(const u of[-1,1])i.beam(s(o,c,u*l/2),s(o,c,u*(l/2+.04)),.89*n,.89*n,"#e0ad71",!0)}}function xg(i,t,e){const n=(r,a,o)=>ts(t,e,r,a,o);Rs(i,t,e,11,5.1,14,"#935338","#514c44","#32514c");const s=n(6,3.4,.5);i.beam(n(5.4,3.4,.5),n(6.8,3.4,.5),.41,.41,"#544837",!0);for(let r=0;r<12;r++){const a=r*we/12,o=n(6,3.4+3.2*Math.cos(a),.5+3.2*Math.sin(a)),c=n(6,3.4+3.2*Math.cos(a+we/12),.5+3.2*Math.sin(a+we/12));i.beam(s,o,.17,.17,"#725439"),i.beam(o,c,.32,.34,"#4c4637"),i.box.add(o,it(1.2,.35,.5),"#9c7954",e)}Eh(i,n(-8,0,-2),e+.34,1.3)}function gg(i,t,e,n){const s=(r,a,o)=>ts(t,n,r*e,a*e,o*e);i.pole.add(s(0,.49,0),it(e*.134,e*.98,e*.134),"#668561"),i.oval.add(s(0,.98,0),it(e*.134,e*.13,e*.134),"#718f64");for(const r of[-1,1]){const a=r>0?.35:.52;i.beam(s(0,a,0),s(r*.24,a+.08,0),e*.098,e*.098,"#688761",!0),i.beam(s(r*.24,a+.08,0),s(r*.24,a+.3,0),e*.097,e*.097,"#759365",!0),i.oval.add(s(r*.24,a+.3,0),it(e*.095,e*.11,e*.095),"#769564")}}function da(i,t,e,n,s,r){i.rock.add(t.clone().add(it(0,n*.19,0)),it(e*1.68,n*.67,s*1.63),"#cf8054",r);for(let a=0;a<4;a++){const o=[.83,.73,.79,.66][a];i.pole.add(t.clone().add(it(e*(a%2)*.02,n*(.23+a*.176),0)),it(e*o,n*.19,s*o),["#ad5944","#c67951","#aa5840","#ce8c63"][a],r)}i.pole.add(t.clone().add(it(0,n*.848,0)),it(e*.7,n*.057,s*.7),"#e1a477",r)}function _g(i,t,e,n){const s=(a,o,c)=>ts(t,e,a*n,o*n,c*n);i.pole.add(s(0,.42,0),it(n*.42,n*.84,n*.42),"#e4cd9d",e),i.cone.add(s(0,.95,0),it(n*.55,n*.33,n*.55),"#977051",e);const r=s(0,.8,-.27);for(let a=0;a<4;a++){const o=.53+a*Math.PI*.5,c=Math.sin(o),l=Math.cos(o);i.beam(r,s(c*.58,.8+l*.58,-.27),.2,.2,"#685645"),i.beam(s(c*.2,.8+l*.2,-.275),s(c*.57,.8+l*.57,-.275),n*.084,n*.062,"#f2e2b9")}}const Yo={sahil:{pavement:"#576368",stripe:"#f3ecce",curb:"#ce5440",base:"#d0b799",rail:"#e7ddc5"},orman:{pavement:"#987149",stripe:"#f1dc9f",curb:"#4f7055",base:"#74533b",rail:"#9c7048"},kanyon:{pavement:"#b47c51",stripe:"#ffedc9",curb:"#aa4833",base:"#9f6045",rail:"#aa8162"},kar:{pavement:"#6f7980",stripe:"#f3d574",curb:"#537caa",base:"#939b9c",rail:"#899ba4"},bag:{pavement:"#74736b",stripe:"#eee4bd",curb:"#925666",base:"#b19c7b",rail:"#aa9577"}};function wh(i,t,e){const n=ci(i,t,e);return n.wrapT=gs,n}function vg(i){const t=Yo[i],e=Wn(5391),n=wh(512,256,s=>{if(s.fillStyle=t.pavement,s.fillRect(0,0,512,256),i==="orman")for(let r=0;r<256;r+=16){const a=75+e()*355;s.fillStyle="rgba(39,23,10,"+(.05+.1*e())+")",s.fillRect(0,r,512,16),s.fillStyle="#67513a",s.fillRect(0,r,512,1.3),s.fillRect(a,r,1.6,16),s.fillStyle="#c09b70",s.fillRect(0,r+1.3,512,.8);for(let o=0;o<15;o++){const c=e()*512,l=r+3+e()*11,u=8+e()*77;s.strokeStyle=e()<.55?"rgba(64,40,22,.24)":"rgba(244,221,172,.32)",s.lineWidth=.5+e()*.6,s.beginPath(),s.moveTo(c,l),s.bezierCurveTo(c+u*.29,l-1.7,c+u*.6,l+1.8,c+u,l),s.stroke()}for(const o of[13,a-5,a+7,497])s.fillStyle="#55493d",s.fillRect(o,r+6,2.1,2.2)}else{for(let r=0;r<12e3;r++){const a=e()<.52;s.fillStyle=a?"rgba(255,254,226,.088)":"rgba(21,24,22,.105)",s.fillRect(e()*512,e()*256,1+e()*1.6,1+e()*1.5)}for(const r of[42,126,213,296,383,465]){const a=s.createLinearGradient(r-12,0,r+12,0);a.addColorStop(0,"rgba(30,25,27,0)"),a.addColorStop(.5,"rgba(30,25,27,.102)"),a.addColorStop(1,"rgba(30,25,27,0)"),s.fillStyle=a,s.fillRect(r-12,0,24,256)}if(i==="kar")for(let r=0;r<1150;r++){const a=Math.pow(e(),2)*22;s.fillStyle="rgba(219,227,225,.33)",s.fillRect(e()<.5?a:510-a,e()*256,1+e()*4,1+e()*7)}}s.fillStyle=t.stripe;for(const r of[512/3,1024/3]){s.fillRect(r-2,0,4,116);for(let a=0;a<75;a++)s.fillStyle="rgba(81,75,64,.15)",s.fillRect(r-2+e()*4,e()*116,.8,1.8);s.fillStyle=t.stripe}s.fillStyle="#f4ebdc",s.fillRect(4,0,3,256),s.fillRect(505,0,3,256)});return new Rn({map:n,side:le})}function Sl(i,t,e,n,s,r,a){const o=new se(new tn(s,r),new Ie({map:a,side:le}));o.rotation.y=t.heading+Math.PI,o.position.copy(me(t,e,n)),i.add(o)}function El(i){return ci(192,64,t=>{t.fillStyle="#292e2d",t.fillRect(0,0,192,64),t.fillStyle="#f5c95d",t.fillRect(2,2,188,3),t.fillRect(2,59,188,3),i<0&&(t.translate(192,0),t.scale(-1,1));for(const e of[8,70,132])t.beginPath(),t.moveTo(e,10),t.lineTo(e+21,10),t.lineTo(e+43,32),t.lineTo(e+21,54),t.lineTo(e,54),t.lineTo(e+22,32),t.closePath(),t.fill()})}function Mg(i){const t=Yo[i];return new Rn({side:le,map:wh(16,64,e=>{e.fillStyle="#e8dec8",e.fillRect(0,0,16,64),e.fillStyle=t.curb,e.fillRect(0,0,16,32),e.fillStyle="rgba(60,55,44,.19)",e.fillRect(0,0,16,1),e.fillRect(0,32,16,1)})})}function bg(i,t,e){const n=Yo[e],s=_=>[-_.width*.5,_.width*.5];ei(i,s,[0,0],vg(e),0,lt.length,lt.length/Math.round(lt.length/8));const r=Mg(e),a=new Rn({color:n.base,side:le});for(const _ of[-1,1]){ei(i,p=>[_*(p.width*.5-.4),_*p.width*.5],[.028,.065],r,0,lt.length,lt.length/Math.round(lt.length/5.2)),ei(i,p=>[_*p.width*.5,_*(p.width*.5+.24)],[.068,-.59],a),ei(i,p=>[_*p.width*.5,_*p.width*.5],[.067,.5],a),ei(i,p=>[_*p.width*.5,_*(p.width*.5+.35)],[.5,.5],a);const m=Math.ceil(lt.length/(e==="orman"?5.2:8.7));for(let p=0;p<m;p++){const y=lt.at(p/m*lt.length),b=lt.at((p+1)/m*lt.length),S=_*(y.width*.5+.2),D=_*(b.width*.5+.2);if(e==="orman"||e==="kar"||e==="sahil"&&y.sector===0){const L=e==="orman"?1.08:.86;t.box.add(me(y,S,L*.5),it(.22,L,.25),n.rail,y.heading),t.beam(me(y,S,L),me(b,D,L),e==="orman"?.21:.12,e==="orman"?.19:.11,n.rail),e==="orman"&&t.beam(me(y,S,.48),me(b,D,.48),.13,.15,"#71513a")}else t.box.add(me(y,S,.56),it(.32,.38,.31),n.rail,y.heading),t.box.add(me(y,S,.75),it(.36,.065,.35),p%2?"#eee4d1":n.curb,y.heading)}}const o=new Rn({side:le,map:ci(256,32,_=>{for(let m=0;m<2;m++)for(let p=0;p<16;p++)_.fillStyle=(m+p)%2?"#292d31":"#f6efe0",_.fillRect(p*16,m*16,16,16)})});ei(i,s,[.035,.035],o,-.6,.6,1.2);const c=ci(768,96,_=>{_.fillStyle=n.curb,_.fillRect(0,0,768,96),_.fillStyle="#f5ead6",_.fillRect(0,7,768,2),_.fillRect(0,86,768,2),_.textBaseline="middle",_.textAlign="center",_.font="bold 49px sans-serif",_.fillText(lt.course.name.toLocaleUpperCase("tr-TR"),384,49);for(const m of[18,708])for(let p=0;p<4;p++)_.fillStyle=p%2?"#fff1d6":"#2c3a37",_.fillRect(m+p*9,31,9,17),_.fillStyle=p%2?"#2c3a37":"#fff1d6",_.fillRect(m+p*9,48,9,17)}),l=lt.at(14),u=l.width+2.9;for(const _ of[-1,1]){const m=_*(u/2);t.box.add(me(l,m,3.03),it(.38,6.1,.47),e==="orman"?"#69503b":"#52625e",l.heading),t.box.add(me(l,m,.58),it(.82,1.16,.94),n.base,l.heading),t.beam(me(l,m,4.7),me(l,m-_*1.3,5.98),.19,.19,n.rail)}t.box.add(me(l,0,6.2),it(u+.48,.29,.46),n.rail,l.heading),Sl(i,l,0,5.91,u*.68,1.46,c);const h=[El(-1),El(1)];let d=-100;for(let _=38;_<lt.length-24;_+=4){const m=lt.at(_),p=lt.at(_+10).heading-lt.at(_-10).heading,y=Math.atan2(Math.sin(p),Math.cos(p));if(Math.abs(y)<.35||_-d<68||Math.abs(m.curvature)<.015)continue;const b=lt.at(_-23),S=y<0?1:-1,D=-S*(b.width/2+1.8);t.box.add(me(b,D,1.4),it(.16,2.8,.18),"#525b53",b.heading),Sl(i,b,D,2.4,3.55,1.18,h[S>0?1:0]),d=_}const f=ci(128,256,_=>{_.fillStyle="#488b79",_.fillRect(0,0,128,256),_.strokeStyle="#eff4bb",_.lineWidth=3,_.strokeRect(3,3,122,250),_.fillStyle="#ccefbc";for(const m of[34,108,182])for(const p of[31,91])_.beginPath(),_.moveTo(p-20,m+30),_.lineTo(p,m),_.lineTo(p+20,m+30),_.lineTo(p,m+18),_.closePath(),_.fill()}),g=lt.strips.map(_=>{const m=new Ie({map:f,side:le});return ei(i,()=>[_.offset-_.width/2,_.offset+_.width/2],[.044,.044],m,_.s,_.s+_.length,_.length),m});return{update(_){g.forEach((m,p)=>m.color.setHex(_?.[p]?6912366:16777215))}}}const Th={sahil:{sky:"#478dbb",haze:"#c3e8df",land:"#bdc487",ridge:"#6a9da1",seed:14},orman:{sky:"#79a6ad",haze:"#d4ddba",land:"#87965c",ridge:"#597b66",seed:72},kanyon:{sky:"#66a5b9",haze:"#f5d5a1",land:"#d4a278",ridge:"#bb8064",seed:39},kar:{sky:"#5795bb",haze:"#d8e9ed",land:"#d4e6e9",ridge:"#7599ad",seed:68},bag:{sky:"#7faebf",haze:"#f3dfaf",land:"#c2b370",ridge:"#99a37a",seed:22}},Ui=Pe.smoothstep;function yg(i,t){const e=Math.ceil(lt.length/5),n=Array.from({length:e},(M,w)=>lt.at(w/e*lt.length)),s=n.map(M=>M.center.x),r=n.map(M=>M.center.z),a=Math.min(...s)-107,o=Math.max(...s)+107,c=Math.min(...r)-107,l=Math.max(...r)+107,u=it((a+o)/2,0,(c+l)/2);function h(M,w){let P=0,O=1/0;for(let q=0;q<n.length;q++){const R=n[q].center,B=R.x-M,H=R.z-w,V=B*B+H*H;V<O&&(P=q,O=V)}return n[P]}function d(M,w){const P=h(M,w),O=M-P.center.x,q=w-P.center.z,R=Math.hypot(O,q),B=O*P.right.x+q*P.right.z,H=Ui(R,10,68),V=1.8*Math.sin(M*.07+w*.037)+4*Math.cos(w*.034-M*.016)+2.7*Math.sin(M*.025+w*.021),$=(O*P.tangent.x+q*P.tangent.z)*P.tangent.y;if(t==="sahil"){const et=P.center.y-.85+$+H*(V+4);return Pe.lerp(et,-4.1+.35*Math.sin(w*.16),Ui(B,9,24+3*Math.sin(P.u*60)))}return t==="orman"?P.center.y-4.1+$+H*V-4*Ui(P.u,.32,.42)*(1-Ui(P.u,.49,.63)):P.center.y-1.25+$+H*(V+(t==="kar"?5:2))}function f(M,w){const P=h(M.x,M.z);return Math.hypot(P.center.x-M.x,P.center.z-M.z)>P.width*.5+w}const g=[],_=[],m=[],p=Math.ceil((o-a)/5),y=Math.ceil((l-c)/5),b=new Vt,S=new Vt(Th[t].land),D=new Vt("#dfc596"),T=new Vt("#77a99d");for(let M=0;M<=y;M++)for(let w=0;w<=p;w++){const P=a+(o-a)*w/p,O=c+(l-c)*M/y,q=d(P,O);if(g.push(P,q,O),b.copy(S),t==="sahil"&&(b.lerp(D,1-Ui(q,1,4.1)),b.lerp(T,1-Ui(q,-2,0))),b.multiplyScalar(1+.036*Math.sin(P*.13+O*.08)+.035*Math.cos(P*.022-O*.05)),_.push(b.r,b.g,b.b),w<p&&M<y){const R=M*(p+1)+w;m.push(R,R+p+1,R+1,R+1,R+p+1,R+p+2)}}const L=new re;L.setAttribute("position",new Zt(g,3)),L.setAttribute("color",new Zt(_,3)),L.setIndex(m),L.computeVertexNormals();const U=new se(L,new Rn({vertexColors:!0}));if(U.receiveShadow=!0,i.add(U),t!=="sahil"){const M=new se(new tn(2200,2200),new Rn({color:S}));M.rotation.x=-Math.PI/2,M.position.set(u.x,-7,u.z),i.add(M)}function E(M,w,P){const O=lt.at(M*lt.length),q=me(O,w*(O.width*.5+P));return q.y=d(q.x,q.z)-.15,q}return{center:u,height:d,clear:f,beside:E}}function Sg(i,t,e,n,s){i.rock.add(it(t,.4,e),it(n*1.42,s*2.3,n*1.15),"#a89170",.31),i.pole.add(it(t,s*.65,e),it(n*.79,s*.65,n*.68),"#d3b690",.3),i.pole.add(it(t,s*.96,e),it(n*.8,.5,n*.69),"#98975b",.3)}function Eg(i,t,e){const n=Wn(552),s=ci(384,256,a=>{a.fillStyle="#4aa7aa",a.fillRect(0,0,384,256);for(let o=0;o<440;o++){const c=n()*384,l=n()*256,u=2+n()**3*52;a.fillStyle=n()>.4?"rgba(204,240,215,.30)":"rgba(26,121,139,.21)";for(const h of[c,c-384])a.beginPath(),a.ellipse(h,l,u,.35+n()*.82,-.08,0,we),a.fill()}});s.wrapS=s.wrapT=gs,s.repeat.set(75,75);const r=new se(new tn(2150,2150),new Rn({map:s,color:"#f0ffff"}));r.rotation.x=-Math.PI/2,r.position.set(e.center.x,.18,e.center.z),i.add(r),Sg(t,-31,55,24,3),mg(t,it(-31,3,55),22.5),fa(t,it(-24,.2,31),5.7,1.85,"#bc593c"),fa(t,it(-47,.2,47),8.2,.35,"#487b86");for(let a=0;a<34;a++){const o=a%4?-1:1,c=(a*.14857+.015)%1,l=e.beside(c,o,5+n()*6);l.y>1&&e.clear(l,2.2)&&fg(t,l,6.1+n()*3.7,n()*we)}for(let a=0;a<5;a++)for(let o=0;o<7;o++){const c=(.04+a*.187+o*.011)%1,l=e.beside(c,-1,17+o%3*9);if(!e.clear(l,6))continue;const u=lt.at(c*lt.length).heading+Math.PI/2;Rs(t,l,u+(n()-.5)*.3,5+n()*2.4,3.7+n()*3.8,5+n()*3.3,["#f5e9c9","#e5d0a6","#eac9a8","#f3e4ce"][o%4],["#b96742","#a55437","#c4784b"][o%3],o%3?"#387878":"#59708a")}for(let a=0;a<27;a++){const o=e.beside((a+.81)/27,1,18+n()*31);o.y>0||!e.clear(o,4)||(a%5===1?fa(t,it(o.x,.16,o.z),5+n()*3,n()*we,"#367a8e"):t.rock.add(it(o.x,-.32,o.z),it(2+n()*5,1+n()*2,2+n()*5),"#a79883",n()*we))}for(const a of[.09,.68,.78]){const o=lt.at(a*lt.length),c=me(o,o.width/2+1.5,-1.15),l=me(o,o.width/2+17,-1.15);t.beam(c,l,.28,2.6,"#ac8258");for(let u=0;u<=4;u++)for(const h of[-1,1]){const d=me(o,o.width/2+2+u*3.55,-1.15,h*1.1);t.pole.add(it(d.x,(d.y+.04)*.5,d.z),it(.25,d.y+.9,.25),"#705b46")}}return a=>{s.offset.set(a*.0016,a*8e-4)}}function wg(i,t){const e=Wn(155),n=t.beside(.048,1,11);xg(i,n,-.48);for(let s=0;s<155;s++){const r=e(),a=e()<.5?-1:1,o=t.beside(r,a,4.5+Math.pow(e(),.68)*63);!t.clear(o,2.6)||o.distanceTo(n)<12||(Sh(i,o,7+e()*9,e()*we),s%6===0&&i.rock.add(o.clone().add(it(2,.5,2)),it(2.2,1.2,2.8),"#899080",e()*we))}for(let s=2;s<lt.length;s+=14){const r=lt.at(s),a=me(r,-r.width*.41,-.65),o=me(r,r.width*.41,-.65),c=it(a.x,t.height(a.x,a.z)-.45,a.z),l=it(o.x,t.height(o.x,o.z)-.45,o.z);i.beam(c,a,.54,.54,"#816347"),i.beam(l,o,.54,.54,"#816347"),i.beam(a,o,.82,.55,"#79553c"),i.beam(c,o,.26,.26,"#a07d57"),i.beam(l,a,.26,.26,"#a07d57")}for(const s of[.08,.18,.7,.74,.83,.88]){const r=t.beside(s,-1,5);t.clear(r,4)&&Eh(i,r,lt.at(s*lt.length).heading+.4,1.25)}}function Tg(i,t){const e=Wn(844);for(let r=0;r<64;r++){const a=(r+.38)/64,o=t.beside(a,r%2?1:-1,13+e()*49),c=10+e()*17,l=9+e()*18;t.clear(o,c*.75)&&da(i,o,c,l,c*(.65+e()*.4),e()*we)}const n=t.beside(.065,1,11),s=n.clone().add(it(-17,0,6));s.y=t.height(s.x,s.z),da(i,n,9,16,9,.1),da(i,s,11,17,10,.8),i.beam(n.clone().add(it(0,13.7,0)),s.clone().add(it(0,14.5,0)),3.4,3.5,"#c5835c");for(let r=0;r<93;r++){const a=e(),o=t.beside(a,r%2?1:-1,3+e()*23);t.clear(o,1.8)&&(r%3?gg(i,o,1.4+e()*2.6,e()*we):i.rock.add(o.clone().add(it(0,.45,0)),it(2+e()*3,1.5+e(),2+e()*2),"#b97854",e()*we))}}function Ag(i,t){const e=Wn(439);for(let r=0;r<138;r++){const a=t.beside(e(),r%2?1:-1,5+e()*47);t.clear(a,2.5)&&Sh(i,a,6+e()*8,e()*we,!0)}for(let r=0;r<11;r++){const a=(.064+r*.117)%1,o=t.beside(a,r%3?-1:1,12+r%3*5);t.clear(o,5.8)&&Rs(i,o,.27+r*.48,7.5,4.4,9,"#956f52","#e3eff2","#805449")}const n=lt.at(lt.length*.074),s=[];for(const r of[-1,1]){const a=me(n,r*(n.width/2+12),0,r*6);a.y=t.height(a.x,a.z);const o=r===1?14:11;i.pole.add(a.clone().add(it(0,o/2,0)),it(.54,o,.54),"#6a767a");const c=a.clone().add(it(0,o,0));i.box.add(c,it(.7,.6,3.2),"#626c72",n.heading),s.push(c)}for(const r of[-1.1,1.1]){const a=s[0].clone().addScaledVector(n.tangent,r),o=s[1].clone().addScaledVector(n.tangent,r),c=a.clone().lerp(o,.5).add(it(0,-1,0));i.beam(a,c,.074,.074,"#48525a"),i.beam(c,o,.074,.074,"#48525a");for(let l=0;l<3;l++){const u=.17+l*.31+(r>0?.06:0),h=a.clone().lerp(o,u);h.y-=1-Math.abs(u-.5)*2,i.beam(h,h.clone().add(it(0,-1.65,0)),.09,.09,"#46595c"),i.box.add(h.clone().add(it(0,-1.75,0)),it(1.64,.2,.64),"#b2483a",n.heading)}}}function Rg(i,t){const e=Wn(366);_g(i,t.beside(.055,1,14),-.35,12);for(let n=0;n<42;n++){const s=(n+.4)/42,r=t.beside(s,n%3?1:-1,4+e()*11);t.clear(r,1.6)&&pg(i,r,5+e()*4,e()*we)}for(let n=0;n<21;n++){const s=(.028+Math.floor(n/7)*.335+n%7*.013)%1,r=t.beside(s,-1,8+n%3*8);t.clear(r,5)&&Rs(i,r,lt.at(s*lt.length).heading+1,5+e()*2.5,3.7+e()*3.2,6+e()*2.5,n%3?"#e2cb9d":"#eac6a6","#aa6346","#5a7163")}for(let n=0;n<12;n++){const s=lt.at((.13+n*.072)%1*lt.length),r=n%3?1:-1;for(let a=0;a<5;a++)for(let o=0;o<10;o++){const c=me(s,r*(s.width/2+11+a*3.1),0,(o-5)*2.2);t.clear(c,2)&&(c.y=t.height(c.x,c.z)-.1,(o===0||o===9)&&i.pole.add(c.clone().add(it(0,.84,0)),it(.14,1.78,.14),"#84694d"),i.pole.add(c.clone().add(it(0,.48,0)),it(.15,1.02,.15),"#756143"),i.rock.add(c.clone().add(it(0,1.16,0)),it(1.25,1.05,2.35),["#79864c","#6d834c","#8a914c"][o%3],s.heading))}}for(let n=0;n<17;n++){const s=t.beside(e(),n%2?1:-1,26+e()*25);t.clear(s,3.6)&&dg(i,s,4.3+e()*3,e()*we)}}function Cg(i,t){const e=Th[t];i.background=new Vt(e.haze),i.fog=new Do(e.haze,100,t==="kar"?550:630);const n=ug(i,e.sky,e.haze,e.seed),s=new uh("#eef7ff",t==="kar"?"#cbd8dd":"#c2ad82",1.84),r=new ao(t==="kar"?"#fff3dc":"#fff0cf",1.76);r.shadow.mapSize.set(768,768),r.shadow.camera.left=-26,r.shadow.camera.right=26,r.shadow.camera.top=26,r.shadow.camera.bottom=-26,r.shadow.camera.near=1,r.shadow.camera.far=133,r.shadow.normalBias=.08,r.shadow.bias=-3e-4,i.add(r,r.target,s);const a=yg(i,t),o=new lg;hg(i,a.center,354,-14,t==="kar"?115:t==="kanyon"?66:t==="sahil"?40:57,e.ridge,e.seed+2,t==="kar");const c=t==="sahil"?Eg(i,o,a):null;t==="orman"&&wg(o,a),t==="kanyon"&&Tg(o,a),t==="kar"&&Ag(o,a),t==="bag"&&Rg(o,a);const l=bg(i,o,t);o.finish(i);const u=it(42,72,28);r.position.copy(u);let h=!0;return{update(d,f,g){n.position.copy(f),c?.(d),l.update(g),h&&(r.position.copy(f).add(u),r.target.position.copy(f))},setQuality(d){h=d,r.castShadow=d}}}const Ct=(i,t,e)=>new k(i,t,e),pr=Ct(0,1,0),Pg=Math.PI*2;function Ah(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296)}function $t(i,t,e=0,n=0){return i.center.clone().addScaledVector(i.right,t).addScaledVector(i.tangent,n).addScaledVector(pr,e)}function As(i,t,e){const n=document.createElement("canvas");n.width=i,n.height=t;const s=n.getContext("2d");e(s);const r=new Oo(n);return r.colorSpace=ze,r.anisotropy=4,r}function Lg(){const i=Ah(8221);return As(256,100,t=>{t.fillStyle="#bcc4c7",t.fillRect(0,0,256,100);for(let e=5;e<253;e+=8)t.fillStyle="#64727b",t.fillRect(e,3,3,94),t.fillStyle="#d1d9d9",t.fillRect(e+3,4,1,91);t.fillStyle="#8b969c",t.fillRect(0,0,256,4),t.fillRect(0,94,256,6),t.fillStyle="#949fa3",t.fillRect(0,3,5,93),t.fillRect(251,3,5,93);for(let e=0;e<270;e++)t.fillStyle=i()>.45?"rgba(30,29,28,.18)":"rgba(245,240,220,.17)",t.fillRect(i()*256,i()*100,1,i()*6);t.fillStyle="#ecf0ec",t.font="bold 13px monospace",t.fillText("NK",13,24),t.fillStyle="#dadfdc",t.font="6px monospace",t.fillText("SNLU 017 2",152,18),t.fillRect(221,66,13,2),t.fillRect(221,71,9,1),t.fillRect(221,75,11,1);for(const e of[2,246])for(const n of[2,93])t.fillStyle="#5d696e",t.fillRect(e,n,7,4)})}const Dg=()=>As(64,64,i=>{const t=i.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"white"),t.addColorStop(.075,"rgba(255,255,255,.88)"),t.addColorStop(.2,"rgba(255,255,255,.33)"),t.addColorStop(.52,"rgba(255,255,255,.08)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,64,64)});class Ni{constructor(t,e,n=!1){this.geom=t,this.mat=e,this.shadow=n}items=[];orientation=new be;add(t,e,n,s=0,r){const a=this.orientation;a.position.copy(t),a.scale.copy(e),r?a.quaternion.copy(r):a.rotation.set(0,s,0),a.updateMatrix(),this.items.push({matrix:a.matrix.clone(),color:new Vt(n)})}finish(t){if(!this.items.length)return;const e=new Er(this.geom,this.mat,this.items.length);for(let n=0;n<this.items.length;n++)e.setMatrixAt(n,this.items[n].matrix),e.setColorAt(n,this.items[n].color);e.castShadow=this.shadow,e.receiveShadow=this.shadow,t.add(e),this.items.length=0}}function Ig(i){const t=new se(new xi(1500,36,16),new Ue({side:Ne,depthWrite:!1,fog:!1,vertexShader:"varying vec3 ray; void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 ray;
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
      }`}));return t.frustumCulled=!1,t.renderOrder=-10,i.add(t),t}function ni(i,t,e,n,s=0){const r=[],a=[],o=[],c=Math.ceil(lt.length/1.65);for(let h=0;h<=c;h++){const d=h/c*lt.length,f=lt.at(h===c?0:d),[g,_]=t(f);for(const[m,p]of[g,_].entries()){const y=$t(f,p,e+m*s);r.push(y.x,y.y,y.z),a.push(m,d)}if(h<c){const m=h*2;o.push(m,m+2,m+1,m+1,m+2,m+3)}}const l=new re;l.setAttribute("position",new Zt(r,3)),l.setAttribute("uv",new Zt(a,2)),l.setIndex(o),l.computeVertexNormals();const u=new se(l,n);return u.receiveShadow=!0,i.add(u),u}function Ug(){return new Ue({side:le,vertexShader:"varying vec2 road;varying vec3 wp;void main(){road=uv;wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}",fragmentShader:`varying vec2 road;varying vec3 wp;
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
      }`})}function Ng(i){return As(256,80,t=>{t.fillStyle="#121d25",t.fillRect(0,0,256,80),t.strokeStyle="#8c6942",t.lineWidth=3,t.strokeRect(2,2,252,76),i<0&&(t.translate(256,0),t.scale(-1,1)),t.fillStyle="#ffc376";for(let e=20;e<230;e+=77)t.beginPath(),t.moveTo(e,11),t.lineTo(e+25,11),t.lineTo(e+55,40),t.lineTo(e+25,69),t.lineTo(e,69),t.lineTo(e+30,40),t.closePath(),t.fill()})}function Fg(i,t="liman"){if(t!=="liman")return Cg(i,t);const e=Ah(67123),n=Ig(i);i.background=new Vt("#345676"),i.fog=new Lo("#416380",.0025);const s=new uh("#cbdaf9","#35455a",1.6);i.add(s);const r=new ao("#d7dff5",1.95);r.position.set(-90,150,65),r.target.position.set(0,4,0),i.add(r,r.target),r.shadow.mapSize.set(1024,1024),r.shadow.camera.left=-27,r.shadow.camera.right=27,r.shadow.camera.top=27,r.shadow.camera.bottom=-27,r.shadow.camera.far=260,r.shadow.normalBias=.06;const a=new ao("#ffa86d",.76);a.position.set(100,55,25),i.add(a);const o=new Sn({color:"white",roughness:.7,metalness:.25}),c=new Sn({color:"white",roughness:.82,metalness:.06}),l=new Ie({color:"white",toneMapped:!1}),u=new Cn(1,1,1),h=new Ni(u,o,!0),d=new Ni(u,c),f=new Ni(new ui(.5,.5,1,12),o,!0),g=new Ni(u,l),_=new Ni(new xi(.5,8,5),l),m=new Ni(u,new Sn({map:Lg(),roughness:.72,metalness:.17}),!0),p=(v,x,I,N,W,z=h)=>{const ot=x.clone().sub(v);ot.lengthSq()<1e-4||z.add(v.clone().lerp(x,.5),Ct(I,ot.length(),N),W,0,new An().setFromUnitVectors(pr,ot.normalize()))},y=(v,x,I,N)=>p(v,x,I,I,N,f),b=[],S=[],D=[],T=(v,x,I=.7)=>{const N=new Vt(x).convertLinearToSRGB();_.add(v,Ct(.26,.21,.26).multiplyScalar(I),x),b.push(v.x,v.y,v.z),S.push(N.r,N.g,N.b),D.push(I)},L=new se(new tn(2500,2500),new Ue({uniforms:{time:{value:0}},vertexShader:"varying vec3 wp;void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}",fragmentShader:`varying vec3 wp;uniform float time;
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
      }`}));L.rotation.x=-Math.PI/2,L.position.y=-2.5,i.add(L);const U=Ug();ni(i,v=>[-v.width/2,v.width/2],0,U);const E=v=>new Sn({color:v,side:le,roughness:.8,metalness:.12}),M=E("#4c5f70"),w=E("#435c6a"),P=E("#6a8996"),O=new Ie({color:"#b4c3c8",side:le}),q=new Ie({color:"#24ccc8",side:le,toneMapped:!1});for(const v of[-1,1])ni(i,x=>[v*(x.width/2+.46),v*(x.width/2+.46)],-1.25,M,1.25),ni(i,x=>[v*(x.width/2-.04),v*(x.width/2+.4)],.58,P),ni(i,x=>[v*(x.width/2-.04),v*(x.width/2-.04)],0,w,.59),ni(i,x=>[v*(x.width/2+.4),v*(x.width/2+.4)],0,w,.58),ni(i,x=>[v*(x.width/2-.08),v*(x.width/2-.08)],.28,q,.055),ni(i,x=>[v*(x.width/2-.57),v*(x.width/2-.47)],.018,O);const R=["#a0ffff","#5c888b"];for(let v=0;v<lt.length;v+=5.6){const x=lt.at(v),I=x.sector===1||x.sector===3;for(const N of[-1,1]){const W=N*(x.width/2-.055);if(g.add($t(x,W,.49),Ct(.075,.12,I?1.12:1.65),I?"#ffc075":"#45fff0",x.heading),Math.round(v/5.6)%2===0&&h.add($t(x,N*(x.width/2+.17),.37),Ct(.16,.75,.13),"#394c59",x.heading),x.sector===2){const z=lt.at(v+5.6),ot=N*(z.width/2+.16);p($t(x,N*(x.width/2+.16),1.17),$t(z,ot,1.17),.1,.12,"#839ba7"),h.add($t(x,N*(x.width/2+.16),.9),Ct(.13,.65,.12),"#73848b",x.heading)}}}for(let v=1;v<lt.length;v+=11){const x=lt.at(v);for(const I of[-1,1])g.add($t(x,I*x.width/6,.025),Ct(.16,.03,3.5),"#b0bcb6",x.heading)}for(let v=0;v<lt.length;v+=24){const x=lt.at(v),I=$t(x,-x.width*.31,-1.05),N=$t(x,x.width*.31,-1.05);p(I,N,.82,.8,"#52616e",d);for(const W of[I,N]){const z=W.y+3;d.add(Ct(W.x,W.y-z/2,W.z),Ct(1.72,z,2),"#566775",x.heading),d.add(Ct(W.x,-2.12,W.z),Ct(2.65,.68,3.15),"#525e65",x.heading)}}const B=[-1,1].map(v=>new Ie({map:Ng(v),side:le}));for(const v of[.16,.235,.365,.475,.59,.687,.742,.815,.865,.924]){const x=lt.at(v*lt.length),I=x.curvature>=0?-1:1,N=lt.at(v*lt.length-32),W=-I,z=$t(N,W*(N.width/2+1.12),2.32),ot=new se(new tn(4.5,1.4),B[I===1?1:0]);ot.position.copy(z),ot.rotation.y=N.heading+Math.PI,i.add(ot);for(const G of[-1.4,1.4]){const J=$t(N,W*(N.width/2+1.15)+G,.1);J.copy(z).addScaledVector(N.right,G),J.y-=1.6,Math.abs(J.clone().sub(N.center).dot(N.right))<N.width/2&&J.addScaledVector(N.right,W*.85),h.add(J,Ct(.12,1.8,.18),"#576679",N.heading)}}const H=[],V=As(128,256,v=>{v.fillStyle="#0c6869",v.fillRect(0,0,128,256),v.strokeStyle="#6af3ed",v.lineWidth=5,v.strokeRect(3,3,122,250),v.strokeStyle="#b1ffec",v.lineWidth=9,v.lineJoin="miter";for(const x of[45,122,199])for(const I of[37,90])v.beginPath(),v.moveTo(I-16,x+12),v.lineTo(I,x-10),v.lineTo(I+16,x+12),v.stroke()});for(const v of lt.strips){const x=new dn,I=[],N=[],W=[],z=12;for(let st=0;st<=z;st++){const tt=lt.at(v.s+st/z*v.length);for(const[ht,Nt]of[-1,1].entries()){const Dt=$t(tt,v.offset+Nt*v.width/2,.031);I.push(Dt.x,Dt.y,Dt.z),N.push(ht,st/z)}if(st<z){const ht=st*2;W.push(ht,ht+1,ht+2,ht+1,ht+3,ht+2)}}const ot=new re;ot.setAttribute("position",new Zt(I,3)),ot.setAttribute("uv",new Zt(N,2)),ot.setIndex(W),x.add(new se(ot,new Ie({map:V,color:R[0],side:le})));const G=lt.at(v.s+v.length*.51),J=new se(new tn(v.width*.85,.2),new Ie({color:"#9bafae",side:le}));J.rotation.order="YXZ",J.rotation.y=G.heading,J.rotation.x=-Math.PI/2,J.position.copy($t(G,v.offset,.058)),J.visible=!1,x.add(J),H.push(x),i.add(x)}const $=lt.at(0);for(let v=0;v<28;v++)for(let x=0;x<3;x++)(v+x)%2===0&&g.add($t($,(v-13.5)*.52,.026,(x-1)*.48),Ct(.5,.024,.47),"#d9e1df",$.heading);for(const v of[-1,1]){const x=v*($.width/2+1.15);h.add($t($,x,3.25),Ct(.72,7,1),"#46525f",$.heading);for(const I of[-.45,.45])p($t($,x,0,I),$t($,x-v*1.5,6.64,I),.14,.16,"#9a785d");g.add($t($,x-v*.39,3.6),Ct(.06,4.2,.24),"#78e4d9",$.heading)}for(const v of[-.48,.48])p($t($,-9.1,7.14,v),$t($,9.1,7.14,v),.27,.22,"#53626b");for(let v=-9;v<9;v+=1.5)p($t($,v,6.38,.49),$t($,v+1.5,7.14,.49),.1,.11,"#9da9a9"),p($t($,v+1.5,7.14,.49),$t($,v+1.5,6.38,.49),.1,.11,"#7e9196");p($t($,-9.15,6.37,.48),$t($,9.15,6.37,.48),.18,.2,"#657a80");const et=(v,x,I,N,W)=>{const z=As(512,96,ot=>{ot.fillStyle=W,ot.fillRect(0,0,512,96),ot.fillStyle=N,ot.fillRect(0,91,512,3),ot.font="bold 48px sans-serif",ot.textAlign="center",ot.textBaseline="middle",ot.fillText(I,256,48,470)});return new se(new tn(v,x),new Ie({map:z,side:le}))},bt=et(6.7,1.23,"BAŞLANGIÇ","#c8fcf0","#1a333c");bt.position.copy($t($,0,6.79,-.59)),bt.rotation.y=$.heading+Math.PI,i.add(bt);const Ot=(v,x,I)=>{const N=lt.near(v,x,0);return Math.hypot(N.center.x-v,N.center.z-x)>N.width/2+I},Ft=(v,x,I,N,W=1.85)=>{d.add(Ct(v,-.7,x),Ct(I,W+2.8,N),"#415361"),d.add(Ct(v,.79+W*.45,x),Ct(I+.38,.22,N+.48),"#758088")};Ft(-66,55,25,152),Ft(-149,132,55,102),Ft(38,63,26,94);for(const[v,x,I,N,W]of[[-53.35,-9,124,18,"#ffb366"],[24.8,25,108,19,"#47e2d7"]])for(let z=x;z<=I;z+=N)h.add(Ct(v,2.12,z),Ct(.46,.57,1.7),"#394f62"),g.add(Ct(v+(v<0?.25:-.25),2.13,z),Ct(.1,.18,1.26),W),T(Ct(v+(v<0?.34:-.34),2.14,z),W,.9);const zt=(v,x,I,N,W,z)=>{const ot=(G,J,st)=>Ct(v+G*Math.cos(z)+st*Math.sin(z),J,x-G*Math.sin(z)+st*Math.cos(z));d.add(ot(0,N*.5,0),Ct(I,N,W),"#384d5f",z),h.add(ot(0,N+.35,0),Ct(I+1.3,.7,W+.9),"#5c6f7a",z);for(let G=-I/2+2;G<I/2;G+=4)d.add(ot(G,N*.5,-W/2-.08),Ct(.23,N,.24),"#61727c",z),g.add(ot(G,N*.69,-W/2-.16),Ct(1.5,.58,.1),e()>.4?"#ffd191":"#91d0e2",z);for(let G=0;G<4;G++)h.add(ot((e()-.5)*I*.68,N+1.05,(e()-.5)*W*.63),Ct(2+e()*3,1.45,2),"#657780",z)};zt(-102,81,42,13,20,-.16),zt(-171,151,31,18,25,.06),zt(88,66,43,15,26,-.2);const Ht=["#654c4b","#916551","#536777","#435b69","#5e7376","#817057","#3b6167","#53586c"],j=(v,x,I=1)=>{for(let N=0;N<I;N++){const W=v.clone();W.y+=N*2.66,m.add(W,Ct(12,2.6,2.55),Ht[Math.floor(e()*Ht.length)],x)}};for(let v=-70;v<=-58;v+=3.2)for(let x=-9;x<120;x+=13)e()>.19&&j(Ct(v,3.18,x),Math.PI/2,1+Math.floor(e()*3));for(let v=30;v<47;v+=3.2)for(let x=25;x<108;x+=13)e()>.23&&Ot(v,x,8)&&j(Ct(v,3.2,x),Math.PI/2,1+Math.floor(e()*3));for(let v=.211*lt.length;v<.414*lt.length;v+=13.4){const x=lt.at(v);for(const I of[-1,1]){const N=$t(x,I*(x.width/2+6.2));N.y=x.center.y-.8,d.add(N,Ct(8.4,2,14.3),"#54616c",x.heading);for(let W=0;W<2;W++){const z=$t(x,I*(x.width/2+4+2.9*W),1.54);j(z,x.heading+Math.PI/2,e()>.44?3:2)}}}function nt(v,x,I,N,W,z){const ot=(Q,Rt,F)=>Ct(v+I*(Q*Math.cos(N)+F*Math.sin(N)),1.62+Rt*I,x+I*(-Q*Math.sin(N)+F*Math.cos(N))),G=(Q,Rt,F,dt=W)=>p(ot(Q[0],Q[1],Q[2]),ot(Rt[0],Rt[1],Rt[2]),F*I,F*I,dt),J=(Q,Rt,F,dt,gt,vt,pt,at=h)=>at.add(ot(Q,Rt,F),Ct(dt*I,gt*I,vt*I),pt,N),st="#646c72",tt="#7c6257",ht="#916752";for(const Q of[-1,1]){for(const Rt of[-1,1]){const F=Q*5,dt=Rt*4.2;J(F,.52,dt,3.5,1.04,2.13,"#364753"),J(F,1.43,dt,1.55,1.24,1.4,"#7d7667"),G([F,1.7,dt],[Q*3.6,19.3,Rt*3.2],1.03),J(F,.46,dt+1.03,1.45,.36,.15,"#bf965f")}G([Q*4.86,3.2,-4.1],[Q*3.65,18.3,3.3],.31,tt),G([Q*4.86,3.2,4.1],[Q*3.65,18.3,-3.3],.31,tt)}for(const Q of[-1,1]){G([-4.75,4.1,Q*4.05],[3.6,19,Q*3.23],.48),G([4.75,4.1,Q*4.05],[-3.6,19,Q*3.23],.48),G([-10,19.35,Q*2.16],[28,19.35,Q*2.16],.54,ht),G([-10,21.8,Q*2.16],[28,21.32,Q*2.16],.36,ht);for(let Rt=-10;Rt<27.5;Rt+=3.8)G([Rt,19.4,Q*2.16],[Rt+1.9,21.57,Q*2.16],.158,ht),G([Rt+1.9,21.57,Q*2.16],[Rt+3.8,19.4,Q*2.16],.158,ht);G([-2.8,20,Q*2.11],[-2.6,33.8,Q*1.4],.41,ht),G([1.2,20,Q*2.1],[-2.6,33.8,Q*1.4],.22,ht),G([-2.6,33.8,Q*1.4],[26.5,21.3,Q*2.1],.12,st),G([-2.6,33.8,Q*1.4],[14.6,21.43,Q*2.1],.093,st),G([-2.6,33.8,Q*1.4],[-9.6,21.8,Q*2.1],.12,st)}for(let Q=-10;Q<28;Q+=3.8)G([Q,19.45,-2.12],[Q,19.45,2.12],.22,ht);J(-6.2,22.32,0,5,2.68,4.23,"#8e7267"),J(-6.2,23.84,0,5.49,.42,4.74,"#4d606d");for(const Q of[-1,1])J(-6.2,22.44,Q*2.13,3.67,.59,.06,"#b2cacd",g);J(13.6,19.04,0,3.5,.87,4.57,"#64727a"),J(13.6,17.9,2.35,1.23,1.55,1.05,"#a58a69"),J(13.6,18.11,2.9,.97,.47,.06,"#b9dccf",g);const Nt=7+z%3*1.25;for(const Q of[-1,1])G([13.6,18.9,Q*1.3],[13.6,Nt,Q*1.3],.058,"#798890");J(13.6,Nt,0,2.55,.42,4.4,"#b78756"),T(ot(-2.6,34,0),"#ff7a64",I*1.5),T(ot(27.7,21.7,0),"#ff8d64",I);for(const Q of[-8,3,24])J(Q,19,-2.35,1.02,.19,.46,"#ffd293",g),T(ot(Q,18.86,-2.51),"#ffb86d",I*1.7);const Dt=et(3.5*I,.84*I,"NK / "+String(z).padStart(2,"0"),"#e2d4be","#4f5559");Dt.position.copy(ot(-6,21.7,-2.15)),Dt.rotation.y=N+Math.PI,i.add(Dt)}nt(-56,28,1.29,-.17,"#4c5965",4),nt(-59,76,1.08,-.1,"#596675",6),nt(-65,117,.96,.04,"#505a68",8),nt(42,104,1.05,2.65,"#596471",9),nt(-149,136,1.48,-.32,"#4e5e6b",12),nt(214,223,.96,2.8,"#596576",15),nt(310,-152,1.3,-.45,"#576471",18);for(const v of[.666,.706,.748,.786,.838,.869]){const x=lt.at(v*lt.length),I=v<.755?1:-1,N=$t(x,I*(x.width/2+14)),W=8+e()*5;d.add(Ct(N.x,N.y-1.8,N.z),Ct(20,3.2,22),"#4b5864",x.heading),f.add(Ct(N.x,N.y+W/2,N.z),Ct(6.8,W,6.8),"#687680",x.heading),f.add(Ct(N.x,N.y+W,N.z),Ct(7.18,.24,7.18),"#92a0a8",x.heading);for(let G=1;G<=3;G++)f.add(Ct(N.x,N.y+W*G/4,N.z),Ct(6.91,.14,6.91),"#414f5d",x.heading);const z=$t(x,I*(x.width/2+21)),ot=14+e()*11;f.add(Ct(z.x,z.y+ot/2,z.z),Ct(2,ot,2),"#6c717a");for(let G=0;G<3;G++)f.add(Ct(z.x,z.y+ot-1-G*1.48,z.z),Ct(2.03,.65,2.03),"#98685f");if(T(Ct(z.x,z.y+ot+.21,z.z),"#ff6859",1.27),y($t(x,I*(x.width/2+3),2.1),$t(x,I*(x.width/2+8),2.1),.66,"#8a8074"),v===.706||v===.838){for(const G of[-1,1]){const J=G*(x.width/2+2.1);for(const st of[-1.08,1.08])h.add($t(x,J,3.43,st),Ct(.38,7.45,.42),"#687681",x.heading)}for(const[G,J]of[-1.05,0,1.03].entries())y($t(x,-x.width/2-3.6,7.1,J),$t(x,x.width/2+3.6,7.1,J),G===1?.71:.44,"#857d74");for(let G=-x.width/2;G<=x.width/2;G+=2.7)p($t(x,G,6.7,-1.31),$t(x,G,6.7,1.32),.14,.18,"#475865");T($t(x,x.width/2+1.67,7.62),"#f78368",.95)}}for(let v=0;v<141;v++){const x=v/141*Pg+.013*e(),I=270+e()*168,N=138+Math.cos(x)*I,W=27+Math.sin(x)*I,z=7+e()*16,ot=8+e()*18,G=4+Math.pow(e(),2)*32,J=e()>.48?"#475768":"#3a4e62";d.add(Ct(N,G/2-2.4,W),Ct(z,G,ot),J),v%7===0&&(h.add(Ct(N,G+.4,W),Ct(.35,6,.35),"#5e6874"),T(Ct(N,G+3.43,W),"#f08269",1.24));for(let st=0;st<Math.min(6,G/3);st++)for(let tt=0;tt<Math.min(5,z/3);tt++)e()>.6&&g.add(Ct(N-z/2+1.35+tt*2.75,st*2.8+.65,W-ot/2-.04),Ct(1.18,.58,.08),e()>.63?"#ffce96":"#9bd2df"),e()>.72&&g.add(Ct(N+z/2+.04,st*2.8+.62,W-ot/2+1.4+tt*2.48),Ct(.08,.58,1.12),"#b5d7dc")}const yt=new dn;i.add(yt);const Lt=(v,x,I,N,W)=>{const z=new se(u,new Sn({color:W,roughness:.65,metalness:.25}));z.scale.set(v,x,I),z.position.copy(N),yt.add(z)},St=new ah;St.moveTo(-15,-2.3),St.lineTo(10,-2.3),St.lineTo(16.5,-.77),St.lineTo(18,0),St.lineTo(16.5,.77),St.lineTo(10,2.3),St.lineTo(-15,2.3),St.closePath();const Yt=new se(new Go(St,{depth:2,bevelEnabled:!0,bevelSegments:1,steps:1,bevelSize:.44,bevelThickness:.39}),new Sn({color:"#354f5b",roughness:.6}));Yt.rotation.x=-Math.PI/2,Yt.position.y=-.15,yt.add(Yt),Lt(4.6,3.45,4,Ct(-10.2,3.1,0),"#928e87"),Lt(5.3,.5,4.6,Ct(-10.2,5.06,0),"#3b535f"),Lt(3.8,.64,.09,Ct(-10.1,4.26,-2.04),"#d9b784");for(let v=0;v<3;v++)Lt(5,2,3.5,Ct(-3+v*5.34,2.8,0),Ht[v]);yt.rotation.y=-.24,yt.position.set(-103,-2.1,82);for(let v=13;v<lt.length;v+=38){const x=lt.at(v),I=Math.floor(v/38)%3===1?-1:1,N=I*(x.width/2+1),W=$t(x,N,0),z=$t(x,N-I*.8,5.65,.12);h.add($t(x,N,.36),Ct(.42,.72,.44),"#53636c",x.heading),y(W,$t(x,N,5.05),.148,"#66757e"),p($t(x,N,5),z,.105,.12,"#80929a"),h.add(z,Ct(.65,.14,.46),"#51616e",x.heading),g.add(z.clone().addScaledVector(pr,-.072),Ct(.55,.04,.37),"#ffddaf",x.heading),T(z.clone().addScaledVector(pr,-.1),"#ffd09c",1.22)}const ee=new re;ee.setAttribute("position",new Zt(b,3)),ee.setAttribute("tint",new Zt(S,3)),ee.setAttribute("size",new Zt(D,1));const Bt=new Fc(ee,new Ue({uniforms:{density:{value:1}},transparent:!0,depthWrite:!1,blending:ma,vertexShader:`attribute vec3 tint;attribute float size;varying vec3 c;uniform float density;
      void main(){c=tint;vec4 mv=modelViewMatrix*vec4(position,1.);mv.z+=.24;gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp(size*1050.*density/max(8.,-mv.z),5.,90.);}`,fragmentShader:`varying vec3 c;void main(){
      vec2 p=gl_PointCoord*2.-1.;float r=length(p);
      float lens=exp(-r*5.2)*(1.-smoothstep(.65,1.,r));
      float core=exp(-r*22.);
      gl_FragColor=vec4(mix(c,vec3(1.,.96,.83),core*.64),lens*.89+core*.40);}`}));i.add(Bt);const ct=[],C=[];for(const v of[.731,.804,.861]){const x=lt.at(v*lt.length);for(let I=0;I<7;I++){const N=$t(x,x.width/2+3.8+I*.15,1+I*.52,I*.31);ct.push(N.x,N.y,N.z),C.push(1.05+I*.14)}}const rt=new re;rt.setAttribute("position",new Zt(ct,3)),rt.setAttribute("size",new Zt(C,1));const ft=new Fc(rt,new Ue({uniforms:{time:{value:0},sprite:{value:Dg()}},transparent:!0,depthWrite:!1,vertexShader:"attribute float size;uniform float time;void main(){vec3 p=position;p.x+=sin(time*.49+p.y)*.47;p.y+=sin(time*.66+p.z)*.4;vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;gl_PointSize=clamp(740.*size/max(7.,-mv.z),2.,70.);}",fragmentShader:"uniform sampler2D sprite;void main(){gl_FragColor=vec4(.63,.73,.8,texture2D(sprite,gl_PointCoord).a*.16);}"}));i.add(ft);const xt=[],ut=[];for(let v=0;v<300;v++){const x=(e()-.5)*46,I=(e()-.5)*46,N=e()*25;for(const W of[0,1])xt.push(x+W*.037,N-W*.38,I+W*.021),ut.push(N)}const Tt=new re;Tt.setAttribute("position",new Zt(xt,3)),Tt.setAttribute("fall",new Zt(ut,1));const mt=new Fo(Tt,new Ue({uniforms:{time:{value:0}},transparent:!0,depthWrite:!1,vertexShader:"attribute float fall;uniform float time;varying float fade;void main(){vec3 p=position;p.y+=mod(fall-time*13.,25.)-fall-5.;vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;fade=smoothstep(1.,9.,-mv.z);}",fragmentShader:"varying float fade;void main(){gl_FragColor=vec4(.55,.75,.84,.15*fade);}"}));mt.frustumCulled=!1,i.add(mt);for(const v of[h,d,f,g,_,m])v.finish(i);let wt=!0;return{update(v,x,I){n.position.copy(x),yt.position.x=-113+Math.sin(v*.022)*27,yt.position.y=-2.11+Math.sin(v*.68)*.07,L.material.uniforms.time.value=v,ft.material.uniforms.time.value=v,mt.material.uniforms.time.value=v,mt.position.set(Math.round(x.x/12)*12,x.y,Math.round(x.z/12)*12),wt&&(r.position.set(x.x-64,x.y+112,x.z+53),r.target.position.copy(x));for(let N=0;N<H.length;N++){const W=!!I?.[N],z=H[N];z.children[1].visible!==W&&(z.children[1].visible=W,z.children[0].material.color.set(W?R[1]:R[0]))}},setQuality(v){wt=v,r.castShadow=v,Bt.material.uniforms.density.value=v?1:.69,ft.visible=v,mt.geometry.setDrawRange(0,v?600:120)}}}function Og(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new re;let l=0;for(let u=0;u<i.length;++u){const h=i[u];let d=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in h.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(h.morphAttributes[f])}if(t){let f;if(e)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,u),l+=f}}if(e){let u=0;const h=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let g=0;g<f.count;++g)h.push(f.getX(g)+u);u+=i[d].attributes.position.count}c.setIndex(h)}for(const u in r){const h=wl(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(const u in a){const h=a[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<h;++d){const f=[];for(let _=0;_<a[u].length;++_)f.push(a[u][_][d]);const g=wl(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function wl(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const u=i[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}const a=new t(r),o=new He(a,e,n);let c=0;for(let l=0;l<i.length;++l){const u=i[l];if(u.isInterleavedBufferAttribute){const h=c/e;for(let d=0,f=u.count;d<f;d++)for(let g=0;g<e;g++){const _=u.getComponent(d,g);o.setComponent(d+h,g,_)}}else a.set(u.array,c);c+=u.count*e}return s!==void 0&&(o.gpuType=s),o}const fo=[{id:"rally",name:"Yelkovan RS",description:"Klasik ralli kupesi",color:"#e35e33"},{id:"hatch",name:"Çakıl 5",description:"Kısa dingilli hatchback",color:"#22a88e"},{id:"gt",name:"Poyraz GT",description:"Arkadan motorlu spor otomobil",color:"#f3ae2d"}],Ee="#202431",Tl="#23252b",On="#fff0cf",ln="#bdc7c5",po="#272936",Bg=(i,t,e)=>"#"+new Vt(i).lerp(new Vt(t),e).getHexString(),pa=i=>new k(...i);class Rh{geometries=[];add(t,e,n=[0,0,0],s=[0,0,0]){const r=t.index?t.toNonIndexed():t;r!==t&&t.dispose();const a=new he().compose(pa(n),new An().setFromEuler(new en(...s)),new k(1,1,1));r.applyMatrix4(a);for(const l of Object.keys(r.attributes))l!=="position"&&l!=="normal"&&r.deleteAttribute(l);r.hasAttribute("normal")||r.computeVertexNormals();const o=new Vt(e),c=new Float32Array(r.getAttribute("position").count*3);for(let l=0;l<c.length;l+=3)c[l]=o.r,c[l+1]=o.g,c[l+2]=o.b;r.setAttribute("color",new He(c,3)),this.geometries.push(r)}box(t,e,n,s=[0,0,0]){this.add(new Cn(...e),n,t,s)}quad(t,e,n,s,r){const a=new re;a.setAttribute("position",new Zt([...t,...e,...s,...e,...n,...s],3)),this.add(a,r)}cylinder(t,e,n,s,r,a,o=18){this.add(new ui(e,n,s,o),a,t,r)}beam(t,e,n,s,r=6){const a=pa(e).sub(pa(t)),o=new ui(n,n,a.length(),r);o.applyQuaternion(new An().setFromUnitVectors(new k(0,1,0),a.normalize())),this.add(o,s,[(t[0]+e[0])/2,(t[1]+e[1])/2,(t[2]+e[2])/2])}finish(){const t=Og(this.geometries);return this.geometries.forEach(e=>e.dispose()),this.geometries=[],t}}const Ch={rally:{length:4.22,width:1.94,axle:1.26,radius:.36,roof:1.43,winBack:-1.44,roofBack:-.72,roofFront:.21,winFront:.91,sill:.86,tail:.81,nose:.76},hatch:{length:3.55,width:1.86,axle:1.17,radius:.355,roof:1.54,winBack:-1.58,roofBack:-1.32,roofFront:.21,winFront:.85,sill:.9,tail:.94,nose:.76},gt:{length:4.47,width:2.02,axle:1.32,radius:.365,roof:1.18,winBack:-1,roofBack:-.51,roofFront:.23,winFront:1.01,sill:.73,tail:.76,nose:.54}},Fi=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e],zg=["1110111","0010010","1011101","1011011","0111010","1101011","1101111","1010010","1111111","1111011"];function Al(i,t,e,n,s,r){const a=[[0,2,1.5,.36],[-.85,1,.35,1.65],[.85,1,.35,1.65],[0,0,1.5,.36],[-.85,-1,.35,1.65],[.85,-1,.35,1.65],[0,-2,1.5,.36]];[...t].forEach((o,c)=>{[...zg[Number(o)]].forEach((l,u)=>{if(l!=="1")return;const[h,d,f,g]=a[u],_=(h+2.9*(c-(t.length-1)/2))*n;s==="tail"?i.box([e[0]-_,e[1]+d*n,e[2]],[f*n,g*n,.006],r):i.box([e[0],e[1]+d*n,e[2]+(s==="right"?-_:_)],[.006,g*n,f*n],r)})})}function kg(i,t,e,n){const s=Ch[t],r=s.length/2,a=s.width/2,o=String(n).padStart(2,"0").slice(-2),c=t==="gt"?.21:.29,l=s.radius+.046,u=R=>a*(1-.09*Math.pow(Math.abs(R/r),3)),h=R=>R<0?Pe.lerp(s.sill,s.tail,Math.pow(-R/r,2)):Pe.lerp(s.sill,s.nose,Math.pow(R/r,1.65)),d=R=>Math.min(Math.abs(R-s.axle),Math.abs(R+s.axle)),f=R=>{const B=d(R);return B<l?s.radius+Math.sqrt(Math.max(0,l*l-B*B)):c},g=new Set([-r,-r+.09,-r+.25,-.63,0,.63,r-.25,r-.09,r]);for(const R of[-s.axle,s.axle]){g.add(R-l-.012),g.add(R+l+.012);for(let B=0;B<=12;B++)g.add(R+l*Math.cos(B*Math.PI/12))}const _=[...g].sort((R,B)=>R-B);function m(R,B){const H=u(R),V=h(R),$=f(R),et=Math.max(V-.105,$+.068);return[[B*H*.8,V,R],[B*H*.925,V+.021,R],[B*H,et,R],[B*H*.985,$,R],[B*(H-.185),$+.015,R]]}for(let R=0;R+1<_.length;R++){const B=_[R],H=_[R+1],V=m(B,-1),$=m(B,1),et=m(H,-1),bt=m(H,1);i.quad(V[0],et[0],bt[0],$[0],e);for(const Ot of[-1,1]){const Ft=Ot===1?$:V,zt=Ot===1?bt:et;for(let Ht=0;Ht<4;Ht++){const j=Ht===3?Ee:Ht===1?Bg(e,On,.07):e;Ot===1?i.quad(Ft[Ht],zt[Ht],zt[Ht+1],Ft[Ht+1],j):i.quad(Ft[Ht+1],zt[Ht+1],zt[Ht],Ft[Ht],j)}}if((H<=s.winBack||B>=s.winFront)&&t!=="hatch"){const Ot=t==="gt"?[[-.23,-.085],[.085,.23]]:[[-.2,.045],[.07,.095]];for(const[Ft,zt]of Ot)i.quad([Ft,h(B)+.005,B],[Ft,h(H)+.005,H],[zt,h(H)+.005,H],[zt,h(B)+.005,B],On)}}for(const R of[-1,1]){const B=r*R,H=u(B),V=h(B);i.quad([-H*.985,c,B],[H*.985,c,B],[H,V-.09,B],[-H,V-.09,B],e),i.quad([-H,V-.09,B],[H,V-.09,B],[H*.8,V,B],[-H*.8,V,B],e);for(const $ of[-s.axle,s.axle])for(let et=0;et<12;et++){const bt=Ot=>{const Ft=Ot*Math.PI/12,zt=$+l*Math.cos(Ft);return[R*(u(zt)+.006),s.radius+l*Math.sin(Ft),zt]};i.beam(bt(et),bt(et+1),.023,t==="gt"?e:Ee,4)}}i.box([0,c+.1,0],[s.width-.41,.18,s.length-.11],Ee);const p=t==="rally"?.8:t==="gt"?.88:.86,y=a*(t==="gt"?.92:.88),b=y*p,S=s.sill+.024,D=s.roof-.038,T=R=>[R*y,S,s.winBack],L=R=>[R*b,D,s.roofBack],U=R=>[R*y,S,s.winFront],E=R=>[R*b,D,s.roofFront],M=(R,B,H,V,$)=>{const et=$?"#253b49":"#304b59",bt=$?"#405b6c":"#6b91a3",Ot=.72,Ft=Fi(R,V,Ot),zt=Fi(B,H,Ot);i.quad(R,B,zt,Ft,et),i.quad(Ft,zt,H,V,bt),i.beam(R,B,.024,t==="rally"?ln:Ee),i.beam(V,H,.031,e),i.beam(R,V,.043,e),i.beam(B,H,.043,e)};M(U(1),U(-1),E(-1),E(1),!1),M(T(-1),T(1),L(1),L(-1),!1);for(let R=1;R<=4;R++){const B=R*.16,H=Fi(T(-1),L(-1),B),V=Fi(T(1),L(1),B);H[2]-=.007,V[2]-=.007,i.beam(H,V,.005,"#70858a",4)}for(const R of[-1,1]){M(T(R),U(R),E(R),L(R),!0),i.beam(Fi(T(R),U(R),.43),Fi(L(R),E(R),.41),t==="hatch"?.057:.037,t==="rally"?ln:Ee,5);const B=u(0);i.box([R*(B-.014),.45,0],[.052,.075,s.axle*1.37],t==="gt"?Ee:On),i.box([R*B,.755,-.23],[.032,.033,.16],ln);const H=U(R);i.beam([H[0],s.sill+.055,H[2]-.17],[R*(a+.065),s.sill+.142,H[2]-.21],.025,Ee),i.box([R*(a+.09),s.sill+.156,H[2]-.215],[.14,.1,.19],t==="rally"?ln:e),i.box([R*(a+.089),s.sill+.157,H[2]-.314],[.113,.073,.01],"#657f8a");const V=R*(B+.02),$=t==="gt"?.54:.605;i.cylinder([V,$,0],.192,.192,.013,[0,0,Math.PI/2],On,20),Al(i,o,[V+R*.014,$,0],.04,R>0?"right":"left","#26313b")}const w=t==="hatch"?"#f5edcf":e;if(i.box([0,s.roof-.026,(s.roofBack+s.roofFront)/2],[b*2,.069,s.roofFront-s.roofBack+.032],w),t!=="hatch"){const R=(s.roofBack+s.roofFront)/2,B=s.roofFront-s.roofBack+.025;for(const H of t==="gt"?[-.16,.16]:[-.077,.084])i.box([H,s.roof+.012,R],[t==="gt"?.14:H<0?.25:.028,.008,B],On)}const P=-r-.018,O=r+.018,q=(R,B,H,V,$)=>{i.cylinder([R,B,H],V+.031,V+.031,.06,[Math.PI/2,0,0],Ee,16),i.cylinder([R,B,H+Math.sign(H)*.04],V,V,.032,[Math.PI/2,0,0],$,16)};i.box([0,c+.043,P],[s.width*.91,.1,.12],t==="rally"?ln:Ee),i.box([0,c+.043,O],[s.width*.91,.1,.12],t==="rally"?ln:Ee),i.box([0,s.nose-.18,O],[s.width*.7,.17,.04],po);for(let R=0;R<3;R++)i.box([0,s.nose-.235+R*.047,O+.026],[s.width*.62,.012,.016],ln);i.box([0,s.tail-.23,P],[.61,.187,.045],On),i.box([.269,s.tail-.231,P-.025],[.054,.164,.01],"#38618a"),Al(i,"06"+o,[0,s.tail-.23,P-.03],.024,"tail",Ee);for(const R of[-1,1])if(t==="rally")q(R*.7,s.nose-.11,O,.128,"#fff3cf"),q(R*.32,s.nose-.19,O+.083,.103,"#ffd979"),i.box([R*.645,s.tail-.12,P],[.42,.14,.052],Ee),i.box([R*.68,s.tail-.12,P-.03],[.23,.095,.039],"#df3026"),i.box([R*.519,s.tail-.12,P-.031],[.08,.095,.04],"#ffac39"),i.box([R*.6,c+.055,P-.07],[.09,.16,.082],Ee),i.box([R*.84,.225,-s.axle-.32],[.24,.25,.052],"#30323a");else if(t==="hatch")i.box([R*.63,s.nose-.13,O+.024],[.32,.176,.058],On),i.box([R*.76,s.tail-.16,P-.024],[.174,.3,.055],Ee),i.box([R*.76,s.tail-.1,P-.061],[.14,.14,.045],"#f04337"),i.box([R*.76,s.tail-.235,P-.061],[.14,.083,.045],"#ff9c3b"),i.box([R*.83,.286,0],[.12,.13,1.62],Ee);else{i.box([R*.64,s.nose-.095,O+.024],[.38,.06,.057],"#f0fcf5",[0,0,-R*.1]);for(const B of[.55,.79])q(R*B,s.tail-.14,P,.071,"#ff493c");i.box([R*.72,s.tail+.12,-r+.235],[.064,.27,.13],Ee);for(let B=0;B<3;B++)i.box([R*.67,s.tail+.024,-1.64+B*.075],[.31,.02,.027],po)}if(t==="gt"&&i.box([0,s.tail+.256,-r+.19],[1.89,.076,.255],Ee,[-.11,0,0]),t==="hatch"&&i.box([0,s.roof-.01,s.roofBack-.105],[1.49,.078,.26],e,[.11,0,0]),t==="rally"){i.box([0,s.tail+.043,-r+.105],[1.43,.096,.14],e,[-.12,0,0]);for(const R of[-1,1])i.box([R*.29,s.sill+.008,1.03],[.32,.022,.07],Ee)}for(const R of t==="gt"?[-.48,.48]:[-.57])i.cylinder([R,.25,P-.06],.075,.078,.19,[Math.PI/2,0,0],ln,12),i.cylinder([R,.25,P-.162],.052,.052,.01,[Math.PI/2,0,0],Ee,12)}function Vg(i,t){const e=new Rh,n=[0,0,-Math.PI/2];e.cylinder([0,0,0],t*.93,t*.93,.278,n,Tl,22),e.cylinder([0,0,0],t,t,.195,n,"#29292c",24),e.cylinder([.114,0,0],t*.91,t,.046,n,Tl,24),e.cylinder([.142,0,0],t*.685,t*.72,.018,n,ln,22),e.cylinder([.154,0,0],t*.565,t*.565,.01,n,po,20);const s=i==="rally"?8:i==="gt"?5:6;for(let r=0;r<s;r++){const a=r*Math.PI*2/s;e.box([.164,Math.cos(a)*t*.34,Math.sin(a)*t*.34],[.024,t*.58,t*(i==="gt"?.13:.16)],i==="gt"?"#b7b3a7":On,[a,0,0])}return e.cylinder([.179,0,0],t*.18,t*.18,.028,n,i==="gt"?"#ed7e39":ln,10),e.finish()}function Gg(){const t=new Uint8Array(4096);for(let n=0;n<32;n++)for(let s=0;s<32;s++){const r=(s+.5)/32*2-1,a=(n+.5)/32*2-1,o=Math.pow(Math.abs(r),3.6)+Math.pow(Math.abs(a),4);t[(n*32+s)*4+3]=Math.round(175*(1-Pe.smoothstep(o,.31,1)))}const e=new Io(t,32,32);return e.magFilter=Ge,e.minFilter=Ge,e.needsUpdate=!0,e}function hs(i=!1,t="rally",e,n=7){const s=Ch[t],r=new dn,a=new dn,o=new dn;r.rotation.order="YXZ",r.name=t,o.position.y=-.8,r.add(o),o.add(a);const c=new Rh;kg(c,t,e??fo.find(m=>m.id===t).color,n);const l=i?new Ie({color:"#b6edf8",transparent:!0,opacity:.23,depthWrite:!1,side:le}):new Sn({vertexColors:!0,roughness:.55,metalness:.085,side:le}),u=new se(c.finish(),l);u.castShadow=!i,a.add(u),i&&a.add(new Fo(new vf(u.geometry,34),new No({color:"#e6f7ff",transparent:!0,opacity:.34,depthWrite:!1})));const h=new Er(Vg(t,s.radius),l,4);if(h.castShadow=!i,h.instanceMatrix.setUsage(Su),o.add(h),!i){const m=new se(new tn(s.width*1.22,s.length*1.12),new Ie({map:Gg(),transparent:!0,opacity:.8,depthWrite:!1}));m.rotation.x=-Math.PI/2,m.position.y=.046,m.renderOrder=1,o.add(m)}const d=new be;let f=0,g=0;function _(m,p,y,b,S=0,D=0){const T=Pe.clamp(m-f,0,.16);f=m,g=(g+p*T/s.radius)%(Math.PI*2);const L=Pe.clamp(S*.27,-.055,.055);a.rotation.z=L,a.rotation.x=b?-.009:0,a.position.y=Math.min(Math.abs(p)/40,1)*.008*Math.sin(m*22);let U=0;for(const E of[-1,1])for(const M of[-1,1]){d.position.set(M*(s.width*.5-.089),s.radius,E*s.axle);const w=E===1?-Pe.clamp(D||S*4,-1,1)*(y?.34:.25):0;d.rotation.set(g*(M===1?1:-1),w+(M===1?0:Math.PI),0,"YXZ"),d.updateMatrix(),h.setMatrixAt(U++,d.matrix)}h.instanceMatrix.needsUpdate=!0}return _(0,0,!1,!1),h.computeBoundingSphere(),{group:r,update:_}}const Oi=(i,t)=>1-Math.exp(-i*t),Hg=i=>i*i*(3-2*i);class Wg{constructor(t){this.camera=t}initialized=!1;mode="menu";yaw=0;gazeYaw=0;menuTime=0;distance=6.5;bankFrame=Vn();subject=new k;dest=new k;aim=new k;target=new k;offsetX=0;offsetY=0;lastAspect=0;reset(){this.initialized=!1,this.menuTime=0,this.distance=6.5}update(t,e,n,s,r=0){n=Pe.clamp(n,0,.1),this.subject.set(e.x,e.y,e.z);const a=Math.abs(e.speed??0),o=!this.initialized||this.camera.position.distanceToSquared(this.subject)>1024;t==="menu"&&this.mode!=="menu"&&(this.menuTime=0),t==="menu"&&!s&&(this.menuTime+=n);const c=lo(e.yaw,this.yaw);if(o)this.yaw=e.yaw,this.gazeYaw=e.yaw;else{this.yaw+=c*Oi(10,n);const q=Pe.clamp(c*.65,-.17,.17)*Math.min(a/30,1);this.gazeYaw+=lo(e.yaw+q,this.gazeYaw)*Oi(8,n)}const l=this.camera.aspect<.82;let u=0;(t==="menu"||t==="results")&&(u=1),t==="countdown"&&(u=s?0:1-Hg(Pe.clamp(r*1.17,0,1)));const h=this.yaw,d=Math.sin(h),f=Math.cos(h),g=-Math.sin(e.pitch??0);let _=l?7.15:6.5,m=l?2.8:2.55;if(u<1){const q=R=>{const B=e.x-d*R,H=e.z-f*R,V=lt.near(B,H,e.s,this.bankFrame),$=(B-V.center.x)*V.right.x+(H-V.center.z)*V.right.z;return Math.abs($)<V.width*.5-.37};if(!q(_)){let R=0,B=_;for(let H=0;H<6;H++){const V=(R+B)*.5;q(V)?R=V:B=V}_=Math.max(.65,R)}this.distance=o?_:Pe.lerp(this.distance,_,_<this.distance?1:Oi(5,n)),_=this.distance,m+=.12*(6.5-_)}const p=s?0:Math.sin(this.menuTime*.13)*.25,y=l?3.7:3.65+p,b=l?9:6.25,S=Pe.lerp(_,b,u),D=y*u,T=Pe.lerp(m,l?2.7:2.13,u);this.dest.set(e.x-d*S+f*D,e.y+T-S*g,e.z-f*S-d*D);const L=Pe.lerp(6.4,.45,u);this.aim.set(e.x+Math.sin(this.gazeYaw)*L,e.y+.47+g*L,e.z+Math.cos(this.gazeYaw)*L);const U=o||s&&this.mode!==t||t==="menu"&&this.mode!=="menu";U?(this.camera.position.copy(this.dest),this.target.copy(this.aim)):(this.camera.position.lerp(this.dest,Oi(t==="race"?24:7,n)),this.target.lerp(this.aim,Oi(t==="race"?22:8,n))),this.mode==="countdown"&&t==="race"&&s&&this.camera.position.copy(this.dest),this.camera.up.set(0,1,0),this.camera.lookAt(this.target);const E=s?62:59+Math.min(a/60,1)*5+(e.turbo?3:0),M=Pe.lerp(E,l?49:43.5,u),w=U?M:Pe.lerp(this.camera.fov,M,Oi(5,n)),P=-(l?.045:.198)*u,O=(l?.155:-.064)*u;if(Math.abs(w-this.camera.fov)>.005||Math.abs(P-this.offsetX)>15e-5||Math.abs(O-this.offsetY)>15e-5||this.lastAspect!==this.camera.aspect||!this.initialized){this.camera.fov=w;const q=this.camera.aspect;Math.abs(P)+Math.abs(O)>1e-4?this.camera.setViewOffset(q,1,P*q,O,q,1):this.camera.clearViewOffset(),this.camera.updateProjectionMatrix(),this.offsetX=P,this.offsetY=O,this.lastAspect=q}this.initialized=!0,this.mode=t}}const Xg={trophy:'<path d="M7 4h10v5c0 3-2 5-5 6-3-1-5-3-5-6ZM7 6H4v2c0 2 1.5 3.5 4 4m9-6h3v2c0 2-1.5 3.5-4 4m-4 3v4m-4 1h8"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.6 2.6 0 1 1 3.6 2.4c-.95.44-1.2 1.1-1.2 2.2m0 2.5h.02"/>',edit:'<path d="M4 7h16M4 17h16"/><rect x="7" y="4" width="3" height="6" rx=".7" fill="currentColor"/><rect x="14" y="14" width="3" height="6" rx=".7" fill="currentColor"/>',box:'<path d="m3.5 7.5 8.5-4 8.5 4v9l-8.5 4-8.5-4zM3.5 7.5l8.5 4 8.5-4m-8.5 4v9"/>',shield:'<path d="M12 2.5 20 6v6c0 4.1-3.8 7.2-8 9.5-4.2-2.3-8-5.4-8-9.5V6z"/>',wave:'<path d="M2 12c3-6 5-6 8 0s5 6 8 0l4-4M2 18c3-6 5-6 8 0"/>',check:'<path d="m5 12 4.3 4.2L19 7"/>',volume:'<path d="M4 10h3l5-4v12l-5-4H4z"/><path d="M16 8.5a5 5 0 0 1 0 7m2-10a8.5 8.5 0 0 1 0 13"/>',mute:'<path d="M4 10h3l5-4v12l-5-4H4z"/><path d="m17 10 4 4m0-4-4 4"/>',full:'<path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/>',exitfull:'<path d="M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5"/>',gamepad:'<path d="M7.3 7h9.4c1.8 0 2.8 1.3 3.4 3.8l1 4.5c.7 3.1-1.7 4.3-3.6 2.4L15 15H9l-2.6 2.7c-2 1.9-4.3.7-3.6-2.4l1-4.5C4.4 8.3 5.5 7 7.3 7Z"/><path d="M6 11h4m-2-2v4m7.5-2h.2m2.1 1.7h.2"/>',settings:'<path d="M4 7h8m5 0h3M4 17h3m5 0h8"/><circle cx="14.5" cy="7" r="2.5"/><circle cx="9.5" cy="17" r="2.5"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',play:'<path d="m7 4 13 8-13 8Z" fill="currentColor" stroke="none"/>',pause:'<path d="M8 5v14m8-14v14" stroke-width="3.5"/>',bolt:'<path d="m14 2-9 12h6l-1 8 9-13h-6z" fill="currentColor" stroke="none"/>',keyboard:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M5.5 9h.4m3.4 0h.4m3.4 0h.4m3.4 0h.4M6 12h.4m3.4 0h.4m3.4 0h.4M8 15h8"/>',flag:'<path d="M5 21V4m0 1c5-4 9 3 15-1v10c-6 4-10-3-15 1"/>',clock:'<circle cx="12" cy="13" r="7.5"/><path d="M10 2h4m-2 0v3m0 3v5l3.5 2"/>',left:'<path d="m15 5-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>',touch:'<path d="M8 12V5a2 2 0 0 1 4 0v7-3a2 2 0 0 1 3.7-1 2 2 0 0 1 3.1 1.7c1.7-.2 2.2 1.5 2.2 2.9v1.5c0 4.3-2 7.4-5.3 7.4h-2.8c-2 0-3.5-.8-5-2.8L4 14c-1.6-2.2 1.2-4 3-2.4L8 13"/>'},ye=i=>'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+Xg[i]+"</svg>",qg='<span class="brand" aria-label="Starlit Games"><svg viewBox="0 0 50 40" aria-hidden="true"><path fill="#dd422d" d="m0 32 11-25h15l-4 8h-7l-3 5h9l-5 12z"/><path fill="currentColor" d="m23 32 11-25h15l-4 8h-7l-2 4h7l-6 13z"/><path fill="#dd422d" d="M5 36h32l-1.4 3H3.5z"/></svg><span>STARLIT <b>GAMES</b></span></span>';function Yg(){const i={sound:!0,ghost:!0,reducedMotion:matchMedia("(prefers-reduced-motion: reduce)").matches,quality:matchMedia("(pointer: coarse)").matches?"low":"high"};try{const t=JSON.parse(localStorage.getItem("neon-akinti:settings")||"{}");for(const e of["sound","ghost","reducedMotion"])typeof t?.[e]=="boolean"&&(i[e]=t[e]);(t?.quality==="high"||t?.quality==="low")&&(i.quality=t.quality)}catch{}return i}const Rl=i=>(i/1e3).toLocaleString("tr-TR",{minimumFractionDigits:2,maximumFractionDigits:2})+" km",Cl=i=>i.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");function Pl(i){const t=ho(i);return`<svg viewBox="0 0 112 80" aria-hidden="true"><path d="${t.path}" fill="none" stroke="currentColor" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${t.start.x}" cy="${t.start.y}" r="4.8" fill="var(--red)" stroke="var(--paper)" stroke-width="2"/></svg>`}function $g(i){return`<svg viewBox="0 0 120 60" aria-hidden="true"><path d="${{rally:"M8 37 14 30 35 26 48 13 70 13 87 26 105 28 113 34 112 41 8 41Z",hatch:"M12 38 17 19 30 15 57 15 73 27 99 30 105 36 105 42 12 42Z",gt:"M5 37 13 32 39 27 57 18 80 19 95 27 109 29 116 34 113 41 5 41Z"}[i]}" fill="var(--livery)" stroke="currentColor" stroke-width="2.5"/><path d="${i==="hatch"?"M26 19 H55 L65 26 H24Z":i==="gt"?"M47 26 59 21 77 22 84 26Z":"M43 26 50 16 68 16 79 26Z"}" fill="currentColor"/><path d="M14 33 H98" stroke="#fff5d7" stroke-width="2.7"/>${[30,91].map(e=>`<circle cx="${e}" cy="40" r="8.5" fill="currentColor"/><circle cx="${e}" cy="40" r="4" fill="#dfd8c6"/>`).join("")}</svg>`}const Kg=[["sound","Ses","Motor ve yarış sesleri"],["ghost","Hayalet araç","En iyi turunun izini göster"],["reducedMotion","Azaltılmış hareket","Sabit görüş açısı ve sakin geçişler"]];function Zg(i){const t=document.querySelector("#ui"),e=Yg(),n={courseId:"sahil",carKind:"rally",mode:"single"};t.innerHTML=`
    <div class="scene-shade" aria-hidden="true"></div>
    <header class="topbar"><div class="identity">${qg}</div><div class="utilities">
      <button type="button" class="square" data-action="controls" aria-label="Kontroller" title="Kontroller">${ye("gamepad")}</button>
      <button type="button" class="square" data-action="settings" aria-label="Ayarlar" title="Ayarlar">${ye("settings")}</button>
      <button type="button" class="square" data-action="sound"></button>
      <button type="button" class="square" data-action="fullscreen" aria-label="Tam ekran" title="Tam ekran">${ye("full")}</button>
    </div></header>
    <section class="home-view" aria-label="Ana menü">
      <div class="menu-copy">
        <div class="edition"><i class="checker"></i> KULÜP YARIŞLARI</div>
        <h1 aria-label="Neon Akıntı"><span>NEON</span><span>AKINTI</span></h1>
        <p class="format">8 sürücü <i></i> 3 tur</p>
        <div class="menu-actions">
          <div class="mode-switch" role="group" aria-label="Yarış biçimi"><button type="button" data-mode="single">Tek yarış</button><button type="button" data-mode="cup">${ye("trophy")} Sprint Kupası</button></div>
          <div class="picks"><button type="button" data-action="courses" class="choice" aria-label="Pist seç"><small>Pist seç</small><b data-chosen="course"></b></button>
            <button type="button" data-action="garage" class="choice" aria-label="Garaj"><small>Garaj</small><b data-chosen="car"></b></button></div>
          <button type="button" class="start-btn" data-action="start">${ye("play")}<span>Yarışa başla</span><kbd>ENTER</kbd></button>
        </div>
      </div>
      <aside class="route-slip"><div class="route-art"></div><div><span class="micro">PİST KARTI</span><strong data-sheet="name"></strong><small data-sheet="info"></small></div></aside>
      <div class="menu-record" hidden>${ye("clock")}<span>En iyi yarış</span> <strong></strong></div>
    </section>
    <section class="race-view" aria-label="Yarış göstergeleri">
      <div class="race-top"><div class="race-left"><div class="place-stamp" aria-label="Yarış sırası"><span>SIRA</span><b data-hud="position">8</b><small>/8</small></div><div class="timing"><div class="lap-label"><span>TUR</span> <b data-hud="lap">1</b><small>/ 3</small></div><time data-hud="time">00:00.000</time><div class="sector-name" data-hud="sector"></div><div class="round" data-hud="round"></div></div></div>
      <button class="square pause-btn" type="button" data-action="pause" aria-label="Duraklat" title="Duraklat (Esc)">${ye("pause")}</button></div>
      <div class="countdown" role="status"></div>
      <div class="race-bottom"><button class="item-slot" data-action="item" type="button" disabled><span class="slot-symbol">${ye("box")}</span><span data-hud="item">Eşya yok</span><kbd>E</kbd></button><div class="dash"><div class="speed-readout"><strong data-hud="speed">0</strong><span>KM/SA</span></div><div class="turbo-gauge"><div><span>${ye("bolt")} TURBO</span><b data-hud="energy">45%</b></div><div class="energy-track" role="meter" aria-label="Turbo enerjisi" aria-valuemin="0" aria-valuemax="100"><i></i></div></div></div></div>
      <div class="alerts" aria-live="polite"><span data-hud="warning" class="warning"></span><span data-hud="hint"></span><span data-hud="invalid" class="warning"></span></div>
      <div class="touch-controls"><div><button data-drive="left" aria-label="Sola dön">${ye("left")}</button><button data-drive="right" aria-label="Sağa dön">${ye("right")}</button></div><div><button data-drive="brake">Fren</button><button data-drive="turbo">${ye("bolt")} Turbo</button></div></div>
    </section>
    <section class="panel-wrap" hidden><div class="game-panel"></div></section>
    <dialog class="game-dialog" aria-labelledby="dialog-title"><div class="dialog-head"><h2 id="dialog-title"></h2><button class="square close" type="button" data-action="close-dialog" aria-label="Kapat">${ye("close")}</button></div><div class="dialog-body"></div></dialog>`;const s=w=>t.querySelector(w),r=s("dialog"),a=s(".dialog-body"),o=s(".game-panel"),c=s(".energy-track"),l=s(".energy-track i"),u=new Map(Array.from(t.querySelectorAll("[data-hud]")).map(w=>[w.dataset.hud,w])),h=s('[data-action="sound"]'),d=s('[data-action="fullscreen"]'),f=s(".countdown"),g=(w,P)=>{w.textContent!==P&&(w.textContent=P)},_=(w,P)=>g(u.get(w),P);let m="menu";function p(w){r.open&&r.close(),m=w,t.dataset.screen=w,s(".panel-wrap").hidden=!["pause","results","error"].includes(w),w==="race"&&document.activeElement instanceof HTMLElement&&document.activeElement.blur()}function y(w=!0){if(document.documentElement.classList.toggle("reduced-motion",e.reducedMotion),h.innerHTML=ye(e.sound?"volume":"mute"),h.setAttribute("aria-pressed",String(e.sound)),h.title=e.sound?"Sesi kapat":"Sesi aç",h.setAttribute("aria-label",h.title),w){try{localStorage.setItem("neon-akinti:settings",JSON.stringify(e))}catch{}i.settings({...e})}}function b(){const w=!!document.fullscreenElement;d.title=w?"Tam ekrandan çık":"Tam ekran",d.setAttribute("aria-label",d.title),d.setAttribute("aria-pressed",String(w)),d.innerHTML=ye(w?"exitfull":"full")}d.hidden=!document.fullscreenEnabled,document.addEventListener("fullscreenchange",b),y(!1);function S(w){if(r.dataset.type=w,s("#dialog-title").textContent={settings:"Ayarlar",controls:"Kontroller",courses:"Pist seç",garage:"Garaj"}[w],w==="settings")a.innerHTML=Kg.map(([P,O,q])=>`<label class="pref"><span><b>${O}</b><small>${q}</small></span><input type="checkbox" data-pref="${P}" ${e[P]?"checked":""}/><i aria-hidden="true"></i></label>`).join("")+'<label class="pref"><span><b>Görüntü kalitesi</b></span><span class="select-wrap"><select data-pref="quality" aria-label="Görüntü kalitesi"><option value="high">Yüksek</option><option value="low">Düşük</option></select></span></label>',s('[data-pref="quality"]').value=e.quality;else if(w==="courses")a.innerHTML='<div class="pick-grid">'+Wi.map(P=>{const O=n.courseId===P.id,q=ho(P.id);return`<button type="button" class="picker-card" style="--livery:${P.color}" data-course="${P.id}" aria-pressed="${O}"><span class="preview">${Pl(P.id)}</span><span class="picker-details"><b>${P.name}</b><small>${Rl(q.length)} · ${P.surface}</small><span>${P.description}</span></span>${O?ye("check"):""}</button>`}).join("")+"</div>";else if(w==="garage")a.innerHTML='<div class="garage-list">'+fo.map(P=>`<button type="button" class="picker-card" data-car="${P.id}" style="--livery:${P.color}" aria-pressed="${P.id===n.carKind}"><span class="car-plate">${$g(P.id)}</span><span class="picker-details"><b>${P.name}</b><small>${P.description}</small></span>${P.id===n.carKind?ye("check"):""}</button>`).join("")+"</div>";else{const P=[["Yön ver","A / D","← / →"],["Hızlan","W","↑"],["Fren · yönle birlikte drift","S","↓"],["Turbo","SPACE"],["Eşyayı kullan","E"],["Piste dön","R"],["Duraklat","ESC"]];a.innerHTML='<div class="controls-list">'+P.map(([O,...q])=>"<div><span>"+O+"</span><span>"+q.map(R=>"<kbd>"+R+"</kbd>").join(" ")+"</span></div>").join("")+'</div><p class="touch-explain">'+ye("touch")+"<span>Dokunmatikte gaz otomatik. Sol düğmelerle dön, sağdaki düğmelerle fren veya turbo kullan. Eşya kutusundan aldığın gücü kullanmak için eşya simgesine dokun.</span></p>"}r.showModal()}a.addEventListener("change",w=>{const P=w.target;if(P.dataset.pref==="quality")e.quality=P.value==="low"?"low":"high";else if(P instanceof HTMLInputElement){const O=P.dataset.pref;(O==="sound"||O==="reducedMotion"||O==="ghost")&&(e[O]=P.checked)}y()}),r.addEventListener("click",w=>{if(w.target!==r)return;const P=r.getBoundingClientRect();(w.clientX<P.left||w.clientX>P.right||w.clientY<P.top||w.clientY>P.bottom)&&r.close()}),t.addEventListener("click",w=>{const P=w.target.closest("button");if(!P)return;const O=P.dataset;if(m==="menu"&&(O.course||O.car||O.mode)){O.course&&(n.courseId=O.course),O.car&&(n.carKind=O.car),O.mode&&(n.mode=O.mode),r.open&&r.close(),L(),i.choose(n.courseId,n.carKind,n.mode);return}const q=O.action;switch(q){case"start":i.start();break;case"resume":i.resume();break;case"pause":i.pause();break;case"recover":i.recover();break;case"menu":i.menu();break;case"retry":i.retry();break;case"sound":e.sound=!e.sound,y();break;case"item":i.useItem();break;case"next":i.nextRound();break;case"garage":case"courses":case"controls":case"settings":S(q);break;case"close-dialog":r.close();break;case"fullscreen":document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen().catch(()=>{});break}}),window.addEventListener("keydown",w=>{w.code==="Enter"&&!w.repeat&&m==="menu"&&!r.open&&!w.target.closest?.("button, input, select")&&(w.preventDefault(),i.start())});const D=(w,P,O=!1)=>`<button type="button" class="${O?"start-btn":"secondary"}" data-action="${w}">${O?ye("play"):""}${P}</button>`,T=()=>o.querySelector("button")?.focus({preventScroll:!0});function L(){const w=co(n.courseId),P=fo.find(O=>O.id===n.carKind);s("[data-chosen=course]").textContent=w.name,s("[data-chosen=car]").textContent=P.name,s("[data-sheet=name]").textContent=w.name,s("[data-sheet=info]").textContent=Rl(ho(w.id).length)+" · "+w.surface,s(".route-art").innerHTML=Pl(w.id),t.querySelectorAll("button[data-mode]").forEach(O=>O.setAttribute("aria-pressed",String(O.dataset.mode===n.mode))),s(".format").innerHTML=n.mode==="cup"?"3 etap <i></i> 8 sürücü <i></i> 3 tur":"8 sürücü <i></i> 3 tur"}L();const U=s(".item-slot");let E=null;function M(w){p("menu"),s(".menu-record").hidden=w==null,s(".menu-record strong").textContent=Qn(w),f.textContent=""}return M(),{settings:e,selection:n,menu:M,escape(){return r.open?(r.close(),!0):!1},countdown(w){m!=="race"&&p("race"),g(f,w),f.classList.toggle("go",w==="BAŞLA")},race(){m!=="race"&&p("race"),f.textContent=""},hud(w){_("position",String(w.position??8)),_("round",w.round?`Kupa · Etap ${w.round}/3`:""),_("lap",String(w.lap));const P=w.item||null;E!==P&&(E=P,U.disabled=!P,U.setAttribute("aria-label",P?P+" kullan":"Eşya yok"),_("item",P||"Eşya yok"),s(".slot-symbol").innerHTML=ye(P==="Kalkan"?"shield":P==="Dalga"?"wave":P==="Nitro"?"bolt":"box")),_("time",Qn(w.time)),_("speed",String(Math.round(Math.abs(w.speed)*3.6))),_("sector",w.sector);const O=Math.round(Math.max(0,Math.min(100,w.energy)));_("energy",O+"%"),c.getAttribute("aria-valuenow")!==String(O)&&(l.style.transform="scaleX("+O/100+")",c.setAttribute("aria-valuenow",String(O))),c.classList.toggle("boosting",!!w.turbo),_("hint",w.hint||""),_("warning",w.warning||""),_("invalid",w.invalid?"Rekor dışı":"")},pause(w=!0){p("pause"),o.innerHTML='<h2>Yarış duraklatıldı</h2><div class="panel-actions">'+D("resume","Devam et",!0)+(w?D("recover","Piste dön"):"")+'<div class="paired">'+D("settings","Ayarlar")+D("controls","Kontroller")+"</div>"+D("menu","Ana menü")+"</div>",T()},results(w){p("results");const P=w.laps.map((H,V)=>`<div><span>Tur ${V+1} ${H.valid?"":"<small>Rekor dışı</small>"}</span><strong>${Qn(H.time)}</strong></div>`).join(""),O=!!w.cupStandings?.length,q=(H,V)=>'<ol class="standings">'+H.map($=>`<li class="${$.player?"player":""}"><span>${Cl($.name)}</span><strong>${V?($.points??0)+" puan":Qn($.time)}</strong></li>`).join("")+"</ol>",R=w.courseName||co(n.courseId).name;o.innerHTML=`<div class="small-title">${ye("flag")} ${Cl(R)}${w.round?" · Etap "+w.round+"/3":""}</div><h2>${w.position?w.position+". sırada finiş":"Finiş"}</h2>
        <div class="finish-time">${Qn(w.total)}</div><div class="result-tags"></div>
        <div class="panel-actions results-actions">${w.hasNextRound?D("next","Sonraki etap",!0):D("start",O?"Kupayı tekrar koş":"Tekrar yarış",!0)}${D("menu","Ana menü")}</div>
        <div class="result-columns"><section><h3>Yarış sıralaması</h3>${q(w.standings??[],!1)}</section>${O?"<section><h3>Kupa puanları</h3>"+q(w.cupStandings,!0)+"</section>":""}</div>
        <details class="lap-details"><summary>Tur süreleri</summary><div class="result-table">${P}<div><span>En hızlı geçerli tur</span><strong>${Qn(w.bestLap)}</strong></div><div><span>En iyi yarış</span><strong>${Qn(w.bestRace)}</strong></div></div></details>`;const B=[w.valid?w.medal:"Rekor dışı",w.newRace?"Yeni yarış rekoru":"",w.newLap?"Yeni tur rekoru":""].filter(Boolean);for(const H of B){const V=document.createElement("span");V.textContent=H,s(".result-tags").append(V)}T()},error(w){p("error"),o.innerHTML='<h2>Oyun görüntülenemiyor</h2><p class="error-message"></p><div class="panel-actions">'+D("retry","Yeniden dene",!0)+"</div>",s(".error-message").textContent=w,T()}}}const jg=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"]);function Jg(i){const t=new Set,e=new Map,n=new Set,s=window.matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0;let r=window.matchMedia("(pointer: coarse)").matches;document.documentElement.classList.toggle("touch",s);function a(){n.clear(),e.forEach(h=>{h.dataset.drive&&n.add(h.dataset.drive)}),document.querySelectorAll("[data-drive]").forEach(h=>{h.classList.toggle("held",n.has(h.dataset.drive))})}function o(){t.clear(),e.clear(),a()}function c(h){e.delete(h.pointerId)&&a()}window.addEventListener("keydown",h=>{if(!(h.isComposing||h.altKey||h.ctrlKey||h.metaKey)){if(h.code==="Escape"&&!h.repeat){if(i.escape?.()){h.preventDefault();return}i.pause();return}if(i.isDriving()){if(h.code==="KeyE"&&!h.repeat){h.preventDefault(),i.useItem?.();return}h.code==="KeyR"&&!h.repeat&&(h.preventDefault(),o(),i.recover()),jg.has(h.code)&&(h.code==="Space"&&h.target instanceof HTMLButtonElement||(h.preventDefault(),!h.repeat&&(r=!1,t.add(h.code))))}}}),window.addEventListener("keyup",h=>t.delete(h.code)),document.addEventListener("pointerdown",h=>{const d=h.target.closest("button[data-drive]");if(!(!d||!i.isDriving())){if(h.preventDefault(),d.hasPointerCapture&&!d.hasPointerCapture(h.pointerId))try{d.setPointerCapture(h.pointerId)}catch{}e.set(h.pointerId,d),r=!0,a()}}),window.addEventListener("pointerup",c),window.addEventListener("pointercancel",o),document.addEventListener("lostpointercapture",c);const l=()=>{o(),i.blur()};window.addEventListener("blur",l),document.addEventListener("visibilitychange",()=>{document.hidden&&l()});const u={gas:!1,brake:!1,steer:0,turbo:!1};return{get touch(){return r},clear:o,read(){const h=t.has("KeyD")||t.has("ArrowRight")||n.has("right"),d=t.has("KeyA")||t.has("ArrowLeft")||n.has("left");return u.steer=Number(h)-Number(d),u.brake=t.has("KeyS")||t.has("ArrowDown")||n.has("brake"),u.gas=!u.brake&&(r||t.has("KeyW")||t.has("ArrowUp")),u.turbo=t.has("Space")||n.has("turbo"),u}}}const mo={rally:{pulses:[1,.86,.96,.9],drift:[0,.01,-.008,.004],pipe:145,bite:.62,redline:6500,idle:930},hatch:{pulses:[.94,1,.91,.96],drift:[0,.003,.002,-.003],pipe:203,bite:.84,redline:7350,idle:1020},gt:{pulses:[.94,.84,1,.91,.83,.99],drift:[0,.007,-.006,.002,.005,-.004],pipe:111,bite:.47,redline:6950,idle:810}},Ph=2880,Ll=[390,269,202,159,130,109],xo=Math.PI*2,Dl=.7,Bi=(i,t,e)=>Math.min(e,Math.max(t,i));function $o(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0,i/2147483648-1)}function Qg(i,t){const s=120/Ph,r=i.createBuffer(1,Math.round(24e3*s*12),24e3),a=r.getChannelData(0),o=mo[t],c=$o(Math.round(o.pipe*657));for(let h=0;h<12;h++)for(let d=0;d<o.pulses.length;d++){const f=(h+(d+o.drift[d]+c()*.007)/o.pulses.length)*s,g=Math.round(f*24e3),_=o.pulses[d]*(1+c()*.1),m=o.pipe*(1+c()*.027);let p=0;for(let y=0;y<24e3*.035;y++){const b=y/24e3,S=1-Math.exp(-b*3600),D=Math.exp(-b*147)*Math.sin(xo*m*b+.22),T=Math.exp(-b*345)*Math.sin(xo*m*3.8*b);p=.62*p+.38*c();const L=.63*p*Math.exp(-b*272),U=(g+y+a.length)%a.length;a[U]+=S*_*(D+o.bite*(T+L))}}let l=0,u=0;for(const h of a)l+=h;l/=a.length;for(let h=0;h<a.length;h++)a[h]-=l,u=Math.max(u,Math.abs(a[h]));for(let h=0;h<a.length;h++)a[h]/=u;return r}function t1(i){const e=i.createBuffer(1,24e3,24e3),n=e.getChannelData(0),s=$o(2609);let r=0;for(let a=0;a<n.length;a++)r=r*.95+s()*.16,n[a]=r+s()*.32;return e}function e1(i){const e=i.createBuffer(1,Math.round(18720),24e3),n=e.getChannelData(0),s=$o(8401);for(const r of[.011,.109,.211,.276,.442,.531,.616,.716]){const a=Math.floor(r*24e3),o=.72+.25*s(),c=82+24*s();for(let l=0;l<24e3*.045;l++){const u=l/24e3;n[(a+l)%n.length]+=o*(Math.sin(xo*c*u)*Math.exp(-u*83)+.45*s()*Math.exp(-u*370))}}return e}class n1{ctx;master;noise;voices=new Map;own;road;planks;slide;rival;kind="rally";gear=0;shiftTime=-1;lastUpdate=-1;active=!1;enabled=!0;unlock(){if(this.enabled)try{this.ctx||this.build(),this.ctx?.state==="suspended"&&this.ctx.resume().catch(()=>{})}catch{}}loop(t,e,n,s){const r=this.ctx,a=r.createBufferSource(),o=r.createBiquadFilter(),c=r.createGain();return a.buffer=t,a.loop=!0,o.type=e,o.frequency.value=n,o.Q.value=s,c.gain.value=0,a.connect(o).connect(c).connect(this.master),a.start(),{source:a,filter:o,gain:c}}build(){const t=this.ctx=new AudioContext;this.master=t.createGain(),this.master.gain.value=Dl;const e=t.createDynamicsCompressor();e.threshold.value=-12,e.knee.value=8,e.ratio.value=4,this.master.connect(e).connect(t.destination);for(const n of Object.keys(mo))this.voices.set(n,Qg(t,n));this.noise=t1(t),this.own=this.loop(this.voices.get(this.kind),"lowpass",1800,.67),this.rival=this.loop(this.voices.get("gt"),"bandpass",640,.77),this.road=this.loop(this.noise,"lowpass",350,.68),this.slide=this.loop(this.noise,"bandpass",1250,5.8),this.planks=this.loop(e1(t),"lowpass",970,.71)}toggle(t){this.enabled=t,t&&this.unlock();const e=this.ctx;e&&this.master.gain.setTargetAtTime(t?Dl:0,e.currentTime,.022)}engine(t,e,n,s=!0,r=!1,a=!1,o=0,c="rally",l=!1){const u=this.ctx;if(!u||!this.enabled)return;const h=u.currentTime;if(!n){if(this.active){for(const U of[this.own,this.rival,this.slide,this.road,this.planks])U.gain.gain.setTargetAtTime(0,h,.025);this.active=!1,this.lastUpdate=-1,this.gear=0,this.shiftTime=-1}return}if(this.active&&h-this.lastUpdate<.024)return;if(this.active=!0,this.lastUpdate=h,c!==this.kind){const U=this.own;U.gain.gain.setTargetAtTime(0,h,.011),U.source.onended=()=>{U.source.disconnect(),U.filter.disconnect(),U.gain.disconnect()},U.source.stop(h+.05),this.kind=c,this.own=this.loop(this.voices.get(c),"lowpass",1700,.67)}const d=mo[c],f=Math.abs(t),g=s||e,_=()=>d.idle*.45+f*Ll[this.gear],m=this.gear;if(h-this.shiftTime>.19){for(;this.gear<Ll.length-1&&_()>d.redline*.93;)this.gear++;for(;this.gear>0&&_()<d.redline*.46;)this.gear--;m!==this.gear&&f>2&&(this.shiftTime=h)}const p=h-this.shiftTime<.092,y=Bi(_()+(g?210:0)+Math.sin(15*h)*19,d.idle,d.redline),b=y/d.redline,S=this.own;S.source.playbackRate.setTargetAtTime(y/Ph,h,.048),S.filter.frequency.setTargetAtTime((g?1150:540)+b*(g?2300:900)+(e?330:0),h,.055),S.gain.gain.setTargetAtTime((.25+(g?.22:.08)+b*.06)*(p?.53:1),h,.029),this.road.source.playbackRate.setTargetAtTime(.66+.013*f,h,.11),this.road.filter.frequency.setTargetAtTime(150+f*(a?8:16),h,.12),this.road.gain.gain.setTargetAtTime(Bi(f/42,0,1)*(e?.22:a?.065:.13),h,.075),this.planks.source.playbackRate.setTargetAtTime(Bi(f/18,.19,3.8),h,.036),this.planks.gain.gain.setTargetAtTime(a?Bi(f/22,0,1)*.27:0,h,.04);const D=r?a?.17:.53:l?Bi((f-7)/30,0,1)*(a?.07:.16):0,T=r?790+f*12+Math.sin(h*23)*80:620+f*9;this.slide.filter.frequency.setTargetAtTime(T,h,.038),this.slide.gain.gain.setTargetAtTime(D,h,.036);const L=Bi(o,0,1);this.rival.source.playbackRate.setTargetAtTime(.78+b*1.02+L*.17,h,.15),this.rival.filter.frequency.setTargetAtTime(425+L*510,h,.15),this.rival.gain.gain.setTargetAtTime(L*.28,h,.11)}tone(t,e,n,s,r=t){const a=this.ctx;if(!a||!this.enabled)return;const o=a.currentTime+e,c=a.createOscillator(),l=a.createGain();c.type="sine",c.frequency.setValueAtTime(t,o),c.frequency.exponentialRampToValueAtTime(r,o+n),l.gain.setValueAtTime(1e-4,o),l.gain.exponentialRampToValueAtTime(s,o+.008),l.gain.exponentialRampToValueAtTime(1e-4,o+n),c.connect(l).connect(this.master),c.onended=()=>{c.disconnect(),l.disconnect()},c.start(o),c.stop(o+n+.01)}count(t=!1){this.tone(t?880:440,0,t?.34:.12,.15)}charge(){this.tone(630,0,.17,.09,900)}item(){this.tone(610,0,.1,.1),this.tone(920,.08,.16,.09)}finish(){[392,494,587,784].forEach((t,e)=>this.tone(t,.11*e,.37,.13))}scrape(){const t=this.ctx;if(!t||!this.enabled||!this.noise)return;const e=t.currentTime,n=t.createBufferSource(),s=t.createBiquadFilter(),r=t.createGain();n.buffer=this.noise,s.type="bandpass",s.frequency.setValueAtTime(1540,e),s.frequency.exponentialRampToValueAtTime(380,e+.22),s.Q.value=.82,r.gain.setValueAtTime(.8,e),r.gain.exponentialRampToValueAtTime(.001,e+.25),n.connect(s).connect(r).connect(this.master),n.onended=()=>{n.disconnect(),r.disconnect(),s.disconnect()},n.start(e,.11),n.stop(e+.27),this.tone(122,0,.11,.35,49)}}class i1{count=12;origins=new Float32Array(3*this.count);velocities=new Float32Array(3*this.count);positions=new Float32Array(6*this.count);buffer=new He(this.positions,3);age=1;lines=new Fo(new re,new No({color:16760951,transparent:!0,opacity:.85,depthWrite:!1}));constructor(){this.lines.geometry.setAttribute("position",this.buffer),this.lines.frustumCulled=!1,this.lines.visible=!1}burst(t,e,n){this.age=0;const s=Math.sign(n);for(let r=0;r<this.count;r++){const a=r*3;this.origins[a]=t.x-Math.cos(e)*s*1.22,this.origins[a+1]=t.y-.12,this.origins[a+2]=t.z+Math.sin(e)*s*1.22;const o=3+Math.random()*9;this.velocities[a]=-Math.sin(e)*o+(Math.random()-.5)*2,this.velocities[a+1]=1+Math.random()*4,this.velocities[a+2]=-Math.cos(e)*o+(Math.random()-.5)*2}}update(t){if(this.age+=t,this.lines.visible=this.age<.29,!!this.lines.visible){for(let e=0;e<this.count;e++)for(let n=0;n<2;n++){const s=Math.max(0,this.age-n*.027);for(let r=0;r<3;r++)this.positions[e*6+n*3+r]=this.origins[e*3+r]+this.velocities[e*3+r]*s-(r===1?10*s*s:0)}this.buffer.needsUpdate=!0}}}function s1(){const i=document.querySelector("#game"),t=new $x,e=new eg,n=new sg,s=new Map;let r=new uo,a=new Ml(r);s.set(lt.course.id,r);let o=[],c=0,l=0,u=!1,h=!1;const d=new n1;let f="menu",g="race",_=0,m=0,p=3,y=0,b=0,S=0,D=0,T=0,L=0,U=!0,E=!1,M=!1,w=!1,P,O,q=!1;const R=Zg({start:xt,pause:mt,resume:wt,recover:v,menu:ft,choose:nt,useItem:yt,nextRound:ut,settings:G=>{d.toggle(G.sound),P&&O&&C()},retry:()=>location.reload()});d.enabled=R.settings.sound;const B=Jg({isDriving:()=>f==="race"||f==="countdown",recover:v,useItem:yt,pause:()=>f==="paused"?wt():mt(),escape:()=>R.escape(),blur:mt});try{const G=i.getContext("webgl2",{alpha:!1,antialias:!0,powerPreference:"high-performance"});if(!G)throw new Error("webgl2");P=new Hx({canvas:i,context:G,antialias:!0,alpha:!1})}catch{R.error("Bu tarayıcıda WebGL 2 açılamadı. Donanım hızlandırmasını etkinleştirip tekrar dene.");return}P.toneMapping=Nl,P.toneMappingExposure=1.07,P.shadowMap.type=Ul;const H=new Je(56,1,.12,2300);let V=new Ac,$,et,bt=[],Ot,Ft;const zt=new Wg(H),Ht={x:0,y:0,z:0,yaw:0,pitch:0,s:0,speed:0,turbo:!1};function j(G,J){!O||G!==lt.course.id?(ua(V),V=new Ac,Xx(G),e.reset(),r=s.get(G)??new uo(void 0,G),s.set(G,r),a=new Ml(r),O=Fg(V,G),Ot=new ag(e),Ft=new i1,V.add(Ot.group,Ft.lines),bt=e.rivals.map(st=>hs(!1,st.kind,st.color,st.number)),V.add(...bt.map(st=>st.group)),$=hs(!1,J),et=hs(!0,J),V.add($.group,et.group),t.kind=J,C()):J!==t.kind&&(V.remove($.group,et.group),ua($.group),ua(et.group),t.kind=J,$=hs(!1,J),et=hs(!0,J),V.add($.group,et.group)),et.group.visible=!1,t.reset(),zt.reset()}function nt(G,J,st){f==="menu"&&(j(G,J),R.menu(r.bestRace))}function yt(){f==="race"&&e.useItem(t)&&(d.item(),x())}const Lt=[!1,!1],St=new k;let Yt=0,ee=0,Bt=1;function ct(){const G=i.clientWidth||innerWidth,J=i.clientHeight||innerHeight;if(!G||!J)return;const st=R.settings.quality==="high",ht=Math.min(devicePixelRatio||1,st?1.6:1,Math.sqrt((st?22e5:68e4)/(G*J)))*Bt;P.setPixelRatio(ht),P.setSize(G,J,!1),H.aspect=G/J,H.updateProjectionMatrix(),Yt=G,ee=J}function C(){const G=R.settings.quality==="high";P.shadowMap.enabled=G,O.setQuality(G),Bt=1,ct()}function rt(){b=0,S=0}function ft(){f="menu",o=[],c=0,n.clear(),j(R.selection.courseId,R.selection.carKind),B.clear(),rt(),d.engine(0,!1,!1),et.group.visible=!1,zt.reset(),R.menu(r.bestRace),D=0}function xt(){o=R.selection.mode==="cup"?ig(R.selection.courseId):[R.selection.courseId],n.clear(),c=0,Tt()}function ut(){f!=="results"||c+1>=o.length||(c++,Tt())}function Tt(){j(o[c],R.selection.carKind),e.reset(),l=0,u=!1,h=!1,d.unlock(),f="countdown",t.reset(),p=3,y=0,_=0,rt(),B.clear(),et.group.visible=!1,E=M=w=!1,L=T=0;try{U=!localStorage.getItem("starlit.neon-akinti.tutorial")}catch{U=!q}R.race(),x(),R.countdown("3"),d.count()}function mt(){f!=="countdown"&&f!=="race"||(g=f,f="paused",B.clear(),rt(),d.engine(0,!1,!1),R.pause(g==="race"))}function wt(){f==="paused"&&(f=g,B.clear(),rt(),d.unlock(),R.race(),x(),f==="countdown"&&R.countdown(String(Math.ceil(p))))}function v(){f==="paused"&&g==="race"&&wt(),f==="race"&&(B.clear(),T=0,t.recover(a.recover()),e.recover(t,a),zt.reset(),S=0,x())}function x(){const G=f!=="countdown",J=t.frame.u;let st="";U&&G&&a.lap===1&&(!E&&J<.095?st=B.touch?"Yön vermek için sol ve sağ düğmelerine dokun.":"W ile hızlan, A ve D ile yön ver.":!M&&J>.155&&J<.25?st=B.touch?"Viraj yaklaşıyor · Fren ve yön ile kay.":"Viraj yaklaşıyor · S ve yön ile kay.":!w&&L>0&&(st=B.touch?"Şerit doldu · Turbo düğmesini basılı tut.":"Şerit doldu · Turbo için Boşluk tuşunu basılı tut."));const tt=G&&a.wrongWay?"Ters yön":G&&a.missedGate?a.nextGate?"Sıradaki kontrol kapısı "+a.nextGate+"/8":"Sıradaki kapı finiş çizgisi":"";e.notice&&G?st=e.notice:e.item&&U&&G&&a.lap===1&&(st=B.touch?"Aldığın ekipmanı kullanmak için simgesine dokun.":"Aldığın ekipmanı E ile kullan."),R.hud({position:e.position,item:e.item?Mh[e.item]:null,round:o.length>1?c+1:void 0,courseName:lt.course.name,lap:G?a.lap:1,time:G?a.elapsed:0,speed:t.speed,energy:t.energy,sector:lt.sectors[t.frame.sector].name,invalid:G&&!a.valid,turbo:t.turbo||e.boost>0,warning:tt,hint:st})}function I(){if(f==="countdown"){const st=Math.ceil(p);p-=$e,p<=1e-8?(f="race",t.reset(0,22),a.start(t),R.race(),R.countdown("BAŞLA"),d.count(!0),x()):Math.ceil(p)!==st&&(R.countdown(String(Math.ceil(p))),d.count());return}if(f==="finish"){if(y+=$e,y>=(R.settings.reducedMotion?.16:1.15)){f="results";const st=a.result,tt=o.length>1;R.results({...st,medal:["Altın","Gümüş","Bronz"][e.position-1]??null,newRace:st.newRaceRecord,newLap:st.newLapRecord,courseName:lt.course.name,position:e.position,standings:e.standings(),round:tt?c+1:void 0,hasNextRound:c+1<o.length,cupStandings:tt?n.standings():void 0})}return}if(f!=="race")return;const G=B.read();if(l=G.steer,u=G.gas,h=G.brake,E||=G.steer!==0,M||=G.brake,w||=G.turbo,t.step($e,G),!Number.isFinite(t.position.x+t.position.z+t.speed)){v();return}const J=a.step($e,t);if(e.step($e,t,a),e.bumped&&!t.impact&&d.scrape(),T=G.gas&&t.contact&&t.speed<1.8?T+$e:0,T>=4&&!J.finished&&v(),_=a.elapsed,L=Math.max(0,L-$e),J.charge&&(d.charge(),L=5),t.impact&&(d.scrape(),R.settings.reducedMotion||Ft.burst(t.position,t.yaw,t.lateral)),_>=.8&&_<.8+$e&&R.countdown(""),J.finished){e.finalize(t,a),o.length>1&&n.score(lt.course.id,e.standings()),x(),f="finish",q=!0,y=0,B.clear(),d.finish();try{localStorage.setItem("starlit.neon-akinti.tutorial","1")}catch{}}}function N(G,J){const st=f==="paused"||f==="lost";st||(m+=G),St.lerpVectors(t.previous,t.position,J);const tt=yr(t.previousYaw,t.yaw,J);$.group.position.copy(St),$.group.rotation.set(t.pitch,tt,0,"YXZ"),$.update(m,f==="finish"||f==="results"?0:t.speed,t.drift,t.turbo||e.boost>0,t.roll,l);const ht=f!=="menu";for(let Rt=0;Rt<bt.length;Rt++){const F=bt[Rt],dt=e.rivals[Rt],gt=f==="race"&&dt.finishTime!==null&&a.elapsed-dt.finishTime>1.1;F.group.visible=ht&&!gt&&dt.position.distanceToSquared(St)<370*370,F.group.visible&&(F.group.position.lerpVectors(dt.previous,dt.position,J),F.group.rotation.set(dt.pitch,yr(dt.previousYaw,dt.yaw,J),0,"YXZ"),F.update(m,dt.speed,!1,dt.turbo,dt.roll,dt.steer))}Ot.update(e,St,m,ht);const Nt=(f==="race"||f==="paused"&&g==="race")&&R.settings.ghost?a.ghostPose(Math.max(0,a.lapTime-(1-J)*$e)):null;et.group.visible=!!Nt,Nt&&(et.group.position.set(Nt.x,Nt.y,Nt.z),et.group.rotation.set(0,Nt.yaw,0,"YXZ"),et.update(m,0,!1,!1));const Dt=f==="race"||f==="paused"&&g==="race"||f==="finish"||f==="results";Lt[0]=Dt&&a.usedStrips.has(0),Lt[1]=Dt&&a.usedStrips.has(1),O.update(m,St,Lt),Ft.update(st?0:G),Object.assign(Ht,{x:St.x,y:St.y,z:St.z,yaw:tt,pitch:t.pitch,s:t.s,speed:t.speed,turbo:t.turbo||e.boost>0});const Q=f==="paused"?g:f==="finish"||f==="results"?"results":f==="lost"?"menu":f;st||zt.update(Q,Ht,G,R.settings.reducedMotion,Math.min(1,1-p/3)),P.render(V,H)}let W=0,z=0;function ot(G){if(requestAnimationFrame(ot),document.hidden||f==="lost")return;const J=b?Math.max(0,(G-b)/1e3):0;b=G,(i.clientWidth!==Yt||i.clientHeight!==ee)&&ct();const st=Math.min(J,.15);if(f!=="paused")for(S=Math.min(S+st,$e*9);S>=$e;)I(),S-=$e;f==="race"&&G-D>=50&&(x(),D=G),d.engine(t.speed,t.turbo||e.boost>0,f==="race"||f==="countdown",u,t.drift,lt.course.id==="orman",e.nearby,t.kind,h),N(st,f==="paused"||f==="finish"||f==="results"?1:Math.min(1,S/$e)),J>0&&J<1&&f!=="paused"&&(W+=J,z++,W>=3&&(z/W<26&&Bt>.58&&(Bt=Math.max(.56,Bt*.84),ct()),W=z=0))}i.addEventListener("webglcontextlost",G=>{G.preventDefault(),mt(),f="lost",B.clear(),d.engine(0,!1,!1),R.error("Grafik bağlantısı kesildi. Oyunu yeniden açmak için tekrar dene.")}),ft(),requestAnimationFrame(ot)}s1();
