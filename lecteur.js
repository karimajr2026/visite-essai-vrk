"use strict";(()=>{function Fx(s){let e=s.createBuffer(1,s.sampleRate*3,s.sampleRate),t=e.getChannelData(0),n=0;for(let r=0;r<t.length;r++){let o=Math.random()*2-1;n=n*.97+o*.03,t[r]=o*.5+n*3}let i=s.createBufferSource();return i.buffer=e,i.loop=!0,i}var Oi=(s,e,t,n=.7)=>{let i=s.createBiquadFilter();return i.type=e,i.frequency.value=t,i.Q.value=n,i};function up(s,e,t,n,i){let r=s.createGain(),o=s.currentTime,a=Math.max(0,Math.min(100,n))/100;r.gain.setValueAtTime(0,o),r.gain.linearRampToValueAtTime(a,o+1.5),r.connect(e);let l=[],c=i===void 0?void 0:o+i,h=(f,d=o)=>{f.start(d),c!==void 0&&f.stop(c),l.push(f)},u=(f,d)=>{let p=Fx(s),x=s.createGain();x.gain.value=d;let m=p;for(let g of f)m.connect(g),m=g;return m.connect(x).connect(r),h(p),x};if(t==="pluie")u([Oi(s,"highpass",500),Oi(s,"lowpass",7e3)],.35),u([Oi(s,"lowpass",300)],.25);else if(t==="vent"){let f=u([Oi(s,"bandpass",420,.6)],.35),d=s.createOscillator(),p=s.createGain();d.frequency.value=.09,p.gain.value=.22,d.connect(p).connect(f.gain),h(d)}else if(t==="ville")u([Oi(s,"lowpass",260)],.45),u([Oi(s,"bandpass",1100,1.2)],.06);else if(t==="calme")u([Oi(s,"lowpass",180)],.2);else{u([Oi(s,"highpass",1500),Oi(s,"lowpass",5e3)],.03);let f=d=>{let p=2+Math.floor(Math.random()*4),x=2600+Math.random()*1600;for(let m=0;m<p;m++){let g=s.createOscillator(),v=s.createGain(),b=d+m*(.09+Math.random()*.05);g.frequency.setValueAtTime(x,b),g.frequency.exponentialRampToValueAtTime(x*(1.2+Math.random()*.5),b+.06),v.gain.setValueAtTime(0,b),v.gain.linearRampToValueAtTime(.12,b+.01),v.gain.exponentialRampToValueAtTime(.001,b+.08),g.connect(v).connect(r),g.start(b),g.stop(b+.1)}};if(c!==void 0)for(let d=o+.5;d<c-.5;d+=.8+Math.random()*2.5)f(d);else{let d=s.currentTime+.5,p=setInterval(()=>{for(;d<s.currentTime+1;)f(d),d+=.8+Math.random()*2.5},400);l.push({stop:()=>clearInterval(p)})}}return()=>{for(let f of l)try{f.stop()}catch{}r.disconnect()}}var Ss={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Es={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},cm=0,Yu=1,hm=2;var Ea=1,um=2,Zr=3,qn=0,hn=1,Bt=2,Qs=0,jr=1,$u=2,Zu=3,ju=4,fm=5;var er=100,dm=101,pm=102,mm=103,gm=104,xm=200,vm=201,ym=202,_m=203,Ku=204,Ju=205,bm=206,Mm=207,Sm=208,Em=209,Tm=210,wm=211,Am=212,Rm=213,Cm=214,Bl=0,zl=1,Hl=2,Ir=3,kl=4,Vl=5,Gl=6,Wl=7,Qu=0,Pm=1,Im=2,Ci=0,ef=1,tf=2,nf=3,Ta=4,sf=5,rf=6,of=7,Cu="attached",Lm="detached",af=300,tr=301,Kr=302,dc=303,pc=304,wn=1e3,ei=1001,Lr=1002,Yt=1003,mc=1004;var nr=1005;var Lt=1006,Jr=1007;var _n=1008;var On=1009,lf=1010,cf=1011,Qr=1012,gc=1013,si=1014,An=1015,di=1016,xc=1017,vc=1018,ir=1020,hf=35902,uf=35899,ff=1021,df=1022,Nn=1023,Xi=1026,is=1027,yc=1028,wa=1029,Ts=1030,_c=1031;var bc=1033,Aa=33776,Ra=33777,Ca=33778,Pa=33779,Mc=35840,Sc=35841,Ec=35842,Tc=35843,wc=36196,Ac=37492,Rc=37496,Cc=37488,Pc=37489,Ia=37490,Ic=37491,Lc=37808,Dc=37809,Nc=37810,Uc=37811,Fc=37812,Oc=37813,Bc=37814,zc=37815,Hc=37816,kc=37817,Vc=37818,Gc=37819,Wc=37820,qc=37821,Xc=36492,Yc=36494,$c=36495,Zc=36283,jc=36284,La=36285,Kc=36286;var Gs=2300,Ws=2301,Fl=2302,Pu=2303,Iu=2400,Lu=2401,Du=2402,Dm=2500;var pf=0,Da=1,eo=2,Nm=3200;var Jc=0,Um=1,bn="",Ut="srgb",Rn="srgb-linear",qo="linear",_t="srgb";var Ol=7680;var Fm=519,Om=512,Bm=513,zm=514,mf=515,Hm=516,km=517,gf=518,xf=519,vf=35044;var ws="300 es",ti=2e3,Dr=2001;function Ox(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Bx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Nr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Vm(){let s=Nr("canvas");return s.style.display="block",s}var fp={},Ur=null;function Xo(...s){let e="THREE."+s.shift();Ur?Ur("log",e,...s):console.log(e,...s)}function Gm(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function De(...s){s=Gm(s);let e="THREE."+s.shift();if(Ur)Ur("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function ke(...s){s=Gm(s);let e="THREE."+s.shift();if(Ur)Ur("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Vs(...s){let e=s.join(" ");e in fp||(fp[e]=!0,De(...s))}function Wm(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var qm={[Bl]:Bl,[Hl]:Gl,[kl]:kl,[Ir]:Vl,[zl]:zl,[Gl]:Hl,[Wl]:Wl,[Vl]:Ir},fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],dp=1234567,ko=Math.PI/180,qs=180/Math.PI;function pi(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[s&255]+mn[s>>8&255]+mn[s>>16&255]+mn[s>>24&255]+"-"+mn[e&255]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[t&63|128]+mn[t>>8&255]+"-"+mn[t>>16&255]+mn[t>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function Ve(s,e,t){return Math.max(e,Math.min(t,s))}function yf(s,e){return(s%e+e)%e}function zx(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Hx(s,e,t){return s!==e?(t-s)/(e-s):0}function Vo(s,e,t){return(1-t)*s+t*e}function kx(s,e,t,n){return Vo(s,e,1-Math.exp(-t*n))}function Vx(s,e=1){return e-Math.abs(yf(s,e*2)-e)}function Gx(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Wx(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function qx(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Xx(s,e){return s+Math.random()*(e-s)}function Yx(s){return s*(.5-Math.random())}function $x(s){s!==void 0&&(dp=s);let e=dp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Zx(s){return s*ko}function jx(s){return s*qs}function Kx(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Jx(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function _f(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Qx(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":s.set(a*h,l*u,l*f,a*c);break;case"YZY":s.set(l*f,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*f,a*h,a*c);break;case"XZX":s.set(a*h,l*p,l*d,a*c);break;case"YXY":s.set(l*d,a*h,l*p,a*c);break;case"ZYZ":s.set(l*p,l*d,a*h,a*c);break;default:De("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Qc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bf(s,e){if(e.constructor===Float32Array)return s;let t=Qc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Mf(s,e){if(e.constructor===Float32Array)return s;let t=Qc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var to={DEG2RAD:ko,RAD2DEG:qs,generateUUID:pi,clamp:Ve,euclideanModulo:yf,mapLinear:zx,inverseLerp:Hx,lerp:Vo,damp:kx,pingpong:Vx,smoothstep:Gx,smootherstep:Wx,randInt:qx,randFloat:Xx,randFloatSpread:Yx,seededRandom:$x,degToRad:Zx,radToDeg:jx,isPowerOfTwo:Kx,ceilPowerOfTwo:Jx,floorPowerOfTwo:_f,setQuaternionFromProperEuler:Qx,normalize:Mf,denormalize:bf},J=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ve(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ve(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(u!==x||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*x;m<0&&(f=-f,d=-d,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let v=Math.acos(m),b=Math.sin(v);g=Math.sin(g*v)/b,a=Math.sin(a*v)/b,l=l*g+f*a,c=c*g+d*a,h=h*g+p*a,u=u*g+x*a}else{l=l*g+f*a,c=c*g+d*a,h=h*g+p*a,u=u*g+x*a;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*u+l*d-c*f,e[t+1]=l*p+h*f+c*u-a*d,e[t+2]=c*p+h*d+a*f-l*u,e[t+3]=h*p-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),f=l(n/2),d=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:De("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ve(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this.z=Ve(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this.z=Ve(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ve(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Jh.copy(this).projectOnVector(e),this.sub(Jh)}reflect(e){return this.sub(Jh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ve(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jh=new P,pp=new yn,Ge=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],x=i[0],m=i[3],g=i[6],v=i[1],b=i[4],_=i[7],M=i[2],E=i[5],y=i[8];return r[0]=o*x+a*v+l*M,r[3]=o*m+a*b+l*E,r[6]=o*g+a*_+l*y,r[1]=c*x+h*v+u*M,r[4]=c*m+h*b+u*E,r[7]=c*g+h*_+u*y,r[2]=f*x+d*v+p*M,r[5]=f*m+d*b+p*E,r[8]=f*g+d*_+p*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=t*u+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(i*c-h*n)*x,e[2]=(a*n-i*o)*x,e[3]=f*x,e[4]=(h*t-i*l)*x,e[5]=(i*r-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Vs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Qh.makeScale(e,t)),this}rotate(e){return Vs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Qh.makeRotation(-e)),this}translate(e,t){return Vs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Qh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Qh=new Ge,mp=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gp=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ev(){let s={enabled:!0,workingColorSpace:Rn,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_t&&(i.r=qi(i.r),i.g=qi(i.g),i.b=qi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_t&&(i.r=Pr(i.r),i.g=Pr(i.g),i.b=Pr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===bn?qo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Rn]:{primaries:e,whitePoint:n,transfer:qo,toXYZ:mp,fromXYZ:gp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:n,transfer:_t,toXYZ:mp,fromXYZ:gp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),s}var et=ev();function qi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Pr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var pr,ql=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{pr===void 0&&(pr=Nr("canvas")),pr.width=e.width,pr.height=e.height;let i=pr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=pr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Nr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=qi(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(qi(t[n]/255)*255):t[n]=qi(t[n]);return{data:t,width:e.width,height:e.height}}else return De("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},tv=0,Fr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tv++}),this.uuid=pi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(eu(i[o].image)):r.push(eu(i[o]))}else r=eu(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function eu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ql.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(De("Texture: Unable to serialize Texture."),{})}var nv=0,tu=new P,Dt=class s extends fi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=ei,i=ei,r=Lt,o=_n,a=Nn,l=On,c=s.DEFAULT_ANISOTROPY,h=bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nv++}),this.uuid=pi(),this.name="",this.source=new Fr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new J(0,0),this.repeat=new J(1,1),this.center=new J(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tu).x}get height(){return this.source.getSize(tu).y}get depth(){return this.source.getSize(tu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){De(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){De(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==af)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wn:e.x=e.x-Math.floor(e.x);break;case ei:e.x=e.x<0?0:1;break;case Lr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wn:e.y=e.y-Math.floor(e.y);break;case ei:e.y=e.y<0?0:1;break;case Lr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Dt.DEFAULT_IMAGE=null;Dt.DEFAULT_MAPPING=af;Dt.DEFAULT_ANISOTROPY=1;var ft=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,_=(d+1)/2,M=(g+1)/2,E=(h+f)/4,y=(u+x)/4,S=(p+m)/4;return b>_&&b>M?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=E/n,r=y/n):_>M?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=E/i,r=S/i):M<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(M),n=y/r,i=S/r),this.set(n,i,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this.z=Ve(this.z,e.z,t.z),this.w=Ve(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this.z=Ve(this.z,e,t),this.w=Ve(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ve(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xl=class extends fi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Lt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Dt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Lt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Fr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},en=class extends Xl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Yo=class extends Dt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yl=class extends Dt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var we=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,o,a,l,c,h,u,f,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,u,f,d,p,x,m)}set(e,t,n,i,r,o,a,l,c,h,u,f,d,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/mr.setFromMatrixColumn(e,0).length(),r=1/mr.setFromMatrixColumn(e,1).length(),o=1/mr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+p*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,p=c*h,x=c*u;t[0]=f+x*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,p=c*h,x=c*u;t[0]=f-x*a,t[4]=-o*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=p*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=x-f*u,t[8]=p*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+p,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(iv,e,sv)}lookAt(e,t,n){let i=this.elements;return Hn.subVectors(e,t),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),hs.crossVectors(n,Hn),hs.lengthSq()===0&&(Math.abs(n.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),hs.crossVectors(n,Hn)),hs.normalize(),ol.crossVectors(Hn,hs),i[0]=hs.x,i[4]=ol.x,i[8]=Hn.x,i[1]=hs.y,i[5]=ol.y,i[9]=Hn.y,i[2]=hs.z,i[6]=ol.z,i[10]=Hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],v=n[3],b=n[7],_=n[11],M=n[15],E=i[0],y=i[4],S=i[8],w=i[12],T=i[1],R=i[5],I=i[9],N=i[13],L=i[2],U=i[6],z=i[10],k=i[14],X=i[3],H=i[7],V=i[11],$=i[15];return r[0]=o*E+a*T+l*L+c*X,r[4]=o*y+a*R+l*U+c*H,r[8]=o*S+a*I+l*z+c*V,r[12]=o*w+a*N+l*k+c*$,r[1]=h*E+u*T+f*L+d*X,r[5]=h*y+u*R+f*U+d*H,r[9]=h*S+u*I+f*z+d*V,r[13]=h*w+u*N+f*k+d*$,r[2]=p*E+x*T+m*L+g*X,r[6]=p*y+x*R+m*U+g*H,r[10]=p*S+x*I+m*z+g*V,r[14]=p*w+x*N+m*k+g*$,r[3]=v*E+b*T+_*L+M*X,r[7]=v*y+b*R+_*U+M*H,r[11]=v*S+b*I+_*z+M*V,r[15]=v*w+b*N+_*k+M*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],x=e[7],m=e[11],g=e[15],v=l*d-c*f,b=a*d-c*u,_=a*f-l*u,M=o*d-c*h,E=o*f-l*h,y=o*u-a*h;return t*(x*v-m*b+g*_)-n*(p*v-m*M+g*E)+i*(p*b-x*M+g*y)-r*(p*_-x*E+m*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+i*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],x=e[13],m=e[14],g=e[15],v=t*a-n*o,b=t*l-i*o,_=t*c-r*o,M=n*l-i*a,E=n*c-r*a,y=i*c-r*l,S=h*x-u*p,w=h*m-f*p,T=h*g-d*p,R=u*m-f*x,I=u*g-d*x,N=f*g-d*m,L=v*N-b*I+_*R+M*T-E*w+y*S;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/L;return e[0]=(a*N-l*I+c*R)*U,e[1]=(i*I-n*N-r*R)*U,e[2]=(x*y-m*E+g*M)*U,e[3]=(f*E-u*y-d*M)*U,e[4]=(l*T-o*N-c*w)*U,e[5]=(t*N-i*T+r*w)*U,e[6]=(m*_-p*y-g*b)*U,e[7]=(h*y-f*_+d*b)*U,e[8]=(o*I-a*T+c*S)*U,e[9]=(n*T-t*I-r*S)*U,e[10]=(p*E-x*_+g*v)*U,e[11]=(u*_-h*E-d*v)*U,e[12]=(a*w-o*R-l*S)*U,e[13]=(t*R-n*w+i*S)*U,e[14]=(x*b-p*M-m*v)*U,e[15]=(h*M-u*b+f*v)*U,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,x=o*h,m=o*u,g=a*u,v=l*c,b=l*h,_=l*u,M=n.x,E=n.y,y=n.z;return i[0]=(1-(x+g))*M,i[1]=(d+_)*M,i[2]=(p-b)*M,i[3]=0,i[4]=(d-_)*E,i[5]=(1-(f+g))*E,i[6]=(m+v)*E,i[7]=0,i[8]=(p+b)*y,i[9]=(m-v)*y,i[10]=(1-(f+x))*y,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=mr.set(i[0],i[1],i[2]).length(),a=mr.set(i[4],i[5],i[6]).length(),l=mr.set(i[8],i[9],i[10]).length();r<0&&(o=-o),li.copy(this);let c=1/o,h=1/a,u=1/l;return li.elements[0]*=c,li.elements[1]*=c,li.elements[2]*=c,li.elements[4]*=h,li.elements[5]*=h,li.elements[6]*=h,li.elements[8]*=u,li.elements[9]*=u,li.elements[10]*=u,t.setFromRotationMatrix(li),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,i,r,o,a=ti,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===ti)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Dr)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=ti,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===ti)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Dr)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},mr=new P,li=new we,iv=new P(0,0,0),sv=new P(1,1,1),hs=new P,ol=new P,Hn=new P,xp=new we,vp=new yn,ni=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(Ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ve(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:De("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vp.setFromEuler(this),this.setFromQuaternion(vp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER="XYZ";var Or=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},rv=0,yp=new P,gr=new yn,Bi=new we,al=new P,Io=new P,ov=new P,av=new yn,_p=new P(1,0,0),bp=new P(0,1,0),Mp=new P(0,0,1),Sp={type:"added"},lv={type:"removed"},xr={type:"childadded",child:null},nu={type:"childremoved",child:null},Ot=class s extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rv++}),this.uuid=pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new P,t=new ni,n=new yn,i=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new we},normalMatrix:{value:new Ge}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gr.setFromAxisAngle(e,t),this.quaternion.multiply(gr),this}rotateOnWorldAxis(e,t){return gr.setFromAxisAngle(e,t),this.quaternion.premultiply(gr),this}rotateX(e){return this.rotateOnAxis(_p,e)}rotateY(e){return this.rotateOnAxis(bp,e)}rotateZ(e){return this.rotateOnAxis(Mp,e)}translateOnAxis(e,t){return yp.copy(e).applyQuaternion(this.quaternion),this.position.add(yp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_p,e)}translateY(e){return this.translateOnAxis(bp,e)}translateZ(e){return this.translateOnAxis(Mp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?al.copy(e):al.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(Io,al,this.up):Bi.lookAt(al,Io,this.up),this.quaternion.setFromRotationMatrix(Bi),i&&(Bi.extractRotation(i.matrixWorld),gr.setFromRotationMatrix(Bi),this.quaternion.premultiply(gr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sp),xr.child=e,this.dispatchEvent(xr),xr.child=null):ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(lv),nu.child=e,this.dispatchEvent(nu),nu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sp),xr.child=e,this.dispatchEvent(xr),xr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,e,ov),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,av,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ot.DEFAULT_UP=new P(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pt=class extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},cv={type:"move"},Br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(cv)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new pt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Xm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},us={h:0,s:0,l:0},ll={h:0,s:0,l:0};function iu(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ie=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=et.workingColorSpace){return this.r=e,this.g=t,this.b=n,et.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=et.workingColorSpace){if(e=yf(e,1),t=Ve(t,0,1),n=Ve(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=iu(o,r,e+1/3),this.g=iu(o,r,e),this.b=iu(o,r,e-1/3)}return et.colorSpaceToWorking(this,i),this}setStyle(e,t=Ut){function n(r){r!==void 0&&parseFloat(r)<1&&De("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:De("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);De("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){let n=Xm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):De("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}copyLinearToSRGB(e){return this.r=Pr(e.r),this.g=Pr(e.g),this.b=Pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return et.workingToColorSpace(gn.copy(this),e),Math.round(Ve(gn.r*255,0,255))*65536+Math.round(Ve(gn.g*255,0,255))*256+Math.round(Ve(gn.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.workingToColorSpace(gn.copy(this),t);let n=gn.r,i=gn.g,r=gn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=et.workingColorSpace){return et.workingToColorSpace(gn.copy(this),t),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e=Ut){et.workingToColorSpace(gn.copy(this),e);let t=gn.r,n=gn.g,i=gn.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(us),this.setHSL(us.h+e,us.s+t,us.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(us),e.getHSL(ll);let n=Vo(us.h,ll.h,t),i=Vo(us.s,ll.s,t),r=Vo(us.l,ll.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new Ie;Ie.NAMES=Xm;var $o=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ie(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Mi=class extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ci=new P,zi=new P,su=new P,Hi=new P,vr=new P,yr=new P,Ep=new P,ru=new P,ou=new P,au=new P,lu=new ft,cu=new ft,hu=new ft,vn=class s{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ci.subVectors(e,t),i.cross(ci);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){ci.subVectors(i,t),zi.subVectors(n,t),su.subVectors(e,t);let o=ci.dot(ci),a=ci.dot(zi),l=ci.dot(su),c=zi.dot(zi),h=zi.dot(su),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hi.x),l.addScaledVector(o,Hi.y),l.addScaledVector(a,Hi.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return lu.setScalar(0),cu.setScalar(0),hu.setScalar(0),lu.fromBufferAttribute(e,t),cu.fromBufferAttribute(e,n),hu.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(lu,r.x),o.addScaledVector(cu,r.y),o.addScaledVector(hu,r.z),o}static isFrontFacing(e,t,n,i){return ci.subVectors(n,t),zi.subVectors(e,t),ci.cross(zi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ci.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),ci.cross(zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;vr.subVectors(i,n),yr.subVectors(r,n),ru.subVectors(e,n);let l=vr.dot(ru),c=yr.dot(ru);if(l<=0&&c<=0)return t.copy(n);ou.subVectors(e,i);let h=vr.dot(ou),u=yr.dot(ou);if(h>=0&&u<=h)return t.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(vr,o);au.subVectors(e,r);let d=vr.dot(au),p=yr.dot(au);if(p>=0&&d<=p)return t.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(yr,a);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return Ep.subVectors(r,i),a=(u-h)/(u-h+(d-p)),t.copy(i).addScaledVector(Ep,a);let g=1/(m+x+f);return o=x*g,a=f*g,t.copy(n).addScaledVector(vr,o).addScaledVector(yr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ke=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,hi):hi.fromBufferAttribute(r,o),hi.applyMatrix4(e.matrixWorld),this.expandByPoint(hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),cl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),cl.copy(n.boundingBox)),cl.applyMatrix4(e.matrixWorld),this.union(cl)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hi),hi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Lo),hl.subVectors(this.max,Lo),_r.subVectors(e.a,Lo),br.subVectors(e.b,Lo),Mr.subVectors(e.c,Lo),fs.subVectors(br,_r),ds.subVectors(Mr,br),Os.subVectors(_r,Mr);let t=[0,-fs.z,fs.y,0,-ds.z,ds.y,0,-Os.z,Os.y,fs.z,0,-fs.x,ds.z,0,-ds.x,Os.z,0,-Os.x,-fs.y,fs.x,0,-ds.y,ds.x,0,-Os.y,Os.x,0];return!uu(t,_r,br,Mr,hl)||(t=[1,0,0,0,1,0,0,0,1],!uu(t,_r,br,Mr,hl))?!1:(ul.crossVectors(fs,ds),t=[ul.x,ul.y,ul.z],uu(t,_r,br,Mr,hl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ki=[new P,new P,new P,new P,new P,new P,new P,new P],hi=new P,cl=new Ke,_r=new P,br=new P,Mr=new P,fs=new P,ds=new P,Os=new P,Lo=new P,hl=new P,ul=new P,Bs=new P;function uu(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Bs.fromArray(s,r);let a=i.x*Math.abs(Bs.x)+i.y*Math.abs(Bs.y)+i.z*Math.abs(Bs.z),l=e.dot(Bs),c=t.dot(Bs),h=n.dot(Bs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Kt=new P,fl=new J,hv=0,It=class extends fi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=vf,this.updateRanges=[],this.gpuType=An,this.version=0,this._normalizationScale=e!==void 0?Qc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fl.fromBufferAttribute(this,t),fl.applyMatrix3(e),this.setXY(t,fl.x,fl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):bf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Mf(e,this.array)}};var Zo=class extends It{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var jo=class extends It{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ze=class extends It{constructor(e,t,n){super(new Float32Array(e),t,n)}},uv=new Ke,Do=new P,fu=new P,Jt=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):uv.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Do.subVectors(e,this.center);let t=Do.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Do,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Do.copy(e.center).add(fu)),this.expandByPoint(Do.copy(e.center).sub(fu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},fv=0,Qn=new we,du=new Ot,Sr=new P,kn=new Ke,No=new Ke,an=new P,mt=class s extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fv++}),this.uuid=pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ox(e)?jo:Zo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ge().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Qn.makeRotationFromQuaternion(e),this.applyMatrix4(Qn),this}rotateX(e){return Qn.makeRotationX(e),this.applyMatrix4(Qn),this}rotateY(e){return Qn.makeRotationY(e),this.applyMatrix4(Qn),this}rotateZ(e){return Qn.makeRotationZ(e),this.applyMatrix4(Qn),this}translate(e,t,n){return Qn.makeTranslation(e,t,n),this.applyMatrix4(Qn),this}scale(e,t,n){return Qn.makeScale(e,t,n),this.applyMatrix4(Qn),this}lookAt(e){return du.lookAt(e),du.updateMatrix(),this.applyMatrix4(du.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sr).negate(),this.translate(Sr.x,Sr.y,Sr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ze(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&De("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ke);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];No.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(kn.min,No.min),kn.expandByPoint(an),an.addVectors(kn.max,No.max),kn.expandByPoint(an)):(kn.expandByPoint(No.min),kn.expandByPoint(No.max))}kn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)an.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(an));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)an.fromBufferAttribute(a,c),l&&(Sr.fromBufferAttribute(e,c),an.add(Sr)),i=Math.max(i,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new It(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let w=0;w<n.count;w++)a[w]=new P,l[w]=new P;let h=new P,u=new P,f=new P,d=new J,p=new J,x=new J,m=new P,g=new P;function v(w,T,R){c[w]=c[T]=c[R]=1,h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,T),f.fromBufferAttribute(n,R),d.fromBufferAttribute(r,w),p.fromBufferAttribute(r,T),x.fromBufferAttribute(r,R),u.sub(h),f.sub(h),p.sub(d),x.sub(d);let I=1/(p.x*x.y-x.x*p.y);isFinite(I)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(I),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(I),a[w].add(m),a[T].add(m),a[R].add(m),l[w].add(g),l[T].add(g),l[R].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let w=0,T=b.length;w<T;++w){let R=b[w],I=R.start,N=R.count;for(let L=I,U=I+N;L<U;L+=3)v(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let _=new P,M=new P,E=new P,y=new P;function S(w){E.fromBufferAttribute(i,w),y.copy(E);let T=a[w];_.copy(T),_.sub(E.multiplyScalar(E.dot(T))).normalize(),M.crossVectors(y,T);let I=M.dot(l[w])<0?-1:1;o.setXYZW(w,_.x,_.y,_.z,I)}for(let w=0,T=n.count;w<T;++w)c[w]&&S(w);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new It(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new It(f,h,u)}if(this.index===null)return De("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},zr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=vf,this.updateRanges=[],this.version=0,this.uuid=pi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Tp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Tp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Tp(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=pi()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Tn=new P,Hr=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Qc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix4(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyNormalMatrix(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.transformDirection(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Xo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new It(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Xo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):bf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Mf(e,this.data.array)}},pu=new P,dv=new P,pv=new Ge,Qt=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=pu.subVectors(n,t).cross(dv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(pu),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||pv.getNormalMatrix(e),i=this.coplanarPoint(pu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},mv=0,Un=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mv++}),this.uuid=pi(),this.name="",this.type="Material",this.blending=jr,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ku,this.blendDst=Ju,this.blendEquation=er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=Ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ol,this.stencilZFail=Ol,this.stencilZPass=Ol,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){De(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){De(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ie().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Qt().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new J().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new J().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Vi=new P,mu=new P,dl=new P,pl=new P,ii=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vi.copy(this.origin).addScaledVector(this.direction,t),Vi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){mu.copy(e).add(t).multiplyScalar(.5),dl.copy(t).sub(e).normalize(),pl.copy(this.origin).sub(mu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(dl),a=pl.dot(this.direction),l=-pl.dot(dl),c=pl.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(mu).addScaledVector(dl,f),d}intersectSphere(e,t){if(e.radius<0)return null;Vi.subVectors(e.center,this.origin);let n=Vi.dot(this.direction),i=Vi.dot(Vi)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Vi)!==null}intersectTriangle(e,t,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,d=e.z-o.z,p=t.x-o.x,x=t.y-o.y,m=t.z-o.z,g=n.x-o.x,v=n.y-o.y,b=n.z-o.z,_=Math.abs(l),M=Math.abs(c),E=Math.abs(h),y,S,w,T,R,I,N,L,U,z,k,X;if(_>=M&&_>=E?(w=l,I=u,U=p,X=g,l>=0?(y=c,S=h,T=f,R=d,N=x,L=m,z=v,k=b):(y=h,S=c,T=d,R=f,N=m,L=x,z=b,k=v)):M>=E?(w=c,I=f,U=x,X=v,c>=0?(y=h,S=l,T=d,R=u,N=m,L=p,z=b,k=g):(y=l,S=h,T=u,R=d,N=p,L=m,z=g,k=b)):(w=h,I=d,U=m,X=b,h>=0?(y=l,S=c,T=u,R=f,N=p,L=x,z=g,k=v):(y=c,S=l,T=f,R=u,N=x,L=p,z=v,k=g)),w===0)return null;let H=y/w,V=S/w,$=1/w,ie=T-H*I,me=R-V*I,Z=N-H*U,se=L-V*U,be=z-H*X,Ae=k-V*X,ge=be*se-Ae*Z,Ne=ie*Ae-me*be,St=Z*me-se*ie;if(i){if(ge<0||Ne<0||St<0)return null}else if((ge<0||Ne<0||St<0)&&(ge>0||Ne>0||St>0))return null;let Oe=ge+Ne+St;if(Oe===0)return null;let qe=$*(ge*I+Ne*U+St*X);return(Oe>0?qe<0:qe>0)?null:this.at(qe/Oe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ln=class extends Un{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=Qu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},wp=new we,zs=new ii,ml=new Jt,Ap=new P,gl=new P,xl=new P,vl=new P,gu=new P,yl=new P,Rp=new P,_l=new P,Xe=class extends Ot{constructor(e=new mt,t=new ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){yl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(gu.fromBufferAttribute(u,e),o?yl.addScaledVector(gu,h):yl.addScaledVector(gu.sub(t),h))}t.add(yl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ml.copy(n.boundingSphere),ml.applyMatrix4(r),zs.copy(e.ray).recast(e.near),!(ml.containsPoint(zs.origin)===!1&&(zs.intersectSphere(ml,Ap)===null||zs.origin.distanceToSquared(Ap)>(e.far-e.near)**2))&&(wp.copy(r).invert(),zs.copy(e.ray).applyMatrix4(wp),!(n.boundingBox!==null&&zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,zs)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=o[m.materialIndex],v=Math.max(m.start,d.start),b=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,M=b;_<M;_+=3){let E=a.getX(_),y=a.getX(_+1),S=a.getX(_+2);i=bl(this,g,e,n,c,h,u,E,y,S),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let v=a.getX(m),b=a.getX(m+1),_=a.getX(m+2);i=bl(this,o,e,n,c,h,u,v,b,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=o[m.materialIndex],v=Math.max(m.start,d.start),b=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,M=b;_<M;_+=3){let E=_,y=_+1,S=_+2;i=bl(this,g,e,n,c,h,u,E,y,S),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let v=m,b=m+1,_=m+2;i=bl(this,o,e,n,c,h,u,v,b,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function gv(s,e,t,n,i,r,o,a){let l;if(e.side===hn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===qn,a),l===null)return null;_l.copy(a),_l.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(_l);return c<t.near||c>t.far?null:{distance:c,point:_l.clone(),object:s}}function bl(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,gl),s.getVertexPosition(l,xl),s.getVertexPosition(c,vl);let h=gv(s,e,t,n,gl,xl,vl,Rp);if(h){let u=new P;vn.getBarycoord(Rp,gl,xl,vl,u),i&&(h.uv=vn.getInterpolatedAttribute(i,a,l,c,u,new J)),r&&(h.uv1=vn.getInterpolatedAttribute(r,a,l,c,u,new J)),o&&(h.normal=vn.getInterpolatedAttribute(o,a,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new P,materialIndex:0};vn.getNormal(gl,xl,vl,f.normal),h.face=f,h.barycoord=u}return h}var Uo=new ft,Cp=new ft,Pp=new ft,xv=new ft,Ip=new we,Ml=new P,xu=new Jt,Lp=new we,vu=new ii,Ko=class extends Xe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Cu,this.bindMatrix=new we,this.bindMatrixInverse=new we,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ke),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ml),this.boundingBox.expandByPoint(Ml)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Jt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ml),this.boundingSphere.expandByPoint(Ml)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xu.copy(this.boundingSphere),xu.applyMatrix4(i),e.ray.intersectsSphere(xu)!==!1&&(Lp.copy(i).invert(),vu.copy(e.ray).applyMatrix4(Lp),!(this.boundingBox!==null&&vu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,vu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ft,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Cu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Lm?this.bindMatrixInverse.copy(this.bindMatrix).invert():De("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Cp.fromBufferAttribute(i.attributes.skinIndex,e),Pp.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(Uo.copy(t),t.set(0,0,0,0)):(Uo.set(t.x,t.y,t.z,1),t.set(0,0,0)),Uo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Pp.getComponent(r);if(o!==0){let a=Cp.getComponent(r);Ip.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(xv.copy(Uo).applyMatrix4(Ip),o)}}return t.isVector4&&(t.w=Uo.w),t.applyMatrix4(this.bindMatrixInverse)}},kr=class extends Ot{constructor(){super(),this.isBone=!0,this.type="Bone"}},ui=class extends Dt{constructor(e=null,t=1,n=1,i,r,o,a,l,c=Yt,h=Yt,u,f){super(null,o,a,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Dp=new we,vv=new we,Jo=class s{constructor(e=[],t=[]){this.uuid=pi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){De("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new we)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new we;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:vv;Dp.multiplyMatrices(a,t[r]),Dp.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ui(t,e,e,Nn,An);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(De("Skeleton: No bone found with UUID:",r),o=new kr),this.bones.push(o),this.boneInverses.push(new we().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Yi=class extends It{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Er=new we,Np=new we,Sl=[],Up=new Ke,yv=new we,Fo=new Xe,Oo=new Jt,Qo=class extends Xe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Yi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,yv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ke),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Er),Up.copy(e.boundingBox).applyMatrix4(Er),this.boundingBox.union(Up)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Er),Oo.copy(e.boundingSphere).applyMatrix4(Er),this.boundingSphere.union(Oo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Fo.geometry=this.geometry,Fo.material=this.material,Fo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oo.copy(this.boundingSphere),Oo.applyMatrix4(n),e.ray.intersectsSphere(Oo)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Er),Np.multiplyMatrices(n,Er),Fo.matrixWorld=Np,Fo.raycast(e,Sl);for(let o=0,a=Sl.length;o<a;o++){let l=Sl[o];l.instanceId=r,l.object=this,t.push(l)}Sl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Yi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ui(new Float32Array(i*this.count),i,this.count,yc,An));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Hs=new Jt,_v=new J(.5,.5),El=new P,$i=class{constructor(e=new Qt,t=new Qt,n=new Qt,i=new Qt,r=new Qt,o=new Qt){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ti,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],v=r[12],b=r[13],_=r[14],M=r[15];if(i[0].setComponents(c-o,d-h,g-p,M-v).normalize(),i[1].setComponents(c+o,d+h,g+p,M+v).normalize(),i[2].setComponents(c+a,d+u,g+x,M+b).normalize(),i[3].setComponents(c-a,d-u,g-x,M-b).normalize(),n)i[4].setComponents(l,f,m,_).normalize(),i[5].setComponents(c-l,d-f,g-m,M-_).normalize();else if(i[4].setComponents(c-l,d-f,g-m,M-_).normalize(),t===ti)i[5].setComponents(c+l,d+f,g+m,M+_).normalize();else if(t===Dr)i[5].setComponents(l,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hs)}intersectsSprite(e){Hs.center.set(0,0,0);let t=_v.distanceTo(e.center);return Hs.radius=.7071067811865476+t,Hs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(El.x=i.normal.x>0?e.max.x:e.min.x,El.y=i.normal.y>0?e.max.y:e.min.y,El.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(El)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Fp=new we,ea=class s{constructor(){this.coordinateSystem=ti,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];Fp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new $i),n[i].setFromProjectionMatrix(Fp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new $i),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};function yu(s,e){return s-e}function bv(s,e){return s.z-e.z}function Mv(s,e){return e.z-s.z}var Nu=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let r=this.pool,o=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let a=r[this.index];o.push(a),this.index++,a.start=e,a.count=t,a.z=n,a.index=i}reset(){this.list.length=0,this.index=0}},Dn=new we,Sv=new Ie(1,1,1),Ev=new $i,Tv=new ea,Tl=new Ke,ks=new Jt,_u=new P,Op=new P,Bp=new P,wv=new P,bu=new Nu,xn=new Xe,wl=[];function Av(s,e,t=0){let n=e.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==e.array.constructor){let i=s.count;for(let r=0;r<i;r++)for(let o=0;o<n;o++)e.setComponent(r+t,o,s.getComponent(r,o))}else e.array.set(s.array,t*n);e.needsUpdate=!0}function yi(s,e){if(s.constructor!==e.constructor){let t=Math.min(s.length,e.length);for(let n=0;n<t;n++)e[n]=s[n]}else{let t=Math.min(s.length,e.length);e.set(new s.constructor(s.buffer,0,t))}}var ta=class extends Xe{constructor(e,t,n=t*2,i){super(new mt,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(e),this._mergedDrawStarts=new Int32Array(e),this._mergedDrawInstanceCounts=new Int32Array(e),this._mergedDrawCount=0,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._previousMatricesTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new ui(t,e,e,Nn,An);this._matricesTexture=n}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),n=new ui(t,e,e,wa,si);this._indirectTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),n=new ui(t,e,e,Nn,An);n.colorSpace=et.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let o=e.getAttribute(r),{array:a,itemSize:l,normalized:c}=o,h=new a.constructor(n*l),u=new It(h,l,c);t.setAttribute(r,u)}if(e.getIndex()!==null){let r=n>65535?new Uint32Array(i):new Uint16Array(i);t.setIndex(new It(r,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(!e.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=e.getAttribute(n),r=t.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ke);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,Dn),this.getBoundingBoxAt(r,Tl).applyMatrix4(Dn),e.union(Tl)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jt);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,Dn),this.getBoundingSphereAt(r,ks).applyMatrix4(Dn),e.union(ks)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:e},i=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(yu),i=this._availableInstanceIds.shift(),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;Dn.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let o=this._colorsTexture;return o&&(Sv.toArray(o.image.data,i*4),o.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let o=e.getIndex();if(o!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?o.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(yu),l=this._availableGeometryIds.shift(),r[l]=i):(l=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(l,e),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),o=t.getIndex(),a=this._geometryInfo[e];if(i&&o.count>a.reservedIndexCount||t.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=a.vertexStart,c=a.reservedVertexCount;a.vertexCount=t.getAttribute("position").count;for(let h in n.attributes){let u=t.getAttribute(h),f=n.getAttribute(h);Av(u,f,l);let d=u.itemSize;for(let p=u.count,x=c;p<x;p++){let m=l+p;for(let g=0;g<d;g++)f.setComponent(m,g,0)}f.needsUpdate=!0,f.addUpdateRange(l*d,c*d)}if(i){let h=a.indexStart,u=a.reservedIndexCount;a.indexCount=t.getIndex().count;for(let f=0;f<o.count;f++)r.setX(h+f,l+o.getX(f));for(let f=o.count,d=u;f<d;f++)r.setX(h+f,l);r.needsUpdate=!0,r.addUpdateRange(h,a.reservedIndexCount)}return a.start=i?a.indexStart:a.vertexStart,a.count=i?a.indexCount:a.vertexCount,a.boundingBox=null,t.boundingBox!==null&&(a.boundingBox=t.boundingBox.clone()),a.boundingSphere=null,t.boundingSphere!==null&&(a.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].active&&n[i].geometryIndex===e&&this.deleteInstance(i);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,i=n.map((o,a)=>a).sort((o,a)=>n[o].vertexStart-n[a].vertexStart),r=this.geometry;for(let o=0,a=n.length;o<a;o++){let l=i[o],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==t){let{indexStart:h,vertexStart:u,reservedIndexCount:f}=c,d=r.index,p=d.array,x=e-u;for(let m=h;m<h+f;m++)p[m]=p[m]+x;d.array.copyWithin(t,h,h+f),d.addUpdateRange(t,f),d.needsUpdate=!0,c.indexStart=t}t+=c.reservedIndexCount}if(c.vertexStart!==e){let{vertexStart:h,reservedVertexCount:u}=c,f=r.attributes;for(let d in f){let p=f[d],{array:x,itemSize:m}=p;x.copyWithin(e*m,h*m,(h+u)*m),p.addUpdateRange(e*m,u*m),p.needsUpdate=!0}c.vertexStart=e}e+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingBox===null){let r=new Ke,o=n.index,a=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let h=l;o&&(h=o.getX(h)),r.expandByPoint(_u.fromBufferAttribute(a,h))}i.boundingBox=r}return t.copy(i.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingSphere===null){let r=new Jt;this.getBoundingBoxAt(e,Tl),Tl.getCenter(r.center);let o=n.index,a=n.attributes.position,l=0;for(let c=i.start,h=i.start+i.count;c<h;c++){let u=c;o&&(u=o.getX(u)),_u.fromBufferAttribute(a,u),l=Math.max(l,r.center.distanceToSquared(_u))}r.radius=Math.sqrt(l),i.boundingSphere=r}return t.copy(i.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,i=this._matricesTexture.image.data;return t.toArray(i,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null?t.isVector4?t.set(1,1,1,1):t.setRGB(1,1,1):t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this._visibilityChanged=!0,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(yu);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let i=new Int32Array(e),r=new Int32Array(e);yi(this._multiDrawCounts,i),yi(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r;let o=new Int32Array(e),a=new Int32Array(e),l=new Int32Array(e);yi(this._mergedDrawCounts,o),yi(this._mergedDrawStarts,a),yi(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=o,this._mergedDrawStarts=a,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=e;let c=this._indirectTexture,h=this._matricesTexture,u=this._colorsTexture;c.dispose(),this._initIndirectTexture(),yi(c.image.data,this._indirectTexture.image.data),h.dispose(),this._initMatricesTexture(),yi(h.image.data,this._matricesTexture.image.data),u&&(u.dispose(),this._initColorsTexture(),yi(u.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new mt,this._initializeGeometry(r));let o=this.geometry;r.index&&yi(r.index.array,o.index.array);for(let a in r.attributes)yi(r.attributes[a].array,o.attributes[a].array);this._visibilityChanged=!0}raycast(e,t){let n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,o=this.geometry;xn.material=this.material,xn.geometry.index=o.index,xn.geometry.attributes=o.attributes,xn.geometry.boundingBox===null&&(xn.geometry.boundingBox=new Ke),xn.geometry.boundingSphere===null&&(xn.geometry.boundingSphere=new Jt);for(let a=0,l=n.length;a<l;a++){if(!n[a].visible||!n[a].active)continue;let c=n[a].geometryIndex,h=i[c];xn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(a,xn.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,xn.geometry.boundingBox),this.getBoundingSphereAt(c,xn.geometry.boundingSphere),xn.raycast(e,wl);for(let u=0,f=wl.length;u<f;u++){let d=wl[u];d.object=this,d.batchId=a,t.push(d)}wl.length=0}xn.material=null,xn.geometry.index=null,xn.geometry.attributes={},xn.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._multiDrawBytesPerElement=e._multiDrawBytesPerElement,this._mergedDrawCounts=e._mergedDrawCounts.slice(),this._mergedDrawStarts=e._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=e._mergedDrawInstanceCounts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),e._colorsTexture!==null?(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}_updateDrawParameters(e,t,n,i="multiDraw"){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let r=t.getIndex(),o=r===null?1:r.array.BYTES_PER_ELEMENT,a=1;n.wireframe&&(a=2,o=t.attributes.position.count>65535?4:2);let l=this._instanceInfo,c=this._multiDrawStarts,h=this._multiDrawCounts,u=this._mergedDrawStarts,f=this._mergedDrawCounts,d=this._mergedDrawInstanceCounts,p=this._geometryInfo,x=this.perObjectFrustumCulled,m=this._indirectTexture,g=m.image.data,v=e.isArrayCamera?Tv:Ev;x&&(e.isArrayCamera?v.setFromArrayCamera(e):(Dn.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(this.matrixWorld),v.setFromProjectionMatrix(Dn,e.coordinateSystem,e.reversedDepth)));let b=0,_=0;if(this.sortObjects){Dn.copy(this.matrixWorld).invert(),Op.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Dn),Bp.set(0,0,-1).transformDirection(e.matrixWorld).transformDirection(Dn);for(let y=0,S=l.length;y<S;y++)if(l[y].visible&&l[y].active){let w=l[y].geometryIndex;this.getMatrixAt(y,Dn),this.getBoundingSphereAt(w,ks).applyMatrix4(Dn);let T=!1;if(x&&(T=!v.intersectsSphere(ks)),!T){let R=p[w],I=wv.subVectors(ks.center,Op).dot(Bp);bu.push(R.start,R.count,I,y)}}let M=bu.list,E=this.customSort;E===null?M.sort(n.transparent?Mv:bv):E.call(this,M,e);for(let y=0,S=M.length;y<S;y++){let w=M[y],T=w.start*o*a,R=w.count*a;i==="merged"?_>0&&u[_-1]===T&&f[_-1]===R?d[_-1]++:(u[_]=T,f[_]=R,d[_]=1,_++):(c[b]=T,h[b]=R),g[b]=w.index,b++}bu.reset()}else for(let M=0,E=l.length;M<E;M++)if(l[M].visible&&l[M].active){let y=l[M].geometryIndex,S=!1;if(x&&(this.getMatrixAt(M,Dn),this.getBoundingSphereAt(y,ks).applyMatrix4(Dn),S=!v.intersectsSphere(ks)),!S){let w=p[y],T=w.start*o*a,R=w.count*a;i==="merged"?_>0&&u[_-1]===T&&f[_-1]===R?d[_-1]++:(u[_]=T,f[_]=R,d[_]=1,_++):(c[b]=T,h[b]=R),g[b]=M,b++}}m.needsUpdate=!0,this._multiDrawCount=b,this._mergedDrawCount=_,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeRender(e,t,n,i,r){e.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,i,r)}onBeforeShadow(e,t,n,i,r,o){e.isWebGPURenderer!==!0&&this._updateDrawParameters(i,r,o)}},gs=class extends Un{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},$l=new P,Zl=new P,zp=new we,Bo=new ii,Al=new Jt,Mu=new P,Hp=new P,Si=class extends Ot{constructor(e=new mt,t=new gs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)$l.fromBufferAttribute(t,i-1),Zl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=$l.distanceTo(Zl);e.setAttribute("lineDistance",new Ze(n,1))}else De("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Al.copy(n.boundingSphere),Al.applyMatrix4(i),Al.radius+=r,e.ray.intersectsSphere(Al)===!1)return;zp.copy(i).invert(),Bo.copy(e.ray).applyMatrix4(zp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=c){let g=h.getX(x),v=h.getX(x+1),b=Rl(this,e,Bo,l,g,v,x);b&&t.push(b)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(d),g=Rl(this,e,Bo,l,x,m,p-1);g&&t.push(g)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=c){let g=Rl(this,e,Bo,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=Rl(this,e,Bo,l,p-1,d,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Rl(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if($l.fromBufferAttribute(a,i),Zl.fromBufferAttribute(a,r),t.distanceSqToSegment($l,Zl,Mu,Hp)>n)return;Mu.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Mu);if(!(c<e.near||c>e.far))return{distance:c,point:Hp.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var kp=new P,Vp=new P,xs=class extends Si{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)kp.fromBufferAttribute(t,i),Vp.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+kp.distanceTo(Vp);e.setAttribute("lineDistance",new Ze(n,1))}else De("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ei=class extends Si{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Vr=class extends Un{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Gp=new we,Uu=new ii,Cl=new Jt,Pl=new P,vs=class extends Ot{constructor(e=new mt,t=new Vr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cl.copy(n.boundingSphere),Cl.applyMatrix4(i),Cl.radius+=r,e.ray.intersectsSphere(Cl)===!1)return;Gp.copy(i).invert(),Uu.copy(e.ray).applyMatrix4(Gp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,x=d;p<x;p++){let m=c.getX(p);Pl.fromBufferAttribute(u,m),Wp(Pl,m,l,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,x=d;p<x;p++)Pl.fromBufferAttribute(u,p),Wp(Pl,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Wp(s,e,t,n,i,r,o){let a=Uu.distanceSqToPoint(s);if(a<t){let l=new P;Uu.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var na=class extends Dt{constructor(e,t,n,i,r=Lt,o=Lt,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function u(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}};var ia=class extends Dt{constructor(e=[],t=tr,n,i,r,o,a,l,c,h){super(e,t,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Zi=class extends Dt{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ji=class extends Dt{constructor(e,t,n=si,i,r,o,a=Yt,l=Yt,c,h=Xi,u=1){if(h!==Xi&&h!==is)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},sa=class extends ji{constructor(e,t=si,n=tr,i,r,o=Yt,a=Yt,l,c=Xi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,i,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ra=class extends Dt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Vn=class s extends mt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Ze(c,3)),this.setAttribute("normal",new Ze(h,3)),this.setAttribute("uv",new Ze(u,2));function p(x,m,g,v,b,_,M,E,y,S,w){let T=_/y,R=M/S,I=_/2,N=M/2,L=E/2,U=y+1,z=S+1,k=0,X=0,H=new P;for(let V=0;V<z;V++){let $=V*R-N;for(let ie=0;ie<U;ie++){let me=ie*T-I;H[x]=me*v,H[m]=$*b,H[g]=L,c.push(H.x,H.y,H.z),H[x]=0,H[m]=0,H[g]=E>0?1:-1,h.push(H.x,H.y,H.z),u.push(ie/y),u.push(1-V/S),k+=1}}for(let V=0;V<S;V++)for(let $=0;$<y;$++){let ie=f+$+U*V,me=f+$+U*(V+1),Z=f+($+1)+U*(V+1),se=f+($+1)+U*V;l.push(ie,me,se),l.push(me,Z,se),X+=6}a.addGroup(d,X,w),d+=X,f+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Ki=class s extends mt{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,p=n*2+r,x=i+1,m=new P,g=new P;for(let v=0;v<=p;v++){let b=0,_=0,M=0,E=0;if(v<=n){let w=v/n,T=w*Math.PI/2;_=-h-e*Math.cos(T),M=e*Math.sin(T),E=-e*Math.cos(T),b=w*u}else if(v<=n+r){let w=(v-n)/r;_=-h+w*t,M=e,E=0,b=u+w*f}else{let w=(v-n-r)/n,T=w*Math.PI/2;_=h+e*Math.sin(T),M=e*Math.cos(T),E=e*Math.sin(T),b=u+f+w*u}let y=Math.max(0,Math.min(1,b/d)),S=0;v===0?S=.5/i:v===p&&(S=-.5/i);for(let w=0;w<=i;w++){let T=w/i,R=T*Math.PI*2,I=Math.sin(R),N=Math.cos(R);g.x=-M*N,g.y=_,g.z=M*I,a.push(g.x,g.y,g.z),m.set(-M*N,E,M*I),m.normalize(),l.push(m.x,m.y,m.z),c.push(T+S,y)}if(v>0){let w=(v-1)*x;for(let T=0;T<i;T++){let R=w+T,I=w+T+1,N=v*x+T,L=v*x+T+1;o.push(R,I,N),o.push(I,L,N)}}}this.setIndex(o),this.setAttribute("position",new Ze(a,3)),this.setAttribute("normal",new Ze(l,3)),this.setAttribute("uv",new Ze(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},oa=class s extends mt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new P,h=new J;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*i;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ze(o,3)),this.setAttribute("normal",new Ze(a,3)),this.setAttribute("uv",new Ze(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ys=class s extends mt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,x=[],m=n/2,g=0;v(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Ze(u,3)),this.setAttribute("normal",new Ze(f,3)),this.setAttribute("uv",new Ze(d,2));function v(){let _=new P,M=new P,E=0,y=(t-e)/n;for(let S=0;S<=r;S++){let w=[],T=S/r,R=T*(t-e)+e;for(let I=0;I<=i;I++){let N=I/i,L=N*l+a,U=Math.sin(L),z=Math.cos(L);M.x=R*U,M.y=-T*n+m,M.z=R*z,u.push(M.x,M.y,M.z),_.set(U,y,z).normalize(),f.push(_.x,_.y,_.z),d.push(N,1-T),w.push(p++)}x.push(w)}for(let S=0;S<i;S++)for(let w=0;w<r;w++){let T=x[w][S],R=x[w+1][S],I=x[w+1][S+1],N=x[w][S+1];(e>0||w!==0)&&(h.push(T,R,N),E+=3),(t>0||w!==r-1)&&(h.push(R,I,N),E+=3)}c.addGroup(g,E,0),g+=E}function b(_){let M=p,E=new J,y=new P,S=0,w=_===!0?e:t,T=_===!0?1:-1;for(let I=1;I<=i;I++)u.push(0,m*T,0),f.push(0,T,0),d.push(.5,.5),p++;let R=p;for(let I=0;I<=i;I++){let L=I/i*l+a,U=Math.cos(L),z=Math.sin(L);y.x=w*z,y.y=m*T,y.z=w*U,u.push(y.x,y.y,y.z),f.push(0,T,0),E.x=U*.5+.5,E.y=z*.5*T+.5,d.push(E.x,E.y),p++}for(let I=0;I<i;I++){let N=M+I,L=R+I;_===!0?h.push(L,L+1,N):h.push(L+1,L,N),S+=3}c.addGroup(g,S,_===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},aa=class s extends ys{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){De("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new J:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,i=[],r=[],o=[],a=new P,l=new we;for(let d=0;d<=e;d++){let p=d/e;i[d]=this.getTangentAt(p,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Ve(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(Ve(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Gr=class extends Gn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new J){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},jl=class extends Gr{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Sf(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var qp=new P,Xp=new P,Su=new Sf,Eu=new Sf,Tu=new Sf,Kl=class extends Gn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new P){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Xp.subVectors(i[0],i[1]).add(i[0]),c=Xp);let u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(qp.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=qp),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Su.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,x,m),Eu.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,x,m),Tu.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Su.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Eu.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Tu.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Su.calc(l),Eu.calc(l),Tu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new P().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Yp(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function Rv(s,e){let t=1-s;return t*t*e}function Cv(s,e){return 2*(1-s)*s*e}function Pv(s,e){return s*s*e}function Go(s,e,t,n){return Rv(s,e)+Cv(s,t)+Pv(s,n)}function Iv(s,e){let t=1-s;return t*t*t*e}function Lv(s,e){let t=1-s;return 3*t*t*s*e}function Dv(s,e){return 3*(1-s)*s*s*e}function Nv(s,e){return s*s*s*e}function Wo(s,e,t,n,i){return Iv(s,e)+Lv(s,t)+Dv(s,n)+Nv(s,i)}var la=class extends Gn{constructor(e=new J,t=new J,n=new J,i=new J){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new J){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Wo(e,i.x,r.x,o.x,a.x),Wo(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Jl=class extends Gn{constructor(e=new P,t=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new P){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Wo(e,i.x,r.x,o.x,a.x),Wo(e,i.y,r.y,o.y,a.y),Wo(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ca=class extends Gn{constructor(e=new J,t=new J){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new J){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new J){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ql=class extends Gn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ha=class extends Gn{constructor(e=new J,t=new J,n=new J){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new J){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Go(e,i.x,r.x,o.x),Go(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ec=class extends Gn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Go(e,i.x,r.x,o.x),Go(e,i.y,r.y,o.y),Go(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ua=class extends Gn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new J){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Yp(a,l.x,c.x,h.x,u.x),Yp(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new J().fromArray(i))}return this}},Fu=Object.freeze({__proto__:null,ArcCurve:jl,CatmullRomCurve3:Kl,CubicBezierCurve:la,CubicBezierCurve3:Jl,EllipseCurve:Gr,LineCurve:ca,LineCurve3:Ql,QuadraticBezierCurve:ha,QuadraticBezierCurve3:ec,SplineCurve:ua}),tc=class extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Fu[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},fa=class extends tc{constructor(e){super(),this.type="Path",this.currentPoint=new J,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ca(this.currentPoint.clone(),new J(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new ha(this.currentPoint.clone(),new J(e,t),new J(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new la(this.currentPoint.clone(),new J(e,t),new J(n,i),new J(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ua(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){let c=new Gr(e,t,n,i,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Xs=class extends fa{constructor(e){super(e),this.uuid=pi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new fa().fromJSON(i))}return this}};function Uv(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=Ym(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Hv(s,e,r,t)),s.length>80*t){a=s[0],l=s[1];let h=a,u=l;for(let f=t;f<i;f+=t){let d=s[f],p=s[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return da(r,o,t,a,l,c,0),o}function Ym(s,e,t,n,i){let r;if(i===Kv(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=$p(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=$p(o/n|0,s[o],s[o+1],r);return r&&Wr(r,r.next)&&(ma(r),r=r.next),r}function Ys(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Wr(t,t.next)||Ht(t.prev,t,t.next)===0)){if(ma(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function da(s,e,t,n,i,r,o){if(!s)return;!o&&r&&qv(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Ov(s,n,i,r):Fv(s)){e.push(l.i,s.i,c.i),ma(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=Bv(Ys(s),e),da(s,e,t,n,i,r,2)):o===2&&zv(s,e,t,n,i,r):da(Ys(s),e,t,n,i,r,1);break}}}function Fv(s){let e=s.prev,t=s,n=s.next;if(Ht(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(i,r,o),u=Math.min(a,l,c),f=Math.max(i,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&zo(i,a,r,l,o,c,p.x,p.y)&&Ht(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Ov(s,e,t,n){let i=s.prev,r=s,o=s.next;if(Ht(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),x=Math.max(a,l,c),m=Math.max(h,u,f),g=Ou(d,p,e,t,n),v=Ou(x,m,e,t,n),b=s.prevZ,_=s.nextZ;for(;b&&b.z>=g&&_&&_.z<=v;){if(b.x>=d&&b.x<=x&&b.y>=p&&b.y<=m&&b!==i&&b!==o&&zo(a,h,l,u,c,f,b.x,b.y)&&Ht(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==i&&_!==o&&zo(a,h,l,u,c,f,_.x,_.y)&&Ht(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=g;){if(b.x>=d&&b.x<=x&&b.y>=p&&b.y<=m&&b!==i&&b!==o&&zo(a,h,l,u,c,f,b.x,b.y)&&Ht(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=v;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==i&&_!==o&&zo(a,h,l,u,c,f,_.x,_.y)&&Ht(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Bv(s,e){let t=s;do{let n=t.prev,i=t.next.next;!Wr(n,i)&&Zm(n,t,t.next,i)&&pa(n,i)&&pa(i,n)&&(e.push(n.i,t.i,i.i),ma(t),ma(t.next),t=s=i),t=t.next}while(t!==s);return Ys(t)}function zv(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&$v(o,a)){let l=jm(o,a);o=Ys(o,o.next),l=Ys(l,l.next),da(o,e,t,n,i,r,0),da(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Hv(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=Ym(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Yv(c))}i.sort(kv);for(let r=0;r<i.length;r++)t=Vv(i[r],t);return t}function kv(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function Vv(s,e){let t=Gv(s,e);if(!t)return e;let n=jm(t,s);return Ys(n,n.next),Ys(t,t.next)}function Gv(s,e){let t=e,n=s.x,i=s.y,r=-1/0,o;if(Wr(s,t))return t;do{if(Wr(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&$m(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);pa(t,s)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Wv(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Wv(s,e){return Ht(s.prev,s,e.prev)<0&&Ht(e.next,s,s.next)<0}function qv(s,e,t,n){let i=s;do i.z===0&&(i.z=Ou(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Xv(i)}function Xv(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function Ou(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Yv(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function $m(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function zo(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&$m(s,e,t,n,i,r,o,a)}function $v(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Zv(s,e)&&(pa(s,e)&&pa(e,s)&&jv(s,e)&&(Ht(s.prev,s,e.prev)||Ht(s,e.prev,e))||Wr(s,e)&&Ht(s.prev,s,s.next)>0&&Ht(e.prev,e,e.next)>0)}function Ht(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Wr(s,e){return s.x===e.x&&s.y===e.y}function Zm(s,e,t,n){let i=Ll(Ht(s,e,t)),r=Ll(Ht(s,e,n)),o=Ll(Ht(t,n,s)),a=Ll(Ht(t,n,e));return!!(i!==r&&o!==a||i===0&&Il(s,t,e)||r===0&&Il(s,n,e)||o===0&&Il(t,s,n)||a===0&&Il(t,e,n))}function Il(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Ll(s){return s>0?1:s<0?-1:0}function Zv(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Zm(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function pa(s,e){return Ht(s.prev,s,s.next)<0?Ht(s,e,s.next)>=0&&Ht(s,s.prev,e)>=0:Ht(s,e,s.prev)<0||Ht(s,s.next,e)<0}function jv(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function jm(s,e){let t=Bu(s.i,s.x,s.y),n=Bu(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function $p(s,e,t,n){let i=Bu(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ma(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Bu(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Kv(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var zu=class{static triangulate(e,t,n=2){return Uv(e,t,n)}},Wi=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Zp(e),jp(n,e);let o=e.length;t.forEach(Zp);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,jp(n,t[l]);let a=zu.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Zp(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function jp(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var qr=class s extends mt{constructor(e=new Xs([new J(.5,.5),new J(-.5,.5),new J(-.5,-.5),new J(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Ze(i,3)),this.setAttribute("uv",new Ze(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Jv,b,_=!1,M,E,y,S;if(g){b=g.getSpacedPoints(h),_=!0,f=!1;let ne=g.isCatmullRomCurve3?g.closed:!1;M=g.computeFrenetFrames(h,ne),E=new P,y=new P,S=new P}f||(m=0,d=0,p=0,x=0);let w=a.extractPoints(c),T=w.shape,R=w.holes;if(!Wi.isClockWise(T)){T=T.reverse();for(let ne=0,ue=R.length;ne<ue;ne++){let le=R[ne];Wi.isClockWise(le)&&(R[ne]=le.reverse())}}function N(ne){let le=10000000000000001e-36,Te=ne[0];for(let _e=1;_e<=ne.length;_e++){let $e=_e%ne.length,Ue=ne[$e],st=Ue.x-Te.x,ot=Ue.y-Te.y,ut=st*st+ot*ot,B=Math.max(Math.abs(Ue.x),Math.abs(Ue.y),Math.abs(Te.x),Math.abs(Te.y)),Zt=le*B*B;if(ut<=Zt){ne.splice($e,1),_e--;continue}Te=Ue}}N(T),R.forEach(N);let L=R.length,U=T;for(let ne=0;ne<L;ne++){let ue=R[ne];T=T.concat(ue)}function z(ne,ue,le){return ue||ke("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(ue,le)}let k=T.length;function X(ne,ue,le){let Te,_e,$e,Ue=ne.x-ue.x,st=ne.y-ue.y,ot=le.x-ne.x,ut=le.y-ne.y,B=Ue*Ue+st*st,Zt=Ue*ut-st*ot;if(Math.abs(Zt)>Number.EPSILON){let it=Math.sqrt(B),wt=Math.sqrt(ot*ot+ut*ut),xe=ue.x-st/it,Gt=ue.y+Ue/it,ze=le.x-ut/wt,We=le.y+ot/wt,D=((ze-xe)*ut-(We-Gt)*ot)/(Ue*ut-st*ot);Te=xe+Ue*D-ne.x,_e=Gt+st*D-ne.y;let A=Te*Te+_e*_e;if(A<=2)return new J(Te,_e);$e=Math.sqrt(A/2)}else{let it=!1;Ue>Number.EPSILON?ot>Number.EPSILON&&(it=!0):Ue<-Number.EPSILON?ot<-Number.EPSILON&&(it=!0):Math.sign(st)===Math.sign(ut)&&(it=!0),it?(Te=-st,_e=Ue,$e=Math.sqrt(B)):(Te=Ue,_e=st,$e=Math.sqrt(B/2))}return new J(Te/$e,_e/$e)}let H=[];for(let ne=0,ue=U.length,le=ue-1,Te=ne+1;ne<ue;ne++,le++,Te++)le===ue&&(le=0),Te===ue&&(Te=0),H[ne]=X(U[ne],U[le],U[Te]);let V=[],$,ie=H.concat();for(let ne=0,ue=L;ne<ue;ne++){let le=R[ne];$=[];for(let Te=0,_e=le.length,$e=_e-1,Ue=Te+1;Te<_e;Te++,$e++,Ue++)$e===_e&&($e=0),Ue===_e&&(Ue=0),$[Te]=X(le[Te],le[$e],le[Ue]);V.push($),ie=ie.concat($)}let me;if(m===0)me=Wi.triangulateShape(U,R);else{let ne=[],ue=[];for(let le=0;le<m;le++){let Te=le/m,_e=d*Math.cos(Te*Math.PI/2),$e=p*Math.sin(Te*Math.PI/2)+x;for(let Ue=0,st=U.length;Ue<st;Ue++){let ot=z(U[Ue],H[Ue],$e);Ne(ot.x,ot.y,-_e),Te===0&&ne.push(ot)}for(let Ue=0,st=L;Ue<st;Ue++){let ot=R[Ue];$=V[Ue];let ut=[];for(let B=0,Zt=ot.length;B<Zt;B++){let it=z(ot[B],$[B],$e);Ne(it.x,it.y,-_e),Te===0&&ut.push(it)}Te===0&&ue.push(ut)}}me=Wi.triangulateShape(ne,ue)}let Z=me.length,se=p+x;for(let ne=0;ne<k;ne++){let ue=f?z(T[ne],ie[ne],se):T[ne];_?(y.copy(M.normals[0]).multiplyScalar(ue.x),E.copy(M.binormals[0]).multiplyScalar(ue.y),S.copy(b[0]).add(y).add(E),Ne(S.x,S.y,S.z)):Ne(ue.x,ue.y,0)}for(let ne=1;ne<=h;ne++)for(let ue=0;ue<k;ue++){let le=f?z(T[ue],ie[ue],se):T[ue];_?(y.copy(M.normals[ne]).multiplyScalar(le.x),E.copy(M.binormals[ne]).multiplyScalar(le.y),S.copy(b[ne]).add(y).add(E),Ne(S.x,S.y,S.z)):Ne(le.x,le.y,u/h*ne)}for(let ne=m-1;ne>=0;ne--){let ue=ne/m,le=d*Math.cos(ue*Math.PI/2),Te=p*Math.sin(ue*Math.PI/2)+x;for(let _e=0,$e=U.length;_e<$e;_e++){let Ue=z(U[_e],H[_e],Te);Ne(Ue.x,Ue.y,u+le)}for(let _e=0,$e=R.length;_e<$e;_e++){let Ue=R[_e];$=V[_e];for(let st=0,ot=Ue.length;st<ot;st++){let ut=z(Ue[st],$[st],Te);_?Ne(ut.x,ut.y+b[h-1].y,b[h-1].x+le):Ne(ut.x,ut.y,u+le)}}}be(),Ae();function be(){let ne=i.length/3;if(f){let ue=0,le=k*ue;for(let Te=0;Te<Z;Te++){let _e=me[Te];St(_e[2]+le,_e[1]+le,_e[0]+le)}ue=h+m*2,le=k*ue;for(let Te=0;Te<Z;Te++){let _e=me[Te];St(_e[0]+le,_e[1]+le,_e[2]+le)}}else{for(let ue=0;ue<Z;ue++){let le=me[ue];St(le[2],le[1],le[0])}for(let ue=0;ue<Z;ue++){let le=me[ue];St(le[0]+k*h,le[1]+k*h,le[2]+k*h)}}n.addGroup(ne,i.length/3-ne,0)}function Ae(){let ne=i.length/3,ue=0;ge(U,ue),ue+=U.length;for(let le=0,Te=R.length;le<Te;le++){let _e=R[le];ge(_e,ue),ue+=_e.length}n.addGroup(ne,i.length/3-ne,1)}function ge(ne,ue){let le=ne.length;for(;--le>=0;){let Te=le,_e=le-1;_e<0&&(_e=ne.length-1);for(let $e=0,Ue=h+m*2;$e<Ue;$e++){let st=k*$e,ot=k*($e+1),ut=ue+Te+st,B=ue+_e+st,Zt=ue+_e+ot,it=ue+Te+ot;Oe(ut,B,Zt,it)}}}function Ne(ne,ue,le){l.push(ne),l.push(ue),l.push(le)}function St(ne,ue,le){qe(ne),qe(ue),qe(le);let Te=i.length/3,_e=v.generateTopUV(n,i,Te-3,Te-2,Te-1);Je(_e[0]),Je(_e[1]),Je(_e[2])}function Oe(ne,ue,le,Te){qe(ne),qe(ue),qe(Te),qe(ue),qe(le),qe(Te);let _e=i.length/3,$e=v.generateSideWallUV(n,i,_e-6,_e-3,_e-2,_e-1);Je($e[0]),Je($e[1]),Je($e[3]),Je($e[1]),Je($e[2]),Je($e[3])}function qe(ne){i.push(l[ne*3+0]),i.push(l[ne*3+1]),i.push(l[ne*3+2])}function Je(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Qv(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Fu[i.type]().fromJSON(i)),new s(n,e.options)}},Jv={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new J(r,o),new J(a,l),new J(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[i*3],d=e[i*3+1],p=e[i*3+2],x=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new J(o,1-l),new J(c,1-u),new J(f,1-p),new J(x,1-g)]:[new J(a,1-l),new J(h,1-u),new J(d,1-p),new J(m,1-g)]}};function Qv(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ga=class s extends mt{constructor(e=[new J(0,-.5),new J(.5,0),new J(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Ve(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new P,f=new J,d=new P,p=new P,x=new P,m=0,g=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,d.x=g*1,d.y=-m,d.z=g*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(p)}for(let v=0;v<=t;v++){let b=n+v*h*i,_=Math.sin(b),M=Math.cos(b);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*_,u.y=e[E].y,u.z=e[E].x*M,o.push(u.x,u.y,u.z),f.x=v/t,f.y=E/(e.length-1),a.push(f.x,f.y);let y=l[3*E+0]*_,S=l[3*E+1],w=l[3*E+0]*M;c.push(y,S,w)}}for(let v=0;v<t;v++)for(let b=0;b<e.length-1;b++){let _=b+v*e.length,M=_,E=_+e.length,y=_+e.length+1,S=_+1;r.push(M,E,S),r.push(y,S,E)}this.setIndex(r),this.setAttribute("position",new Ze(o,3)),this.setAttribute("uv",new Ze(a,2)),this.setAttribute("normal",new Ze(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var Wn=class s extends mt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,f=t/l,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let v=g*f-o;for(let b=0;b<c;b++){let _=b*u-r;p.push(_,-v,0),x.push(0,0,1),m.push(b/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){let b=v+c*g,_=v+c*(g+1),M=v+1+c*(g+1),E=v+1+c*g;d.push(b,_,E),d.push(_,M,E)}this.setIndex(d),this.setAttribute("position",new Ze(p,3)),this.setAttribute("normal",new Ze(x,3)),this.setAttribute("uv",new Ze(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},_s=class s extends mt{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/i,d=new P,p=new J;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let g=r+m/n*o;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}u+=f}for(let x=0;x<i;x++){let m=x*(n+1);for(let g=0;g<n;g++){let v=g+m,b=v,_=v+n+1,M=v+n+2,E=v+1;a.push(b,_,E),a.push(_,M,E)}}this.setIndex(a),this.setAttribute("position",new Ze(l,3)),this.setAttribute("normal",new Ze(c,3)),this.setAttribute("uv",new Ze(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ti=class s extends mt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new P,f=new P,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let v=[],b=g/n,_=o+b*a,M=e*Math.cos(_),E=Math.sqrt(e*e-M*M),y=0;g===0&&o===0?y=.5/t:g===n&&l===Math.PI&&(y=-.5/t);for(let S=0;S<=t;S++){let w=S/t,T=i+w*r;u.x=-E*Math.cos(T),u.y=M,u.z=E*Math.sin(T),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(w+y,1-b),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let b=h[g][v+1],_=h[g][v],M=h[g+1][v],E=h[g+1][v+1];(g!==0||o>0)&&d.push(b,_,E),(g!==n-1||l<Math.PI)&&d.push(_,M,E)}this.setIndex(d),this.setAttribute("position",new Ze(p,3)),this.setAttribute("normal",new Ze(x,3)),this.setAttribute("uv",new Ze(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function sr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(Kp(i))i.isRenderTargetTexture?(De("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Kp(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Mn(s){let e={};for(let t=0;t<s.length;t++){let n=sr(s[t]);for(let i in n)e[i]=n[i]}return e}function Kp(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function ey(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Ef(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}var Km={clone:sr,merge:Mn},ty=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ny=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cn=class extends Un{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ty,this.fragmentShader=ny,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sr(e.uniforms),this.uniformsGroups=ey(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Ie().setHex(i.value);break;case"v2":this.uniforms[n].value=new J().fromArray(i.value);break;case"v3":this.uniforms[n].value=new P().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ft().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Ge().fromArray(i.value);break;case"m4":this.uniforms[n].value=new we().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},nc=class extends Cn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},kt=class extends Un{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jc,this.normalScale=new J(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Pn=class extends kt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new J(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ve(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Vs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Vs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ic=class extends Un{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sc=class extends Un{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ms(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Ho(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function iy(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Jp(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function sy(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var wi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},rc=class extends wi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Iu,endingEnd:Iu}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Lu:r=e,a=2*t-n;break;case Du:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Lu:o=e,l=2*n-t;break;case Du:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(i-t),x=p*p,m=x*p,g=-f*m+2*f*x-f*p,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*p+1,b=(-1-d)*m+(1.5+d)*x+.5*p,_=d*m-d*x;for(let M=0;M!==a;++M)r[M]=g*o[h+M]+v*o[c+M]+b*o[l+M]+_*o[u+M];return r}},oc=class extends wi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},ac=class extends wi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},lc=class extends wi{interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(i-t),x=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*p;return r}let f=a*2,d=e-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=d*f+p*2,v=u[g],b=u[g+1],_=e*f+p*2,M=h[_],E=h[_+1],y=oy(n,t,v,M,i);r[p]=Jm(y,x,b,E,m)}return r}};function Jm(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function ry(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function oy(s,e,t,n,i){let r=(s-e)/(i-e);for(let o=0;o<8;o++){let a=Jm(r,e,t,n,i)-s;if(Math.abs(a)<1e-10)break;let l=ry(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Fn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ms(t,this.TimeBufferType),this.values=ms(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ms(e.times,Array),values:ms(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Ho(e.settings)&&(n.settings={inTangents:ms(e.settings.inTangents,Array),outTangents:ms(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new oc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new lc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Gs:t=this.InterpolantFactoryMethodDiscrete;break;case Ws:t=this.InterpolantFactoryMethodLinear;break;case Fl:t=this.InterpolantFactoryMethodSmooth;break;case Pu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return De("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gs;case this.InterpolantFactoryMethodLinear:return Ws;case this.InterpolantFactoryMethodSmooth:return Fl;case this.InterpolantFactoryMethodBezier:return Pu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Ho(this.settings)&&(Qp(this.settings.inTangents,e),Qp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Ho(this.settings)&&(em(this.settings.inTangents,e),em(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(ke("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ke("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ke("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&Bx(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){ke("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Fl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let x=t[u+p];if(x!==t[f+p]||x!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Ho(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Qp(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function em(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=Ws;var Ji=class extends Fn{constructor(e,t,n){super(e,t,n)}};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Gs;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var xa=class extends Fn{constructor(e,t,n,i){super(e,t,n,i)}};xa.prototype.ValueTypeName="color";var Qi=class extends Fn{constructor(e,t,n,i){super(e,t,n,i)}};Qi.prototype.ValueTypeName="number";var cc=class extends wi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)yn.slerpFlat(r,0,o,c-a,o,c,l);return r}},es=class extends Fn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new cc(this.times,this.values,this.getValueSize(),e)}};es.prototype.ValueTypeName="quaternion";es.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends Fn{constructor(e,t,n){super(e,t,n)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Gs;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var bs=class extends Fn{constructor(e,t,n,i){super(e,t,n,i)}};bs.prototype.ValueTypeName="vector";var va=class{constructor(e="",t=-1,n=[],i=Dm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=pi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(ly(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Fn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=iy(l);l=Jp(l,1,h),c=Jp(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Qi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function ay(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Qi;case"vector":case"vector2":case"vector3":case"vector4":return bs;case"color":return xa;case"quaternion":return es;case"bool":case"boolean":return Ji;case"string":return ts}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function ly(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=ay(s.type);if(s.times===void 0){let n=[],i=[];sy(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),Ho(s.settings)&&(t.settings={inTangents:ms(s.settings.inTangents,Float32Array),outTangents:ms(s.settings.outTangents,Float32Array)}),t}var bi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(tm(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!tm(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function tm(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var hc=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Qm=new hc,Ai=class{constructor(e){this.manager=e!==void 0?e:Qm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ai.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gi={},Hu=class extends Error{constructor(e,t){super(e),this.response=t}},Xr=class extends Ai{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=bi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Gi[e]!==void 0){Gi[e].push({onLoad:t,onProgress:n,onError:i});return}Gi[e]=[],Gi[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&De("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Gi[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,x=0,m=new ReadableStream({start(g){v();function v(){u.read().then(({done:b,value:_})=>{if(b)g.close();else{x+=_.byteLength;let M=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let E=0,y=h.length;E<y;E++){let S=h[E];S.onProgress&&S.onProgress(M)}g.enqueue(_),v()}},b=>{g.error(b)})}}});return new Response(m)}else throw new Hu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{bi.add(`file:${e}`,c);let h=Gi[e];delete Gi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Gi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Gi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Tr=new WeakMap,uc=class extends Ai{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=bi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Tr.get(o);u===void 0&&(u=[],Tr.set(o,u)),u.push({onLoad:t,onError:i})}return o}let a=Nr("img");function l(){h(),t&&t(this);let u=Tr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Tr.delete(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),bi.remove(`image:${e}`);let f=Tr.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}Tr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),bi.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var ya=class extends Ai{constructor(e){super(e)}load(e,t,n,i){let r=new Dt,o=new uc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},$s=class extends Ot{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},_a=class extends $s{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},wu=new we,nm=new P,im=new P,Yr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new J(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $i,this._frameExtents=new J(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;nm.setFromMatrixPosition(e.matrixWorld),t.position.copy(nm),im.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(im),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){wu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(wu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===Dr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(wu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Dl=new P,Nl=new yn,_i=new P,Zs=class extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Dl,Nl,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Dl,Nl,_i.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Dl,Nl,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Dl,Nl,_i.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ps=new P,sm=new J,rm=new J,Xt=class extends Zs{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=qs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ko*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qs*2*Math.atan(Math.tan(ko*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ps.x,ps.y).multiplyScalar(-e/ps.z),ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ps.x,ps.y).multiplyScalar(-e/ps.z)}getViewSize(e,t){return this.getViewBounds(e,sm,rm),t.subVectors(rm,sm)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ko*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ku=class extends Yr{constructor(){super(new Xt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=qs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ba=class extends $s{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new ku}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Vu=class extends Yr{constructor(){super(new Xt(90,1,.5,500)),this.isPointLightShadow=!0}},js=class extends $s{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Vu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ks=class extends Zs{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Gu=class extends Yr{constructor(){super(new Ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Js=class extends $s{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new Gu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ns=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Au=new WeakMap,Ma=class extends Ai{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&De("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&De("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=bi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{Au.has(o)===!0?(i&&i(Au.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return bi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Au.set(l,c),bi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});bi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var wr=-90,Ar=1,$r=class extends Ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Xt(wr,Ar,e,t);i.layers=this.layers,this.add(i);let r=new Xt(wr,Ar,e,t);r.layers=this.layers,this.add(r);let o=new Xt(wr,Ar,e,t);o.layers=this.layers,this.add(o);let a=new Xt(wr,Ar,e,t);a.layers=this.layers,this.add(a);let l=new Xt(wr,Ar,e,t);l.layers=this.layers,this.add(l);let c=new Xt(wr,Ar,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ti)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},fc=class extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Tf="\\[\\]\\.:\\/",cy=new RegExp("["+Tf+"]","g"),wf="[^"+Tf+"]",hy="[^"+Tf.replace("\\.","")+"]",uy=/((?:WC+[\/:])*)/.source.replace("WC",wf),fy=/(WCOD+)?/.source.replace("WCOD",hy),dy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wf),py=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wf),my=new RegExp("^"+uy+fy+dy+py+"$"),gy=["material","materials","bones","map"],Wu=class{constructor(e,t,n){let i=n||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Rt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(cy,"")}static parseTrackName(e){let t=my.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);gy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){De("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;ke("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=Wu;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var eT=new Float32Array(1);var om=new we,Ri=class{constructor(e,t,n=0,i=1/0){this.ray=new ii(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Or,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ke("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return om.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(om),this}intersectObject(e,t=!0,n=[]){return qu(e,this,n,t),n.sort(am),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)qu(e[i],this,n,t);return n.sort(am),n}};function am(s,e){return s.distance-e.distance}function qu(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)qu(r[o],e,t,!0)}}var Ms=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ve(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ve(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Xu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};var lm=new P,Ul=new P,Rr=new P,Cr=new P,Ru=new P,xy=new P,vy=new P,In=class{constructor(e=new P,t=new P){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){lm.subVectors(e,this.start),Ul.subVectors(this.end,this.start);let n=Ul.dot(Ul);if(n===0)return 0;let r=Ul.dot(lm)/n;return t&&(r=Ve(r,0,1)),r}closestPointToPoint(e,t,n){let i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(e,t=xy,n=vy){let i=10000000000000001e-32,r,o,a=this.start,l=e.start,c=this.end,h=e.end;Rr.subVectors(c,a),Cr.subVectors(h,l),Ru.subVectors(a,l);let u=Rr.dot(Rr),f=Cr.dot(Cr),d=Cr.dot(Ru);if(u<=i&&f<=i)return t.copy(a),n.copy(l),t.distanceToSquared(n);if(u<=i)r=0,o=d/f,o=Ve(o,0,1);else{let p=Rr.dot(Ru);if(f<=i)o=0,r=Ve(-p/u,0,1);else{let x=Rr.dot(Cr),m=u*f-x*x;m!==0?r=Ve((x*d-p*f)/m,0,1):r=0,o=(x*r+d)/f,o<0?(o=0,r=Ve(-p/u,0,1)):o>1&&(o=1,r=Ve((x-p)/u,0,1))}}return t.copy(a).addScaledVector(Rr,r),n.copy(l).addScaledVector(Cr,o),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var Sa=class extends fi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Af(s,e,t,n){let i=yy(n);switch(t){case ff:return s*e;case yc:return s*e/i.components*i.byteLength;case wa:return s*e/i.components*i.byteLength;case Ts:return s*e*2/i.components*i.byteLength;case _c:return s*e*2/i.components*i.byteLength;case df:return s*e*3/i.components*i.byteLength;case Nn:return s*e*4/i.components*i.byteLength;case bc:return s*e*4/i.components*i.byteLength;case Aa:case Ra:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ca:case Pa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Sc:case Tc:return Math.max(s,16)*Math.max(e,8)/4;case Mc:case Ec:return Math.max(s,8)*Math.max(e,8)/2;case wc:case Ac:case Cc:case Pc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Rc:case Ia:case Ic:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Lc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Dc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Nc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Uc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Fc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Oc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case zc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Hc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case kc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Vc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Gc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Wc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case qc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Xc:case Yc:case $c:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Zc:case jc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case La:case Kc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function yy(s){switch(s){case On:case lf:return{byteLength:1,components:1};case Qr:case cf:case di:return{byteLength:2,components:1};case xc:case vc:return{byteLength:2,components:4};case si:case gc:case An:return{byteLength:4,components:1};case hf:case uf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?De("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function bg(){let s=null,e=!1,t=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),t(r,o)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function _y(s){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let x=u[d];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var by=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,My=`#ifdef USE_ALPHAHASH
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
#endif`,Sy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ey=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ty=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ay=`#ifdef USE_AOMAP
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
#endif`,Ry=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cy=`#ifdef USE_BATCHING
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
#endif`,Py=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Iy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ly=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ny=`#ifdef USE_IRIDESCENCE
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
#endif`,Uy=`#ifdef USE_BUMPMAP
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
#endif`,Fy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Oy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,By=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ky=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Vy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Gy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Wy=`#define PI 3.141592653589793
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
} // validated`,qy=`vec3 transformedNormal = objectNormal;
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
#endif`,Xy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$y=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ky=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jy=`#ifdef USE_ENVMAP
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
#endif`,Qy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,e_=`#ifdef USE_ENVMAP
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
#endif`,t_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,n_=`#ifdef USE_ENVMAP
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
#endif`,i_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,s_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,r_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,o_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,a_=`#ifdef USE_GRADIENTMAP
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
}`,l_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,c_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,h_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,u_=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,f_=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,d_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,p_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,m_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,g_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,x_=`PhysicalMaterial material;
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
#endif`,v_=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,y_=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,__=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,b_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,M_=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,S_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,E_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,A_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,R_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,C_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,P_=`#if defined( USE_POINTS_UV )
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
#endif`,I_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,L_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,D_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,N_=`#if defined( USE_MORPHCOLORS )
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
#endif`,U_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F_=`#ifdef USE_MORPHTARGETS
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
#endif`,O_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,z_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,H_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,G_=`#ifdef USE_NORMALMAP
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
#endif`,W_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,q_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,X_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Y_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Z_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,j_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,K_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,J_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Q_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,eb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,ib=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rb=`float getShadowMask() {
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
}`,ob=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ab=`#ifdef USE_SKINNING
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
#endif`,lb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cb=`#ifdef USE_SKINNING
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
#endif`,hb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ub=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,db=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pb=`#ifdef USE_TRANSMISSION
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
#endif`,mb=`#ifdef USE_TRANSMISSION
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
#endif`,gb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_b=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bb=`uniform sampler2D t2D;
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
}`,Mb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sb=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wb=`#include <common>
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
}`,Ab=`#if DEPTH_PACKING == 3200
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
}`,Rb=`#define DISTANCE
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
}`,Cb=`#define DISTANCE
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
}`,Pb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ib=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lb=`uniform float scale;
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
}`,Db=`uniform vec3 diffuse;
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
}`,Nb=`#include <common>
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
}`,Ub=`uniform vec3 diffuse;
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
}`,Fb=`#define LAMBERT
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
}`,Ob=`#define LAMBERT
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
}`,Bb=`#define MATCAP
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
}`,zb=`#define MATCAP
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
}`,Hb=`#define NORMAL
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
}`,kb=`#define NORMAL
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
}`,Vb=`#define PHONG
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
}`,Gb=`#define PHONG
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
}`,Wb=`#define STANDARD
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
}`,qb=`#define STANDARD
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
}`,Xb=`#define TOON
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
}`,Yb=`#define TOON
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
}`,$b=`uniform float size;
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
}`,Zb=`uniform vec3 diffuse;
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
}`,jb=`#include <common>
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
}`,Kb=`uniform vec3 color;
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
}`,Jb=`uniform float rotation;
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
}`,Qb=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:by,alphahash_pars_fragment:My,alphamap_fragment:Sy,alphamap_pars_fragment:Ey,alphatest_fragment:Ty,alphatest_pars_fragment:wy,aomap_fragment:Ay,aomap_pars_fragment:Ry,batching_pars_vertex:Cy,batching_vertex:Py,begin_vertex:Iy,beginnormal_vertex:Ly,bsdfs:Dy,iridescence_fragment:Ny,bumpmap_pars_fragment:Uy,clipping_planes_fragment:Fy,clipping_planes_pars_fragment:Oy,clipping_planes_pars_vertex:By,clipping_planes_vertex:zy,color_fragment:Hy,color_pars_fragment:ky,color_pars_vertex:Vy,color_vertex:Gy,common:Wy,defaultnormal_vertex:qy,displacementmap_pars_vertex:Xy,displacementmap_vertex:Yy,emissivemap_fragment:$y,emissivemap_pars_fragment:Zy,colorspace_fragment:jy,colorspace_pars_fragment:Ky,envmap_fragment:Jy,envmap_common_pars_fragment:Qy,envmap_pars_fragment:e_,envmap_pars_vertex:t_,envmap_physical_pars_fragment:f_,envmap_vertex:n_,fog_vertex:i_,fog_pars_vertex:s_,fog_fragment:r_,fog_pars_fragment:o_,gradientmap_pars_fragment:a_,lightmap_pars_fragment:l_,lights_lambert_fragment:c_,lights_lambert_pars_fragment:h_,lights_pars_begin:u_,lights_toon_fragment:d_,lights_toon_pars_fragment:p_,lights_phong_fragment:m_,lights_phong_pars_fragment:g_,lights_physical_fragment:x_,lights_physical_pars_fragment:v_,lights_fragment_begin:y_,lights_fragment_maps:__,lights_fragment_end:b_,lightprobes_pars_fragment:M_,logdepthbuf_fragment:S_,logdepthbuf_pars_fragment:E_,logdepthbuf_pars_vertex:T_,logdepthbuf_vertex:w_,map_fragment:A_,map_pars_fragment:R_,map_particle_fragment:C_,map_particle_pars_fragment:P_,metalnessmap_fragment:I_,metalnessmap_pars_fragment:L_,morphinstance_vertex:D_,morphcolor_vertex:N_,morphnormal_vertex:U_,morphtarget_pars_vertex:F_,morphtarget_vertex:O_,normal_fragment_begin:B_,normal_fragment_maps:z_,normal_pars_fragment:H_,normal_pars_vertex:k_,normal_vertex:V_,normalmap_pars_fragment:G_,clearcoat_normal_fragment_begin:W_,clearcoat_normal_fragment_maps:q_,clearcoat_pars_fragment:X_,iridescence_pars_fragment:Y_,opaque_fragment:$_,packing:Z_,premultiplied_alpha_fragment:j_,project_vertex:K_,dithering_fragment:J_,dithering_pars_fragment:Q_,roughnessmap_fragment:eb,roughnessmap_pars_fragment:tb,shadowmap_pars_fragment:nb,shadowmap_pars_vertex:ib,shadowmap_vertex:sb,shadowmask_pars_fragment:rb,skinbase_vertex:ob,skinning_pars_vertex:ab,skinning_vertex:lb,skinnormal_vertex:cb,specularmap_fragment:hb,specularmap_pars_fragment:ub,tonemapping_fragment:fb,tonemapping_pars_fragment:db,transmission_fragment:pb,transmission_pars_fragment:mb,uv_pars_fragment:gb,uv_pars_vertex:xb,uv_vertex:vb,worldpos_vertex:yb,background_vert:_b,background_frag:bb,backgroundCube_vert:Mb,backgroundCube_frag:Sb,cube_vert:Eb,cube_frag:Tb,depth_vert:wb,depth_frag:Ab,distance_vert:Rb,distance_frag:Cb,equirect_vert:Pb,equirect_frag:Ib,linedashed_vert:Lb,linedashed_frag:Db,meshbasic_vert:Nb,meshbasic_frag:Ub,meshlambert_vert:Fb,meshlambert_frag:Ob,meshmatcap_vert:Bb,meshmatcap_frag:zb,meshnormal_vert:Hb,meshnormal_frag:kb,meshphong_vert:Vb,meshphong_frag:Gb,meshphysical_vert:Wb,meshphysical_frag:qb,meshtoon_vert:Xb,meshtoon_frag:Yb,points_vert:$b,points_frag:Zb,shadow_vert:jb,shadow_frag:Kb,sprite_vert:Jb,sprite_frag:Qb},Se={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new J(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new J(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},Ii={basic:{uniforms:Mn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:Mn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ie(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:Mn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:Mn([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:Mn([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Ie(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:Mn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:Mn([Se.points,Se.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:Mn([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:Mn([Se.common,Se.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:Mn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:Mn([Se.sprite,Se.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:Mn([Se.common,Se.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:Mn([Se.lights,Se.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Ii.physical={uniforms:Mn([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new J(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new J},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new J},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var eh={r:0,b:0,g:0},eM=new we,Mg=new Ge;Mg.set(-1,0,0,0,1,0,0,0,1);function tM(s,e,t,n,i,r){let o=new Ie(0),a=i===!0?0:1,l,c,h=null,u=0,f=null;function d(v){let b=v.isScene===!0?v.background:null;if(b&&b.isTexture){let _=v.backgroundBlurriness>0;b=e.get(b,_)}return b}function p(v){let b=!1,_=d(v);_===null?m(o,a):_&&_.isColor&&(m(_,1),b=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(v,b){let _=d(b);_&&_.isCubeTexture?(c===void 0&&(c=new Xe(new Vn(1,1,1),new Cn({name:"BackgroundCubeMaterial",uniforms:sr(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,E,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(eM.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Mg),c.material.toneMapped=et.getTransfer(_.colorSpace)!==_t,(h!==_||u!==_.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,f=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Xe(new Wn(2,2),new Cn({name:"BackgroundMaterial",uniforms:sr(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=et.getTransfer(_.colorSpace)!==_t,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,f=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,b){v.getRGB(eh,Ef(s)),t.buffers.color.setClear(eh.r,eh.g,eh.b,b,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,b=1){o.set(v),a=b,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,m(o,a)},render:p,addToRenderList:x,dispose:g}}function nM(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(R,I,N,L,U){let z=!1,k=u(R,L,N,I);r!==k&&(r=k,c(r.object)),z=d(R,L,N,U),z&&p(R,L,N,U),U!==null&&e.update(U,s.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,_(R,I,N,L),U!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return s.createVertexArray()}function c(R){return s.bindVertexArray(R)}function h(R){return s.deleteVertexArray(R)}function u(R,I,N,L){let U=L.wireframe===!0,z=n[I.id];z===void 0&&(z={},n[I.id]=z);let k=R.isInstancedMesh===!0?R.id:0,X=z[k];X===void 0&&(X={},z[k]=X);let H=X[N.id];H===void 0&&(H={},X[N.id]=H);let V=H[U];return V===void 0&&(V=f(l()),H[U]=V),V}function f(R){let I=[],N=[],L=[];for(let U=0;U<t;U++)I[U]=0,N[U]=0,L[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:N,attributeDivisors:L,object:R,attributes:{},index:null}}function d(R,I,N,L){let U=r.attributes,z=I.attributes,k=0,X=N.getAttributes();for(let H in X)if(X[H].location>=0){let $=U[H],ie=z[H];if(ie===void 0&&(H==="instanceMatrix"&&R.instanceMatrix&&(ie=R.instanceMatrix),H==="instanceColor"&&R.instanceColor&&(ie=R.instanceColor)),$===void 0||$.attribute!==ie||ie&&$.data!==ie.data)return!0;k++}return r.attributesNum!==k||r.index!==L}function p(R,I,N,L){let U={},z=I.attributes,k=0,X=N.getAttributes();for(let H in X)if(X[H].location>=0){let $=z[H];$===void 0&&(H==="instanceMatrix"&&R.instanceMatrix&&($=R.instanceMatrix),H==="instanceColor"&&R.instanceColor&&($=R.instanceColor));let ie={};ie.attribute=$,$&&$.data&&(ie.data=$.data),U[H]=ie,k++}r.attributes=U,r.attributesNum=k,r.index=L}function x(){let R=r.newAttributes;for(let I=0,N=R.length;I<N;I++)R[I]=0}function m(R){g(R,0)}function g(R,I){let N=r.newAttributes,L=r.enabledAttributes,U=r.attributeDivisors;N[R]=1,L[R]===0&&(s.enableVertexAttribArray(R),L[R]=1),U[R]!==I&&(s.vertexAttribDivisor(R,I),U[R]=I)}function v(){let R=r.newAttributes,I=r.enabledAttributes;for(let N=0,L=I.length;N<L;N++)I[N]!==R[N]&&(s.disableVertexAttribArray(N),I[N]=0)}function b(R,I,N,L,U,z,k){k===!0?s.vertexAttribIPointer(R,I,N,U,z):s.vertexAttribPointer(R,I,N,L,U,z)}function _(R,I,N,L){x();let U=L.attributes,z=N.getAttributes(),k=I.defaultAttributeValues;for(let X in z){let H=z[X];if(H.location>=0){let V=U[X];if(V===void 0&&(X==="instanceMatrix"&&R.instanceMatrix&&(V=R.instanceMatrix),X==="instanceColor"&&R.instanceColor&&(V=R.instanceColor)),V!==void 0){let $=V.normalized,ie=V.itemSize,me=e.get(V);if(me===void 0)continue;let Z=me.buffer,se=me.type,be=me.bytesPerElement,Ae=se===s.INT||se===s.UNSIGNED_INT||V.gpuType===gc;if(V.isInterleavedBufferAttribute){let ge=V.data,Ne=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,St=V.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let Oe=0;Oe<H.locationSize;Oe++)g(H.location+Oe,ge.meshPerAttribute);R.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let Oe=0;Oe<H.locationSize;Oe++)m(H.location+Oe);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let Oe=0;Oe<H.locationSize;Oe++)b(H.location+Oe,ie/H.locationSize,se,$,Ne*be,(St+ie/H.locationSize*Oe)*be,Ae)}else{if(V.isInstancedBufferAttribute){for(let ge=0;ge<H.locationSize;ge++)g(H.location+ge,V.meshPerAttribute);R.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ge=0;ge<H.locationSize;ge++)m(H.location+ge);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let ge=0;ge<H.locationSize;ge++)b(H.location+ge,ie/H.locationSize,se,$,ie*be,ie/H.locationSize*ge*be,Ae)}}else if(k!==void 0){let $=k[X];if($!==void 0)switch($.length){case 2:s.vertexAttrib2fv(H.location,$);break;case 3:s.vertexAttrib3fv(H.location,$);break;case 4:s.vertexAttrib4fv(H.location,$);break;default:s.vertexAttrib1fv(H.location,$)}}}}v()}function M(){w();for(let R in n){let I=n[R];for(let N in I){let L=I[N];for(let U in L){let z=L[U];for(let k in z)h(z[k].object),delete z[k];delete L[U]}}delete n[R]}}function E(R){if(n[R.id]===void 0)return;let I=n[R.id];for(let N in I){let L=I[N];for(let U in L){let z=L[U];for(let k in z)h(z[k].object),delete z[k];delete L[U]}}delete n[R.id]}function y(R){for(let I in n){let N=n[I];for(let L in N){let U=N[L];if(U[R.id]===void 0)continue;let z=U[R.id];for(let k in z)h(z[k].object),delete z[k];delete U[R.id]}}}function S(R){for(let I in n){let N=n[I],L=R.isInstancedMesh===!0?R.id:0,U=N[L];if(U!==void 0){for(let z in U){let k=U[z];for(let X in k)h(k[X].object),delete k[X];delete U[z]}delete N[L],Object.keys(N).length===0&&delete n[I]}}}function w(){T(),o=!0,r!==i&&(r=i,c(r.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:w,resetDefaultState:T,dispose:M,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function iM(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function sM(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(y){return!(y!==Nn&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let S=y===di&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==On&&y!==An&&!S&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(De("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&De("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&De("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),M=s.getParameter(s.MAX_SAMPLES),E=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:_,maxSamples:M,samples:E}}function rM(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Qt,a=new Ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!i||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,b=v*4,_=g.clippingState||null;l.value=_,_=h(p,f,b,d);for(let M=0;M!==b;++M)_[M]=t[M];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,_=d;b!==x;++b,_+=4)o.copy(u[b]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var Fa=class extends en{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ia(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Vn(5,5,5),r=new Cn({name:"CubemapFromEquirect",uniforms:sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:Qs});r.uniforms.tEquirect.value=t;let o=new Xe(i,r),a=t.minFilter;return t.minFilter===_n&&(t.minFilter=Lt),new $r(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},eg=256,oM=3,aM=20,Sg=256,Eg=16,lM=3,cM=new P,hM=new Ie,nh=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new $r(1,10,null),this._boxMesh=new Xe(new Vn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=cM}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(hM));let m=new $r(n,i,h);return m.position.copy(a),m.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ig(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ng(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(eg,_f(e))}_fromTexture(e,t){e.mapping===tr||e.mapping===Kr?this._setSize(e.image.length===0?eg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=tg(e,!1,!1),n=Math.log2(e)-oM;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=tg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===tr||e.mapping===Kr?(this._cubemapMaterial===null&&(this._cubemapMaterial=ig()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ng()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=uM(),this._integrationMaterial=fM());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Eg);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-lM)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Sg*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=dM());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(r,0,n)}};function tg(s,e,t){return new Fa(s,{minFilter:_n,generateMipmaps:e,type:di,colorSpace:Rn,depthBuffer:t})}function Oa(s,e,t){return new Cn({name:s,uniforms:e,vertexShader:tt.cube_vert,fragmentShader:t,side:hn,blending:Qs,depthTest:!1,depthWrite:!1})}function uM(){return Oa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sg}u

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
	`)}function fM(){return Oa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Eg}},`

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
	`)}function dM(){return Oa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${aM}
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
	`)}function ng(){return Oa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ig(){return Oa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function pM(s){let e=new WeakMap,t=new WeakMap,n=null;function i(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===dc||d===pc)if(e.has(f)){let p=e.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new Fa(p.height);return x.fromEquirectangularTexture(s,f),e.set(f,x),f.addEventListener("dispose",c),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===dc||d===pc,x=d===tr||d===Kr;if(p||x){let m=t.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new nh(s)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let v=f.image;return p&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new nh(s)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,d){return d===dc?f.mapping=tr:d===pc&&(f.mapping=Kr),f}function l(f){let d=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function mM(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Vs("WebGLRenderer: "+n+" extension not supported."),i}}}function gM(s,e,t,n){let i={},r=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",a),i[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)e.update(x[m],s.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=x!==null?x.array.length:m.array.length/3-1,b=m.count>=65535?jo:Zo,_=new b(Math.ceil(v/3)*6,1),M=_.array;if(x!==null){let y=x.array;g=x.version;for(let S=0,w=0;S<v;S+=3){let T=y[S+0],R=y[S+1],I=y[S+2];M[w++]=T,M[w++]=R,M[w++]=R,M[w++]=I,M[w++]=I,M[w++]=T}}else{g=m.version;for(let y=0,S=0;y<v;y+=3){let w=y+0,T=y+1,R=y+2;M[S++]=w,M[S++]=T,M[S++]=T,M[S++]=R,M[S++]=R,M[S++]=w}}_.version=g;let E=r.get(p);E&&e.remove(E),r.set(p,_)}function f(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in i){let x=i[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function xM(s,e,t){let n;function i(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){s.drawElements(n,f,r,u*o),t.update(f,n,1)}function c(u,f,d){d!==0&&(s.drawElementsInstanced(n,f,r,u*o,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let x=0;for(let m=0;m<d;m++)x+=f[m];t.update(x,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function vM(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:ke("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function yM(s,e,t){let n=new WeakMap,i=new ft;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let w=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],b=0;d===!0&&(b=1),p===!0&&(b=2),x===!0&&(b=3);let _=a.attributes.position.count*b,M=1;_>e.maxTextureSize&&(M=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let E=new Float32Array(_*M*4*u),y=new Yo(E,_,M,u);y.type=An,y.needsUpdate=!0;let S=b*4;for(let T=0;T<u;T++){let R=m[T],I=g[T],N=v[T],L=_*M*4*T;for(let U=0;U<R.count;U++){let z=U*S;d===!0&&(i.fromBufferAttribute(R,U),E[L+z+0]=i.x,E[L+z+1]=i.y,E[L+z+2]=i.z,E[L+z+3]=0),p===!0&&(i.fromBufferAttribute(I,U),E[L+z+4]=i.x,E[L+z+5]=i.y,E[L+z+6]=i.z,E[L+z+7]=0),x===!0&&(i.fromBufferAttribute(N,U),E[L+z+8]=i.x,E[L+z+9]=i.y,E[L+z+10]=i.z,E[L+z+11]=N.itemSize===4?i.w:1)}}f={count:u,texture:y,size:new J(_,M)},n.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function _M(s,e,t,n,i){let r=new WeakMap;function o(c){let h=i.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var bM={[ef]:"LINEAR_TONE_MAPPING",[tf]:"REINHARD_TONE_MAPPING",[nf]:"CINEON_TONE_MAPPING",[Ta]:"ACES_FILMIC_TONE_MAPPING",[rf]:"AGX_TONE_MAPPING",[of]:"NEUTRAL_TONE_MAPPING",[sf]:"CUSTOM_TONE_MAPPING"};function MM(s,e,t,n,i,r){let o=new en(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new mt;h.setAttribute("position",new Ze([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ze([0,2,0,0,2,0],2));let u=new nc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Xe(h,u),d=new Ks(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,v=null,b=[],_=!1;this.setSize=function(M,E){o.setSize(M,E),a!==null&&a.setSize(M,E),l!==null&&l.setSize(M,E);for(let y=0;y<b.length;y++){let S=b[y];S.setSize&&S.setSize(M,E)}},this.setEffects=function(M){b=M,_=b.length>0&&b[0].isRenderPass===!0;let E=o.width,y=o.height;b.length>0&&a===null&&(a=new en(E,y,{type:di,depthBuffer:!1,stencilBuffer:!1}),l=new en(E,y,{type:di,depthBuffer:!1,stencilBuffer:!1}));let S=i===!0&&b.some(w=>w.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new ji(E,y),r===!0&&(c.format=is,c.type=ir)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let w=0;w<b.length;w++){let T=b[w];T.setSize&&T.setSize(E,y),S&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(M,E){if(m||M.toneMapping===Ci&&b.length===0)return!1;if(v=E,E!==null){let y=E.width,S=E.height;(o.width!==y||o.height!==S)&&this.setSize(y,S)}return _===!1&&M.setRenderTarget(o),g=M.toneMapping,M.toneMapping=Ci,!0},this.hasRenderPass=function(){return _},this.end=function(M,E){M.toneMapping=g,m=!0;let y=o,S=a;for(let w=0;w<b.length;w++){let T=b[w];T.enabled!==!1&&(T.render(M,S,y,E),T.needsSwap!==!1&&(y=S,S=S===a?l:a))}if(p!==M.outputColorSpace||x!==M.toneMapping){p=M.outputColorSpace,x=M.toneMapping,u.defines={},et.getTransfer(p)===_t&&(u.defines.SRGB_TRANSFER="");let w=bM[x];w&&(u.defines[w]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,M.setRenderTarget(v),M.render(f,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Tg=new Dt,wg=new ji(1,1),Ag=new sa(1),Rg=new Yo,Cg=new Yl,Pg=new ia,sg=[],rg=[],og=new Float32Array(16),ag=new Float32Array(9),lg=new Float32Array(4);function ro(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=sg[i];if(r===void 0&&(r=new Float32Array(i),sg[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function tn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function nn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function ih(s,e){let t=rg[e];t===void 0&&(t=new Int32Array(e),rg[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function SM(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function EM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;s.uniform2fv(this.addr,e),nn(t,e)}}function TM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;s.uniform3fv(this.addr,e),nn(t,e)}}function wM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;s.uniform4fv(this.addr,e),nn(t,e)}}function AM(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;lg.set(n),s.uniformMatrix2fv(this.addr,!1,lg),nn(t,n)}}function RM(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;ag.set(n),s.uniformMatrix3fv(this.addr,!1,ag),nn(t,n)}}function CM(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;og.set(n),s.uniformMatrix4fv(this.addr,!1,og),nn(t,n)}}function PM(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function IM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;s.uniform2iv(this.addr,e),nn(t,e)}}function LM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;s.uniform3iv(this.addr,e),nn(t,e)}}function DM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;s.uniform4iv(this.addr,e),nn(t,e)}}function NM(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function UM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;s.uniform2uiv(this.addr,e),nn(t,e)}}function FM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;s.uniform3uiv(this.addr,e),nn(t,e)}}function OM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;s.uniform4uiv(this.addr,e),nn(t,e)}}function sh(s){return s.version===0&&(s.compareFunction=xf,s.needsUpdate=!0),s}function BM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=sh(wg):r=Tg,t.setTexture2D(e||r,i)}function zM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Cg,i)}function HM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=sh(Ag):r=Pg,t.setTextureCube(e||r,i)}function kM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Rg,i)}function VM(s){switch(s){case 5126:return SM;case 35664:return EM;case 35665:return TM;case 35666:return wM;case 35674:return AM;case 35675:return RM;case 35676:return CM;case 5124:case 35670:return PM;case 35667:case 35671:return IM;case 35668:case 35672:return LM;case 35669:case 35673:return DM;case 5125:return NM;case 36294:return UM;case 36295:return FM;case 36296:return OM;case 35678:case 36198:case 36298:case 36306:case 35682:return BM;case 35679:case 36299:case 36307:return zM;case 35680:case 36300:case 36308:case 36293:return HM;case 36289:case 36303:case 36311:case 36292:return kM}}function GM(s,e){s.uniform1fv(this.addr,e)}function WM(s,e){let t=ro(e,this.size,2);s.uniform2fv(this.addr,t)}function qM(s,e){let t=ro(e,this.size,3);s.uniform3fv(this.addr,t)}function XM(s,e){let t=ro(e,this.size,4);s.uniform4fv(this.addr,t)}function YM(s,e){let t=ro(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function $M(s,e){let t=ro(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function ZM(s,e){let t=ro(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function jM(s,e){s.uniform1iv(this.addr,e)}function KM(s,e){s.uniform2iv(this.addr,e)}function JM(s,e){s.uniform3iv(this.addr,e)}function QM(s,e){s.uniform4iv(this.addr,e)}function eS(s,e){s.uniform1uiv(this.addr,e)}function tS(s,e){s.uniform2uiv(this.addr,e)}function nS(s,e){s.uniform3uiv(this.addr,e)}function iS(s,e){s.uniform4uiv(this.addr,e)}function sS(s,e,t){let n=this.cache,i=e.length,r=ih(t,i);tn(n,r)||(s.uniform1iv(this.addr,r),nn(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=sh(wg):o=Tg;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,r[a])}function rS(s,e,t){let n=this.cache,i=e.length,r=ih(t,i);tn(n,r)||(s.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Cg,r[o])}function oS(s,e,t){let n=this.cache,i=e.length,r=ih(t,i);tn(n,r)||(s.uniform1iv(this.addr,r),nn(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=sh(Ag):o=Pg;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||o,r[a])}function aS(s,e,t){let n=this.cache,i=e.length,r=ih(t,i);tn(n,r)||(s.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Rg,r[o])}function lS(s){switch(s){case 5126:return GM;case 35664:return WM;case 35665:return qM;case 35666:return XM;case 35674:return YM;case 35675:return $M;case 35676:return ZM;case 5124:case 35670:return jM;case 35667:case 35671:return KM;case 35668:case 35672:return JM;case 35669:case 35673:return QM;case 5125:return eS;case 36294:return tS;case 36295:return nS;case 36296:return iS;case 35678:case 36198:case 36298:case 36306:case 35682:return sS;case 35679:case 36299:case 36307:return rS;case 35680:case 36300:case 36308:case 36293:return oS;case 36289:case 36303:case 36311:case 36292:return aS}}var Pf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=VM(t.type)}},If=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=lS(t.type)}},Lf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Rf=/(\w+)(\])?(\[|\.)?/g;function cg(s,e){s.seq.push(e),s.map[e.id]=e}function cS(s,e,t){let n=s.name,i=n.length;for(Rf.lastIndex=0;;){let r=Rf.exec(n),o=Rf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){cg(t,c===void 0?new Pf(a,s,e):new If(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new Lf(a),cg(t,u)),t=u}}}var no=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);cS(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function hg(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var hS=37297,uS=0;function fS(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var ug=new Ge;function dS(s){et._getMatrix(ug,et.workingColorSpace,s);let e=`mat3( ${ug.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(s)){case qo:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return De("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function fg(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+fS(s.getShaderSource(e),a)}else return r}function pS(s,e){let t=dS(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var mS={[ef]:"Linear",[tf]:"Reinhard",[nf]:"Cineon",[Ta]:"ACESFilmic",[rf]:"AgX",[of]:"Neutral",[sf]:"Custom"};function gS(s,e){let t=mS[e];return t===void 0?(De("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var th=new P;function xS(){et.getLuminanceCoefficients(th);let s=th.x.toFixed(4),e=th.y.toFixed(4),t=th.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vS(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ua).join(`
`)}function yS(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function _S(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Ua(s){return s!==""}function dg(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function pg(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var bS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Df(s){return s.replace(bS,MS)}function MS(s,e){let t=tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Df(t)}var SS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mg(s){return s.replace(SS,ES)}function ES(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function gg(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}var TS={[Ea]:"SHADOWMAP_TYPE_PCF",[Zr]:"SHADOWMAP_TYPE_VSM"};function wS(s){return TS[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var AS={[Kr]:"ENVMAP_MODE_REFRACTION"};function RS(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":AS[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var CS={[Qu]:"ENVMAP_BLENDING_MULTIPLY",[Pm]:"ENVMAP_BLENDING_MIX",[Im]:"ENVMAP_BLENDING_ADD"};function PS(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":CS[s.combine]||"ENVMAP_BLENDING_NONE"}function IS(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=wS(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=RS(t),u=PS(t),f=vS(t),d=yS(r),p=i.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ua).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ua).join(`
`),m.length>0&&(m+=`
`)):(x=[gg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ua).join(`
`),m=[gg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ci?"#define TONE_MAPPING":"",t.toneMapping!==Ci?tt.tonemapping_pars_fragment:"",t.toneMapping!==Ci?gS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,pS("linearToOutputTexel",t.outputColorSpace),xS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ua).join(`
`)),o=Df(o),o=dg(o,t),o=pg(o,t),a=Df(a),a=dg(a,t),a=pg(a,t),o=mg(o),a=mg(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===ws?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ws?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+x+o,b=g+m+a,_=hg(i,i.VERTEX_SHADER,v),M=hg(i,i.FRAGMENT_SHADER,b);i.attachShader(p,_),i.attachShader(p,M),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function E(T){if(s.debug.checkShaderErrors){let R=i.getProgramInfoLog(p)||"",I=i.getShaderInfoLog(_)||"",N=i.getShaderInfoLog(M)||"",L=R.trim(),U=I.trim(),z=N.trim(),k=!0,X=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,_,M);else{let H=fg(i,_,"vertex"),V=fg(i,M,"fragment");ke("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+L+`
`+H+`
`+V)}else L!==""?De("WebGLProgram: Program Info Log:",L):(U===""||z==="")&&(X=!1);X&&(T.diagnostics={runnable:k,programLog:L,vertexShader:{log:U,prefix:x},fragmentShader:{log:z,prefix:m}})}i.deleteShader(_),i.deleteShader(M),y=new no(i,p),S=_S(i,p)}let y;this.getUniforms=function(){return y===void 0&&E(this),y};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(p,hS)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=uS++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=M,this}var LS=0,Nf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Uf(e),t.set(e,n)),n}},Uf=class{constructor(e){this.id=LS++,this.code=e,this.usedTimes=0}};function DS(s){return s===Ts||s===Ia||s===La}function NS(s,e,t,n,i,r){let o=new Or,a=new Nf,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,S,w,T,R,I){let N=T.fog,L=R.geometry,U=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?T.environment:null,z=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,k=e.get(y.envMap||U,z),X=f[y.type],H=n.precision;y.precision!==null&&(H=n.getMaxPrecision(y.precision),H!==y.precision&&De("WebGLProgram.getParameters:",y.precision,"not supported, using",H,"instead."));let V=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,$=V!==void 0?V.length:0,ie=0;L.morphAttributes.position!==void 0&&(ie=1),L.morphAttributes.normal!==void 0&&(ie=2),L.morphAttributes.color!==void 0&&(ie=3);let me,Z,se,be;if(X){let Me=Ii[X];me=Me.vertexShader,Z=Me.fragmentShader}else{me=y.vertexShader,Z=y.fragmentShader;let Me=a.getVertexShaderStage(y),Et=a.getFragmentShaderStage(y);a.update(y,Me,Et),se=Me.id,be=Et.id}let Ae=s.getRenderTarget(),ge=s.state.buffers.depth.getReversed(),Ne=R.isInstancedMesh===!0,St=R.isBatchedMesh===!0,Oe=!!y.map,qe=!!y.matcap,Je=!!k,ne=Je&&k.isPMREMTexture===!0,ue=!!y.aoMap,le=!!y.lightMap,Te=!!y.bumpMap&&y.wireframe===!1,_e=!!y.normalMap,$e=!!y.displacementMap,Ue=!!y.emissiveMap,st=!!y.metalnessMap,ot=!!y.roughnessMap,ut=y.anisotropy>0,B=y.clearcoat>0,Zt=y.diffuseRoughness>0,it=y.dispersion>0,wt=y.retroreflectivity>0,xe=y.iridescence>0,Gt=y.sheen>0,ze=y.transmission>0,We=ut&&!!y.anisotropyMap,D=B&&!!y.clearcoatMap,A=B&&!!y.clearcoatNormalMap,W=B&&!!y.clearcoatRoughnessMap,re=Zt&&!!y.diffuseRoughnessMap,te=xe&&!!y.iridescenceMap,ce=xe&&!!y.iridescenceThicknessMap,ve=Gt&&!!y.sheenColorMap,K=Gt&&!!y.sheenRoughnessMap,Q=!!y.specularMap,fe=!!y.specularColorMap,F=!!y.specularIntensityMap,ee=ze&&!!y.transmissionMap,j=ze&&!!y.thicknessMap,de=!!y.gradientMap,ae=!!y.alphaMap,he=y.alphaTest>0,Fe=!!y.alphaHash,Qe=!!y.extensions,oe=Ci;y.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(oe=s.toneMapping);let Be=ne?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,je={shaderID:X,shaderType:y.type,shaderName:y.name,vertexShader:me,fragmentShader:Z,defines:y.defines,customVertexShaderID:se,customFragmentShaderID:be,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:H,batching:St,batchingColor:St&&R._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&R.instanceColor!==null,instancingMorph:Ne&&R.morphTexture!==null,outputColorSpace:Ae===null?s.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:et.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Oe,matcap:qe,envMap:Je,envMapMode:Je&&k.mapping,envMapPMREM:ne,envMapMaxLod:ne?Be.length-1:null,envMapSize:ne?Be[0].width:null,aoMap:ue,lightMap:le,bumpMap:Te,normalMap:_e,displacementMap:$e,emissiveMap:Ue,normalMapObjectSpace:_e&&y.normalMapType===Um,normalMapTangentSpace:_e&&y.normalMapType===Jc,packedNormalMap:_e&&y.normalMapType===Jc&&DS(y.normalMap.format),metalnessMap:st,roughnessMap:ot,anisotropy:ut,anisotropyMap:We,clearcoat:B,clearcoatMap:D,clearcoatNormalMap:A,clearcoatRoughnessMap:W,diffuseRoughness:Zt,diffuseRoughnessMap:re,dispersion:it,retroreflection:wt,iridescence:xe,iridescenceMap:te,iridescenceThicknessMap:ce,sheen:Gt,sheenColorMap:ve,sheenRoughnessMap:K,specularMap:Q,specularColorMap:fe,specularIntensityMap:F,transmission:ze,transmissionMap:ee,thicknessMap:j,gradientMap:de,opaque:y.transparent===!1&&y.blending===jr&&y.alphaToCoverage===!1,alphaMap:ae,alphaTest:he,alphaHash:Fe,combine:y.combine,mapUv:Oe&&d(y.map.channel),aoMapUv:ue&&d(y.aoMap.channel),lightMapUv:le&&d(y.lightMap.channel),bumpMapUv:Te&&d(y.bumpMap.channel),normalMapUv:_e&&d(y.normalMap.channel),displacementMapUv:$e&&d(y.displacementMap.channel),emissiveMapUv:Ue&&d(y.emissiveMap.channel),metalnessMapUv:st&&d(y.metalnessMap.channel),roughnessMapUv:ot&&d(y.roughnessMap.channel),anisotropyMapUv:We&&d(y.anisotropyMap.channel),clearcoatMapUv:D&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:A&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:te&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:K&&d(y.sheenRoughnessMap.channel),specularMapUv:Q&&d(y.specularMap.channel),specularColorMapUv:fe&&d(y.specularColorMap.channel),specularIntensityMapUv:F&&d(y.specularIntensityMap.channel),transmissionMapUv:ee&&d(y.transmissionMap.channel),thicknessMapUv:j&&d(y.thicknessMap.channel),alphaMapUv:ae&&d(y.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(_e||ut),vertexNormals:!!L.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!L.attributes.uv&&(Oe||ae),fog:!!N,useFog:y.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||L.attributes.normal===void 0&&_e===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ge,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ie,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:I.filter(Me=>Me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&w.length>0,shadowMapType:s.shadowMap.type,toneMapping:oe,decodeVideoTexture:Oe&&y.map.isVideoTexture===!0&&et.getTransfer(y.map.colorSpace)===_t,decodeVideoTextureEmissive:Ue&&y.emissiveMap.isVideoTexture===!0&&et.getTransfer(y.emissiveMap.colorSpace)===_t,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Bt,flipSided:y.side===hn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Qe&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&y.extensions.multiDraw===!0||St)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return je.vertexUv1s=l.has(1),je.vertexUv2s=l.has(2),je.vertexUv3s=l.has(3),l.clear(),je}function x(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let w in y.defines)S.push(w),S.push(y.defines[w]);return y.isRawShaderMaterial===!1&&(m(S,y),g(S,y),S.push(s.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function m(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapPMREM),y.push(S.envMapMaxLod),y.push(S.envMapSize),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.diffuseRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.numLightProbeGrids),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function g(y,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function v(y){let S=f[y.type],w;if(S){let T=Ii[S];w=Km.clone(T.uniforms)}else w=y.uniforms;return w}function b(y,S){let w=h.get(S);return w!==void 0?++w.usedTimes:(w=new IS(s,S,y,i),c.push(w),h.set(S,w)),w}function _(y){if(--y.usedTimes===0){let S=c.indexOf(y);c[S]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function M(y){a.remove(y)}function E(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:b,releaseProgram:_,releaseShaderCache:M,programs:c,dispose:E}}function US(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function FS(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function xg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function vg(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,x,m,g){let v=s[e];return v===void 0?(v={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},s[e]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=p,v.materialVariant=o(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=m,v.group=g),e++,v}function l(f,d,p,x,m,g,v){v.reversedDepth===!0&&(m=-m);let b=a(f,d,p,x,m,g);p.transmission>0?n.push(b):p.transparent===!0?i.push(b):t.push(b)}function c(f,d,p,x,m,g){let v=a(f,d,p,x,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?i.unshift(v):t.unshift(v)}function h(f,d){t.length>1&&t.sort(f||FS),n.length>1&&n.sort(d||xg),i.length>1&&i.sort(d||xg)}function u(){for(let f=e,d=s.length;f<d;f++){let p=s[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function OS(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new vg,s.set(n,[o])):i>=r.length?(o=new vg,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function BS(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new Ie};break;case"SpotLight":t={position:new P,direction:new P,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new P,halfWidth:new P,halfHeight:new P};break}return s[e.id]=t,t}}}function zS(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var HS=0;function kS(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function VS(s){let e=new BS,t=zS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let i=new P,r=new we,o=new we;function a(c){let h=0,u=0,f=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let d=0,p=0,x=0,m=0,g=0,v=0,b=0,_=0,M=0,E=0,y=0,S=0,w=0,T=0;c.sort(kS);for(let I=0,N=c.length;I<N;I++){let L=c[I],U=L.color,z=L.intensity,k=L.distance,X=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ts?X=L.shadow.map.texture:X=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=U.r*z,u+=U.g*z,f+=U.b*z;else if(L.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(L.sh.coefficients[H],z);T++}else if(L.isSunLight){let H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let V=L.shadow,$=t.get(L);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[p]=$,n.sunShadowMap[p]=X;let ie=V.getViewportCount();for(let me=0;me<ie;me++)n.sunShadowMatrix[x+me]=V.getMatrix(me),n.sunShadowCascade[x+me]=V._cascadeData[me];x+=ie,p++}n.sun[d]=H,d++}else if(L.isDirectionalLight){let H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let V=L.shadow,$=t.get(L);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize=V.mapSize,n.directionalShadow[m]=$,n.directionalShadowMap[m]=X,n.directionalShadowMatrix[m]=L.shadow.matrix,M++}n.directional[m]=H,m++}else if(L.isSpotLight){let H=e.get(L);H.position.setFromMatrixPosition(L.matrixWorld),H.color.copy(U).multiplyScalar(z),H.distance=k,H.coneCos=Math.cos(L.angle),H.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),H.decay=L.decay,n.spot[v]=H;let V=L.shadow;if(L.map&&(n.spotLightMap[S]=L.map,S++,V.updateMatrices(L),L.castShadow&&w++),n.spotLightMatrix[v]=V.matrix,L.castShadow){let $=t.get(L);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize=V.mapSize,n.spotShadow[v]=$,n.spotShadowMap[v]=X,y++}v++}else if(L.isRectAreaLight){let H=e.get(L);H.color.copy(U).multiplyScalar(z),H.halfWidth.set(L.width*.5,0,0),H.halfHeight.set(0,L.height*.5,0),n.rectArea[b]=H,b++}else if(L.isPointLight){let H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),H.distance=L.distance,H.decay=L.decay,L.castShadow){let V=L.shadow,$=t.get(L);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize=V.mapSize,$.shadowCameraNear=V.camera.near,$.shadowCameraFar=V.camera.far,n.pointShadow[g]=$,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=L.shadow.matrix,E++}n.point[g]=H,g++}else if(L.isHemisphereLight){let H=e.get(L);H.skyColor.copy(L.color).multiplyScalar(z),H.groundColor.copy(L.groundColor).multiplyScalar(z),n.hemi[_]=H,_++}}b>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let R=n.hash;(R.sunLength!==d||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==b||R.hemiLength!==_||R.numSunShadows!==p||R.numDirectionalShadows!==M||R.numPointShadows!==E||R.numSpotShadows!==y||R.numSpotMaps!==S||R.numLightProbes!==T)&&(n.sun.length=d,n.directional.length=m,n.spot.length=v,n.rectArea.length=b,n.point.length=g,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+S-w,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=T,R.sunLength=d,R.directionalLength=m,R.pointLength=g,R.spotLength=v,R.rectAreaLength=b,R.hemiLength=_,R.numSunShadows=p,R.numDirectionalShadows=M,R.numPointShadows=E,R.numSpotShadows=y,R.numSpotMaps=S,R.numLightProbes=T,n.version=HS++)}function l(c,h){let u=0,f=0,d=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let _=c[v];if(_.isSunLight){let M=n.sun[u];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(g),u++}else if(_.isDirectionalLight){let M=n.directional[f];M.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(g),f++}else if(_.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let M=n.rectArea[x];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let M=n.hemi[m];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function yg(s){let e=new VS(s),t=[],n=[],i=[];function r(u){h.camera=u,t.length=0,n.length=0,i.length=0}function o(u){u.isLightProbeGrid?i.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),i.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function GS(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new yg(s),e.set(i,[a])):r>=o.length?(a=new yg(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var WS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qS=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,XS=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],YS=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],_g=new we,Na=new P,Cf=new P;function $S(s,e,t){let n=new $i,i=new J,r=new J,o=new ft,a=new ic,l=new sc,c={},h=t.maxTextureSize,u={[qn]:hn,[hn]:qn,[Bt]:Bt},f=new Cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new J},radius:{value:4}},vertexShader:WS,fragmentShader:qS}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new mt;p.setAttribute("position",new It(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Xe(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ea;let g=this.type;this.render=function(E,y,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===um&&(De("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ea);let w=s.getRenderTarget(),T=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),I=s.state;I.setBlending(Qs),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let N=g!==this.type;N&&y.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(U=>U.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,U=E.length;L<U;L++){let z=E[L],k=z.shadow;if(k===void 0){De("WebGLShadowMap:",z,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);let X=k.getFrameExtents();i.multiply(X),r.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/X.x),i.x=r.x*X.x,k.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/X.y),i.y=r.y*X.y,k.mapSize.y=r.y));let H=s.state.buffers.depth.getReversed();if(k.camera._reversedDepth=H,k.map===null||N===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Zr){if(z.isPointLight){De("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new en(i.x,i.y,{format:Ts,type:di,minFilter:Lt,magFilter:Lt,generateMipmaps:!1}),k.map.texture.name=z.name+".shadowMap",k.map.depthTexture=new ji(i.x,i.y,An),k.map.depthTexture.name=z.name+".shadowMapDepth",k.map.depthTexture.format=Xi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Yt,k.map.depthTexture.magFilter=Yt}else z.isPointLight?(k.map=new Fa(i.x),k.map.depthTexture=new sa(i.x,si)):(k.map=new en(i.x,i.y),k.map.depthTexture=new ji(i.x,i.y,si)),k.map.depthTexture.name=z.name+".shadowMap",k.map.depthTexture.format=Xi,this.type===Ea?(k.map.depthTexture.compareFunction=H?gf:mf,k.map.depthTexture.minFilter=Lt,k.map.depthTexture.magFilter=Lt):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Yt,k.map.depthTexture.magFilter=Yt);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==i.x||k.map.height!==i.y)&&k.map.setSize(i.x,i.y);let V=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();z.isPointLight!==!0&&k.updateMatrices(z,S);let $=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:S.layers;for(let ie=0;ie<V;ie++){let me=k.getCamera(ie);if(z.isPointLight){let Z=k.camera,se=k.matrix,be=z.distance||Z.far;be!==Z.far&&(Z.far=be,Z.updateProjectionMatrix()),Na.setFromMatrixPosition(z.matrixWorld),Z.position.copy(Na),Cf.copy(Z.position),Cf.add(XS[ie]),Z.up.copy(YS[ie]),Z.lookAt(Cf),Z.updateMatrixWorld(),se.makeTranslation(-Na.x,-Na.y,-Na.z),_g.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),k._frustum.setFromProjectionMatrix(_g,Z.coordinateSystem,Z.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)s.setRenderTarget(k.map,ie),s.clear();else{ie===0&&(s.setRenderTarget(k.map),s.clear());let Z=k.getViewport(ie);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),I.viewport(o)}n=k.getFrustum(ie),_(y,S,me,z,$,this.type)}k.isPointLightShadow!==!0&&this.type===Zr&&v(k,S),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(w,T,R)};function v(E,y){let S=e.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new en(i.x,i.y,{format:Ts,type:di}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(y,null,S,f,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(y,null,S,d,x,null)}function b(E,y,S,w){let T=null,R=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)T=R;else if(T=S.isPointLight===!0?l:a,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let I=T.uuid,N=y.uuid,L=c[I];L===void 0&&(L={},c[I]=L);let U=L[N];U===void 0&&(U=T.clone(),L[N]=U,y.addEventListener("dispose",M)),T=U}if(T.visible=y.visible,T.wireframe=y.wireframe,w===Zr?T.side=y.shadowSide!==null?y.shadowSide:y.side:T.side=y.shadowSide!==null?y.shadowSide:u[y.side],T.alphaMap=y.alphaMap,T.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,T.map=y.map,T.clipShadows=y.clipShadows,T.clippingPlanes=y.clippingPlanes,T.clipIntersection=y.clipIntersection,T.displacementMap=y.displacementMap,T.displacementScale=y.displacementScale,T.displacementBias=y.displacementBias,T.wireframeLinewidth=y.wireframeLinewidth,T.linewidth=y.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let I=s.properties.get(T);I.light=S}return T}function _(E,y,S,w,T,R){if(E.visible===!1)return;if(E.layers.test(T)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&R===Zr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let L=e.update(E),U=E.material;if(Array.isArray(U)){let z=L.groups;for(let k=0,X=z.length;k<X;k++){let H=z[k],V=U[H.materialIndex];if(V&&V.visible){let $=b(E,V,w,R);E.onBeforeShadow(s,E,y,S,L,$,H),s.renderBufferDirect(S,null,L,$,E,H),E.onAfterShadow(s,E,y,S,L,$,H)}}}else if(U.visible){let z=b(E,U,w,R);E.onBeforeShadow(s,E,y,S,L,z,null),s.renderBufferDirect(S,null,L,z,E,null),E.onAfterShadow(s,E,y,S,L,z,null)}}let N=E.children;for(let L=0,U=N.length;L<U;L++)_(N[L],y,S,w,T,R)}function M(E){E.target.removeEventListener("dispose",M);for(let S in c){let w=c[S],T=E.target.uuid;T in w&&(w[T].dispose(),delete w[T])}}}function ZS(s,e){function t(){let F=!1,ee=new ft,j=null,de=new ft(0,0,0,0);return{setMask:function(ae){j!==ae&&!F&&(s.colorMask(ae,ae,ae,ae),j=ae)},setLocked:function(ae){F=ae},setClear:function(ae,he,Fe,Qe,oe){oe===!0&&(ae*=Qe,he*=Qe,Fe*=Qe),ee.set(ae,he,Fe,Qe),de.equals(ee)===!1&&(s.clearColor(ae,he,Fe,Qe),de.copy(ee))},reset:function(){F=!1,j=null,de.set(-1,0,0,0)}}}function n(){let F=!1,ee=!1,j=null,de=null,ae=null;return{setReversed:function(he){if(ee!==he){let Fe=e.get("EXT_clip_control");he?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),ee=he;let Qe=ae;ae=null,this.setClear(Qe)}},getReversed:function(){return ee},setTest:function(he){he?ge(s.DEPTH_TEST):Ne(s.DEPTH_TEST)},setMask:function(he){j!==he&&!F&&(s.depthMask(he),j=he)},setFunc:function(he){if(ee&&(he=qm[he]),de!==he){switch(he){case Bl:s.depthFunc(s.NEVER);break;case zl:s.depthFunc(s.ALWAYS);break;case Hl:s.depthFunc(s.LESS);break;case Ir:s.depthFunc(s.LEQUAL);break;case kl:s.depthFunc(s.EQUAL);break;case Vl:s.depthFunc(s.GEQUAL);break;case Gl:s.depthFunc(s.GREATER);break;case Wl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}de=he}},setLocked:function(he){F=he},setClear:function(he){ae!==he&&(ae=he,ee&&(he=1-he),s.clearDepth(he))},reset:function(){F=!1,j=null,de=null,ae=null,ee=!1}}}function i(){let F=!1,ee=null,j=null,de=null,ae=null,he=null,Fe=null,Qe=null,oe=null;return{setTest:function(Be){F||(Be?ge(s.STENCIL_TEST):Ne(s.STENCIL_TEST))},setMask:function(Be){ee!==Be&&!F&&(s.stencilMask(Be),ee=Be)},setFunc:function(Be,je,Me){(j!==Be||de!==je||ae!==Me)&&(s.stencilFunc(Be,je,Me),j=Be,de=je,ae=Me)},setOp:function(Be,je,Me){(he!==Be||Fe!==je||Qe!==Me)&&(s.stencilOp(Be,je,Me),he=Be,Fe=je,Qe=Me)},setLocked:function(Be){F=Be},setClear:function(Be){oe!==Be&&(s.clearStencil(Be),oe=Be)},reset:function(){F=!1,ee=null,j=null,de=null,ae=null,he=null,Fe=null,Qe=null,oe=null}}}let r=new t,o=new n,a=new i,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],x=null,m=!1,g=null,v=null,b=null,_=null,M=null,E=null,y=null,S=new Ie(0,0,0),w=0,T=!1,R=null,I=null,N=null,L=null,U=null,z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,X=0,H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(H)[1]),k=X>=1):H.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),k=X>=2);let V=null,$={},ie=s.getParameter(s.SCISSOR_BOX),me=s.getParameter(s.VIEWPORT),Z=new ft().fromArray(ie),se=new ft().fromArray(me);function be(F,ee,j,de){let ae=new Uint8Array(4),he=s.createTexture();s.bindTexture(F,he),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Fe=0;Fe<j;Fe++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(ee,0,s.RGBA,1,1,de,0,s.RGBA,s.UNSIGNED_BYTE,ae):s.texImage2D(ee+Fe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ae);return he}let Ae={};Ae[s.TEXTURE_2D]=be(s.TEXTURE_2D,s.TEXTURE_2D,1),Ae[s.TEXTURE_CUBE_MAP]=be(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[s.TEXTURE_2D_ARRAY]=be(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ae[s.TEXTURE_3D]=be(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ge(s.DEPTH_TEST),o.setFunc(Ir),Te(!1),_e(Yu),ge(s.CULL_FACE),ue(Qs);function ge(F){h[F]!==!0&&(s.enable(F),h[F]=!0)}function Ne(F){h[F]!==!1&&(s.disable(F),h[F]=!1)}function St(F,ee){return f[F]!==ee?(s.bindFramebuffer(F,ee),f[F]=ee,F===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=ee),F===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=ee),!0):!1}function Oe(F,ee){let j=p,de=!1;if(F){j=d.get(ee),j===void 0&&(j=[],d.set(ee,j));let ae=F.textures;if(j.length!==ae.length||j[0]!==s.COLOR_ATTACHMENT0){for(let he=0,Fe=ae.length;he<Fe;he++)j[he]=s.COLOR_ATTACHMENT0+he;j.length=ae.length,de=!0}}else j[0]!==s.BACK&&(j[0]=s.BACK,de=!0);de&&s.drawBuffers(j)}function qe(F){return x!==F?(s.useProgram(F),x=F,!0):!1}let Je={[er]:s.FUNC_ADD,[dm]:s.FUNC_SUBTRACT,[pm]:s.FUNC_REVERSE_SUBTRACT};Je[mm]=s.MIN,Je[gm]=s.MAX;let ne={[xm]:s.ZERO,[vm]:s.ONE,[ym]:s.SRC_COLOR,[Ku]:s.SRC_ALPHA,[Tm]:s.SRC_ALPHA_SATURATE,[Sm]:s.DST_COLOR,[bm]:s.DST_ALPHA,[_m]:s.ONE_MINUS_SRC_COLOR,[Ju]:s.ONE_MINUS_SRC_ALPHA,[Em]:s.ONE_MINUS_DST_COLOR,[Mm]:s.ONE_MINUS_DST_ALPHA,[wm]:s.CONSTANT_COLOR,[Am]:s.ONE_MINUS_CONSTANT_COLOR,[Rm]:s.CONSTANT_ALPHA,[Cm]:s.ONE_MINUS_CONSTANT_ALPHA};function ue(F,ee,j,de,ae,he,Fe,Qe,oe,Be){if(F===Qs){m===!0&&(Ne(s.BLEND),m=!1);return}if(m===!1&&(ge(s.BLEND),m=!0),F!==fm){if(F!==g||Be!==T){if((v!==er||M!==er)&&(s.blendEquation(s.FUNC_ADD),v=er,M=er),Be)switch(F){case jr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $u:s.blendFunc(s.ONE,s.ONE);break;case Zu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ju:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ke("WebGLState: Invalid blending: ",F);break}else switch(F){case jr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $u:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Zu:ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ju:ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ke("WebGLState: Invalid blending: ",F);break}b=null,_=null,E=null,y=null,S.set(0,0,0),w=0,g=F,T=Be}return}ae=ae||ee,he=he||j,Fe=Fe||de,(ee!==v||ae!==M)&&(s.blendEquationSeparate(Je[ee],Je[ae]),v=ee,M=ae),(j!==b||de!==_||he!==E||Fe!==y)&&(s.blendFuncSeparate(ne[j],ne[de],ne[he],ne[Fe]),b=j,_=de,E=he,y=Fe),(Qe.equals(S)===!1||oe!==w)&&(s.blendColor(Qe.r,Qe.g,Qe.b,oe),S.copy(Qe),w=oe),g=F,T=!1}function le(F,ee){F.side===Bt?Ne(s.CULL_FACE):ge(s.CULL_FACE);let j=F.side===hn;ee&&(j=!j),Te(j),F.blending===jr&&F.transparent===!1?ue(Qs):ue(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let de=F.stencilWrite;a.setTest(de),de&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ue(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ge(s.SAMPLE_ALPHA_TO_COVERAGE):Ne(s.SAMPLE_ALPHA_TO_COVERAGE)}function Te(F){R!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),R=F)}function _e(F){F!==cm?(ge(s.CULL_FACE),F!==I&&(F===Yu?s.cullFace(s.BACK):F===hm?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ne(s.CULL_FACE),I=F}function $e(F){F!==N&&(k&&s.lineWidth(F),N=F)}function Ue(F,ee,j){F?(ge(s.POLYGON_OFFSET_FILL),(L!==ee||U!==j)&&(L=ee,U=j,o.getReversed()&&(ee=-ee,j=-j),s.polygonOffset(ee,j))):Ne(s.POLYGON_OFFSET_FILL)}function st(F){F?ge(s.SCISSOR_TEST):Ne(s.SCISSOR_TEST)}function ot(F){F===void 0&&(F=s.TEXTURE0+z-1),V!==F&&(s.activeTexture(F),V=F)}function ut(F,ee,j){j===void 0&&(V===null?j=s.TEXTURE0+z-1:j=V);let de=$[j];de===void 0&&(de={type:void 0,texture:void 0},$[j]=de),(de.type!==F||de.texture!==ee)&&(V!==j&&(s.activeTexture(j),V=j),s.bindTexture(F,ee||Ae[F]),de.type=F,de.texture=ee)}function B(){let F=$[V];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Zt(){try{s.compressedTexImage2D(...arguments)}catch(F){ke("WebGLState:",F)}}function it(){try{s.compressedTexImage3D(...arguments)}catch(F){ke("WebGLState:",F)}}function wt(){try{s.texSubImage2D(...arguments)}catch(F){ke("WebGLState:",F)}}function xe(){try{s.texSubImage3D(...arguments)}catch(F){ke("WebGLState:",F)}}function Gt(){try{s.compressedTexSubImage2D(...arguments)}catch(F){ke("WebGLState:",F)}}function ze(){try{s.compressedTexSubImage3D(...arguments)}catch(F){ke("WebGLState:",F)}}function We(){try{s.texStorage2D(...arguments)}catch(F){ke("WebGLState:",F)}}function D(){try{s.texStorage3D(...arguments)}catch(F){ke("WebGLState:",F)}}function A(){try{s.texImage2D(...arguments)}catch(F){ke("WebGLState:",F)}}function W(){try{s.texImage3D(...arguments)}catch(F){ke("WebGLState:",F)}}function re(F){return u[F]!==void 0?u[F]:s.getParameter(F)}function te(F,ee){u[F]!==ee&&(s.pixelStorei(F,ee),u[F]=ee)}function ce(F){Z.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),Z.copy(F))}function ve(F){se.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),se.copy(F))}function K(F,ee){let j=c.get(ee);j===void 0&&(j=new WeakMap,c.set(ee,j));let de=j.get(F);de===void 0&&(de=s.getUniformBlockIndex(ee,F.name),s.uniformBlockBinding(ee,de,de),j.set(F,de))}function Q(F,ee,j){let ae=c.get(ee).get(F);l[ae]!==j&&(s.bindBufferBase(s.UNIFORM_BUFFER,ae,j),l[ae]=j)}function fe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},V=null,$={},f={},l={},d=new WeakMap,p=[],x=null,m=!1,g=null,v=null,b=null,_=null,M=null,E=null,y=null,S=new Ie(0,0,0),w=0,T=!1,R=null,I=null,N=null,L=null,U=null,Z.set(0,0,s.canvas.width,s.canvas.height),se.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ge,disable:Ne,bindFramebuffer:St,drawBuffers:Oe,useProgram:qe,setBlending:ue,setMaterial:le,setFlipSided:Te,setCullFace:_e,setLineWidth:$e,setPolygonOffset:Ue,setScissorTest:st,activeTexture:ot,bindTexture:ut,unbindTexture:B,compressedTexImage2D:Zt,compressedTexImage3D:it,texImage2D:A,texImage3D:W,pixelStorei:te,getParameter:re,updateUBOMapping:K,uniformBlockBinding:Q,texStorage2D:We,texStorage3D:D,texSubImage2D:wt,texSubImage3D:xe,compressedTexSubImage2D:Gt,compressedTexSubImage3D:ze,scissor:ce,viewport:ve,reset:fe}}function jS(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new J,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,x=new FinalizationRegistry(D=>p.delete(D)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,A){return m?new OffscreenCanvas(D,A):Nr("canvas")}function v(D,A,W){let re=1,te=We(D);if((te.width>W||te.height>W)&&(re=W/Math.max(te.width,te.height)),re<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let ce=Math.floor(re*te.width),ve=Math.floor(re*te.height);f===void 0&&(f=g(ce,ve));let K=A?g(ce,ve):f;return K.width=ce,K.height=ve,K.getContext("2d").drawImage(D,0,0,ce,ve),De("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+ce+"x"+ve+")."),K}else return"data"in D&&De("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),D;return D}function b(D){return D.generateMipmaps}function _(D){s.generateMipmap(D)}function M(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function E(D,A,W,re,te,ce=!1){if(D!==null){if(s[D]!==void 0)return s[D];De("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ve;re&&(ve=e.get("EXT_texture_norm16"),ve||De("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=A;if(A===s.RED&&(W===s.FLOAT&&(K=s.R32F),W===s.HALF_FLOAT&&(K=s.R16F),W===s.UNSIGNED_BYTE&&(K=s.R8),W===s.UNSIGNED_SHORT&&ve&&(K=ve.R16_EXT),W===s.SHORT&&ve&&(K=ve.R16_SNORM_EXT)),A===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(K=s.R8UI),W===s.UNSIGNED_SHORT&&(K=s.R16UI),W===s.UNSIGNED_INT&&(K=s.R32UI),W===s.BYTE&&(K=s.R8I),W===s.SHORT&&(K=s.R16I),W===s.INT&&(K=s.R32I)),A===s.RG&&(W===s.FLOAT&&(K=s.RG32F),W===s.HALF_FLOAT&&(K=s.RG16F),W===s.UNSIGNED_BYTE&&(K=s.RG8),W===s.UNSIGNED_SHORT&&ve&&(K=ve.RG16_EXT),W===s.SHORT&&ve&&(K=ve.RG16_SNORM_EXT)),A===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(K=s.RG8UI),W===s.UNSIGNED_SHORT&&(K=s.RG16UI),W===s.UNSIGNED_INT&&(K=s.RG32UI),W===s.BYTE&&(K=s.RG8I),W===s.SHORT&&(K=s.RG16I),W===s.INT&&(K=s.RG32I)),A===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(K=s.RGB8UI),W===s.UNSIGNED_SHORT&&(K=s.RGB16UI),W===s.UNSIGNED_INT&&(K=s.RGB32UI),W===s.BYTE&&(K=s.RGB8I),W===s.SHORT&&(K=s.RGB16I),W===s.INT&&(K=s.RGB32I)),A===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),W===s.UNSIGNED_INT&&(K=s.RGBA32UI),W===s.BYTE&&(K=s.RGBA8I),W===s.SHORT&&(K=s.RGBA16I),W===s.INT&&(K=s.RGBA32I)),A===s.RGB&&(W===s.UNSIGNED_SHORT&&ve&&(K=ve.RGB16_EXT),W===s.SHORT&&ve&&(K=ve.RGB16_SNORM_EXT),W===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&(K=s.R11F_G11F_B10F)),A===s.RGBA){let Q=ce?qo:et.getTransfer(te);W===s.FLOAT&&(K=s.RGBA32F),W===s.HALF_FLOAT&&(K=s.RGBA16F),W===s.UNSIGNED_BYTE&&(K=Q===_t?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT&&ve&&(K=ve.RGBA16_EXT),W===s.SHORT&&ve&&(K=ve.RGBA16_SNORM_EXT),W===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function y(D,A){let W;return D?A===null||A===si||A===ir?W=s.DEPTH24_STENCIL8:A===An?W=s.DEPTH32F_STENCIL8:A===Qr&&(W=s.DEPTH24_STENCIL8,De("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===si||A===ir?W=s.DEPTH_COMPONENT24:A===An?W=s.DEPTH_COMPONENT32F:A===Qr&&(W=s.DEPTH_COMPONENT16),W}function S(D,A){return b(D)===!0||D.isFramebufferTexture&&D.minFilter!==Yt&&D.minFilter!==Lt?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function w(D){let A=new WeakRef(D);n.get(D).__ref=A,p.add(A),x.register(D,A,A)}function T(D){let A=n.get(D).__ref;A!==void 0&&(p.delete(A),x.unregister(A))}function R(D){N(D.target)}function I(D){L(D.target)}function N(D){D.removeEventListener("dispose",R),T(D),z(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&u.delete(D)}function L(D){D.removeEventListener("dispose",I),T(D),X(D)}function U(){for(let D of p){let A=D.deref();A!==void 0&&(A.isRenderTarget===!0?L(A):N(A))}p.clear(),u.clear()}function z(D){let A=n.get(D);if(A.__webglInit===void 0)return;let W=D.source,re=d.get(W);if(re){let te=re[A.__cacheKey];te.usedTimes--,te.usedTimes===0&&k(D),Object.keys(re).length===0&&d.delete(W)}n.remove(D)}function k(D){let A=n.get(D);s.deleteTexture(A.__webglTexture);let W=D.source,re=d.get(W);delete re[A.__cacheKey],o.memory.textures--}function X(D){let A=n.get(D);A.__depthDisposeCallback&&A.__depthDisposeCallback();let W=D.depthTexture;if(W&&W.renderTarget===D&&N(W),D.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(A.__webglFramebuffer[te]))for(let ce=0;ce<A.__webglFramebuffer[te].length;ce++)s.deleteFramebuffer(A.__webglFramebuffer[te][ce]);else s.deleteFramebuffer(A.__webglFramebuffer[te]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[te])}else{if(Array.isArray(A.__webglFramebuffer))for(let te=0;te<A.__webglFramebuffer.length;te++)s.deleteFramebuffer(A.__webglFramebuffer[te]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let te=0;te<A.__webglColorRenderbuffer.length;te++)A.__webglColorRenderbuffer[te]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[te]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let re=D.textures;for(let te=0,ce=re.length;te<ce;te++){let ve=n.get(re[te]);ve.__webglTexture&&(s.deleteTexture(ve.__webglTexture),o.memory.textures--),n.remove(re[te])}n.remove(D)}let H=0;function V(){H=0}function $(){return H}function ie(D){H=D}function me(){let D=H;return D>=i.maxTextures&&De("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+i.maxTextures),H+=1,D}function Z(D){let A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.mipmapsAutoUpdate),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function se(D,A){let W=n.get(D);if(D.isVideoTexture&&Gt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&W.__version!==D.version){let re=D.image;if(re===null)De("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)De("WebGLRenderer: Texture marked for update but image is incomplete");else{le(W,D,A);return}}else D.isExternalTexture&&(W.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+A)}function be(D,A){let W=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&W.__version!==D.version){le(W,D,A);return}else D.isExternalTexture&&(W.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+A)}function Ae(D,A){let W=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&W.__version!==D.version){le(W,D,A);return}t.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+A)}function ge(D,A){let W=n.get(D);if(D.version>0&&W.__version!==D.version){Te(W,D,A);return}t.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+A)}let Ne={[wn]:s.REPEAT,[ei]:s.CLAMP_TO_EDGE,[Lr]:s.MIRRORED_REPEAT},St={[Yt]:s.NEAREST,[mc]:s.NEAREST_MIPMAP_NEAREST,[nr]:s.NEAREST_MIPMAP_LINEAR,[Lt]:s.LINEAR,[Jr]:s.LINEAR_MIPMAP_NEAREST,[_n]:s.LINEAR_MIPMAP_LINEAR},Oe={[Om]:s.NEVER,[xf]:s.ALWAYS,[Bm]:s.LESS,[mf]:s.LEQUAL,[zm]:s.EQUAL,[gf]:s.GEQUAL,[Hm]:s.GREATER,[km]:s.NOTEQUAL};function qe(D,A){if(A.type===An&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Lt||A.magFilter===Jr||A.magFilter===nr||A.magFilter===_n||A.minFilter===Lt||A.minFilter===Jr||A.minFilter===nr||A.minFilter===_n)&&De("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,Ne[A.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,Ne[A.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,Ne[A.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,St[A.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,St[A.minFilter]),A.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,Oe[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Yt||A.minFilter!==nr&&A.minFilter!==_n||A.type===An&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");s.texParameterf(D,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Je(D,A){let W=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",R),w(A));let re=A.source,te=d.get(re);te===void 0&&(te={},d.set(re,te));let ce=Z(A);if(ce!==D.__cacheKey){te[ce]===void 0&&(te[ce]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,W=!0),te[ce].usedTimes++;let ve=te[D.__cacheKey];ve!==void 0&&(te[D.__cacheKey].usedTimes--,ve.usedTimes===0&&k(A)),D.__cacheKey=ce,D.__webglTexture=te[ce].texture}return W}function ne(D,A,W){return Math.floor(Math.floor(D/W)/A)}function ue(D,A,W,re){let ce=D.updateRanges;if(ce.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,A.width,A.height,W,re,A.data);else{ce.sort((F,ee)=>F.start-ee.start);let ve=0;for(let F=1;F<ce.length;F++){let ee=ce[ve],j=ce[F],de=ee.start+ee.count,ae=ne(j.start,A.width,4),he=ne(ee.start,A.width,4);j.start<=de+1&&ae===he&&ne(j.start+j.count-1,A.width,4)===ae?ee.count=Math.max(ee.count,j.start+j.count-ee.start):(++ve,ce[ve]=j)}ce.length=ve+1;let K=t.getParameter(s.UNPACK_ROW_LENGTH),Q=t.getParameter(s.UNPACK_SKIP_PIXELS),fe=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,A.width);for(let F=0,ee=ce.length;F<ee;F++){let j=ce[F],de=Math.floor(j.start/4),ae=Math.ceil(j.count/4),he=de%A.width,Fe=Math.floor(de/A.width),Qe=ae,oe=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,he),t.pixelStorei(s.UNPACK_SKIP_ROWS,Fe),t.texSubImage2D(s.TEXTURE_2D,0,he,Fe,Qe,oe,W,re,A.data)}D.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,K),t.pixelStorei(s.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(s.UNPACK_SKIP_ROWS,fe)}}function le(D,A,W){let re=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(re=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(re=s.TEXTURE_3D);let te=Je(D,A),ce=A.source;t.bindTexture(re,D.__webglTexture,s.TEXTURE0+W);let ve=n.get(ce);if(ce.version!==ve.__version||te===!0){if(t.activeTexture(s.TEXTURE0+W),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let oe=et.getPrimaries(et.workingColorSpace),Be=A.colorSpace===bn?null:et.getPrimaries(A.colorSpace),je=A.colorSpace===bn||oe===Be?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,je)}t.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment);let Q=v(A.image,!1,i.maxTextureSize);Q=ze(A,Q);let fe=r.convert(A.format,A.colorSpace),F=r.convert(A.type),ee=E(A.internalFormat,fe,F,A.normalized,A.colorSpace,A.isVideoTexture);qe(re,A);let j,de=A.mipmaps,ae=A.isVideoTexture!==!0,he=ve.__version===void 0||te===!0,Fe=ce.dataReady,Qe=S(A,Q);if(A.isDepthTexture)ee=y(A.format===is,A.type),he&&(ae?t.texStorage2D(s.TEXTURE_2D,1,ee,Q.width,Q.height):t.texImage2D(s.TEXTURE_2D,0,ee,Q.width,Q.height,0,fe,F,null));else if(A.isDataTexture)if(de.length>0){ae&&he&&t.texStorage2D(s.TEXTURE_2D,Qe,ee,de[0].width,de[0].height);for(let oe=0,Be=de.length;oe<Be;oe++)j=de[oe],ae?Fe&&t.texSubImage2D(s.TEXTURE_2D,oe,0,0,j.width,j.height,fe,F,j.data):t.texImage2D(s.TEXTURE_2D,oe,ee,j.width,j.height,0,fe,F,j.data);A.generateMipmaps=!1}else ae?(he&&t.texStorage2D(s.TEXTURE_2D,Qe,ee,Q.width,Q.height),Fe&&ue(A,Q,fe,F)):t.texImage2D(s.TEXTURE_2D,0,ee,Q.width,Q.height,0,fe,F,Q.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ae&&he&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Qe,ee,de[0].width,de[0].height,Q.depth);for(let oe=0,Be=de.length;oe<Be;oe++)if(j=de[oe],A.format!==Nn)if(fe!==null)if(ae){if(Fe)if(A.layerUpdates.size>0){let je=Af(j.width,j.height,A.format,A.type);for(let Me of A.layerUpdates){let Et=j.data.subarray(Me*je/j.data.BYTES_PER_ELEMENT,(Me+1)*je/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,oe,0,0,Me,j.width,j.height,1,fe,Et)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,oe,0,0,0,j.width,j.height,Q.depth,fe,j.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,oe,ee,j.width,j.height,Q.depth,0,j.data,0,0);else De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?Fe&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,oe,0,0,0,j.width,j.height,Q.depth,fe,F,j.data):t.texImage3D(s.TEXTURE_2D_ARRAY,oe,ee,j.width,j.height,Q.depth,0,fe,F,j.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{ae&&he&&t.texStorage2D(s.TEXTURE_2D,Qe,ee,de[0].width,de[0].height);for(let oe=0,Be=de.length;oe<Be;oe++)j=de[oe],A.format!==Nn?fe!==null?ae?Fe&&t.compressedTexSubImage2D(s.TEXTURE_2D,oe,0,0,j.width,j.height,fe,j.data):t.compressedTexImage2D(s.TEXTURE_2D,oe,ee,j.width,j.height,0,j.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?Fe&&t.texSubImage2D(s.TEXTURE_2D,oe,0,0,j.width,j.height,fe,F,j.data):t.texImage2D(s.TEXTURE_2D,oe,ee,j.width,j.height,0,fe,F,j.data)}else if(A.isDataArrayTexture)if(ae){if(he&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Qe,ee,Q.width,Q.height,Q.depth),Fe)if(A.layerUpdates.size>0){let oe=Af(Q.width,Q.height,A.format,A.type);for(let Be of A.layerUpdates){let je=Q.data.subarray(Be*oe/Q.data.BYTES_PER_ELEMENT,(Be+1)*oe/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Be,Q.width,Q.height,1,fe,F,je)}A.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,fe,F,Q.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ee,Q.width,Q.height,Q.depth,0,fe,F,Q.data);else if(A.isData3DTexture)ae?(he&&t.texStorage3D(s.TEXTURE_3D,Qe,ee,Q.width,Q.height,Q.depth),Fe&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,fe,F,Q.data)):t.texImage3D(s.TEXTURE_3D,0,ee,Q.width,Q.height,Q.depth,0,fe,F,Q.data);else if(A.isFramebufferTexture){if(he)if(ae)t.texStorage2D(s.TEXTURE_2D,Qe,ee,Q.width,Q.height);else{let oe=Q.width,Be=Q.height;for(let je=0;je<Qe;je++)t.texImage2D(s.TEXTURE_2D,je,ee,oe,Be,0,fe,F,null),oe>>=1,Be>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in s){let oe=s.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),Q.parentNode!==oe){oe.appendChild(Q),u.add(A),oe.onpaint=Be=>{let je=Be.changedElements;for(let Me of u)je.includes(Me.image)&&(Me.needsUpdate=!0)},oe.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,Q);else{let je=s.RGBA,Me=s.RGBA,Et=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,je,Me,Et,Q)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(de.length>0){if(ae&&he){let oe=We(de[0]);t.texStorage2D(s.TEXTURE_2D,Qe,ee,oe.width,oe.height)}for(let oe=0,Be=de.length;oe<Be;oe++)j=de[oe],ae?Fe&&t.texSubImage2D(s.TEXTURE_2D,oe,0,0,fe,F,j):t.texImage2D(s.TEXTURE_2D,oe,ee,fe,F,j);A.generateMipmaps=!1}else if(ae){if(he){let oe=We(Q);t.texStorage2D(s.TEXTURE_2D,Qe,ee,oe.width,oe.height)}Fe&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,fe,F,Q)}else t.texImage2D(s.TEXTURE_2D,0,ee,fe,F,Q);b(A)&&A.mipmapsAutoUpdate===!0&&_(re),ve.__version=ce.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function Te(D,A,W){if(A.image.length!==6)return;let re=Je(D,A),te=A.source;t.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+W);let ce=n.get(te);if(te.version!==ce.__version||re===!0){t.activeTexture(s.TEXTURE0+W);let ve=et.getPrimaries(et.workingColorSpace),K=A.colorSpace===bn?null:et.getPrimaries(A.colorSpace),Q=A.colorSpace===bn||ve===K?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let fe=A.isCompressedTexture||A.image[0].isCompressedTexture,F=A.image[0]&&A.image[0].isDataTexture,ee=[];for(let Me=0;Me<6;Me++)!fe&&!F?ee[Me]=v(A.image[Me],!0,i.maxCubemapSize):ee[Me]=F?A.image[Me].image:A.image[Me],ee[Me]=ze(A,ee[Me]);let j=ee[0],de=r.convert(A.format,A.colorSpace),ae=r.convert(A.type),he=E(A.internalFormat,de,ae,A.normalized,A.colorSpace),Fe=A.isVideoTexture!==!0,Qe=ce.__version===void 0||re===!0,oe=te.dataReady,Be=S(A,j);qe(s.TEXTURE_CUBE_MAP,A);let je;if(A.isDepthTexture){if(he=y(A.format===is,A.type),Qe)if(Fe)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,he,j.width,j.height);else for(let Me=0;Me<6;Me++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,he,j.width,j.height,0,de,ae,null)}else if(fe){Fe&&Qe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Be,he,j.width,j.height);for(let Me=0;Me<6;Me++){je=ee[Me].mipmaps;for(let Et=0;Et<je.length;Et++){let rn=je[Et];A.format!==Nn?de!==null?Fe?oe&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Et,0,0,rn.width,rn.height,de,rn.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Et,he,rn.width,rn.height,0,rn.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?oe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Et,0,0,rn.width,rn.height,de,ae,rn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Et,he,rn.width,rn.height,0,de,ae,rn.data)}}}else{if(je=A.mipmaps,Fe&&Qe){je.length>0&&Be++;let Me=We(ee[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Be,he,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(F){Fe?oe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,ee[Me].width,ee[Me].height,de,ae,ee[Me].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,he,ee[Me].width,ee[Me].height,0,de,ae,ee[Me].data);for(let Et=0;Et<je.length;Et++){let ls=je[Et].image[Me].image;Fe?oe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Et+1,0,0,ls.width,ls.height,de,ae,ls.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Et+1,he,ls.width,ls.height,0,de,ae,ls.data)}}else{Fe?oe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,de,ae,ee[Me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,he,de,ae,ee[Me]);for(let Et=0;Et<je.length;Et++){let rn=je[Et];Fe?oe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Et+1,0,0,de,ae,rn.image[Me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Et+1,he,de,ae,rn.image[Me])}}}b(A)&&A.mipmapsAutoUpdate===!0&&_(s.TEXTURE_CUBE_MAP),ce.__version=te.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function _e(D,A,W,re,te,ce){let ve=r.convert(W.format,W.colorSpace),K=r.convert(W.type),Q=E(W.internalFormat,ve,K,W.normalized,W.colorSpace),fe=n.get(A),F=n.get(W);if(F.__renderTarget=A,!fe.__hasExternalTextures){let ee=Math.max(1,A.width>>ce),j=Math.max(1,A.height>>ce);te===s.TEXTURE_3D||te===s.TEXTURE_2D_ARRAY?t.texImage3D(te,ce,Q,ee,j,A.depth,0,ve,K,null):t.texImage2D(te,ce,Q,ee,j,0,ve,K,null)}t.bindFramebuffer(s.FRAMEBUFFER,D),xe(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,re,te,F.__webglTexture,0,wt(A)):(te===s.TEXTURE_2D||te>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,re,te,F.__webglTexture,ce),t.bindFramebuffer(s.FRAMEBUFFER,null)}function $e(D,A,W){if(s.bindRenderbuffer(s.RENDERBUFFER,D),A.depthBuffer){let re=A.depthTexture,te=re&&re.isDepthTexture?re.type:null,ce=y(A.stencilBuffer,te),ve=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;xe(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,wt(A),ce,A.width,A.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,wt(A),ce,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,ce,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ve,s.RENDERBUFFER,D)}else{let re=A.textures;for(let te=0;te<re.length;te++){let ce=re[te],ve=r.convert(ce.format,ce.colorSpace),K=r.convert(ce.type),Q=E(ce.internalFormat,ve,K,ce.normalized,ce.colorSpace);xe(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,wt(A),Q,A.width,A.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,wt(A),Q,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,Q,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ue(D,A,W){let re=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=n.get(A.depthTexture);te.__renderTarget=A;let ce=re?A.depthTexture.image[0]:A.depthTexture.image;(!te.__webglTexture||ce.width!==A.width||ce.height!==A.height)&&(ce.width=A.width,ce.height=A.height,A.depthTexture.needsUpdate=!0),re?ge(A.depthTexture,0):se(A.depthTexture,0);let ve=te.__webglTexture,K=wt(A),Q=re?s.TEXTURE_CUBE_MAP_POSITIVE_X+W:s.TEXTURE_2D,fe=A.depthTexture.format===is?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(A.depthTexture.format===Xi)xe(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,fe,Q,ve,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,fe,Q,ve,0);else if(A.depthTexture.format===is)xe(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,fe,Q,ve,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,fe,Q,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function st(D){let A=n.get(D),W=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){let re=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),re){let te=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,re.removeEventListener("dispose",te)};re.addEventListener("dispose",te),A.__depthDisposeCallback=te}A.__boundDepthTexture=re}if(D.depthTexture&&!A.__autoAllocateDepthBuffer)if(W)for(let re=0;re<6;re++)Ue(A.__webglFramebuffer[re],D,re);else D.texture.mipmaps.length>0?Ue(A.__webglFramebuffer[0],D,0):Ue(A.__webglFramebuffer,D,0);else if(W){A.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[re]),A.__webglDepthbuffer[re]===void 0)A.__webglDepthbuffer[re]=s.createRenderbuffer(),$e(A.__webglDepthbuffer[re],D,!1);else{let te=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ce=A.__webglDepthbuffer[re];s.bindRenderbuffer(s.RENDERBUFFER,ce),s.framebufferRenderbuffer(s.FRAMEBUFFER,te,s.RENDERBUFFER,ce)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),$e(A.__webglDepthbuffer,D,!1);else{let te=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ce=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ce),s.framebufferRenderbuffer(s.FRAMEBUFFER,te,s.RENDERBUFFER,ce)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ot(D,A,W){let re=n.get(D);A!==void 0&&_e(re.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&st(D)}function ut(D){let A=D.texture,W=n.get(D),re=n.get(A);D.addEventListener("dispose",I),w(D);let te=D.textures,ce=D.isWebGLCubeRenderTarget===!0,ve=te.length>1;if(ve||(re.__webglTexture===void 0&&(re.__webglTexture=s.createTexture()),re.__version=A.version,o.memory.textures++),ce){W.__webglFramebuffer=[];for(let K=0;K<6;K++)if(A.mipmaps.length>0){W.__webglFramebuffer[K]=[];for(let Q=0;Q<A.mipmaps.length;Q++)W.__webglFramebuffer[K][Q]=s.createFramebuffer()}else W.__webglFramebuffer[K]=s.createFramebuffer()}else{if(A.mipmaps.length>0){W.__webglFramebuffer=[];for(let K=0;K<A.mipmaps.length;K++)W.__webglFramebuffer[K]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(ve)for(let K=0,Q=te.length;K<Q;K++){let fe=n.get(te[K]);fe.__webglTexture===void 0&&(fe.__webglTexture=s.createTexture(),o.memory.textures++)}if(D.samples>0&&xe(D)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let K=0;K<te.length;K++){let Q=te[K];W.__webglColorRenderbuffer[K]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[K]);let fe=r.convert(Q.format,Q.colorSpace),F=r.convert(Q.type),ee=E(Q.internalFormat,fe,F,Q.normalized,Q.colorSpace,D.isXRRenderTarget===!0),j=wt(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,j,ee,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+K,s.RENDERBUFFER,W.__webglColorRenderbuffer[K])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),$e(W.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ce){t.bindTexture(s.TEXTURE_CUBE_MAP,re.__webglTexture),qe(s.TEXTURE_CUBE_MAP,A);for(let K=0;K<6;K++)if(A.mipmaps.length>0)for(let Q=0;Q<A.mipmaps.length;Q++)_e(W.__webglFramebuffer[K][Q],D,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,Q);else _e(W.__webglFramebuffer[K],D,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);b(A)?_(s.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let K=0,Q=te.length;K<Q;K++){let fe=te[K],F=n.get(fe),ee=s.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ee=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ee,F.__webglTexture),qe(ee,fe),_e(W.__webglFramebuffer,D,fe,s.COLOR_ATTACHMENT0+K,ee,0),b(fe)&&_(ee)}t.unbindTexture()}else{let K=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(K=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(K,re.__webglTexture),qe(K,A),A.mipmaps.length>0)for(let Q=0;Q<A.mipmaps.length;Q++)_e(W.__webglFramebuffer[Q],D,A,s.COLOR_ATTACHMENT0,K,Q);else _e(W.__webglFramebuffer,D,A,s.COLOR_ATTACHMENT0,K,0);b(A)?_(K):A.mipmaps.length>0&&s.texParameteri(K,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&st(D)}function B(D){let A=D.textures;for(let W=0,re=A.length;W<re;W++){let te=A[W];if(b(te)&&te.mipmapsAutoUpdate===!0){let ce=M(D),ve=n.get(te).__webglTexture;t.bindTexture(ce,ve),_(ce),t.unbindTexture()}}}let Zt=[];function it(D){if(D.samples>0){if(xe(D)===!1){let A=D.textures,W=D.width,re=D.height,te=s.COLOR_BUFFER_BIT,ce=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ve=n.get(D),K=A.length>1;if(K)for(let fe=0;fe<A.length;fe++)t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let fe=0;fe<A.length;fe++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(te|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(te|=s.STENCIL_BUFFER_BIT)),K){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ve.__webglColorRenderbuffer[fe]);let F=n.get(A[fe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,F,0)}s.blitFramebuffer(0,0,W,re,0,0,W,re,te,s.NEAREST),l===!0&&(Zt.length=0,Zt.push(s.COLOR_ATTACHMENT0+fe),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Zt.push(ce),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Zt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),K)for(let fe=0;fe<A.length;fe++){t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,ve.__webglColorRenderbuffer[fe]);let F=n.get(A[fe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.TEXTURE_2D,F,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let A=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function wt(D){return Math.min(i.maxSamples,D.samples)}function xe(D){let A=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Gt(D){let A=o.render.frame;h.get(D)!==A&&(h.set(D,A),D.update())}function ze(D,A){let W=D.colorSpace,re=D.format,te=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||W!==Rn&&W!==bn&&(et.getTransfer(W)===_t?(re!==Nn||te!==On)&&De("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ke("WebGLTextures: Unsupported texture color space:",W)),A}function We(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=me,this.resetTextureUnits=V,this.getTextureUnits=$,this.setTextureUnits=ie,this.setTexture2D=se,this.setTexture2DArray=be,this.setTexture3D=Ae,this.setTextureCube=ge,this.rebindTextures=ot,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=xe,this.dispose=U}function KS(s,e){function t(n,i=bn){let r,o=et.getTransfer(i);if(n===On)return s.UNSIGNED_BYTE;if(n===xc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===vc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===hf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===uf)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===lf)return s.BYTE;if(n===cf)return s.SHORT;if(n===Qr)return s.UNSIGNED_SHORT;if(n===gc)return s.INT;if(n===si)return s.UNSIGNED_INT;if(n===An)return s.FLOAT;if(n===di)return s.HALF_FLOAT;if(n===ff)return s.ALPHA;if(n===df)return s.RGB;if(n===Nn)return s.RGBA;if(n===Xi)return s.DEPTH_COMPONENT;if(n===is)return s.DEPTH_STENCIL;if(n===yc)return s.RED;if(n===wa)return s.RED_INTEGER;if(n===Ts)return s.RG;if(n===_c)return s.RG_INTEGER;if(n===bc)return s.RGBA_INTEGER;if(n===Aa||n===Ra||n===Ca||n===Pa)if(o===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Mc||n===Sc||n===Ec||n===Tc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Mc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ec)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wc||n===Ac||n===Rc||n===Cc||n===Pc||n===Ia||n===Ic)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wc||n===Ac)return o===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Rc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Cc)return r.COMPRESSED_R11_EAC;if(n===Pc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ia)return r.COMPRESSED_RG11_EAC;if(n===Ic)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Lc||n===Dc||n===Nc||n===Uc||n===Fc||n===Oc||n===Bc||n===zc||n===Hc||n===kc||n===Vc||n===Gc||n===Wc||n===qc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Lc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Dc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Uc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Oc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Hc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Gc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xc||n===Yc||n===$c)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Xc)return o===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$c)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zc||n===jc||n===La||n===Kc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Zc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===La)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ir?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var JS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,QS=`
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

}`,Ff=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ra(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Cn({vertexShader:JS,fragmentShader:QS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xe(new Wn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Of=class extends fi{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new Ff,g={},v=t.getContextAttributes(),b=null,_=null,M=[],E=[],y=new J,S=null,w=null,T=new Xt;T.viewport=new ft;let R=new Xt;R.viewport=new ft;let I=[T,R],N=new fc,L=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let se=M[Z];return se===void 0&&(se=new Br,M[Z]=se),se.getTargetRaySpace()},this.getControllerGrip=function(Z){let se=M[Z];return se===void 0&&(se=new Br,M[Z]=se),se.getGripSpace()},this.getHand=function(Z){let se=M[Z];return se===void 0&&(se=new Br,M[Z]=se),se.getHandSpace()};function z(Z){let se=E.indexOf(Z.inputSource);if(se===-1)return;let be=M[se];be!==void 0&&(be.update(Z.inputSource,Z.frame,c||o),be.dispatchEvent({type:Z.type,data:Z.inputSource}))}function k(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",X);for(let Z=0;Z<M.length;Z++){let se=E[Z];se!==null&&(E[Z]=null,M[Z].disconnect(se))}L=null,U=null,m.reset();for(let Z in g)delete g[Z];if(e.setRenderTarget(b),d=null,f=null,u=null,i=null,_=null,me.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(y.width,y.height,!1),w!==null){let Z=w.camera;Z.fov=w.fov,Z.zoom=w.zoom,Z.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&De("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&De("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(b=e.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",k),i.addEventListener("inputsourceschange",X),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Ae=null,ge=null;v.depth&&(ge=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=v.stencil?is:Xi,Ae=v.stencil?ir:si);let Ne={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ne),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new en(f.textureWidth,f.textureHeight,{format:Nn,type:On,depthTexture:new ji(f.textureWidth,f.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let be={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,be),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new en(d.framebufferWidth,d.framebufferHeight,{format:Nn,type:On,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),me.setContext(i),me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(Z){for(let se=0;se<Z.removed.length;se++){let be=Z.removed[se],Ae=E.indexOf(be);Ae>=0&&(E[Ae]=null,M[Ae].disconnect(be))}for(let se=0;se<Z.added.length;se++){let be=Z.added[se],Ae=E.indexOf(be);if(Ae===-1){for(let Ne=0;Ne<M.length;Ne++)if(Ne>=E.length){E.push(be),Ae=Ne;break}else if(E[Ne]===null){E[Ne]=be,Ae=Ne;break}if(Ae===-1)break}let ge=M[Ae];ge&&ge.connect(be)}}function H(Z,se){se===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(se.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let se=Z.near,be=Z.far;m.texture!==null&&(m.depthNear>0&&(se=m.depthNear),m.depthFar>0&&(be=m.depthFar)),N.near=R.near=T.near=se,N.far=R.far=T.far=be,(L!==N.near||U!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),L=N.near,U=N.far),N.layers.mask=Z.layers.mask|6,T.layers.mask=N.layers.mask&-5,R.layers.mask=N.layers.mask&-3;let Ae=Z.parent,ge=N.cameras;H(N,Ae);for(let Ne=0;Ne<ge.length;Ne++)H(ge[Ne],Ae);N.projectionMatrix.copy(T.projectionMatrix),N.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&Z.isPerspectiveCamera&&(w={camera:Z,fov:Z.fov,zoom:Z.zoom}),V(Z,N,Ae)};function V(Z,se,be){be===null?Z.matrix.copy(se.matrixWorld):(Z.matrix.copy(be.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(se.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(se.projectionMatrix),Z.projectionMatrixInverse.copy(se.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=qs*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(Z){return g[Z]};let $=null;function ie(Z,se){if(h=se.getViewerPose(c||o),p=se,h!==null){let be=h.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let Ae=!1;be.length!==N.cameras.length&&(N.cameras.length=0,Ae=!0);for(let Oe=0;Oe<be.length;Oe++){let qe=be[Oe],Je=null;if(d!==null)Je=d.getViewport(qe);else{let ue=u.getViewSubImage(f,qe);Je=ue.viewport,Oe===0&&(e.setRenderTargetTextures(_,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(_))}let ne=I[Oe];ne===void 0&&(ne=new Xt,ne.layers.enable(Oe),ne.viewport=new ft,I[Oe]=ne),ne.matrix.fromArray(qe.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(qe.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(Je.x,Je.y,Je.width,Je.height),Oe===0&&(N.matrix.copy(ne.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ae===!0&&N.cameras.push(ne)}let ge=i.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Oe=u.getDepthInformation(be[0]);Oe&&Oe.isValid&&Oe.texture&&m.init(Oe,i.renderState)}if(ge&&ge.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let Oe=0;Oe<be.length;Oe++){let qe=be[Oe].camera;if(qe){let Je=g[qe];Je||(Je=new ra,g[qe]=Je);let ne=u.getCameraImage(qe);Je.sourceTexture=ne}}}}for(let be=0;be<M.length;be++){let Ae=E[be],ge=M[be];Ae!==null&&ge!==void 0&&ge.update(Ae,se,c||o)}$&&$(Z,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),p=null}let me=new bg;me.setAnimationLoop(ie),this.setAnimationLoop=function(Z){$=Z},this.dispose=function(){}}},e1=new we,Ig=new Ge;Ig.set(-1,0,0,0,1,0,0,0,1);function t1(s,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Ef(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,v,b,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,v,b):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===hn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===hn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=e.get(g),b=v.envMap,_=v.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(e1.makeRotationFromEuler(_)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ig),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=b*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===hn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function n1(s,e,t,n){let i={},r={};function o(v,b){let _=b.program;n.uniformBlockBinding(v,_,i[v.id])}function a(v,b){let _=i[v.id];_===void 0&&(p(v),_=l(v),i[v.id]=_,v.addEventListener("dispose",m));let M=b.program;n.updateUBOMapping(v,M);let E=e.render.frame;r[v.id]!==E&&(c(v),r[v.id]=E)}function l(v){let b=s.createBuffer(),_=v.__size,M=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,_,M),s.bindBuffer(s.UNIFORM_BUFFER,null),b}function c(v){let b=i[v.id],_=v.uniforms,M=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let E=0,y=_.length;E<y;E++){let S=_[E];if(Array.isArray(S))for(let w=0,T=S.length;w<T;w++)h(S[w],E,w,M);else h(S,E,0,M)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,b,_,M){if(f(v,b,_,M)===!0){let E=v.__offset,y=v.value;if(Array.isArray(y)){let S=0;for(let w=0;w<y.length;w++){let T=y[w],R=x(T,!0);u(T,v.__data,S),S+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,E,v.__data)}}function u(v,b,_){typeof v=="number"||typeof v=="boolean"?b[_]=v:v.isMatrix3?(b[_]=v.elements[0],b[_+1]=v.elements[1],b[_+2]=v.elements[2],b[_+3]=0,b[_+4]=v.elements[3],b[_+5]=v.elements[4],b[_+6]=v.elements[5],b[_+7]=0,b[_+8]=v.elements[6],b[_+9]=v.elements[7],b[_+10]=v.elements[8],b[_+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-_),_):v.toArray(b,_)}function f(v,b,_,M){let E=v.value,y=b+"_"+_;if(Array.isArray(E)){M[y]===void 0&&(M[y]=[]);let S=M[y],w=!1;for(let T=0;T<E.length;T++)d(E[T],S,T)===!0&&(w=!0);return w}return d(E,M,y)}function d(v,b,_){if(b[_]===void 0)return typeof v=="number"||typeof v=="boolean"?b[_]=v:ArrayBuffer.isView(v)?b[_]=v.slice():b[_]=v.clone(),!0;{let M=b[_];if(typeof v=="number"||typeof v=="boolean"){if(M!==v)return b[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(M.equals(v)===!1)return M.copy(v),!0}}return!1}function p(v){let b=v.uniforms,_=0,M=16;for(let y=0,S=b.length;y<S;y++){let w=Array.isArray(b[y])?b[y]:[b[y]];for(let T=0,R=w.length;T<R;T++){let I=w[T],N=Array.isArray(I.value)?I.value:[I.value],L=Array.isArray(b[y])||Array.isArray(I.value),U=_;for(let k=0,X=N.length;k<X;k++){let H=N[k],V=x(H,L),$=_%M,ie=$%V.boundary,me=$+ie;_+=ie,me!==0&&M-me<V.storage&&(_+=M-me),k===0&&(U=_),_+=V.storage}let z=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new z((_-U)/Float32Array.BYTES_PER_ELEMENT),I.__offset=U}}let E=_%M;return E>0&&(_+=M-E),v.__size=_,v.__cache={},this}function x(v,b){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?De("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):De("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(v){let b=v.target;b.removeEventListener("dispose",m),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function g(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:o,update:a,dispose:g}}var i1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pi=null;function s1(){return Pi===null&&(Pi=new ui(i1,16,16,Ts,di),Pi.name="DFG_LUT",Pi.minFilter=Lt,Pi.magFilter=Lt,Pi.wrapS=ei,Pi.wrapT=ei,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}var io=class{constructor(e={}){let{canvas:t=Vm(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=On}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=d,m=new Set([bc,_c,wa]),g=new Set([On,si,Qr,ir,xc,vc]),v=new Uint32Array(4),b=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},M=null,E=null,y=[],S=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,R=!1,I=null,N=null,L=null,U=null;this._outputColorSpace=Ut;let z=0,k=0,X=null,H=-1,V=null,$=new ft,ie=new ft,me=null,Z=new Ie(0),se=0,be=t.width,Ae=t.height,ge=1,Ne=null,St=null,Oe=new ft(0,0,be,Ae),qe=new ft(0,0,be,Ae),Je=!1,ne=new $i,ue=new ea,le=!1,Te=!1,_e=new we,$e=new P,Ue=new ft,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ot=!1;function ut(){return X===null?ge:1}let B=n;function Zt(C,O){return t.getContext(C,O)}let it,wt,xe,Gt,ze,We,D,A,W,re,te,ce,ve,K,Q,fe,F,ee,j,de,ae,he,Fe;try{let C={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Be,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",Me,!1),B===null){let O="webgl2";if(B=Zt(O,C),B===null)throw Zt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qe()}catch(C){throw t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),ke("WebGLRenderer: "+C.message),C}function Qe(){it=new mM(B),it.init(),ae=new KS(B,it),wt=new sM(B,it,e,ae),xe=new ZS(B,it),wt.reversedDepthBuffer&&f&&xe.buffers.depth.setReversed(!0),N=B.createFramebuffer(),L=B.createFramebuffer(),U=B.createFramebuffer(),Gt=new vM(B),ze=new US,We=new jS(B,it,xe,ze,wt,ae,Gt),D=new pM(T),A=new _y(B),he=new nM(B,A),W=new gM(B,A,Gt,he),re=new _M(B,W,A,he,Gt),ee=new yM(B,wt,We),Q=new rM(ze),te=new NS(T,D,it,wt,he,Q),ce=new t1(T,ze),ve=new OS,K=new GS(it),F=new tM(T,D,xe,re,p,l),fe=new $S(T,re,wt),Fe=new n1(B,Gt,wt,xe),j=new iM(B,it,Gt),de=new xM(B,it,Gt),Gt.programs=te.programs,T.capabilities=wt,T.extensions=it,T.properties=ze,T.renderLists=ve,T.shadowMap=fe,T.state=xe,T.info=Gt}x!==On&&(w=new MM(x,t.width,t.height,a,i,r));let oe=new Of(T,B);this.xr=oe,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let C=it.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=it.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(C){C!==void 0&&(ge=C,this.setSize(be,Ae,!1))},this.getSize=function(C){return C.set(be,Ae)},this.setSize=function(C,O,Y=!0){if(oe.isPresenting){De("WebGLRenderer: Can't change size while VR device is presenting.");return}be=C,Ae=O,t.width=Math.floor(C*ge),t.height=Math.floor(O*ge),Y===!0&&(t.style.width=C+"px",t.style.height=O+"px"),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,C,O)},this.getDrawingBufferSize=function(C){return C.set(be*ge,Ae*ge).floor()},this.setDrawingBufferSize=function(C,O,Y){be=C,Ae=O,ge=Y,t.width=Math.floor(C*Y),t.height=Math.floor(O*Y),this.setViewport(0,0,C,O)},this.setEffects=function(C){if(x===On){ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let O=0;O<C.length;O++)if(C[O].isOutputPass===!0){De("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy($)},this.getViewport=function(C){return C.copy(Oe)},this.setViewport=function(C,O,Y,G){C.isVector4?Oe.set(C.x,C.y,C.z,C.w):Oe.set(C,O,Y,G),xe.viewport($.copy(Oe).multiplyScalar(ut()).round())},this.getScissor=function(C){return C.copy(qe)},this.setScissor=function(C,O,Y,G){C.isVector4?qe.set(C.x,C.y,C.z,C.w):qe.set(C,O,Y,G),xe.scissor(ie.copy(qe).multiplyScalar(ut()).round())},this.getScissorTest=function(){return Je},this.setScissorTest=function(C){xe.setScissorTest(Je=C)},this.setOpaqueSort=function(C){Ne=C},this.setTransparentSort=function(C){St=C},this.getClearColor=function(C){return C.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(C=!0,O=!0,Y=!0){let G=0;if(C){let q=!1;if(X!==null){let ye=X.texture.format;q=m.has(ye)}if(q){let ye=X.texture.type,Re=g.has(ye),pe=F.getClearColor(),Ee=F.getClearAlpha(),Le=pe.r,Ye=pe.g,at=pe.b;Re?(v[0]=Le,v[1]=Ye,v[2]=at,v[3]=Ee,B.clearBufferuiv(B.COLOR,0,v)):(b[0]=Le,b[1]=Ye,b[2]=at,b[3]=Ee,B.clearBufferiv(B.COLOR,0,b))}else G|=B.COLOR_BUFFER_BIT}O&&(G|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(G|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&B.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),I=C},this.dispose=function(){t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),F.dispose(),ve.dispose(),K.dispose(),We.dispose(),ze.dispose(),D.dispose(),re.dispose(),W.dispose(),he.dispose(),Fe.dispose(),te.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",tp),oe.removeEventListener("sessionend",np),Ns.stop()};function Be(C){C.preventDefault(),Xo("WebGLRenderer: Context Lost."),R=!0}function je(){Xo("WebGLRenderer: Context Restored."),R=!1;let C=Gt.autoReset,O=fe.enabled,Y=fe.autoUpdate,G=fe.needsUpdate,q=fe.type;Qe(),Gt.autoReset=C,fe.enabled=O,fe.autoUpdate=Y,fe.needsUpdate=G,fe.type=q}function Me(C){ke("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Et(C){let O=C.target;O.removeEventListener("dispose",Et),rn(O)}function rn(C){ls(C),ze.remove(C)}function ls(C){let O=ze.get(C).programs;O!==void 0&&(O.forEach(function(Y){te.releaseProgram(Y)}),C.isShaderMaterial&&te.releaseShaderCache(C))}this.renderBufferDirect=function(C,O,Y,G,q,ye){O===null&&(O=st);let Re=q.isMesh&&q.matrixWorld.determinantAffine()<0,pe=Dx(C,O,Y,G,q);xe.setMaterial(G,Re);let Ee=Y.index,Le=1;if(G.wireframe===!0){if(Ee=W.getWireframeAttribute(Y),Ee===void 0)return;Le=2}let Ye=Y.drawRange,at=Y.attributes.position,Ce=Ye.start*Le,lt=(Ye.start+Ye.count)*Le;ye!==null&&(Ce=Math.max(Ce,ye.start*Le),lt=Math.min(lt,(ye.start+ye.count)*Le)),Ee!==null?(Ce=Math.max(Ce,0),lt=Math.min(lt,Ee.count)):at!=null&&(Ce=Math.max(Ce,0),lt=Math.min(lt,at.count));let jt=lt-Ce;if(jt<0||jt===1/0)return;he.setup(q,G,pe,Y,Ee);let Pt,At=j;if(Ee!==null&&(Pt=A.get(Ee),At=de,At.setIndex(Pt)),q.isMesh)G.wireframe===!0?(xe.setLineWidth(G.wireframeLinewidth*ut()),At.setMode(B.LINES)):At.setMode(B.TRIANGLES);else if(q.isLine){let dn=G.linewidth;dn===void 0&&(dn=1),xe.setLineWidth(dn*ut()),q.isLineSegments?At.setMode(B.LINES):q.isLineLoop?At.setMode(B.LINE_LOOP):At.setMode(B.LINE_STRIP)}else q.isPoints?At.setMode(B.POINTS):q.isSprite&&At.setMode(B.TRIANGLES);if(q.isBatchedMesh)if(it.get("WEBGL_multi_draw"))At.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let dn=q._multiDrawStarts,Pe=q._multiDrawCounts,En=q._multiDrawCount,dt=Ee?A.get(Ee).bytesPerElement:1,Us=ze.get(G).currentProgram.getUniforms();for(let pn=0;pn<En;pn++)Us.setValue(B,"_gl_DrawID",pn),At.render(dn[pn]/dt,Pe[pn])}else if(q.isInstancedMesh)At.renderInstances(Ce,jt,q.count);else if(Y.isInstancedBufferGeometry){let dn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Pe=Math.min(Y.instanceCount,dn);At.renderInstances(Ce,jt,Pe)}else At.render(Ce,jt)};function ep(C,O,Y,G){I!==null&&C.isNodeMaterial&&I.setObject(G,C),le===!0&&Q.setState(C,Y,!1),C.transparent===!0&&C.side===Bt&&C.forceSinglePass===!1?(C.side=hn,C.needsUpdate=!0,Po(C,O,G),C.side=qn,C.needsUpdate=!0,Po(C,O,G),C.side=Bt):Po(C,O,G)}this.compile=function(C,O,Y=null){Y===null&&(Y=C),I!==null&&I.renderStart(C,O,Y),E=K.get(Y),E.init(O),S.push(E),Y.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(E.pushLight(q),q.castShadow&&E.pushShadow(q))}),C!==Y&&C.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(E.pushLight(q),q.castShadow&&E.pushShadow(q))}),E.setupLights(),I!==null&&I.updateLights(E.state.lightsArray),Te=this.localClippingEnabled,le=Q.init(this.clippingPlanes,Te),le===!0&&Q.setGlobalState(this.clippingPlanes,O),I!==null&&fe.render(E.state.shadowsArray,Y,O);let G=new Set;return C.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let ye=q.material;if(ye)if(Array.isArray(ye))for(let Re=0;Re<ye.length;Re++){let pe=ye[Re];ep(pe,Y,O,q),G.add(pe)}else ep(ye,Y,O,q),G.add(ye)}),E=S.pop(),I!==null&&I.renderEnd(),G},this.compileAsync=function(C,O,Y=null){let G=this.compile(C,O,Y);return new Promise(q=>{function ye(){if(G.forEach(function(Re){let Ee=ze.get(Re).currentProgram;(Ee===void 0||Ee.isReady())&&G.delete(Re)}),G.size===0){q(C);return}setTimeout(ye,10)}it.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let jh=null;function Ix(C){jh&&jh(C)}function tp(){Ns.stop()}function np(){Ns.start()}let Ns=new bg;Ns.setAnimationLoop(Ix),typeof self<"u"&&Ns.setContext(self),this.setAnimationLoop=function(C){jh=C,oe.setAnimationLoop(C),C===null?Ns.stop():Ns.start()},oe.addEventListener("sessionstart",tp),oe.addEventListener("sessionend",np),this.render=function(C,O){if(O!==void 0&&O.isCamera!==!0){ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;I!==null&&I.renderStart(C,O);let Y=oe.enabled===!0&&oe.isPresenting===!0,G=w!==null&&(X===null||Y)&&w.begin(T,X);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(O),O=oe.getCamera()),C.isScene===!0&&C.onBeforeRender(T,C,O,X),E=K.get(C,S.length),E.init(O),E.state.textureUnits=We.getTextureUnits(),S.push(E),_e.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?ue.setFromArrayCamera(O):ne.setFromProjectionMatrix(_e,ti,O.reversedDepth),Te=this.localClippingEnabled,le=Q.init(this.clippingPlanes,Te),M=ve.get(C,y.length),M.init(),y.push(M),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Re=T.xr.getDepthSensingMesh();Re!==null&&Kh(Re,O,-1/0,T.sortObjects)}Kh(C,O,0,T.sortObjects),M.finish(),I!==null&&I.updateLights(E.state.lightsArray),T.sortObjects===!0&&M.sort(Ne,St),ot=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,ot&&F.addToRenderList(M,C),this.info.autoReset===!0&&this.info.reset(),le===!0&&Q.beginShadows();let q=E.state.shadowsArray;if(fe.render(q,C,O),le===!0&&Q.endShadows(),(G&&w.hasRenderPass())===!1){let Re=M.opaque,pe=M.transmissive;if(E.setupLights(),O.isArrayCamera){let Ee=O.cameras;if(pe.length>0)for(let Le=0,Ye=Ee.length;Le<Ye;Le++){let at=Ee[Le];sp(Re,pe,C,at)}ot&&F.render(C);for(let Le=0,Ye=Ee.length;Le<Ye;Le++){let at=Ee[Le];ip(M,C,at,at.viewport)}}else pe.length>0&&sp(Re,pe,C,O),ot&&F.render(C),ip(M,C,O)}X!==null&&k===0&&(We.updateMultisampleRenderTarget(X),We.updateRenderTargetMipmap(X)),G&&w.end(T),C.isScene===!0&&C.onAfterRender(T,C,O),he.resetDefaultState(),H=-1,V=null,S.pop(),S.length>0?(E=S[S.length-1],We.setTextureUnits(E.state.textureUnits),le===!0&&Q.setGlobalState(T.clippingPlanes,E.state.camera)):E=null,y.pop(),y.length>0?M=y[y.length-1]:M=null,I!==null&&I.renderEnd()};function Kh(C,O,Y,G){if(C.visible===!1)return;if(C.layers.test(O.layers)){if(C.isGroup)Y=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(O);else if(C.isLight)E.pushLight(C),C.castShadow&&E.pushShadow(C);else if(C.isSprite){let Re=O.isArrayCamera?ue:ne;if(!C.frustumCulled||C.intersectsFrustum(Re)){G&&Ue.setFromMatrixPosition(C.matrixWorld).applyMatrix4(_e);let pe=re.update(C),Ee=C.material;Ee.visible&&M.push(C,pe,Ee,Y,Ue.z,null,O)}}else if(C.isMesh||C.isLine||C.isPoints){let Re=O.isArrayCamera?ue:ne;if(!C.frustumCulled||C.intersectsFrustum(Re)){let pe=re.update(C),Ee=C.material;if(G&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ue.copy(C.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Ue.copy(pe.boundingSphere.center)),Ue.applyMatrix4(C.matrixWorld).applyMatrix4(_e)),Array.isArray(Ee)){let Le=pe.groups;for(let Ye=0,at=Le.length;Ye<at;Ye++){let Ce=Le[Ye],lt=Ee[Ce.materialIndex];lt&&lt.visible&&M.push(C,pe,lt,Y,Ue.z,Ce,O)}}else Ee.visible&&M.push(C,pe,Ee,Y,Ue.z,null,O)}}}let ye=C.children;for(let Re=0,pe=ye.length;Re<pe;Re++)Kh(ye[Re],O,Y,G)}function ip(C,O,Y,G){let{opaque:q,transmissive:ye,transparent:Re}=C;E.setupLightsView(Y),le===!0&&Q.setGlobalState(T.clippingPlanes,Y),G&&xe.viewport($.copy(G)),q.length>0&&sl(q,O,Y),ye.length>0&&sl(ye,O,Y),Re.length>0&&sl(Re,O,Y),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function sp(C,O,Y,G){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[G.id]===void 0){let Ce=it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[G.id]=new en(1,1,{generateMipmaps:!0,type:Ce?di:On,minFilter:_n,samples:Math.max(4,wt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:et.workingColorSpace})}let ye=E.state.transmissionRenderTarget[G.id],Re=G.viewport||$;ye.setSize(Re.z*T.transmissionResolutionScale,Re.w*T.transmissionResolutionScale);let pe=T.getRenderTarget(),Ee=T.getActiveCubeFace(),Le=T.getActiveMipmapLevel();T.setRenderTarget(ye),T.getClearColor(Z),se=T.getClearAlpha(),se<1&&T.setClearColor(16777215,.5),T.clear(),ot&&F.render(Y);let Ye=T.toneMapping;T.toneMapping=Ci;let at=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),E.setupLightsView(G),le===!0&&Q.setGlobalState(T.clippingPlanes,G),sl(C,Y,G),We.updateMultisampleRenderTarget(ye),We.updateRenderTargetMipmap(ye),it.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let lt=0,jt=O.length;lt<jt;lt++){let Pt=O[lt],{object:At,geometry:dn,material:Pe,group:En}=Pt;if(Pe.side===Bt&&At.layers.test(G.layers)){let dt=Pe.side;Pe.side=hn,Pe.needsUpdate=!0,rp(At,Y,G,dn,Pe,En),Pe.side=dt,Pe.needsUpdate=!0,Ce=!0}}Ce===!0&&(We.updateMultisampleRenderTarget(ye),We.updateRenderTargetMipmap(ye))}T.setRenderTarget(pe,Ee,Le),T.setClearColor(Z,se),at!==void 0&&(G.viewport=at),T.toneMapping=Ye}function sl(C,O,Y){let G=O.isScene===!0?O.overrideMaterial:null;for(let q=0,ye=C.length;q<ye;q++){let Re=C[q],{object:pe,geometry:Ee,group:Le}=Re,Ye=Re.material;Ye.allowOverride===!0&&G!==null&&(Ye=G),pe.layers.test(Y.layers)&&rp(pe,O,Y,Ee,Ye,Le)}}function rp(C,O,Y,G,q,ye){I!==null&&q.isNodeMaterial&&I.setObject(C,q),C.onBeforeRender(T,O,Y,G,q,ye),C.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),q.onBeforeRender(T,O,Y,G,C,ye),q.transparent===!0&&q.side===Bt&&q.forceSinglePass===!1?(q.side=hn,q.needsUpdate=!0,T.renderBufferDirect(Y,O,G,q,C,ye),q.side=qn,q.needsUpdate=!0,T.renderBufferDirect(Y,O,G,q,C,ye),q.side=Bt):T.renderBufferDirect(Y,O,G,q,C,ye),C.onAfterRender(T,O,Y,G,q,ye)}function op(C){let O=0;for(let Y of C)Y.texture!==null&&O++;return O}function Po(C,O,Y){O.isScene!==!0&&(O=st);let G=ze.get(C),q=E.state.lights,ye=E.state.shadowsArray,Re=q.state.version,pe=te.getParameters(C,q.state,ye,O,Y,E.state.lightProbeGridArray),Ee=te.getProgramCacheKey(pe),Le=G.programs;G.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?O.environment:null,G.fog=O.fog;let Ye=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;G.envMap=D.get(C.envMap||G.environment,Ye),G.envMapRotation=G.environment!==null&&C.envMap===null?O.environmentRotation:C.envMapRotation,Le===void 0&&(C.addEventListener("dispose",Et),Le=new Map,G.programs=Le,G.programVariants=new Map);let at=Le.get(Ee);if(at!==void 0){if(G.currentProgram===at&&G.lightsStateVersion===Re)return lp(C,pe),at}else pe.uniforms=te.getUniforms(C),I!==null&&C.isNodeMaterial&&I.build(C,Y,pe),C.onBeforeCompile(pe,T),at=te.acquireProgram(pe,Ee),Le.set(Ee,at),G.uniforms=pe.uniforms;let Ce=G.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ce.clippingPlanes=Q.uniform),lp(C,pe),G.needsLights=Ux(C),G.lightsStateVersion=Re,G.needsLights&&(Ce.ambientLightColor.value=q.state.ambient,Ce.lightProbe.value=q.state.probe,Ce.sunLights.value=q.state.sun,Ce.sunLightShadows.value=q.state.sunShadow,Ce.directionalLights.value=q.state.directional,Ce.directionalLightShadows.value=q.state.directionalShadow,Ce.spotLights.value=q.state.spot,Ce.spotLightShadows.value=q.state.spotShadow,Ce.rectAreaLights.value=q.state.rectArea,Ce.ltc_1.value=q.state.rectAreaLTC1,Ce.ltc_2.value=q.state.rectAreaLTC2,Ce.pointLights.value=q.state.point,Ce.pointLightShadows.value=q.state.pointShadow,Ce.hemisphereLights.value=q.state.hemi,Ce.sunShadowMatrix.value=q.state.sunShadowMatrix,Ce.sunShadowCascade.value=q.state.sunShadowCascade,Ce.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ce.spotLightMatrix.value=q.state.spotLightMatrix,Ce.spotLightMap.value=q.state.spotLightMap,Ce.pointShadowMatrix.value=q.state.pointShadowMatrix),G.numLightProbeGrids=op(E.state.lightProbeGridArray),G.currentProgram=at,G.uniformsList=null,at}function Lx(C,O,Y,G,q){let ye=ze.get(C),Re=ye.currentProgram.id+","+G+","+q,pe=ye.programVariants.get(Re);return pe===void 0?(pe=Po(C,O,Y),ye.programVariants.set(Re,pe)):(ye.currentProgram=pe,ye.uniformsList=null,ye.outputColorSpace=G,ye.toneMapping=q),pe}function ap(C){if(C.uniformsList===null){let O=C.currentProgram.getUniforms();C.uniformsList=no.seqWithValue(O.seq,C.uniforms)}return C.uniformsList}function lp(C,O){let Y=ze.get(C);Y.outputColorSpace=O.outputColorSpace,Y.batching=O.batching,Y.batchingColor=O.batchingColor,Y.instancing=O.instancing,Y.instancingColor=O.instancingColor,Y.instancingMorph=O.instancingMorph,Y.skinning=O.skinning,Y.morphTargets=O.morphTargets,Y.morphNormals=O.morphNormals,Y.morphColors=O.morphColors,Y.morphTargetsCount=O.morphTargetsCount,Y.numClippingPlanes=O.numClippingPlanes,Y.numIntersection=O.numClipIntersection,Y.vertexAlphas=O.vertexAlphas,Y.vertexTangents=O.vertexTangents,Y.toneMapping=O.toneMapping}function Dx(C,O,Y,G,q){O.isScene!==!0&&(O=st),We.resetTextureUnits();let ye=O.fog,Re=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?O.environment:null,pe=X===null?T.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:et.workingColorSpace,Ee=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Le=D.get(G.envMap||Re,Ee),Ye=G.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,at=!!Y.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ce=!!Y.morphAttributes.position,lt=!!Y.morphAttributes.normal,jt=!!Y.morphAttributes.color,Pt=Ci;G.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Pt=T.toneMapping);let At=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,dn=At!==void 0?At.length:0,Pe=ze.get(G),En=E.state.lights;if(le===!0&&(Te===!0||C!==V)){let zt=C===V&&G.id===H;Q.setState(G,C,zt)}let dt=!1,Us=!1;G.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==En.state.version||q.isBatchedMesh&&Pe.batching===!1||!q.isBatchedMesh&&Pe.batching===!0||q.isBatchedMesh&&Pe.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Pe.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Pe.instancing===!1||!q.isInstancedMesh&&Pe.instancing===!0||q.isSkinnedMesh&&Pe.skinning===!1||!q.isSkinnedMesh&&Pe.skinning===!0||q.isInstancedMesh&&Pe.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Pe.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Pe.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Pe.instancingMorph===!1&&q.morphTexture!==null||Pe.envMap!==Le||G.fog===!0&&Pe.fog!==ye||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==Q.numPlanes||Pe.numIntersection!==Q.numIntersection)||Pe.vertexAlphas!==Ye||Pe.vertexTangents!==at||Pe.morphTargets!==Ce||Pe.morphNormals!==lt||Pe.morphColors!==jt||Pe.morphTargetsCount!==dn||Pe.numLightProbeGrids!==op(E.state.lightProbeGridArray)?dt=!0:(Pe.outputColorSpace!==pe||Pe.toneMapping!==Pt)&&(Us=!0):(dt=!0,Pe.__version=G.version);let pn=Pe.currentProgram;(dt===!0||Us===!0)&&(pn=Us===!0?Lx(G,O,q,pe,Pt):Po(G,O,q),I&&G.isNodeMaterial&&I.onUpdateProgram(G,pn,Pe));let rl=!1,cs=!1,Fs=!1,ht=pn.getUniforms(),cn=Pe.uniforms;if(xe.useProgram(pn.program)&&(rl=!0,cs=!0,Fs=!0),G.id!==H&&(H=G.id,cs=!0),rl||V!==C){xe.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),ht.setValue(B,"projectionMatrix",C.projectionMatrix),ht.setValue(B,"viewMatrix",C.matrixWorldInverse);let on=ht.map.cameraPosition;on!==void 0&&on.setValue(B,$e.setFromMatrixPosition(C.matrixWorld)),wt.logarithmicDepthBuffer&&ht.setValue(B,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ht.setValue(B,"isOrthographic",C.isOrthographicCamera===!0),V!==C&&(V=C,cs=!0,Fs=!0)}if(Pe.needsLights&&(En.state.sunShadowMap.length>0&&ht.setValue(B,"sunShadowMap",En.state.sunShadowMap,We),En.state.directionalShadowMap.length>0&&ht.setValue(B,"directionalShadowMap",En.state.directionalShadowMap,We),En.state.spotShadowMap.length>0&&ht.setValue(B,"spotShadowMap",En.state.spotShadowMap,We),En.state.pointShadowMap.length>0&&ht.setValue(B,"pointShadowMap",En.state.pointShadowMap,We)),q.isSkinnedMesh){ht.setOptional(B,q,"bindMatrix"),ht.setOptional(B,q,"bindMatrixInverse");let zt=q.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),ht.setValue(B,"boneTexture",zt.boneTexture,We))}q.isBatchedMesh&&(ht.setOptional(B,q,"batchingTexture"),ht.setValue(B,"batchingTexture",q._matricesTexture,We),ht.setOptional(B,q,"batchingIdTexture"),ht.setValue(B,"batchingIdTexture",q._indirectTexture,We),ht.setOptional(B,q,"batchingColorTexture"),q._colorsTexture!==null&&ht.setValue(B,"batchingColorTexture",q._colorsTexture,We));let ai=Y.morphAttributes;if((ai.position!==void 0||ai.normal!==void 0||ai.color!==void 0)&&ee.update(q,Y,pn),(cs||Pe.receiveShadow!==q.receiveShadow)&&(Pe.receiveShadow=q.receiveShadow,ht.setValue(B,"receiveShadow",q.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&O.environment!==null&&(cn.envMapIntensity.value=O.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=s1()),cs){if(ht.setValue(B,"toneMappingExposure",T.toneMappingExposure),Pe.needsLights&&Nx(cn,Fs),ye&&G.fog===!0&&ce.refreshFogUniforms(cn,ye),ce.refreshMaterialUniforms(cn,G,ge,Ae,E.state.transmissionRenderTarget[C.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){let zt=_,on=0;for(let Fi of E.state.lightProbeGridArray)Fi.texture!==null&&(zt.textures[on]=Fi.texture,zt.min[on]=Fi.boundingBox.min,zt.max[on]=Fi.boundingBox.max,zt.resolution[on]=Fi.resolution,on++);for(let Fi in zt)zt[Fi].length=on;cn.probesSH.value=zt.textures,cn.probesMin.value=zt.min,cn.probesMax.value=zt.max,cn.probesResolution.value=zt.resolution}no.upload(B,ap(Pe),cn,We)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(no.upload(B,ap(Pe),cn,We),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ht.setValue(B,"center",q.center),ht.setValue(B,"modelViewMatrix",q.modelViewMatrix),ht.setValue(B,"normalMatrix",q.normalMatrix),ht.setValue(B,"modelMatrix",q.matrixWorld),G.uniformsGroups!==void 0){let zt=G.uniformsGroups;for(let on=0,Fi=zt.length;on<Fi;on++){let hp=zt[on];Fe.update(hp,pn),Fe.bind(hp,pn)}}return pn}function Nx(C,O){C.ambientLightColor.needsUpdate=O,C.lightProbe.needsUpdate=O,C.sunLights.needsUpdate=O,C.sunLightShadows.needsUpdate=O,C.directionalLights.needsUpdate=O,C.directionalLightShadows.needsUpdate=O,C.pointLights.needsUpdate=O,C.pointLightShadows.needsUpdate=O,C.spotLights.needsUpdate=O,C.spotLightShadows.needsUpdate=O,C.rectAreaLights.needsUpdate=O,C.hemisphereLights.needsUpdate=O}function Ux(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(C,O,Y){let G=ze.get(C);G.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),ze.get(C.texture).__webglTexture=O,ze.get(C.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:Y,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,O){let Y=ze.get(C);Y.__webglFramebuffer=O,Y.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(C,O=0,Y=0){X=C,z=O,k=Y;let G=null,q=!1,ye=!1;if(C){let pe=ze.get(C);if(pe.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(B.FRAMEBUFFER,pe.__webglFramebuffer),$.copy(C.viewport),ie.copy(C.scissor),me=C.scissorTest,xe.viewport($),xe.scissor(ie),xe.setScissorTest(me),H=-1;return}else if(pe.__webglFramebuffer===void 0)We.setupRenderTarget(C);else if(pe.__hasExternalTextures)We.rebindTextures(C,ze.get(C.texture).__webglTexture,ze.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Ye=C.depthTexture;if(pe.__boundDepthTexture!==Ye){if(Ye!==null&&ze.has(Ye)&&(C.width!==Ye.image.width||C.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(C)}}let Ee=C.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(ye=!0);let Le=ze.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Le[O])?G=Le[O][Y]:G=Le[O],q=!0):C.samples>0&&We.useMultisampledRTT(C)===!1?G=ze.get(C).__webglMultisampledFramebuffer:Array.isArray(Le)?G=Le[Y]:G=Le,$.copy(C.viewport),ie.copy(C.scissor),me=C.scissorTest}else $.copy(Oe).multiplyScalar(ge).floor(),ie.copy(qe).multiplyScalar(ge).floor(),me=Je;if(Y!==0&&(G=N),xe.bindFramebuffer(B.FRAMEBUFFER,G)&&xe.drawBuffers(C,G),xe.viewport($),xe.scissor(ie),xe.setScissorTest(me),q){let pe=ze.get(C.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,pe.__webglTexture,Y)}else if(ye){let pe=O;for(let Ee=0;Ee<C.textures.length;Ee++){let Le=ze.get(C.textures[Ee]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ee,Le.__webglTexture,Y,pe)}}else if(C!==null&&Y!==0){let pe=ze.get(C.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,pe.__webglTexture,Y)}H=-1};function cp(C){let O=ze.get(C);return(O.__readFormat!==C.format||O.__readType!==C.type)&&(O.__readFormat=C.format,O.__readType=C.type,O.__formatReadable=wt.textureFormatReadable(C.format),O.__typeReadable=wt.textureTypeReadable(C.type)),O}this.readRenderTargetPixels=function(C,O,Y,G,q,ye,Re,pe=0){if(!(C&&C.isWebGLRenderTarget)){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=ze.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Re!==void 0&&(Ee=Ee[Re],Array.isArray(Ee)&&(Ee=Ee[0])),Ee){xe.bindFramebuffer(B.FRAMEBUFFER,Ee);try{let Le=C.textures[pe],Ye=Le.format,at=Le.type;C.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+pe);let Ce=cp(Le);if(Ce.__formatReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ce.__typeReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=C.width-G&&Y>=0&&Y<=C.height-q&&B.readPixels(O,Y,G,q,ae.convert(Ye),ae.convert(at),ye)}finally{let Le=X!==null?ze.get(X).__webglFramebuffer:null;xe.bindFramebuffer(B.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(C,O,Y,G,q,ye,Re,pe=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=ze.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Re!==void 0&&(Ee=Ee[Re],Array.isArray(Ee)&&(Ee=Ee[0])),Ee)if(O>=0&&O<=C.width-G&&Y>=0&&Y<=C.height-q){xe.bindFramebuffer(B.FRAMEBUFFER,Ee);let Le=C.textures[pe],Ye=Le.format,at=Le.type;C.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+pe);let Ce=cp(Le);if(Ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let lt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,lt),B.bufferData(B.PIXEL_PACK_BUFFER,ye.byteLength,B.STREAM_READ),B.readPixels(O,Y,G,q,ae.convert(Ye),ae.convert(at),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let jt=X!==null?ze.get(X).__webglFramebuffer:null;xe.bindFramebuffer(B.FRAMEBUFFER,jt);let Pt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Wm(B,Pt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,lt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ye),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(lt),B.deleteSync(Pt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,O=null,Y=0){let G=Math.pow(2,-Y),q=Math.floor(C.image.width*G),ye=Math.floor(C.image.height*G),Re=O!==null?O.x:0,pe=O!==null?O.y:0;We.setTexture2D(C,0),B.copyTexSubImage2D(B.TEXTURE_2D,Y,0,0,Re,pe,q,ye),xe.unbindTexture()},this.copyTextureToTexture=function(C,O,Y=null,G=null,q=0,ye=0){let Re,pe,Ee,Le,Ye,at,Ce,lt,jt,Pt=C.isCompressedTexture?C.mipmaps[ye]:C.image;if(Y!==null)Re=Y.max.x-Y.min.x,pe=Y.max.y-Y.min.y,Ee=Y.isBox3?Y.max.z-Y.min.z:1,Le=Y.min.x,Ye=Y.min.y,at=Y.isBox3?Y.min.z:0;else{let ht=Math.pow(2,-q);Re=Math.floor(Pt.width*ht),pe=Math.floor(Pt.height*ht),C.isDataArrayTexture?Ee=Pt.depth:C.isData3DTexture?Ee=Math.floor(Pt.depth*ht):Ee=1,Le=0,Ye=0,at=0}G!==null?(Ce=G.x,lt=G.y,jt=G.z):(Ce=0,lt=0,jt=0);let At=ae.convert(O.format),dn=ae.convert(O.type),Pe;O.isData3DTexture?(We.setTexture3D(O,0),Pe=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(We.setTexture2DArray(O,0),Pe=B.TEXTURE_2D_ARRAY):(We.setTexture2D(O,0),Pe=B.TEXTURE_2D),xe.activeTexture(B.TEXTURE0),xe.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),xe.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),xe.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);let En=xe.getParameter(B.UNPACK_ROW_LENGTH),dt=xe.getParameter(B.UNPACK_IMAGE_HEIGHT),Us=xe.getParameter(B.UNPACK_SKIP_PIXELS),pn=xe.getParameter(B.UNPACK_SKIP_ROWS),rl=xe.getParameter(B.UNPACK_SKIP_IMAGES);xe.pixelStorei(B.UNPACK_ROW_LENGTH,Pt.width),xe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Pt.height),xe.pixelStorei(B.UNPACK_SKIP_PIXELS,Le),xe.pixelStorei(B.UNPACK_SKIP_ROWS,Ye),xe.pixelStorei(B.UNPACK_SKIP_IMAGES,at);let cs=C.isDataArrayTexture||C.isData3DTexture,Fs=O.isDataArrayTexture||O.isData3DTexture;if(C.isDepthTexture){let ht=ze.get(C),cn=ze.get(O),ai=ze.get(ht.__renderTarget),zt=ze.get(cn.__renderTarget);xe.bindFramebuffer(B.READ_FRAMEBUFFER,ai.__webglFramebuffer),xe.bindFramebuffer(B.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let on=0;on<Ee;on++)cs&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ze.get(C).__webglTexture,q,at+on),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ze.get(O).__webglTexture,ye,jt+on)),B.blitFramebuffer(Le,Ye,Le+Re,Ye+pe,Ce,lt,Ce+Re,lt+pe,B.DEPTH_BUFFER_BIT,B.NEAREST);xe.bindFramebuffer(B.READ_FRAMEBUFFER,null),xe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(q!==0||C.isRenderTargetTexture||ze.has(C)){let ht=ze.get(C),cn=ze.get(O);xe.bindFramebuffer(B.READ_FRAMEBUFFER,L),xe.bindFramebuffer(B.DRAW_FRAMEBUFFER,U);for(let ai=0;ai<Ee;ai++)cs?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ht.__webglTexture,q,at+ai):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ht.__webglTexture,q),Fs?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,cn.__webglTexture,ye,jt+ai):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,cn.__webglTexture,ye),q!==0?B.blitFramebuffer(Le,Ye,Le+Re,Ye+pe,Ce,lt,Ce+Re,lt+pe,B.COLOR_BUFFER_BIT,B.NEAREST):Fs?B.copyTexSubImage3D(Pe,ye,Ce,lt,jt+ai,Le,Ye,Re,pe):B.copyTexSubImage2D(Pe,ye,Ce,lt,Le,Ye,Re,pe);xe.bindFramebuffer(B.READ_FRAMEBUFFER,null),xe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Fs?C.isDataTexture||C.isData3DTexture?B.texSubImage3D(Pe,ye,Ce,lt,jt,Re,pe,Ee,At,dn,Pt.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(Pe,ye,Ce,lt,jt,Re,pe,Ee,At,Pt.data):B.texSubImage3D(Pe,ye,Ce,lt,jt,Re,pe,Ee,At,dn,Pt):C.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ye,Ce,lt,Re,pe,At,dn,Pt.data):C.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ye,Ce,lt,Pt.width,Pt.height,At,Pt.data):B.texSubImage2D(B.TEXTURE_2D,ye,Ce,lt,Re,pe,At,dn,Pt);xe.pixelStorei(B.UNPACK_ROW_LENGTH,En),xe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,dt),xe.pixelStorei(B.UNPACK_SKIP_PIXELS,Us),xe.pixelStorei(B.UNPACK_SKIP_ROWS,pn),xe.pixelStorei(B.UNPACK_SKIP_IMAGES,rl),ye===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&B.generateMipmap(Pe),xe.unbindTexture()},this.initRenderTarget=function(C){ze.get(C).__webglFramebuffer===void 0&&We.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?We.setTextureCube(C,0):C.isData3DTexture?We.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?We.setTexture2DArray(C,0):We.setTexture2D(C,0),xe.unbindTexture()},this.resetState=function(){z=0,k=0,X=null,xe.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}};var Lg={type:"change"},zf={type:"start"},Ng={type:"end"},rh=new ii,Dg=new Qt,r1=Math.cos(70*to.DEG2RAD),sn=new P,Bn=2*Math.PI,gt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Bf=1e-6,oh=class extends Sa{constructor(e,t=null){super(e,t),this.state=gt.NONE,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ss.ROTATE,MIDDLE:Ss.DOLLY,RIGHT:Ss.PAN},this.touches={ONE:Es.ROTATE,TWO:Es.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new yn,this._lastTargetPosition=new P,this._quat=new yn().setFromUnitVectors(e.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ms,this._sphericalDelta=new Ms,this._scale=1,this._panOffset=new P,this._rotateStart=new J,this._rotateEnd=new J,this._rotateDelta=new J,this._panStart=new J,this._panEnd=new J,this._panDelta=new J,this._dollyStart=new J,this._dollyEnd=new J,this._dollyDelta=new J,this._dollyDirection=new P,this._mouse=new J,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=a1.bind(this),this._onPointerDown=o1.bind(this),this._onPointerUp=l1.bind(this),this._onContextMenu=m1.bind(this),this._onMouseWheel=u1.bind(this),this._onKeyDown=f1.bind(this),this._onTouchStart=d1.bind(this),this._onTouchMove=p1.bind(this),this._onMouseDown=c1.bind(this),this._onMouseMove=h1.bind(this),this._interceptControlDown=g1.bind(this),this._interceptControlUp=x1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=gt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Lg),this.update(),this.state=gt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;sn.copy(t).sub(this.target),sn.applyQuaternion(this._quat),this._spherical.setFromVector3(sn),this.autoRotate&&this.state===gt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=Bn:n>Math.PI&&(n-=Bn),i<-Math.PI?i+=Bn:i>Math.PI&&(i-=Bn),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(sn.setFromSpherical(this._spherical),sn.applyQuaternion(this._quatInverse),t.copy(this.target).add(sn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=sn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new P(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new P(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=sn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(rh.origin.copy(this.object.position),rh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(rh.direction))<r1?this.object.lookAt(this.target):(Dg.setFromNormalAndCoplanarPoint(this.object.up,this.target),rh.intersectPlane(Dg,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Bf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Bf||this._lastTargetPosition.distanceToSquared(this.target)>Bf?(this.dispatchEvent(Lg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Bn/60*this.autoRotateSpeed*e:Bn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){sn.setFromMatrixColumn(t,0),sn.multiplyScalar(-e),this._panOffset.add(sn)}_panUp(e,t){this.screenSpacePanning===!0?sn.setFromMatrixColumn(t,1):(sn.setFromMatrixColumn(t,0),sn.crossVectors(this.object.up,sn)),sn.multiplyScalar(e),this._panOffset.add(sn)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;sn.copy(i).sub(this.target);let r=sn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=i/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Bn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Bn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Bn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Bn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new J,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function o1(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function a1(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function l1(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ng),this.state=gt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function c1(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ss.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=gt.DOLLY;break;case Ss.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=gt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=gt.ROTATE}break;case Ss.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=gt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=gt.PAN}break;default:this.state=gt.NONE}this.state!==gt.NONE&&this.dispatchEvent(zf)}function h1(s){switch(this.state){case gt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case gt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case gt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function u1(s){this.enabled===!1||this.enableZoom===!1||this.state!==gt.NONE||(s.preventDefault(),this.dispatchEvent(zf),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Ng))}function f1(s){this.enabled!==!1&&this._handleKeyDown(s)}function d1(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Es.ROTATE:if(this.enableRotate===!1){this.state=gt.NONE;break}this._handleTouchStartRotate(s),this.state=gt.TOUCH_ROTATE;break;case Es.PAN:if(this.enablePan===!1){this.state=gt.NONE;break}this._handleTouchStartPan(s),this.state=gt.TOUCH_PAN;break;default:this.state=gt.NONE}break;case 2:switch(this.touches.TWO){case Es.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=gt.TOUCH_DOLLY_PAN;break;case Es.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=gt.TOUCH_DOLLY_ROTATE;break;default:this.state=gt.NONE}break;default:this.state=gt.NONE}this.state!==gt.NONE&&this.dispatchEvent(zf)}function p1(s){switch(this._trackPointer(s),this.state){case gt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case gt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case gt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case gt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=gt.NONE}}function m1(s){this.enabled!==!1&&s.preventDefault()}function g1(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function x1(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var ah=s=>!s||s.lumiere===100&&s.contraste===100&&s.couleur===100?"":`brightness(${s.lumiere}%) contrast(${s.contraste}%) saturate(${s.couleur}%)`;var lh=2.1,Ba={bas:1,haut:2.2};function Fg(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new mt;l.morphTargetsRelative=a;let c=0;for(let h=0;h<s.length;++h){let u=s[h],f=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=s[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Ug(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let p=Ug(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Ug(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new It(o,t,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){let x=h.getComponent(f,p);a.setComponent(f+u,p,x)}}else o.set(h.array,l);l+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function Hf(s,e){if(e===pf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===eo||e===Da){let t=s.getIndex();if(t===null){let r=[],o=s.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===eo)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function Og(s){let e=new Map,t=new Map,n=s.clone();return Bg(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Bg(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)Bg(s.children[n],e.children[n],t)}var ch=class extends Ai{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Yf(t)}),this.register(function(t){return new $f(t)}),this.register(function(t){return new Zf(t)}),this.register(function(t){return new sd(t)}),this.register(function(t){return new rd(t)}),this.register(function(t){return new od(t)}),this.register(function(t){return new Kf(t)}),this.register(function(t){return new Jf(t)}),this.register(function(t){return new Qf(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new Xf(t)}),this.register(function(t){return new td(t)}),this.register(function(t){return new jf(t)}),this.register(function(t){return new id(t)}),this.register(function(t){return new nd(t)}),this.register(function(t){return new Wf(t)}),this.register(function(t){return new hh(t,nt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new hh(t,nt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new ad(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=ns.extractUrlBase(e);o=ns.resolveURL(c,this.path)}else o=ns.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Xr(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Gg){try{o[nt.KHR_BINARY_GLTF]=new ld(e)}catch(u){i&&i(u);return}r=JSON.parse(o[nt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new md(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case nt.KHR_MATERIALS_UNLIT:o[u]=new qf;break;case nt.KHR_DRACO_MESH_COMPRESSION:o[u]=new cd(r,this.dracoLoader);break;case nt.KHR_TEXTURE_TRANSFORM:o[u]=new hd;break;case nt.KHR_MESH_QUANTIZATION:o[u]=new ud;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function v1(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function Vt(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var nt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Wf=class{constructor(e){this.parser=e,this.name=nt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Ie(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Rn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Js(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new js(h),c.distance=u;break;case"spot":c=new ba(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Li(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},qf=class{constructor(){this.name=nt.KHR_MATERIALS_UNLIT}getMaterialType(){return ln}extendParams(e,t,n){let i=[];e.color=new Ie(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Rn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Ut))}return Promise.all(i)}},Xf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Yf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Pn:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new J(r,r)}return Promise.all(i)}},$f=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Pn:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},Zf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Pn:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},jf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Pn:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},Kf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Pn:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new Ie(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Rn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ut)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},Jf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Pn:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},Qf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Pn:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ie().setRGB(r[0],r[1],r[2],Rn),Promise.all(i)}},ed=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IOR}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Pn:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},td=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Pn:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ie().setRGB(r[0],r[1],r[2],Rn),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ut)),Promise.all(i)}},nd=class{constructor(e){this.parser=e,this.name=nt.EXT_MATERIALS_BUMP}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Pn:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},id=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Pn:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},sd=class{constructor(e){this.parser=e,this.name=nt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},rd=class{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},od=class{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},hh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}},ad=class{constructor(e){this.name=nt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==ri.TRIANGLES&&c.mode!==ri.TRIANGLE_STRIP&&c.mode!==ri.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let p of u){let x=new we,m=new P,g=new yn,v=new P(1,1,1),b=new Qo(p.geometry,p.material,f);for(let M=0;M<f;M++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,M),l.SCALE&&v.fromBufferAttribute(l.SCALE,M),b.setMatrixAt(M,x.compose(m,g,v));let _=null;for(let M in l)if(M==="_COLOR_0"){let E=l[M];b.instanceColor=new Yi(E.array,E.itemSize,E.normalized)}else if(M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"){if(_===null){let y=b.geometry;_=new mt,_.name=y.name;for(let S in y.attributes)_.setAttribute(S,y.attributes[S]);for(let S in y.morphAttributes)_.morphAttributes[S]=y.morphAttributes[S];y.index!==null&&_.setIndex(y.index),_.morphTargetsRelative=y.morphTargetsRelative;for(let S of y.groups)_.addGroup(S.start,S.count,S.materialIndex);y.boundingBox!==null&&(_.boundingBox=y.boundingBox.clone()),y.boundingSphere!==null&&(_.boundingSphere=y.boundingSphere.clone()),_.drawRange.start=y.drawRange.start,_.drawRange.count=y.drawRange.count,_.userData=Object.assign({},y.userData),b.geometry=_}let E=l[M];_.setAttribute(M,new Yi(E.array,E.itemSize,E.normalized))}Ot.prototype.copy.call(b,p),this.parser.assignFinalMaterial(b),d.push(b)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Gg="glTF",za=12,zg={JSON:1313821514,BIN:5130562},ld=class{constructor(e){this.name=nt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,za),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Gg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-za,r=new DataView(e,za),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===zg.JSON){let c=new Uint8Array(e,za+o,a);this.content=n.decode(c)}else if(l===zg.BIN){let c=za+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},cd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=nt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=dd[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=dd[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=oo[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(let p in d.attributes){let x=d.attributes[p],m=l[p];m!==void 0&&(x.normalized=m)}u(d)},a,c,Rn,f)})})}},hd=class{constructor(){this.name=nt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},ud=class{constructor(){this.name=nt.KHR_MESH_QUANTIZATION}},uh=class extends wi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,u=(n-t)/h,f=u*u,d=f*u,p=e*c,x=p-c,m=-2*d+3*f,g=d-f,v=1-m,b=g-f+u;for(let _=0;_!==a;_++){let M=o[x+_+a],E=o[x+_+l]*h,y=o[p+_+a],S=o[p+_]*h;r[_]=v*M+b*E+m*y+g*S}return r}},y1=new yn,fd=class extends uh{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return y1.fromArray(r).normalize().toArray(r),r}},ri={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},oo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Hg={9728:Yt,9729:Lt,9984:mc,9985:Jr,9986:nr,9987:_n},kg={33071:ei,33648:Lr,10497:wn},kf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},dd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},As={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},_1={CUBICSPLINE:void 0,LINEAR:Ws,STEP:Gs},Vf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function b1(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new kt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:qn})),s.DefaultMaterial}function or(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Li(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function M1(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(f)}if(i){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function S1(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function E1(s){let e,t=s.extensions&&s.extensions[nt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Gf(t.attributes):e=s.indices+":"+Gf(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Gf(s.targets[n]);return e}function Gf(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function pd(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function T1(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var w1=new we,md=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new v1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?(this.textureLoader=new ya(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ma(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Xr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return or(r,a,i),Li(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[nt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(ns.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=kf[i.type],a=oo[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new It(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=kf[i.type],c=oo[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,x,m;if(d&&d!==u){let g=Math.floor(f/d),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count,b=t.cache.get(v);b||(x=new c(a,g*d,i.count*d/h),b=new zr(x,d/h),t.cache.add(v,b)),m=new Hr(b,l,f%d/h,p)}else a===null?x=new c(i.count*l):x=new c(a,f,i.count*l),m=new It(x,l,p);if(i.sparse!==void 0){let g=kf.SCALAR,v=oo[i.sparse.indices.componentType],b=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,M=new v(o[1],b,i.sparse.count*g),E=new c(o[2],_,i.sparse.count*l);a!==null&&(m=new It(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let y=0,S=M.length;y<S;y++){let w=M[y];if(m.setX(w,E[y*l]),l>=2&&m.setY(w,E[y*l+1]),l>=3&&m.setZ(w,E[y*l+2]),l>=4&&m.setW(w,E[y*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=Hg[f.magFilter]||Lt,h.minFilter=Hg[f.minFilter]||_n,h.wrapS=kg[f.wrapS]||wn,h.wrapT=kg[f.wrapT]||wn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Yt&&h.minFilter!==Lt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(f){return new Promise(function(d,p){t.parse(f,d,p)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(f){c=!0;let d=new Blob([f],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(f){return new Promise(function(d,p){let x=d;t.isImageBitmapLoader===!0&&(x=function(m){let g=new Dt(m);g.needsUpdate=!0,d(g)}),t.load(ns.resolveURL(f,r.path),x,void 0,p)})})}let u=h.then(function(f){return c===!0&&a.revokeObjectURL(l),Li(f,o),f.userData.mimeType=o.mimeType||T1(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[nt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[nt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[nt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Vr,Un.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new gs,Un.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return kt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[nt.KHR_MATERIALS_UNLIT]){let u=i[nt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Ie(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Rn),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Ut)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Bt);let h=r.alphaMode||Vf.OPAQUE;if(h===Vf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Vf.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==ln&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new J(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==ln&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==ln){let u=r.emissiveFactor;a.emissive=new Ie().setRGB(u[0],u[1],u[2],Rn)}return r.emissiveTexture!==void 0&&o!==ln&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Ut)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Li(u,r),t.associations.set(u,{materials:e}),r.extensions&&or(i,u,r),u})}createUniqueName(e){let t=Rt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[nt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Vg(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=E1(c),u=i[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[nt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Vg(new mt,c,t),c.mode===ri.TRIANGLE_STRIP?f=f.then(d=>Hf(d,Da)):c.mode===ri.TRIANGLE_FAN&&(f=f.then(d=>Hf(d,eo))),i[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?b1(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,p=h.length;d<p;d++){let x=h[d],m=o[d],g,v=c[d];if(m.mode===ri.TRIANGLES||m.mode===ri.TRIANGLE_STRIP||m.mode===ri.TRIANGLE_FAN||m.mode===void 0){let b=r.isSkinnedMesh===!0,_=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");b&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=b&&_?new Ko(x,v):new Xe(x,v),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===ri.LINES)g=new xs(x,v);else if(m.mode===ri.LINE_STRIP)g=new Si(x,v);else if(m.mode===ri.LINE_LOOP)g=new Ei(x,v);else if(m.mode===ri.POINTS)g=new vs(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&S1(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Li(g,r),m.extensions&&or(i,g,m),t.assignFinalMaterial(g),u.push(g)}for(let d=0,p=u.length;d<p;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&or(i,u[0],r),u[0];let f=new pt;r.extensions&&or(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Xt(to.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Ks(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Li(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new we;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Jo(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){let d=i.channels[u],p=i.samplers[d.sampler],x=d.target,m=x.node,g=i.parameters!==void 0?i.parameters[p.input]:p.input,v=i.parameters!==void 0?i.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",v)),c.push(p),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],p=u[2],x=u[3],m=u[4],g=[];for(let b=0,_=f.length;b<_;b++){let M=f[b],E=d[b],y=p[b],S=x[b],w=m[b];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let T=n._createAnimationTracks(M,E,y,S,w);if(T)for(let R=0;R<T.length;R++)g.push(T[R])}let v=new va(r,void 0,g);return Li(v,i),v})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,w1)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);if(h.userData.pivot!==void 0&&u.length>0){let d=h.userData.pivot,p=u[0];h.pivot=new P().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new kr:c.length>1?h=new pt:c.length===1?h=c[0]:h=new Ot,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Li(h,r),r.extensions&&or(n,h,r),r.matrix!==void 0){let u=new we;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new pt;n.name&&(r.name=i.createUniqueName(n.name)),Li(r,n),n.extensions&&or(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++){let f=l[h];f.parent!==null?r.add(Og(f)):r.add(f)}let c=h=>{let u=new Map;for(let[f,d]of i.associations)(f instanceof Un||f instanceof Dt)&&u.set(f,d);return h.traverse(f=>{let d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}As[r.path]===As.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let h;switch(As[r.path]){case As.weights:h=Qi;break;case As.rotation:h=es;break;case As.translation:case As.scale:h=bs;break;default:n.itemSize===1?h=Qi:h=bs;break}let u=i.interpolation!==void 0?_1[i.interpolation]:Ws,f=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let x=new h(l[d]+"."+As[r.path],t.array,f,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=pd(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof es?fd:uh;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function A1(s,e,t){let n=e.attributes,i=new Ke;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),a.normalized){let h=pd(oo[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new P,l=new P;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let x=pd(oo[f.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new Jt;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Vg(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=dd[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return et.workingColorSpace!==Rn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${et.workingColorSpace}" not supported.`),Li(s,e),A1(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?M1(s,e.targets,t):s})}var ao=Math.pow(2,-24),Ha=Symbol("SKIP_GENERATION"),fh={strategy:0,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[Ha]:!1};function Ct(s,e,t){return t.min.x=e[s],t.min.y=e[s+1],t.min.z=e[s+2],t.max.x=e[s+3],t.max.y=e[s+4],t.max.z=e[s+5],t}function ka(s){let e=-1,t=-1/0;for(let n=0;n<3;n++){let i=s[n+3]-s[n];i>t&&(t=i,e=n)}return e}function gd(s,e,t){for(let n=0;n<3;n++){let i=e[s+2*n],r=e[s+2*n+1],o=i-r,a=i+r;o<t[n]&&(t[n]=o),a>t[n+3]&&(t[n+3]=a)}}function dh(s){let e=s[3]-s[0],t=s[4]-s[1],n=s[5]-s[2];return 2*(e*t+t*n+n*e)}function ct(s,e){return e[s+15]===65535}function bt(s,e){return e[s+6]}function Tt(s,e){return e[s+14]}function xt(s){return s+8}function vt(s,e){let t=e[s+6];return s+t*8}function lo(s,e){return e[s+7]}function ph(s,e,t,n,i){let r=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,h=-1/0,u=1/0,f=1/0,d=1/0,p=-1/0,x=-1/0,m=-1/0,g=s.offset||0;for(let v=(e-g)*6,b=(e+t-g)*6;v<b;v+=6){let _=s[v+0],M=s[v+1],E=_-M,y=_+M;E<r&&(r=E),y>l&&(l=y),_<u&&(u=_),_>p&&(p=_);let S=s[v+2],w=s[v+3],T=S-w,R=S+w;T<o&&(o=T),R>c&&(c=R),S<f&&(f=S),S>x&&(x=S);let I=s[v+4],N=s[v+5],L=I-N,U=I+N;L<a&&(a=L),U>h&&(h=U),I<d&&(d=I),I>m&&(m=I)}n[0]=r,n[1]=o,n[2]=a,n[3]=l,n[4]=c,n[5]=h,i[0]=u,i[1]=f,i[2]=d,i[3]=p,i[4]=x,i[5]=m}var Ni=8,vd=8,xd=new Int32Array(Ni),Di=new Float32Array(Ni*6),co=new Float32Array(Ni*6),mi=new Float32Array(6),mh=new Float32Array(6),Rs=new Int32Array(vd),qg=new Float32Array(vd*6);function P1(s,e,t,n){for(let i=0;i<3;i++){let r=e[s+2*i],o=e[s+2*i+1],a=r-o,l=r+o;a<t[n+i]&&(t[n+i]=a),l>t[n+i+3]&&(t[n+i+3]=l)}}function Xg(s,e){let t=s[e+3]-s[e],n=s[e+4]-s[e+1],i=s[e+5]-s[e+2];return 2*(t*n+n*i+i*t)}function Yg(s,e,t,n,i,r){let o=-1,a=0;if(r===0)o=ka(e),o!==-1&&(a=(e[o]+e[o+3])/2);else if(r===1)o=ka(s),o!==-1&&(a=I1(t,n,i,o));else if(r===2){let l=dh(s),c=1.25*i,h=t.offset||0,u=(n-h)*6,f=(n+i-h)*6;for(let d=0;d<3;d++){let p=e[d],g=(e[d+3]-p)/Ni;if(i<vd){for(let v=0;v<i;v++){let b=u+v*6,_=t[b+2*d],M=v;for(;M>0&&t[Rs[M-1]+2*d]>_;)Rs[M]=Rs[M-1],M--;Rs[M]=b}for(let v=0;v<3;v++)mi[v]=1/0,mi[v+3]=-1/0,mh[v]=1/0,mh[v+3]=-1/0;for(let v=i-1;v>=0;v--)gd(Rs[v],t,mh),qg.set(mh,v*6);for(let v=0;v<i-1;v++){gd(Rs[v],t,mi);let b=t[Rs[v+1]+2*d];if(t[Rs[v]+2*d]===b)continue;let _=v+1,M=i-_,E=dh(mi)/l,y=Xg(qg,_*6)/l,S=1+1.25*(E*_+y*M);S<c&&(o=d,c=S,a=b)}}else{for(let _=0;_<Ni;_++){xd[_]=0;for(let M=0;M<3;M++)Di[_*6+M]=1/0,Di[_*6+M+3]=-1/0}for(let _=u;_<f;_+=6){let y=~~((t[_+2*d]-p)/g);y>=Ni&&(y=Ni-1),xd[y]++,P1(_,t,Di,y*6)}let v=(Ni-1)*6;for(let _=0;_<6;_++)co[v+_]=Di[v+_];for(let _=Ni-2;_>=0;_--){let M=_*6,E=M+6;for(let y=0;y<3;y++)co[M+y]=Math.min(Di[M+y],co[E+y]),co[M+y+3]=Math.max(Di[M+y+3],co[E+y+3])}let b=0;for(let _=0;_<Ni-1;_++){let M=_*6,E=xd[_];if(E!==0)for(let R=0;R<3;R++)b===0?(mi[R]=Di[M+R],mi[R+3]=Di[M+R+3]):(mi[R]=Math.min(mi[R],Di[M+R]),mi[R+3]=Math.max(mi[R+3],Di[M+R+3]));b+=E;let y=0,S=0;b!==0&&(y=dh(mi)/l);let w=i-b;w!==0&&(S=Xg(co,M+6)/l);let T=1+1.25*(y*b+S*w);T<c&&(o=d,c=T,a=p+g+_*g)}}}}else typeof r=="function"?{axis:o,pos:a}=r(s,e,t,n,i,t.offset):console.warn(`BVH: Invalid build strategy value ${r} used.`);return{axis:o,pos:a}}function I1(s,e,t,n){let i=0,r=s.offset;for(let o=e,a=e+t;o<a;o++)i+=s[(o-r)*6+n*2];return i/t}function $g(s,e,t,n,i,r){let o=n,a=n+i-1,l=r.pos,c=r.axis*2,h=t.offset||0;for(;;){for(;o<=a&&t[(o-h)*6+c]<l;)o++;for(;o<=a&&t[(a-h)*6+c]>=l;)a--;if(o<a){for(let u=0;u<e;u++){let f=s[o*e+u];s[o*e+u]=s[a*e+u],s[a*e+u]=f}for(let u=0;u<6;u++){let f=o-h,d=a-h,p=t[f*6+u];t[f*6+u]=t[d*6+u],t[d*6+u]=p}o++,a--}else return o}}var L1=Math.pow(2,32),ho=new Float32Array(6),gh=new Float32Array(6);function D1(s,e,t,n,i,r){let{maxDepth:o,verbose:a,targetLeafSize:l,_strictLeafSize:c=1/0,strategy:h,onProgress:u,useSharedArrayBuffer:f=!1}=i,d=s.primitiveBuffer,p=s.primitiveBufferStride,x=f?SharedArrayBuffer:ArrayBuffer,m=new x(32*Math.max(1,2*Math.ceil(n)-1)),g=new Float32Array(m),v=new Uint32Array(m),b=new Uint16Array(m),_=0,M=!1;return ph(e,t,n,ho,gh),S(t,n,0),m.slice(0,_*32);function E(w){u&&u((w-r.offset)/r.count)}function y(w,T,R){let I=w*2;v[w+6]=T,b[I+14]=R,b[I+15]=65535,E(T+R)}function S(w,T,R){let I=_++,N=I*8;g.set(ho,N),!M&&R>=o&&(M=!0,a&&console.warn(`BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`));let L=T>c;if(T<=l&&!L||R>=o){y(N,w,T);return}let U=Yg(ho,gh,e,w,T,h),z=U.axis===-1?-1:$g(d,p,e,w,T,U);if(U.axis===-1||z===w||z===w+T){if(!L){y(N,w,T);return}U.axis=Math.max(0,ka(ho)),z=w+Math.max(1,Math.floor(T/2))}v[N+7]=U.axis;let k=z-w;ph(e,w,k,ho,gh),S(w,k,R+1);let X=_-I;if(X>L1)throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");v[N+6]=X;let H=T-k;ph(e,z,H,ho,gh),S(z,H,R+1)}}function Zg(s,e){let t=s.getRootRanges(e.range),n=t[0],i=t[t.length-1],r={offset:n.offset,count:i.offset+i.count-n.offset},o=new Float32Array(6*r.count);o.offset=r.offset,s.computePrimitiveBounds(r.offset,r.count,o),s._roots=t.map(a=>D1(s,o,a.offset,a.count,e,r))}var Cs=class{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){let e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}};var yd=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let e=[],t=null;this.setBuffer=n=>{t&&e.push(t),t=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{t=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,e.length!==0&&this.setBuffer(e.pop())}}},rt=new yd;var Ps,fo,uo=[],xh=new Cs(()=>new Ke);function jg(s,e,t,n,i,r){Ps=xh.getPrimitive(),fo=xh.getPrimitive(),uo.push(Ps,fo),rt.setBuffer(s._roots[e]);let o=_d(0,s.geometry,t,n,i,r);rt.clearBuffer(),xh.releasePrimitive(Ps),xh.releasePrimitive(fo),uo.pop(),uo.pop();let a=uo.length;return a>0&&(fo=uo[a-1],Ps=uo[a-2]),o}function _d(s,e,t,n,i=null,r=0,o=0){let{float32Array:a,uint16Array:l,uint32Array:c}=rt,h=s*2;if(ct(h,l)){let f=bt(s,c),d=Tt(h,l);return Ct(s,a,Ps),n(f,d,!1,o,r+s/8,Ps)}else{let T=function(I){let{uint16Array:N,uint32Array:L}=rt,U=I*2;for(;!ct(U,N);)I=xt(I),U=I*2;return bt(I,L)},R=function(I){let{uint16Array:N,uint32Array:L}=rt,U=I*2;for(;!ct(U,N);)I=vt(I,L),U=I*2;return bt(I,L)+Tt(U,N)},f=xt(s),d=vt(s,c),p=f,x=d,m,g,v,b;if(i&&(v=Ps,b=fo,Ct(p,a,v),Ct(x,a,b),m=i(v),g=i(b),g<m)){p=d,x=f;let I=m;m=g,g=I,v=b}v||(v=Ps,Ct(p,a,v));let _=ct(p*2,l),M=t(v,_,m,o+1,r+p/8),E;if(M===2){let I=T(p),L=R(p)-I;E=n(I,L,!0,o+1,r+p/8,v)}else E=M&&_d(p,e,t,n,i,r,o+1);if(E)return!0;b=fo,Ct(x,a,b);let y=ct(x*2,l),S=t(b,y,g,o+1,r+x/8),w;if(S===2){let I=T(x),L=R(x)-I;w=n(I,L,!0,o+1,r+x/8,b)}else w=S&&_d(x,e,t,n,i,r,o+1);return!!w}}var Va=new rt.constructor,vh=new rt.constructor,Is=new Cs(()=>new Ke),po=new Ke,mo=new Ke,Md=new Ke,Sd=new Ke,Ed=!1;function Kg(s,e,t,n){if(Ed)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");Ed=!0;let i=s._roots,r=e._roots,o,a=0,l=0,c=new we().copy(t).invert();for(let h=0,u=i.length;h<u;h++){Va.setBuffer(i[h]),l=0;let f=Is.getPrimitive();Ct(0,Va.float32Array,f),f.applyMatrix4(c);for(let d=0,p=r.length;d<p&&(vh.setBuffer(r[d]),o=gi(0,0,t,c,n,a,l,0,0,f),vh.clearBuffer(),l+=r[d].byteLength/32,!o);d++);if(Is.releasePrimitive(f),Va.clearBuffer(),a+=i[h].byteLength/32,o)break}return Ed=!1,o}function gi(s,e,t,n,i,r=0,o=0,a=0,l=0,c=null,h=!1){let u,f;h?(u=vh,f=Va):(u=Va,f=vh);let d=u.float32Array,p=u.uint32Array,x=u.uint16Array,m=f.float32Array,g=f.uint32Array,v=f.uint16Array,b=s*2,_=e*2,M=ct(b,x),E=ct(_,v),y=!1;if(E&&M)h?y=i(bt(e,g),Tt(e*2,v),bt(s,p),Tt(s*2,x),l,o+e/8,a,r+s/8):y=i(bt(s,p),Tt(s*2,x),bt(e,g),Tt(e*2,v),a,r+s/8,l,o+e/8);else if(E){let S=Is.getPrimitive();Ct(e,m,S),S.applyMatrix4(t);let w=xt(s),T=vt(s,p);Ct(w,d,po),Ct(T,d,mo);let R=S.intersectsBox(po),I=S.intersectsBox(mo);y=R&&gi(e,w,n,t,i,o,r,l,a+1,S,!h)||I&&gi(e,T,n,t,i,o,r,l,a+1,S,!h),Is.releasePrimitive(S)}else{let S=xt(e),w=vt(e,g);Ct(S,m,Md),Ct(w,m,Sd);let T=c.intersectsBox(Md),R=c.intersectsBox(Sd);if(T&&R)y=gi(s,S,t,n,i,r,o,a,l+1,c,h)||gi(s,w,t,n,i,r,o,a,l+1,c,h);else if(T)if(M)y=gi(s,S,t,n,i,r,o,a,l+1,c,h);else{let I=Is.getPrimitive();I.copy(Md).applyMatrix4(t);let N=xt(s),L=vt(s,p);Ct(N,d,po),Ct(L,d,mo);let U=I.intersectsBox(po),z=I.intersectsBox(mo);y=U&&gi(S,N,n,t,i,o,r,l,a+1,I,!h)||z&&gi(S,L,n,t,i,o,r,l,a+1,I,!h),Is.releasePrimitive(I)}else if(R)if(M)y=gi(s,w,t,n,i,r,o,a,l+1,c,h);else{let I=Is.getPrimitive();I.copy(Sd).applyMatrix4(t);let N=xt(s),L=vt(s,p);Ct(N,d,po),Ct(L,d,mo);let U=I.intersectsBox(po),z=I.intersectsBox(mo);y=U&&gi(w,N,n,t,i,o,r,l,a+1,I,!h)||z&&gi(w,L,n,t,i,o,r,l,a+1,I,!h),Is.releasePrimitive(I)}}return y}var yh=new class{constructor(){let s=null,e=null,t=null,n=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(r,o)=>{if(n)throw new Error("BVHTraversalHelper: cannot call setBVH during an active traversal.");this.root=o,this.buffer=s=r._roots[o],this.uint16Array=t=new Uint16Array(s),this.uint32Array=e=new Uint32Array(s)},this.reset=()=>{this.root=null,this.buffer=s=null,this.uint16Array=t=null,this.uint32Array=e=null},this.getRangeStart=r=>{let o=r*2;for(;!ct(o,t);)r=xt(r),o=r*2;return bt(r,e)},this.getRangeEnd=r=>{let o=r*2;for(;!ct(o,t);)r=vt(r,e),o=r*2;return bt(r,e)+Tt(o,t)};let i=(r,o,a)=>{let l=o*2,c=ct(l,t);if(!r(a,c,o)&&!c){let u=xt(o),f=vt(o,e);i(r,u,a+1),i(r,f,a+1)}};this.traverseBuffer=r=>{if(n)throw new Error("BVHTraversalHelper: cannot start a traversal during an active traversal.");n=!0;try{i(r,0,0)}finally{n=!1}},this.traverse=r=>{this.traverseBuffer((o,a,l)=>{if(a){let c=l*2,h=e[l+6],u=t[c+14];return r(o,a,new Float32Array(s,l*4,6),h,u)}else{let c=lo(l,e);return r(o,a,new Float32Array(s,l*4,6),c)}})}}};var Jg="0.10.1";var Qg=new Ke,go=new Float32Array(6);typeof window<"u"&&(window.__THREE_MESH_BVH__?console.warn("three-mesh-bvh: Multiple instances of three-mesh-bvh being imported."):window.__THREE_MESH_BVH__=Jg);var _h=class{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(e){e={...fh,...e},Zg(this,e)}getRootRanges(){throw new Error("BVH: getRootRanges() not implemented")}writePrimitiveBounds(){throw new Error("BVH: writePrimitiveBounds() not implemented")}writePrimitiveRangeBounds(e,t,n,i){let r=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,h=-1/0;for(let u=e,f=e+t;u<f;u++){this.writePrimitiveBounds(u,go,0);let[d,p,x,m,g,v]=go;d<r&&(r=d),m>l&&(l=m),p<o&&(o=p),g>c&&(c=g),x<a&&(a=x),v>h&&(h=v)}return n[i+0]=r,n[i+1]=o,n[i+2]=a,n[i+3]=l,n[i+4]=c,n[i+5]=h,n}computePrimitiveBounds(e,t,n){let i=n.offset||0;for(let r=e,o=e+t;r<o;r++){this.writePrimitiveBounds(r,go,0);let[a,l,c,h,u,f]=go,d=(a+h)/2,p=(l+u)/2,x=(c+f)/2,m=(h-a)/2,g=(u-l)/2,v=(f-c)/2,b=(r-i)*6;n[b+0]=d,n[b+1]=m+(Math.abs(d)+m)*ao,n[b+2]=p,n[b+3]=g+(Math.abs(p)+g)*ao,n[b+4]=x,n[b+5]=v+(Math.abs(x)+v)*ao}return n}shiftPrimitiveOffsets(e){let t=this._indirectBuffer;if(t){if(t.BYTES_PER_ELEMENT===2&&t.some(n=>n+e>=2**16)){let n=t.buffer.constructor;t=new Uint32Array(new n(4*t.length)),t.set(this._indirectBuffer),this._indirectBuffer=t}for(let n=0,i=t.length;n<i;n++)t[n]+=e}else{let n=this._roots;for(let i=0;i<n.length;i++){let r=n[i],o=new Uint32Array(r),a=new Uint16Array(r),l=r.byteLength/32;for(let c=0;c<l;c++){let h=8*c,u=2*h;ct(u,a)&&(o[h+6]+=e)}}}}traverse(e,t=0){yh.setBVH(this,t),yh.traverse(e),yh.reset()}refit(){let e=this._roots;for(let t=0,n=e.length;t<n;t++){let i=e[t],r=new Uint32Array(i),o=new Uint16Array(i),a=new Float32Array(i),l=i.byteLength/32;for(let c=l-1;c>=0;c--){let h=c*8,u=h*2;if(ct(u,o)){let d=bt(h,r),p=Tt(u,o);this.writePrimitiveRangeBounds(d,p,go,0),a.set(go,h)}else{let d=xt(h),p=vt(h,r);for(let x=0;x<3;x++){let m=a[d+x],g=a[d+x+3],v=a[p+x],b=a[p+x+3];a[h+x]=m<v?m:v,a[h+x+3]=g>b?g:b}}}}}getBoundingBox(e){return e.makeEmpty(),this._roots.forEach(n=>{Ct(0,new Float32Array(n),Qg),e.union(Qg)}),e}shapecast(e){let{boundsTraverseOrder:t,intersectsBounds:n,intersectsRange:i,intersectsPrimitive:r,scratchPrimitive:o,iterate:a}=e;if(i&&r){let u=i;i=(f,d,p,x,m)=>u(f,d,p,x,m)?!0:a(f,d,this,r,p,x,o)}else i||(r?i=(u,f,d,p)=>a(u,f,this,r,d,p,o):i=(u,f,d)=>d);let l=!1,c=0,h=this._roots;for(let u=0,f=h.length;u<f;u++){let d=h[u];if(l=jg(this,u,n,i,t,c),l)break;c+=d.byteLength/32}return l}bvhcast(e,t,n){let{intersectsRanges:i}=n;return Kg(this,e,t,i)}};function e0(){return typeof SharedArrayBuffer<"u"}function Td(s){return s.index?s.index.count:s.attributes.position.count}function Ls(s){return Td(s)/3}function U1(s,e=ArrayBuffer){return s>65535?new Uint32Array(new e(4*s)):new Uint16Array(new e(2*s))}function t0(s,e){if(!s.index){let t=s.attributes.position.count,n=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,i=U1(t,n);s.setIndex(new It(i,1));for(let r=0;r<t;r++)i[r]=r}}function F1(s,e,t){let n=Td(s)/t,i=e||s.drawRange,r=i.start/t,o=(i.start+i.count)/t,a=Math.max(0,r),l=Math.min(n,o)-a;return{offset:Math.floor(a),count:Math.floor(l)}}function O1(s,e){return s.groups.map(t=>({offset:t.start/e,count:t.count/e}))}function wd(s,e,t){let n=F1(s,e,t),i=O1(s,t);if(!i.length)return[n];let r=[],o=n.offset,a=n.offset+n.count,l=Td(s)/t,c=[];for(let f of i){let{offset:d,count:p}=f,x=d,m=isFinite(p)?p:l-d,g=d+m;x<a&&g>o&&(c.push({pos:Math.max(o,x),isStart:!0}),c.push({pos:Math.min(a,g),isStart:!1}))}c.sort((f,d)=>f.pos!==d.pos?f.pos-d.pos:f.type==="end"?-1:1);let h=0,u=null;for(let f of c){let d=f.pos;h!==0&&d!==u&&r.push({offset:u,count:d-u}),h+=f.isStart?1:-1,u=d}return r}function B1(s,e){let t=s[s.length-1],n=t.offset+t.count>2**16,i=s.reduce((c,h)=>c+h.count,0),r=n?4:2,o=e?new SharedArrayBuffer(i*r):new ArrayBuffer(i*r),a=n?new Uint32Array(o):new Uint16Array(o),l=0;for(let c=0;c<s.length;c++){let{offset:h,count:u}=s[c];for(let f=0;f<u;f++)a[l+f]=h+f;l+=u}return a}var bh=class extends _h{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(e){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(e){}constructor(e,t={}){if(e.isBufferGeometry){if(e.index&&e.index.isInterleavedBufferAttribute)throw new Error("BVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("BVH: Only BufferGeometries are supported.");if(t.useSharedArrayBuffer&&!e0())throw new Error("BVH: SharedArrayBuffer is not available.");super(),this.geometry=e,this.resolvePrimitiveIndex=t.indirect?n=>this._indirectBuffer[n]:n=>n,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,t={...fh,...t},t[Ha]||this.init(t)}init(e){let{geometry:t,primitiveStride:n}=this;if(e.indirect){let i=wd(t,e.range,n),r=B1(i,e.useSharedArrayBuffer);this._indirectBuffer=r}else t0(t,e);super.init(e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new Ke))}getRootRanges(e){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:wd(this.geometry,e,this.primitiveStride)}raycastObject3D(){throw new Error("BVH: raycastObject3D() not implemented")}};var Yn=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let n=1/0,i=-1/0;for(let r=0,o=e.length;r<o;r++){let l=e[r][t];n=l<n?l:n,i=l>i?l:i}this.min=n,this.max=i}setFromPoints(e,t){let n=1/0,i=-1/0;for(let r=0,o=t.length;r<o;r++){let a=t[r],l=e.dot(a);n=l<n?l:n,i=l>i?l:i}this.min=n,this.max=i}isSeparated(e){return this.min>e.max||e.min>this.max}};Yn.prototype.setFromBox=(function(){let s=new P;return function(t,n){let i=n.min,r=n.max,o=1/0,a=-1/0;for(let l=0;l<=1;l++)for(let c=0;c<=1;c++)for(let h=0;h<=1;h++){s.x=i.x*l+r.x*(1-l),s.y=i.y*c+r.y*(1-c),s.z=i.z*h+r.z*(1-h);let u=t.dot(s);o=Math.min(u,o),a=Math.max(u,a)}this.min=o,this.max=a}})();var z1=(function(){let s=new P,e=new P,t=new P;return function(i,r,o){let a=i.start,l=s,c=r.start,h=e;t.subVectors(a,c),s.subVectors(i.end,i.start),e.subVectors(r.end,r.start);let u=t.dot(h),f=h.dot(l),d=h.dot(h),p=t.dot(l),m=l.dot(l)*d-f*f,g,v;m!==0?g=(u*f-p*d)/m:g=0,v=(u+g*f)/d,o.x=g,o.y=v}})(),Ga=(function(){let s=new J,e=new P,t=new P;return function(i,r,o,a){z1(i,r,s);let l=s.x,c=s.y;if(l>=0&&l<=1&&c>=0&&c<=1){i.at(l,o),r.at(c,a);return}else if(l>=0&&l<=1){c<0?r.at(0,a):r.at(1,a),i.closestPointToPoint(a,!0,o);return}else if(c>=0&&c<=1){l<0?i.at(0,o):i.at(1,o),r.closestPointToPoint(o,!0,a);return}else{let h;l<0?h=i.start:h=i.end;let u;c<0?u=r.start:u=r.end;let f=e,d=t;if(i.closestPointToPoint(u,!0,e),r.closestPointToPoint(h,!0,t),f.distanceToSquared(u)<=d.distanceToSquared(h)){o.copy(f),a.copy(u);return}else{o.copy(h),a.copy(d);return}}}})(),n0=(function(){let s=new P,e=new P,t=new Qt,n=new In;return function(r,o){let{radius:a,center:l}=r,{a:c,b:h,c:u}=o;if(n.start=c,n.end=h,n.closestPointToPoint(l,!0,s).distanceTo(l)<=a||(n.start=c,n.end=u,n.closestPointToPoint(l,!0,s).distanceTo(l)<=a)||(n.start=h,n.end=u,n.closestPointToPoint(l,!0,s).distanceTo(l)<=a))return!0;let x=o.getPlane(t);if(Math.abs(x.distanceToPoint(l))<=a){let g=x.projectPoint(l,e);if(o.containsPoint(g))return!0}return!1}})();var H1=["x","y","z"],ss=1e-15,i0=ss*ss;function oi(s){return Math.abs(s)<ss}var un=class extends vn{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new P),this.satBounds=new Array(4).fill().map(()=>new Yn),this.points=[this.a,this.b,this.c],this.plane=new Qt,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new In,this.needsUpdate=!0}intersectsSphere(e){return n0(e,this)}update(){let e=this.a,t=this.b,n=this.c,i=this.points,r=this.satAxes,o=this.satBounds,a=r[0],l=o[0];this.getNormal(a),l.setFromPoints(a,i);let c=r[1],h=o[1];c.subVectors(e,t),h.setFromPoints(c,i);let u=r[2],f=o[2];u.subVectors(t,n),f.setFromPoints(u,i);let d=r[3],p=o[3];d.subVectors(n,e),p.setFromPoints(d,i);let x=c.length(),m=u.length(),g=d.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,x<ss?m<ss||g<ss?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(n)):m<ss?g<ss?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(e)):g<ss&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(t)),this.plane.setFromNormalAndCoplanarPoint(a,e),this.needsUpdate=!1}};un.prototype.closestPointToSegment=(function(){let s=new P,e=new P,t=new In;return function(i,r=null,o=null){this.needsUpdate&&this.update();let{start:a,end:l}=i,c=this.points,h,u=1/0,f=this.plane.distanceToPoint(a),d=this.plane.distanceToPoint(l);if(f*d<0&&this.plane.intersectLine(i,s)!==null&&this.containsPoint(s))return r&&r.copy(s),o&&o.copy(s),0;for(let p=0;p<3;p++){let x=(p+1)%3;t.start.copy(c[p]),t.end.copy(c[x]),Ga(t,i,s,e),h=s.distanceToSquared(e),h<u&&(u=h,r&&r.copy(s),o&&o.copy(e))}return this.closestPointToPoint(a,s),h=a.distanceToSquared(s),h<u&&(u=h,r&&r.copy(s),o&&o.copy(a)),this.closestPointToPoint(l,s),h=l.distanceToSquared(s),h<u&&(u=h,r&&r.copy(s),o&&o.copy(l)),Math.sqrt(u)}})();un.prototype.intersectsTriangle=(function(){let s=new un,e=new Yn,t=new Yn,n=new P,i=new P,r=new P,o=new P,a=new In,l=new In,c=new P,h=new J,u=new J;function f(b,_,M,E){let y=n;!b.isDegenerateIntoPoint&&!b.isDegenerateIntoSegment?y.copy(b.plane.normal):y.copy(_.plane.normal);let S=b.satBounds,w=b.satAxes;for(let I=1;I<4;I++){let N=S[I],L=w[I];if(e.setFromPoints(L,_.points),N.isSeparated(e)||(o.copy(y).cross(L),e.setFromPoints(o,b.points),t.setFromPoints(o,_.points),e.isSeparated(t)))return!1}let T=_.satBounds,R=_.satAxes;for(let I=1;I<4;I++){let N=T[I],L=R[I];if(e.setFromPoints(L,b.points),N.isSeparated(e)||(o.crossVectors(y,L),e.setFromPoints(o,b.points),t.setFromPoints(o,_.points),e.isSeparated(t)))return!1}return M&&(E||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),M.start.set(0,0,0),M.end.set(0,0,0)),!0}function d(b,_,M,E,y,S,w,T,R,I,N){let L=w/(w-T);I.x=E+(y-E)*L,N.start.subVectors(_,b).multiplyScalar(L).add(b),L=w/(w-R),I.y=E+(S-E)*L,N.end.subVectors(M,b).multiplyScalar(L).add(b)}function p(b,_,M,E,y,S,w,T,R,I,N){if(y>0)d(b.c,b.a,b.b,E,_,M,R,w,T,I,N);else if(S>0)d(b.b,b.a,b.c,M,_,E,T,w,R,I,N);else if(T*R>0||w!=0)d(b.a,b.b,b.c,_,M,E,w,T,R,I,N);else if(T!=0)d(b.b,b.a,b.c,M,_,E,T,w,R,I,N);else if(R!=0)d(b.c,b.a,b.b,E,_,M,R,w,T,I,N);else return!0;return!1}function x(b,_,M,E){let y=_.degenerateSegment,S=b.plane.distanceToPoint(y.start),w=b.plane.distanceToPoint(y.end);return oi(S)?oi(w)?f(b,_,M,E):(M&&(M.start.copy(y.start),M.end.copy(y.start)),b.containsPoint(y.start)):oi(w)?(M&&(M.start.copy(y.end),M.end.copy(y.end)),b.containsPoint(y.end)):b.plane.intersectLine(y,n)!=null?(M&&(M.start.copy(n),M.end.copy(n)),b.containsPoint(n)):!1}function m(b,_,M){let E=_.a;return oi(b.plane.distanceToPoint(E))&&b.containsPoint(E)?(M&&(M.start.copy(E),M.end.copy(E)),!0):!1}function g(b,_,M){let E=b.degenerateSegment,y=_.a;return E.closestPointToPoint(y,!0,n),y.distanceToSquared(n)<i0?(M&&(M.start.copy(y),M.end.copy(y)),!0):!1}function v(b,_,M,E){if(b.isDegenerateIntoSegment)if(_.isDegenerateIntoSegment){let y=b.degenerateSegment,S=_.degenerateSegment,w=i,T=r;y.delta(w),S.delta(T);let R=n.subVectors(S.start,y.start),I=w.x*T.y-w.y*T.x;if(oi(I))return!1;let N=(R.x*T.y-R.y*T.x)/I,L=-(w.x*R.y-w.y*R.x)/I;if(N<0||N>1||L<0||L>1)return!1;let U=y.start.z+w.z*N,z=S.start.z+T.z*L;return oi(U-z)?(M&&(M.start.copy(y.start).addScaledVector(w,N),M.end.copy(y.start).addScaledVector(w,N)),!0):!1}else return _.isDegenerateIntoPoint?g(b,_,M):x(_,b,M,E);else{if(b.isDegenerateIntoPoint)return _.isDegenerateIntoPoint?_.a.distanceToSquared(b.a)<i0?(M&&(M.start.copy(b.a),M.end.copy(b.a)),!0):!1:_.isDegenerateIntoSegment?g(_,b,M):m(_,b,M);if(_.isDegenerateIntoPoint)return m(b,_,M);if(_.isDegenerateIntoSegment)return x(b,_,M,E)}}return function(_,M=null,E=!1){this.needsUpdate&&this.update(),_.isExtendedTriangle?_.needsUpdate&&_.update():(s.copy(_),s.update(),_=s);let y=v(this,_,M,E);if(y!==void 0)return y;let S=this.plane,w=_.plane,T=w.distanceToPoint(this.a),R=w.distanceToPoint(this.b),I=w.distanceToPoint(this.c);oi(T)&&(T=0),oi(R)&&(R=0),oi(I)&&(I=0);let N=T*R,L=T*I;if(N>0&&L>0)return!1;let U=S.distanceToPoint(_.a),z=S.distanceToPoint(_.b),k=S.distanceToPoint(_.c);oi(U)&&(U=0),oi(z)&&(z=0),oi(k)&&(k=0);let X=U*z,H=U*k;if(X>0&&H>0)return!1;i.copy(S.normal),r.copy(w.normal);let V=i.cross(r),$=0,ie=Math.abs(V.x),me=Math.abs(V.y);me>ie&&(ie=me,$=1),Math.abs(V.z)>ie&&($=2);let se=H1[$],be=this.a[se],Ae=this.b[se],ge=this.c[se],Ne=_.a[se],St=_.b[se],Oe=_.c[se];if(p(this,be,Ae,ge,N,L,T,R,I,h,a))return f(this,_,M,E);if(p(_,Ne,St,Oe,X,H,U,z,k,u,l))return f(this,_,M,E);if(h.y<h.x){let qe=h.y;h.y=h.x,h.x=qe,c.copy(a.start),a.start.copy(a.end),a.end.copy(c)}if(u.y<u.x){let qe=u.y;u.y=u.x,u.x=qe,c.copy(l.start),l.start.copy(l.end),l.end.copy(c)}return h.y<u.x||u.y<h.x?!1:(M&&(u.x>h.x?M.start.copy(l.start):M.start.copy(a.start),u.y<h.y?M.end.copy(l.end):M.end.copy(a.end)),!0)}})();un.prototype.distanceToPoint=(function(){let s=new P;return function(t){return this.closestPointToPoint(t,s),t.distanceTo(s)}})();un.prototype.distanceToTriangle=(function(){let s=new P,e=new P,t=["a","b","c"],n=new In,i=new In;return function(o,a=null,l=null){let c=a||l?n:null;if(this.intersectsTriangle(o,c,!0))return(a||l)&&(a&&c.getCenter(a),l&&c.getCenter(l)),0;let h=1/0;for(let u=0;u<3;u++){let f,d=t[u],p=o[d];this.closestPointToPoint(p,s),f=p.distanceToSquared(s),f<h&&(h=f,a&&a.copy(s),l&&l.copy(p));let x=this[d];o.closestPointToPoint(x,s),f=x.distanceToSquared(s),f<h&&(h=f,a&&a.copy(x),l&&l.copy(s))}for(let u=0;u<3;u++){let f=t[u],d=t[(u+1)%3];n.set(this[f],this[d]);for(let p=0;p<3;p++){let x=t[p],m=t[(p+1)%3];i.set(o[x],o[m]),Ga(n,i,s,e);let g=s.distanceToSquared(e);g<h&&(h=g,a&&a.copy(s),l&&l.copy(e))}}return Math.sqrt(h)}})();var Wt=class{constructor(e,t,n){this.isOrientedBox=!0,this.min=new P,this.max=new P,this.matrix=new we,this.invMatrix=new we,this.points=new Array(8).fill().map(()=>new P),this.satAxes=new Array(3).fill().map(()=>new P),this.satBounds=new Array(3).fill().map(()=>new Yn),this.alignedSatBounds=new Array(3).fill().map(()=>new Yn),this.needsUpdate=!1,e&&this.min.copy(e),t&&this.max.copy(t),n&&this.matrix.copy(n)}set(e,t,n){this.min.copy(e),this.max.copy(t),this.matrix.copy(n),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}};Wt.prototype.update=(function(){return function(){let e=this.matrix,t=this.min,n=this.max,i=this.points;for(let c=0;c<=1;c++)for(let h=0;h<=1;h++)for(let u=0;u<=1;u++){let f=1*c|2*h|4*u,d=i[f];d.x=c?n.x:t.x,d.y=h?n.y:t.y,d.z=u?n.z:t.z,d.applyMatrix4(e)}let r=this.satBounds,o=this.satAxes,a=i[0];for(let c=0;c<3;c++){let h=o[c],u=r[c],f=1<<c,d=i[f];h.subVectors(a,d),u.setFromPoints(h,i)}let l=this.alignedSatBounds;l[0].setFromPointsField(i,"x"),l[1].setFromPointsField(i,"y"),l[2].setFromPointsField(i,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();Wt.prototype.intersectsBox=(function(){let s=new Yn;return function(t){this.needsUpdate&&this.update();let n=t.min,i=t.max,r=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(s.min=n.x,s.max=i.x,a[0].isSeparated(s)||(s.min=n.y,s.max=i.y,a[1].isSeparated(s))||(s.min=n.z,s.max=i.z,a[2].isSeparated(s)))return!1;for(let l=0;l<3;l++){let c=o[l],h=r[l];if(s.setFromBox(c,t),h.isSeparated(s))return!1}return!0}})();Wt.prototype.intersectsTriangle=(function(){let s=new un,e=new Array(3),t=new Yn,n=new Yn,i=new P;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(s.copy(o),s.update(),o=s);let a=this.satBounds,l=this.satAxes;e[0]=o.a,e[1]=o.b,e[2]=o.c;for(let f=0;f<3;f++){let d=a[f],p=l[f];if(t.setFromPoints(p,e),d.isSeparated(t))return!1}let c=o.satBounds,h=o.satAxes,u=this.points;for(let f=0;f<3;f++){let d=c[f],p=h[f];if(t.setFromPoints(p,u),d.isSeparated(t))return!1}for(let f=0;f<3;f++){let d=l[f];for(let p=0;p<4;p++){let x=h[p];if(i.crossVectors(d,x),t.setFromPoints(i,e),n.setFromPoints(i,u),t.isSeparated(n))return!1}}return!0}})();Wt.prototype.closestPointToPoint=(function(){return function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t}})();Wt.prototype.distanceToPoint=(function(){let s=new P;return function(t){return this.closestPointToPoint(t,s),t.distanceTo(s)}})();Wt.prototype.distanceToBox=(function(){let s=["x","y","z"],e=new Array(12).fill().map(()=>new In),t=new Array(12).fill().map(()=>new In),n=new P,i=new P;return function(o,a=0,l=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(l||c)&&(o.getCenter(i),this.closestPointToPoint(i,n),o.clampPoint(n,i),l&&l.copy(n),c&&c.copy(i)),0;let h=a*a,u=o.min,f=o.max,d=this.points,p=1/0;for(let m=0;m<8;m++){let g=d[m];i.copy(g).clamp(u,f);let v=g.distanceToSquared(i);if(v<p&&(p=v,l&&l.copy(g),c&&c.copy(i),v<h))return Math.sqrt(v)}let x=0;for(let m=0;m<3;m++)for(let g=0;g<=1;g++)for(let v=0;v<=1;v++){let b=(m+1)%3,_=(m+2)%3,M=g<<b|v<<_,E=1<<m|g<<b|v<<_,y=d[M],S=d[E];e[x].set(y,S);let T=s[m],R=s[b],I=s[_],N=t[x],L=N.start,U=N.end;L[T]=u[T],L[R]=g?u[R]:f[R],L[I]=v?u[I]:f[I],U[T]=f[T],U[R]=g?u[R]:f[R],U[I]=v?u[I]:f[I],x++}for(let m=0;m<=1;m++)for(let g=0;g<=1;g++)for(let v=0;v<=1;v++){i.x=m?f.x:u.x,i.y=g?f.y:u.y,i.z=v?f.z:u.z,this.closestPointToPoint(i,n);let b=i.distanceToSquared(n);if(b<p&&(p=b,l&&l.copy(n),c&&c.copy(i),b<h))return Math.sqrt(b)}for(let m=0;m<12;m++){let g=e[m];for(let v=0;v<12;v++){let b=t[v];Ga(g,b,n,i);let _=n.distanceToSquared(i);if(_<p&&(p=_,l&&l.copy(n),c&&c.copy(i),_<h))return Math.sqrt(_)}}return Math.sqrt(p)}})();var Ad=class extends Cs{constructor(){super(()=>new un)}},Ln=new Ad;var Wa=new P,Rd=new P;function s0(s,e,t={},n=0,i=1/0){let r=n*n,o=i*i,a=1/0,l=null;if(s.shapecast({boundsTraverseOrder:h=>(Wa.copy(e).clamp(h.min,h.max),Wa.distanceToSquared(e)),intersectsBounds:(h,u,f)=>f<a&&f<o,intersectsTriangle:(h,u)=>{h.closestPointToPoint(e,Wa);let f=e.distanceToSquared(Wa);return f<a&&(Rd.copy(Wa),a=f,l=u),f<r}}),a===1/0)return null;let c=Math.sqrt(a);return t.point?t.point.copy(Rd):t.point=Rd.clone(),t.distance=c,t.faceIndex=l,t}var Mh=parseInt("187")>=169,k1=parseInt("187")<=161,ar=new P,lr=new P,cr=new P,Sh=new J,Eh=new J,Th=new J,r0=new P,o0=new P,a0=new P,qa=new P;function V1(s,e,t,n,i,r,o,a){let l;if(r===hn?l=s.intersectTriangle(n,t,e,!0,i):l=s.intersectTriangle(e,t,n,r!==Bt,i),l===null)return null;let c=s.origin.distanceTo(i);return c<o||c>a?null:{distance:c,point:i.clone()}}function l0(s,e,t,n,i,r,o,a,l,c,h){ar.fromBufferAttribute(e,r),lr.fromBufferAttribute(e,o),cr.fromBufferAttribute(e,a);let u=V1(s,ar,lr,cr,qa,l,c,h);if(u){if(n){Sh.fromBufferAttribute(n,r),Eh.fromBufferAttribute(n,o),Th.fromBufferAttribute(n,a),u.uv=new J;let d=vn.getInterpolation(qa,ar,lr,cr,Sh,Eh,Th,u.uv);Mh||(u.uv=d)}if(i){Sh.fromBufferAttribute(i,r),Eh.fromBufferAttribute(i,o),Th.fromBufferAttribute(i,a),u.uv1=new J;let d=vn.getInterpolation(qa,ar,lr,cr,Sh,Eh,Th,u.uv1);Mh||(u.uv1=d),k1&&(u.uv2=u.uv1)}if(t){r0.fromBufferAttribute(t,r),o0.fromBufferAttribute(t,o),a0.fromBufferAttribute(t,a),u.normal=new P;let d=vn.getInterpolation(qa,ar,lr,cr,r0,o0,a0,u.normal);u.normal.dot(s.direction)>0&&u.normal.multiplyScalar(-1),Mh||(u.normal=d)}let f={a:r,b:o,c:a,normal:new P,materialIndex:0};if(vn.getNormal(ar,lr,cr,f.normal),u.face=f,u.faceIndex=r,Mh){let d=new P;vn.getBarycoord(qa,ar,lr,cr,d),u.barycoord=d}}return u}function c0(s){return s&&s.isMaterial?s.side:s}function xo(s,e,t,n,i,r,o){let a=n*3,l=a+0,c=a+1,h=a+2,{index:u,groups:f}=s;s.index&&(l=u.getX(l),c=u.getX(c),h=u.getX(h));let{position:d,normal:p,uv:x,uv1:m}=s.attributes;if(Array.isArray(e)){let g=n*3;for(let v=0,b=f.length;v<b;v++){let{start:_,count:M,materialIndex:E}=f[v];if(g>=_&&g<_+M){let y=c0(e[E]),S=l0(t,d,p,x,m,l,c,h,y,r,o);if(S)if(S.faceIndex=n,S.face.materialIndex=E,i)i.push(S);else return S}}}else{let g=c0(e),v=l0(t,d,p,x,m,l,c,h,g,r,o);if(v)if(v.faceIndex=n,v.face.materialIndex=0,i)i.push(v);else return v}return null}function Ft(s,e,t,n){let i=s.a,r=s.b,o=s.c,a=e,l=e+1,c=e+2;t&&(a=t.getX(a),l=t.getX(l),c=t.getX(c)),i.x=n.getX(a),i.y=n.getY(a),i.z=n.getZ(a),r.x=n.getX(l),r.y=n.getY(l),r.z=n.getZ(l),o.x=n.getX(c),o.y=n.getY(c),o.z=n.getZ(c)}function h0(s,e,t,n,i,r,o,a){let{geometry:l,_indirectBuffer:c}=s;for(let h=n,u=n+i;h<u;h++)xo(l,e,t,h,r,o,a)}function u0(s,e,t,n,i,r,o){let{geometry:a,_indirectBuffer:l}=s,c=1/0,h=null;for(let u=n,f=n+i;u<f;u++){let d;d=xo(a,e,t,u,null,r,o),d&&d.distance<c&&(h=d,c=d.distance)}return h}function f0(s,e,t,n,i,r,o){let{geometry:a}=t,{index:l}=a,c=a.attributes.position;for(let h=s,u=e+s;h<u;h++){let f;if(f=h,Ft(o,f*3,l,c),o.needsUpdate=!0,n(o,f,i,r))return!0}return!1}function d0(s,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=s.geometry,n=t.index?t.index.array:null,i=t.attributes.position,r,o,a,l,c=0,h=s._roots;for(let f=0,d=h.length;f<d;f++)r=h[f],o=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),u(0,c),c+=r.byteLength;function u(f,d,p=!1){let x=f*2;if(ct(x,a)){let m=bt(f,o),g=Tt(x,a),v=1/0,b=1/0,_=1/0,M=-1/0,E=-1/0,y=-1/0;for(let S=3*m,w=3*(m+g);S<w;S++){let T=n[S],R=i.getX(T),I=i.getY(T),N=i.getZ(T);R<v&&(v=R),R>M&&(M=R),I<b&&(b=I),I>E&&(E=I),N<_&&(_=N),N>y&&(y=N)}return l[f+0]!==v||l[f+1]!==b||l[f+2]!==_||l[f+3]!==M||l[f+4]!==E||l[f+5]!==y?(l[f+0]=v,l[f+1]=b,l[f+2]=_,l[f+3]=M,l[f+4]=E,l[f+5]=y,!0):!1}else{let m=xt(f),g=vt(f,o),v=p,b=!1,_=!1;if(e){if(!v){let T=m/8+d/32,R=g/8+d/32;b=e.has(T),_=e.has(R),v=!b&&!_}}else b=!0,_=!0;let M=v||b,E=v||_,y=!1;M&&(y=u(m,d,v));let S=!1;E&&(S=u(g,d,v));let w=y||S;if(w)for(let T=0;T<3;T++){let R=m+T,I=g+T,N=l[R],L=l[R+3],U=l[I],z=l[I+3];l[f+T]=N<U?N:U,l[f+T+3]=L>z?L:z}return w}}}function Sn(s,e,t,n,i){let r,o,a,l,c,h,u=1/t.direction.x,f=1/t.direction.y,d=1/t.direction.z,p=t.origin.x,x=t.origin.y,m=t.origin.z,g=e[s],v=e[s+3],b=e[s+1],_=e[s+3+1],M=e[s+2],E=e[s+3+2];return u>=0?(r=(g-p)*u,o=(v-p)*u):(r=(v-p)*u,o=(g-p)*u),f>=0?(a=(b-x)*f,l=(_-x)*f):(a=(_-x)*f,l=(b-x)*f),r>l||a>o||((a>r||isNaN(r))&&(r=a),(l<o||isNaN(o))&&(o=l),d>=0?(c=(M-m)*d,h=(E-m)*d):(c=(E-m)*d,h=(M-m)*d),r>h||c>o)?!1:((c>r||r!==r)&&(r=c),(h<o||o!==o)&&(o=h),r<=i&&o>=n)}function p0(s,e,t,n,i,r,o,a){let{geometry:l,_indirectBuffer:c}=s;for(let h=n,u=n+i;h<u;h++){let f=c?c[h]:h;xo(l,e,t,f,r,o,a)}}function m0(s,e,t,n,i,r,o){let{geometry:a,_indirectBuffer:l}=s,c=1/0,h=null;for(let u=n,f=n+i;u<f;u++){let d;d=xo(a,e,t,l?l[u]:u,null,r,o),d&&d.distance<c&&(h=d,c=d.distance)}return h}function g0(s,e,t,n,i,r,o){let{geometry:a}=t,{index:l}=a,c=a.attributes.position;for(let h=s,u=e+s;h<u;h++){let f;if(f=t.resolveTriangleIndex(h),Ft(o,f*3,l,c),o.needsUpdate=!0,n(o,f,i,r))return!0}return!1}function x0(s,e,t,n,i,r,o){rt.setBuffer(s._roots[e]),Sn(0,rt.float32Array,n,r,o)&&Cd(0,s,t,n,i,r,o),rt.clearBuffer()}function Cd(s,e,t,n,i,r,o){let{float32Array:a,uint16Array:l,uint32Array:c}=rt,h=s*2;if(ct(h,l)){let f=bt(s,c),d=Tt(h,l);h0(e,t,n,f,d,i,r,o)}else{let f=xt(s);Sn(f,a,n,r,o)&&Cd(f,e,t,n,i,r,o);let d=vt(s,c);Sn(d,a,n,r,o)&&Cd(d,e,t,n,i,r,o)}}var G1=["x","y","z"];function v0(s,e,t,n,i,r){rt.setBuffer(s._roots[e]);let o=null;return Sn(0,rt.float32Array,n,i,r)&&(o=Pd(0,s,t,n,i,r)),rt.clearBuffer(),o}function Pd(s,e,t,n,i,r){let{float32Array:o,uint16Array:a,uint32Array:l}=rt,c=s*2;if(ct(c,a)){let u=bt(s,l),f=Tt(c,a);return u0(e,t,n,u,f,i,r)}else{let u=lo(s,l),f=G1[u],p=n.direction[f]>=0,x,m;p?(x=xt(s),m=vt(s,l)):(x=vt(s,l),m=xt(s));let v=Sn(x,o,n,i,r)?Pd(x,e,t,n,i,r):null;if(v){let M=v.point[f];if(p?M<=o[m+u]:M>=o[m+u+3])return v}let _=Sn(m,o,n,i,r)?Pd(m,e,t,n,i,r):null;return v&&_?v.distance<=_.distance?v:_:v||_||null}}var wh=new Ke,vo=new un,yo=new un,Xa=new we,y0=new Wt,Ah=new Wt;function _0(s,e,t,n){rt.setBuffer(s._roots[e]);let i=Id(0,s,t,n);return rt.clearBuffer(),i}function Id(s,e,t,n,i=null){let{float32Array:r,uint16Array:o,uint32Array:a}=rt,l=s*2;if(i===null&&(t.boundingBox||t.computeBoundingBox(),y0.set(t.boundingBox.min,t.boundingBox.max,n),i=y0),ct(l,o)){let h=e.geometry,u=h.index,f=h.attributes.position,d=t.index,p=t.attributes.position,x=bt(s,a),m=Tt(l,o);if(Xa.copy(n).invert(),t.boundsTree)return Ct(s,r,Ah),Ah.matrix.copy(Xa),Ah.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:v=>Ah.intersectsBox(v),intersectsTriangle:v=>{v.a.applyMatrix4(n),v.b.applyMatrix4(n),v.c.applyMatrix4(n),v.needsUpdate=!0;for(let b=x*3,_=(m+x)*3;b<_;b+=3)if(Ft(yo,b,u,f),yo.needsUpdate=!0,v.intersectsTriangle(yo))return!0;return!1}});{let g=Ls(t);for(let v=x*3,b=(m+x)*3;v<b;v+=3){Ft(vo,v,u,f),vo.a.applyMatrix4(Xa),vo.b.applyMatrix4(Xa),vo.c.applyMatrix4(Xa),vo.needsUpdate=!0;for(let _=0,M=g*3;_<M;_+=3)if(Ft(yo,_,d,p),yo.needsUpdate=!0,vo.intersectsTriangle(yo))return!0}}}else{let h=xt(s),u=vt(s,a);return Ct(h,r,wh),!!(i.intersectsBox(wh)&&Id(h,e,t,n,i)||(Ct(u,r,wh),i.intersectsBox(wh)&&Id(u,e,t,n,i)))}}var Rh=new we,Ld=new Wt,Ya=new Wt,W1=new P,q1=new P,X1=new P,Y1=new P;function b0(s,e,t,n={},i={},r=0,o=1/0){e.boundingBox||e.computeBoundingBox(),Ld.set(e.boundingBox.min,e.boundingBox.max,t),Ld.needsUpdate=!0;let a=s.geometry,l=a.attributes.position,c=a.index,h=e.attributes.position,u=e.index,f=Ln.getPrimitive(),d=Ln.getPrimitive(),p=W1,x=q1,m=null,g=null;i&&(m=X1,g=Y1);let v=1/0,b=null,_=null;return Rh.copy(t).invert(),Ya.matrix.copy(Rh),s.shapecast({boundsTraverseOrder:M=>Ld.distanceToBox(M),intersectsBounds:(M,E,y)=>y<v&&y<o?(E&&(Ya.min.copy(M.min),Ya.max.copy(M.max),Ya.needsUpdate=!0),!0):!1,intersectsRange:(M,E)=>{if(e.boundsTree)return e.boundsTree.shapecast({boundsTraverseOrder:S=>Ya.distanceToBox(S),intersectsBounds:(S,w,T)=>T<v&&T<o,intersectsRange:(S,w)=>{for(let T=S,R=S+w;T<R;T++){Ft(d,3*T,u,h),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let I=M,N=M+E;I<N;I++){Ft(f,3*I,c,l),f.needsUpdate=!0;let L=f.distanceToTriangle(d,p,m);if(L<v&&(x.copy(p),g&&g.copy(m),v=L,b=I,_=T),L<r)return!0}}}});{let y=Ls(e);for(let S=0,w=y;S<w;S++){Ft(d,3*S,u,h),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let T=M,R=M+E;T<R;T++){Ft(f,3*T,c,l),f.needsUpdate=!0;let I=f.distanceToTriangle(d,p,m);if(I<v&&(x.copy(p),g&&g.copy(m),v=I,b=T,_=S),I<r)return!0}}}}}),Ln.releasePrimitive(f),Ln.releasePrimitive(d),v===1/0?null:(n.point?n.point.copy(x):n.point=x.clone(),n.distance=v,n.faceIndex=b,i&&(i.point?i.point.copy(g):i.point=g.clone(),i.point.applyMatrix4(Rh),x.applyMatrix4(Rh),i.distance=x.sub(i.point).length(),i.faceIndex=_),n)}function M0(s,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=s.geometry,n=t.index?t.index.array:null,i=t.attributes.position,r,o,a,l,c=0,h=s._roots;for(let f=0,d=h.length;f<d;f++)r=h[f],o=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),u(0,c),c+=r.byteLength;function u(f,d,p=!1){let x=f*2;if(ct(x,a)){let m=bt(f,o),g=Tt(x,a),v=1/0,b=1/0,_=1/0,M=-1/0,E=-1/0,y=-1/0;for(let S=m,w=m+g;S<w;S++){let T=3*s.resolveTriangleIndex(S);for(let R=0;R<3;R++){let I=T+R;I=n?n[I]:I;let N=i.getX(I),L=i.getY(I),U=i.getZ(I);N<v&&(v=N),N>M&&(M=N),L<b&&(b=L),L>E&&(E=L),U<_&&(_=U),U>y&&(y=U)}}return l[f+0]!==v||l[f+1]!==b||l[f+2]!==_||l[f+3]!==M||l[f+4]!==E||l[f+5]!==y?(l[f+0]=v,l[f+1]=b,l[f+2]=_,l[f+3]=M,l[f+4]=E,l[f+5]=y,!0):!1}else{let m=xt(f),g=vt(f,o),v=p,b=!1,_=!1;if(e){if(!v){let T=m/8+d/32,R=g/8+d/32;b=e.has(T),_=e.has(R),v=!b&&!_}}else b=!0,_=!0;let M=v||b,E=v||_,y=!1;M&&(y=u(m,d,v));let S=!1;E&&(S=u(g,d,v));let w=y||S;if(w)for(let T=0;T<3;T++){let R=m+T,I=g+T,N=l[R],L=l[R+3],U=l[I],z=l[I+3];l[f+T]=N<U?N:U,l[f+T+3]=L>z?L:z}return w}}}function S0(s,e,t,n,i,r,o){rt.setBuffer(s._roots[e]),Sn(0,rt.float32Array,n,r,o)&&Dd(0,s,t,n,i,r,o),rt.clearBuffer()}function Dd(s,e,t,n,i,r,o){let{float32Array:a,uint16Array:l,uint32Array:c}=rt,h=s*2;if(ct(h,l)){let f=bt(s,c),d=Tt(h,l);p0(e,t,n,f,d,i,r,o)}else{let f=xt(s);Sn(f,a,n,r,o)&&Dd(f,e,t,n,i,r,o);let d=vt(s,c);Sn(d,a,n,r,o)&&Dd(d,e,t,n,i,r,o)}}var $1=["x","y","z"];function E0(s,e,t,n,i,r){rt.setBuffer(s._roots[e]);let o=null;return Sn(0,rt.float32Array,n,i,r)&&(o=Nd(0,s,t,n,i,r)),rt.clearBuffer(),o}function Nd(s,e,t,n,i,r){let{float32Array:o,uint16Array:a,uint32Array:l}=rt,c=s*2;if(ct(c,a)){let u=bt(s,l),f=Tt(c,a);return m0(e,t,n,u,f,i,r)}else{let u=lo(s,l),f=$1[u],p=n.direction[f]>=0,x,m;p?(x=xt(s),m=vt(s,l)):(x=vt(s,l),m=xt(s));let v=Sn(x,o,n,i,r)?Nd(x,e,t,n,i,r):null;if(v){let M=v.point[f];if(p?M<=o[m+u]:M>=o[m+u+3])return v}let _=Sn(m,o,n,i,r)?Nd(m,e,t,n,i,r):null;return v&&_?v.distance<=_.distance?v:_:v||_||null}}var Ch=new Ke,_o=new un,bo=new un,$a=new we,T0=new Wt,Ph=new Wt;function w0(s,e,t,n){rt.setBuffer(s._roots[e]);let i=Ud(0,s,t,n);return rt.clearBuffer(),i}function Ud(s,e,t,n,i=null){let{float32Array:r,uint16Array:o,uint32Array:a}=rt,l=s*2;if(i===null&&(t.boundingBox||t.computeBoundingBox(),T0.set(t.boundingBox.min,t.boundingBox.max,n),i=T0),ct(l,o)){let h=e.geometry,u=h.index,f=h.attributes.position,d=t.index,p=t.attributes.position,x=bt(s,a),m=Tt(l,o);if($a.copy(n).invert(),t.boundsTree)return Ct(s,r,Ph),Ph.matrix.copy($a),Ph.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:v=>Ph.intersectsBox(v),intersectsTriangle:v=>{v.a.applyMatrix4(n),v.b.applyMatrix4(n),v.c.applyMatrix4(n),v.needsUpdate=!0;for(let b=x,_=m+x;b<_;b++)if(Ft(bo,3*e.resolveTriangleIndex(b),u,f),bo.needsUpdate=!0,v.intersectsTriangle(bo))return!0;return!1}});{let g=Ls(t);for(let v=x,b=m+x;v<b;v++){let _=e.resolveTriangleIndex(v);Ft(_o,3*_,u,f),_o.a.applyMatrix4($a),_o.b.applyMatrix4($a),_o.c.applyMatrix4($a),_o.needsUpdate=!0;for(let M=0,E=g*3;M<E;M+=3)if(Ft(bo,M,d,p),bo.needsUpdate=!0,_o.intersectsTriangle(bo))return!0}}}else{let h=xt(s),u=vt(s,a);return Ct(h,r,Ch),!!(i.intersectsBox(Ch)&&Ud(h,e,t,n,i)||(Ct(u,r,Ch),i.intersectsBox(Ch)&&Ud(u,e,t,n,i)))}}var Ih=new we,Fd=new Wt,Za=new Wt,Z1=new P,j1=new P,K1=new P,J1=new P;function A0(s,e,t,n={},i={},r=0,o=1/0){e.boundingBox||e.computeBoundingBox(),Fd.set(e.boundingBox.min,e.boundingBox.max,t),Fd.needsUpdate=!0;let a=s.geometry,l=a.attributes.position,c=a.index,h=e.attributes.position,u=e.index,f=Ln.getPrimitive(),d=Ln.getPrimitive(),p=Z1,x=j1,m=null,g=null;i&&(m=K1,g=J1);let v=1/0,b=null,_=null;return Ih.copy(t).invert(),Za.matrix.copy(Ih),s.shapecast({boundsTraverseOrder:M=>Fd.distanceToBox(M),intersectsBounds:(M,E,y)=>y<v&&y<o?(E&&(Za.min.copy(M.min),Za.max.copy(M.max),Za.needsUpdate=!0),!0):!1,intersectsRange:(M,E)=>{if(e.boundsTree){let y=e.boundsTree;return y.shapecast({boundsTraverseOrder:S=>Za.distanceToBox(S),intersectsBounds:(S,w,T)=>T<v&&T<o,intersectsRange:(S,w)=>{for(let T=S,R=S+w;T<R;T++){let I=y.resolveTriangleIndex(T);Ft(d,3*I,u,h),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let N=M,L=M+E;N<L;N++){let U=s.resolveTriangleIndex(N);Ft(f,3*U,c,l),f.needsUpdate=!0;let z=f.distanceToTriangle(d,p,m);if(z<v&&(x.copy(p),g&&g.copy(m),v=z,b=N,_=T),z<r)return!0}}}})}else{let y=Ls(e);for(let S=0,w=y;S<w;S++){Ft(d,3*S,u,h),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let T=M,R=M+E;T<R;T++){let I=s.resolveTriangleIndex(T);Ft(f,3*I,c,l),f.needsUpdate=!0;let N=f.distanceToTriangle(d,p,m);if(N<v&&(x.copy(p),g&&g.copy(m),v=N,b=T,_=S),N<r)return!0}}}}}),Ln.releasePrimitive(f),Ln.releasePrimitive(d),v===1/0?null:(n.point?n.point.copy(x):n.point=x.clone(),n.distance=v,n.faceIndex=b,i&&(i.point?i.point.copy(g):i.point=g.clone(),i.point.applyMatrix4(Ih),x.applyMatrix4(Ih),i.distance=x.sub(i.point).length(),i.faceIndex=_),n)}function Od(s,e,t){return s===null?null:(s.point.applyMatrix4(e.matrixWorld),s.distance=s.point.distanceTo(t.ray.origin),s.object=e,s)}var Lh=new Wt,Dh=new ii,R0=new P,C0=new we,P0=new P,Bd=["getX","getY","getZ"],hr=class s extends bh{static serialize(e,t={}){t={cloneBuffers:!0,...t};let n=e.geometry,i=e._roots,r=e._indirectBuffer,o=n.getIndex(),a={version:1,roots:null,index:null,indirectBuffer:null};return t.cloneBuffers?(a.roots=i.map(l=>l.slice()),a.index=o?o.array.slice():null,a.indirectBuffer=r?r.slice():null):(a.roots=i,a.index=o?o.array:null,a.indirectBuffer=r),a}static deserialize(e,t,n={}){n={setIndex:!0,indirect:!!e.indirectBuffer,...n};let{index:i,roots:r,indirectBuffer:o}=e;e.version||(console.warn("MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data."),l(r));let a=new s(t,{...n,[Ha]:!0});if(a._roots=r,a._indirectBuffer=o||null,n.setIndex){let c=t.getIndex();if(c===null){let h=new It(e.index,1,!1);t.setIndex(h)}else c.array!==i&&(c.array.set(i),c.needsUpdate=!0)}return a;function l(c){for(let h=0;h<c.length;h++){let u=c[h],f=new Uint32Array(u),d=new Uint16Array(u);for(let p=0,x=u.byteLength/32;p<x;p++){let m=8*p,g=2*m;ct(g,d)||(f[m+6]=f[m+6]/8-p)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}shiftTriangleOffsets(e){return super.shiftPrimitiveOffsets(e)}writePrimitiveBounds(e,t,n){let i=this.geometry,r=this._indirectBuffer,o=i.attributes.position,a=i.index?i.index.array:null,c=(r?r[e]:e)*3,h=c+0,u=c+1,f=c+2;a&&(h=a[h],u=a[u],f=a[f]);for(let d=0;d<3;d++){let p=o[Bd[d]](h),x=o[Bd[d]](u),m=o[Bd[d]](f),g=p;x<g&&(g=x),m<g&&(g=m);let v=p;x>v&&(v=x),m>v&&(v=m),t[n+d]=g,t[n+d+3]=v}return t}computePrimitiveBounds(e,t,n){let i=this.geometry,r=this._indirectBuffer,o=i.attributes.position,a=i.index?i.index.array:null,l=o.normalized;if(e<0||t+e-n.offset>n.length/6)throw new Error("MeshBVH: compute triangle bounds range is invalid.");let c=o.array,h=o.offset||0,u=3;o.isInterleavedBufferAttribute&&(u=o.data.stride);let f=["getX","getY","getZ"],d=n.offset;for(let p=e,x=e+t;p<x;p++){let g=(r?r[p]:p)*3,v=(p-d)*6,b=g+0,_=g+1,M=g+2;a&&(b=a[b],_=a[_],M=a[M]),l||(b=b*u+h,_=_*u+h,M=M*u+h);for(let E=0;E<3;E++){let y,S,w;l?(y=o[f[E]](b),S=o[f[E]](_),w=o[f[E]](M)):(y=c[b+E],S=c[_+E],w=c[M+E]);let T=y;S<T&&(T=S),w<T&&(T=w);let R=y;S>R&&(R=S),w>R&&(R=w);let I=(R-T)/2,N=E*2;n[v+N+0]=T+I,n[v+N+1]=I+(Math.abs(T)+I)*ao}}return n}raycastObject3D(e,t,n=[]){let{material:i}=e;if(i===void 0)return;C0.copy(e.matrixWorld).invert(),Dh.copy(t.ray).applyMatrix4(C0),P0.setFromMatrixScale(e.matrixWorld),R0.copy(Dh.direction).multiply(P0);let r=R0.length(),o=t.near/r,a=t.far/r;if(t.firstHitOnly===!0){let l=this.raycastFirst(Dh,i,o,a);l=Od(l,e,t),l&&n.push(l)}else{let l=this.raycast(Dh,i,o,a);for(let c=0,h=l.length;c<h;c++){let u=Od(l[c],e,t);u&&n.push(u)}}return n}refit(e=null){return(this.indirect?M0:d0)(this,e)}raycast(e,t=qn,n=0,i=1/0){let r=this._roots,o=[],a=this.indirect?S0:x0;for(let l=0,c=r.length;l<c;l++)a(this,l,t,e,o,n,i);return o}raycastFirst(e,t=qn,n=0,i=1/0){let r=this._roots,o=null,a=this.indirect?E0:v0;for(let l=0,c=r.length;l<c;l++){let h=a(this,l,t,e,n,i);h!=null&&(o==null||h.distance<o.distance)&&(o=h)}return o}intersectsGeometry(e,t){let n=!1,i=this._roots,r=this.indirect?w0:_0;for(let o=0,a=i.length;o<a&&(n=r(this,o,e,t),!n);o++);return n}shapecast(e){let t=Ln.getPrimitive(),n=super.shapecast({...e,intersectsPrimitive:e.intersectsTriangle,scratchPrimitive:t,iterate:this.indirect?g0:f0});return Ln.releasePrimitive(t),n}bvhcast(e,t,n){let{intersectsRanges:i,intersectsTriangles:r}=n,o=Ln.getPrimitive(),a=this.geometry.index,l=this.geometry.attributes.position,c=Ln.getPrimitive(),h=e.geometry.index,u=e.geometry.attributes.position;if(r){if(!(e instanceof s))throw new Error('MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.');let f=(d,p,x,m,g,v,b,_)=>{for(let M=x,E=x+m;M<E;M++){let y=e.resolveTriangleIndex(M);Ft(c,y*3,h,u),c.a.applyMatrix4(t),c.b.applyMatrix4(t),c.c.applyMatrix4(t),c.needsUpdate=!0;for(let S=d,w=d+p;S<w;S++){let T=this.resolveTriangleIndex(S);if(Ft(o,T*3,a,l),o.needsUpdate=!0,r(o,c,T,y,g,v,b,_))return!0}}return!1};if(i){let d=i;i=function(p,x,m,g,v,b,_,M){return d(p,x,m,g,v,b,_,M)?!0:f(p,x,m,g,v,b,_,M)}}else i=f}return super.bvhcast(e,t,{intersectsRanges:i})}intersectsBox(e,t){return Lh.set(e.min,e.max,t),Lh.needsUpdate=!0,this.shapecast({intersectsBounds:n=>Lh.intersectsBox(n),intersectsTriangle:n=>Lh.intersectsTriangle(n)})}intersectsSphere(e){return this.shapecast({intersectsBounds:t=>e.intersectsBox(t),intersectsTriangle:t=>t.intersectsSphere(e)})}closestPointToGeometry(e,t,n={},i={},r=0,o=1/0){return(this.indirect?A0:b0)(this,e,t,n,i,r,o)}closestPointToPoint(e,t={},n=0,i=1/0){return s0(this,e,t,n,i)}};var F2=parseInt("187")>=166,Mo={Mesh:Xe.prototype.raycast,Line:Si.prototype.raycast,LineSegments:xs.prototype.raycast,LineLoop:Ei.prototype.raycast,Points:vs.prototype.raycast,BatchedMesh:ta.prototype.raycast},fn=new Xe,Nh=[];function I0(s,e){if(this.isBatchedMesh)Q1.call(this,s,e);else{let{geometry:t}=this;if(t.boundsTree)t.boundsTree.raycastObject3D(this,s,e);else{let n;if(this instanceof Xe)n=Mo.Mesh;else if(this instanceof xs)n=Mo.LineSegments;else if(this instanceof Ei)n=Mo.LineLoop;else if(this instanceof Si)n=Mo.Line;else if(this instanceof vs)n=Mo.Points;else throw new Error("BVH: Fallback raycast function not found.");n.call(this,s,e)}}}function Q1(s,e){if(this.boundsTrees){let t=this.boundsTrees,n=this._drawInfo||this._instanceInfo,i=this._drawRanges||this._geometryInfo,r=this.matrixWorld;fn.material=this.material,fn.geometry=this.geometry;let o=fn.geometry.boundsTree,a=fn.geometry.drawRange;fn.geometry.boundingSphere===null&&(fn.geometry.boundingSphere=new Jt);for(let l=0,c=n.length;l<c;l++){if(!this.getVisibleAt(l))continue;let h=n[l].geometryIndex;if(fn.geometry.boundsTree=t[h],this.getMatrixAt(l,fn.matrixWorld).premultiply(r),!fn.geometry.boundsTree){this.getBoundingBoxAt(h,fn.geometry.boundingBox),this.getBoundingSphereAt(h,fn.geometry.boundingSphere);let u=i[h];fn.geometry.setDrawRange(u.start,u.count)}fn.raycast(s,Nh);for(let u=0,f=Nh.length;u<f;u++){let d=Nh[u];d.object=this,d.batchId=l,e.push(d)}Nh.length=0}fn.geometry.boundsTree=o,fn.geometry.drawRange=a,fn.material=null,fn.geometry=null}else Mo.BatchedMesh.call(this,s,e)}var $n=(s,e)=>[s[0]-e[0],s[1]-e[1]],Zn=(s,e,t=1)=>[s[0]+e[0]*t,s[1]+e[1]*t],zd=(s,e)=>s[0]*e[0]+s[1]*e[1],ur=(s,e)=>s[0]*e[1]-s[1]*e[0],eE=s=>Math.hypot(s[0],s[1]),rs=(s,e)=>Math.hypot(s[0]-e[0],s[1]-e[1]),Ui=s=>{let e=eE(s)||1;return[s[0]/e,s[1]/e]};function Hd(s,e,t){let n=Ui($n(t,e)),i=$n(s,e);return{u:zd(i,n),h:ur(n,i)}}function kd(s,e){let t=Ui($n(s.b,s.a)),n=o=>Math.max(0,...e.filter(a=>a.id!==s.id&&(rs(a.a,o)<.03||rs(a.b,o)<.03)&&Math.abs(ur(t,Ui($n(a.b,a.a))))>.3).map(a=>a.t/2)),i=n(s.a),r=n(s.b);return{a:[s.a[0]-t[0]*i,s.a[1]-t[1]*i],b:[s.b[0]+t[0]*r,s.b[1]+t[1]*r]}}var tE=[[/bain|sdb|sde|wc|toilet|douche|cuisine|buand|s[ée]choir|bath|kitchen|حمام|مطبخ/i,"carrelage"],[/balcon|terrasse|loggia|garage|شرفة/i,"beton"],[/hall|entr[ée]e|d[ée]gagement|couloir|مدخل/i,"marbre"]],nE=s=>s.length>1&&s.length<40&&/\p{L}{2,}/u.test(s)&&!/^(s|surf\w*|hsp|ht|h)\s*[:=]/i.test(s)&&!/^[\d.,\s]+(m|cm|mm|m2|m²)?$/i.test(s);function L0(s,e=[]){if(!s.murs.length)return[];let t=s.murs.flatMap(m=>[m.a[0],m.b[0]]),n=s.murs.flatMap(m=>[m.a[1],m.b[1]]),i=Math.min(...t)-.6,r=Math.min(...n)-.6,o=Math.max(...t)+.6-i,a=Math.max(...n)+.6-r,l=Math.max(.05,Math.sqrt(o*a/15e5)),c=Math.ceil(o/l),h=Math.ceil(a/l),u=new Int32Array(c*h);for(let m of s.murs){let{a:g,b:v}=kd(m,s.murs),b=Ui($n(v,g)),_=rs(g,v),M=Math.max(m.t/2,l*.71),E=Math.max(0,Math.floor((Math.min(g[0],v[0])-M-i)/l)),y=Math.min(c-1,Math.ceil((Math.max(g[0],v[0])+M-i)/l)),S=Math.max(0,Math.floor((Math.min(g[1],v[1])-M-r)/l)),w=Math.min(h-1,Math.ceil((Math.max(g[1],v[1])+M-r)/l));for(let T=S;T<=w;T++)for(let R=E;R<=y;R++){let I=[i+(R+.5)*l-g[0],r+(T+.5)*l-g[1]],N=I[0]*b[0]+I[1]*b[1];N>=0&&N<=_&&Math.abs(ur(b,I))<=M&&(u[T*c+R]=-1)}}let f=new Int32Array(c*h),d=(m,g)=>{let v=0,b=0,_=M=>{u[M]||(u[M]=g,f[v++]=M)};for(_(m);b<v;){let M=f[b++],E=M%c;E>0&&_(M-1),E<c-1&&_(M+1),M>=c&&_(M-c),M<c*(h-1)&&_(M+c)}return f.slice(0,v)};d(0,1);let p=[];for(let m=0,g=2;m<u.length;m++){if(u[m])continue;let v=d(m,g),b=v.length*l*l;if(b>=.8){let{rects:_,centre:M}=iE(u,c,v,g);p.push({z:g,aire:b,piece:null,centre:[i+(M[0]+.5)*l,r+(M[1]+.5)*l],rects:_.map(([E,y,S,w])=>[i+E*l,r+y*l,S*l,w*l])})}g++}p.sort((m,g)=>g.aire-m.aire);let x=m=>{let g=Math.floor((m[0]-i)/l),v=Math.floor((m[1]-r)/l);return g<0||v<0||g>=c||v>=h?0:u[v*c+g]};return p.forEach((m,g)=>{let v=s.pieces.find(_=>x(_.at)===m.z);if(v){v.at=m.centre,m.piece=v;return}let b=e.filter(_=>nE(_.texte)&&x(_.at)===m.z)[0]?.texte.replace(/\s*[:=]?\s*\d+[.,]\d+\s*m(2|²)\s*$/i,"");m.piece={nom:b||`Pièce ${g+1}`,at:m.centre,sol:tE.find(([_])=>_.test(b??""))?.[1]??"parquet",couleur:"#f3f0ea"}}),p}function iE(s,e,t,n){let i=[],r=new Map;for(let x of t){let m=Math.floor(x/e),g=r.get(m);g?g.push(x%e):r.set(m,[x%e])}let o=new Map;for(let x of[...r.keys()].sort((m,g)=>m-g)){let m=r.get(x).sort((v,b)=>v-b),g=new Map;for(let v=0;v<m.length;){let b=v;for(;b+1<m.length&&m[b+1]===m[b]+1;)b++;let _=m[v]+":"+m[b],M=o.get(_);if(M&&M[1]+M[3]===x)M[3]++,g.set(_,M);else{let E=[m[v],x,m[b]-m[v]+1,1];i.push(E),g.set(_,E)}v=b+1}o=g}let a=new Set,l=x=>[x-1,x+1,x-e,x+e],c=[...t].filter(x=>l(x).some(m=>s[m]!==n)),h=c;for(c.forEach(x=>a.add(x));c.length;){h=c;let x=[];for(let m of c)for(let g of l(m))s[g]===n&&!a.has(g)&&(a.add(g),x.push(g));c=x}let u=h.reduce((x,m)=>x+m%e,0)/h.length,f=h.reduce((x,m)=>x+Math.floor(m/e),0)/h.length,d=x=>Math.hypot(x%e-u,Math.floor(x/e)-f),p=h.reduce((x,m)=>d(m)<d(x)?m:x);return{rects:i,centre:[p%e,Math.floor(p/e)]}}var jn=Uint8Array,So=Uint16Array,sE=Int32Array,D0=new jn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),N0=new jn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),rE=new jn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),U0=function(s,e){for(var t=new So(31),n=0;n<31;++n)t[n]=e+=1<<s[n-1];for(var i=new sE(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)i[r]=r-t[n]<<5|n;return{b:t,r:i}},F0=U0(D0,2),O0=F0.b,oE=F0.r;O0[28]=258,oE[258]=28;var B0=U0(N0,0),aE=B0.b,k2=B0.r,Wd=new So(32768);for(yt=0;yt<32768;++yt)os=(yt&43690)>>1|(yt&21845)<<1,os=(os&52428)>>2|(os&13107)<<2,os=(os&61680)>>4|(os&3855)<<4,Wd[yt]=((os&65280)>>8|(os&255)<<8)>>1;var os,yt,ja=(function(s,e,t){for(var n=s.length,i=0,r=new So(e);i<n;++i)s[i]&&++r[s[i]-1];var o=new So(e);for(i=1;i<e;++i)o[i]=o[i-1]+r[i-1]<<1;var a;if(t){a=new So(1<<e);var l=15-e;for(i=0;i<n;++i)if(s[i])for(var c=i<<4|s[i],h=e-s[i],u=o[s[i]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)a[Wd[u]>>l]=c}else for(a=new So(n),i=0;i<n;++i)s[i]&&(a[i]=Wd[o[s[i]-1]++]>>15-s[i]);return a}),Ka=new jn(288);for(yt=0;yt<144;++yt)Ka[yt]=8;var yt;for(yt=144;yt<256;++yt)Ka[yt]=9;var yt;for(yt=256;yt<280;++yt)Ka[yt]=7;var yt;for(yt=280;yt<288;++yt)Ka[yt]=8;var yt,z0=new jn(32);for(yt=0;yt<32;++yt)z0[yt]=5;var yt;var lE=ja(Ka,9,1);var cE=ja(z0,5,1),Vd=function(s){for(var e=s[0],t=1;t<s.length;++t)s[t]>e&&(e=s[t]);return e},xi=function(s,e,t){var n=e/8|0;return(s[n]|s[n+1]<<8)>>(e&7)&t},Gd=function(s,e){var t=e/8|0;return(s[t]|s[t+1]<<8|s[t+2]<<16)>>(e&7)},hE=function(s){return(s+7)/8|0},uE=function(s,e,t){return(e==null||e<0)&&(e=0),(t==null||t>s.length)&&(t=s.length),new jn(s.subarray(e,t))};var fE=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],vi=function(s,e,t){var n=new Error(e||fE[s]);if(n.code=s,Error.captureStackTrace&&Error.captureStackTrace(n,vi),!t)throw n;return n},dE=function(s,e,t,n){var i=s.length,r=n?n.length:0,o=i*8,a=!t,l=e.i,c=a||l!=2,h=e.f||0,u=e.p||0,f=e.b||0,d=e.l,p=e.d,x=e.m,m=e.n;if(!i||h&&!d)return a?new jn(0):t.subarray(0,e.b||0);a&&(t=new jn(i*3));var g=function(Oe){var qe=t.length;if(Oe>qe){var Je=new jn(Math.max(qe*2,Oe));Je.set(t),t=Je}};do{if(!d){h=xi(s,u,1);var v=xi(s,u+1,3);if(u+=3,v)if(v==1)d=lE,p=cE,x=9,m=5;else if(v==2){var E=xi(s,u,31)+257,y=xi(s,u+10,15)+4,S=E+xi(s,u+5,31)+1;u+=14;for(var w=new jn(S),T=new jn(19),R=0;R<y;++R)T[rE[R]]=xi(s,u+R*3,7);u+=y*3;for(var I=Vd(T),N=(1<<I)-1,L=ja(T,I,1),R=0;R<S;){var U=L[xi(s,u,N)];u+=U&15;var b=U>>4;if(b<16)w[R++]=b;else{var z=0,k=0;for(b==16?(k=3+xi(s,u,3),u+=2,z=w[R-1]):b==17?(k=3+xi(s,u,7),u+=3):b==18&&(k=11+xi(s,u,127),u+=7);k--;)w[R++]=z}}var X=w.subarray(0,E),H=w.subarray(E);x=Vd(X),m=Vd(H),d=ja(X,x,1),p=ja(H,m,1)}else vi(1);else{var b=hE(u)+4,_=s[b-4]|s[b-3]<<8,M=b+_;if(M>i){l&&vi(0);break}c&&g(f+_),t.set(s.subarray(b,Math.min(M,b+t.length-f)),f),e.b=f+=_,e.p=u=M*8,e.f=h;continue}if(u>o){l&&vi(0);break}}c&&g(f+131072);for(var V=(1<<x)-1,$=(1<<m)-1,ie=u;;ie=u){var z=d[Gd(s,u)&V],me=z>>4;if(u+=z&15,u>o){l&&vi(0);break}if(z||vi(2),me<256)t[f++]=me;else if(me==256){ie=u,d=null;break}else{var Z=me-254;if(me>264){var R=me-257,se=D0[R];Z=xi(s,u,(1<<se)-1)+O0[R],u+=se}var be=p[Gd(s,u)&$],Ae=be>>4;be||vi(3),u+=be&15;var H=aE[Ae];if(Ae>3){var se=N0[Ae];H+=Gd(s,u)&(1<<se)-1,u+=se}if(u>o){l&&vi(0);break}c&&g(f+131072);var ge=f+Z;if(f<H){var Ne=r-H,St=Math.min(H,ge);for(Ne+f<0&&vi(3);f<St;++f)t[f]=n[Ne+f]}for(;f<ge;++f)t[f]=t[f-H]}}e.l=d,e.p=ie,e.b=f,e.f=h,d&&(h=1,e.m=x,e.d=p,e.n=m)}while(!h&&(c||f<t.length));return f!=t.length&&a?uE(t,0,f):t.subarray(0,f)};var pE=new jn(0);var mE=function(s){(s[0]!=31||s[1]!=139||s[2]!=8)&&vi(6,"invalid gzip data");var e=s[3],t=10;e&4&&(t+=(s[10]|s[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!s[t++]);return t+(e&2)},gE=function(s){var e=s.length;return(s[e-4]|s[e-3]<<8|s[e-2]<<16|s[e-1]<<24)>>>0};function H0(s,e){var t=mE(s),n=s.length-t-8,i=gE(s);return(n<0||i>n*1032)&&vi(6,"invalid gzip data"),dE(s.subarray(t,-8),{i:2},e&&e.out||new jn(i),e&&e.dictionary)}var xE=typeof TextDecoder<"u"&&new TextDecoder,vE=0;try{xE.decode(pE,{stream:!0}),vE=1}catch{}var yE=1e5,_E=s=>"#"+(s.color?.getHexString()??"cccccc");function k0(s,e,t){let n=s.length/3,i=Uint32Array.from({length:n},(c,h)=>h),r=new Map,o=c=>{for(;i[c]!==c;)c=i[c]=i[i[c]];return c};for(let c=0;c<n;c++){let h=`${Math.round(s[c*3]*1e3)},${Math.round(s[c*3+1]*1e3)},${Math.round(s[c*3+2]*1e3)}`,u=r.get(h);u===void 0?r.set(h,c):i[c]=u}for(let c=0;c<e.length;c+=3){let h=o(e[c]);i[o(e[c+1])]=h,i[o(e[c+2])]=h}let a=o(t),l=new Uint8Array(n);for(let c=0;c<n;c++)o(c)===a&&(l[c]=1);return l}var Uh=class{constructor(e,t,n,i){this.groupe=e;this.mailles=t;this.actifs=n;this.cles=i;let r=new Set;for(let o of t)r.has(o.geometry)&&this.partages.add(o.geometry),r.add(o.geometry)}groupe;mailles;actifs;cles;defaire=new Map;ajouts=new Set;marque=null;partages=new Set;matieres=e=>[...this.cles].filter(([,t])=>t===e).map(([t])=>t);cleDe=e=>this.cles.get(e.material)??"";majActifs(){let e=[...this.mailles,...this.ajouts].filter(t=>t.visible&&t.parent?.visible!==!1);this.actifs.length=0;for(let t of e)this.actifs.push(t)}appliquer(e){this.retirer(e);let t=e.type==="matiere"?this.surMatiere(e):e.type==="piece"?this.surPiece(e):this.surTexte(e);this.defaire.set(e,t),this.majActifs()}retirer(e){this.defaire.get(e)?.(),this.defaire.delete(e),this.majActifs()}surMatiere(e){let t=this.matieres(e.cle).map(i=>({m:i,c:i.color.clone(),map:i.map,o:i.opacity,t:i.transparent,d:i.depthWrite,a:i.alphaTest}));for(let{m:i}of t)e.couleur&&(i.color.set(e.couleur),i.map=null,i.alphaTest=0),e.opacite!==void 0&&(i.opacity=e.opacite,i.transparent=e.opacite<1,i.depthWrite=e.opacite>=1),i.needsUpdate=!0;let n=e.cache?this.mailles.filter(i=>this.cleDe(i)===e.cle&&i.visible):[];for(let i of n)i.visible=!1;return()=>{for(let i of t)i.m.color.copy(i.c),i.m.map=i.map,i.m.opacity=i.o,i.m.transparent=i.t,i.m.depthWrite=i.d,i.m.alphaTest=i.a,i.m.needsUpdate=!0;for(let i of n)i.visible=!0}}surPiece(e){let t=this.mailles[e.maille];if(!t)return()=>{};let n=(f,d)=>{if(e.cache||!e.couleur)return()=>{};let p=t.material.clone();p.color.set(e.couleur),p.map=null,p.alphaTest=0;let x=new Xe(f,p);return x.castShadow=t.castShadow,x.receiveShadow=!0,x.userData.retouche=e,x.name=t.name,d&&(x.matrixAutoUpdate=!1,x.matrix.copy(d)),t.add(x),x.updateMatrixWorld(!0),this.ajouts.add(x),()=>{x.removeFromParent(),p.dispose(),this.ajouts.delete(x)}},i=t;if(i.isInstancedMesh&&e.copie!==void 0){let f=new we,d=new we;i.getMatrixAt(e.copie,f);let p=e.cache?this.mailles.filter(v=>!v.isInstancedMesh||v.count!==i.count?!1:(v.getMatrixAt(e.copie,d),d.elements.every((b,_)=>Math.abs(b-f.elements[_])<1e-5))):[i],x=f.clone();x.elements[13]-=yE;let m=v=>{for(let b of p)b.setMatrixAt(e.copie,v),b.instanceMatrix.needsUpdate=!0,b.computeBoundingSphere(),b.computeBoundingBox()};m(x);let g=n(i.geometry,f);return()=>{g(),m(f)}}if(this.partages.has(t.geometry)){let f=t.material;if(e.cache){let p=t.visible;return t.visible=!1,()=>{t.visible=p}}if(!e.couleur)return()=>{};let d=f.clone();return d.color.set(e.couleur),d.map=null,t.material=d,()=>{t.material=f,d.dispose()}}let r=t.geometry.index,o=r.array,a=k0(t.geometry.attributes.position.array,o,e.sommet),l=[],c=[];for(let f=0;f<o.length;f+=3)a[o[f]]&&o[f]!==o[f+1]&&(l.push(f),c.push(o[f],o[f+1],o[f+2]));let h=this.extrait(t.geometry,c);h.boundsTree=new hr(h);for(let f of l)o[f]=o[f+1]=o[f+2]=0;r.needsUpdate=!0;let u=n(h);return()=>{u(),h.dispose(),l.forEach((f,d)=>{o[f]=c[d*3],o[f+1]=c[d*3+1],o[f+2]=c[d*3+2]}),r.needsUpdate=!0}}extrait(e,t){let n=new Map,i=[],r=t.map(a=>{let l=n.get(a);return l===void 0&&(n.set(a,l=i.length),i.push(a)),l}),o=new mt;for(let a of["position","normal"]){let l=e.attributes[a];l&&o.setAttribute(a,new Ze(i.flatMap(c=>[l.getX(c),l.getY(c),l.getZ(c)]),3))}return o.setIndex(r),o}surTexte(e){let n=`700 ${94.72}px Arial, sans-serif`,i=document.createElement("canvas"),r=i.getContext("2d");r.font=n,i.width=Math.min(4096,Math.ceil(r.measureText(e.texte||" ").width)+128*.5),i.height=128,r=i.getContext("2d"),e.fond&&(r.fillStyle=e.fond,r.fillRect(0,0,i.width,128)),r.font=n,r.fillStyle=e.couleur,r.textAlign="center",r.textBaseline="middle",r.fillText(e.texte,i.width/2,128*.54,i.width-8);let o=new Zi(i);o.colorSpace=Ut,o.anisotropy=8;let a=new kt({map:o,transparent:!e.fond,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),l=new Wn(e.taille*i.width/128,e.taille);l.boundsTree=new hr(l);let c=new Xe(l,a),h=new P(...e.normale).normalize(),u=Math.abs(h.y)>.9?new P(-Math.sin(e.lacet),0,-Math.cos(e.lacet)):new P(0,1,0),f=u.clone().cross(h).normalize();return u.copy(h).cross(f),c.quaternion.setFromRotationMatrix(new we().makeBasis(f,u,h)),c.position.set(...e.pos).addScaledVector(h,.02),c.receiveShadow=!0,c.userData.retouche=e,this.groupe.add(c),c.updateMatrixWorld(!0),this.ajouts.add(c),()=>{c.removeFromParent(),l.dispose(),o.dispose(),a.dispose(),this.ajouts.delete(c)}}designer(e){this.oublier();let t=e.object,n=e.face?e.face.normal.clone():new P(0,1,0),i=t.matrixWorld.clone(),r=t;if(r.isInstancedMesh&&e.instanceId!==void 0){let f=new we;r.getMatrixAt(e.instanceId,f),i.multiply(f)}n.transformDirection(i);let o=t.userData.retouche,a=r.isInstancedMesh||!!o||this.partages.has(t.geometry),l=t.geometry;if(!a){let f=l.index.array,d=k0(l.attributes.position.array,f,e.face.a),p=[];for(let x=0;x<f.length;x+=3)d[f[x]]&&f[x]!==f[x+1]&&p.push(f[x],f[x+1],f[x+2]);l=this.extrait(l,p)}let c=this.marque=new Xe(l,new ln({color:"#ff8a00",transparent:!0,opacity:.45,depthWrite:!1,side:Bt,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,toneMapped:!1}));c.userData.propre=!a,c.matrixAutoUpdate=!1,c.matrix.copy(i),c.renderOrder=5,this.groupe.add(c),c.updateMatrixWorld(!0);let h=new Ke().setFromBufferAttribute(l.attributes.position).applyMatrix4(i).getSize(new P),u=this.cleDe(t)||(o?.type==="piece"?this.cleDe(this.mailles[o.maille]):"");return{nom:t.name||u,matiere:u,maille:this.mailles.indexOf(t),sommet:e.face?.a??0,copie:r.isInstancedMesh?e.instanceId:void 0,taille:h.toArray(),couleur:_E(t.material),point:e.point.toArray(),normale:n.toArray(),deja:o}}oublier(){let e=this.marque;e&&(e.removeFromParent(),e.material.dispose(),e.userData.propre&&e.geometry.dispose(),this.marque=null)}};Xe.prototype.raycast=I0;var fr=1.6,V0=(s,e=0)=>new P(s[0],e,-s[1]),bE=s=>()=>(s=s*16807%2147483647)/2147483647;function ME(s,e){let t=document.createElement("canvas");t.width=t.height=s,e(t.getContext("2d"),bE(7));let n=new Zi(t);return n.wrapS=n.wrapT=wn,n.colorSpace=Ut,n.anisotropy=8,n}var Fh={parquet:{metres:1.6,rugosite:.55,dessin:(s,e)=>{for(let t=0;t<10;t++){let n=t*51.2,i=e()*512;for(let r=-1;r<2;r++){let o=33+e()*7;s.fillStyle=`hsl(${30+e()*3} 36% ${o+18}%)`,s.fillRect(i+r*512,n,512,51.2),s.strokeStyle=`hsl(28 35% ${o+8}% / .35)`;for(let a=0;a<7;a++){let l=n+e()*51;s.beginPath(),s.moveTo(i+r*512,l),s.bezierCurveTo(i+r*512+170,l+e()*6-3,i+r*512+340,l+e()*6-3,i+r*512+512,l),s.stroke()}s.fillStyle="rgb(60 38 20 / .55)",s.fillRect(i+r*512,n,1.5,51.2)}s.fillStyle="rgb(60 38 20 / .5)",s.fillRect(0,n,512,1.5)}}},carrelage:{metres:1.2,rugosite:.35,dessin:(s,e)=>{for(let t=0;t<4;t++)s.fillStyle=`hsl(210 8% ${84+e()*4}%)`,s.fillRect(t%2*256,(t>>1)*256,256,256);s.fillStyle="#b3b8bd";for(let t of[0,256])s.fillRect(t,0,3,512),s.fillRect(0,t,512,3)}},marbre:{metres:1.6,rugosite:.22,dessin:(s,e)=>{s.fillStyle="#ece8e1",s.fillRect(0,0,512,512);for(let t=0;t<26;t++){let n=e()*512,i=e()*512;s.strokeStyle=`rgb(120 110 100 / ${.05+e()*.14})`,s.lineWidth=.5+e()*2,s.beginPath(),s.moveTo(n,i);for(let r=0;r<6;r++)n+=e()*70-15,i+=e()*60-20,s.lineTo(n,i);s.stroke()}s.fillStyle="#cfc9bf",s.fillRect(0,0,512,2),s.fillRect(0,0,2,512)}},beton:{metres:2,rugosite:.9,dessin:(s,e)=>{s.fillStyle="#a9a9a6",s.fillRect(0,0,512,512);for(let t=0;t<5e3;t++)s.fillStyle=`rgb(${e()>.5?"255 255 255":"70 70 70"} / .07)`,s.fillRect(e()*512,e()*512,1+e()*3,1+e()*3)}}};function G0(s){let e=L0(s),t=new pt,n=s.hauteur,i=S=>e.find(w=>w.rects.some(([T,R,I,N])=>S[0]>=T&&S[0]<=T+I&&S[1]>=R&&S[1]<=R+N)),r={mur:[],plinthe:[],bois:[],vantail:[],cadre:[],vitre:[]},o=[],a=new Ie("#e6e0d5"),l=new Ie("#ffffff"),c=(S,w,T,R,I,N,L,U,z=l,k=l,X=l)=>{if(I-R<1e-4||L-N<1e-4)return;let H=new Vn(I-R,L-N,U),V=new Float32Array(72);for(let ie=0;ie<6;ie++)for(let me=0;me<4;me++)(ie===4?z:ie===5?k:X).toArray(V,(ie*4+me)*3);H.setAttribute("color",new It(V,3)),H.rotateY(Math.atan2(T[1],T[0]));let $=Zn(w,T,(R+I)/2);H.translate($[0],(N+L)/2,-$[1]),S.push(H)};for(let S of s.murs){let{a:w,b:T}=kd(S,s.murs),R=Ui($n(T,w)),I=rs(w,T),N=[-R[1],R[0]],L=s.ouvertures.flatMap(X=>{let H=Hd(X.p,w,T),V=Hd(X.q,w,T);if(Math.abs(ur(Ui($n(X.q,X.p)),R))>.08||Math.max(Math.abs(H.h),Math.abs(V.h))>S.t/2+.05)return[];let $=Math.max(0,Math.min(H.u,V.u)),ie=Math.min(I,Math.max(H.u,V.u));return ie-$>.1?[{u0:$,u1:ie,type:X.type}]:[]}),U=(X,H)=>i(Zn(Zn(w,R,X),N,H*(S.t/2+.12))),z=new Set([0,I,...L.flatMap(X=>[X.u0,X.u1])]);for(let X of[-1,1])for(let H=.05,V=U(0,X);H<I;H+=.05){let $=U(H,X);$!==V&&z.add(H-.025),V=$}let k=[...z].sort((X,H)=>X-H);for(let X=0;X+1<k.length;X++){let[H,V]=[k[X],k[X+1]],$=(H+V)/2,ie=L.find(be=>$>be.u0&&$<be.u1),me=be=>{let Ae=U($,be);return Ae?new Ie(Ae.piece.couleur):a},Z=(be,Ae)=>c(r.mur,w,R,H,V,be,Ae,S.t,me(-1),me(1),a);ie?ie.type==="fenetre"?(Z(0,Ba.bas),Z(Math.min(n,Ba.haut),n),c(r.plinthe,w,R,H,V,0,.08,S.t+.024)):Z(Math.min(n,lh),n):(Z(0,n),c(r.plinthe,w,R,H,V,0,.08,S.t+.024));let se=ie?.type==="porte"&&e.length>0&&(!U($,1)||!U($,-1));se&&c(r.vantail,w,R,ie.u0+.05,ie.u1-.05,.005,Math.min(n,lh)-.05,.05),(!ie||ie.type==="fenetre"||se)&&o.push({a:Zn(w,R,H),b:Zn(w,R,V),t:S.t})}for(let X of L){let V=X.type==="fenetre"?.08:S.t+.03,[$,ie]=X.type==="fenetre"?[Ba.bas,Math.min(n,Ba.haut)]:[0,Math.min(n,lh)];if(X.type!=="passage"){let me=X.type==="porte"?r.bois:r.cadre;c(me,w,R,X.u0,X.u0+.05,$,ie,V),c(me,w,R,X.u1-.05,X.u1,$,ie,V),c(me,w,R,X.u0+.05,X.u1-.05,ie-.05,ie,V)}if(X.type==="fenetre"){c(r.cadre,w,R,X.u0+.05,X.u1-.05,$,$+.05,V);let me=Math.max(2,Math.round((X.u1-X.u0)/.8));for(let Z=1;Z<me;Z++){let se=X.u0+(X.u1-X.u0)*Z/me;c(r.cadre,w,R,se-.025,se+.025,$+.05,ie-.05,.07)}c(r.vitre,w,R,X.u0+.05,X.u1-.05,$+.05,ie-.05,.01)}}}let h=(S,w,T=!0)=>{if(!S.length)return null;let R=new Xe(Fg(S),w);return R.castShadow=T,R.receiveShadow=T,t.add(R),R},u=h(r.mur,new kt({vertexColors:!0,roughness:.95}));h(r.plinthe,new kt({color:"#f7f5f1",roughness:.6})),h(r.cadre,new kt({color:"#f4f2ee",roughness:.5})),h(r.vantail,new kt({color:"#a98258",roughness:.55})),h(r.bois,new kt({color:"#8d6a48",roughness:.6})),h(r.vitre,new kt({color:"#cfe6f2",transparent:!0,opacity:.18,roughness:.05,depthWrite:!1}),!1);let f=(S,w,T)=>{let R=[],I=[],N=[],L=[];for(let{x:z,y:k,w:X,h:H}of S){let V=R.length/3;for(let[$,ie]of[[z,k],[z+X,k],[z+X,k+H],[z,k+H]])R.push($,w,-ie),I.push($,ie),N.push(0,T?-1:1,0);L.push(...T?[V,V+2,V+1,V,V+3,V+2]:[V,V+1,V+2,V,V+2,V+3])}let U=new mt;return U.setAttribute("position",new Ze(R,3)),U.setAttribute("normal",new Ze(N,3)),U.setAttribute("uv",new Ze(I,2)),U.setIndex(L),U},d=new Map,p=S=>{if(!d.has(S)){let w=ME(512,Fh[S].dessin);w.repeat.set(1/Fh[S].metres,1/Fh[S].metres),d.set(S,new kt({map:w,roughness:Fh[S].rugosite}))}return d.get(S)},x=u?[u]:[],m=[],g=e.flatMap(S=>S.rects);for(let S of e){let w=new Xe(f(S.rects.map(([T,R,I,N])=>({x:T-.06,y:R-.06,w:I+.12,h:N+.12})),0,!1),p(S.piece.sol));w.receiveShadow=!0,t.add(w),x.push(w)}let v=new Ke;for(let S of s.murs)v.expandByPoint(V0(S.a)).expandByPoint(V0(S.b));v.isEmpty()&&v.set(new P(-3,0,-3),new P(3,0,3)),v.expandByVector(new P(.2,0,.2)),v.min.y=0,v.max.y=n;for(let S of s.ouvertures.filter(w=>w.type!=="fenetre")){let w=Ui($n(S.q,S.p)),T=[];c(T,S.p,w,0,rs(S.p,S.q),-.05,-.004,.45);let R=new Xe(T[0],new kt({color:"#d8d2c8",roughness:.4}));R.receiveShadow=!0,t.add(R),x.push(R)}if(g.length){let S=new Xe(f(g.map(([w,T,R,I])=>({x:w-.06,y:T-.06,w:R+.12,h:I+.12})),n,!0),new kt({color:"#fbfaf8",roughness:1,shadowSide:Bt}));S.castShadow=!0,t.add(S),m.push(S)}let b=v.getCenter(new P),_=new Xe(new oa(120,48).rotateX(-Math.PI/2),new kt({name:"Terrain",color:"#b9c2ab",roughness:1}));_.position.set(b.x,-.12,b.z),_.receiveShadow=!0,t.add(_),x.push(_);let M=.22,E=S=>{for(let w=0;w<3;w++)for(let T of o){let R=Ui($n(T.b,T.a)),I=rs(T.a,T.b),N=$n(S,T.a),L=zd(N,R),U=ur(R,N),z=Math.max(0,Math.min(I,L)),k=Math.max(-T.t/2,Math.min(T.t/2,U)),X=L-z,H=U-k,V=Math.hypot(X,H);if(V>=M)continue;let $=[-R[1],R[0]];V>1e-6?S=Zn(Zn(S,R,X/V*(M-V)),$,H/V*(M-V)):S=Zn(S,$,Math.sign(U||1)*(T.t/2+M-Math.abs(U)))}return S},y=S=>{let w=S.centre,T=48,R=U=>{let z=0;for(;z<30&&i(Zn(w,U,z+.1))===S;)z+=.1;return z},I=-1,N=w,L=0;for(let U=0;U<T;U++){let z=U*2*Math.PI/T,k=[Math.cos(z),Math.sin(z)],X=R(k),H=R([-k[0],-k[1]]),V=Zn(w,k,X),$=s.ouvertures.some(me=>me.type==="fenetre"&&rs(V,Zn(me.p,$n(me.q,me.p),.5))<1.6),ie=X+H+($?1.5:0);ie>I&&(I=ie,N=E(Zn(w,k,-Math.max(0,H-.6))),L=Math.atan2(-k[0],k[1]))}return{nom:S.piece.nom,pos:[N[0],0,-N[1]],lacet:L}};return{groupe:t,toit:m,boite:v,cliquables:x,pieces:e,plan:s,points:e.map(y),avancer:(S,w)=>{let T=E([w.x,-w.z]);return new P(T[0],0,-T[1])}}}function SE(s,e){let t=s.getSize(new P);if(Math.min(t.x,t.z)<40)return null;let n=36,i=new P(0,-1,0),r=[];for(let u=1;u<n;u++)for(let f=1;f<n;f++){let d=e(new P(s.min.x+t.x*u/n,s.max.y+5,s.min.z+t.z*f/n),i,t.y+10);d&&r.push(d.point.clone())}let o=r.map(u=>u.y).sort((u,f)=>u-f)[Math.floor(r.length*.3)],a=r.filter(u=>u.y>o+6);if(!a.length)return null;let l=a.reduce((u,f)=>u.add(f),new P).divideScalar(a.length),c=1/0,h=null;for(let u of r){if(Math.abs(u.y-o)>1.5)continue;let f=Math.min(...a.map(m=>Math.hypot(m.x-u.x,m.z-u.z))),d=new P(l.x-u.x,0,l.z-u.z).normalize(),p=e(new P(u.x,u.y+1.6,u.z),d,60)?.distance??60,x=Math.abs(f-22)+(p<10?50:0);x<c&&(c=x,h={nom:"Départ",pos:[u.x,u.y,u.z],lacet:Math.atan2(-d.x,-d.z)})}return h}async function W0(s){let e=Uint8Array.from(atob(s.glb),g=>g.charCodeAt(0));s.gz&&(e=H0(e));let t=await new ch().parseAsync(e.buffer,""),n=new pt,i=t.scene;s.pivot&&(i.rotation.x=-Math.PI/2),i.scale.multiplyScalar(s.echelle),n.add(i),n.updateMatrixWorld(!0);let r=new Ke().setFromObject(i),o=r.getCenter(new P);i.position.set(-o.x,-r.min.y,-o.z),n.updateMatrixWorld(!0);let a=[],l=new Map;i.traverse(g=>{let v=g;if(v.isMesh){v.castShadow=v.receiveShadow=!0;for(let b of Array.isArray(v.material)?v.material:[v.material])t.scene.userData.skp||(b.side=Bt),b.shadowSide=Bt,l.set(b,b.name||`Matière ${(t.parser.associations.get(b)?.materials??l.size)+1}`),b.transparent&&(v.castShadow=!1);!v.isSkinnedMesh&&v.geometry.attributes.position?.count&&(v.geometry.boundsTree=new hr(v.geometry),a.push(v))}});let c=new Ri;c.firstHitOnly=!0;let h=a.slice(),u=new Ke().setFromObject(i),f=new Uh(n,a,h,l);for(let g of s.retouches??[])f.appliquer(g);let d=(g,v,b)=>(c.set(g,v),c.far=b,c.intersectObjects(h,!1)[0]),p=new P(0,-1,0),x=s.points.slice(),m=x.length?null:SE(u,d);if(m&&x.push(m),!x.length){let g=u.getSize(new P),v=11,b=-1/0,_={nom:"Départ",pos:[0,0,0],lacet:0};for(let M=1;M<v;M++)for(let E=1;E<v;E++){let y=new P(u.min.x+g.x*M/v,Math.min(1.9,u.max.y+.1),u.min.z+g.z*E/v),S=d(y,p,50);if(!S||S.distance<1)continue;let w=new P(y.x,S.point.y+1.2,y.z),T=Array.from({length:12},(L,U)=>{let z=U*Math.PI/6;return{a:z,d:d(w,new P(-Math.sin(z),0,-Math.cos(z)),12)?.distance??12}}),R=Math.min(...T.map(L=>L.d));if(R<.35)continue;let N=(d(w,new P(0,1,0),8)?4:0)+Math.min(R,1.5)*2-Math.hypot(y.x/g.x,y.z/g.z)*3;N>b&&(b=N,_={nom:"Départ",pos:[y.x,S.point.y,y.z],lacet:T.reduce((L,U)=>U.d>L.d?U:L).a})}x.push(_)}return{lumiere:t.scene.userData.skp?.62:void 0,groupe:n,toit:[],boite:u,cliquables:h,retoucheur:f,pieces:[],points:x,avancer(g,v){let b=g.clone();for(let M of["x","z"]){let E=v[M]-b[M];if(Math.abs(E)<1e-6)continue;let y=new P;y[M]=Math.sign(E),[.45,1.1,1.65].some(S=>d(new P(b.x,b.y+S,b.z),y,Math.abs(E)+.25))||(b[M]=v[M])}let _=d(new P(b.x,b.y+.9,b.z),p,6);return _&&(b.y=_.point.y),b}}}var q0={couleur:"#0e7c66",fond:"#ffffff"},X0=(s,e)=>/^#[0-9a-f]{6}$/i.test(s??"")?s:e,Y0=s=>{let[e,t,n]=[1,3,5].map(i=>{let r=parseInt(s.slice(i,i+2),16)/255;return r<=.04045?r/12.92:((r+.055)/1.055)**2.4});return .2126*e+.7152*t+.0722*n},$0=(s,e)=>{let[t,n]=[Y0(s),Y0(e)].sort((i,r)=>r-i);return(t+.05)/(n+.05)},Z0=s=>$0(s,"#ffffff")>=$0(s,"#14181f")?"#ffffff":"#14181f";function Oh(s,e){let t=X0(e.marque?.couleur,q0.couleur),n=X0(e.marque?.fond,q0.fond),i=s.style;i.setProperty("--m",t),i.setProperty("--m-encre",Z0(t)),i.setProperty("--b",n),i.setProperty("--b-encre",Z0(n)),s.dataset.sans=(e.sans??[]).join(" ");let r=s.querySelector(".vv-titre");if(!r)return;let o=document.createElement("span");if(o.textContent=e.titre||"Visite virtuelle",r.replaceChildren(o),e.marque?.logo?.startsWith("data:image/")){let a=document.createElement("img");a.src=e.marque.logo,a.alt="Logo",r.prepend(a)}}var j0=s=>Math.atan2(Math.sin(s),Math.cos(s)),Bh=([s,e],t)=>[s*Math.cos(t)+e*Math.sin(t),e*Math.cos(t)-s*Math.sin(t)];var EE=(s,e)=>{let t=Math.tan(Math.abs(e.tangage)),n=Math.min(40,(e.tangage<0?s.appareil:Math.max(.1,s.plafond-s.appareil))/Math.max(t,1e-4));return[n*Math.sin(e.lacet),n*Math.cos(e.lacet)]};function TE(s){let e=0,t=0;return s.forEach((n,i)=>{let r=s[(i+1)%s.length],o=Math.hypot(r[0]-n[0],r[1]-n[1]),a=4*Math.atan2(r[0]-n[0],r[1]-n[1]);e+=o*Math.cos(a),t+=o*Math.sin(a)}),Math.atan2(t,e)/4}function wE(s){let e=s.length,t=TE(s),n=s.map(a=>Bh(a,-t)),i=[n.map((a,l)=>l),n.map((a,l)=>l)],r=(a,l)=>i[a][l]===l?l:r(a,i[a][l]);for(let a=0;a<e;a++){let l=(a+1)%e,c=Math.abs(n[l][0]-n[a][0]),h=Math.abs(n[l][1]-n[a][1]);if(Math.min(c,h)>.45*Math.max(c,h))continue;let u=c<h?0:1;i[u][r(u,l)]=r(u,a)}let o=[0,1].map(a=>n.map((l,c)=>{let h=r(a,c),u=n.filter((f,d)=>r(a,d)===h).map(f=>f[a]);return u.reduce((f,d)=>f+d,0)/u.length}));return n.map((a,l)=>Bh([o[0][l],o[1][l]],t))}function Kn(s){if(!s||s.coins.length<3)return[];let e=[...s.coins].sort((t,n)=>j0(t.lacet)-j0(n.lacet)).map(t=>EE(s,t));return s.libre?e:wE(e)}var Ja=(s,e)=>{let t=Bh(e,s.cap);return[t[0]+s.x,t[1]+s.y]},qd=(s,e)=>Bh([e[0]-s.x,e[1]-s.y],-s.cap);var AE=s=>[Math.sin(s.lacet)*Math.cos(s.tangage),Math.sin(s.tangage),Math.cos(s.lacet)*Math.cos(s.tangage)],K0=s=>({lacet:Math.atan2(s[0],s[2]),tangage:Math.atan2(s[1],Math.hypot(s[0],s[2]))});function Xd(s,e,t){if(e.length<3)return null;let n=AE(t),i=n[1]<0?-s.appareil/n[1]:n[1]>0?(s.plafond-s.appareil)/n[1]:1/0;return e.forEach((r,o)=>{let a=e[(o+1)%e.length],l=[a[0]-r[0],a[1]-r[1]],c=n[0]*l[1]-n[2]*l[0];if(c>-1e-9)return;let h=(r[0]*l[1]-r[1]*l[0])/c,u=((n[0]*h-r[0])*l[0]+(n[2]*h-r[1])*l[1])/(l[0]**2+l[1]**2);h>0&&u>=-1e-6&&u<=1+1e-6&&(i=Math.min(i,h))}),Number.isFinite(i)&&i<160?[n[0]*i,n[1]*i,n[2]*i]:null}function as(s,e){let t=e.forme?.dans?s.find(n=>n.id===e.forme.dans):void 0;return t?.forme&&!t.forme.dans?t:e}var J0=(s,e)=>{let t=as(s,e);return s.filter(n=>n.forme&&as(s,n)===t)},dr=s=>s.filter(e=>Kn(e.forme).length),Yd=s=>dr(s).filter(e=>as(s,e)===e);function Q0(s){let e=Yd(s).map(d=>Kn(d.forme).map(p=>Ja(d.forme,p)));if(!e.length)return null;let t=e.flat().map(d=>d[0]),n=e.flat().map(d=>d[1]),i=.6,r=Math.min(...t)-i,o=Math.max(...n)+i,a=Math.max(...t)+i-r,l=o-Math.min(...n)+i,c=600/Math.max(a,l),h=d=>d.toFixed(1),u=`<svg xmlns="http://www.w3.org/2000/svg" width="${h(a*c)}" height="${h(l*c)}" viewBox="0 0 ${h(a*c)} ${h(l*c)}"><rect width="100%" height="100%" fill="#f4f6f8"/><path d="${e.map(d=>"M"+d.map(p=>`${h((p[0]-r)*c)} ${h((o-p[1])*c)}`).join("L")+"Z").join("")}" fill="#fff" stroke="#2b3140" stroke-width="${h(Math.max(3,.12*c))}" stroke-linejoin="round"/></svg>`,f=new Set(dr(s).map(d=>d.id));return{plan:{image:"data:image/svg+xml,"+encodeURIComponent(u),l:a*c,h:l*c},lieu:d=>f.has(d.id)?{x:(d.forme.x-r)/a,y:(o-d.forme.y)/l,cap:d.forme.cap}:void 0}}function tx(s){let e=s.contenu;return(s.guide??[]).filter(t=>e.type==="photos"?t.dehors?dr(e.photos).length>0:e.photos.some(n=>n.id===t.photo):!!t.dehors||!!t.pos)}var zh=s=>String(Math.round(s*1e3)/1e3),RE=s=>Math.atan2(Math.sin(s),Math.cos(s));function nx(s){return s.dehors?"#vue=maquette":"#vue="+[s.photo!==void 0?encodeURIComponent(s.photo):(s.pos??[0,0,0]).map(zh).join("_"),zh(RE(s.lacet)),zh(s.tangage),...s.fov?[zh(s.fov)]:[]].join(",")}function Hh(s,e){let t=/^#vue=([^&]+)/.exec(s);if(!t)return null;let n=e.contenu.type==="photos"?e.contenu.photos:null;if(t[1]==="maquette")return n&&!dr(n).length?null:{dehors:!0,lacet:0,tangage:0};let[i,...r]=t[1].split(","),[o,a,l]=r.map(Number);if(!Number.isFinite(o)||!Number.isFinite(a))return null;let c={lacet:o,tangage:Math.max(-1.5,Math.min(1.5,a)),...Number.isFinite(l)?{fov:Math.max(20,Math.min(90,l))}:{}};if(n){let u=i;try{u=decodeURIComponent(i)}catch{return null}return n.some(f=>f.id===u)?{...c,photo:u}:null}let h=i.split("_").map(Number);return h.length===3&&h.every(Number.isFinite)?{...c,pos:h}:null}var ex=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();function ix(s,...e){let t=ex(e.join(" "));return ex(s).split(/\s+/).every(n=>t.includes(n))}function sx(s){let e=(s??"").trim();if(!e||/^[a-z][a-z0-9+.-]*:/i.test(e)&&!/^https?:\/\//i.test(e))return"";try{let t=new URL(/^https?:\/\//i.test(e)?e:"https://"+e);return t.hostname.includes(".")?t.href:""}catch{return""}}var Mt=(s,e="",t="")=>{let n=document.createElement(s);return e&&(n.className=e),t&&(n.textContent=t),n},zn=(s,e,t,n)=>{let i=Mt("button",s,e);return t&&(i.title=t,i.setAttribute("aria-label",t)),i.onclick=n,i};function To(s,e){let t=Mt("div","p360-liens"),n=sx(e.lien);if(n){let r=Mt("a","vv-b","En savoir plus");r.href=n,r.target="_blank",r.rel="noopener",t.append(r)}t.append(zn("vv-b","Fermer","",()=>{s.hidden=!0}));let i=e.image?.startsWith("data:image/")?Mt("img"):null;i&&(i.src=e.image,i.alt=e.titre),s.replaceChildren(...i?[i]:[],Mt("strong","",e.titre),...e.texte?[Mt("p","",e.texte)]:[],t),s.hidden=!1}var Eo=class{constructor(e){this.hote=e;this.tele.append(zn("","‹","Étape précédente",()=>this.sauter(-1)),this.jouer,zn("","›","Étape suivante",()=>this.sauter(1))),this.legende.setAttribute("aria-live","polite"),this.liste.setAttribute("aria-label","Sommaire de la visite"),this.legende.hidden=this.fenetre.hidden=this.liste.hidden=!0,e.racine.append(this.legende,this.traits,this.tele,this.liste,this.fenetre);let t=n=>{n.target.tagName==="CANVAS"&&this.quitter()};e.racine.addEventListener("click",n=>{n.target.closest?.(".p360-chemins, .p360-reperes, .vv-mesure, .vv-menu, .vv-carte, .vv-maq")&&this.quitter()},!0);for(let n of["pointerdown","wheel"])e.racine.addEventListener(n,t,{capture:!0,passive:!0});addEventListener("keydown",this.touche),this.maj()}hote;tele=Mt("div","vg-tele");traits=Mt("div","vg-traits");legende=Mt("div","vg-legende");fenetre=Mt("div","vg-fenetre");liste=Mt("aside","vg-liste");jouer=zn("vg-jouer","▶","Lancer la visite guidée",()=>this.joue?this.pause():this.lancer(this.i>=this.etapes.length?0:this.i));etapes=[];i=0;joue=!1;tour=0;fini=!1;surEtape=e=>{};chercher=zn("vv-b vg-chercher","Sommaire","",()=>this.liste.hidden?this.ouvrirListe():this.fermerListe());partager=zn("vv-b vg-partager","Partager","",()=>this.ouvrirPartage());touche=e=>{e.key==="Escape"?(this.fenetre.hidden=!0,this.fermerListe(),this.joue&&this.pause()):this.joue&&e.key.startsWith("Arrow")&&!/INPUT|TEXTAREA|SELECT/.test(e.target?.tagName??"")&&this.pause()};maj(){this.etapes=tx(this.hote.visite),this.i=Math.min(this.i,this.etapes.length),this.tele.hidden=this.traits.hidden=!this.etapes.length,this.hote.racine.classList.toggle("avec-guide",!!this.etapes.length),this.traits.replaceChildren(...this.etapes.map((e,t)=>{let n=zn("","",`${t+1}. ${e.nom}`,()=>this.joue?this.lancer(t):void this.poser(t));return n.append(Mt("i")),n})),this.remplir(0),this.liste.hidden||this.ouvrirListe()}remplir(e){[...this.traits.children].forEach((t,n)=>{t.firstChild.style.width=(n<this.i?100:n===this.i?e*100:0)+"%",t.classList.toggle("ici",n===this.i)})}dire(e){this.legende.hidden=!e,e&&this.legende.replaceChildren(Mt("strong","",e.nom),...e.texte?[Mt("p","",e.texte)]:[]),this.surEtape(e)}sauter(e){let t=this.etapes.length,n=this.i>=t?e>0?0:t-1:this.legende.hidden&&!this.joue?e>0?this.i:(this.i-1+t)%t:(this.i+e+t)%t;this.joue?this.lancer(n):this.poser(n)}async poser(e){let t=this.etapes[e];if(!t)return;let n=++this.tour;this.i=e,this.remplir(0),this.fenetre.hidden=!0,this.dire(t);try{await this.hote.montrer(t)}catch(i){n===this.tour&&this.erreur(i);return}n===this.tour&&this.remplir(1)}erreur(e){this.pause(),this.legende.replaceChildren(Mt("strong","",e?.message??String(e))),this.legende.hidden=!1}lancer(e=0){this.etapes.length&&this.derouler(e)}async derouler(e){let t=++this.tour,n=()=>t===this.tour&&!this.fini;for(this.joue=!0,this.fenetre.hidden=!0,this.fermerListe(),this.hote.racine.classList.add("guide"),this.jouer.textContent="❚❚",this.jouer.title="Arrêter la visite guidée",this.jouer.setAttribute("aria-label",this.jouer.title),this.i=e;this.i<this.etapes.length;this.i++){let i=this.etapes[this.i];this.remplir(0),this.hote.deriver(!1),this.dire(i);try{await this.hote.montrer(i)}catch(c){n()&&this.erreur(c);return}if(!n())return;let r=this.etapes[this.i+1];r&&this.hote.preparer?.(r),this.hote.deriver(!0);let o=Math.max(2,i.duree)*1e3,a=0,l=performance.now();for(;a<o;){if(await new Promise(requestAnimationFrame),!n())return;let c=performance.now();a+=Math.min(100,c-l),l=c,this.remplir(Math.min(1,a/o))}}this.arreter(),this.remplir(1),this.dire(null),this.ouvrirFin()}arreter(){this.tour++,this.joue=!1,this.hote.deriver(!1),this.hote.racine.classList.remove("guide"),this.jouer.textContent="▶",this.jouer.title="Lancer la visite guidée",this.jouer.setAttribute("aria-label",this.jouer.title)}quitter(){this.joue?this.pause():this.legende.hidden||(this.tour++,this.dire(null))}pause(){this.joue&&(this.arreter(),this.legende.hidden=!0,this.surEtape(null))}ouvrir(e,...t){this.fenetre.replaceChildren(zn("vg-x","×","Fermer",()=>{this.fenetre.hidden=!0}),Mt("strong","",e),...t),this.fenetre.hidden=!1}ouvrirFin(){let e=Mt("div","p360-liens");e.append(zn("vv-b","Recommencer","",()=>this.lancer(0)),zn("vv-b","Partager","",()=>this.ouvrirPartage()),zn("vv-b vv-contact","Visiter librement","",()=>{this.fenetre.hidden=!0})),this.ouvrir("La visite guidée est terminée",Mt("p","","Continuez à votre rythme : glissez pour regarder autour, touchez un endroit pour y aller."),e)}ouvrirPartage(){if(this.pause(),this.fermerListe(),!/^https?:$/.test(location.protocol)||/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname))return this.ouvrir("Partager la visite",Mt("p","","Le lien de partage fonctionne quand la visite est sur Internet. Ici, la visite est ouverte depuis un ordinateur : envoyez plutôt le fichier."));let e=this.hote.vue(),t=location.href.split("#")[0],n=Mt("input"),i=Mt("label","vg-case"),r=Mt("input"),o=Mt("div","p360-liens"),a=this.hote.visite.titre||"Visite virtuelle";n.readOnly=!0,n.setAttribute("aria-label","Lien de la visite"),r.type="checkbox",i.append(r,"Ouvrir exactement sur cette vue");let l=()=>{let c=n.value=t+(r.checked?nx(e):""),h=encodeURIComponent(c),u=(d,p)=>{let x=Mt("a","vv-b",d);return x.href=p,x.target="_blank",x.rel="noopener",x},f=zn("vv-b vv-contact","Copier le lien","",()=>{n.select(),(navigator.clipboard?.writeText(c)??Promise.reject()).catch(()=>{if(!document.execCommand("copy"))throw 0}).then(()=>{f.textContent="Lien copié"},()=>{f.textContent="Faites Ctrl + C"})});o.replaceChildren(f,u("WhatsApp",`https://wa.me/?text=${encodeURIComponent(a+" ")}${h}`),u("Facebook",`https://www.facebook.com/sharer/sharer.php?u=${h}`),u("E-mail",`mailto:?subject=${encodeURIComponent(a)}&body=${h}`))};r.onchange=l,l(),this.ouvrir("Partager la visite",n,i,o)}fermerListe(){this.liste.hidden=!0,this.hote.racine.classList.remove("avec-liste")}ouvrirListe(){this.pause(),this.fenetre.hidden=!0;let e=Mt("input"),t=Mt("div","vg-corps");e.type="search",e.placeholder="Rechercher",e.setAttribute("aria-label","Rechercher dans la visite");let n=[["Visite guidée",this.etapes.map((o,a)=>({nom:`${a+1}. ${o.nom}`,plus:"",texte:o.texte,f:()=>this.poser(a)}))],["Pièces",this.hote.lieux().map(o=>({nom:o.nom,plus:"",texte:"",f:()=>o.ouvrir()}))],["Informations",this.hote.etiquettes().map(o=>({nom:o.titre,plus:o.ou,texte:o.texte,f:()=>o.ouvrir()}))]],i=()=>{let o=n.flatMap(([a,l])=>{let c=l.filter(h=>ix(e.value,h.nom,h.plus,h.texte));return c.length?[Mt("h4","",`${a} (${c.length})`),...c.map(h=>{let u=zn("",h.nom,"",()=>{this.legende.hidden=!0,this.tour++,Promise.resolve(h.f()).catch(f=>this.erreur(f)),this.hote.racine.clientWidth<760&&this.fermerListe()});return h.plus&&u.append(Mt("small","",h.plus)),u})]:[]});t.replaceChildren(...o.length?o:[Mt("p","","Rien trouvé. Essayez un autre mot.")])};e.oninput=i,i();let r=Mt("div","vg-haut");r.append(e,zn("vg-x","×","Fermer le sommaire",()=>this.fermerListe())),this.liste.replaceChildren(r,t),this.liste.hidden=!1,this.hote.racine.classList.add("avec-liste")}detruire(){this.fini=!0,this.tour++,removeEventListener("keydown",this.touche)}};var kh=`.vv { position: absolute; inset: 0; overflow: hidden; background: #cfe2ee; font: 14px/1.4 "Segoe UI", system-ui, sans-serif; color: #1c2230; }
.vv canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; touch-action: none; cursor: grab; outline: none; }
.vv canvas:active { cursor: grabbing; }
.vv [hidden] { display: none !important; }
.vv-titre { position: absolute; top: 14px; left: 16px; max-width: 45%; display: flex; align-items: center; gap: 12px; font-size: 18px; font-weight: 600; color: #fff; text-shadow: 0 1px 6px rgb(0 0 0 / .55); pointer-events: none; }
.vv-titre img { height: 84px; max-width: 220px; object-fit: contain; border-radius: 8px; flex: none; }
.vv-barre { position: absolute; top: 12px; right: 12px; display: flex; gap: 8px; flex-wrap: wrap; justify-content: flex-end; max-width: 52%; }
.vv-b, .vv-menu button { border: 0; border-radius: 8px; padding: 9px 13px; min-height: 40px; font: inherit; font-weight: 600; color: var(--b-encre); background: color-mix(in srgb, var(--b) 94%, transparent); cursor: pointer; text-decoration: none; box-sizing: border-box; display: inline-flex; align-items: center; }
.vv-b:hover, .vv-menu button:hover { background: color-mix(in srgb, var(--b) 88%, var(--b-encre)); }
.vv-b:focus-visible, .vv-menu button:focus-visible { outline: 3px solid var(--m); outline-offset: 2px; }
.vv-contact { background: var(--m); color: var(--m-encre); }
.vv-contact:hover { background: color-mix(in srgb, var(--m) 85%, var(--m-encre)); }
.vv-menu { position: absolute; left: 12px; right: 12px; bottom: 34px; display: flex; gap: 8px; overflow-x: auto; justify-content: safe center; scrollbar-width: none; }
.vv-menu button { white-space: nowrap; flex: none; }
.vv-carte { position: absolute; right: 12px; bottom: 88px; width: 190px; padding: 8px; background: rgb(255 255 255 / .9); border-radius: 8px; cursor: pointer; }
.vv-carte svg { display: block; width: 100%; max-height: 190px; }
.vv[data-mode="maquette"] .vv-carte { display: none; }
.vv-coupe { position: absolute; left: 12px; bottom: 88px; display: none; gap: 6px; flex-direction: column; background: rgb(255 255 255 / .93); border-radius: 8px; padding: 10px 12px; font-weight: 600; }
.vv[data-mode="maquette"] .vv-coupe { display: flex; }
.vv-b[hidden] { display: none; }
.vv-orbite { position: absolute; right: 12px; bottom: 88px; display: none; grid-template-columns: repeat(3, 40px); gap: 4px; background: rgb(255 255 255 / .93); border-radius: 8px; padding: 6px; }
.vv[data-mode="maquette"] .vv-orbite { display: grid; }
.vv-orbite button { height: 40px; border: 0; border-radius: 6px; background: #f1f3f5; font: 600 18px/1 system-ui, sans-serif; cursor: pointer; color: #1d2633; }
.vv-orbite button:hover { background: #e2e7ec; }
.vv-orbite button[aria-pressed="true"] { background: var(--m); color: #fff; }
.vv-coupe input { width: 170px; accent-color: var(--m); }
.vv-note { position: absolute; left: 0; right: 0; bottom: 10px; text-align: center; font-size: 12px; color: #fff; text-shadow: 0 1px 4px rgb(0 0 0 / .8); pointer-events: none; }
.vv-aide { position: absolute; left: 50%; top: 112px; transform: translateX(-50%); width: max-content; max-width: 86%; background: rgb(28 34 48 / .82); color: #fff; border-radius: 8px; padding: 9px 14px; opacity: 0; pointer-events: none; text-align: center; }
.vv-aide.on { animation: vv-aide 6s; }
@keyframes vv-aide { 8%, 80% { opacity: 1; } }
.vv-voile { position: absolute; inset: 0; background: #10141c; opacity: 0; pointer-events: none; transition: opacity .2s; }
.vv-voile.on { opacity: 1; }
@media (max-width: 640px) { .vv-carte { width: 120px; } .vv-aide { top: 124px; } .vv-titre { font-size: 15px; flex-direction: column; align-items: flex-start; gap: 5px; } .vv-titre img { height: 54px; max-width: 140px; } .vv-b { padding: 8px 10px; font-size: 13px; } }

.vv[data-sans~="titre"] .vv-titre, .vv[data-sans~="menu"] .vv-menu, .vv[data-sans~="maquette"] .vv-maq, .vv[data-sans~="plein"] .vv-plein, .vv[data-sans~="whatsapp"] .vv-contact { display: none; }
`;var Vh=`/* Visite guidée, sommaire et partage : communs aux photos 360° et à la 3D. */
.vg-tele { position: absolute; left: 12px; bottom: 88px; display: flex; background: color-mix(in srgb, var(--b) 94%, transparent); border-radius: 24px; box-shadow: 0 2px 10px rgb(0 0 0 / .3); z-index: 2; }
.vg-tele button { width: 46px; height: 46px; border: 0; border-radius: 50%; background: none; color: var(--b-encre); font: 700 22px/1 system-ui, sans-serif; cursor: pointer; padding: 0; }
.vg-tele .vg-jouer { background: var(--m); color: var(--m-encre); font-size: 17px; }
.vg-tele button:hover:not(.vg-jouer) { background: color-mix(in srgb, var(--b) 80%, var(--b-encre)); }
.vg-tele button:focus-visible, .vg-traits button:focus-visible, .vg-liste button:focus-visible, .vg-x:focus-visible { outline: 3px solid var(--m); outline-offset: 2px; }
.vg-traits { position: absolute; left: 12px; right: 12px; bottom: 8px; display: flex; gap: 6px; opacity: 0; pointer-events: none; transition: opacity .25s; z-index: 2; }
.guide .vg-traits { opacity: 1; pointer-events: auto; }
.vg-traits button { position: relative; flex: 1; height: 22px; min-height: 0; padding: 0; border: 0; border-radius: 0; background: none !important; cursor: pointer; min-width: 4px; }
.vg-traits button::before { content: ""; position: absolute; left: 0; right: 0; top: 9px; height: 4px; background: rgb(255 255 255 / .6); box-shadow: 0 0 3px rgb(0 0 0 / .5); }
.vg-traits i { position: absolute; left: 0; top: 9px; height: 4px; width: 0; background: var(--m); }
.vg-legende { position: absolute; left: 50%; bottom: 46px; transform: translateX(-50%); width: max-content; max-width: min(620px, 62%); background: rgb(20 23 29 / .82); color: #fff; border-radius: 10px; padding: 10px 18px; text-align: center; z-index: 2; box-sizing: border-box; }
.vg-legende strong { font-size: 18px; }
.vg-legende p { margin: 4px 0 0; white-space: pre-line; }
.vv:not(.guide) .vg-legende { bottom: 196px; }
.guide .vv-menu, .guide .p360-chemins, .guide .vv-carte, .guide .p360-reperes, .guide .vv-barre, .guide .p360-lecture, .guide .vv-coupe, .guide .vv-note, .guide .p360-cercle { display: none !important; }
.guide .vg-tele { bottom: 40px; }
.guide .vv-aide { visibility: hidden; }
.vg-fenetre { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); width: min(460px, 92%); box-sizing: border-box; background: #fff; color: #1c2230; border-radius: 12px; padding: 22px; display: grid; gap: 14px; box-shadow: 0 10px 50px rgb(0 0 0 / .45); z-index: 5; }
.vg-fenetre > strong { font-size: 20px; padding-right: 36px; }
.vg-fenetre p { margin: 0; }
.vg-fenetre .vv-b:not(.vv-contact) { background: #eceff3; color: #1c2230; }
.vg-fenetre input:not([type="checkbox"]) { font: inherit; padding: 10px; border: 1px solid #b9c1cd; border-radius: 8px; width: 100%; box-sizing: border-box; }
.vg-case { display: flex; gap: 8px; align-items: center; }
.vg-x { width: 36px; height: 36px; border: 0; border-radius: 50%; background: none; color: inherit; font: 24px/1 system-ui, sans-serif; cursor: pointer; flex: none; }
.vg-fenetre > .vg-x { position: absolute; right: 12px; top: 14px; }
.vg-x:hover { background: #eceff3; }
.vg-liste { position: absolute; top: 0; right: 0; bottom: 0; width: min(340px, 100%); box-sizing: border-box; background: #fff; color: #1c2230; display: flex; flex-direction: column; box-shadow: -6px 0 30px rgb(0 0 0 / .3); z-index: 4; }
.vg-haut { display: flex; gap: 8px; padding: 12px; border-bottom: 1px solid #dde2e9; }
.vg-haut input { flex: 1; min-width: 0; font: inherit; padding: 9px 12px; border: 1px solid #b9c1cd; border-radius: 8px; }
.vg-corps { overflow-y: auto; padding: 6px 12px 20px; display: grid; align-content: start; gap: 2px; }
.vg-corps h4 { margin: 14px 0 4px; font-size: 14px; color: #566072; }
.vg-corps button { text-align: left; border: 0; background: none; font: inherit; font-weight: 600; color: inherit; padding: 10px; border-radius: 8px; cursor: pointer; display: grid; }
.vg-corps button:hover { background: #eef1f5; }
.vg-corps small { font-weight: 400; color: #566072; }
.avec-liste .vv-barre, .avec-liste .vv-carte { visibility: hidden; }
.avec-guide .vv-coupe { bottom: 150px; }
.p360 .vg-tele { bottom: 68px; }
.p360.guide .vg-tele { bottom: 40px; }
.p360.travail .vg-tele, .p360.viseur .vg-tele { display: none; }
.p360:has(.p360-lecture:not([hidden])):not(.guide) .vg-tele { bottom: 120px; }
.vv[data-sans~="guide"] .vg-tele, .vv[data-sans~="guide"] .vg-traits, .vv[data-sans~="sommaire"] .vg-chercher, .vv[data-sans~="partage"] .vg-partager { display: none; }
@media (max-width: 640px) { .guide .vg-legende { bottom: 96px; max-width: 92%; } .p360:not(.guide) .vg-tele { bottom: 196px; } .vv:not(.p360):not(.guide) .vg-tele { bottom: 92px; } .vv:not(.guide) .vg-legende { bottom: 250px; max-width: 92%; } }

/* Informations : bulle et repère. */
.p360-reperes { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }
.p360-reperes button { position: absolute; left: 0; top: 0; pointer-events: auto; cursor: pointer; border: 0; font: inherit; font-weight: 600; color: #fff; }
.p360-info { width: 40px; height: 40px; border-radius: 50%; background: #fff; color: #1c2230 !important; font: 700 20px Georgia, serif !important; box-shadow: 0 2px 10px rgb(0 0 0 / .45); }
.p360-info::after { content: attr(data-nom); position: absolute; left: 50%; bottom: calc(100% + 6px); transform: translateX(-50%); background: rgb(20 23 29 / .88); color: #fff; font: 600 13px/1.3 "Segoe UI", system-ui, sans-serif; padding: 5px 9px; border-radius: 6px; white-space: nowrap; opacity: 0; pointer-events: none; transition: opacity .15s; }
.p360-info:hover::after, .p360-info:focus-visible::after { opacity: 1; }
.p360-reperes button:focus-visible { outline: 3px solid #fff; outline-offset: 3px; border-radius: 10px; }
.p360-bulle { position: absolute; left: 50%; bottom: 76px; transform: translateX(-50%); width: min(420px, 90%); max-height: 74%; overflow-y: auto; box-sizing: border-box; background: #fff; border-radius: 10px; padding: 16px 18px; display: grid; gap: 8px; box-shadow: 0 6px 30px rgb(0 0 0 / .35); z-index: 3; }
.p360-bulle strong { font-size: 17px; }
.p360-bulle img { width: 100%; max-height: 260px; object-fit: contain; border-radius: 6px; background: #eef1f5; }
.p360-bulle p { margin: 0; white-space: pre-line; }
.p360-bulle .vv-b { justify-self: end; background: #eceff3; color: #1c2230; }
.p360-liens { display: flex; flex-wrap: wrap; gap: 8px; justify-content: flex-end; }
`;var $d={personne:1.2,decoupe:1.2,voiture:4,chien:1.5,chat:.8,oiseau:3};function rx(s,e){let t=s.trajet;if(!t||t.length<2)return{x:s.pos[0],z:s.pos[2],lacet:s.lacet};let n=t.slice(1).map((d,p)=>Math.hypot(d[0]-t[p][0],d[1]-t[p][1])),i=n.reduce((d,p)=>d+p,0);if(i<1e-6)return{x:t[0][0],z:t[0][1],lacet:s.lacet};let r=e*(s.vitesse??$d[s.genre])%(2*i),o=r>i;o&&(r=2*i-r);let a=0;for(;a<n.length-1&&r>n[a];)r-=n[a],a++;let l=t[a],c=t[a+1],h=Math.min(1,r/(n[a]||1)),u=(c[0]-l[0])*(o?-1:1),f=(c[1]-l[1])*(o?-1:1);return{x:l[0]+(c[0]-l[0])*h,z:l[1]+(c[1]-l[1])*h,lacet:Math.atan2(u,f)}}var IE=["#f1c9a5","#d9a77c","#b07a52","#8a5a3b","#e8b896","#6b4429"],LE=["#34465a","#8c4a3a","#e6e1d8","#4a5e4c","#5d5170","#b59a6a"],DE=["#2b2f36","#4b5a6e","#8a7a64","#1f2a3a","#6e6e6e","#3a2f28"],NE=["#2a1d15","#5a3a22","#a07a4a","#1a1a1a","#8b8b8b","#3d2a1c"],UE=["#e8e8e6","#1c1f24","#8e9399","#9c1d22","#1f3f6e","#b9b2a3"],FE=["#c69c6d","#3b2c22","#f0ebe2","#8a8a8a","#a8642e","#222222"],ox=new Map,Jn=(s,e,t=.8,n={})=>{let i=s+e,r=ox.get(i);return r||(r=new kt({name:s,color:e,roughness:t,...n}),ox.set(i,r)),r},qt=(s,e,t=0,n=0,i=0)=>{let r=new Xe(s,e);return r.position.set(t,n,i),r},Zd=(s,e,t,n,i,r)=>{let o=new pt;return o.position.set(n,i,r),o.add(qt(new Ki(s,e-2*s,4,10),t,0,-e/2,0)),o};function OE(s){let e=s.variante,t=1.55+e*37%31/100,n=new pt,i=Jn("peau",IE[e%6],.6),r=Jn("tissu haut",s.couleur??LE[e*5%6],.9),o=Jn("tissu bas",DE[e*7%6],.9),a=new pt;a.scale.setScalar(t/1.75),n.add(a);let l=[-1,1].map(d=>Zd(.068,.88,o,d*.09,.92,0)),c=[-1,1].map(d=>Zd(.042,.6,r,d*.215,1.43,0));l.forEach(d=>d.add(qt(new Vn(.11,.07,.24),Jn("chaussure","#1d1d1d",.5),0,-.84,.05))),c.forEach(d=>d.add(qt(new Ti(.042,10,8),i,0,-.61,0)));let h=new ga([[.001,.86],[.15,.88],[.16,.98],[.14,1.1],[.17,1.28],[.2,1.4],[.17,1.46],[.07,1.5],[.001,1.5]].map(([d,p])=>new J(d,p)),20);h.scale(1,1,.62),a.add(...l,...c,qt(h,r),qt(new ys(.045,.055,.1,10),i,0,1.53,0));let u=qt(new Ti(.11,18,14),i,0,1.64,.01);u.scale.set(.9,1.1,1);let f=qt(new Ti(.115,18,10,0,Math.PI*2,0,Math.PI/1.8),Jn("cheveux",NE[e*3%6],.7),0,1.66,-.005);return f.scale.set(.92,1.1,1.04),a.add(u,f),{o:n,e:s,pas:d=>{let p=Math.sin(d/.7*Math.PI)*.45;l[0].rotation.x=p,l[1].rotation.x=-p,c[0].rotation.x=-p*.8,c[1].rotation.x=p*.8,a.position.y=Math.abs(Math.cos(d/.7*Math.PI))*.025}}}function BE(s){let e=new pt,t=s.variante,n=Jn("carrosserie laquée",s.couleur??UE[t%6],.25,{metalness:.6}),i=Jn("vitre teintée","#1d2a33",.05,{transparent:!0,opacity:.45}),r=4.3,o=1.8,a=new Xs([[-2.15,.3],[-2.15,.85],[-1.95,.95],[-.9,1],[-.45,1.42],[.75,1.44],[1.35,1],[2.05,.9],[2.15,.6],[2.12,.3]].map(([p,x])=>new J(p,x))),l=new qr(a,{depth:o-.16,bevelEnabled:!0,bevelThickness:.08,bevelSize:.06,bevelSegments:3,curveSegments:6});l.translate(0,0,-(o-.16)/2).rotateY(-Math.PI/2),e.add(qt(l,n));let c=new Xs([[-.85,1.02],[-.42,1.38],[.72,1.4],[1.28,1.02]].map(([p,x])=>new J(p,x))),h=new qr(c,{depth:o-.02,bevelEnabled:!1});h.translate(0,0,-(o-.02)/2).rotateY(-Math.PI/2),e.add(qt(h,i));let u=Jn("pneu","#151515",.9),f=Jn("jante alu","#b8bcc0",.3,{metalness:.8}),d=[];for(let p of[-1.35,1.35])for(let x of[-1,1]){let m=new pt;m.position.set(x*(o/2-.12),.33,p),m.add(qt(new ys(.33,.33,.22,24).rotateZ(Math.PI/2),u),qt(new ys(.21,.21,.24,6).rotateZ(Math.PI/2),f)),e.add(m),d.push(m)}for(let p of[-1,1])e.add(qt(new Vn(.32,.1,.04),Jn("phare","#fffbe8",.1,{emissive:"#fff6d0",emissiveIntensity:.4}),p*.6,.75,r/2+.06)),e.add(qt(new Vn(.3,.08,.04),Jn("feu arrière","#8a0d0d",.3),p*.62,.82,-r/2-.05));return{o:e,e:s,pas:p=>{for(let x of d)x.rotation.x=p/.33}}}function zE(s,e){let t=new pt,n=Jn("poil",s.couleur??FE[s.variante%6],.95),i=e?.55:.75+s.variante%3*.12,r=new pt;r.scale.setScalar(i),t.add(r),r.add(qt(new Ki(.15,.45,4,12).rotateX(Math.PI/2),n,0,.5,0));let o=new pt;o.position.set(0,.68,.38),r.add(o),o.add(qt(new Ti(.12,14,10),n),qt(new Ki(.055,.1,4,8).rotateX(Math.PI/2),n,0,-.03,.12));for(let c of[-1,1])o.add(qt(e?new aa(.04,.09,6):new Ti(.05,8,6),n,c*.07,e?.12:.06,-.02).rotateZ(-c*.3));let a=[[-1,1],[1,1],[-1,-1],[1,-1]].map(([c,h])=>Zd(.04,.42,n,c*.09,.44,h*.24));r.add(...a);let l=qt(new Ki(.03,e?.4:.25,4,8),n,0,.62,-.38);return l.rotation.x=e?-.3:-.9,r.add(l),{o:t,e:s,pas:(c,h)=>{let u=Math.sin(c/(e?.25:.35)*Math.PI)*.5;a[0].rotation.x=a[3].rotation.x=u,a[1].rotation.x=a[2].rotation.x=-u,l.rotation.z=Math.sin(h*3)*.3}}}function HE(s){let e=new pt,t=Jn("plumes",["#3a3a3a","#7a5a3a","#e8e6e0"][s.variante%3],.9);e.add(qt(new Ki(.05,.12,4,8).rotateX(Math.PI/2),t),qt(new Ti(.04,8,6),t,0,.03,.1));let n=[-1,1].map(i=>{let r=new pt;return r.add(qt(new Vn(.22,.01,.1),t,i*.11,0,0)),e.add(r),r});return{o:e,e:s,pas:(i,r)=>{let o=Math.sin(r*14+s.variante)*.7;n[0].rotation.z=o,n[1].rotation.z=-o}}}var ax=new Map;function kE(s){let e=Math.max(1,s.images??1),t=s.hauteur??1.7,n=t*(s.rapport??.4),i=ax.get(s.image??"");i||(i=new Image,i.src="data:image/png;base64,"+(s.image??""),ax.set(s.image??"",i));let r=document.createElement("canvas"),o=new Zi(r);o.colorSpace=Ut;let a=-1,l=u=>{if(!i.complete||!i.naturalWidth||u===a)return;a=u;let f=i.naturalWidth/e;r.width=Math.round(f),r.height=i.naturalHeight;let d=r.getContext("2d");d.clearRect(0,0,r.width,r.height),d.drawImage(i,u*f,0,f,r.height,0,0,r.width,r.height),o.needsUpdate=!0};i.complete?l(0):i.addEventListener("load",()=>l(0),{once:!0});let c=new kt({name:"personnage découpé",map:o,alphaTest:.5,side:Bt,roughness:.9}),h=new pt;return h.add(qt(new Wn(n,t),c,0,t/2,0)),h.userData.face=!0,{o:h,e:s,pas:(u,f)=>l(e>1?Math.floor(f*8)%e:0)}}var Gh=class{groupe=new pt;l;bouge;constructor(e){this.groupe.name="Vie",this.l=e.map(t=>t.genre==="voiture"?BE(t):t.genre==="chien"||t.genre==="chat"?zE(t,t.genre==="chat"):t.genre==="oiseau"?HE(t):t.genre==="decoupe"?kE(t):OE(t));for(let t of this.l)t.o.userData.vivant=t.e.id,this.groupe.add(t.o);this.bouge=e.some(t=>(t.trajet?.length??0)>1||t.genre==="oiseau"||(t.images??1)>1||t.genre==="chien"||t.genre==="chat"),this.temps(0)}temps(e,t){for(let n of this.l){let i=rx(n.e,e),r=(n.e.trajet?.length??0)>1;n.o.position.set(i.x,n.e.pos[1],i.z),n.o.rotation.y=i.lacet,n.e.genre==="oiseau"&&r&&(n.o.position.y+=Math.sin(e*1.3+n.e.variante)*.4),n.pas(r?e*(n.e.vitesse??$d[n.e.genre]):0,e),n.o.userData.face&&t&&(n.o.rotation.y=Math.atan2(t.x-i.x,t.z-i.z))}this.groupe.updateMatrixWorld(!0)}detruire(){this.groupe.traverse(e=>{let t=e;if(t.isMesh){t.geometry.dispose();let n=t.material;n.name==="personnage découpé"&&(n.map?.dispose(),n.dispose())}}),this.groupe.clear()}};var Nt=(s,e="",t="")=>{let n=document.createElement(s);return e&&(n.className=e),t&&(n.textContent=t),n},lx=()=>Math.min(devicePixelRatio,matchMedia("(pointer: coarse)").matches?1.25:1.75),Wh=class{constructor(e,t){this.parent=e;this.visite=t;let n=Nt("style");n.textContent=kh+Vh,this.rendu=new io({antialias:!0,powerPreference:"high-performance"}),this.rendu.setPixelRatio(lx()),this.rendu.shadowMap.enabled=!0,this.rendu.shadowMap.autoUpdate=!1,this.rendu.toneMapping=Ta,this.rendu.toneMappingExposure=1.1,this.rendu.clippingPlanes=[this.coupe],this.rendu.domElement.tabIndex=0,this.rendu.domElement.setAttribute("aria-label","Visite 3D : flèches du clavier pour avancer, glisser pour regarder"),this.orbite=new oh(this.cam,this.rendu.domElement),this.orbite.enabled=!1,this.orbite.maxPolarAngle=1.5,this.orbite.addEventListener("change",()=>{this.aDessiner=3});let i=Nt("div","vv-titre"),r=Nt("div","vv-barre"),o=Nt("button","vv-b vv-plein","Plein écran");this.bMode.onclick=()=>this.changerMode(this.mode==="marche"?"maquette":"marche"),o.onclick=()=>document.fullscreenElement?document.exitFullscreen():this.racine.requestFullscreen?.(),r.append(this.bMode,o,this.bSon),this.bSon.onclick=h=>{h.stopPropagation(),this.sonVoulu=!this.arreterSon,this.jouerSon(this.sonVoulu)},this.majSon();let a=(t.contact??"").replace(/[^\d]/g,"").replace(/^00/,"").replace(/^0/,"213");if(a.length>=9){let h=Nt("a","vv-b vv-contact","WhatsApp");h.href=`https://wa.me/${a}?text=${encodeURIComponent(`Bonjour, je suis intéressé par « ${t.titre} ».`)}`,h.target="_blank",h.rel="noopener",r.append(h)}this.curseur.type="range",this.curseur.min="0.3",this.curseur.step="0.05",this.curseur.oninput=()=>{this.coupe.constant=Number(this.curseur.value),this.aDessiner=3},this.boiteCoupe.append(this.curseur);let l=Nt("div","vv-orbite"),c=(h,u,f)=>{let d=Nt("button","",h);return d.title=u,d.setAttribute("aria-label",u),d.onclick=f,d};this.bTour.title="Tour complet",this.bTour.setAttribute("aria-label","Tour complet, sur 360°"),this.bTour.setAttribute("aria-pressed","false"),this.bTour.onclick=()=>this.tourner(!this.tourne),this.rendu.domElement.addEventListener("pointerdown",()=>{this.tourne&&this.tourner(!1)}),l.append(Nt("span"),c("↑","Voir de plus haut",()=>this.orbiter(0,-10)),Nt("span"),c("↶","Tourner vers la gauche",()=>this.orbiter(-15,0)),this.bTour,c("↷","Tourner vers la droite",()=>this.orbiter(15,0)),Nt("span"),c("↓","Voir de plus bas",()=>this.orbiter(0,10)),Nt("span")),this.racine.append(n,this.rendu.domElement,this.calque,i,this.menu,r,this.carte,this.boiteCoupe,l,this.aide,Nt("div","vv-note","Image non contractuelle"),this.bulle,this.voile),this.bulle.hidden=!0,this.cible.visible=!1;for(let h of["pointerdown","keydown"])this.racine.addEventListener(h,()=>{this.touche=!0,this.sonVoulu&&!this.arreterSon&&this.visite.son&&this.jouerSon(!0)},{capture:!0,passive:!0});this.guide=new Eo({racine:this.racine,visite:t,vue:()=>this.vueVisite(),montrer:h=>this.montrer(h),deriver:h=>{this.derive=h},lieux:()=>(this.monde?.points??[]).filter(h=>!h.cache).map(h=>({nom:h.nom,ouvrir:()=>this.aller(h)})),etiquettes:()=>(t.etiquettes??[]).map(h=>({titre:h.titre,texte:h.texte,ou:"",ouvrir:async()=>{await this.montrer(this.devant(h.pos)),To(this.bulle,h)}}))}),r.prepend(this.guide.chercher,this.guide.partager),this.racine.dataset.mode="marche",Oh(this.racine,t),this.majImage(),e.append(this.racine),this.souris(),addEventListener("keydown",this.clavier),addEventListener("keyup",this.clavier),addEventListener("blur",this.perdu),this.obs=new ResizeObserver(()=>this.taille()),this.obs.observe(this.racine)}parent;visite;racine=Nt("div","vv");mode="marche";dehors=!1;monde;rendu;scene=new Mi;cam=new Xt(70,1,.05,500);orbite;pieds=new P;lacet=0;tangage=0;touches=new Set;trajet=null;coupe=new Qt(new P(0,-1,0),100);anneaux=new pt;lampe=new js("#ffe9cc",6,9,1.6);aDessiner=3;fini=!1;dernier=0;obs;voile=Nt("div","vv-voile");menu=Nt("div","vv-menu");carte=Nt("div","vv-carte");surClic=null;bMode=Nt("button","vv-b vv-maq","Vue maquette");curseur=Nt("input");boiteCoupe=Nt("label","vv-coupe","Hauteur de coupe");aide=Nt("div","vv-aide");guide;calque=Nt("div","p360-reperes");bulle=Nt("div","p360-bulle");reperes=[];cible=new Xe(new _s(.13,.18,40),new ln({color:"#ffffff",transparent:!0,opacity:.9,depthWrite:!1,side:Bt}));survol=null;glisse=null;vol=null;derive=!1;tourne=!1;bTour=Nt("button","","⟳");bSon=Nt("button","vv-b vv-son","🔇");arreterSon=null;sonVoulu=!0;audio=null;clavier=e=>{if(/INPUT|TEXTAREA|SELECT/.test(e.target?.tagName??""))return;let t=e.key.toLowerCase();if(!["arrowup","arrowdown","arrowleft","arrowright","z","q","s","d","w","a"].includes(t)||e.ctrlKey||e.metaKey){e.type==="keyup"&&this.touches.delete(t);return}this.mode==="marche"&&(e.preventDefault(),this.lacher(),e.type==="keydown"?(this.touches.add(t),this.trajet=null):this.touches.delete(t),this.aDessiner=3)};perdu=()=>this.touches.clear();async demarrer(){let e=this.visite.contenu;if(this.monde=e.type==="plan"?G0(e.plan):await W0(e),this.fini)return;let t=this.scene,n=this.monde.boite,i=n.getSize(new P),r=n.getCenter(new P),o=Math.max(i.x,i.y,i.z,4);this.monde.lumiere&&(this.rendu.toneMappingExposure=this.monde.lumiere),t.background=new Ie("#cfe2ee"),t.fog=new $o("#cfe2ee",o*3,o*12+60),this.dehors=!this.monde.plan&&Math.min(i.x,i.z)>40,o>40&&(this.cam.near=.15,this.cam.far=o*6,this.cam.updateProjectionMatrix()),t.add(this.monde.groupe,this.anneaux,this.lampe,this.cible),t.add(new _a("#ffffff","#c9bba6",1.7));let a=new Js("#fff3df",3.4);a.position.set(r.x+o*.7,r.y+o*1.1,r.z+o*.95),a.target.position.copy(r),a.castShadow=!0,a.shadow.mapSize.setScalar(this.dehors&&!matchMedia("(pointer: coarse)").matches?4096:2048),a.shadow.bias=-5e-4,a.shadow.normalBias=.03;let l=a.shadow.camera;l.left=l.bottom=-o,l.right=l.top=o,l.near=.1,l.far=o*4,t.add(a,a.target),this.curseur.max=String(Math.max(1,n.max.y+.1)),this.curseur.value=String(this.monde.plan||this.dehors?n.max.y+.1:Math.min(n.max.y+.1,Math.max(2.4,n.max.y*.6))),this.rendu.shadowMap.needsUpdate=!0,this.majPoints(),this.majEtiquettes(),this.visite.vie?.elements.length&&this.vivre(this.visite.vie.elements),this.dessinerCarte();let c=this.monde.points[0];c&&this.poser(c),this.dire(matchMedia("(pointer: coarse)").matches?"Glissez pour regarder, touchez le sol pour avancer":"Glissez pour regarder. Cliquez au sol ou utilisez les flèches pour avancer"),this.taille(),requestAnimationFrame(this.boucle)}async ouvrir(){if(await this.demarrer(),this.fini)return;let e=Hh(location.hash,this.visite),t=this.monde.points[0];if(e)return this.montrer(e);if(t&&!this.visite.sans?.includes("maquette")&&!matchMedia("(prefers-reduced-motion: reduce)").matches){if(this.changerMode("maquette"),this.aide.classList.remove("on"),await new Promise(n=>setTimeout(n,900)),this.fini)return;this.mode==="maquette"&&!this.touche&&await this.voler(t)}this.visite.guideAuto&&!this.touche&&this.guide.lancer()}touche=!1;vueVisite(){let e=this.pieds;return this.mode==="maquette"?{dehors:!0,lacet:0,tangage:0}:{pos:[e.x,e.y,e.z],lacet:this.lacet,tangage:this.tangage,...Math.abs(this.cam.fov-70)>1?{fov:this.cam.fov}:{}}}lacher(){let e=this.glisse;this.glisse=null,e?.fin()}regarder(e,t,n,i=0){this.lacher();let r=this.lacet,o=r+Math.atan2(Math.sin(e-r),Math.cos(e-r)),a=Math.hypot(o-r,t-this.tangage)+Math.abs(n-this.cam.fov)/60;return a<.01?Promise.resolve():new Promise(l=>{this.glisse={de:[r,this.tangage,this.cam.fov],a:[o,t,n],t:0,duree:Math.max(i,Math.min(3,.6+a*.8)),fin:l}})}libre(e){let t=this.pieds,n=Math.hypot(e.x-t.x,e.z-t.z),i=Math.ceil(n/.2),r=t.clone();if(n>14)return!1;for(let o=1;o<=i;o++){let a=t.clone().lerp(e,o/i);if(r=this.monde.avancer(r,new P(a.x,r.y,a.z)),Math.hypot(r.x-a.x,r.z-a.z)>.25)return!1}return Math.abs(r.y-e.y)<.5}async montrer(e){if(this.lacher(),this.bulle.hidden=!0,e.dehors){this.mode!=="maquette"&&await this.fondu(()=>this.changerMode("maquette"));return}if(!e.pos)return;let t=new P(...e.pos),n=e.fov??70;if(this.mode==="maquette")return this.voler({nom:"",pos:e.pos,lacet:e.lacet},e.tangage);let i=t.distanceTo(this.pieds);if(i>.1&&!this.libre(t))return this.fondu(()=>{this.poser({nom:"",pos:e.pos,lacet:e.lacet}),this.tangage=e.tangage,this.cam.fov=n,this.cam.updateProjectionMatrix()});let r=i>.1?Math.min(5,.8+i*.5):0;r&&(this.trajet={de:this.pieds.clone(),a:t,t:0,duree:r}),await Promise.all([this.regarder(e.lacet,e.tangage,n,r),new Promise(o=>setTimeout(o,r*1e3))])}fondu(e){return this.voile.classList.add("on"),new Promise(t=>setTimeout(()=>{this.fini||(e(),this.voile.classList.remove("on")),t()},220))}voler(e,t=this.dehors?.14:-.12){this.vol?.fin(),this.orbite.enabled=!1,this.aide.classList.remove("on");let n=this.cam,i=new P(e.pos[0],e.pos[1]+fr,e.pos[2]),r=new ni().setFromQuaternion(n.quaternion,"YXZ"),o=i.clone().sub(n.position),a=(u,f)=>u+Math.atan2(Math.sin(f-u),Math.cos(f-u)),l=a(r.y,Math.atan2(-o.x,-o.z)),c=[r.y,l,a(l,e.lacet)],h=[r.x,Math.atan2(o.y,Math.hypot(o.x,o.z)),t];return this.vol=null,new Promise(u=>{this.vol={p0:n.position.clone(),yaw:c,pic:h,f0:n.fov,c0:this.coupe.constant,p1:i,f1:70,vers:e,tangage:t,t:0,fin:u}})}devant(e){let t=this.monde.points,n=t.slice().sort((l,c)=>Math.hypot(l.pos[0]-e[0],l.pos[1]-e[1],l.pos[2]-e[2])-Math.hypot(c.pos[0]-e[0],c.pos[1]-e[1],c.pos[2]-e[2]))[0],i=n?.pos??this.pieds.toArray(),r=e[0]-i[0],o=e[2]-i[2],a=Math.hypot(r,o);return{pos:i,lacet:a>.3?Math.atan2(-r,-o):n?.lacet??this.lacet,tangage:a>.3?Math.max(-1.2,Math.min(1.2,Math.atan2(e[1]-i[1]-fr,a))):-.12}}majEtiquettes(){this.reperes=(this.visite.etiquettes??[]).map(e=>{let t=Nt("button","p360-info","i");return t.dataset.nom=e.titre,t.setAttribute("aria-label",e.titre),t.onclick=()=>To(this.bulle,e),{e:t,p:new P(...e.pos)}}),this.calque.replaceChildren(...this.reperes.map(e=>e.e)),this.aDessiner=3}placerEtiquettes(){if(!this.reperes.length)return;let e=this.racine.clientWidth,t=this.racine.clientHeight,n=new Ri;for(let i of this.reperes){let r=i.p.clone().project(this.cam),o=r.z<1&&Math.abs(r.x)<1.1&&Math.abs(r.y)<1.1;if(o&&this.mode==="marche"){let a=i.p.clone().sub(this.cam.position),l=a.length();n.set(this.cam.position,a.normalize()),n.far=l-.12,o=!n.intersectObjects(this.monde.cliquables,!1).length}i.e.style.visibility=o?"visible":"hidden",o&&(i.e.style.transform=`translate(${((r.x+1)/2*e).toFixed(1)}px,${((1-r.y)/2*t).toFixed(1)}px) translate(-50%,-50%)`)}}majPoints(){this.menu.replaceChildren(),this.anneaux.clear();for(let e of this.monde.points){let t=Nt("button","",e.nom);t.onclick=()=>this.aller(e),e.cache||this.menu.append(t);let n=new Xe(new _s(.17,.23,40).rotateX(-Math.PI/2),new ln({color:"#ffffff",transparent:!0,opacity:.85,depthWrite:!1}));n.position.set(e.pos[0],e.pos[1]+.015,e.pos[2]),this.anneaux.add(n)}this.menu.hidden=this.menu.children.length<2,this.aDessiner=3}position(){return{nom:"",pos:[this.pieds.x,this.pieds.y,this.pieds.z],lacet:this.lacet}}aller(e){if(this.lacher(),this.bulle.hidden=!0,this.mode==="maquette"){this.voler(e);return}this.voile.classList.add("on"),setTimeout(()=>{this.fini||(this.changerMode("marche"),this.poser(e),this.voile.classList.remove("on"))},220)}poser(e){this.trajet=null,this.pieds.set(...e.pos),this.lacet=e.lacet,this.tangage=this.dehors?.14:-.12,this.aDessiner=3}changerMode(e){if(this.vol){let n=this.vol;this.vol=null,e===this.mode&&(this.mode="marche"),n.fin()}if(e===this.mode)return;this.mode=e,this.lacher(),this.cible.visible=!1,this.tourne&&this.tourner(!1),this.racine.dataset.mode=e,this.trajet=null,this.touches.clear();let t=e==="maquette";if(this.bMode.textContent=t?"Revenir dans la visite":"Vue maquette",this.monde.toit.forEach(n=>{n.visible=!t}),this.lampe.visible=!t,this.orbite.enabled=t,this.coupe.constant=t?Number(this.curseur.value):1e4,t){let n=this.monde.boite,i=n.getCenter(new P),r=n.getSize(new P),o=Math.hypot(r.x,r.z,r.y)*(this.cam.aspect<1?1.5:.95);this.cam.fov=45,this.dehors?this.cam.position.set(i.x+o*.4,i.y+o*.22,i.z+o*.43):this.cam.position.set(i.x-o*.35,i.y+o*.85,i.z+o*.75),this.orbite.target.copy(i),this.orbite.update(),this.dire(this.dehors?"Glissez pour tourner, cliquez au sol pour vous y poser":"Glissez pour tourner, cliquez dans une pièce pour y entrer")}else this.cam.fov=70;this.cam.updateProjectionMatrix(),this.rendu.shadowMap.needsUpdate=!0,this.aDessiner=3}orbiter(e,t){if(this.mode!=="maquette")return;let n=this.orbite,i=this.cam.position.clone().sub(n.target),r=new Ms().setFromVector3(i);r.theta+=e*Math.PI/180,r.phi=Math.max(Math.max(.05,n.minPolarAngle),Math.min(n.maxPolarAngle,r.phi+t*Math.PI/180)),this.cam.position.copy(n.target).add(new P().setFromSpherical(r)),this.cam.lookAt(n.target),n.update(),this.aDessiner=3}tourner(e){this.tourne=e,this.bTour.setAttribute("aria-pressed",String(e)),this.aDessiner=3}majSon(){let e=this.visite.son;this.bSon.hidden=!e,this.arreterSon&&(this.arreterSon(),this.arreterSon=null,e&&this.sonVoulu&&this.jouerSon(!0)),this.bSon.textContent=this.arreterSon?"🔊":"🔇",this.bSon.setAttribute("aria-label",this.arreterSon?"Couper le son":"Mettre le son")}jouerSon(e){this.arreterSon?.(),this.arreterSon=null;let t=this.visite.son;if(e&&t&&!this.fini)try{this.audio??=new AudioContext,this.audio.resume(),this.arreterSon=up(this.audio,this.audio.destination,t.type,t.volume)}catch{this.arreterSon=null}this.bSon.textContent=this.arreterSon?"🔊":"🔇",this.bSon.setAttribute("aria-label",this.arreterSon?"Couper le son":"Mettre le son")}majImage(){this.rendu.domElement.style.filter=ah(this.visite.retouche)}rafraichir(){this.rendu.shadowMap.needsUpdate=!0,this.aDessiner=3}gele=!1;regard(){this.cam.updateMatrixWorld();let e=new ni().setFromQuaternion(this.cam.quaternion,"YXZ"),t=this.mode==="maquette";return{oeil:this.cam.position.clone(),lacet:t?e.y:this.lacet,tangage:t?e.x:this.tangage,fov:this.cam.fov,maquette:t,dehors:this.dehors,coupe:t&&Number(this.curseur.value)<this.monde.boite.max.y?Number(this.curseur.value):void 0}}filmer(e,t,n,i,r){return this.cadrerFilm(e,t,n,i,r),this.rendu.render(this.scene,this.cam),this.rendu.domElement}oeilFilm(e){return new P(...e.pos??[this.pieds.x,this.pieds.y+fr,this.pieds.z])}get decorFilm(){return this.decor}cible3d=null;filmerVie(e,t,n,i,r){let o=this.vivants;if(!o)return null;this.cadrerFilm(e,t,n,i,r);let a=this.cible3d?.width===n&&this.cible3d.height===i?this.cible3d:(this.cible3d?.dispose(),this.cible3d=new en(n,i,{samples:4})),l=this.scene.background,c=this.scene.fog,h=new ln({colorWrite:!1}),u=this.rendu.getClearAlpha(),f=this.rendu.getClearColor(new Ie);this.scene.background=null,this.scene.fog=null,this.rendu.setRenderTarget(a),this.rendu.setClearColor(0,0),this.rendu.clear();try{o.groupe.visible=!1,this.scene.overrideMaterial=h,this.rendu.render(this.scene,this.cam),this.scene.overrideMaterial=null,o.groupe.visible=!0;let d=this.scene.children.filter(v=>v!==o.groupe&&!v.isLight&&v.visible);d.forEach(v=>{v.visible=!1}),this.rendu.autoClear=!1,this.rendu.render(this.scene,this.cam),this.rendu.autoClear=!0,d.forEach(v=>{v.visible=!0});let p=new Uint8Array(n*i*4);this.rendu.readRenderTargetPixels(a,0,0,n,i,p);let x=document.createElement("canvas");x.width=n,x.height=i;let m=x.getContext("2d"),g=m.createImageData(n,i);for(let v=0;v<i;v++)g.data.set(p.subarray((i-1-v)*n*4,(i-v)*n*4),v*n*4);return m.putImageData(g,0,0),x}finally{this.rendu.setRenderTarget(null),this.rendu.setClearColor(f,u),this.scene.background=l,this.scene.fog=c,this.scene.overrideMaterial=null,h.dispose()}}cadrerFilm(e,t,n,i,r){let o=this.rendu.domElement,a=t?"dehors":"dedans";this.gele=!0,(o.width!==n||o.height!==i||this.filme===null)&&(this.rendu.setPixelRatio(1),this.rendu.setSize(n,i,!1)),this.filme!==a&&(this.filme=a,this.anneaux.visible=this.cible.visible=!1,this.lampe.visible=!t,this.monde.toit.forEach(u=>{u.visible=!t}),this.coupe.constant=t?Number(this.curseur.value):1e4,this.rendu.shadowMap.needsUpdate=!0);let l=e.pos??[this.pieds.x,this.pieds.y+fr,this.pieds.z];this.cam.position.set(...l),this.lampe.position.set(l[0],l[1]+2.2-fr,l[2]);let c=Math.max(0,Math.min(1,(Math.abs(e.tangage)-.3)/.5)),h=t?e.tangage:e.tangage*c*c*(3-2*c);this.cam.rotation.set(h,e.lacet,0,"YXZ"),this.cam.fov=360/Math.PI*Math.atan(r),this.cam.aspect=n/i,this.cam.updateProjectionMatrix(),this.cam.projectionMatrix.elements[9]+=Math.tan(e.tangage-h)/r,this.cam.projectionMatrixInverse.copy(this.cam.projectionMatrix).invert()}filme=null;vivants=null;horloge=0;ombre=0;vivre(e){this.vivants&&(this.scene.remove(this.vivants.groupe),this.vivants.detruire(),this.vivants=null),e?.length&&(this.vivants=new Gh(e),this.vivants.groupe.traverse(t=>{t.castShadow=!0}),this.scene.add(this.vivants.groupe),this.vivants.temps(this.horloge,this.cam.position)),this.rafraichir()}instant(e){this.vivants?.temps(e,this.cam.position),this.rendu.shadowMap.needsUpdate=!0}decor=null;meubler(e){this.decor&&(this.scene.remove(this.decor),this.decor.traverse(t=>{let n=t;if(n.isMesh){n.geometry.dispose();for(let i of[n.material].flat())i.map?.dispose(),i.dispose()}})),this.decor=e,e?.traverse(t=>{t.castShadow=t.receiveShadow=!0}),e&&this.scene.add(e),this.rafraichir()}finirFilm(){if(this.meubler(null),this.filme===null)return;let e=this.mode;this.filme=null,this.gele=!1,this.anneaux.visible=!0,this.rendu.setPixelRatio(lx()),this.mode=e==="marche"?"maquette":"marche",this.changerMode(e),this.taille()}vignette(){return this.rendu.render(this.scene,this.cam),this.rendu.domElement}dire(e){this.aide.textContent=e,this.aide.classList.remove("on"),this.aide.offsetWidth,this.aide.classList.add("on")}souris(){let e=this.rendu.domElement,t=0,n=0,i=0,r=-1;e.addEventListener("pointerdown",a=>{if(r!==-1){i=99;return}if(this.touche=!0,this.lacher(),this.survol=null,this.cible.visible=!1,r=a.pointerId,t=a.clientX,n=a.clientY,i=0,e.focus({preventScroll:!0}),this.mode==="marche")try{e.setPointerCapture(a.pointerId)}catch{}}),e.addEventListener("pointermove",a=>{if(r===-1&&a.pointerType==="mouse"&&!a.buttons){this.survol=a;return}if(a.pointerId!==r)return;let l=a.clientX-t,c=a.clientY-n;if(i+=Math.abs(l)+Math.abs(c),t=a.clientX,n=a.clientY,this.mode!=="marche")return;let h=this.cam.fov/70*.0042;this.lacet+=l*h,this.tangage=Math.max(-1.35,Math.min(1.35,this.tangage+c*h)),this.aDessiner=3});let o=a=>{a.pointerId===r&&(r=-1,a.type==="pointerup"&&i<7&&a.button===0&&this.cliquer(a))};e.addEventListener("pointerup",o),e.addEventListener("pointercancel",o),e.addEventListener("pointerleave",()=>{this.survol=null,this.cible.visible&&(this.cible.visible=!1,this.aDessiner=3)}),e.addEventListener("wheel",a=>{this.touche=!0,this.lacher(),this.mode==="marche"&&(a.preventDefault(),this.cam.fov=Math.max(30,Math.min(85,this.cam.fov+a.deltaY*.03)),this.cam.updateProjectionMatrix(),this.aDessiner=3)},{passive:!1})}toucher(e){let t=this.rendu.domElement.getBoundingClientRect(),n=new Ri;return n.setFromCamera(new J((e.clientX-t.left)/t.width*2-1,1-(e.clientY-t.top)/t.height*2),this.cam),{ray:n,t:n.intersectObjects(this.monde.cliquables,!1).find(i=>this.coupe.distanceToPoint(i.point)>=0)}}suivreSouris(){let e=this.survol;if(this.survol=null,!e||this.mode!=="marche"||this.surClic||this.filme)return;let{t}=this.toucher(e);if(this.cible.visible=!!t,this.aDessiner=Math.max(1,this.aDessiner),!t?.face)return;let n=t.face.normal.clone().transformDirection(t.object.matrixWorld);n.dot(this.cam.position.clone().sub(t.point))<0&&n.negate(),this.cible.position.copy(t.point).addScaledVector(n,.012),this.cible.quaternion.setFromUnitVectors(new P(0,0,1),n),this.cible.scale.setScalar(Math.max(.7,Math.min(6,t.distance/4)))}cliquer(e){if(this.vol)return;let{ray:t,t:n}=this.toucher(e);if(!n)return;if(this.surClic)return this.surClic(n);let i=n.face?n.face.normal.clone().transformDirection(n.object.matrixWorld):new P,r=Math.abs(i.y)>.7,o=n.point.clone();if(this.mode==="maquette"){if(!r){let f=t.ray.direction;o.addScaledVector(new P(f.x,0,f.z).normalize(),-.5)}let u=this.monde.plan?this.monde.avancer(o,o):o;this.aller({nom:"",pos:[u.x,r?u.y:0,u.z],lacet:this.lacet});return}let a=o.clone().sub(this.pieds);a.y=0;let l=a.length();if(l<.2)return;a.normalize();let c=r&&this.monde.points.find(u=>Math.hypot(u.pos[0]-o.x,u.pos[2]-o.z)<.35),h=c?new P(...c.pos):this.pieds.clone().addScaledVector(a,r?l:Math.max(0,l-.6));h.distanceTo(this.pieds)<.1||(this.trajet={de:this.pieds.clone(),a:h,t:0,duree:Math.min(2.2,.45+h.distanceTo(this.pieds)*.22)},this.aDessiner=3)}boucle=e=>{if(this.fini)return;if(requestAnimationFrame(this.boucle),this.gele){this.dernier=e;return}let t=Math.min(.2,(e-this.dernier)/1e3),n=Math.min(.05,t);if(this.dernier=e,this.suivreSouris(),this.vol){let i=this.vol,r=this.cam;i.t=Math.min(1,i.t+t/2.4);let o=f=>{let d=Math.max(0,Math.min(1,f));return d*d*(3-2*d)},a=o(i.t),l=o(a/.4),c=o((a-.55)/.45),h=f=>f[0]+(f[1]-f[0])*l+(f[2]-f[1])*c;r.position.lerpVectors(i.p0,i.p1,a),r.rotation.set(h(i.pic),h(i.yaw),0,"YXZ"),r.fov=i.f0+(i.f1-i.f0)*a,r.updateProjectionMatrix();let u=this.monde.boite.max.y+.1;this.coupe.constant=i.c0+Math.max(0,u-i.c0)*Math.min(1,a*1.2),this.aDessiner=3,i.t===1&&(this.vol=null,this.changerMode("marche"),this.poser(i.vers),this.tangage=i.tangage,i.fin())}else this.mode==="maquette"&&(this.derive||this.tourne)&&(this.orbite.autoRotate=!0,this.orbite.autoRotateSpeed=1.4,this.orbite.update(n),this.orbite.autoRotate=!1,this.aDessiner=3);if(this.mode==="marche"){if(this.glisse){let l=this.glisse;l.t=Math.min(1,l.t+t/l.duree);let c=l.t*l.t*(3-2*l.t),h=u=>l.de[u]+(l.a[u]-l.de[u])*c;this.lacet=h(0),this.tangage=h(1),this.cam.fov=h(2),this.cam.updateProjectionMatrix(),this.aDessiner=3,l.t===1&&this.lacher()}else this.derive&&!this.trajet&&(this.lacet-=n*.045,this.aDessiner=3);let i=(...l)=>l.some(c=>this.touches.has(c))?1:0,r=i("arrowup","z","w")-i("arrowdown","s"),o=i("d")-i("q","a"),a=i("arrowleft")-i("arrowright");if(a&&(this.lacet+=a*n*1.6,this.aDessiner=3),r||o){let l=Math.sin(this.lacet),c=Math.cos(this.lacet),h=2.1*n/Math.hypot(r,o),u=this.pieds.clone().add(new P((-l*r+c*o)*h,0,(-c*r-l*o)*h));this.pieds.copy(this.monde.avancer(this.pieds,u)),this.aDessiner=3}if(this.trajet){let l=this.trajet;l.t=Math.min(1,l.t+t/l.duree);let c=l.t*l.t*(3-2*l.t),h=l.de.clone().lerp(l.a,c),u=this.monde.avancer(this.pieds,h);Math.hypot(u.x-h.x,u.z-h.z)>.45&&(this.trajet=null),this.pieds.copy(u),l.t===1&&(this.trajet=null),this.aDessiner=3}}if(this.vivants?.bouge&&(this.horloge+=t,this.vivants.temps(this.horloge,this.cam.position),this.aDessiner=Math.max(1,this.aDessiner),++this.ombre%4===0&&(this.rendu.shadowMap.needsUpdate=!0)),!(this.aDessiner<=0||this.gele)){if(this.aDessiner--,this.mode==="marche"){this.cam.position.set(this.pieds.x,this.pieds.y+fr,this.pieds.z),this.cam.rotation.set(this.tangage,this.lacet,0,"YXZ"),this.lampe.position.set(this.pieds.x,this.pieds.y+2.2,this.pieds.z);for(let i of this.anneaux.children)i.visible=Math.hypot(i.position.x-this.pieds.x,i.position.z-this.pieds.z)>.6;this.majCarte()}else this.anneaux.children.forEach(i=>{i.visible=!0});this.rendu.render(this.scene,this.cam),this.placerEtiquettes()}};dessinerCarte(){let e=this.monde.plan;if(!e||!e.murs.length){this.carte.hidden=!0;return}let t=e.murs.flatMap(u=>[u.a[0],u.b[0]]),n=e.murs.flatMap(u=>[u.a[1],u.b[1]]),i=Math.min(...t),r=Math.max(...n),o=Math.max(...t)-i,a=r-Math.min(...n),l="http://www.w3.org/2000/svg",c=document.createElementNS(l,"svg");c.setAttribute("viewBox",`${i-.4} ${-r-.4} ${o+.8} ${a+.8}`);let h=(u,f)=>{let d=document.createElementNS(l,u);for(let[p,x]of Object.entries(f))d.setAttribute(p,String(x));return c.append(d),d};for(let u of e.murs)h("line",{x1:u.a[0],y1:-u.a[1],x2:u.b[0],y2:-u.b[1],stroke:"#2b3140","stroke-width":u.t,"stroke-linecap":"square"});for(let u of e.ouvertures)h("line",{x1:u.p[0],y1:-u.p[1],x2:u.q[0],y2:-u.q[1],stroke:u.type==="fenetre"?"#8cc3de":"#ffffff","stroke-width":.34});h("path",{class:"moi",d:"M0 0L-1 -1.7A2 2 0 0 1 1 -1.7Z",style:"fill:var(--m)","fill-opacity":.3}),h("circle",{class:"moi",r:Math.max(o,a)*.022,style:"fill:var(--m)"}),c.onclick=u=>{let f=new DOMPoint(u.clientX,u.clientY).matrixTransform(c.getScreenCTM().inverse()),d=this.monde.points.map(p=>({v:p,d:Math.hypot(p.pos[0]-f.x,p.pos[2]-f.y)})).sort((p,x)=>p.d-x.d)[0];d&&this.aller(d.v)},this.carte.replaceChildren(c)}majCarte(){this.carte.querySelectorAll(".moi").forEach(e=>e.setAttribute("transform",`translate(${this.pieds.x} ${this.pieds.z}) rotate(${-this.lacet*180/Math.PI})`))}taille(){let e=this.racine.clientWidth,t=this.racine.clientHeight;!e||!t||(this.rendu.setSize(e,t,!1),this.cam.aspect=e/t,this.cam.updateProjectionMatrix(),this.aDessiner=3)}detruire(){this.fini=!0,this.arreterSon?.(),this.arreterSon=null,this.audio?.close(),this.guide.detruire(),this.lacher(),this.vol?.fin(),this.vol=null,removeEventListener("keydown",this.clavier),removeEventListener("keyup",this.clavier),removeEventListener("blur",this.perdu),this.obs.disconnect(),this.orbite.dispose(),this.scene.traverse(e=>{let t=e;if(t.isMesh){t.geometry.dispose();for(let n of Array.isArray(t.material)?t.material:[t.material])n.map?.dispose(),n.dispose()}}),this.rendu.dispose(),this.rendu.forceContextLoss(),this.racine.remove(),this.parent}};var cx=`.p360 { background: #14171d; }
.p360 .vv-menu { bottom: 14px; }
.p360 .vv-menu button.ici, .p360 .vv-menu button.ici:hover { background: var(--m); color: var(--m-encre); }
.p360-lien { display: flex; flex-direction: column; align-items: center; gap: 5px; background: none; text-shadow: 0 1px 5px #000, 0 0 2px #000; }
.p360-fleche { width: 54px; height: 54px; border-radius: 50%; background: color-mix(in srgb, var(--m) 90%, transparent); border: 3px solid #fff; box-sizing: border-box; display: grid; place-items: center; box-shadow: 0 2px 10px rgb(0 0 0 / .4); }
.p360-fleche::before { content: ""; width: 13px; height: 13px; border: solid var(--m-encre); border-width: 4px 0 0 4px; transform: translateY(3px) rotate(45deg); }
.p360-lien:hover .p360-fleche { background: color-mix(in srgb, var(--m) 85%, var(--m-encre)); }
.p360-attente { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); background: rgb(28 34 48 / .85); color: #fff; border-radius: 8px; padding: 10px 16px; }
.p360-reperes .p360-cadre { border: 3px solid #ff3b30; border-radius: 50%; background: rgb(255 59 48 / .14); box-shadow: 0 0 0 1.5px #fff; min-width: 26px; min-height: 26px; box-sizing: border-box; }
.p360-cadre::after { content: "×"; position: absolute; right: -10px; top: -10px; width: 22px; height: 22px; border-radius: 50%; background: #c3261c; color: #fff; font: 700 16px/22px system-ui, sans-serif; }
.p360-cadre:hover { background: rgb(255 59 48 / .35) !important; }
.p360 .vv-carte { bottom: 68px; max-width: 46%; box-sizing: border-box; box-shadow: 0 2px 12px rgb(0 0 0 / .3); }
.p360 .vv-carte.grand { width: min(560px, 92%); max-width: none; }
.p360 .vv-carte.grand svg { max-height: min(60vh, 520px); }
.p360 .vv-carte.regle { width: min(520px, 50%); cursor: crosshair; }
.p360-taille { position: absolute; left: -8px; top: -12px; width: 32px; height: 32px; border: 0; border-radius: 50%; background: var(--b); color: var(--b-encre); font: 700 17px/1 system-ui, sans-serif; cursor: pointer; box-shadow: 0 1px 6px rgb(0 0 0 / .4); }
.vv-carte .point { cursor: pointer; }
.p360.viseur::after { content: ""; position: absolute; left: 50%; top: 0; bottom: 0; width: 0; border-left: 2px dashed #ff3b30; filter: drop-shadow(0 0 1px #fff); pointer-events: none; }
.p360-lecture { position: absolute; left: 50%; bottom: 68px; transform: translateX(-50%); display: flex; align-items: center; gap: 10px; width: max-content; max-width: 94%; box-sizing: border-box; color: #fff; font-size: 13px; font-variant-numeric: tabular-nums; text-shadow: 0 1px 4px #000; }
.p360-lecture[hidden] { display: none; }
.p360-lecture input { width: min(220px, 26vw); accent-color: var(--m); }
.p360-lecture .vv-b { padding: 7px 12px; font-size: 13.5px; white-space: nowrap; }
@media (max-width: 1000px) { .p360:has(.p360-lecture:not([hidden])) .vv-carte:not(.grand):not(.regle) { bottom: 116px; } }
.p360:has(.p360-lecture:not([hidden])) .p360-bulle { bottom: 122px; }
.p360-chemins { position: absolute; left: 50%; bottom: 66px; transform: translateX(-50%); display: grid; grid-template-columns: 48px 190px 48px; align-items: center; justify-items: center; pointer-events: none; }
.p360-chemins button { pointer-events: auto; cursor: pointer; border: 0; padding: 0; }
.p360-ou { position: absolute; bottom: 100%; left: 50%; transform: translate(-50%, 6px); color: #fff; font-weight: 600; white-space: nowrap; text-shadow: 0 1px 5px #000, 0 0 2px #000; }
.p360-sol { width: 190px; height: 124px; perspective: 520px; position: relative; }
.p360-rose { position: absolute; left: 50%; top: 50%; width: 0; height: 0; transform-style: preserve-3d; }
.p360-rose button { position: absolute; left: -36px; top: -36px; width: 72px; height: 72px; background: none; }
.p360-rose button::before, .p360-rose button::after { content: ""; position: absolute; inset: 0; clip-path: polygon(50% 8%, 98% 62%, 80% 82%, 50% 48%, 20% 82%, 2% 62%); background: #fff; }
.p360-rose button::before { inset: -5px; background: rgb(0 0 0 / .55); }
.p360-rose button.face::after, .p360-rose button:hover::after, .p360-rose button:focus-visible::after { background: var(--m); }
.p360-rose button.face::before, .p360-rose button:hover::before, .p360-rose button:focus-visible::before { background: #fff; }
.p360-bout { width: 44px; height: 44px; border-radius: 50%; background: color-mix(in srgb, var(--b) 90%, transparent); color: var(--b-encre); font: 700 26px/40px system-ui, sans-serif; box-shadow: 0 2px 8px rgb(0 0 0 / .35); }
.p360-bout:hover { background: var(--m); color: var(--m-encre); }
.p360-bout:focus-visible { outline: 3px solid #fff; outline-offset: 2px; }
.p360:has(.p360-lecture:not([hidden])) .p360-chemins { bottom: 112px; }
.p360:has(.p360-bulle:not([hidden])) .p360-chemins, .p360.viseur .p360-chemins, .p360.travail .p360-chemins { display: none; }
@media (max-width: 640px) { .p360-chemins { grid-template-columns: 44px 150px 44px; } .p360-sol { width: 150px; } .p360 .vv-carte:not(.grand):not(.regle) { bottom: auto; top: 214px; } }
.p360-cercle { position: absolute; left: 0; top: 0; pointer-events: none; display: grid; justify-items: center; gap: 4px; color: #fff; font-weight: 600; text-shadow: 0 1px 5px #000, 0 0 2px #000; }
.p360-cercle i { width: 64px; border: 4px solid #fff; border-radius: 50%; box-sizing: border-box; box-shadow: 0 0 6px rgb(0 0 0 / .5); }

.p360-traits { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
.p360-traits[hidden] { display: none; }
.p360-traits path { fill: none; stroke: #ffd54a; stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
.p360-traits path.fond { stroke: rgb(0 0 0 / .45); stroke-width: 6; }
.p360-traits path.plafond { stroke: #7fd3ff; stroke-dasharray: 7 7; }
.p360-traits path.mesure { stroke: #fff; }
.p360-traits path.fond:has(+ .mesure) { stroke: var(--m); stroke-width: 8; }
.p360-traits circle.mesure { fill: #fff; stroke: var(--m); stroke-width: 3; }
.p360-traits text { fill: #fff; font: 700 18px "Segoe UI", system-ui, sans-serif; stroke: #14171d; stroke-width: 5; paint-order: stroke; }
.p360-reperes .p360-coin { width: 22px; height: 22px; padding: 0; border: 3px solid #fff; border-radius: 50%; background: #e0a100; box-shadow: 0 0 0 2px rgb(0 0 0 / .55); cursor: move; touch-action: none; }
.vv-mesure.actif { background: var(--m); color: var(--m-encre); }
.vv[data-sans~="mesure"] .vv-mesure { display: none; }
.p360-noms { position: absolute; inset: 0; pointer-events: none; display: none; overflow: hidden; }
.p360[data-mode="maquette"] .p360-noms { display: block; }
.p360.vol .p360-noms { display: none; }
.p360-noms span { position: absolute; left: 0; top: 0; color: #fff; font-weight: 600; white-space: nowrap; background: rgb(20 23 29 / .72); border-radius: 6px; padding: 3px 9px; }
.p360[data-mode="maquette"] .p360-reperes, .p360[data-mode="maquette"] .p360-chemins, .p360[data-mode="maquette"] .p360-traits, .p360[data-mode="maquette"] .p360-gps, .p360[data-mode="maquette"] .vv-mesure, .p360[data-mode="maquette"] .p360-lecture { display: none; }
.p360.marquage .p360-reperes > :not(.p360-coin), .p360.marquage .p360-chemins, .p360.marquage .p360-cercle { display: none; }
/* Trois façons de voir le lieu, regroupées comme chez Matterport. */
.vv-modes { display: inline-flex; border-radius: 999px; overflow: hidden; background: rgb(20 24 31 / .82); box-shadow: 0 2px 10px rgb(0 0 0 / .25); }
.vv-modes[hidden] { display: none; }
.vv-modes .vv-b { border-radius: 0; box-shadow: none; background: transparent; }
.vv-modes .vv-b + .vv-b { border-left: 1px solid rgb(255 255 255 / .16); }
.vv-modes .vv-b.actif { background: var(--m); color: var(--m-encre); }

/* Présentation 1.12 : une barre d'icônes en bas, l'image reste libre. */
.p360 { container-type: inline-size; }
.p360 > * { --bas: 72px; }
.p360-voile { position: absolute; inset: 0; pointer-events: none; background: linear-gradient(rgb(0 0 0 / .42), transparent 110px), linear-gradient(transparent calc(100% - 120px), rgb(0 0 0 / .3)); }
.p360-bas { position: absolute; left: 12px; right: 12px; bottom: 12px; display: flex; align-items: center; gap: 10px; pointer-events: none; z-index: 2; }
.p360-bas > * { pointer-events: auto; flex: none; }
.p360 .p360-bas .vg-tele, .p360 .p360-bas .vv-modes, .p360 .p360-bas .vv-barre { position: static; display: flex; flex-wrap: nowrap; gap: 0; max-width: none; padding: 3px; border-radius: 999px; background: rgb(24 27 33 / .78); box-shadow: 0 2px 10px rgb(0 0 0 / .3); overflow: visible; }
.p360 .p360-bas [hidden] { display: none; }
.p360 .p360-bas .vv-menu { position: static; flex: 1 1 0; min-width: 0; margin: 0; }
.p360 .p360-bas .vv-menu button { border-radius: 999px; background: rgb(24 27 33 / .78); color: #fff; min-height: 38px; padding: 7px 15px; }
.p360 .p360-bas .vv-menu button:hover { background: rgb(24 27 33 / .95); }
.p360 .p360-bas .vv-menu button.ici { background: #fff; color: #181b21; }
.p360-bas .rond, .p360 .p360-bas .vg-tele button { position: relative; width: 42px; height: 42px; min-height: 0; padding: 0; border: 0; border-radius: 50%; display: grid; place-items: center; background: none; color: #fff; box-shadow: none; }
.p360-bas .rond:hover, .p360 .p360-bas .vg-tele button:hover:not(.vg-jouer) { background: rgb(255 255 255 / .18); }
.p360-bas .rond.actif { background: #fff; color: #181b21; }
.p360 .p360-bas .vv-modes .vv-b + .vv-b { border: 0; }
.p360 .p360-bas .vg-tele .vg-jouer { background: var(--m); color: var(--m-encre); }
.p360-bas .rond[hidden] { display: none; }
.p360-bas svg { width: 23px; height: 23px; fill: none; stroke: currentColor; stroke-width: 1.9; stroke-linecap: round; stroke-linejoin: round; }
.p360-bas .rond::after { content: attr(data-nom); position: absolute; bottom: calc(100% + 9px); left: 50%; transform: translateX(-50%); background: rgb(24 27 33 / .92); color: #fff; font: 600 13px/1.3 "Segoe UI", system-ui, sans-serif; padding: 5px 10px; border-radius: 6px; white-space: nowrap; opacity: 0; pointer-events: none; transition: opacity .12s; }
.p360-bas .rond:hover::after, .p360-bas .rond:focus-visible::after { opacity: 1; }
.p360-bas .vv-barre .rond:nth-last-child(-n+3)::after { left: auto; right: 0; transform: none; }
.p360-bas > :first-child .rond:first-child::after, .p360-bas .vv-modes .rond:first-child::after { left: 0; transform: none; }
.p360-bas .vv-contact { border-radius: 999px; min-height: 42px; padding: 0 16px; margin-left: 3px; }
.p360 .p360-chemins, .p360 .p360-lecture, .p360 .vv-carte { bottom: var(--bas); }
.p360 .p360-bulle { bottom: calc(var(--bas) + 6px); }
.p360:has(.p360-lecture:not([hidden])) .p360-chemins { bottom: calc(var(--bas) + 48px); }
.p360:has(.p360-lecture:not([hidden])) .p360-bulle { bottom: calc(var(--bas) + 56px); }
.p360.guide .p360-voile, .p360.guide .vv-modes { display: none !important; }
.p360.guide .p360-bas { bottom: 38px; }
.p360-chemins { grid-template-columns: minmax(0, 170px) 190px minmax(0, 170px); }
.p360-chemins .p360-bout { width: auto; max-width: 170px; height: 40px; border-radius: 999px; padding: 0 14px; display: flex; align-items: center; gap: 8px; background: rgb(24 27 33 / .6); color: #fff; font: 700 22px/1 system-ui, sans-serif; }
.p360-chemins .p360-bout[hidden] { display: none; }
.p360-chemins .p360-bout:hover { background: rgb(24 27 33 / .92); color: #fff; }
.p360-bout span { font: 600 14px/1.3 "Segoe UI", system-ui, sans-serif; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.p360-bout:first-of-type { justify-self: end; }
.p360-bout:last-child { justify-self: start; }
.p360-sol { grid-column: 2; }
.p360-chemins > .p360-bout:last-child { grid-column: 3; }
.p360-sol, .p360-ou { transition: opacity .2s; }
.p360-chemins.vu .p360-sol, .p360-chemins.vu .p360-ou { opacity: 0; visibility: hidden; }
.p360-chemins:not(:has(.p360-rose button)) { grid-template-columns: minmax(0, 170px) 8px minmax(0, 170px); }
.p360-chemins:not(:has(.p360-rose button)) .p360-sol { width: 8px; height: 40px; }
/* Destination posée au sol, vue en perspective. */
.p360-lien.sol { gap: 7px; flex-direction: column-reverse; }
.p360-lien.sol .p360-fleche { width: 92px; height: 92px; margin: calc(-46px * (1 - var(--plat))) 0; transform: scaleY(var(--plat)); background: rgb(255 255 255 / .3); border: 6px solid #fff; box-shadow: 0 0 0 2px rgb(0 0 0 / .22), 0 0 14px rgb(0 0 0 / .4); transition: background .15s, scale .15s; }
.p360-lien.sol .p360-fleche::before { width: 24px; height: 24px; border-color: #fff; border-width: 9px 0 0 9px; transform: translateY(8px) rotate(45deg); }
.p360-lien.sol:hover .p360-fleche, .p360-lien.sol:focus-visible .p360-fleche { background: var(--m); scale: 1.1; }
.p360-lien.sol > span:last-child { background: rgb(24 27 33 / .72); border-radius: 999px; padding: 3px 11px; text-shadow: none; font-size: 13.5px; }
.p360-cercle { opacity: .5; }
.p360-cercle.mene { opacity: 1; }
.p360-cercle i { width: 64px; border-width: 3px; }
.p360-cercle.mene i { background: rgb(255 255 255 / .25); border-width: 4px; }
/* Aide pour redresser : une ligne à l'horizon et une ligne verticale. */
.p360.niveau::after { content: ""; position: absolute; inset: 0; pointer-events: none; background: linear-gradient(#ffd54a, #ffd54a) center / 100% 2px no-repeat, repeating-linear-gradient(90deg, rgb(255 255 255 / .4) 0 1px, transparent 1px 12.5%); }
.p360.niveau .p360-chemins, .p360.niveau .p360-reperes, .p360.niveau .p360-cercle, .p360.niveau .p360-bas { display: none; }
@container (max-width: 980px) {
  .p360 > * { --bas: 122px; }
  .p360-bas { flex-wrap: wrap; justify-content: space-between; }
  .p360 .p360-bas .vv-menu { order: -1; flex: 1 0 100%; }
  .p360 .p360-bas .vv-barre { margin-left: auto; }
}
@container (max-width: 640px) {
  .p360-chemins { grid-template-columns: minmax(0, 104px) 130px minmax(0, 104px); }
  .p360-sol { width: 130px; }
  .p360 .vv-carte:not(.grand):not(.regle) { bottom: auto; top: 96px; }
  .p360-bas .rond, .p360 .p360-bas .vg-tele button { width: 38px; height: 38px; }
  .p360-lien.sol .p360-fleche { width: 74px; height: 74px; margin: calc(-37px * (1 - var(--plat))) 0; }
}
/* ‹ et › ne servent que s'il n'y a aucun chemin depuis cette photo. */
.p360-chemins:has(.p360-rose button) { grid-template-columns: 0 190px 0; }
.p360-chemins:has(.p360-rose button) .p360-bout { display: none; }
`;function ux(s,e,t){return Math.atan2((t.x-e.x)*s.l,(e.y-t.y)*s.h)}function qh(s,e,t,n=i=>i.place){let i=n(s);if(!i)return null;if(i.cap!==void 0)return i.cap;let r=0,o=0;for(let a of s.liens){let l=e.find(u=>u.id===a.vers),c=l&&n(l);if(!c||c.x===i.x&&c.y===i.y)continue;let h=ux(t,i,c)-a.lacet;r+=Math.cos(h),o+=Math.sin(h)}return Math.hypot(r,o)>.2?Math.atan2(o,r):null}var hx="http://www.w3.org/2000/svg";function fx(s,e,t,n,i,r=o=>o.place){let o=document.createElementNS(hx,"svg"),a=Math.max(s.l,s.h),l=a*(n?.017:.034);o.setAttribute("viewBox",`0 0 ${s.l} ${s.h}`);let c=(u,f,d=o)=>{let p=document.createElementNS(hx,u);for(let[x,m]of Object.entries(f))p.setAttribute(x,String(m));return d.append(p),p};c("image",{href:s.image,width:s.l,height:s.h});let h=qh(t,e,s,r);r(t)&&h!==null&&c("path",{class:"moi",d:`M0 0L${-2.9*l} ${-5*l}A${5.8*l} ${5.8*l} 0 0 1 ${2.9*l} ${-5*l}Z`,style:"fill:var(--m)","fill-opacity":.45});for(let u of[...e].sort((f,d)=>+(f===t)-+(d===t))){let f=r(u);if(!f)continue;let d=c("g",{transform:`translate(${f.x*s.l} ${f.y*s.h})`,class:u===t?"point ici":"point"});c("title",{},d).textContent=u.nom,c("circle",{r:l*1.9,fill:"transparent"},d),c("circle",{r:l,style:`fill:${u===t?"var(--m)":"#2b3140"}`,stroke:"#fff","stroke-width":l*.3},d),n&&(c("text",{y:l*2.6,"text-anchor":"middle","font-size":l*1.7,"font-weight":600,fill:"#14181f",stroke:"#fff","stroke-width":l*.45,"paint-order":"stroke"},d).textContent=u.nom),u!==t&&d.addEventListener("click",p=>{p.stopPropagation(),i(u)})}return o}var EC=Math.PI/180;var px=s=>`https://www.google.com/maps/search/?api=1&query=${s.lat},${s.lon}`,mx=s=>`https://www.google.com/maps/dir/?api=1&destination=${s.lat},${s.lon}`,gx=s=>`${s.lat.toFixed(5)}, ${s.lon.toFixed(5)}`,dx=6371e3,jd=Math.PI/180,GE=(s,e)=>[(e.lon-s.lon)*jd*dx*Math.cos(s.lat*jd),(e.lat-s.lat)*jd*dx];function xx(s,e){if(e)return{plan:e,lieu:w=>w.place};let t=Q0(s);if(t)return{...t,pieces:!0};let n=s.filter(w=>w.gps);if(n.length<2)return null;let i=n[0].gps,r=new Map(n.map(w=>[w.id,GE(i,w.gps)])),o=[...r.values()].map(w=>w[0]),a=[...r.values()].map(w=>w[1]),l=Math.min(...o),c=Math.max(...o),h=Math.min(...a),u=Math.max(...a),f=Math.max(c-l,u-h);if(f<3)return null;let d=Math.max(c-l,f*.5)+f*.44,p=Math.max(u-h,f*.5)+f*.44,x=600/Math.max(d,p),m=Math.round(d*x),g=Math.round(p*x),v=(l+c-d)/2,b=(h+u+p)/2,_=10**Math.floor(Math.log10(d/3)),M=[5,2,1].map(w=>w*_).find(w=>w<=d/3)??_,E=M*x,y=(w,T)=>Array.from({length:Math.ceil(w/E)},(R,I)=>T(I*E)).join(""),S=`<svg xmlns="http://www.w3.org/2000/svg" width="${m}" height="${g}" viewBox="0 0 ${m} ${g}"><rect width="100%" height="100%" fill="#eef1ea"/><path d="${y(m,w=>`M${w.toFixed(1)} 0V${g}`)}${y(g,w=>`M0 ${w.toFixed(1)}H${m}`)}" stroke="#d3d9cc" stroke-width="2"/><g font-family="Segoe UI,Arial,sans-serif" font-size="24" font-weight="600" fill="#4a5346"><path d="M18 ${g-24}v8h${E.toFixed(1)}v-8" fill="none" stroke="#4a5346" stroke-width="3"/><text x="22" y="${g-32}">${M>=1e3?M/1e3+" km":M+" m"}</text><path d="M${m-30} 14l12 30-12-8-12 8z"/><text x="${m-30}" y="70" text-anchor="middle">N</text></g></svg>`;return{plan:{image:"data:image/svg+xml,"+encodeURIComponent(S),l:m,h:g},lieu:w=>{let T=r.get(w.id);return T&&{x:(T[0]-v)/d,y:(b-T[1])/p,cap:w.gps?.cap}}}}var WE="out vec3 loc; void main(){ loc=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",qE=`precision highp float; in vec3 loc; out vec4 s; uniform sampler2D carte; uniform float pret, choisi;
void main(){ vec3 v=normalize(loc); vec2 uv=vec2(atan(v.x,-v.z)/6.28318530718+.5,asin(clamp(v.y,-1.,1.))/3.14159265359+.5), a=dFdx(uv), b=dFdy(uv); a.x=fract(a.x+.5)-.5; b.x=fract(b.x+.5)-.5;
  vec3 c=mix(vec3(.62,.65,.7),textureGrad(carte,uv,a,b).rgb,pret); s=vec4(c*(1.+.16*choisi),1.); }`,Kd=s=>{let e=Math.max(0,Math.min(1,s));return e*e*(3-2*e)},vx=(s,e)=>s+Math.atan2(Math.sin(e-s),Math.cos(e-s)),Qa=class{constructor(e,t){this.photos=e;let n=new Ke;for(let i of Yd(e)){let r=i.forme,o=Kn(r),a=o.length,l=-r.appareil,c=r.plafond-r.appareil,h=Wi.triangulateShape(o.map(M=>new J(M[0],M[1])),[]),u=(M,E)=>{let y=new mt;return y.setAttribute("position",new Ze(M,3)),y.setIndex(E),y},f=new Cn({glslVersion:ws,vertexShader:WE,fragmentShader:qE,uniforms:{carte:{value:null},pret:{value:0},choisi:{value:0}}}),d=new pt,p=M=>o[M],x=M=>{let[E,y,S]=M.map(p);return(y[0]-E[0])*(S[1]-E[1])-(y[1]-E[1])*(S[0]-E[0])>0?M:[M[0],M[2],M[1]]},m=new Xe(u(o.flatMap(M=>[M[0],l,-M[1]]),h.flatMap(x)),f),g=new Xe(u(o.flatMap(M=>[M[0],c,-M[1]]),h.flatMap(M=>[...x(M)].reverse())),f),v=new Xe(u(o.flatMap((M,E)=>{let y=o[(E+1)%a];return[M[0],l,-M[1],y[0],l,-y[1],y[0],c,-y[1],M[0],c,-M[1]]}),o.flatMap((M,E)=>[0,1,2,0,2,3].map(y=>E*4+y))),f),b=(M,E)=>new Ei(new mt().setFromPoints(o.map(y=>new P(y[0],M,-y[1]))),new gs({color:E}));d.add(m,v,g,b(c,16777215),b(l,9147297)),d.position.set(r.x,r.appareil,-r.y),d.rotation.y=-r.cap,this.scene.add(d),d.updateMatrixWorld(!0),n.expandByObject(d);let _={p:i,groupe:d,sol:m,mat:f,ronds:[]};this.salles.push(_);for(let M of J0(e,i)){let E=new Xe(new _s(.16,.24,40),new ln({color:16777215,transparent:!0,opacity:.9,depthWrite:!1}));E.rotation.x=-Math.PI/2,E.position.set(M.forme.x,.02,-M.forme.y),this.scene.add(E),_.ronds.push({m:E,p:M})}}n.getCenter(this.centre),this.centre.y=.8,this.rayon=Math.max(3,n.getSize(new P).length()/2),this.loin=this.rayon*2.1,this.cam.rotation.order="YXZ",this.charge=this.images(t)}photos;scene=new Mi;cam=new Xt(45,1,.05,2e3);salles=[];centre=new P;rayon=5;tourne=.6;haut=.95;loin=12;plan=!1;hautAvant=.95;butHaut=null;vol=null;fini=!1;entre=!1;bouge=!0;cible=new en(1,1,{samples:4});ecran=new Xe(new Wn(2,2),new Cn({glslVersion:ws,depthTest:!1,vertexShader:"out vec2 p; void main(){ p=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:"precision mediump float; in vec2 p; out vec4 s; uniform sampler2D t; void main(){ vec4 c=texture(t,p); s=vec4(c.rgb+mix(vec3(.10,.12,.15),vec3(.26,.30,.36),p.y)*(1.-c.a),1.); }",uniforms:{t:{value:this.cible.texture}}}));feuille=new Mi().add(this.ecran);dessiner(e){let t=e.getDrawingBufferSize(new J);(t.x!==this.cible.width||t.y!==this.cible.height)&&this.cible.setSize(t.x,t.y);let n=e.getClearColor(new Ie),i=e.getClearAlpha();e.setClearColor(0,0),e.setRenderTarget(this.cible),e.render(this.scene,this.cam),e.setRenderTarget(null),e.setClearColor(n,i),e.render(this.feuille,this.cam)}charge;async images(e){for(let t of this.salles)try{let n=await e(t.p);if(this.fini)return n.close();let i=new Dt(n);i.flipY=!1,i.colorSpace=bn,i.wrapS=wn,i.minFilter=_n,i.anisotropy=4,i.needsUpdate=!0,t.mat.uniforms.carte.value=i,t.mat.uniforms.pret.value=1,this.bouge=!0}catch{}}static possible=e=>dr(e).length>0;contient(e){return this.salles.some(t=>t.ronds.some(n=>n.p===e))}taille(e,t){this.cam.aspect=e/t,this.bouge=!0}orbite(){let e=Math.max(1,1.05/this.cam.aspect),t=this.loin*e,n=Math.cos(this.haut);return new P(this.centre.x+t*n*Math.sin(this.tourne),this.centre.y+t*Math.sin(this.haut),this.centre.z+t*n*Math.cos(this.tourne))}tourner(e,t){this.tourne-=e*.006,this.plan||(this.haut=Math.max(.15,Math.min(1.52,this.haut+t*.006))),this.bouge=!0}vuePlan(e){e!==this.plan&&(e&&(this.hautAvant=this.haut),this.plan=e,this.butHaut=e?1.5:this.hautAvant,this.bouge=!0)}zoomer(e){this.loin=Math.max(this.rayon*.5,Math.min(this.rayon*5,this.loin*e)),this.bouge=!0}voler(e,t,n,i,r,o){this.vol?.fin(),this.bouge=!0;let a=this.cam,l=e.clone().sub(a.position),c=a.rotation.y,h=a.rotation.x,u=o?vx(c,Math.atan2(-l.x,-l.z)):c,f=o?Math.atan2(l.y,Math.hypot(l.x,l.z)):h;return new Promise(d=>{this.vol={p0:a.position.clone(),p1:e,y:[c,u,vx(u,t)],x:[h,f,n],f0:a.fov,f1:i,t:0,duree:r,fin:d}})}entrer(e,t,n,i){let r=e.forme,o=this.voler(new P(r.x,r.appareil,-r.y),-(t+r.cap),n,i,2.4,!0);return this.entre=!0,o}remonter(){this.arreter(),this.entre=!1,this.bouge=!0}get occupe(){return this.entre||!!this.vol}sortir(e,t,n,i){let r=e.forme,o=this.cam;o.position.set(r.x,r.appareil,-r.y),o.rotation.set(n,-(t+r.cap),0),o.fov=i,this.tourne=-(t+r.cap);let a=this.orbite(),l=this.centre.clone().sub(a);return this.voler(a,Math.atan2(-l.x,-l.z),Math.atan2(l.y,Math.hypot(l.x,l.z)),45,2,!1)}arreter(){let e=this.vol;this.vol=null,e?.fin()}get enVol(){return!!this.vol}avancer(e){let t=this.vol,n=this.cam;if(t){t.t=Math.min(1,t.t+e/t.duree);let i=Kd(t.t),r=Kd(i/.4),o=Kd((i-.5)/.5),a=l=>l[0]+(l[1]-l[0])*r+(l[2]-l[1])*o;n.position.lerpVectors(t.p0,t.p1,i),n.rotation.set(a(t.x),a(t.y),0,"YXZ"),n.fov=t.f0+(t.f1-t.f0)*i,this.bouge=!0,t.t===1&&this.arreter()}else if(!this.entre){let i=this.butHaut;i!==null&&(this.haut+=(i-this.haut)*Math.min(1,e*5),Math.abs(i-this.haut)<.002&&(this.haut=i,this.butHaut=null),this.bouge=!0),n.position.copy(this.orbite()),n.fov=45,n.lookAt(this.centre)}n.updateProjectionMatrix()}viser(e,t){let n=new Ri;this.cam.updateMatrixWorld(),n.setFromCamera(new J(e,t),this.cam);let i=null;for(let l of this.salles)for(let c of n.intersectObjects(l.groupe.children.filter(h=>h instanceof Xe),!1))(!i||c.distance<i.d)&&(i={d:c.distance,s:l,q:c.point});if(!i)return null;let{s:r,q:o}=i,a=l=>Math.hypot(l.forme.x-o.x,-l.forme.y-o.z);return r.ronds.reduce((l,c)=>a(c.p)<a(l.p)?c:l).p}montrer(e){for(let t of this.salles){let n=e&&t.ronds.some(i=>i.p===e)?1:0;t.mat.uniforms.choisi.value!==n&&(t.mat.uniforms.choisi.value=n,this.bouge=!0)}}noms(){return this.cam.updateMatrixWorld(),this.salles.map(e=>{let t=Kn(e.p.forme).map(i=>Ja(e.p.forme,i)),n=new P(t.reduce((i,r)=>i+r[0],0)/t.length,.1,-t.reduce((i,r)=>i+r[1],0)/t.length).project(this.cam);return{p:e.p,x:n.x,y:n.y}})}detruire(){this.fini=!0,this.arreter(),this.cible.dispose(),this.ecran.geometry.dispose(),this.ecran.material.dispose(),this.scene.traverse(e=>{let t=e;t.geometry?.dispose(),t.material?.dispose?.()});for(let e of this.salles){let t=e.mat.uniforms.carte.value;t?.image?.close?.(),t?.dispose()}}};function Xh(s){let e=Math.tan(s.fov*Math.PI/360)*s.aspect,t=Math.max(0,Math.min(1,(e-.35)/.9)),n=Math.cos(s.tangage);return .85*t*t*(3-2*t)*n*n*(1-(s.raide??0))}var yx=(s,e)=>[Math.sin(s)*Math.cos(e),Math.sin(e),-Math.cos(s)*Math.cos(e)];function wo(s,e,t){let[n,i,r]=yx(e-s.lacet,t),o=Math.cos(s.tangage),a=Math.sin(s.tangage),l=i*o+r*a,c=-i*a+r*o,h=Math.hypot(n,c),u=Xh(s),f=-c/h;if(f<.02)return null;let d=(u+1)/(u+f),p=Math.tan(s.fov*Math.PI/360);return[d*n/h/(p*s.aspect),d*l/h/p]}function Yh(s,e,t){let n=Math.tan(s.fov*Math.PI/360),i=Xh(s),r=e*n*s.aspect,o=t*n,a=r*r/((i+1)*(i+1)),l=(-a*i+Math.sqrt(Math.max(0,a*a*i*i-(a+1)*(a*i*i-1))))/(a+1),c=(i+1)/(i+l),h=Math.atan2(r,c*l),u=Math.atan(o/c),[f,d,p]=yx(h,u),x=Math.cos(s.tangage),m=Math.sin(s.tangage),g=d*x-p*m,v=d*m+p*x,b=s.lacet+Math.atan2(f,-v);return{lacet:Math.atan2(Math.sin(b),Math.cos(b)),tangage:Math.asin(Math.max(-1,Math.min(1,g)))}}var _x=(s,e)=>Math.max(18,Math.min(60,360/Math.PI*Math.atan(e*Math.PI/(s*1.9)))),bx=(s,e,t)=>{let n=t+Math.PI+s-e;return Math.atan2(Math.sin(n),Math.cos(n))},Mx="out vec2 p; void main(){ p=position.xy; gl_Position=vec4(position.xy,0.,1.); }",XE=`
uniform highp sampler2D atlas, table; uniform vec4 niv[2]; uniform float tailleAtlas;
/** Couleur prise dans les carreaux d'un niveau, et confiance de 0 à 1. */
vec4 carreau(int i, vec2 uv, vec2 gx, vec2 gy){ vec4 N=niv[i]; if(N.w<.5) return vec4(0.);
  vec2 px=min(vec2(fract(uv.x),1.-uv.y)*N.xy,N.xy-.01), k=floor(px/768.); vec4 e=texelFetch(table,ivec2(k)+ivec2(0,int(N.z)),0); if(e.b<=0.) return vec4(0.);
  vec2 a=gx*N.xy*vec2(1.,-1.), b=gy*N.xy*vec2(1.,-1.); float grand=max(length(a),length(b)), fin=abs(a.x*b.y-a.y*b.x)/max(grand,1e-6);
  float w=e.b*(1.-smoothstep(1.75,2.2,fin))*(1.-smoothstep(5.,9.,grand)); if(w<=0.) return vec4(0.);
  vec2 o=floor(e.rg*255.+.5)*784.+8.+px-k*768., T=vec2(tailleAtlas), a1=a*.25, b1=b*.25, a2=clamp(a*.8,-6.,6.), b2=clamp(b*.8,-6.,6.);
  #define L(q) textureLod(atlas,(q)/T,0.).rgb
  vec3 r=(L(o+a1+b1)+L(o+a1-b1)+L(o-a1+b1)+L(o-a1-b1))*.25, flou=(L(o+a2)+L(o-a2)+L(o+b2)+L(o-b2))*.25, c=mix(net(atlas,o,T),r,smoothstep(.9,1.1,grand));
  return vec4(c+clamp((c-flou)*.35,-.07,.07)*smoothstep(.45,.9,grand),w); }`,Sx=(s,e=!1)=>`
precision highp float; in vec2 p; out vec4 s;
uniform sampler2D carte; uniform vec2 taille, regard, bord, ecran; uniform vec3 pas; uniform float d, opacite, lisse; uniform vec2 murs[24], haut; uniform int nb, penche; uniform mat3 niveau;
const float PI=3.14159265359;
${s}
vec2 uvDe(vec2 q){ vec3 v=rayon(q); float a=cos(regard.y), b=sin(regard.y); v=vec3(v.x,v.y*a-v.z*b,v.y*b+v.z*a);
  a=cos(regard.x); b=sin(regard.x); v=vec3(v.x*a-v.z*b,v.y,v.x*b+v.z*a);
  if(nb>0){ vec2 o=vec2(pas.x,-pas.z), w=vec2(v.x,-v.z); float t=v.y<0.? (haut.x-pas.y)/v.y : v.y>0.? (haut.y-pas.y)/v.y : 1e3;
    for(int i=0;i<nb;i++){ vec2 m=murs[i], e=murs[i+1<nb?i+1:0]-m; float n=w.x*e.y-w.y*e.x; if(n>-1e-6) continue; vec2 q=m-o; float k=(q.x*e.y-q.y*e.x)/n; if(k>0.&&k<t){ float s=dot(w*k-q,e)/dot(e,e); if(s>=0.&&s<=1.) t=k; } }
    v=normalize(pas+v*max(t,.01)); }
  else { float m=dot(pas,v); v=normalize(pas+v*(-m+sqrt(max(0.,m*m+1.-dot(pas,pas))))); }
  if(penche>0) v=niveau*v;
  return vec2(atan(v.x,-v.z)/(2.*PI)+.5,asin(clamp(v.y,-1.,1.))/PI+.5); }
vec3 net(sampler2D carte, vec2 t, vec2 taille){ vec2 c=floor(t-.5)+.5, f=t-c, w0=f*(-.5+f*(1.-.5*f)), w1=1.+f*f*(-2.5+1.5*f), w2=f*(.5+f*(2.-1.5*f)), w3=f*f*(-.5+.5*f), w12=w1+w2, a=(c-1.)/taille, b=(c+w2/w12)/taille, e=(c+2.)/taille;
  vec4 r=vec4(textureLod(carte,vec2(b.x,a.y),0.).rgb,1.)*w12.x*w0.y+vec4(textureLod(carte,vec2(a.x,b.y),0.).rgb,1.)*w0.x*w12.y+vec4(textureLod(carte,b,0.).rgb,1.)*w12.x*w12.y+vec4(textureLod(carte,vec2(e.x,b.y),0.).rgb,1.)*w3.x*w12.y+vec4(textureLod(carte,vec2(b.x,e.y),0.).rgb,1.)*w12.x*w3.y;
  return r.rgb/r.a; }
${e?XE:""}
void main(){ vec2 q=p*bord, uv=uvDe(q), e=2.*bord/ecran;
  vec2 gx=uvDe(q+vec2(e.x,0.))-uv, gy=uvDe(q+vec2(0.,e.y))-uv; gx.x=fract(gx.x+.5)-.5; gy.x=fract(gy.x+.5)-.5;
  float n=max(length(gx*taille),length(gy*taille)); vec3 c;
  if(lisse<.5) c=textureLod(carte,uv,0.).rgb;
  else { float reste=1.; vec3 total=vec3(0.);
  ${e?"for(int i=1;i>=0&&reste>.002;i--){ vec4 q=carreau(i,uv,gx,gy); total+=reste*q.a*q.rgb; reste*=1.-q.a; }":""}
  if(reste>.002){ vec3 r=textureGrad(carte,uv,gx*.75,gy*.75).rgb, flou=textureGrad(carte,uv,gx*2.6,gy*2.6).rgb; c=mix(net(carte,uv*taille,taille),r,smoothstep(.9,1.1,n)); c+=clamp((c-flou)*.35,-.07,.07)*smoothstep(.45,.9,n); total+=reste*c; }
  c=total; }
  s=vec4(clamp(c,0.,1.),opacite); }`,Ex=Sx(`vec3 rayon(vec2 q){ float k=q.x*q.x/((d+1.)*(d+1.)), c=(-k*d+sqrt(max(0.,k*k*d*d-(k+1.)*(k*d*d-1.))))/(k+1.), S=(d+1.)/(d+c);
  return normalize(vec3(sqrt(max(0.,1.-c*c))*sign(q.x),q.y/S,-c)); }`,!0),NC=Sx(`vec3 rayon(vec2 q){ float r=length(q), k=r*r/((d+1.)*(d+1.)), c=(-k*d+sqrt(max(0.,1.+k*(1.-d*d))))/(k+1.);
  return vec3(r>0. ? q/r*sqrt(max(0.,1.-c*c)) : vec2(0.),-c); }`);var nl=768,YE=8,el=nl+2*YE,tl=32,Tx=16;var wx=s=>[Math.ceil(s.l/nl),Math.ceil(s.h/nl)],$E=[8,4],Ax=s=>`VRK_FICHIER(${JSON.stringify(s)},"`;function Rx(s,{n:e,x:t,y:n}){let[i]=wx(s.niveaux[e]),[r,o]=$E,a=Math.floor(t/r),l=Math.floor(n/o),c=`${e}-${a}-${l}`,h=(n-l*o)*Math.min(r,i-a*r)+t-a*r,u=s.index?.[c];return{nom:`${s.base}-${c}.js`,cle:c,i:h,de:u?.[h]??0,a:u?.[h+1]??0}}function ZE(s,e,t,n){let i=Math.PI*t/Math.tan(e.fov*Math.PI/360),r=new Map,o=16,a=10,l=0;for(;l+1<s.niveaux.length&&i>s.niveaux[l].l*1.15;)l++;for(let c=0;c<=a;c++)for(let h=0;h<=o;h++){let u=h/o*2-1,f=c/a*2-1,d=Yh(e,u,f),p=Math.hypot(u,f),x=((d.lacet/(2*Math.PI)+.5)%1+1)%1,m=Math.max(0,Math.min(1,.5-d.tangage/Math.PI));for(let g=0;g<=l;g++){let v=s.niveaux[g],[b,_]=wx(v),M=Math.min(b-1,Math.floor(x*v.l/nl)),E=Math.min(_-1,Math.floor(m*v.h/nl)),y=`${g}-${M}-${E}`,S=r.get(y);(!S||p<S.d)&&r.set(y,{n:g,x:M,y:E,d:p})}}return[...r.values()].sort((c,h)=>c.n-h.n||c.d-h.d).slice(0,n).map(({n:c,x:h,y:u})=>({n:c,x:h,y:u}))}var $h=class{constructor(e,t,n){this.rendu=e;this.cote=t;this.lire=n;this.cases=Array(t*t).fill(null),this.atlas=new en(t*el,t*el,{depthBuffer:!1,generateMipmaps:!1,minFilter:Lt,magFilter:Lt,colorSpace:bn}),this.preparer()}rendu;cote;lire;table=new ui(new Uint8Array(tl*tl*4),tl,tl);atlas;cases;t=null;tour=0;enCours=new Set;prets=[];echecs=new Map;dernier="";voulus=[];calme=!1;refuse=!1;preparer(){let e=this.rendu.getContext();for(;e.getError()&&!e.isContextLost(););this.rendu.initRenderTarget(this.atlas),this.refuse=e.getError()!==e.NO_ERROR}ouvrir(e,t){if(this.fermer(),this.t=e,this.calme=!1,this.refuse){this.calme=!0;return}t.atlas.value=this.atlas.texture,t.table.value=this.table,t.tailleAtlas.value=this.cote*el,e.niveaux.forEach((n,i)=>t.niv.value[i].set(n.l,n.h,i*Tx,1))}fermer(){this.t=null,this.tour++,this.enCours.clear(),this.echecs.clear();for(let e of this.prets.splice(0))e.i.close();this.cases.fill(null),this.dernier="",this.voulus=[],this.table.image.data.fill(0),this.table.needsUpdate=!0}reprendre(){let e=this.t;this.fermer(),this.t=e,this.preparer()}noter(e,t,n){let i=((e.y+e.n*Tx)*tl+e.x)*4,r=this.table.image.data;r[i]=t%this.cote,r[i+1]=Math.floor(t/this.cote),r[i+2]=Math.round(n*255),r[i+3]=255,this.table.needsUpdate=!0}avancer(e,t,n){if(!this.t||this.refuse)return!1;let i=[e.lacet,e.tangage,e.fov].map(u=>u.toFixed(2)).join()+e.aspect.toFixed(2)+t,r=!1;i!==this.dernier&&(this.dernier=i,this.voulus=ZE(this.t,e,t,this.cases.length));let o=performance.now(),a=new Map(this.cases.flatMap((u,f)=>u?[[u.cle,f]]:[])),l=new Set,c=[];for(let u of this.voulus){let f=`${u.n}-${u.x}-${u.y}`,d=a.get(f);l.add(f),d!==void 0?this.cases[d].vu=o:c.push({cle:f,v:u})}let h=this.prets.shift();if(h&&(this.enCours.delete(h.cle),a.has(h.cle)?h.i.close():r=this.poser(h,l,o)),r){let u=c.findIndex(f=>f.cle===h.cle);u>=0&&c.splice(u,1)}for(let u of c){if(this.enCours.size>=6)break;!this.enCours.has(u.cle)&&(this.echecs.get(u.cle)??0)<3&&this.demander(u.cle,u.v)}return this.cases.forEach((u,f)=>{u&&u.voile<1&&(u.voile=Math.min(1,u.voile+n*5),this.noter(u,f,u.voile),r=!0)}),this.calme=!c.some(u=>(this.echecs.get(u.cle)??0)<3),r}demander(e,t){let n=this.tour;this.enCours.add(e),this.lire(this.t,t).then(i=>createImageBitmap(i)).then(i=>{n!==this.tour?i.close():this.prets.push({cle:e,v:t,i})}).catch(()=>{n===this.tour&&(this.echecs.set(e,(this.echecs.get(e)??0)+1),setTimeout(()=>{n===this.tour&&this.enCours.delete(e)},1500))})}poser(e,t,n){let i=this.cases.indexOf(null);if(i<0){let a=1/0;this.cases.forEach((l,c)=>{!t.has(l.cle)&&l.vu<a&&(a=l.vu,i=c)})}if(i<0||!t.has(e.cle)&&this.cases[i])return e.i.close(),!1;let r=this.cases[i];r&&this.noter(r,i,0);let o=new Dt(e.i);return o.flipY=!1,this.rendu.copyTextureToTexture(o,this.atlas.texture,null,new J(i%this.cote*el,Math.floor(i/this.cote)*el)),o.dispose(),e.i.close(),this.cases[i]={cle:e.cle,...e.v,vu:n,voile:0},!0}get etat(){return{poses:this.cases.filter(Boolean).length,voulus:this.voulus.length,places:this.cases.length,enCours:this.enCours.size,fins:this.cases.filter(e=>e?.n===1).length}}detruire(){this.fermer(),this.atlas.dispose(),this.table.dispose()}};var He=(s,e="",t="")=>{let n=document.createElement(s);return e&&(n.className=e),t&&(n.textContent=t),n},Co=(s,e="image/jpeg")=>{let t=atob(s),n=new Uint8Array(t.length);for(let i=0;i<n.length;i++)n[i]=t.charCodeAt(i);return new Blob([n],{type:e})},jE={maquette:"M12 3 3 7.5v9L12 21l9-4.5v-9zM3 7.5l9 4.5 9-4.5M12 12v9",plan:"M4 4h7v6h9v10H4zM11 10v4M4 14h3",dedans:"M13 4.6a1.6 1.6 0 1 0 0-.1M12 8l-1.5 6 3 2.5.8 5M10.500 14l-1 3.500L6.500 21.500M11.800 8.500 8 10.500V14M12.500 9l2 3 3 1",liste:"M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01",partager:"M18 5.500a2.500 2.500 0 1 0 0-.1M6 12a2.500 2.500 0 1 0 0-.1M18 18.500a2.500 2.500 0 1 0 0-.1M8 11l8-4.500M8 13l8 4.500",plein:"M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5",mesure:"M3 16 16 3l5 5L8 21zM7 12l2 2M10 9l2 2M13 6l2 2",gps:"M12 21s7-6.500 7-11.500a7 7 0 0 0-14 0C5 14.500 12 21 12 21zM12 12a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z"},Ds=(s,e,t)=>{s.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${jE[e]}"/></svg>`,s.classList.add("rond"),s.dataset.nom=t,s.setAttribute("aria-label",t),s.removeAttribute("title")},Ao=new Map,il=new Map;globalThis.VRK_FICHIER=(s,e)=>{let t=il.get(s);il.delete(s),t?.forEach(n=>n(e))};function Ro(s,e=!0){let t=e?Ao.get(s):void 0;return t||(t=new Promise((n,i)=>{il.set(s,[...il.get(s)??[],n]);let r=He("script");r.src=s,r.onload=()=>r.remove(),r.onerror=()=>{Ao.delete(s),il.delete(s),r.remove(),i(new Error("Cette photo n'a pas pu se charger. Vérifiez la connexion, puis réessayez."))},document.head.append(r)}),e&&Ao.set(s,t),Ao.size>12&&Ao.delete(Ao.keys().next().value)),t}var Cx=globalThis.location?.protocol.startsWith("http")??!1,Jd=!1;async function KE(s,e){let{nom:t,cle:n,de:i,a:r}=Rx(s,e);if(Cx){let l=await fetch(`${t}?${e.n}-${e.x}-${e.y}`,{headers:{Range:`bytes=${i}-${r-1}`}}).catch(c=>{if(Jd)throw c;return null});if(l&&l.status!==200&&l.status!==206)throw new Error(`${t} : ${l.status}`);if(l?.status===206){let c=await l.text().catch(()=>"");if(c.length===r-i)return Jd=!0,Co(c);if(Jd)throw new Error(t)}else l?.body?.cancel();Cx=!1}let o=await Ro(t),a=Ax(t).length;return Co(o.slice(i-a,r-a))}var Px=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,"0")}`,Zh=class{constructor(e,t){this.visite=t;if(t.contenu.type!=="photos")throw new Error("Pas de photos");this.photos=t.contenu.photos;let n=He("style");n.textContent=kh+Vh+cx,this.rendu.setPixelRatio(Math.min(devicePixelRatio,2));let i=this.rendu.domElement;i.tabIndex=0,i.setAttribute("aria-label","Photo 360° : glisser ou utiliser les flèches pour regarder autour");let r=He("div","vv-barre"),o=He("button","vv-b vv-plein","Plein écran");o.onclick=()=>document.fullscreenElement?document.exitFullscreen():this.racine.requestFullscreen?.(),this.position.onclick=()=>this.montrerPosition();let a=h=>{this.touche=!0,h().catch(u=>this.dire(u?.message??String(u))).finally(()=>this.majModes())};this.boutMaq.onclick=()=>a(async()=>{this.dehors||await this.voirMaquette(),this.maq?.vuePlan(!1)}),this.boutPlan.onclick=()=>a(async()=>{this.dehors||await this.voirMaquette(),this.maq?.vuePlan(!0)}),this.boutDedans.onclick=()=>a(async()=>{this.dehors&&await this.aller(this.scene,!1,!1,{lacet:this.lacet,tangage:this.tangage})}),Ds(this.boutMaq,"maquette","Maquette 3D"),Ds(this.boutPlan,"plan","Plan, vu de dessus"),Ds(this.boutDedans,"dedans","Dans la photo"),Ds(this.boutMes,"mesure","Mesurer"),Ds(this.position,"gps","Position sur la carte"),Ds(o,"plein","Plein écran"),this.modes.setAttribute("role","group"),this.modes.setAttribute("aria-label","Façon de voir le lieu"),this.modes.append(this.boutMaq,this.boutPlan,this.boutDedans),this.boutMes.onclick=()=>this.mesurer(!this.mesure),this.svg.classList.add("p360-traits"),r.append(this.boutMes,this.position,o);let l=(t.contact??"").replace(/[^\d]/g,"").replace(/^00/,"").replace(/^0/,"213");if(l.length>=9){let h=He("a","vv-b vv-contact","WhatsApp");h.href=`https://wa.me/${l}?text=${encodeURIComponent(`Bonjour, je suis intéressé par « ${t.titre} ».`)}`,h.target="_blank",h.rel="noopener",r.append(h)}this.cercle.append(He("span"),He("i")),this.cercle.hidden=this.bulle.hidden=this.attente.hidden=this.lecture.hidden=this.position.hidden=this.carte.hidden=!0,this.racine.append(n,i,He("div","p360-voile"),this.svg,this.noms,this.cercle,this.calque,He("div","vv-titre"),this.chemins,this.lecture,this.carte,this.aide,this.bulle,this.attente),this.avantB.onclick=()=>this.voisine(-1),this.apresB.onclick=()=>this.voisine(1);let c=He("div","p360-sol");c.append(this.rose),this.chemins.append(this.versOu,this.avantB,c,this.apresB),this.guide=new Eo({racine:this.racine,visite:t,vue:()=>this.vueVisite(),montrer:h=>this.montrer(h),deriver:h=>{this.derive=h,h||this.maq?.arreter()},lieux:()=>this.photos.filter(h=>!h.cache).map(h=>({nom:h.nom,ouvrir:()=>this.aller(h)})),etiquettes:()=>this.photos.flatMap(h=>h.infos.map(u=>({titre:u.titre,texte:u.texte,ou:h.nom,ouvrir:async()=>{await this.montrer({...u,photo:h.id}),this.scene===h&&To(this.bulle,u)}}))),preparer:h=>{let u=this.photos.find(f=>f.id===h.photo);u?.fichiers&&Ro(u.fichiers.petit).catch(()=>{})}}),Ds(this.guide.chercher,"liste","Sommaire et recherche"),Ds(this.guide.partager,"partager","Partager"),r.prepend(this.guide.chercher,this.guide.partager),this.bas.append(this.guide.tele,this.modes,this.menu,r),this.racine.insertBefore(this.bas,this.chemins),Oh(this.racine,t),e.append(this.racine),this.souris(i),i.addEventListener("webglcontextrestored",()=>{for(let h of this.jeux)h.car.reprendre();this.aDessiner=2}),addEventListener("keydown",this.clavier),addEventListener("keyup",this.clavier),addEventListener("blur",this.perdu),this.obs=new ResizeObserver(()=>this.taille()),this.obs.observe(this.racine)}visite;racine=He("div","vv p360");scene;lacet=0;tangage=0;surClic=null;surScene=()=>{};cadres=null;surCadre=e=>{};surPlan=null;photos;rendu=new io({antialias:!1});monde=new Mi;cam=new Zs;zoom=0;largeur=4096;toile2=new Wn(2,2);balles=[];reperes=[];chemins=He("div","p360-chemins");rose=He("div","p360-rose");versOu=He("div","p360-ou");position=He("button","vv-b p360-gps","Position GPS");touches=new Set;elan={l:0,t:0};aDessiner=2;dernier=0;demande=0;fini=!1;menu=He("div","vv-menu");carte=He("div","vv-carte");grand=!1;cap=null;place=null;instant=0;film=null;lecture=He("div","p360-lecture");calque=He("div","p360-reperes");attente=He("div","p360-attente","Chargement…");bulle=He("div","p360-bulle");aide=He("div","vv-aide");obs;guide;glisse=null;derive=!1;cercle=He("div","p360-cercle");maq=null;dehors=!1;raide=0;touche=!1;boutMaq=He("button","vv-b","Maquette");boutPlan=He("button","vv-b","Plan");boutDedans=He("button","vv-b","Dedans");modes=He("div","vv-maq vv-modes");boutMes=He("button","vv-b vv-mesure","Mesurer");noms=He("div","p360-noms");svg=document.createElementNS("http://www.w3.org/2000/svg","svg");mesure=null;coins=null;traits=null;surCoin=(e,t,n)=>{};oterCoin=e=>{};clavier=e=>{if(!/INPUT|TEXTAREA|SELECT/.test(e.target?.tagName??"")){if(e.key==="Escape"&&(this.bulle.hidden=!0),e.type==="keydown"&&!e.repeat&&(e.key==="PageDown"||e.key==="PageUp")&&(e.preventDefault(),this.voisine(e.key==="PageDown"?1:-1)),e.type==="keydown"&&!e.repeat&&e.key==="Enter"&&e.target===this.rendu.domElement){let t=this.enFace();t&&this.suivre(t)}if(e.key.startsWith("Arrow")){if(e.type==="keydown"&&!this.dehors&&(e.key==="ArrowUp"||e.key==="ArrowDown")&&!this.touches.has(e.key)){if(this.balles.length>1||performance.now()-this.marche<500)return e.preventDefault();let t=this.enFace(.7,this.lacet+(e.key==="ArrowUp"?0:Math.PI));if(t){e.preventDefault(),e.repeat||(this.marche=performance.now(),this.suivre(t));return}}e.preventDefault(),this.lacher(),e.type==="keydown"?this.touches.add(e.key):this.touches.delete(e.key)}}};marche=-1e9;niveau=null;bas=He("div","p360-bas");avantB=He("button","p360-bout");apresB=He("button","p360-bout");apercus=new WeakMap;perdu=()=>this.touches.clear();jeux=[];async demarrer(e=this.photos[0]){this.modes.hidden=!this.maquettePossible,this.majModes(),this.majMenu(),e&&await this.aller(e),this.dire(this.photos.length>1?"Glissez pour regarder autour. Touchez une flèche pour avancer":"Glissez pour regarder autour"),requestAnimationFrame(this.boucle)}async ouvrir(){let e=Hh(location.hash,this.visite),t=e&&this.photos.find(n=>n.id===e.photo);if(await this.demarrer(t||void 0),e?.dehors||!e&&this.visite.maquetteDebut&&this.maquettePossible){if(await this.voirMaquette(!0),e||(await Promise.race([this.maq.charge,new Promise(n=>setTimeout(n,6e3))]),this.derive=!this.touche,await new Promise(n=>setTimeout(n,2200)),this.derive=!1,this.touche||this.fini))return;this.visite.guideAuto?this.guide.lancer():this.dehors&&await this.aller(this.scene)}else e?(this.lacet=e.lacet,this.tangage=e.tangage,this.zoom=e.fov??0,this.aDessiner=2):this.visite.guideAuto&&this.guide.lancer()}vueVisite(){return this.dehors?{dehors:!0,lacet:0,tangage:0}:{photo:this.scene.id,lacet:this.lacet,tangage:this.tangage,...this.zoom?{fov:this.zoom}:{}}}lacher(){let e=this.glisse;this.glisse=null,e?.fin()}regarder(e){this.lacher(),this.elan={l:0,t:0};let t=[this.lacet,this.tangage,this.vue.fov],n=this.zoom;this.zoom=0;let i=this.vue.fov;this.zoom=n;let r=[t[0]+Math.atan2(Math.sin(e.lacet-t[0]),Math.cos(e.lacet-t[0])),e.tangage,e.fov??i],o=Math.hypot(r[0]-t[0],r[1]-t[1])+Math.abs(r[2]-t[2])/60;return o<.01?Promise.resolve():new Promise(a=>{this.glisse={de:t,a:r,fov:e.fov??0,t:0,duree:Math.min(3,.6+o*.8),fin:a}})}async montrer(e){if(e.dehors)return this.voirMaquette();let t=this.photos.find(n=>n.id===e.photo);if(t){if(t!==this.scene||this.dehors){let n=this.scene.liens.some(i=>i.vers===t.id)&&t.liens.some(i=>i.vers===this.scene.id)||this.passage(this.scene,t);if(await this.aller(t,!1,n,e),this.scene!==t)return}await this.regarder(e)}}redessiner(){this.aDessiner=2}majImage(){this.rendu.domElement.style.filter=ah(this.scene?.retouche)}vignette(){return this.placer(),this.rendu.render(this.monde,this.cam),this.rendu.domElement}dire(e){this.aide.textContent=e,this.aide.classList.add("on")}majMenu(){this.menu.replaceChildren(...this.photos.filter(t=>!t.cache).map(t=>{let n=He("button",t===this.scene?"ici":"",t.nom);return n.onclick=()=>{(t!==this.scene||this.dehors)&&this.aller(t,!1,this.scene?.liens.some(i=>i.vers===t.id))},n}));for(let[t,n,i]of[[-1,this.avantB,"Photo précédente"],[1,this.apresB,"Photo suivante"]]){let r=this.scene&&this.aCote(t);if(n.hidden=!r,r){let o=He("span","",r.nom);n.replaceChildren(...t<0?["‹",o]:[o,"›"]),n.setAttribute("aria-label",`${i} : ${r.nom}`),n.title=i}}this.menu.hidden=this.menu.children.length<2;let e=this.menu.querySelector(".ici");e&&(this.menu.scrollLeft=e.offsetLeft-(this.menu.clientWidth-e.offsetWidth)/2)}get vue(){let e=(this.racine.clientWidth||16)/(this.racine.clientHeight||9);return{lacet:this.lacet,tangage:this.tangage,fov:this.zoom||(e>1?64:80),aspect:e,raide:this.raide}}async image(e,t){let n=matchMedia("(pointer: coarse)").matches&&Math.min(screen.width,screen.height)<900,i=e.fichiers,r=!t&&!i?this.apercus.get(e):void 0,o=r?.de===e.image&&e.image?r.petit:Co(i?await Ro(i.petit):e.image),a=(navigator.deviceMemory??8)<=4,l=Math.min(this.rendu.capabilities.maxTextureSize,n?6144:a?8192:16384),c={imageOrientation:"flipY"},h=await createImageBitmap(o,c);return h.width<=l?h:(h.close(),createImageBitmap(o,{...c,resizeWidth:l,resizeHeight:l/2,resizeQuality:"high"}))}texture(e){let t=new Dt(e);return t.flipY=!1,t.colorSpace=bn,t.wrapS=wn,t.minFilter=_n,t.anisotropy=Math.min(8,this.rendu.capabilities.getMaxAnisotropy()),t.needsUpdate=!0,t}aCote(e){let t=this.photos,n=t.indexOf(this.scene);for(let i=1;i<t.length;i++){let r=t[(n+e*i+t.length*i)%t.length];if(!r.cache)return r}return null}voisine(e){let t=this.aCote(e);t&&this.suivre(t)}sorties(){return(this.scene?.liens??[]).flatMap(e=>{let t=this.photos.find(n=>n.id===e.vers);return t&&!e.cache?[{l:e,v:t,nom:e.nom||t.nom}]:[]})}suivre(e){this.aller(e,!1,!0).catch(t=>this.dire(t?.message??String(t)))}enFace(e=1.1,t=this.lacet){return this.sortie(e,t)?.v??null}auSol(e){let t=this.scene,n=t?.forme,i=Kn(n);if(!t||!n||i.length<3||e.tangage>-.02)return null;let r=Xd(n,i,e);if(!r||r[1]>-n.appareil*.97)return null;let[o,a]=Ja(n,[r[0],r[2]]),l=u=>Math.hypot(u.forme.x-o,u.forme.y-a),c=Math.min(l(t),3),h=null;for(let u of this.photos)!u.cache&&u!==t&&this.passage(t,u)&&l(u)<c&&(as(this.photos,u)===as(this.photos,t)||this.sorties().some(f=>f.v===u))&&(c=l(u),h={v:u,nom:u.nom});return h}marcherVers(e){let t=this.cibleClic(e);return t&&this.suivre(t.v),!!t}cibleClic(e){return e.tangage<.25?this.auSol(e)??(()=>{let t=this.sortie(.55,e.lacet);return t&&{v:t.v,nom:t.nom}})():null}sortie(e=1.1,t=this.lacet){let n=e,i=null;for(let r of this.sorties()){let o=Math.abs(Math.atan2(Math.sin(r.l.lacet-t),Math.cos(r.l.lacet-t)));o<n&&(n=o,i=r)}return i}async aller(e,t=!1,n=!1,i){this.lacher(),this.niveau=null;let r=++this.demande,o=this.dehors&&this.maq.contient(e),a=setTimeout(()=>{this.attente.hidden=!1},o?2600:250),l,c=null;if(o){let v=i??e;this.zoom=0,this.racine.classList.add("vol"),c=this.maq.entrer(e,v.lacet,v.tangage,this.vue.fov)}try{l=await this.image(e,!1),await c}catch(v){throw r===this.demande&&this.dehors&&(this.racine.classList.remove("vol"),this.maq.remonter()),v}finally{clearTimeout(a),r===this.demande&&(this.attente.hidden=!0)}if(r!==this.demande||this.fini)return l.close();if(this.dehors){this.zoom=0,o&&(this.raide=1),this.etreDehors(!1);for(let v of this.balles.splice(0))this.jeter(v);n=!1,i??=e}let h=this.nouvelle(this.texture(l),r),u=this.balles[this.balles.length-1],f=this.scene,d=this.lacet,p=n?f?.liens.find(v=>v.vers===e.id):void 0,x=e.liens.find(v=>v.vers===f?.id),m=i??p?.arrivee,g=n&&!t&&!!u&&this.passage(f,e);if(this.largeur=e.fichiers?.tuiles?.niveaux.at(-1)?.l??l.width,!t){this.lacet=g?d+f.forme.cap-e.forme.cap:p&&x?bx(d,p.lacet,x.lacet):(m??e).lacet,!(p&&x)&&!g&&(this.tangage=(m??e).tangage),this.elan={l:0,t:0},this.grand=!1;for(let b of this.balles)b.tourne+=d-this.lacet;let v=b=>new P(Math.sin(b),0,-Math.cos(b));if(g){let b=f.forme,_=e.forme,M=_.appareil-b.appareil,E=qd(b,[_.x,_.y]),y=qd(_,[b.x,b.y]),S=()=>new P,w=Math.min(2.6,.9+Math.hypot(E[0],E[1])*.28);this.murs(u,f),this.murs(h,e),u.passage={de:S(),a:new P(E[0],M,-E[1]),t:0,duree:w},h.passage={de:new P(y[0],-M,-y[1]),a:S(),t:0,duree:w}}else u&&p&&(u.vers=v(p.lacet),h.vers=v(x?x.lacet+Math.PI:e.lacet))}this.balles.push(h),this.monde.add(h.mesh),this.couper(),this.scene=e,this.mesure&&(this.mesure=[]),this.boutMes.hidden=!Kn(e.forme).length,this.boutMes.hidden&&this.mesurer(!1),this.bulle.hidden=!0,this.majImage(),(e.video||e.fichiers?.video)&&this.lancer(e,h),this.majMenu(),this.majReperes(),this.surScene(),this.majCarte(),this.aDessiner=2,!t&&!i&&p?.arrivee&&(x||g)&&this.regarder(p.arrivee),e.fichiers?this.affiner(e,h,r):this.preparer(e,h,r)}async immobile(e){for(let t=0;t<60&&this.balles.length>1&&e===this.demande;t++)await new Promise(n=>setTimeout(n,60));return e===this.demande&&!this.fini}async preparer(e,t,n){try{if(!await this.immobile(n))return;if(this.apercus.get(e)?.de===e.image&&!this.film){let r=await this.image(e,!0);if(n!==this.demande||this.fini||this.film)return r.close();this.changer(t,this.texture(r),!0,r.width,r.height)}let i=[...new Set([...this.sorties().map(r=>r.v),this.aCote(1),this.aCote(-1)])].filter(r=>!!r&&r!==e&&this.apercus.get(r)?.de!==r.image).slice(0,5);for(let r of i){if(await new Promise(c=>setTimeout(c,500)),n!==this.demande||this.fini)return;let o=r.image,a=await createImageBitmap(Co(o),{resizeWidth:3072,resizeHeight:1536,resizeQuality:"medium"}),l=new OffscreenCanvas(3072,1536);l.getContext("2d").drawImage(a,0,0),a.close(),this.apercus.set(r,{de:o,petit:await l.convertToBlob({type:"image/jpeg",quality:.86})})}}catch{}}async affiner(e,t,n){try{if(e.fichiers.tuiles){for(let i=0;i<80&&!t.car?.calme;i++)if(await new Promise(r=>setTimeout(r,100)),n!==this.demande||this.fini)return}for(let i of e.liens.slice(0,4)){let r=this.photos.find(o=>o.id===i.vers);r?.fichiers&&await Ro(r.fichiers.petit)}}catch{}}passage(e,t){return!!e&&e!==t&&Kn(e.forme).length>0&&Kn(t.forme).length>0&&(e.liens.some(n=>n.vers===t.id)||as(this.photos,e)===as(this.photos,t))&&Math.hypot(e.forme.x-t.forme.x,e.forme.y-t.forme.y)>.2}murs(e,t){let n=e.mesh.material.uniforms,i=Kn(t.forme),r=t.forme;i.forEach((o,a)=>n.murs.value[a].set(o[0],o[1])),n.nb.value=i.length,n.haut.value.set(-r.appareil,r.plafond-r.appareil)}get maquettePossible(){return Qa.possible(this.photos)}majMaquette(){this.dehors&&this.etreDehors(!1),this.maq?.detruire(),this.maq=null,this.modes.hidden=!this.maquettePossible,this.boutMes.hidden=!this.scene||!Kn(this.scene.forme).length,this.aDessiner=2}etreDehors(e){this.racine.classList.remove("vol"),e&&this.maq.remonter(),this.dehors=e,this.racine.dataset.mode=e?"maquette":"",this.majModes(),this.cercle.hidden=!0,this.aDessiner=2,this.maq?.montrer(null),this.noms.replaceChildren(...e?this.maq.noms().map(t=>He("span","",t.p.nom)):[]),e&&(this.mesurer(!1),this.conseil("Glissez pour tourner. Touchez une pièce pour y entrer"),this.pause(),this.bulle.hidden=!0)}majModes(){let e=this.dehors&&!!this.maq?.plan;for(let[t,n]of[[this.boutMaq,this.dehors&&!e],[this.boutPlan,e],[this.boutDedans,!this.dehors]])t.classList.toggle("actif",n),t.setAttribute("aria-pressed",String(n))}async voirMaquette(e=!1){this.dehors||!this.scene||!this.maquettePossible||(this.lacher(),this.demande++,this.maq??=new Qa(this.photos,async t=>{let n=Co(t.fichiers?await Ro(t.fichiers.petit):t.image);return createImageBitmap(n,{imageOrientation:"flipY",resizeWidth:2048,resizeHeight:1024,resizeQuality:"high"})}),this.maq.taille(this.racine.clientWidth||16,this.racine.clientHeight||9),this.etreDehors(!0),!e&&this.maq.contient(this.scene)&&await this.maq.sortir(this.scene,this.lacet,this.tangage,this.vue.fov))}mesurer(e){this.mesure=e?[]:null,this.boutMes.classList.toggle("actif",e),this.boutMes.dataset.nom=e?"Finir les mesures":"Mesurer",this.aDessiner=2,e&&this.conseil("Touchez deux points de la pièce : un mur, le sol ou le plafond")}conseil(e){this.aide.textContent=e,this.aide.classList.remove("on"),this.aide.offsetWidth,this.aide.classList.add("on")}pointer(e){let t=Xd(this.scene.forme,Kn(this.scene.forme),e);!t||!this.mesure||(this.mesure.length>1&&(this.mesure=[]),this.mesure.push(t),this.aDessiner=2)}dessinerTraits(e,t,n){let i=[...this.traits?.()??[]],r=this.mesure;if(r?.length&&i.push(r.length>1?{pts:r,cls:"mesure",texte:`environ ${Math.hypot(r[0][0]-r[1][0],r[0][1]-r[1][1],r[0][2]-r[1][2]).toFixed(2).replace(".",",")} m`}:{pts:[r[0],r[0]],cls:"mesure"}),this.svg.toggleAttribute("hidden",!i.length),!i.length)return;let o=l=>{let c=K0(l),h=wo(e,c.lacet,c.tangage);return h&&Math.abs(h[0])<4&&Math.abs(h[1])<4?[(h[0]+1)/2*t,(1-h[1])/2*n]:null},a=(l,c)=>{let h=document.createElementNS("http://www.w3.org/2000/svg",l);for(let[u,f]of Object.entries(c))h.setAttribute(u,String(f));return h};this.svg.setAttribute("viewBox",`0 0 ${t} ${n}`),this.svg.replaceChildren(...i.flatMap(l=>{let c="",h=!1,u=24,f=[];for(let d=0;d+1<l.pts.length;d++)for(let p=d?1:0;p<=u;p++){let x=o(l.pts[d].map((m,g)=>m+(l.pts[d+1][g]-m)*p/u));x&&(c+=`${h?"L":"M"}${x[0].toFixed(1)} ${x[1].toFixed(1)}`),h=!!x}if(f.push(a("path",{d:c,class:"fond"}),a("path",{d:c,class:l.cls})),l.cls==="mesure")for(let d of l.pts){let p=o(d);p&&f.push(a("circle",{cx:p[0],cy:p[1],r:6,class:l.cls}))}if(l.texte){let d=o(l.pts[0].map((p,x)=>(p+l.pts[l.pts.length-1][x])/2));if(d){let p=a("text",{x:d[0],y:d[1]-12,"text-anchor":"middle"});p.textContent=l.texte,f.push(p)}}return f}))}nouvelle(e,t){let n=e.image,i=this.balles.length>0,r=(l,c)=>({value:new J(l,c)}),o=new Cn({glslVersion:ws,vertexShader:Mx,fragmentShader:Ex,transparent:i,depthTest:!1,depthWrite:!1,uniforms:{carte:{value:e},taille:r(n.width,n.height),regard:r(0,0),bord:r(1,1),ecran:r(1,1),pas:{value:new P},d:{value:0},opacite:{value:i?0:1},lisse:{value:1},nb:{value:0},penche:{value:0},niveau:{value:new Ge},haut:r(0,0),murs:{value:Array.from({length:24},()=>new J)},atlas:{value:null},table:{value:null},tailleAtlas:{value:1},niv:{value:[new ft,new ft]}}}),a=new Xe(this.toile2,o);return a.frustumCulled=!1,a.renderOrder=t,{mesh:a,tourne:0,vers:null}}detailler(e){let t=this.scene?.fichiers?.tuiles;if(!t||e.car||this.film)return;let n=this.jeux.find(i=>!i.pris);if(!n){if(this.jeux.length>1)return;let i=matchMedia("(pointer: coarse)").matches&&Math.min(screen.width,screen.height)<900,r=(navigator.deviceMemory??8)<=4;n={car:new $h(this.rendu,this.rendu.capabilities.maxTextureSize<8192||i?5:r?6:7,KE),pris:!1},this.jeux.push(n)}n.pris=!0,e.car=n.car,n.car.ouvrir(t,e.mesh.material.uniforms)}changer(e,t,n,i,r){let o=e.mesh.material.uniforms,a=o.carte.value;o.carte.value=t,o.taille.value.set(i,r),o.lisse.value=n?1:0,this.largeur=i,this.aDessiner=2,a.image?.close?.(),a.dispose()}placer(){let e=this.vue,t=Math.tan(e.fov*Math.PI/360),n=Xh(e),i=this.rendu.domElement,r=this.balles.length-1,o=r>0?this.balles[r].passage?.t??this.balles[r].mesh.material.uniforms.opacite.value:1,a=o*o*(3-2*o);this.balles.forEach((l,c)=>{let h=l.mesh.material.uniforms;h.regard.value.set(e.lacet+l.tourne,e.tangage),h.bord.value.set(t*e.aspect,t),h.ecran.value.set(i.width,i.height),h.d.value=n;let u=c===r?this.niveau:null;h.penche.value=u?1:0,u&&h.niveau.value.set(...u),h.pas.value.set(0,0,0),l.vers&&h.pas.value.copy(l.vers).multiplyScalar(c===r?-.35*(1-a):.5*a),l.passage&&h.pas.value.lerpVectors(l.passage.de,l.passage.a,l.passage.t*l.passage.t*(3-2*l.passage.t))})}async lancer(e,t){let n=this.demande,i=e.video??await Ro(e.fichiers.video).catch(()=>"");if(n!==this.demande||this.fini||!i)return;let r=this.film=He("video"),o=URL.createObjectURL(Co(i,"video/mp4"));r.muted=!0,r.loop=!0,r.playsInline=!0,r.preload="auto",r.src=o;let a=()=>this.film===r&&!this.fini,l=He("button","vv-b","Pause"),c=He("span","",""),h=He("input"),u=He("button","vv-b","Activer le son");h.type="range",h.min="0",h.max="1",h.step="0.001",h.value="0",h.setAttribute("aria-label","Position dans la vidéo"),l.onclick=()=>{r.paused?r.play().catch(()=>{}):r.pause()},u.onclick=()=>{r.muted=!r.muted,u.textContent=r.muted?"Activer le son":"Couper le son"},h.oninput=()=>{r.duration&&(r.currentTime=Number(h.value)*r.duration)},r.onplay=r.onpause=()=>{l.textContent=r.paused?"Lecture":"Pause"},r.onseeked=()=>{this.aDessiner=2},r.ontimeupdate=()=>{r.duration&&((document.activeElement!==h||!r.paused)&&(h.value=String(r.currentTime/r.duration)),c.textContent=`${Px(r.currentTime)} / ${Px(r.duration)}`)},r.onerror=()=>{a()&&(this.lecture.hidden=!0,this.dire("Cet appareil ne peut pas lire la vidéo. L'image fixe reste affichée."))},r.onloadeddata=()=>{if(!a())return;let f=new na(r);f.colorSpace=bn,f.generateMipmaps=!1,f.minFilter=Lt,f.wrapS=wn,this.changer(t,f,!1,r.videoWidth,r.videoHeight);let d=(p,x)=>{a()&&(this.instant=x?.mediaTime??r.currentTime,this.majCadres(),this.aDessiner=Math.max(1,this.aDessiner),"requestVideoFrameCallback"in r&&r.requestVideoFrameCallback(d))};d(),r.play().catch(()=>{l.textContent="Lecture"})},this.lecture.replaceChildren(l,h,c,...e.son?[u]:[]),this.lecture.hidden=!1}pause(){this.film?.pause()}montrerInstant(e){let t=this.film;t&&(t.pause(),t.currentTime=e)}majCadres(){if(!this.cadres||!this.scene?.video)return;let e=this.cadres(this.scene),t=this.reperes.filter(n=>n.z);if(e.length!==t.length||e.some((n,i)=>n.piste!==t[i].z.piste))return this.majReperes();t.forEach((n,i)=>{n.z=e[i],n.d=e[i]})}couper(){this.instant=0;let e=this.film;this.film=null,this.lecture.hidden=!0,this.lecture.replaceChildren(),e&&(e.pause(),setTimeout(()=>{let t=e.src;e.onerror=null,e.removeAttribute("src"),e.load(),URL.revokeObjectURL(t)},1500))}majCarte(){let e=this.visite.contenu,t=e.type==="photos"?xx(this.photos,e.plan):null,n=t?.plan,i=t?.lieu??(()=>{}),r=this.surPlan,o=this.grand||!!r;this.carte.hidden=!n||!r&&!this.photos.some(u=>i(u));let a=this.scene&&i(this.scene);if(this.place=a&&n?{x:a.x*n.l,y:a.y*n.h}:null,this.carte.className="vv-carte"+(o?" grand":"")+(r?" regle":""),!n||this.carte.hidden||!this.scene)return;this.cap=qh(this.scene,this.photos,n,i);let l=fx(n,this.photos,this.scene,o,u=>this.suivre(u),i),c=He("button","p360-taille",o?"×":"⤢");c.setAttribute("aria-label",o?"Réduire le plan":"Agrandir le plan");let h=()=>{this.grand=!this.grand,this.majCarte()};c.onclick=u=>{u.stopPropagation(),h()},this.carte.onclick=r?null:h,r&&l.addEventListener("click",u=>{u.stopPropagation();let f=new DOMPoint(u.clientX,u.clientY).matrixTransform(l.getScreenCTM().inverse());r(Math.max(0,Math.min(1,f.x/n.l)),Math.max(0,Math.min(1,f.y/n.h)))},!0),this.carte.replaceChildren(l,...r?[]:[c]),this.aDessiner=2}majReperes(){this.reperes=[];let e=this.scene;for(let{l:t,v:n,nom:i}of this.sorties()){let r=He("button","p360-lien"+(t.tangage<-.08?" sol":""));t.tangage<-.08&&r.style.setProperty("--plat",String(Math.max(.3,Math.sin(-t.tangage)))),r.setAttribute("aria-label","Aller vers "+i),r.append(He("span","p360-fleche"),He("span","",i)),r.onclick=()=>this.suivre(n),this.reperes.push({e:r,d:t})}for(let t of e.infos){let n=He("button","p360-info","i");n.setAttribute("aria-label",t.titre),n.dataset.nom=t.titre,n.onclick=()=>To(this.bulle,t),this.reperes.push({e:n,d:t})}for(let t of this.cadres?.(e)??[]){let n=He("button","p360-cadre");n.title="Cliquer pour retirer",n.setAttribute("aria-label","Retirer cette zone"),n.onclick=()=>this.surCadre(t),this.reperes.push({e:n,d:t,z:t})}(this.coins?.()??[]).forEach((t,n)=>{let i=He("button","p360-coin");i.title="Glisser pour corriger, double-clic pour retirer",i.setAttribute("aria-label",`Coin ${n+1}`);let r={e:i,d:t};i.onpointerdown=o=>{o.preventDefault(),i.setPointerCapture(o.pointerId),i.onpointermove=a=>{r.d=this.viser(a),this.surCoin(n,r.d,!1),this.aDessiner=2},i.onpointerup=()=>{i.onpointermove=i.onpointerup=null,this.surCoin(n,r.d,!0)}},i.ondblclick=()=>this.oterCoin(n),this.reperes.push(r)}),this.calque.replaceChildren(...this.reperes.map(t=>t.e)),this.rose.replaceChildren(...this.sorties().map(({l:t,v:n,nom:i})=>{let r=He("button");return r.style.transform=`rotate(${t.lacet}rad) translateY(-58px)`,r.setAttribute("aria-label","Aller vers "+i),r.title=i,r.dataset.vers=n.id,r.onclick=()=>this.suivre(n),r})),this.chemins.hidden=this.photos.length<2||!!this.cadres?.(e).length,this.position.hidden=!e.gps,this.aDessiner=2}montrerPosition(){let e=this.scene.gps;if(!e)return;let t=(r,o)=>{let a=He("a","vv-b",r);return a.href=o,a.target="_blank",a.rel="noopener",a},n=He("button","vv-b","Fermer"),i=He("div","p360-liens");n.onclick=()=>{this.bulle.hidden=!0},i.append(t("Voir sur Google Maps",px(e)),t("Y aller",mx(e)),n),this.bulle.replaceChildren(He("strong","","Position : "+this.scene.nom),He("p","",gx(e)+(e.alt===void 0?"":` · altitude ${Math.round(e.alt)} m`)),i),this.bulle.hidden=!1}viser(e){let t=this.rendu.domElement.getBoundingClientRect();return Yh(this.vue,(e.clientX-t.left)/t.width*2-1,1-(e.clientY-t.top)/t.height*2)}souris(e){let t=new Map,n=0,i=0,r=c=>{let h=e.getBoundingClientRect();return[(c.clientX-h.left)/h.width*2-1,1-(c.clientY-h.top)/h.height*2]},o=c=>{if(this.dehors){let m=c&&!t.size&&!this.maq.occupe?this.maq.viser(...r(c)):null;this.maq.montrer(m),e.style.cursor=m?"pointer":"";return}let h=c&&c.pointerType==="mouse"&&!t.size&&(!this.surClic||this.scene&&!this.racine.classList.contains("travail"))&&!this.mesure&&this.scene?this.viser(c):null,u=h?this.cibleClic(h):null,f=Math.sin(Math.max(0,-(h?.tangage??0)));if(this.cercle.hidden=!u&&f<.08,this.cercle.classList.toggle("mene",!!u),e.style.cursor=u?"pointer":"",this.cercle.hidden||!c)return;let d=e.getBoundingClientRect();this.cercle.style.transform=`translate(${c.clientX-d.left}px,${c.clientY-d.top}px) translate(-50%,-50%)`;let p=this.cercle.lastChild,x=Math.max(30,Math.min(96,170*f));this.cercle.firstChild.textContent=u?.nom??"",p.style.width=x+"px",p.style.height=Math.max(10,x*Math.max(.28,f))+"px"};e.addEventListener("pointerleave",()=>o(null));let a=c=>{if(this.dehors)return this.touche=!0,this.maq.zoomer(c/this.vue.fov);this.lacher(),this.zoom=Math.max(_x(this.largeur,e.height),Math.min(90,c)),this.aDessiner=2};e.addEventListener("pointerdown",c=>{t.size||(n=0),this.touche=!0,this.lacher(),o(null),t.set(c.pointerId,{x:c.clientX,y:c.clientY}),this.elan={l:0,t:0},i=0,e.focus({preventScroll:!0});try{e.setPointerCapture(c.pointerId)}catch{}}),e.addEventListener("pointermove",c=>{let h=t.get(c.pointerId);if(!h)return o(c);let u=c.clientX-h.x,f=c.clientY-h.y;if(h.x=c.clientX,h.y=c.clientY,n+=Math.abs(u)+Math.abs(f),t.size===2){let[p,x]=[...t.values()],m=Math.hypot(p.x-x.x,p.y-x.y);i&&a(this.vue.fov*i/m),i=m;return}if(this.dehors)return this.maq.tourner(u,f);let d=2*Math.tan(this.vue.fov*Math.PI/360)/e.clientHeight;this.elan={l:-u*d,t:f*d},this.tourner(this.elan.l,this.elan.t)});let l=c=>{let h=t.size===1;if(t.delete(c.pointerId)&&c.type==="pointerup"&&h&&n<6){if(this.elan={l:0,t:0},this.dehors){let f=this.maq.occupe?null:this.maq.viser(...r(c));f&&this.suivre(f);return}let u=this.viser(c);this.mesure?this.pointer(u):this.surClic?this.surClic(u):this.marcherVers(u)}};e.addEventListener("pointerup",l),e.addEventListener("pointercancel",l),e.addEventListener("wheel",c=>{c.preventDefault(),a(this.vue.fov*Math.exp(c.deltaY*6e-4))},{passive:!1})}tourner(e,t){this.lacet+=e,this.tangage=Math.max(-1.5,Math.min(1.5,this.tangage+t)),this.aDessiner=2}boucle=e=>{if(this.fini)return;requestAnimationFrame(this.boucle);let t=Math.min(.2,(e-this.dernier)/1e3),n=Math.min(.05,t);this.dernier=e,this.raide>0&&(this.raide=Math.max(0,this.raide-t*1.4),this.aDessiner=2);let i=p=>this.touches.has(p)?1:0,r=i("ArrowRight")-i("ArrowLeft"),o=i("ArrowUp")-i("ArrowDown");if(this.dehors){let p=this.maq;if(r||o?p.tourner(-r*n*260,o*n*200):this.derive&&!p.enVol&&p.tourner(-n*25,0),!p.bouge&&!p.occupe&&this.aDessiner<=0)return;p.bouge=!1,this.aDessiner--,p.avancer(t),p.dessiner(this.rendu);let x=this.racine.clientWidth,m=this.racine.clientHeight;p.noms().forEach((g,v)=>{let b=this.noms.children[v];b&&(b.style.transform=`translate(${((g.x+1)/2*x).toFixed(1)}px,${((1-g.y)/2*m).toFixed(1)}px) translate(-50%,-50%)`)});return}if(r||o)this.tourner(r*n*1.4,o*n);else if(this.glisse){let p=this.glisse;p.t=Math.min(1,p.t+t/p.duree);let x=p.t*p.t*(3-2*p.t),m=g=>p.de[g]+(p.a[g]-p.de[g])*x;this.lacet=m(0),this.tangage=m(1),this.zoom=m(2),this.aDessiner=2,p.t===1&&(this.zoom=p.fov,this.lacher())}else if(this.derive)this.tourner(n*.045,0);else if(Math.abs(this.elan.l)+Math.abs(this.elan.t)>1e-4){let p=Math.exp(-n*6);this.elan.l*=p,this.elan.t*=p,this.tourner(this.elan.l*.5,this.elan.t*.5)}if(this.balles.length>1){let p=this.balles[this.balles.length-1],x=p.mesh.material,m=x.uniforms.opacite,g=p.passage;if(g){for(let b of this.balles)b.passage&&(b.passage.t=Math.min(1,b.passage.t+Math.min(t,.1)/g.duree));let v=Math.max(0,Math.min(1,(g.t-.3)/.45));m.value=g.t===1?1:Math.min(.999,v*v*(3-2*v))}else m.value=Math.min(1,m.value+Math.min(t,.08)*(p.vers?1.7:2.8));if(this.aDessiner=2,m.value===1){p.vers=null,delete p.passage,p.mesh.material.uniforms.nb.value=0;for(let v of this.balles.splice(0,this.balles.length-1))this.jeter(v);x.transparent=!1,x.needsUpdate=!0}}let a=this.balles[this.balles.length-1];if(a&&(this.detailler(a),a.car?.avancer(this.vue,this.rendu.domElement.height,t)&&(this.aDessiner=Math.max(1,this.aDessiner))),this.aDessiner<=0)return;this.aDessiner--,this.placer(),this.rendu.render(this.monde,this.cam);let l=this.carte.querySelector(".moi"),c=this.place;l&&c&&this.cap!==null&&l.setAttribute("transform",`translate(${c.x} ${c.y}) rotate(${(this.cap+this.lacet)*180/Math.PI})`);let h=this.racine.clientWidth,u=this.racine.clientHeight,f=this.vue;this.dessinerTraits(f,h,u);for(let p of this.reperes){let x=wo(f,p.d.lacet,p.d.tangage),m=!x||Math.abs(x[0])>1.6||Math.abs(x[1])>1.6;if(p.e.style.visibility=m?"hidden":"visible",!(!x||m)){if(p.z){let g=wo(f,p.d.lacet+p.z.rx/Math.max(.2,Math.cos(p.d.tangage)),p.d.tangage),v=wo(f,p.d.lacet,p.d.tangage+(p.d.tangage>0?-1:1)*p.z.ry);g&&(p.e.style.width=Math.hypot((g[0]-x[0])*h,(g[1]-x[1])*u)+"px"),v&&(p.e.style.height=Math.hypot((v[0]-x[0])*h,(v[1]-x[1])*u)+"px")}p.e.style.transform=`translate(${((x[0]+1)/2*h).toFixed(1)}px,${((1-x[1])/2*u).toFixed(1)}px) translate(-50%,-50%)`}}this.rose.style.transform=`rotateX(50deg) rotateZ(${-this.lacet}rad)`,this.chemins.classList.toggle("vu",this.reperes.some(p=>{if(!p.e.classList.contains("p360-lien"))return!1;let x=wo(f,p.d.lacet,p.d.tangage);return!!x&&Math.abs(x[0])<.9&&Math.abs(x[1])<.85}));let d=this.sortie();this.versOu.textContent=d?d.nom:"";for(let p of this.rose.children)p.classList.toggle("face",p.dataset.vers===d?.v.id)};jeter(e){let t=this.jeux.find(i=>i.car===e.car);t&&(t.pris=!1,t.car.fermer(),e.car=void 0),this.monde.remove(e.mesh);let n=e.mesh.material.uniforms.carte.value;n.image?.close?.(),n.dispose(),e.mesh.material.dispose()}taille(){let e=this.racine.clientWidth,t=this.racine.clientHeight;!e||!t||(this.rendu.setSize(e,t,!1),this.maq?.taille(e,t),this.aDessiner=2)}detruire(){this.couper(),this.fini=!0,this.guide.detruire(),this.lacher(),this.maq?.detruire(),removeEventListener("keydown",this.clavier),removeEventListener("keyup",this.clavier),removeEventListener("blur",this.perdu),this.obs.disconnect(),this.balles.forEach(e=>this.jeter(e));for(let e of this.jeux)e.car.detruire();this.toile2.dispose(),this.rendu.dispose(),this.rendu.forceContextLoss(),this.racine.remove()}};var Qd=globalThis.VRK_VISITE??JSON.parse(document.getElementById("visite").textContent),JE=Qd.contenu.type==="photos"?new Zh(document.body,Qd):new Wh(document.body,Qd);JE.ouvrir().catch(s=>{document.body.textContent="Cette visite n'a pas pu s'ouvrir : "+(s?.message??s)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
