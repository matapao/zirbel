(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=new URL(`ground-map-xtfdZG3S.png`,import.meta.url).href,t=1e3,n=1001,r=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,O=1028,ee=1029,k=1030,te=1031,ne=1033,A=33776,j=33777,M=33778,N=33779,re=35840,ie=35841,ae=35842,oe=35843,se=36196,ce=37492,le=37496,P=37488,ue=37489,de=37490,fe=37491,pe=37808,me=37809,he=37810,ge=37811,_e=37812,ve=37813,ye=37814,be=37815,xe=37816,Se=37817,Ce=37818,we=37819,Te=37820,Ee=37821,De=36492,Oe=36494,ke=36495,Ae=36283,je=36284,Me=36285,Ne=36286,F=2300,Pe=2301,Fe=2302,Ie=2303,I=2400,Le=2401,L=2402,Re=3200,ze=`srgb`,Be=`srgb-linear`,Ve=`linear`,He=`srgb`,Ue=7680,We=35044,Ge=35048,Ke=2e3;function qe(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Je(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ye(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Xe(){let e=Ye(`canvas`);return e.style.display=`block`,e}var Ze={};function Qe(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function $e(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=$e(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=$e(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function et(...e){let t=e.join(` `);t in Ze||(Ze[t]=!0,R(...e))}function tt(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var nt={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3},rt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},it=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),at=Math.PI/180,ot=180/Math.PI;function st(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(it[e&255]+it[e>>8&255]+it[e>>16&255]+it[e>>24&255]+`-`+it[t&255]+it[t>>8&255]+`-`+it[t>>16&15|64]+it[t>>24&255]+`-`+it[n&63|128]+it[n>>8&255]+`-`+it[n>>16&255]+it[n>>24&255]+it[r&255]+it[r>>8&255]+it[r>>16&255]+it[r>>24&255]).toLowerCase()}function B(e,t,n){return Math.max(t,Math.min(n,e))}function ct(e,t){return(e%t+t)%t}function lt(e,t,n){return(1-n)*e+n*t}function ut(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:case Uint8ClampedArray:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}function dt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}var V=class e{static{e.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ft=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(B(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class e{static{e.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return pt.copy(this).projectOnVector(e),this.sub(pt)}reflect(e){return this.sub(pt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pt=new H,mt=new ft,ht=class e{static{e.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return et(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(gt.makeScale(e,t)),this}rotate(e){return et(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(gt.makeRotation(-e)),this}translate(e,t){return et(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(gt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gt=new ht,_t=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vt=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yt(){let e={enabled:!0,workingColorSpace:Be,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=xt(e.r),e.g=xt(e.g),e.b=xt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=St(e.r),e.g=St(e.g),e.b=St(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ve:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return et(`ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return et(`ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Be]:{primaries:t,whitePoint:r,transfer:Ve,toXYZ:_t,fromXYZ:vt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:r,transfer:He,toXYZ:_t,fromXYZ:vt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),e}var bt=yt();function xt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function St(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Ct,wt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ct===void 0&&(Ct=Ye(`canvas`)),Ct.width=e.width,Ct.height=e.height;let t=Ct.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Ct}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Ye(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=xt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(xt(t[e]/255)*255):t[e]=xt(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Tt=0,Et=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tt++}),this.uuid=st(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Dt(r[t].image)):e.push(Dt(r[t]))}else e=Dt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Dt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?wt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var Ot=0,kt=new H,At=class e extends rt{constructor(t=e.DEFAULT_IMAGE,r=e.DEFAULT_MAPPING,i=n,a=n,o=s,c=l,d=T,f=u,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ot++}),this.uuid=st(),this.name=``,this.source=new Et(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=c,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new V(0,0),this.repeat=new V(1,1),this.center=new V(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(kt).x}get height(){return this.source.getSize(kt).y}get depth(){return this.source.getSize(kt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case t:e.x-=Math.floor(e.x);break;case n:e.x=e.x<0?0:1;break;case r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case t:e.y-=Math.floor(e.y);break;case n:e.y=e.y<0?0:1;break;case r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};At.DEFAULT_IMAGE=null,At.DEFAULT_MAPPING=300,At.DEFAULT_ANISOTROPY=1;var jt=class e{static{e.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this.w=B(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this.w=B(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Mt=class extends rt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new jt(0,0,e,t),this.scissorTest=!1,this.viewport=new jt(0,0,e,t),this.textures=[];let r=new At({width:e,height:t,depth:n.depth}),i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Et(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Nt=class extends Mt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Pt=class extends At{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Ft=class extends At{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},It=class e{static{e.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Lt.setFromMatrixColumn(e,0).length(),i=1/Lt.setFromMatrixColumn(e,1).length(),a=1/Lt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zt,e,Bt)}lookAt(e,t,n){let r=this.elements;return Ut.subVectors(e,t),Ut.lengthSq()===0&&(Ut.z=1),Ut.normalize(),Vt.crossVectors(n,Ut),Vt.lengthSq()===0&&(Math.abs(n.z)===1?Ut.x+=1e-4:Ut.z+=1e-4,Ut.normalize(),Vt.crossVectors(n,Ut)),Vt.normalize(),Ht.crossVectors(Ut,Vt),r[0]=Vt.x,r[4]=Ht.x,r[8]=Ut.x,r[1]=Vt.y,r[5]=Ht.y,r[9]=Ut.y,r[2]=Vt.z,r[6]=Ht.z,r[10]=Ut.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],te=r[10],ne=r[14],A=r[3],j=r[7],M=r[11],N=r[15];return i[0]=a*x+o*T+s*ee+c*A,i[4]=a*S+o*E+s*k+c*j,i[8]=a*C+o*D+s*te+c*M,i[12]=a*w+o*O+s*ne+c*N,i[1]=l*x+u*T+d*ee+f*A,i[5]=l*S+u*E+d*k+f*j,i[9]=l*C+u*D+d*te+f*M,i[13]=l*w+u*O+d*ne+f*N,i[2]=p*x+m*T+h*ee+g*A,i[6]=p*S+m*E+h*k+g*j,i[10]=p*C+m*D+h*te+g*M,i[14]=p*w+m*O+h*ne+g*N,i[3]=_*x+v*T+y*ee+b*A,i[7]=_*S+v*E+y*k+b*j,i[11]=_*C+v*D+y*te+b*M,i[15]=_*w+v*O+y*ne+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Lt.set(r[0],r[1],r[2]).length(),o=Lt.set(r[4],r[5],r[6]).length(),s=Lt.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Rt.copy(this);let c=1/a,l=1/o,u=1/s;return Rt.elements[0]*=c,Rt.elements[1]*=c,Rt.elements[2]*=c,Rt.elements[4]*=l,Rt.elements[5]*=l,Rt.elements[6]*=l,Rt.elements[8]*=u,Rt.elements[9]*=u,Rt.elements[10]*=u,t.setFromRotationMatrix(Rt),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Ke,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ke,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Lt=new H,Rt=new It,zt=new H(0,0,0),Bt=new H(1,1,1),Vt=new H,Ht=new H,Ut=new H,Wt=new It,Gt=new ft,Kt=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(B(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-B(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(B(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-B(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(B(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-B(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Wt.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wt,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gt.setFromEuler(this),this.setFromQuaternion(Gt,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kt.DEFAULT_ORDER=`XYZ`;var qt=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Jt=0,Yt=new H,Xt=new ft,Zt=new It,Qt=new H,$t=new H,en=new H,tn=new ft,nn=new H(1,0,0),rn=new H(0,1,0),an=new H(0,0,1),on={type:`added`},sn={type:`removed`},cn={type:`childadded`,child:null},ln={type:`childremoved`,child:null},un=class e extends rt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jt++}),this.uuid=st(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new Kt,r=new ft,i=new H(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new It},normalMatrix:{value:new ht}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qt,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xt.setFromAxisAngle(e,t),this.quaternion.multiply(Xt),this}rotateOnWorldAxis(e,t){return Xt.setFromAxisAngle(e,t),this.quaternion.premultiply(Xt),this}rotateX(e){return this.rotateOnAxis(nn,e)}rotateY(e){return this.rotateOnAxis(rn,e)}rotateZ(e){return this.rotateOnAxis(an,e)}translateOnAxis(e,t){return Yt.copy(e).applyQuaternion(this.quaternion),this.position.add(Yt.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nn,e)}translateY(e){return this.translateOnAxis(rn,e)}translateZ(e){return this.translateOnAxis(an,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zt.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Qt.copy(e):Qt.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),$t.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zt.lookAt($t,Qt,this.up):Zt.lookAt(Qt,$t,this.up),this.quaternion.setFromRotationMatrix(Zt),r&&(Zt.extractRotation(r.matrixWorld),Xt.setFromRotationMatrix(Zt),this.quaternion.premultiply(Xt.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(z(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(on),cn.child=e,this.dispatchEvent(cn),cn.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sn),ln.child=e,this.dispatchEvent(ln),ln.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zt.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(on),cn.child=e,this.dispatchEvent(cn),cn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($t,e,en),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($t,tn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};un.DEFAULT_UP=new H(0,1,0),un.DEFAULT_MATRIX_AUTO_UPDATE=!0,un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var dn=class extends un{constructor(){super(),this.isGroup=!0,this.type=`Group`}},fn={type:`move`},pn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new dn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},mn={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hn={h:0,s:0,l:0},gn={h:0,s:0,l:0};function _n(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var U=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ze){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=bt.workingColorSpace){return this.r=e,this.g=t,this.b=n,bt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=bt.workingColorSpace){if(e=ct(e,1),t=B(t,0,1),n=B(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=_n(i,r,e+1/3),this.g=_n(i,r,e),this.b=_n(i,r,e-1/3)}return bt.colorSpaceToWorking(this,r),this}setStyle(e,t=ze){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ze){let n=mn[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xt(e.r),this.g=xt(e.g),this.b=xt(e.b),this}copyLinearToSRGB(e){return this.r=St(e.r),this.g=St(e.g),this.b=St(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ze){return bt.workingToColorSpace(vn.copy(this),e),Math.round(B(vn.r*255,0,255))*65536+Math.round(B(vn.g*255,0,255))*256+Math.round(B(vn.b*255,0,255))}getHexString(e=ze){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.workingToColorSpace(vn.copy(this),t);let n=vn.r,r=vn.g,i=vn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=bt.workingColorSpace){return bt.workingToColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=ze){bt.workingToColorSpace(vn.copy(this),e);let t=vn.r,n=vn.g,r=vn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(hn),this.setHSL(hn.h+e,hn.s+t,hn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(hn),e.getHSL(gn);let n=lt(hn.h,gn.h,t),r=lt(hn.s,gn.s,t),i=lt(hn.l,gn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new U;U.NAMES=mn;var yn=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new U(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},bn=class extends un{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kt,this.environmentIntensity=1,this.environmentRotation=new Kt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},xn=new H,Sn=new H,Cn=new H,wn=new H,Tn=new H,En=new H,Dn=new H,On=new H,kn=new H,An=new H,jn=new jt,Mn=new jt,Nn=new jt,Pn=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),xn.subVectors(e,t),r.cross(xn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){xn.subVectors(r,t),Sn.subVectors(n,t),Cn.subVectors(e,t);let a=xn.dot(xn),o=xn.dot(Sn),s=xn.dot(Cn),c=Sn.dot(Sn),l=Sn.dot(Cn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,wn)!==null&&wn.x>=0&&wn.y>=0&&wn.x+wn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,wn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,wn.x),s.addScaledVector(a,wn.y),s.addScaledVector(o,wn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return jn.setScalar(0),Mn.setScalar(0),Nn.setScalar(0),jn.fromBufferAttribute(e,t),Mn.fromBufferAttribute(e,n),Nn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(jn,i.x),a.addScaledVector(Mn,i.y),a.addScaledVector(Nn,i.z),a}static isFrontFacing(e,t,n,r){return xn.subVectors(n,t),Sn.subVectors(e,t),xn.cross(Sn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xn.subVectors(this.c,this.b),Sn.subVectors(this.a,this.b),xn.cross(Sn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Tn.subVectors(r,n),En.subVectors(i,n),On.subVectors(e,n);let s=Tn.dot(On),c=En.dot(On);if(s<=0&&c<=0)return t.copy(n);kn.subVectors(e,r);let l=Tn.dot(kn),u=En.dot(kn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(Tn,a);An.subVectors(e,i);let f=Tn.dot(An),p=En.dot(An);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(En,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Dn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Dn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Tn,a).addScaledVector(En,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Fn=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Ln):Ln.fromBufferAttribute(r,t),Ln.applyMatrix4(e.matrixWorld),this.expandByPoint(Ln);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Rn.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Rn.copy(e.boundingBox)),Rn.applyMatrix4(e.matrixWorld),this.union(Rn)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ln),Ln.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Gn),Kn.subVectors(this.max,Gn),zn.subVectors(e.a,Gn),Bn.subVectors(e.b,Gn),Vn.subVectors(e.c,Gn),Hn.subVectors(Bn,zn),Un.subVectors(Vn,Bn),Wn.subVectors(zn,Vn);let t=[0,-Hn.z,Hn.y,0,-Un.z,Un.y,0,-Wn.z,Wn.y,Hn.z,0,-Hn.x,Un.z,0,-Un.x,Wn.z,0,-Wn.x,-Hn.y,Hn.x,0,-Un.y,Un.x,0,-Wn.y,Wn.x,0];return!Yn(t,zn,Bn,Vn,Kn)||(t=[1,0,0,0,1,0,0,0,1],!Yn(t,zn,Bn,Vn,Kn))?!1:(qn.crossVectors(Hn,Un),t=[qn.x,qn.y,qn.z],Yn(t,zn,Bn,Vn,Kn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(In)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},In=[new H,new H,new H,new H,new H,new H,new H,new H],Ln=new H,Rn=new Fn,zn=new H,Bn=new H,Vn=new H,Hn=new H,Un=new H,Wn=new H,Gn=new H,Kn=new H,qn=new H,Jn=new H;function Yn(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Jn.fromArray(e,a);let o=i.x*Math.abs(Jn.x)+i.y*Math.abs(Jn.y)+i.z*Math.abs(Jn.z),s=t.dot(Jn),c=n.dot(Jn),l=r.dot(Jn);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Xn=new H,Zn=new V,Qn=0,$n=class extends rt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qn++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=We,this.updateRanges=[],this.gpuType=g,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Zn.fromBufferAttribute(this,t),Zn.applyMatrix3(e),this.setXY(t,Zn.x,Zn.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Xn.fromBufferAttribute(this,t),Xn.applyMatrix3(e),this.setXYZ(t,Xn.x,Xn.y,Xn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Xn.fromBufferAttribute(this,t),Xn.applyMatrix4(e),this.setXYZ(t,Xn.x,Xn.y,Xn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xn.fromBufferAttribute(this,t),Xn.applyNormalMatrix(e),this.setXYZ(t,Xn.x,Xn.y,Xn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xn.fromBufferAttribute(this,t),Xn.transformDirection(e),this.setXYZ(t,Xn.x,Xn.y,Xn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ut(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ut(t,this.array)),t}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ut(t,this.array)),t}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ut(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ut(t,this.array)),t}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array),i=dt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}},er=class extends $n{constructor(e,t,n){super(new Uint16Array(e),t,n)}},tr=class extends $n{constructor(e,t,n){super(new Uint32Array(e),t,n)}},nr=class extends $n{constructor(e,t,n){super(new Float32Array(e),t,n)}},rr=new Fn,ir=new H,ar=new H,or=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?rr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ir.subVectors(e,this.center);let t=ir.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ir,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ar.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ir.copy(e.center).add(ar)),this.expandByPoint(ir.copy(e.center).sub(ar))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},sr=0,cr=new It,lr=new un,ur=new H,dr=new Fn,fr=new Fn,pr=new H,mr=class e extends rt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sr++}),this.uuid=st(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(qe(e)?tr:er)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new ht().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return cr.makeRotationFromQuaternion(e),this.applyMatrix4(cr),this}rotateX(e){return cr.makeRotationX(e),this.applyMatrix4(cr),this}rotateY(e){return cr.makeRotationY(e),this.applyMatrix4(cr),this}rotateZ(e){return cr.makeRotationZ(e),this.applyMatrix4(cr),this}translate(e,t,n){return cr.makeTranslation(e,t,n),this.applyMatrix4(cr),this}scale(e,t,n){return cr.makeScale(e,t,n),this.applyMatrix4(cr),this}lookAt(e){return lr.lookAt(e),lr.updateMatrix(),this.applyMatrix4(lr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ur).negate(),this.translate(ur.x,ur.y,ur.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new nr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];dr.setFromBufferAttribute(n),this.morphTargetsRelative?(pr.addVectors(this.boundingBox.min,dr.min),this.boundingBox.expandByPoint(pr),pr.addVectors(this.boundingBox.max,dr.max),this.boundingBox.expandByPoint(pr)):(this.boundingBox.expandByPoint(dr.min),this.boundingBox.expandByPoint(dr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new or);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(dr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];fr.setFromBufferAttribute(n),this.morphTargetsRelative?(pr.addVectors(dr.min,fr.min),dr.expandByPoint(pr),pr.addVectors(dr.max,fr.max),dr.expandByPoint(pr)):(dr.expandByPoint(fr.min),dr.expandByPoint(fr.max))}dr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)pr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(pr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)pr.fromBufferAttribute(a,t),o&&(ur.fromBufferAttribute(e,t),pr.add(ur)),r=Math.max(r,n.distanceToSquared(pr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new $n(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let c=new H,l=new H,u=new H,d=new V,f=new V,p=new V,m=new H,h=new H;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new H,y=new H,b=new H,x=new H;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new $n(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)pr.fromBufferAttribute(e,t),pr.normalize(),e.setXYZ(t,pr.x,pr.y,pr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new $n(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},hr=new H,gr=new H,_r=new ht,vr=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=hr.subVectors(n,t).cross(gr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(hr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||_r.getNormalMatrix(e),r=this.coplanarPoint(hr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},yr=0,br=class extends rt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yr++}),this.uuid=st(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new U(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ue,this.stencilZFail=Ue,this.stencilZPass=Ue,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new U().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new vr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new V().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new V().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},xr=new H,Sr=new H,Cr=new H,wr=new H,Tr=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xr.copy(this.origin).addScaledVector(this.direction,t),xr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Sr.copy(e).add(t).multiplyScalar(.5),Cr.copy(t).sub(e).normalize(),wr.copy(this.origin).sub(Sr);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Cr),o=wr.dot(this.direction),s=-wr.dot(Cr),c=wr.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Sr).addScaledVector(Cr,d),f}intersectSphere(e,t){if(e.radius<0)return null;xr.subVectors(e.center,this.origin);let n=xr.dot(this.direction),r=xr.dot(xr)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,xr)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,ee,k,te,ne,A;if(y>=b&&y>=x?(w=s,D=u,k=p,A=g,s>=0?(S=c,C=l,T=d,E=f,O=m,ee=h,te=_,ne=v):(S=l,C=c,T=f,E=d,O=h,ee=m,te=v,ne=_)):b>=x?(w=c,D=d,k=m,A=_,c>=0?(S=l,C=s,T=f,E=u,O=h,ee=p,te=v,ne=g):(S=s,C=l,T=u,E=f,O=p,ee=h,te=g,ne=v)):(w=l,D=f,k=h,A=v,l>=0?(S=s,C=c,T=u,E=d,O=p,ee=m,te=g,ne=_):(S=c,C=s,T=d,E=u,O=m,ee=p,te=_,ne=g)),w===0)return null;let j=S/w,M=C/w,N=1/w,re=T-j*D,ie=E-M*D,ae=O-j*k,oe=ee-M*k,se=te-j*A,ce=ne-M*A,le=se*oe-ce*ae,P=re*ce-ie*se,ue=ae*ie-oe*re;if(r){if(le<0||P<0||ue<0)return null}else if((le<0||P<0||ue<0)&&(le>0||P>0||ue>0))return null;let de=le+P+ue;if(de===0)return null;let fe=N*(le*D+P*k+ue*A);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Er=class extends br{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new U(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Dr=new It,Or=new Tr,kr=new or,Ar=new H,jr=new H,Mr=new H,Nr=new H,Pr=new H,Fr=new H,Ir=new H,Lr=new H,Rr=class extends un{constructor(e=new mr,t=new Er){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Fr.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Pr.fromBufferAttribute(s,e),a?Fr.addScaledVector(Pr,r):Fr.addScaledVector(Pr.sub(t),r))}t.add(Fr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),kr.copy(n.boundingSphere),kr.applyMatrix4(i),Or.copy(e.ray).recast(e.near),kr.containsPoint(Or.origin)===!1&&(Or.intersectSphere(kr,Ar)===null||Or.origin.distanceToSquared(Ar)>(e.far-e.near)**2)||(Dr.copy(i).invert(),Or.copy(e.ray).applyMatrix4(Dr),(n.boundingBox===null||Or.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Or)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Br(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Br(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Br(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Br(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function zr(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Lr.copy(s),Lr.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Lr);return l<n.near||l>n.far?null:{distance:l,point:Lr.clone(),object:e}}function Br(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,jr),e.getVertexPosition(c,Mr),e.getVertexPosition(l,Nr);let u=zr(e,t,n,r,jr,Mr,Nr,Ir);if(u){let e=new H;Pn.getBarycoord(Ir,jr,Mr,Nr,e),i&&(u.uv=Pn.getInterpolatedAttribute(i,s,c,l,e,new V)),a&&(u.uv1=Pn.getInterpolatedAttribute(a,s,c,l,e,new V)),o&&(u.normal=Pn.getInterpolatedAttribute(o,s,c,l,e,new H),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new H,materialIndex:0};Pn.getNormal(jr,Mr,Nr,t.normal),u.face=t,u.barycoord=e}return u}var Vr=class extends At{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Hr=class extends $n{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ur=new It,Wr=new It,Gr=[],Kr=new Fn,qr=new It,Jr=new Rr,Yr=new or,Xr=class extends Rr{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Hr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,qr)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Fn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ur),Kr.copy(e.boundingBox).applyMatrix4(Ur),this.boundingBox.union(Kr)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new or),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ur),Yr.copy(e.boundingSphere).applyMatrix4(Ur),this.boundingSphere.union(Yr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Jr.geometry=this.geometry,Jr.material=this.material,Jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yr.copy(this.boundingSphere),Yr.applyMatrix4(n),e.ray.intersectsSphere(Yr)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Ur),Wr.multiplyMatrices(n,Ur),Jr.matrixWorld=Wr,Jr.raycast(e,Gr);for(let e=0,n=Gr.length;e<n;e++){let n=Gr[e];n.instanceId=i,n.object=this,t.push(n)}Gr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Hr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vr(new Float32Array(r*this.count),r,this.count,O,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Zr=new or,Qr=new V(.5,.5),$r=new H,ei=class{constructor(e=new vr,t=new vr,n=new vr,r=new vr,i=new vr,a=new vr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ke,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zr)}intersectsSprite(e){return Zr.center.set(0,0,0),Zr.radius=.7071067811865476+Qr.distanceTo(e.center),Zr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if($r.x=r.normal.x>0?e.max.x:e.min.x,$r.y=r.normal.y>0?e.max.y:e.min.y,$r.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint($r)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ti=class extends br{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new U(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ni=new It,ri=new Tr,ii=new or,ai=new H,oi=class extends un{constructor(e=new mr,t=new ti){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ii.copy(n.boundingSphere),ii.applyMatrix4(r),ii.radius+=i,e.ray.intersectsSphere(ii)===!1)return;ni.copy(r).invert(),ri.copy(e.ray).applyMatrix4(ni);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);ai.fromBufferAttribute(l,n),si(ai,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)ai.fromBufferAttribute(l,a),si(ai,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function si(e,t,n,r,i,a,o){let s=ri.distanceSqToPoint(e);if(s<n){let n=new H;ri.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ci=class extends At{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},li=class extends At{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ui=class extends At{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Et(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},di=class extends ui{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},fi=class extends At{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},pi=class e extends mr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new nr(c,3)),this.setAttribute(`normal`,new nr(l,3)),this.setAttribute(`uv`,new nr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},mi=class e extends mr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new H,l=new V;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new nr(a,3)),this.setAttribute(`normal`,new nr(o,3)),this.setAttribute(`uv`,new nr(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},hi=class e extends mr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new nr(u,3)),this.setAttribute(`normal`,new nr(d,3)),this.setAttribute(`uv`,new nr(f,2));function _(){let a=new H,_=new H,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new V,m=new H,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},gi=class e extends hi{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_i=class e extends mr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new nr(i,3)),this.setAttribute(`normal`,new nr(i.slice(),3)),this.setAttribute(`uv`,new nr(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new H,r=new H,i=new H;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new H;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new H;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new H,t=new H,n=new H,r=new H,o=new V,s=new V,c=new V;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},vi=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){R(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new V:new H);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,r=[],i=[],a=[],o=new H,s=new It;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new H)}i[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(B(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(B(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},yi=class extends vi{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new V){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},bi=class extends yi{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function xi(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Si=new H,Ci=new H,wi=new xi,Ti=new xi,Ei=new xi,Di=class extends vi{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new H){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(Ci.subVectors(r[0],r[1]).add(r[0]),c=Ci);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Si.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Si),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),wi.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Ti.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),Ei.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(wi.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Ti.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),Ei.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(wi.calc(s),Ti.calc(s),Ei.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Oi(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function ki(e,t){let n=1-e;return n*n*t}function Ai(e,t){return 2*(1-e)*e*t}function ji(e,t){return e*e*t}function Mi(e,t,n,r){return ki(e,t)+Ai(e,n)+ji(e,r)}function Ni(e,t){let n=1-e;return n*n*n*t}function Pi(e,t){let n=1-e;return 3*n*n*e*t}function Fi(e,t){return 3*(1-e)*e*e*t}function Ii(e,t){return e*e*e*t}function Li(e,t,n,r,i){return Ni(e,t)+Pi(e,n)+Fi(e,r)+Ii(e,i)}var Ri=class extends vi{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Li(e,r.x,i.x,a.x,o.x),Li(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},zi=class extends vi{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Li(e,r.x,i.x,a.x,o.x),Li(e,r.y,i.y,a.y,o.y),Li(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Bi=class extends vi{constructor(e=new V,t=new V){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vi=class extends vi{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hi=class extends vi{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Mi(e,r.x,i.x,a.x),Mi(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ui=class extends vi{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Mi(e,r.x,i.x,a.x),Mi(e,r.y,i.y,a.y),Mi(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wi=class extends vi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new V){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Oi(o,s.x,c.x,l.x,u.x),Oi(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this}},Gi=Object.freeze({__proto__:null,ArcCurve:bi,CatmullRomCurve3:Di,CubicBezierCurve:Ri,CubicBezierCurve3:zi,EllipseCurve:yi,LineCurve:Bi,LineCurve3:Vi,QuadraticBezierCurve:Hi,QuadraticBezierCurve3:Ui,SplineCurve:Wi}),Ki=class extends vi{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Gi[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Gi[n.type]().fromJSON(n))}return this}},qi=class extends Ki{constructor(e){super(),this.type=`Path`,this.currentPoint=new V,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Bi(this.currentPoint.clone(),new V(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Hi(this.currentPoint.clone(),new V(e,t),new V(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new Ri(this.currentPoint.clone(),new V(e,t),new V(n,r),new V(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Wi([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new yi(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ji=class extends qi{constructor(e){super(e),this.uuid=st(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new qi().fromJSON(n))}return this}};function Yi(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Xi(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=ra(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Qi(a,o,n,s,c,l,0),o}function Xi(e,t,n,r,i){let a;if(i===Da(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=wa(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=wa(i/r|0,e[i],e[i+1],a);return a&&ga(a,a.next)&&(Ta(a),a=a.next),a}function Zi(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(ga(n,n.next)||ha(n.prev,n,n.next)===0)){if(Ta(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Qi(e,t,n,r,i,a,o){if(!e)return;!o&&a&&ca(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?ea(e,r,i,a):$i(e))t.push(c.i,e.i,l.i),Ta(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=ta(Zi(e),t),Qi(e,t,n,r,i,a,2)):o===2&&na(e,t,n,r,i,a):Qi(Zi(e),t,n,r,i,a,1);break}}}function $i(e){let t=e.prev,n=e,r=e.next;if(ha(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&pa(i,s,a,c,o,l,m.x,m.y)&&ha(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ea(e,t,n,r){let i=e.prev,a=e,o=e.next;if(ha(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=ua(p,m,t,n,r),v=ua(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&pa(s,u,c,d,l,f,y.x,y.y)&&ha(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&pa(s,u,c,d,l,f,b.x,b.y)&&ha(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&pa(s,u,c,d,l,f,y.x,y.y)&&ha(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&pa(s,u,c,d,l,f,b.x,b.y)&&ha(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function ta(e,t){let n=e;do{let r=n.prev,i=n.next.next;!ga(r,i)&&_a(r,n,n.next,i)&&xa(r,i)&&xa(i,r)&&(t.push(r.i,n.i,i.i),Ta(n),Ta(n.next),n=e=i),n=n.next}while(n!==e);return Zi(n)}function na(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&ma(o,e)){let s=Ca(o,e);o=Zi(o,o.next),s=Zi(s,s.next),Qi(o,t,n,r,i,a,0),Qi(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function ra(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Xi(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(da(o))}i.sort(ia);for(let e=0;e<i.length;e++)n=aa(i[e],n);return n}function ia(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function aa(e,t){let n=oa(e,t);if(!n)return t;let r=Ca(n,e);return Zi(r,r.next),Zi(n,n.next)}function oa(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(ga(e,n))return n;do{if(ga(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&fa(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);xa(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&sa(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function sa(e,t){return ha(e.prev,e,t.prev)<0&&ha(t.next,e,e.next)<0}function ca(e,t,n,r){let i=e;do i.z===0&&(i.z=ua(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,la(i)}function la(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function ua(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function da(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function fa(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function pa(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&fa(e,t,n,r,i,a,o,s)}function ma(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!ba(e,t)&&(xa(e,t)&&xa(t,e)&&Sa(e,t)&&(ha(e.prev,e,t.prev)||ha(e,t.prev,t))||ga(e,t)&&ha(e.prev,e,e.next)>0&&ha(t.prev,t,t.next)>0)}function ha(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function ga(e,t){return e.x===t.x&&e.y===t.y}function _a(e,t,n,r){let i=ya(ha(e,t,n)),a=ya(ha(e,t,r)),o=ya(ha(n,r,e)),s=ya(ha(n,r,t));return!!(i!==a&&o!==s||i===0&&va(e,n,t)||a===0&&va(e,r,t)||o===0&&va(n,e,r)||s===0&&va(n,t,r))}function va(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function ya(e){return e>0?1:e<0?-1:0}function ba(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&_a(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function xa(e,t){return ha(e.prev,e,e.next)<0?ha(e,t,e.next)>=0&&ha(e,e.prev,t)>=0:ha(e,t,e.prev)<0||ha(e,e.next,t)<0}function Sa(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Ca(e,t){let n=Ea(e.i,e.x,e.y),r=Ea(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function wa(e,t,n,r){let i=Ea(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Ta(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Ea(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Da(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var Oa=class{static triangulate(e,t,n=2){return Yi(e,t,n)}},ka=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Aa(e),ja(n,e);let a=e.length;t.forEach(Aa);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,ja(n,t[e]);let o=Oa.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Aa(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function ja(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Ma=class e extends mr{constructor(e=new Ji([new V(.5,.5),new V(-.5,.5),new V(-.5,-.5),new V(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++){let n=e[t];a(n)}this.setAttribute(`position`,new nr(r,3)),this.setAttribute(`uv`,new nr(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?Na:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new H,b=new H,x=new H}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!ka.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];ka.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||z(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let ee=C.length;function k(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new V(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new V(r/a,i/a)}let te=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),te[e]=k(D[e],D[n],D[r]);let ne=[],A,j=te.concat();for(let e=0,t=E;e<t;e++){let t=w[e];A=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),A[e]=k(t[e],t[r],t[i]);ne.push(A),j=j.concat(A)}let M;if(p===0)M=ka.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],te[t],a);se(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];A=ne[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],A[e],a);se(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}M=ka.triangulateShape(e,t)}let N=M.length,re=d+f;for(let e=0;e<ee;e++){let t=l?O(C[e],j[e],re):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),se(x.x,x.y,x.z)):se(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<ee;t++){let n=l?O(C[t],j[t],re):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),se(x.x,x.y,x.z)):se(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],te[e],r);se(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];A=ne[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],A[e],r);_?se(i.x,i.y+g[s-1].y,g[s-1].x+n):se(i.x,i.y,c+n)}}}ie(),ae();function ie(){let e=r.length/3;if(l){let e=0,t=ee*e;for(let e=0;e<N;e++){let n=M[e];ce(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=ee*e;for(let e=0;e<N;e++){let n=M[e];ce(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<N;e++){let t=M[e];ce(t[2],t[1],t[0])}for(let e=0;e<N;e++){let t=M[e];ce(t[0]+ee*s,t[1]+ee*s,t[2]+ee*s)}}n.addGroup(e,r.length/3-e,0)}function ae(){let e=r.length/3,t=0;oe(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];oe(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function oe(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=ee*e,a=ee*(e+1);le(t+r+n,t+i+n,t+i+a,t+r+a)}}}function se(e,t,n){a.push(e),a.push(t),a.push(n)}function ce(e,t,i){P(e),P(t),P(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ue(o[0]),ue(o[1]),ue(o[2])}function le(e,t,i,a){P(e),P(t),P(a),P(t),P(i),P(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ue(s[0]),ue(s[1]),ue(s[3]),ue(s[1]),ue(s[2]),ue(s[3])}function P(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ue(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Pa(t,n,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Gi[i.type]().fromJSON(i)),new e(r,t.options)}},Na={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new V(a,o),new V(s,c),new V(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new V(o,1-c),new V(l,1-d),new V(f,1-m),new V(h,1-_)]:[new V(s,1-c),new V(u,1-d),new V(p,1-m),new V(g,1-_)]}};function Pa(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var Fa=class e extends _i{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Ia=class e extends mr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new nr(p,3)),this.setAttribute(`normal`,new nr(m,3)),this.setAttribute(`uv`,new nr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},La=class e extends mr{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new H,p=new V;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new nr(s,3)),this.setAttribute(`normal`,new nr(c,3)),this.setAttribute(`uv`,new nr(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ra=class e extends mr{constructor(e=new Ji([new V(0,.5),new V(-.5,-.5),new V(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new nr(r,3)),this.setAttribute(`normal`,new nr(i,3)),this.setAttribute(`uv`,new nr(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;ka.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];ka.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=ka.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return za(t,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function za(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var Ba=class e extends mr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new H,d=new H,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new nr(p,3)),this.setAttribute(`normal`,new nr(m,3)),this.setAttribute(`uv`,new nr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Va=class e extends mr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new H,f=new H,p=new H;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new nr(c,3)),this.setAttribute(`normal`,new nr(l,3)),this.setAttribute(`uv`,new nr(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ha(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Wa(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Wa(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Ua(e){let t={};for(let n=0;n<e.length;n++){let r=Ha(e[n]);for(let e in r)t[e]=r[e]}return t}function Wa(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Ga(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Ka(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:bt.workingColorSpace}var qa={clone:Ha,merge:Ua},Ja=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ya=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xa=class extends br{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ja,this.fragmentShader=Ya,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ha(e.uniforms),this.uniformsGroups=Ga(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new U().setHex(r.value);break;case`v2`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new jt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new ht().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new It().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Za=class extends Xa{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Qa=class extends br{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new U(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},$a=class extends Qa{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new V(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return B(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new U(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new U(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new U(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},eo=class extends br{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new U(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kt,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},to=class extends br{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Re,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},no=class extends br{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ro(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function io(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ao=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},oo=class extends ao{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:I,endingEnd:I}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Le:i=e,o=2*t-n;break;case L:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Le:a=e,s=2*n-t;break;case L:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},so=class extends ao{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},co=class extends ao{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},lo=class extends ao{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=po(n,t,g,y,r);i[p]=uo(x,o,_,b,m)}return i}};function uo(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function fo(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function po(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=uo(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=fo(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var mo=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ro(t,this.TimeBufferType),this.values=ro(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ro(e.times,Array),values:ro(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),io(e.settings)&&(n.settings={inTangents:ro(e.settings.inTangents,Array),outTangents:ro(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new co(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new so(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new lo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case F:t=this.InterpolantFactoryMethodDiscrete;break;case Pe:t=this.InterpolantFactoryMethodLinear;break;case Fe:t=this.InterpolantFactoryMethodSmooth;break;case Ie:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return F;case this.InterpolantFactoryMethodLinear:return Pe;case this.InterpolantFactoryMethodSmooth:return Fe;case this.InterpolantFactoryMethodBezier:return Ie}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;io(this.settings)&&(ho(this.settings.inTangents,e),ho(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Je(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Fe,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,io(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function ho(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}mo.prototype.ValueTypeName=``,mo.prototype.TimeBufferType=Float32Array,mo.prototype.ValueBufferType=Float32Array,mo.prototype.DefaultInterpolation=Pe;var go=class extends mo{constructor(e,t,n){super(e,t,n)}};go.prototype.ValueTypeName=`bool`,go.prototype.ValueBufferType=Array,go.prototype.DefaultInterpolation=F,go.prototype.InterpolantFactoryMethodLinear=void 0,go.prototype.InterpolantFactoryMethodSmooth=void 0;var _o=class extends mo{constructor(e,t,n,r){super(e,t,n,r)}};_o.prototype.ValueTypeName=`color`;var vo=class extends mo{constructor(e,t,n,r){super(e,t,n,r)}};vo.prototype.ValueTypeName=`number`;var yo=class extends ao{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ft.slerpFlat(i,0,a,c-o,a,c,s);return i}},bo=class extends mo{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new yo(this.times,this.values,this.getValueSize(),e)}};bo.prototype.ValueTypeName=`quaternion`,bo.prototype.InterpolantFactoryMethodSmooth=void 0;var xo=class extends mo{constructor(e,t,n){super(e,t,n)}};xo.prototype.ValueTypeName=`string`,xo.prototype.ValueBufferType=Array,xo.prototype.DefaultInterpolation=F,xo.prototype.InterpolantFactoryMethodLinear=void 0,xo.prototype.InterpolantFactoryMethodSmooth=void 0;var So=class extends mo{constructor(e,t,n,r){super(e,t,n,r)}};So.prototype.ValueTypeName=`vector`;var Co=class extends un{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new U(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},wo=class extends Co{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new U(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},To=new It,Eo=new H,Do=new H,Oo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new V(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new It,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ei,this._frameExtents=new V(1,1),this._viewportCount=1,this._viewports=[new jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Eo.setFromMatrixPosition(e.matrixWorld),t.position.copy(Eo),Do.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Do),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){To.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(To,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(To)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ko=new H,Ao=new ft,jo=new H,Mo=class extends un{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=Ke,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ko,Ao,jo),jo.x===1&&jo.y===1&&jo.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ko,Ao,jo.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ko,Ao,jo),jo.x===1&&jo.y===1&&jo.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ko,Ao,jo.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},No=new H,Po=new V,Fo=new V,Io=class extends Mo{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ot*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(at*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ot*2*Math.atan(Math.tan(at*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){No.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(No.x,No.y).multiplyScalar(-e/No.z),No.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(No.x,No.y).multiplyScalar(-e/No.z)}getViewSize(e,t){return this.getViewBounds(e,Po,Fo),t.subVectors(Fo,Po)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(at*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Lo=class extends Mo{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ro=class extends Oo{constructor(){super(new Lo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zo=class extends Co{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new Ro}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Bo=-90,Vo=1,Ho=class extends un{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Io(Bo,Vo,e,t);r.layers=this.layers,this.add(r);let i=new Io(Bo,Vo,e,t);i.layers=this.layers,this.add(i);let a=new Io(Bo,Vo,e,t);a.layers=this.layers,this.add(a);let o=new Io(Bo,Vo,e,t);o.layers=this.layers,this.add(o);let s=new Io(Bo,Vo,e,t);s.layers=this.layers,this.add(s);let c=new Io(Bo,Vo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Uo=class extends Io{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Wo=`\\[\\]\\.:\\/`,Go=RegExp(`[\\[\\]\\.:\\/]`,`g`),Ko=`[^\\[\\]\\.:\\/]`,qo=`[^`+Wo.replace(`\\.`,``)+`]`,Jo=`((?:WC+[\\/:])*)`.replace(`WC`,Ko),Yo=`(WCOD+)?`.replace(`WCOD`,qo),Xo=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Ko),Zo=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Ko),Qo=RegExp(`^`+Jo+Yo+Xo+Zo+`$`),$o=[`material`,`materials`,`bones`,`map`],es=class{constructor(e,t,n){let r=n||ts.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ts=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Go,``)}static parseTrackName(e){let t=Qo.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);$o.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;z(`PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ts.Composite=es,ts.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ts.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ts.prototype.GetterByBindingType=[ts.prototype._getValue_direct,ts.prototype._getValue_array,ts.prototype._getValue_arrayElement,ts.prototype._getValue_toArray],ts.prototype.SetterByBindingTypeAndVersioning=[[ts.prototype._setValue_direct,ts.prototype._setValue_direct_setNeedsUpdate,ts.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ts.prototype._setValue_array,ts.prototype._setValue_array_setNeedsUpdate,ts.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ts.prototype._setValue_arrayElement,ts.prototype._setValue_arrayElement_setNeedsUpdate,ts.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ts.prototype._setValue_fromArray,ts.prototype._setValue_fromArray_setNeedsUpdate,ts.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class e{static{e.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function ns(e,t,n,r){let i=rs(r);switch(n){case C:return e*t;case O:return e*t/i.components*i.byteLength;case ee:return e*t/i.components*i.byteLength;case k:return e*t*2/i.components*i.byteLength;case te:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:return e*t*4/i.components*i.byteLength;case ne:return e*t*4/i.components*i.byteLength;case A:case j:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case M:case N:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ie:case oe:return Math.max(e,16)*Math.max(t,8)/4;case re:case ae:return Math.max(e,8)*Math.max(t,8)/2;case se:case ce:case P:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case le:case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case De:case Oe:case ke:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ae:case je:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Me:case Ne:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function rs(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`186`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`186`);function is(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function as(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var W={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
	vec3 f0 = material.specularColorBlended;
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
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
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,lights_fragment_begin:`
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},G={common:{diffuse:{value:new U(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new U(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new H},probesMax:{value:new H},probesResolution:{value:new H}},points:{diffuse:{value:new U(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new U(16777215)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},os={basic:{uniforms:Ua([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.fog]),vertexShader:W.meshbasic_vert,fragmentShader:W.meshbasic_frag},lambert:{uniforms:Ua([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new U(0)},envMapIntensity:{value:1}}]),vertexShader:W.meshlambert_vert,fragmentShader:W.meshlambert_frag},phong:{uniforms:Ua([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new U(0)},specular:{value:new U(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:W.meshphong_vert,fragmentShader:W.meshphong_frag},standard:{uniforms:Ua([G.common,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.roughnessmap,G.metalnessmap,G.fog,G.lights,{emissive:{value:new U(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:W.meshphysical_vert,fragmentShader:W.meshphysical_frag},toon:{uniforms:Ua([G.common,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.gradientmap,G.fog,G.lights,{emissive:{value:new U(0)}}]),vertexShader:W.meshtoon_vert,fragmentShader:W.meshtoon_frag},matcap:{uniforms:Ua([G.common,G.bumpmap,G.normalmap,G.displacementmap,G.fog,{matcap:{value:null}}]),vertexShader:W.meshmatcap_vert,fragmentShader:W.meshmatcap_frag},points:{uniforms:Ua([G.points,G.fog]),vertexShader:W.points_vert,fragmentShader:W.points_frag},dashed:{uniforms:Ua([G.common,G.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:W.linedashed_vert,fragmentShader:W.linedashed_frag},depth:{uniforms:Ua([G.common,G.displacementmap]),vertexShader:W.depth_vert,fragmentShader:W.depth_frag},normal:{uniforms:Ua([G.common,G.bumpmap,G.normalmap,G.displacementmap,{opacity:{value:1}}]),vertexShader:W.meshnormal_vert,fragmentShader:W.meshnormal_frag},sprite:{uniforms:Ua([G.sprite,G.fog]),vertexShader:W.sprite_vert,fragmentShader:W.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:W.background_vert,fragmentShader:W.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:W.backgroundCube_vert,fragmentShader:W.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:W.cube_vert,fragmentShader:W.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:W.equirect_vert,fragmentShader:W.equirect_frag},distance:{uniforms:Ua([G.common,G.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:W.distance_vert,fragmentShader:W.distance_frag},shadow:{uniforms:Ua([G.lights,G.fog,{color:{value:new U(0)},opacity:{value:1}}]),vertexShader:W.shadow_vert,fragmentShader:W.shadow_frag}};os.physical={uniforms:Ua([os.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new U(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new U(0)},specularColor:{value:new U(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:W.meshphysical_vert,fragmentShader:W.meshphysical_frag};var ss={r:0,b:0,g:0},cs=new It,ls=new ht;ls.set(-1,0,0,0,1,0,0,0,1);function us(e,t,n,r,i,a){let o=new U(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&(i.isCubeTexture||i.mapping===306)?(l===void 0&&(l=new Rr(new pi(1,1,1),new Xa({name:`BackgroundCubeMaterial`,uniforms:Ha(os.backgroundCube.uniforms),vertexShader:os.backgroundCube.vertexShader,fragmentShader:os.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(cs.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isCubeTexture&&i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ls),l.material.toneMapped=bt.getTransfer(i.colorSpace)!==He,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Rr(new Ia(2,2),new Xa({name:`BackgroundMaterial`,uniforms:Ha(os.background.uniforms),vertexShader:os.background.vertexShader,fragmentShader:os.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=bt.getTransfer(i.colorSpace)!==He,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(ss,Ka(e)),n.buffers.color.setClear(ss.r,ss.g,ss.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function ds(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function fs(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function ps(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(R(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&f===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function ms(e){let t=this,n=null,r=0,i=!1,a=!1,o=new vr,s=new ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var hs=4,gs=6,_s=20,vs=256,ys=new Lo,bs=new U,xs=null,Ss=0,Cs=0,ws=!1,Ts=new H,Es=new H,Ds=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Ts}=i;xs=this._renderer.getRenderTarget(),Ss=this._renderer.getActiveCubeFace(),Cs=this._renderer.getActiveMipmapLevel(),ws=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ps(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ns(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(xs,Ss,Cs),this._renderer.xr.enabled=ws,e.scissorTest=!1,As(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),xs=this._renderer.getRenderTarget(),Ss=this._renderer.getActiveCubeFace(),Cs=this._renderer.getActiveMipmapLevel(),ws=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:s,minFilter:s,generateMipmaps:!1,type:_,format:T,colorSpace:Be,depthBuffer:!1},r=ks(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ks(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Os(r)),this._blurMaterial=Ms(r,e,t),this._ggxMaterial=js(r,e,t)}return r}_compileMaterial(e){let t=new Rr(new mr,e);this._renderer.compile(t,ys)}_sceneToCubeUV(e,t,n,r,i){let a=new Io(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(bs),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Rr(new pi,new Er({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(bs),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;As(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ps()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ns());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;As(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,ys)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-hs?n-d+hs:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,As(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,ys),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,As(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,ys)}_blur(e,t,n,r){let i=this._pingPongRenderTarget,a=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,i,t,n,a),this._blurPass(i,e,n,n,a)}_blurPass(e,t,n,r,i){let a=this._renderer,o=this._blurMaterial,s=this._lodMeshes[r];s.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=i,c.mipInt.value=this._lodMax-n;let l=this._sizeLods[r];As(t,3*l*(r>this._lodMax-hs?r-this._lodMax+hs:0),4*(this._cubeSize-l),3*l,2*l),a.setRenderTarget(t),a.render(s,ys)}};function Os(e){let t=[],n=[],r=e,i=e-hs+1+gs;for(let e=0;e<i;e++){let e=2**r;t.push(e);let i=1/(e-2),a=-i,o=1+i,s=[a,a,o,a,o,o,a,a,o,o,a,o],c=new Float32Array(108),l=new Float32Array(108);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];c.set(r,18*e);for(let t=0;t<6;t++){let n=s[t*2]*2-1,r=s[t*2+1]*2-1;e===0?Es.set(1,r,n):e===1?Es.set(-n,1,-r):e===2?Es.set(-n,r,1):e===3?Es.set(-1,r,-n):e===4?Es.set(-n,-1,r):Es.set(n,r,-1),Es.toArray(l,(e*6+t)*3)}}let u=new mr;u.setAttribute(`position`,new $n(c,3)),u.setAttribute(`outputDirection`,new $n(l,3)),n.push(new Rr(u,null)),r>hs&&r--}return{lodMeshes:n,sizeLods:t}}function ks(e,t,n){let r=new Nt(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function As(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function js(e,t,n){return new Xa({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:vs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Fs(),fragmentShader:`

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

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ms(e,t,n){return new Xa({name:`SphericalGaussianBlur`,defines:{SAMPLES:_s,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Fs(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ns(){return new Xa({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:Fs(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ps(){return new Xa({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fs(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Fs(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Is=class extends Nt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ci(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new pi(5,5,5),i=new Xa({name:`CubemapFromEquirect`,uniforms:Ha(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Rr(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new Ho(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function Ls(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new Is(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Ds(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Ds(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Rs(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&et(`WebGLRenderer: `+e+` extension not supported.`),t}}}function zs(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?tr:er)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function Bs(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Vs(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Hs(e,t,n){let r=new WeakMap,i=new jt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new Pt(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new V(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Us(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Ws={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Gs(e,t,n,r,i,a){let o=new Nt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=new mr;l.setAttribute(`position`,new nr([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute(`uv`,new nr([0,2,0,0,2,0],2));let u=new Za({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Rr(l,u),f=new Lo(-1,1,1,-1,0,1),p=null,m=null,h=!1,g,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Nt(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new Nt(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));for(let e=0;e<y.length;e++){let r=y[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(h||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),g=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=g,h=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(p!==e.outputColorSpace||m!==e.toneMapping){p=e.outputColorSpace,m=e.toneMapping,u.defines={},bt.getTransfer(p)===`srgb`&&(u.defines.SRGB_TRANSFER=``);let t=Ws[m];t&&(u.defines[t]=``),u.needsUpdate=!0}u.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(d,f),v=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l.dispose(),u.dispose()}}var Ks=new At,qs=new ui(1,1),Js=new Pt,Ys=new Ft,Xs=new ci,Zs=[],Qs=[],$s=new Float32Array(16),ec=new Float32Array(9),tc=new Float32Array(4);function nc(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Zs[i];if(a===void 0&&(a=new Float32Array(i),Zs[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function rc(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ic(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ac(e,t){let n=Qs[t];n===void 0&&(n=new Int32Array(t),Qs[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function oc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function sc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rc(n,t))return;e.uniform2fv(this.addr,t),ic(n,t)}}function cc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(rc(n,t))return;e.uniform3fv(this.addr,t),ic(n,t)}}function lc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rc(n,t))return;e.uniform4fv(this.addr,t),ic(n,t)}}function uc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(rc(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ic(n,t)}else{if(rc(n,r))return;tc.set(r),e.uniformMatrix2fv(this.addr,!1,tc),ic(n,r)}}function dc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(rc(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ic(n,t)}else{if(rc(n,r))return;ec.set(r),e.uniformMatrix3fv(this.addr,!1,ec),ic(n,r)}}function fc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(rc(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ic(n,t)}else{if(rc(n,r))return;$s.set(r),e.uniformMatrix4fv(this.addr,!1,$s),ic(n,r)}}function pc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function mc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rc(n,t))return;e.uniform2iv(this.addr,t),ic(n,t)}}function hc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(rc(n,t))return;e.uniform3iv(this.addr,t),ic(n,t)}}function gc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rc(n,t))return;e.uniform4iv(this.addr,t),ic(n,t)}}function _c(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function vc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rc(n,t))return;e.uniform2uiv(this.addr,t),ic(n,t)}}function yc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(rc(n,t))return;e.uniform3uiv(this.addr,t),ic(n,t)}}function bc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rc(n,t))return;e.uniform4uiv(this.addr,t),ic(n,t)}}function xc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(qs.compareFunction=n.isReversedDepthBuffer()?518:515,a=qs):a=Ks,n.setTexture2D(t||a,i)}function Sc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Ys,i)}function Cc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||Xs,i)}function wc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Js,i)}function Tc(e){switch(e){case 5126:return oc;case 35664:return sc;case 35665:return cc;case 35666:return lc;case 35674:return uc;case 35675:return dc;case 35676:return fc;case 5124:case 35670:return pc;case 35667:case 35671:return mc;case 35668:case 35672:return hc;case 35669:case 35673:return gc;case 5125:return _c;case 36294:return vc;case 36295:return yc;case 36296:return bc;case 35678:case 36198:case 36298:case 36306:case 35682:return xc;case 35679:case 36299:case 36307:return Sc;case 35680:case 36300:case 36308:case 36293:return Cc;case 36289:case 36303:case 36311:case 36292:return wc}}function Ec(e,t){e.uniform1fv(this.addr,t)}function Dc(e,t){let n=nc(t,this.size,2);e.uniform2fv(this.addr,n)}function Oc(e,t){let n=nc(t,this.size,3);e.uniform3fv(this.addr,n)}function kc(e,t){let n=nc(t,this.size,4);e.uniform4fv(this.addr,n)}function Ac(e,t){let n=nc(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function jc(e,t){let n=nc(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Mc(e,t){let n=nc(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Nc(e,t){e.uniform1iv(this.addr,t)}function Pc(e,t){e.uniform2iv(this.addr,t)}function Fc(e,t){e.uniform3iv(this.addr,t)}function Ic(e,t){e.uniform4iv(this.addr,t)}function Lc(e,t){e.uniform1uiv(this.addr,t)}function Rc(e,t){e.uniform2uiv(this.addr,t)}function zc(e,t){e.uniform3uiv(this.addr,t)}function Bc(e,t){e.uniform4uiv(this.addr,t)}function Vc(e,t,n){let r=this.cache,i=t.length,a=ac(n,i);rc(r,a)||(e.uniform1iv(this.addr,a),ic(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?qs:Ks;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Hc(e,t,n){let r=this.cache,i=t.length,a=ac(n,i);rc(r,a)||(e.uniform1iv(this.addr,a),ic(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Ys,a[e])}function Uc(e,t,n){let r=this.cache,i=t.length,a=ac(n,i);rc(r,a)||(e.uniform1iv(this.addr,a),ic(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||Xs,a[e])}function Wc(e,t,n){let r=this.cache,i=t.length,a=ac(n,i);rc(r,a)||(e.uniform1iv(this.addr,a),ic(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Js,a[e])}function Gc(e){switch(e){case 5126:return Ec;case 35664:return Dc;case 35665:return Oc;case 35666:return kc;case 35674:return Ac;case 35675:return jc;case 35676:return Mc;case 5124:case 35670:return Nc;case 35667:case 35671:return Pc;case 35668:case 35672:return Fc;case 35669:case 35673:return Ic;case 5125:return Lc;case 36294:return Rc;case 36295:return zc;case 36296:return Bc;case 35678:case 36198:case 36298:case 36306:case 35682:return Vc;case 35679:case 36299:case 36307:return Hc;case 35680:case 36300:case 36308:case 36293:return Uc;case 36289:case 36303:case 36311:case 36292:return Wc}}var Kc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Tc(t.type)}},qc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Gc(t.type)}},Jc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Yc=/(\w+)(\])?(\[|\.)?/g;function Xc(e,t){e.seq.push(t),e.map[t.id]=t}function Zc(e,t,n){let r=e.name,i=r.length;for(Yc.lastIndex=0;;){let a=Yc.exec(r),o=Yc.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Xc(n,l===void 0?new Kc(s,e,t):new qc(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Jc(s),Xc(n,e)),n=e}}}var Qc=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Zc(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function $c(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var el=37297,tl=0;function nl(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var rl=new ht;function il(e){bt._getMatrix(rl,bt.workingColorSpace,e);let t=`mat3( ${rl.elements.map(e=>e.toFixed(4))} )`;switch(bt.getTransfer(e)){case Ve:return[t,`LinearTransferOETF`];case He:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function al(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+nl(e.getShaderSource(t),r)}return i}function ol(e,t){let n=il(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}var sl={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function cl(e,t){let n=sl[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var ll=new H;function ul(){return bt.getLuminanceCoefficients(ll),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${ll.x.toFixed(4)}, ${ll.y.toFixed(4)}, ${ll.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function dl(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ml).join(`
`)}function fl(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function pl(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function ml(e){return e!==``}function hl(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function gl(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _l=/^[ \t]*#include +<([\w\d./]+)>/gm;function vl(e){return e.replace(_l,bl)}var yl=new Map;function bl(e,t){let n=W[t];if(n===void 0){let e=yl.get(t);if(e!==void 0)n=W[e],R(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`)}return vl(n)}var xl=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sl(e){return e.replace(xl,Cl)}function Cl(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function wl(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Tl={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function El(e){return Tl[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Dl={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`};function Ol(e){return e.envMap===!1?`ENVMAP_TYPE_CUBE`:Dl[e.envMapMode]||`ENVMAP_TYPE_CUBE`}var kl={302:`ENVMAP_MODE_REFRACTION`};function Al(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:kl[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var jl={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Ml(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:jl[e.combine]||`ENVMAP_BLENDING_NONE`}function Nl(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function Pl(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=El(n),l=Ol(n),u=Al(n),d=Ml(n),f=Nl(n),p=dl(n),m=fl(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(ml).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(ml).join(`
`),_.length>0&&(_+=`
`)):(g=[wl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ml).join(`
`),_=[wl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:W.tonemapping_pars_fragment,n.toneMapping===0?``:cl(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,W.colorspace_pars_fragment,ol(`linearToOutputTexel`,n.outputColorSpace),ul(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ml).join(`
`)),o=vl(o),o=hl(o,n),o=gl(o,n),s=vl(s),s=hl(s,n),s=gl(s,n),o=Sl(o),s=Sl(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=$c(i,i.VERTEX_SHADER,y),S=$c(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=al(i,x,`vertex`),n=al(i,S,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new Qc(i,h),T=pl(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,el)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=tl++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var Fl=0,Il=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ll(e),t.set(e,n)),n}},Ll=class{constructor(e){this.id=Fl++,this.code=e,this.usedTimes=0}};function Rl(e){return e===1030||e===37490||e===36285}function zl(e,t,n,r,i,a){let o=new qt,s=new Il,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f=r.precision,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}function h(i,o,l,u,h,g){let _=u.fog,v=h.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=x&&x.mapping===306?x.image.height:null,C=p[i.type];i.precision!==null&&(f=r.getMaxPrecision(i.precision),f!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,f,`instead.`));let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0;v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3);let D,O,ee,k;if(C){let e=os[C];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,k=t.id}let te=e.getRenderTarget(),ne=e.state.buffers.depth.getReversed(),A=h.isInstancedMesh===!0,j=h.isBatchedMesh===!0,M=!!i.map,N=!!i.matcap,re=!!x,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,P=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=de&&!!i.anisotropyMap,ye=fe&&!!i.clearcoatMap,be=fe&&!!i.clearcoatNormalMap,xe=fe&&!!i.clearcoatRoughnessMap,Se=he&&!!i.iridescenceMap,Ce=he&&!!i.iridescenceThicknessMap,we=ge&&!!i.sheenColorMap,Te=ge&&!!i.sheenRoughnessMap,Ee=!!i.specularMap,De=!!i.specularColorMap,Oe=!!i.specularIntensityMap,ke=_e&&!!i.transmissionMap,Ae=_e&&!!i.thicknessMap,je=!!i.gradientMap,Me=!!i.alphaMap,Ne=i.alphaTest>0,F=!!i.alphaHash,Pe=!!i.extensions,Fe=0;i.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Fe=e.toneMapping);let Ie={shaderID:C,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:f,batching:j,batchingColor:j&&h._colorsTexture!==null,instancing:A,instancingColor:A&&h.instanceColor!==null,instancingMorph:A&&h.morphTexture!==null,outputColorSpace:te===null?e.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:bt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:M,matcap:N,envMap:re,envMapMode:re&&x.mapping,envMapCubeUVHeight:S,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&Rl(i.normalMap.format),metalnessMap:P,roughnessMap:ue,anisotropy:de,anisotropyMap:ve,clearcoat:fe,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:Se,iridescenceThicknessMap:Ce,sheen:ge,sheenColorMap:we,sheenRoughnessMap:Te,specularMap:Ee,specularColorMap:De,specularIntensityMap:Oe,transmission:_e,transmissionMap:ke,thicknessMap:Ae,gradientMap:je,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Me,alphaTest:Ne,alphaHash:F,combine:i.combine,mapUv:M&&m(i.map.channel),aoMapUv:ie&&m(i.aoMap.channel),lightMapUv:ae&&m(i.lightMap.channel),bumpMapUv:oe&&m(i.bumpMap.channel),normalMapUv:se&&m(i.normalMap.channel),displacementMapUv:ce&&m(i.displacementMap.channel),emissiveMapUv:le&&m(i.emissiveMap.channel),metalnessMapUv:P&&m(i.metalnessMap.channel),roughnessMapUv:ue&&m(i.roughnessMap.channel),anisotropyMapUv:ve&&m(i.anisotropyMap.channel),clearcoatMapUv:ye&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&m(i.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:we&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:Te&&m(i.sheenRoughnessMap.channel),specularMapUv:Ee&&m(i.specularMap.channel),specularColorMapUv:De&&m(i.specularColorMap.channel),specularIntensityMapUv:Oe&&m(i.specularIntensityMap.channel),transmissionMapUv:ke&&m(i.transmissionMap.channel),thicknessMapUv:Ae&&m(i.thicknessMap.channel),alphaMapUv:Me&&m(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(se||de),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!v.attributes.uv&&(M||Me),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Fe,decodeVideoTexture:M&&i.map.isVideoTexture===!0&&bt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&bt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Pe&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Pe&&i.extensions.multiDraw===!0||j)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Ie.vertexUv1s=c.has(1),Ie.vertexUv2s=c.has(2),Ie.vertexUv3s=c.has(3),c.clear(),Ie}function g(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(_(n,t),v(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function _(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function v(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function y(e){let t=p[e.type],n;if(t){let e=os[t];n=qa.clone(e.uniforms)}else n=e.uniforms;return n}function b(t,n){let r=u.get(n);return r===void 0?(r=new Pl(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function x(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function S(e){s.remove(e)}function C(){s.dispose()}return{getParameters:h,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:S,programs:l,dispose:C}}function Bl(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Vl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Hl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ul(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Vl),r.length>1&&r.sort(t||Hl),i.length>1&&i.sort(t||Hl)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Wl(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Ul,e.set(t,[i])):n>=r.length?(i=new Ul,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Gl(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new U};break;case`SpotLight`:n={position:new H,direction:new H,color:new U,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new U,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new U,groundColor:new U};break;case`RectAreaLight`:n={color:new U,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}function Kl(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var ql=0;function Jl(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Yl(e){let t=new Gl,n=Kl(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new H);let i=new H,a=new It,o=new It;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Jl);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=G.LTC_FLOAT_1,r.rectAreaLTC2=G.LTC_FLOAT_2):(r.rectAreaLTC1=G.LTC_HALF_1,r.rectAreaLTC2=G.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=ql++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Xl(e){let t=new Yl(e),n=[],r=[],i=[];function a(e){d.camera=e,n.length=0,r.length=0,i.length=0}function o(e){n.push(e)}function s(e){r.push(e)}function c(e){i.push(e)}function l(){t.setup(n)}function u(e){t.setupView(n,e)}let d={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:s,pushLightProbeGrid:c}}function Zl(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Xl(e),t.set(n,[a])):r>=i.length?(a=new Xl(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ql=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$l=`uniform sampler2D shadow_pass;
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
}`,eu=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],tu=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],nu=new It,ru=new H,iu=new H;function au(e,t,n){let r=new ei,a=new V,o=new V,c=new jt,l=new to,u=new no,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new Xa({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V},radius:{value:4}},vertexShader:Ql,fragmentShader:$l}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new mr;y.setAttribute(`position`,new $n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Rr(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){R(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new Nt(a.x,a.y,{format:k,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new ui(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new Is(a.x),p.map.depthTexture=new di(a.x,h)):(p.map=new Nt(a.x,a.y),p.map.depthTexture=new ui(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ru.setFromMatrixPosition(d.matrixWorld),e.position.copy(ru),iu.copy(e.position),iu.add(eu[t]),e.up.copy(tu[t]),e.lookAt(iu),e.updateMatrixWorld(),n.makeTranslation(-ru.x,-ru.y,-ru.z),nu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(nu,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new Nt(a.x,a.y,{format:k,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=w(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)T(c[e],i,a,o,s)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function ou(e,t){function n(){let t=!1,n=new jt,r=null,i=new jt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?P(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=nt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?P(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new U(0,0,0),T=0,E=!1,D=null,O=null,ee=null,k=null,te=null,ne=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,re={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new jt().fromArray(ie),se=new jt().fromArray(ae);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),P(e.DEPTH_TEST),o.setFunc(3),ve(!1),ye(1),P(e.CULL_FACE),ge(0);function P(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ue(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function de(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function fe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function pe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let me={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};me[103]=e.MIN,me[104]=e.MAX;let he={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ge(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ue(e.BLEND),g=!1);else if(g===!1&&(P(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(me[n],me[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(he[r],he[i],he[o],he[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function _e(t,n){t.side===2?ue(e.CULL_FACE):P(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ve(r),t.blending===1&&t.transparent===!1?ge(0):ge(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),xe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?P(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)}function ve(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ye(t){t===0?ue(e.CULL_FACE):(P(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function be(t){t!==ee&&(A&&e.lineWidth(t),ee=t)}function xe(t,n,r){t?(P(e.POLYGON_OFFSET_FILL),(k!==n||te!==r)&&(k=n,te=r,o.getReversed()&&(n=-n),e.polygonOffset(n,r))):ue(e.POLYGON_OFFSET_FILL)}function Se(t){t?P(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)}function Ce(t){t===void 0&&(t=e.TEXTURE0+ne-1),N!==t&&(e.activeTexture(t),N=t)}function we(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+ne-1:N);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)}function Te(){let t=re[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ee(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function De(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Oe(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function ke(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function je(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Me(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Ne(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function F(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Pe(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Fe(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ie(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function I(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))}function Le(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))}function L(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function Re(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function ze(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},N=null,re={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new U(0,0,0),T=0,E=!1,D=null,O=null,ee=null,k=null,te=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:P,disable:ue,bindFramebuffer:de,drawBuffers:fe,useProgram:pe,setBlending:ge,setMaterial:_e,setFlipSided:ve,setCullFace:ye,setLineWidth:be,setPolygonOffset:xe,setScissorTest:Se,activeTexture:Ce,bindTexture:we,unbindTexture:Te,compressedTexImage2D:Ee,compressedTexImage3D:De,texImage2D:F,texImage3D:Pe,pixelStorei:Ie,getParameter:Fe,updateUBOMapping:L,uniformBlockBinding:Re,texStorage2D:Me,texStorage3D:Ne,texSubImage2D:Oe,texSubImage3D:ke,compressedTexSubImage2D:Ae,compressedTexSubImage3D:je,scissor:I,viewport:Le,reset:ze}}function su(e,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new V,y=new WeakMap,b=new Set,x,S=new WeakMap,C=!1;try{C=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function w(e,t){return C?new OffscreenCanvas(e,t):Ye(`canvas`)}function T(e,t,n){let r=1,i=Fe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=w(n,a));let o=t?w(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function E(e){return e.generateMipmaps}function O(t){e.generateMipmap(t)}function ee(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function k(t,n,r,i,a,o=!1){if(t!==null){if(e[t]!==void 0)return e[t];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+t+`'`)}let s;i&&(s=u.get(`EXT_texture_norm16`),s||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let c=n;if(n===e.RED&&(r===e.FLOAT&&(c=e.R32F),r===e.HALF_FLOAT&&(c=e.R16F),r===e.UNSIGNED_BYTE&&(c=e.R8),r===e.UNSIGNED_SHORT&&s&&(c=s.R16_EXT),r===e.SHORT&&s&&(c=s.R16_SNORM_EXT)),n===e.RED_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.R8UI),r===e.UNSIGNED_SHORT&&(c=e.R16UI),r===e.UNSIGNED_INT&&(c=e.R32UI),r===e.BYTE&&(c=e.R8I),r===e.SHORT&&(c=e.R16I),r===e.INT&&(c=e.R32I)),n===e.RG&&(r===e.FLOAT&&(c=e.RG32F),r===e.HALF_FLOAT&&(c=e.RG16F),r===e.UNSIGNED_BYTE&&(c=e.RG8),r===e.UNSIGNED_SHORT&&s&&(c=s.RG16_EXT),r===e.SHORT&&s&&(c=s.RG16_SNORM_EXT)),n===e.RG_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RG8UI),r===e.UNSIGNED_SHORT&&(c=e.RG16UI),r===e.UNSIGNED_INT&&(c=e.RG32UI),r===e.BYTE&&(c=e.RG8I),r===e.SHORT&&(c=e.RG16I),r===e.INT&&(c=e.RG32I)),n===e.RGB_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGB8UI),r===e.UNSIGNED_SHORT&&(c=e.RGB16UI),r===e.UNSIGNED_INT&&(c=e.RGB32UI),r===e.BYTE&&(c=e.RGB8I),r===e.SHORT&&(c=e.RGB16I),r===e.INT&&(c=e.RGB32I)),n===e.RGBA_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGBA8UI),r===e.UNSIGNED_SHORT&&(c=e.RGBA16UI),r===e.UNSIGNED_INT&&(c=e.RGBA32UI),r===e.BYTE&&(c=e.RGBA8I),r===e.SHORT&&(c=e.RGBA16I),r===e.INT&&(c=e.RGBA32I)),n===e.RGB&&(r===e.UNSIGNED_SHORT&&s&&(c=s.RGB16_EXT),r===e.SHORT&&s&&(c=s.RGB16_SNORM_EXT),r===e.UNSIGNED_INT_5_9_9_9_REV&&(c=e.RGB9_E5),r===e.UNSIGNED_INT_10F_11F_11F_REV&&(c=e.R11F_G11F_B10F)),n===e.RGBA){let t=o?Ve:bt.getTransfer(a);r===e.FLOAT&&(c=e.RGBA32F),r===e.HALF_FLOAT&&(c=e.RGBA16F),r===e.UNSIGNED_BYTE&&(c=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),r===e.UNSIGNED_SHORT&&s&&(c=s.RGBA16_EXT),r===e.SHORT&&s&&(c=s.RGBA16_SNORM_EXT),r===e.UNSIGNED_SHORT_4_4_4_4&&(c=e.RGBA4),r===e.UNSIGNED_SHORT_5_5_5_1&&(c=e.RGB5_A1)}return(c===e.R16F||c===e.R32F||c===e.RG16F||c===e.RG32F||c===e.RGBA16F||c===e.RGBA32F)&&u.get(`EXT_color_buffer_float`),c}function te(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function ne(e,t){return E(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function A(e){let t=e.target;t.removeEventListener(`dispose`,A),M(t),t.isVideoTexture&&y.delete(t),t.isHTMLTexture&&b.delete(t)}function j(e){let t=e.target;t.removeEventListener(`dispose`,j),re(t)}function M(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&N(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function N(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function re(t){let n=f.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),f.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let r=t.textures;for(let t=0,n=r.length;t<n;t++){let n=f.get(r[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(r[t])}f.remove(t)}let ie=0;function ae(){ie=0}function oe(){return ie}function se(e){ie=e}function ce(){let e=ie;return e>=p.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),ie+=1,e}function le(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function P(t,n){let r=f.get(t);if(t.isVideoTexture&&F(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{be(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);d.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function ue(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?be(r,t,n):(t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null),d.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n))}function de(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?be(r,t,n):d.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)}function fe(t,n){let r=f.get(t);t.isCubeDepthTexture!==!0&&t.version>0&&r.__version!==t.version?xe(r,t,n):d.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let pe={[t]:e.REPEAT,[n]:e.CLAMP_TO_EDGE,[r]:e.MIRRORED_REPEAT},me={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},he={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ge(t,n){if(n.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(n.magFilter===1006||n.magFilter===1007||n.magFilter===1005||n.magFilter===1008||n.minFilter===1006||n.minFilter===1007||n.minFilter===1005||n.minFilter===1008)&&R(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(t,e.TEXTURE_WRAP_S,pe[n.wrapS]),e.texParameteri(t,e.TEXTURE_WRAP_T,pe[n.wrapT]),(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)&&e.texParameteri(t,e.TEXTURE_WRAP_R,pe[n.wrapR]),e.texParameteri(t,e.TEXTURE_MAG_FILTER,me[n.magFilter]),e.texParameteri(t,e.TEXTURE_MIN_FILTER,me[n.minFilter]),n.compareFunction&&(e.texParameteri(t,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(t,e.TEXTURE_COMPARE_FUNC,he[n.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(n.magFilter===1003||n.minFilter!==1005&&n.minFilter!==1008||n.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(n.anisotropy>1||f.get(n).__currentAnisotropy){let r=u.get(`EXT_texture_filter_anisotropic`);e.texParameterf(t,r.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(n.anisotropy,p.getMaxAnisotropy())),f.get(n).__currentAnisotropy=n.anisotropy}}}function _e(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,A));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=le(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&N(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ve(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ye(t,n,r,i){let a=t.updateRanges;if(a.length===0)d.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{a.sort((e,t)=>e.start-t.start);let o=0;for(let e=1;e<a.length;e++){let t=a[o],r=a[e],i=t.start+t.count,s=ve(r.start,n.width,4),c=ve(t.start,n.width,4);r.start<=i+1&&s===c&&ve(r.start+r.count-1,n.width,4)===s?t.count=Math.max(t.count,r.start+r.count-t.start):(++o,a[o]=r)}a.length=o+1;let s=d.getParameter(e.UNPACK_ROW_LENGTH),c=d.getParameter(e.UNPACK_SKIP_PIXELS),l=d.getParameter(e.UNPACK_SKIP_ROWS);d.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,o=a.length;t<o;t++){let o=a[t],s=Math.floor(o.start/4),c=Math.ceil(o.count/4),l=s%n.width,u=Math.floor(s/n.width),f=c;d.pixelStorei(e.UNPACK_SKIP_PIXELS,l),d.pixelStorei(e.UNPACK_SKIP_ROWS,u),d.texSubImage2D(e.TEXTURE_2D,0,l,u,f,1,r,i,n.data)}t.clearUpdateRanges(),d.pixelStorei(e.UNPACK_ROW_LENGTH,s),d.pixelStorei(e.UNPACK_SKIP_PIXELS,c),d.pixelStorei(e.UNPACK_SKIP_ROWS,l)}}function be(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=_e(t,n),o=n.source;d.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=f.get(o);if(o.version!==s.__version||a===!0){if(d.activeTexture(e.TEXTURE0+r),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=bt.getPrimaries(bt.workingColorSpace),r=n.colorSpace===``?null:bt.getPrimaries(n.colorSpace),i=n.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let t=T(n.image,!1,p.maxTextureSize);t=Pe(n,t);let c=m.convert(n.format,n.colorSpace),l=m.convert(n.type),u=k(n.internalFormat,c,l,n.normalized,n.colorSpace,n.isVideoTexture);ge(i,n);let f,h=n.mipmaps,g=n.isVideoTexture!==!0,_=s.__version===void 0||a===!0,v=o.dataReady,y=ne(n,t);if(n.isDepthTexture)u=te(n.format===D,n.type),_&&(g?d.texStorage2D(e.TEXTURE_2D,1,u,t.width,t.height):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,null));else if(n.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data);n.generateMipmaps=!1}else g?(_&&d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height),v&&ye(n,t,c,l)):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,t.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){g&&_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,t.depth);for(let r=0,i=h.length;r<i;r++)if(f=h[r],n.format!==1023){if(c!==null){if(g){if(v){if(n.layerUpdates.size>0){let t=ns(f.width,f.height,n.format,n.type);for(let i of n.layerUpdates){let n=f.data.subarray(i*t/f.data.BYTES_PER_ELEMENT,(i+1)*t/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,i,f.width,f.height,1,c,n)}}else d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,f.data)}}else d.compressedTexImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,f.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,l,f.data):d.texImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,c,l,f.data);n.layerUpdates.size>0&&n.clearLayerUpdates()}else{g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,r=h.length;t<r;t++)f=h[t],n.format===1023?g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data):c===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,f.data):d.compressedTexImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,f.data)}}else if(n.isDataArrayTexture){if(g){if(_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,t.width,t.height,t.depth),v){if(n.layerUpdates.size>0){let r=ns(t.width,t.height,n.format,n.type);for(let i of n.layerUpdates){let n=t.data.subarray(i*r/t.data.BYTES_PER_ELEMENT,(i+1)*r/t.data.BYTES_PER_ELEMENT);d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,t.width,t.height,1,c,l,n)}n.clearLayerUpdates()}else d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)}}else d.texImage3D(e.TEXTURE_2D_ARRAY,0,u,t.width,t.height,t.depth,0,c,l,t.data)}else if(n.isData3DTexture)g?(_&&d.texStorage3D(e.TEXTURE_3D,y,u,t.width,t.height,t.depth),v&&d.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)):d.texImage3D(e.TEXTURE_3D,0,u,t.width,t.height,t.depth,0,c,l,t.data);else if(n.isFramebufferTexture){if(_){if(g)d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height);else{let n=t.width,r=t.height;for(let t=0;t<y;t++)d.texImage2D(e.TEXTURE_2D,t,u,n,r,0,c,l,null),n>>=1,r>>=1}}}else if(n.isHTMLTexture){if(`texElementImage2D`in e){let r=e.canvas;if(r.hasAttribute(`layoutsubtree`)||r.setAttribute(`layoutsubtree`,`true`),t.parentNode!==r){r.appendChild(t),b.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=Fe(h[0]);d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height)}for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,c,l,f):d.texImage2D(e.TEXTURE_2D,t,u,c,l,f);n.generateMipmaps=!1}else if(g){if(_){let n=Fe(t);d.texStorage2D(e.TEXTURE_2D,y,u,n.width,n.height)}v&&d.texSubImage2D(e.TEXTURE_2D,0,0,0,c,l,t)}else d.texImage2D(e.TEXTURE_2D,0,u,c,l,t);E(n)&&O(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function xe(t,n,r){if(n.image.length!==6)return;let i=_e(t,n),a=n.source;d.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(e.TEXTURE0+r);let t=bt.getPrimaries(bt.workingColorSpace),s=n.colorSpace===``?null:bt.getPrimaries(n.colorSpace),c=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let l=n.isCompressedTexture||n.image[0].isCompressedTexture,u=n.image[0]&&n.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!l&&!u?f[e]=T(n.image[e],!0,p.maxCubemapSize):f[e]=u?n.image[e].image:n.image[e],f[e]=Pe(n,f[e]);let h=f[0],g=m.convert(n.format,n.colorSpace),_=m.convert(n.type),v=k(n.internalFormat,g,_,n.normalized,n.colorSpace),y=n.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=ne(n,h);ge(e.TEXTURE_CUBE_MAP,n);let C;if(l){y&&b&&d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):d.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=n.mipmaps,y&&b){C.length>0&&S++;let t=Fe(f[0]);d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(u){y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let n=0;n<C.length;n++){let r=C[n].image[t].image;y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,r.width,r.height,0,g,_,r.data)}}else{y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let n=0;n<C.length;n++){let r=C[n];y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,r.image[t])}}}E(n)&&O(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function Se(t,n,r,i,a,o){let s=m.convert(r.format,r.colorSpace),c=m.convert(r.type),l=k(r.internalFormat,s,c,r.normalized,r.colorSpace),u=f.get(n),p=f.get(r);if(p.__renderTarget=n,!u.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?d.texImage3D(a,o,l,t,r,n.depth,0,s,c,null):d.texImage2D(a,o,l,t,r,0,s,c,null)}d.bindFramebuffer(e.FRAMEBUFFER,t),Ne(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,p.__webglTexture,0,Me(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,p.__webglTexture,o),d.bindFramebuffer(e.FRAMEBUFFER,null)}function Ce(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=te(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ne(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Me(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Me(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=k(a.internalFormat,o,s,a.normalized,a.colorSpace);Ne(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Me(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Me(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function we(t,n,r){let i=n.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let a=f.get(n.depthTexture);if(a.__renderTarget=n,a.__webglTexture&&n.depthTexture.image.width===n.width&&n.depthTexture.image.height===n.height||(n.depthTexture.image.width=n.width,n.depthTexture.image.height=n.height,n.depthTexture.needsUpdate=!0),i){if(a.__webglInit===void 0&&(a.__webglInit=!0,n.depthTexture.addEventListener(`dispose`,A)),a.__webglTexture===void 0){a.__webglTexture=e.createTexture(),d.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture),ge(e.TEXTURE_CUBE_MAP,n.depthTexture);let t=m.convert(n.depthTexture.format),r=m.convert(n.depthTexture.type),i;n.depthTexture.format===1026?i=e.DEPTH_COMPONENT24:n.depthTexture.format===1027&&(i=e.DEPTH24_STENCIL8);for(let a=0;a<6;a++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+a,0,i,n.width,n.height,0,t,r,null)}}else P(n.depthTexture,0);let o=a.__webglTexture,s=Me(n),c=i?e.TEXTURE_CUBE_MAP_POSITIVE_X+r:e.TEXTURE_2D,l=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)Ne(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,l,c,o,0,s):e.framebufferTexture2D(e.FRAMEBUFFER,l,c,o,0);else if(n.depthTexture.format===1027)Ne(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,l,c,o,0,s):e.framebufferTexture2D(e.FRAMEBUFFER,l,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Te(t){let n=f.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)for(let e=0;e<6;e++)we(n.__webglFramebuffer[e],t,e);else{let e=t.texture.mipmaps;e&&e.length>0?we(n.__webglFramebuffer[0],t,0):we(n.__webglFramebuffer,t,0)}}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),Ce(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),Ce(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}}d.bindFramebuffer(e.FRAMEBUFFER,null)}function Ee(t,n,r){let i=f.get(t);n!==void 0&&Se(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&Te(t)}function De(t){let n=t.texture,r=f.get(t),i=f.get(n);t.addEventListener(`dispose`,j);let a=t.textures,o=t.isWebGLCubeRenderTarget===!0,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,h.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps&&n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps&&n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=f.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&Ne(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],d.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=m.convert(i.format,i.colorSpace),s=m.convert(i.type),c=k(i.internalFormat,o,s,i.normalized,i.colorSpace,t.isXRRenderTarget===!0),l=Me(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),Ce(r.__webglDepthRenderbuffer,t,!0)),d.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){d.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),ge(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps&&n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)Se(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else Se(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);E(n)&&O(e.TEXTURE_CUBE_MAP),d.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=f.get(i),s=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(s,o.__webglTexture),ge(s,i),Se(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,s,0),E(i)&&O(s)}d.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(a,i.__webglTexture),ge(a,n),n.mipmaps&&n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)Se(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else Se(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);E(n)&&O(a),d.unbindTexture()}t.depthBuffer&&Te(t)}function Oe(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(E(r)){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),O(t),d.unbindTexture()}}}let ke=[],Ae=[];function je(t){if(t.samples>0){if(Ne(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=f.get(t),c=n.length>1;if(c)for(let t=0;t<n.length;t++)d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);d.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer);let l=t.texture.mipmaps;l&&l.length>0?d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let l=0;l<n.length;l++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),c){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[l]);let t=f.get(n[l]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),_===!0&&(ke.length=0,Ae.length=0,ke.push(e.COLOR_ATTACHMENT0+l),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&(ke.push(o),Ae.push(o),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Ae)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ke))}if(d.bindFramebuffer(e.READ_FRAMEBUFFER,null),d.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),c)for(let t=0;t<n.length;t++){d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=f.get(n[t]).__webglTexture;d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function Me(e){return Math.min(p.maxSamples,e.samples)}function Ne(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function F(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Pe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(bt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function Fe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=ce,this.resetTextureUnits=ae,this.getTextureUnits=oe,this.setTextureUnits=se,this.setTexture2D=P,this.setTexture2DArray=ue,this.setTexture3D=de,this.setTextureCube=fe,this.rebindTextures=Ee,this.setupRenderTarget=De,this.updateRenderTargetMipmap=Oe,this.updateMultisampleRenderTarget=je,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=Ne,this.isReversedDepthBuffer=function(){return d.buffers.depth.getReversed()}}function cu(e,t){function n(n,r=``){let i,a=bt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var lu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uu=`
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

}`,du=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new fi(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Xa({vertexShader:lu,fragmentShader:uu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Rr(new Ia(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fu=class extends rt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new du,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],O=new V,ee=null,k=null,te=new Io;te.viewport=new jt;let ne=new Io;ne.viewport=new jt;let A=[te,ne],j=new Uo,M=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new pn,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new pn,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new pn,C[e]=t),t.getHandSpace()};function re(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){r.removeEventListener(`select`,re),r.removeEventListener(`selectstart`,re),r.removeEventListener(`selectend`,re),r.removeEventListener(`squeeze`,re),r.removeEventListener(`squeezestart`,re),r.removeEventListener(`squeezeend`,re),r.removeEventListener(`end`,ie),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}M=null,N=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,fe.stop(),n.isPresenting=!1,e.setPixelRatio(ee),e.setSize(O.width,O.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,re),r.addEventListener(`selectstart`,re),r.addEventListener(`selectend`,re),r.addEventListener(`squeeze`,re),r.addEventListener(`squeezestart`,re),r.addEventListener(`squeezeend`,re),r.addEventListener(`end`,ie),r.addEventListener(`inputsourceschange`,ae),y.xrCompatible!==!0&&await t.makeXRCompatible(),ee=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Nt(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new ui(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Nt(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),fe.setContext(r),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}let oe=new H,se=new H;function ce(e,t,n){oe.setFromMatrixPosition(t.matrixWorld),se.setFromMatrixPosition(n.matrixWorld);let r=oe.distanceTo(se),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function le(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),j.near=ne.near=te.near=t,j.far=ne.far=te.far=n,(M!==j.near||N!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),M=j.near,N=j.far),j.layers.mask=e.layers.mask|6,te.layers.mask=j.layers.mask&-5,ne.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;le(j,i);for(let e=0;e<a.length;e++)le(a[e],i);a.length===2?ce(j,te,ne):j.projectionMatrix.copy(te.projectionMatrix),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),P(e,j,i)};function P(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ot*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(j)},this.getCameraTexture=function(e){return v[e]};let ue=null;function de(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=A[n];o===void 0&&(o=new Io,o.layers.enable(n),o.viewport=new jt,A[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new fi,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ue&&ue(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}let fe=new is;fe.setAnimationLoop(de),this.setAnimationLoop=function(e){ue=e},this.dispose=function(){}}},pu=new It,mu=new ht;mu.set(-1,0,0,0,1,0,0,0,1);function hu(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Ka(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(pu.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(mu),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function gu(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(g(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,v));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return z(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)p(t[n],e,n,a);else p(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(t,n,r,i){if(h(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=_(i);m(i,t.__data,e),typeof i!=`number`&&typeof i!=`boolean`&&!i.isMatrix3&&!ArrayBuffer.isView(i)&&(e+=a.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function m(e,t,n){typeof e==`number`||typeof e==`boolean`?t[0]=e:e.isMatrix3?(t[0]=e.elements[0],t[1]=e.elements[1],t[2]=e.elements[2],t[3]=0,t[4]=e.elements[3],t[5]=e.elements[4],t[6]=e.elements[5],t[7]=0,t[8]=e.elements[6],t[9]=e.elements[7],t[10]=e.elements[8],t[11]=0):ArrayBuffer.isView(e)?t.set(new e.constructor(e.buffer,e.byteOffset,t.length)):e.toArray(t,n)}function h(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:ArrayBuffer.isView(i)?i.slice():i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function g(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=_(r),o=n%16,s=o%a.boundary,c=o+s;n+=s,c!==0&&16-c<a.storage&&(n+=16-c),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function _(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t}function v(t){let n=t.target;n.removeEventListener(`dispose`,v);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function y(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:y}}var _u=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vu=null;function yu(){return vu===null&&(vu=new Vr(_u,16,16,k,_),vu.name=`DFG_LUT`,vu.minFilter=s,vu.magFilter=s,vu.wrapS=n,vu.wrapT=n,vu.generateMipmaps=!1,vu.needsUpdate=!0),vu}var bu=class{constructor(e={}){let{canvas:t=Xe(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:m=!1,outputBufferType:g=u}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=g,C=new Set([ne,te,ee]),w=new Set([u,h,p,b,v,y]),T=new Uint32Array(4),E=new Int32Array(4),D=new H,O=null,k=null,A=[],j=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,re=!1,ie=null,ae=null,oe=null,se=null;this._outputColorSpace=ze;let ce=0,le=0,P=null,ue=-1,de=null,fe=new jt,pe=new jt,me=null,he=new U(0),ge=0,_e=t.width,ve=t.height,ye=1,be=null,xe=null,Se=new jt(0,0,_e,ve),Ce=new jt(0,0,_e,ve),we=!1,Te=new ei,Ee=!1,De=!1,Oe=new It,ke=new H,Ae=new jt,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function Ne(){return P===null?ye:1}let F=n;function Pe(e,n){return t.getContext(e,n)}let Fe,Ie,I,Le,L,Re,Be,Ve,He,Ue,We,Ge,qe,Je,Ye,Ze,$e,et,nt,rt,it,at,ot;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r186`),t.addEventListener(`webglcontextlost`,ct,!1),t.addEventListener(`webglcontextrestored`,lt,!1),t.addEventListener(`webglcontextcreationerror`,ut,!1),F===null){let t=`webgl2`;if(F=Pe(t,e),F===null)throw Pe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}st()}catch(e){throw t.removeEventListener(`webglcontextlost`,ct,!1),t.removeEventListener(`webglcontextrestored`,lt,!1),t.removeEventListener(`webglcontextcreationerror`,ut,!1),z(`WebGLRenderer: `+e.message),e}function st(){Fe=new Rs(F),Fe.init(),it=new cu(F,Fe),Ie=new ps(F,Fe,e,it),I=new ou(F,Fe),Ie.reversedDepthBuffer&&m&&I.buffers.depth.setReversed(!0),ae=F.createFramebuffer(),oe=F.createFramebuffer(),se=F.createFramebuffer(),Le=new Vs(F),L=new Bl,Re=new su(F,Fe,I,L,Ie,it,Le),Be=new Ls(N),Ve=new as(F),at=new ds(F,Ve),He=new zs(F,Ve,Le,at),Ue=new Us(F,He,Ve,at,Le),et=new Hs(F,Ie,Re),Ye=new ms(L),We=new zl(N,Be,Fe,Ie,at,Ye),Ge=new hu(N,L),qe=new Wl,Je=new Zl(Fe),$e=new us(N,Be,I,Ue,x,s),Ze=new au(N,Ue,Ie),ot=new gu(F,Le,Ie,I),nt=new fs(F,Fe,Le),rt=new Bs(F,Fe,Le),Le.programs=We.programs,N.capabilities=Ie,N.extensions=Fe,N.properties=L,N.renderLists=qe,N.shadowMap=Ze,N.state=I,N.info=Le}S!==1009&&(M=new Gs(S,t.width,t.height,o,r,i));let B=new fu(N,F);this.xr=B,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=Fe.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Fe.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(e){e!==void 0&&(ye=e,this.setSize(_e,ve,!1))},this.getSize=function(e){return e.set(_e,ve)},this.setSize=function(e,n,r=!0){B.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(_e=e,ve=n,t.width=Math.floor(e*ye),t.height=Math.floor(n*ye),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(_e*ye,ve*ye).floor()},this.setDrawingBufferSize=function(e,n,r){_e=e,ve=n,ye=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}M.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(fe)},this.getViewport=function(e){return e.copy(Se)},this.setViewport=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),I.viewport(fe.copy(Se).multiplyScalar(ye).round())},this.getScissor=function(e){return e.copy(Ce)},this.setScissor=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),I.scissor(pe.copy(Ce).multiplyScalar(ye).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(e){I.setScissorTest(we=e)},this.setOpaqueSort=function(e){be=e},this.setTransparentSort=function(e){xe=e},this.getClearColor=function(e){return e.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor(...arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(P!==null){let t=P.texture.format;e=C.has(t)}if(e){let e=P.texture.type,t=w.has(e),n=$e.getClearColor(),r=$e.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,F.clearBufferuiv(F.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,F.clearBufferiv(F.COLOR,0,E))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ie=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ct,!1),t.removeEventListener(`webglcontextrestored`,lt,!1),t.removeEventListener(`webglcontextcreationerror`,ut,!1),$e.dispose(),qe.dispose(),Je.dispose(),L.dispose(),Be.dispose(),Ue.dispose(),at.dispose(),ot.dispose(),We.dispose(),B.dispose(),B.removeEventListener(`sessionstart`,gt),B.removeEventListener(`sessionend`,_t),vt.stop()};function ct(e){e.preventDefault(),Qe(`WebGLRenderer: Context Lost.`),re=!0}function lt(){Qe(`WebGLRenderer: Context Restored.`),re=!1;let e=Le.autoReset,t=Ze.enabled,n=Ze.autoUpdate,r=Ze.needsUpdate,i=Ze.type;st(),Le.autoReset=e,Ze.enabled=t,Ze.autoUpdate=n,Ze.needsUpdate=r,Ze.type=i}function ut(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function dt(e){let t=e.target;t.removeEventListener(`dispose`,dt),V(t)}function V(e){ft(e),L.remove(e)}function ft(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){We.releaseProgram(e)}),e.isShaderMaterial&&We.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=je);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=kt(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=He.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;at.setup(i,r,s,n,c);let h,g=nt;if(c!==null&&(h=Ve.get(c),g=rt,g.setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*Ne()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*Ne()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(Fe.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ve.get(c).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function pt(e,t,n,r){ie!==null&&e.isNodeMaterial&&ie.setObject(r,e),Ee===!0&&Ye.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Tt(e,t,r),e.side=0,e.needsUpdate=!0,Tt(e,t,r),e.side=2):Tt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ie!==null&&ie.renderStart(e,t,n),k=Je.get(n),k.init(t),j.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),ie!==null&&ie.updateLights(k.state.lightsArray),De=this.localClippingEnabled,Ee=Ye.init(this.clippingPlanes,De),Ee===!0&&Ye.setGlobalState(this.clippingPlanes,t),ie!==null&&Ze.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pt(o,n,t,e),r.add(o)}else pt(i,n,t,e),r.add(i)}}),k=j.pop(),ie!==null&&ie.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Fe.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let mt=null;function ht(e){mt&&mt(e)}function gt(){vt.stop()}function _t(){vt.start()}let vt=new is;vt.setAnimationLoop(ht),typeof self<`u`&&vt.setContext(self),this.setAnimationLoop=function(e){mt=e,B.setAnimationLoop(e),e===null?vt.stop():vt.start()},B.addEventListener(`sessionstart`,gt),B.addEventListener(`sessionend`,_t),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;ie!==null&&ie.renderStart(e,t);let n=B.enabled===!0&&B.isPresenting===!0,r=M!==null&&(P===null||n)&&M.begin(N,P);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),B.enabled===!0&&B.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(B.cameraAutoUpdate===!0&&B.updateCamera(t),t=B.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,P),k=Je.get(e,j.length),k.init(t),k.state.textureUnits=Re.getTextureUnits(),j.push(k),Oe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),Te.setFromProjectionMatrix(Oe,Ke,t.reversedDepth),De=this.localClippingEnabled,Ee=Ye.init(this.clippingPlanes,De),O=qe.get(e,A.length),O.init(),A.push(O),B.enabled===!0&&B.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&yt(e,t,-1/0,N.sortObjects)}yt(e,t,0,N.sortObjects),O.finish(),ie!==null&&ie.updateLights(k.state.lightsArray),N.sortObjects===!0&&O.sort(be,xe),Me=B.enabled===!1||B.isPresenting===!1||B.hasDepthSensing()===!1,Me&&$e.addToRenderList(O,e),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Ee===!0&&Ye.beginShadows();let i=k.state.shadowsArray;if(Ze.render(i,e,t),Ee===!0&&Ye.endShadows(),(r&&M.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];St(n,r,e,a)}Me&&$e.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];xt(O,e,n,n.viewport)}}else r.length>0&&St(n,r,e,t),Me&&$e.render(e),xt(O,e,t)}P!==null&&le===0&&(Re.updateMultisampleRenderTarget(P),Re.updateRenderTargetMipmap(P)),r&&M.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),at.resetDefaultState(),ue=-1,de=null,j.pop(),j.length>0?(k=j[j.length-1],Re.setTextureUnits(k.state.textureUnits),Ee===!0&&Ye.setGlobalState(N.clippingPlanes,k.state.camera)):k=null,A.pop(),O=A.length>0?A[A.length-1]:null,ie!==null&&ie.renderEnd()};function yt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)k.pushLightProbeGrid(e);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||e.intersectsFrustum(Te)){r&&Ae.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Oe);let i=Ue.update(e),a=e.material;a.visible&&O.push(e,i,a,n,Ae.z,null,t)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||e.intersectsFrustum(Te))){let i=Ue.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ae.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ae.copy(e.boundingSphere.center)),Ae.applyMatrix4(e.matrixWorld).applyMatrix4(Oe)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,Ae.z,s,t)}}else a.visible&&O.push(e,i,a,n,Ae.z,null,t)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)yt(i[e],t,n,r)}function xt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),Ee===!0&&Ye.setGlobalState(N.clippingPlanes,n),r&&I.viewport(fe.copy(r)),i.length>0&&Ct(i,t,n),a.length>0&&Ct(a,t,n),o.length>0&&Ct(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function St(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=Fe.has(`EXT_color_buffer_half_float`)||Fe.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new Nt(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,Ie.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bt.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||fe;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),d=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(he),ge=N.getClearAlpha(),ge<1&&N.setClearColor(16777215,.5),N.clear(),Me&&$e.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),Ee===!0&&Ye.setGlobalState(N.clippingPlanes,r),Ct(e,n,r),Re.updateMultisampleRenderTarget(a),Re.updateRenderTargetMipmap(a),Fe.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,wt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Re.updateMultisampleRenderTarget(a),Re.updateRenderTargetMipmap(a))}N.setRenderTarget(s,c,d),N.setClearColor(he,ge),p!==void 0&&(r.viewport=p),N.toneMapping=f}function Ct(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&wt(o,t,n,s,l,c)}}function wt(e,t,n,r,i,a){ie!==null&&i.isNodeMaterial&&ie.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function Tt(e,t,n){t.isScene!==!0&&(t=je);let r=L.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=We.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=We.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Be.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,dt),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Dt(e,s),d}else s.uniforms=We.getUniforms(e),ie!==null&&e.isNodeMaterial&&ie.build(e,n,s),e.onBeforeCompile(s,N),d=We.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ye.uniform),Dt(e,s),r.needsLights=Mt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=k.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function Et(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Qc.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Dt(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Ot(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];D.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(D))return n}return null}function kt(e,t,n,r,i){t.isScene!==!0&&(t=je),Re.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=P===null?N.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:bt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Be.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=L.get(r),y=k.state.lights;if(Ee===!0&&(De===!0||e!==de)){let t=e===de&&r.id===ue;Ye.setState(r,e,t)}let b=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version?b=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ye.numPlanes||v.numIntersection!==Ye.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.toneMapping===h&&v.morphTargetsCount===_?!!v.lightProbeGrid!=k.state.lightProbeGridArray.length>0&&(b=!0):b=!0:b=!0:b=!0:(b=!0,v.__version=r.version);let x=v.currentProgram;b===!0&&(x=Tt(r,t,i),ie&&r.isNodeMaterial&&ie.onUpdateProgram(r,x,v));let S=!1,C=!1,w=!1,T=x.getUniforms(),E=v.uniforms;if(I.useProgram(x.program)&&(S=!0,C=!0,w=!0),r.id!==ue&&(ue=r.id,C=!0),v.needsLights){let e=Ot(k.state.lightProbeGridArray,i);v.lightProbeGrid!==e&&(v.lightProbeGrid=e,C=!0)}if(S||de!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),T.setValue(F,`projectionMatrix`,e.projectionMatrix),T.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=T.map.cameraPosition;t!==void 0&&t.setValue(F,ke.setFromMatrixPosition(e.matrixWorld)),Ie.logarithmicDepthBuffer&&T.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&T.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),de!==e&&(de=e,C=!0,w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&T.setValue(F,`sunShadowMap`,y.state.sunShadowMap,Re),y.state.directionalShadowMap.length>0&&T.setValue(F,`directionalShadowMap`,y.state.directionalShadowMap,Re),y.state.spotShadowMap.length>0&&T.setValue(F,`spotShadowMap`,y.state.spotShadowMap,Re),y.state.pointShadowMap.length>0&&T.setValue(F,`pointShadowMap`,y.state.pointShadowMap,Re)),i.isSkinnedMesh){T.setOptional(F,i,`bindMatrix`),T.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),T.setValue(F,`boneTexture`,e.boneTexture,Re))}i.isBatchedMesh&&(T.setOptional(F,i,`batchingTexture`),T.setValue(F,`batchingTexture`,i._matricesTexture,Re),T.setOptional(F,i,`batchingIdTexture`),T.setValue(F,`batchingIdTexture`,i._indirectTexture,Re),T.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&T.setValue(F,`batchingColorTexture`,i._colorsTexture,Re));let D=n.morphAttributes;if((D.position!==void 0||D.normal!==void 0||D.color!==void 0)&&et.update(i,n,x),(C||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,T.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(E.envMapIntensity.value=t.environmentIntensity),E.dfgLUT!==void 0&&(E.dfgLUT.value=yu()),C){if(T.setValue(F,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&At(E,w),a&&r.fog===!0&&Ge.refreshFogUniforms(E,a),Ge.refreshMaterialUniforms(E,r,ye,ve,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.lightProbeGrid){let e=v.lightProbeGrid;E.probesSH.value=e.texture,E.probesMin.value.copy(e.boundingBox.min),E.probesMax.value.copy(e.boundingBox.max),E.probesResolution.value.copy(e.resolution)}Qc.upload(F,Et(v),E,Re)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Qc.upload(F,Et(v),E,Re),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&T.setValue(F,`center`,i.center),T.setValue(F,`modelViewMatrix`,i.modelViewMatrix),T.setValue(F,`normalMatrix`,i.normalMatrix),T.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ot.update(n,x),ot.bind(n,x)}}return x}function At(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Mt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){P=e,ce=t,le=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest,I.viewport(fe),I.scissor(pe),I.setScissorTest(me),ue=-1;return}if(o.__webglFramebuffer===void 0)Re.setupRenderTarget(e);else if(o.__hasExternalTextures)Re.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Re.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Re.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest}else fe.copy(Se).multiplyScalar(ye).floor(),pe.copy(Ce).multiplyScalar(ye).floor(),me=we;if(n!==0&&(r=ae),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(fe),I.scissor(pe),I.setScissorTest(me),i){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=L.get(e.textures[t]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}ue=-1};function Pt(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ie.textureFormatReadable(e.format),t.__typeReadable=Ie.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){I.bindFramebuffer(F.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=Pt(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,it.convert(c),it.convert(l),a)}finally{let e=P===null?null:L.get(P).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){I.bindFramebuffer(F.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let d=Pt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,it.convert(l),it.convert(u),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let p=P===null?null:L.get(P).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,p);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await tt(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(f),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Re.setTexture2D(e,0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=it.convert(t.format),_=it.convert(t.type),v;t.isData3DTexture?(Re.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Re.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(Re.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,o,s,f,p,o,s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,oe),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,se);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,o,s,f,p,o,s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&Re.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Re.setTextureCube(e,0):e.isData3DTexture?Re.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Re.setTexture2DArray(e,0):Re.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){ce=0,le=0,P=null,I.reset(),at.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ke}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}};function xu(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new mr,l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let e in d.morphAttributes){if(!i.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;o[e]===void 0&&(o[e]=[]),o[e].push(d.morphAttributes[e])}if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Su(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Su(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Su(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new $n(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function Cu(e,t=1e-4){t=Math.max(t,2**-52);let n={},r=e.getIndex(),i=e.getAttribute(`position`),a=r?r.count:i.count,o=0,s=Object.keys(e.attributes),c={},l={},u=[],d=[`getX`,`getY`,`getZ`,`getW`],f=[`setX`,`setY`,`setZ`,`setW`];for(let t=0,n=s.length;t<n;t++){let n=s[t],r=e.attributes[n];c[n]=new r.constructor(new r.array.constructor(r.count*r.itemSize),r.itemSize,r.normalized);let i=e.morphAttributes[n];i&&(l[n]||(l[n]=[]),i.forEach((e,t)=>{let r=new e.array.constructor(e.count*e.itemSize);l[n][t]=new e.constructor(r,e.itemSize,e.normalized)}))}let p=t*.5,m=10**Math.log10(1/t),h=p*m;for(let t=0;t<a;t++){let i=r?r.getX(t):t,a=``;for(let t=0,n=s.length;t<n;t++){let n=s[t],r=e.getAttribute(n),o=r.itemSize;for(let e=0;e<o;e++)a+=`${Math.trunc(r[d[e]](i)*m+h)},`}if(a in n)u.push(n[a]);else{for(let t=0,n=s.length;t<n;t++){let n=s[t],r=e.getAttribute(n),a=e.morphAttributes[n],u=r.itemSize,p=c[n],m=l[n];for(let e=0;e<u;e++){let t=d[e],n=f[e];if(p[n](o,r[t](i)),a)for(let e=0,r=a.length;e<r;e++)m[e][n](o,a[e][t](i))}}n[a]=o,u.push(o),o++}}let g=e.clone();for(let t in e.attributes){let e=c[t];if(g.setAttribute(t,new e.constructor(e.array.slice(0,o*e.itemSize),e.itemSize,e.normalized)),t in l)for(let e=0;e<l[t].length;e++){let n=l[t][e];g.morphAttributes[t][e]=new n.constructor(n.array.slice(0,o*n.itemSize),n.itemSize,n.normalized)}}return g.setIndex(u),g}function wu(e,t=Math.PI/3){let n=e.index?e.toNonIndexed():e,r=n.attributes.position,i=r.count,a;if(r.isBufferAttribute===!0&&r.itemSize===3&&r.normalized===!1)a=r.array;else{a=new Float64Array(i*3);for(let e=0;e<i;e++)a[3*e+0]=r.getX(e),a[3*e+1]=r.getY(e),a[3*e+2]=r.getZ(e)}let o=Math.cos(t),s=(1+1e-10)*100,c=i/3,l=new Float64Array(c*3);for(let e=0;e<c;e++){let t=9*e,n=a[t+0],r=a[t+1],i=a[t+2],o=a[t+3],s=a[t+4],c=a[t+5],u=a[t+6],d=a[t+7],f=a[t+8],p=u-o,m=d-s,h=f-c,g=n-o,_=r-s,v=i-c,y=m*v-h*_,b=h*g-p*v,x=p*_-m*g,S=1/(Math.sqrt(y*y+b*b+x*x)||1);l[3*e+0]=y*S,l[3*e+1]=b*S,l[3*e+2]=x*S}let u=new Int32Array(i),d=new Float64Array(i*3),f=1;for(;f<i*2;)f<<=1;let p=f-1,m=new Int32Array(f),h=0;for(let e=0;e<i;e++){let t=3*e,n=Math.trunc(a[t+0]*s),r=Math.trunc(a[t+1]*s),i=Math.trunc(a[t+2]*s),o=(Math.imul(n,73856093)^Math.imul(r,19349663)^Math.imul(i,83492791))&p;for(;;){let t=m[o];if(t===0){let t=3*h;d[t+0]=n,d[t+1]=r,d[t+2]=i,m[o]=h+1,u[e]=h++;break}let a=3*(t-1);if(d[a+0]===n&&d[a+1]===r&&d[a+2]===i){u[e]=t-1;break}o=o+1&p}}let g=new Int32Array(h+1);for(let e=0;e<i;e++)g[u[e]+1]++;for(let e=0;e<h;e++)g[e+1]+=g[e];let _=new Int32Array(i),v=g.slice(0,h);for(let e=0;e<c;e++){let t=3*e;_[v[u[t+0]]++]=e,_[v[u[t+1]]++]=e,_[v[u[t+2]]++]=e}let y=new Float32Array(i*3);for(let e=0;e<c;e++){let t=3*e,n=l[t+0],r=l[t+1],i=l[t+2];for(let e=0;e<3;e++){let a=t+e,s=u[a],c=0,d=0,f=0;for(let e=g[s],t=g[s+1];e<t;e++){let t=3*_[e],a=l[t+0],s=l[t+1],u=l[t+2];n*a+r*s+i*u>o&&(c+=a,d+=s,f+=u)}let p=1/(Math.sqrt(c*c+d*d+f*f)||1);y[3*a+0]=c*p,y[3*a+1]=d*p,y[3*a+2]=f*p}}return n.setAttribute(`normal`,new $n(y,3,!1)),n}var Tu=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],Eu=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],Du=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],Ou=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],ku=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],Au=e=>Du(e,1/(Math.hypot(...e)||1)),ju=(e,t,n)=>Tu(e,Du(Eu(t,e),n)),Mu=e=>Du(e.reduce(Tu,[0,0,0]),1/e.length),Nu=.6,Pu=class e{tris=new Map;list(e){let t=this.tris.get(e);return t||this.tris.set(e,t=[]),t}tri(e,t,n,r,i){let a=ku(Eu(n,t),Eu(r,t));Ou(a,a)<1e-14||(i&&Ou(a,i)<0&&([n,r]=[r,n]),this.list(e).push(...t,...n,...r))}quad(e,t,n,r,i,a){this.tri(e,t,n,r,a),this.tri(e,t,r,i,a)}poly(e,t,n){for(let r=1;r+1<t.length;r++)this.tri(e,t[0],t[r],t[r+1],n)}flat(e,t,n){let r=n.map(Math.abs),i=r.indexOf(Math.max(...r)),[a,o]=[0,1,2].filter(e=>e!==i),s=t.map(e=>new V(e[a],e[o]));for(let[r,i,a]of ka.triangulateShape(s,[]))this.tri(e,t[r],t[i],t[a],n)}shape(e,t,n,r,i){let a=[...t,...n.flat()],o=e=>e.map(([e,t])=>new V(e,t));for(let[s,c,l]of ka.triangulateShape(o(t),n.map(o)))this.tri(e,r(...a[s]),r(...a[c]),r(...a[l]),i)}hexa(e,t){let n=Mu(t);for(let r of[[0,1,2,3],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]]){let i=r.map(e=>t[e]);this.poly(e,i,Eu(Mu(i),n))}}box(e,[t,n,r],[i,a,o]){this.hexa(e,[[t,n,r],[i,n,r],[i,n,o],[t,n,o],[t,a,r],[i,a,r],[i,a,o],[t,a,o]])}tube(e,t,n,r,i=8){let a=Au(Eu(n,t)),o=Au(ku(a,Math.abs(a[1])<.9?[0,1,0]:[1,0,0])),s=ku(a,o),c=e=>Array.from({length:i},(t,n)=>{let a=n/i*Math.PI*2;return Tu(e,Tu(Du(o,r*Math.cos(a)),Du(s,r*Math.sin(a))))}),[l,u]=[c(t),c(n)];for(let n=0;n<i;n++){let r=(n+1)%i,o=[l[n],l[r],u[r],u[n]],s=Mu(o);this.quad(e,o[0],o[1],o[2],o[3],Eu(s,Tu(t,Du(a,Ou(Eu(s,t),a)))))}this.poly(e,l,Du(a,-1)),this.poly(e,u,a)}grid(e,t,n){for(let r=0;r+1<t.length;r++)for(let i=0;i+1<t[r].length;i++)this.quad(e,t[r][i],t[r][i+1],t[r+1][i+1],t[r+1][i],n)}lathe(e,t,n,r=36){let i=([e,t],n)=>[t,e*Math.cos(n),e*Math.sin(n)];for(let a=0;a<r;a++){let[o,s]=[a/r*Math.PI*2,(a+1)/r*Math.PI*2],c=(o+s)/2;for(let r=0;r+1<t.length;r++){let a=[i(t[r],o),i(t[r+1],o),i(t[r+1],s),i(t[r],s)],l=n===`axis`?[0,-Math.cos(c),-Math.sin(c)]:Eu(Mu(a),i(n,c));this.quad(e,a[0],a[1],a[2],a[3],l)}}}sweep(e,t,n,r=1){let i=(e,[t,n])=>[e.x+e.nx*t,n,e.z+e.nz*t],a=[n.reduce((e,[t])=>e+t,0)/n.length,n.reduce((e,[,t])=>e+t,0)/n.length];for(let r=0;r+1<t.length;r++){let o=ju(i(t[r],a),i(t[r+1],a),.5);for(let a=0;a<n.length;a++){let s=(a+1)%n.length,c=[i(t[r],n[a]),i(t[r],n[s]),i(t[r+1],n[s]),i(t[r+1],n[a])];this.quad(e,c[0],c[1],c[2],c[3],Eu(Mu(c),o))}}let o=(t,r)=>this.poly(e,n.map(e=>i(t,e)),[t.x-r.x,0,t.z-r.z]);o(t[0],t[1]),r===2&&o(t[t.length-1],t[t.length-2])}line(e,t,n,r=.005){let i=Au(n),a=Du(i,.0015);for(let n=0;n+1<t.length;n++){let o=Du(Au(ku(Eu(t[n+1],t[n]),i)),r/2),[s,c]=[Tu(t[n],a),Tu(t[n+1],a)];this.quad(e,Eu(s,o),Tu(s,o),Tu(c,o),Eu(c,o),i)}}sym(t){let n=new e;t(n);for(let[e,t]of n.tris){let n=this.list(e);for(let e=0;e<t.length;e+=9)n.push(...t.slice(e,e+9)),n.push(-t[e],t[e+1],t[e+2],-t[e+6],t[e+7],t[e+8],-t[e+3],t[e+4],t[e+5])}}mirrored(){let t=new e;for(let[e,n]of this.tris){let r=t.list(e);for(let e=0;e<n.length;e+=9)r.push(-n[e],n[e+1],n[e+2],-n[e+6],n[e+7],n[e+8],-n[e+3],n[e+4],n[e+5])}return t}pack(e=[0,0,0]){let t=[],n=[],r=[],i=[];for(let e of[...this.tris.keys()].sort()){let a=new mr;a.setAttribute(`position`,new nr(this.tris.get(e),3));let o=Cu(wu(a,Nu),1e-5),s=t.length/3,[c,l,u]=[o.attributes.position.array,o.attributes.normal.array,o.index.array];for(let e=0;e<c.length;e++)t.push(c[e]),n.push(l[e]);i.push({kind:e,start:r.length,count:u.length});for(let e=0;e<u.length;e++)r.push(u[e]+s)}let a=new mr;return a.setAttribute(`position`,new nr(t,3)),a.setAttribute(`normal`,new nr(n,3)),a.setIndex(r),i.forEach((e,t)=>a.addGroup(e.start,e.count,t)),a.computeBoundingBox(),a.computeBoundingSphere(),{geometry:a,groups:i,origin:e}}};function Fu(e){let t=-1/0;for(let n=1;n<e.length;n+=3)t=Math.max(t,e[n]);let n={halfWidth:0,roofHalfWidth:0,sill:1/0,roof:t,screen:-1/0,screenTop:-1/0,backTop:1/0,back:1/0};for(let r=0;r<e.length;r+=3){let[i,a,o]=[e[r],e[r+1],e[r+2]];a<t-.5||(n.halfWidth=Math.max(n.halfWidth,Math.abs(i)),n.screen=Math.max(n.screen,o),n.back=Math.min(n.back,o),a>t-.07&&(n.screenTop=Math.max(n.screenTop,o),n.backTop=Math.min(n.backTop,o)),a>t-.15&&(n.roofHalfWidth=Math.max(n.roofHalfWidth,Math.abs(i))))}let r=1/0;for(let i=0;i<e.length;i+=3){let[a,o]=[e[i],e[i+1]];o<t-.5||(r=Math.min(r,o),Math.abs(a)>n.halfWidth*.85&&(n.sill=Math.min(n.sill,o)))}return n.sill===1/0&&(n.sill=r),n}var Iu=-.78,Lu=-1.66,Ru=[0,Math.sin(.35),-Math.cos(.35)];function zu(e=!1){let t=new Pu,n=Ru,r=[1,0,0],i=ku(r,n),[a,o,s]=e?[.175,.018,.07]:[.19,.016,.015],c=Du(n,s),l=e=>Tu(c,Tu(Du(r,a*Math.cos(e)),Du(i,a*Math.sin(e))));for(let e=0;e<32;e++){let[a,s]=[e/32*Math.PI*2,(e+1)/32*Math.PI*2];for(let e=0;e<6;e++){let[c,u]=[e/6*Math.PI*2,(e+1)/6*Math.PI*2],d=(e,t)=>{let a=Tu(Du(r,Math.cos(e)),Du(i,Math.sin(e)));return Tu(l(e),Tu(Du(a,o*Math.cos(t)),Du(n,o*Math.sin(t))))},f=[d(a,c),d(s,c),d(s,u),d(a,u)];t.quad(`trim`,f[0],f[1],f[2],f[3],Eu(f[0],l(a)))}}for(let n of[0,Math.PI,-Math.PI/2])e?t.tube(`metal`,l(n),Du(l(n),.2),.01,4):t.tube(`interior`,Du(l(n),.25),l(n),.013,6);return e?(t.tube(`red`,l(Math.PI/2-.05),l(Math.PI/2+.05),o+.002,6),t.tube(`metal`,Du(n,-.03),Du(n,.02),.03,10)):t.tube(`interior`,Du(n,-.02),Du(n,.035),.065,12),t}function Bu(e,t,n,r,i){let a=n.length,o=[n.reduce((e,[t])=>e+t,0)/a,n.reduce((e,[,t])=>e+t,0)/a];for(let s=0;s<a;s++){let[c,l]=[n[s],n[(s+1)%a]],u=[[r,c[1],c[0]],[i,c[1],c[0]],[i,l[1],l[0]],[r,l[1],l[0]]],d=[0,(c[1]+l[1])/2-o[1],(c[0]+l[0])/2-o[0]];e.quad(t,u[0],u[1],u[2],u[3],d)}e.flat(t,n.map(([e,t])=>[r,t,e]),[-1,0,0]),e.flat(t,n.map(([e,t])=>[i,t,e]),[1,0,0])}function Vu(e,t,n,r){for(let i=0;i+1<t.length;i++){let a=Du(Au(ku(Eu(t[i+1],t[i]),r)),n/2),o=Du(Au(r),.004),[s,c]=[t[i],t[i+1]];e.hexa(`red`,[Eu(s,a),Tu(s,a),Tu(c,a),Eu(c,a),Tu(Eu(s,a),o),Tu(Tu(s,a),o),Tu(Tu(c,a),o),Tu(Eu(c,a),o)])}}function Hu(e,t,n,r,i,a){let[o,s]=[t-.26,t+.26],c=r-.5;if(a){e.hexa(`carbon`,[[o,n+.06,r],[s,n+.06,r],[s,n+.06,c],[o,n+.06,c],[o,n+.2,r],[s,n+.2,r],[s,n+.16,c],[o,n+.16,c]]);for(let a of[-1,1]){let o=t+a*.26,s=t+a*.17;e.hexa(`carbon`,[[s,n+.16,r-.02],[o,n+.16,r-.02],[o,n+.16,c],[s,n+.16,c],[s,n+.24,r-.04],[o,n+.3,r-.04],[o,n+.26,c],[s,n+.22,c]]),e.hexa(`carbon`,[[s,n+.14,c+.02],[o,n+.14,c+.02],[o,n+.14,c-.12],[s,n+.14,c-.12],[s+a*.02,i,c-.2],[o,i,c-.14],[o,i,c-.28],[s+a*.02,i,c-.3]])}e.hexa(`carbon`,[[o+.08,n+.14,c+.02],[s-.08,n+.14,c+.02],[s-.08,n+.14,c-.1],[o+.08,n+.14,c-.1],[o+.1,i,c-.22],[s-.1,i,c-.22],[s-.1,i,c-.31],[o+.1,i,c-.31]]),e.hexa(`interior`,[[o+.1,n+.2,r-.04],[s-.1,n+.2,r-.04],[s-.1,n+.17,c+.03],[o+.1,n+.17,c+.03],[o+.1,n+.215,r-.04],[s-.1,n+.215,r-.04],[s-.1,n+.185,c+.03],[o+.1,n+.185,c+.03]]),e.hexa(`interior`,[[o+.1,n+.2,c+.015],[s-.1,n+.2,c+.015],[s-.1,n+.2,c+0],[o+.1,n+.2,c+0],[o+.11,i-.12,c-.19],[s-.11,i-.12,c-.19],[s-.11,i-.12,c-.205],[o+.11,i-.12,c-.205]])}else{e.hexa(`interior`,[[o,n+.05,r],[s,n+.05,r],[s,n+.05,c],[o,n+.05,c],[o,n+.24,r],[s,n+.24,r],[s,n+.19,c],[o,n+.19,c]]),e.hexa(`interior`,[[o,n+.16,c+.06],[s,n+.16,c+.06],[s,n+.16,c-.08],[o,n+.16,c-.08],[o+.03,i-.16,c-.18],[s-.03,i-.16,c-.18],[s-.03,i-.16,c-.29],[o+.03,i-.16,c-.29]]);for(let n of[-1,1])e.tube(`metal`,[t+n*.07,i-.17,c-.24],[t+n*.07,i-.1,c-.255],.007,6);e.hexa(`interior`,[[t-.13,i-.11,c-.21],[t+.13,i-.11,c-.21],[t+.13,i-.11,c-.3],[t-.13,i-.11,c-.3],[t-.12,i,c-.235],[t+.12,i,c-.235],[t+.12,i,c-.31],[t-.12,i,c-.31]])}}function Uu(e,t,n,r){let i=Au(n);e.tube(`trim`,Tu(t,Du(i,-.016)),Tu(t,Du(i,-.003)),r+.008,24)}function Wu(e,t,n){let{halfWidth:r,sill:i,screen:a}=e,o=i-.66,s=r*.46,c=t=>Math.min(t,e.roof-.08),l=new Pu;Bu(l,`plastic`,[[a+.03,i-.03],[a-.2,i-.004],[a-.39,i-.018],[a-.43,i-.055],[a-.42,i-.3],[a-.36,i-.4],[a-.12,i-.43],[a+.06,i-.3]],-r+.03,r-.03),l.box(`trim`,[s-.17,i-.16,a-.455],[s+.17,i+.004,a-.41]),Bu(l,`plastic`,[[a-.4,i-.004],[a-.41,i+.056],[a-.5,i+.066],[a-.54,i+.042],[a-.53,i+.014],[a-.48,i+.002]],s-.19,s+.19);for(let e of[-1,1])l.box(`plastic`,[s+e*.19-.012,i-.15,a-.53],[s+e*.19+.012,i+.02,a-.41]);let u=[0,.18,-1],d=[{centre:[s+.07,i-.07,a-.461],face:u,up:[0,1,.18],radius:.055,reads:`rpm`},{centre:[s-.07,i-.07,a-.461],face:u,up:[0,1,.18],radius:.055,reads:`speed`}];for(let e of d)Uu(l,e.centre,u,e.radius);for(let e of[-r+.12,-.07,.07,r-.12])l.box(`trim`,[e-.045,i-.12,a-.432],[e+.045,i-.07,a-.418]);l.tube(`plastic`,[s,i-.21,a-.42],[s,i-.16,a-.6],.036,10),l.box(`plastic`,[-.13,i-.4,a-.45],[.13,i-.09,a-.4]),l.box(`trim`,[-.09,i-.2,a-.455],[.09,i-.15,a-.448]);for(let e of[-.07,0,.07])l.tube(`chrome`,[e,i-.29,a-.452],[e,i-.29,a-.47],.012,10);if(l.hexa(`plastic`,[[-.11,o,a-.4],[.11,o,a-.4],[.11,o,a-1.18],[-.11,o,a-1.18],[-.11,i-.4,a-.4],[.11,i-.4,a-.4],[.1,o+.24,a-1.18],[-.1,o+.24,a-1.18]]),l.hexa(`trim`,[[-.05,o+.3,a-.66],[.05,o+.3,a-.66],[.05,o+.3,a-.76],[-.05,o+.3,a-.76],[-.025,o+.36,a-.69],[.025,o+.36,a-.69],[.025,o+.36,a-.73],[-.025,o+.36,a-.73]]),l.tube(`metal`,[0,o+.35,a-.71],[0,o+.48,a-.74],.008,6),l.tube(n?`red`:`trim`,[0,o+.47,a-.738],[0,o+.52,a-.75],.02,10),n){let e=s*.42;l.box(`metal`,[e-.03,o+.28,a-.9],[e+.03,o+.36,a-.8]),l.tube(`metal`,[e,o+.34,a-.86],[e,o+.52,a-.8],.011,8),l.tube(`red`,[e,o+.5,a-.806],[e,o+.56,a-.79],.016,10)}else l.tube(`trim`,[0,o+.27,a-1.02],[0,o+.33,a-.86],.016,8);l.sym(e=>{let t=r-.025;e.box(`interior`,[t-.025,o+.08,a-1.42],[t,i-.02,a-.44]),e.box(`plastic`,[t-.075,i-.27,a-1.15],[t-.02,i-.22,a-.82]),e.box(`chrome`,[t-.04,i-.13,a-.66],[t-.025,i-.11,a-.58])});for(let[e,t]of[[-.11,.05],[0,.05],[.09,.035]])l.box(`metal`,[s+e-t/2,o+.08,a-.12],[s+e+t/2,o+.17,a-.1]);l.box(`plastic`,[-r+.05,o-.02,a-.2],[r-.05,o,Math.max(e.back,a-2.2)]);let f=c(i+.28),p=a+Iu;l.sym(e=>Hu(e,s,o,p,f,n)),n&&l.sym(e=>{for(let t of[-1,1]){let n=s+t*.06;Vu(e,[[n,i+.07,a+Lu+.04],[n,f-.08,p-.72],[n*.98+s*.02,i-.12,p-.4],[s+t*.02,o+.3,p-.22]],.042,[0,.4,1])}for(let t of[-1,1])Vu(e,[[s+t*.24,o+.2,p-.48],[s+t*.18,o+.27,p-.3],[s,o+.3,p-.22]],.042,[0,1,.4])});let m=!n&&a-e.back>2.1;if(m){let e=r-.25,[t,n]=[p-.72,p-1.2];l.hexa(`interior`,[[-e,o+.04,t],[e,o+.04,t],[e,o+.04,n],[-e,o+.04,n],[-e,o+.22,t],[e,o+.22,t],[e,o+.18,n],[-e,o+.18,n]]),l.hexa(`interior`,[[-e,o+.16,n+.08],[e,o+.16,n+.08],[e,o+.16,n-.04],[-e,o+.16,n-.04],[-e,i+.01,n-.1],[e,i+.01,n-.1],[e,i+.01,n-.2],[-e,i+.01,n-.2]])}let h=m?p-1.4:p-.92;h>e.back&&l.poly(n?`metal`:`interior`,[[-r,i,h],[r,i,h],[r,i,e.back],[-r,i,e.back]],[0,1,0]);let g=[s,i-.14,a-.58],_=zu(n);return t?{interior:l.mirrored().pack(),steer:_.mirrored().pack([-g[0],g[1],g[2]]),gauges:d.map(e=>({...e,centre:[-e.centre[0],e.centre[1],e.centre[2]],face:[-e.face[0],e.face[1],e.face[2]],up:[-e.up[0],e.up[1],e.up[2]]}))}:{interior:l.pack(),steer:_.pack(g),gauges:d}}function Gu(e,t,n){let r=new Pu,i=.019,a=e.sill-.62,o=e.halfWidth-.05,s=n?e.roof-.06:Math.min(e.roof,e.sill+.42),c=Math.min(o,(n?e.roofHalfWidth:e.halfWidth)-.07),l=(e,t)=>r.tube(`cage`,e,t,i,8),u=[o,e.sill,t],d=[c,s-.07,t],f=[c-.07,s,t];if(r.sym(e=>{e.tube(`cage`,[o,a+.04,t],u,i,8),e.tube(`cage`,u,d,i,8),e.tube(`cage`,d,f,i,8),e.tube(`cage`,f,[0,s,t],i,8),e.tube(`cage`,d,[o-.1,a+.28,t-.75],i,8)}),l([-c+.03,s-.04,t],[o-.02,a+.12,t]),l([-o+.01,e.sill+.07,t],[o-.01,e.sill+.07,t]),n){let n=[c-.02,s-.02,e.screenTop-.06],u=[e.halfWidth-.08,e.sill-.05,e.screen-.14];r.sym(r=>{r.tube(`cage`,f,n,i,8),r.tube(`cage`,n,u,i,8),r.tube(`cage`,[o,a+.14,t],[e.halfWidth-.08,e.sill-.08,e.screen-.22],i,8),r.tube(`cage`,[o,e.sill-.04,t],[e.halfWidth-.08,a+.16,e.screen-.2],i,8)}),l([-n[0],n[1],n[2]],n)}return r.pack()}function Ku(e,t){let n=new Pu,r=Au(ku([1,0,0],t)),i=Tu(Tu(e,Du(t,-.2)),Du(r,.11));return n.tube(`trim`,Tu(i,Du(t,-.05)),Tu(i,Du(t,-.004)),.058,20),n.tube(`metal`,Tu(i,Du(t,-.004)),Tu(i,Du(t,.004)),.061,24),n.tube(`metal`,Tu(i,Du(t,-.04)),Tu(Tu(e,Du(t,-.16)),Du(r,.03)),.008,6),n.tube(`red`,Tu(i,Du(r,.066)),Tu(Tu(i,Du(r,.066)),Du(t,.012)),.01,8),{pod:n.pack(),gauge:{centre:Tu(i,Du(t,.009)),face:t,up:r,radius:.05,reads:`rpm`}}}var K=e=>document.getElementById(e),qu=Math.PI*2,q=(e,t,n)=>e<t?t:e>n?n:e,J=(e,t,n)=>e+(t-e)*n,Ju=(e,t)=>e+Math.random()*(t-e),Yu=e=>e[Math.random()*e.length|0];function Xu(e){return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Zu=K(`view`),Qu=matchMedia(`(pointer: coarse)`).matches||`ontouchstart`in window;function $u(){try{return new bu({canvas:Zu,antialias:!0,powerPreference:`high-performance`})}catch(e){throw K(`loadMsg`).textContent=`This browser could not start WebGL, which the game needs.`,e}}var ed=$u(),td=[{near:1,reach:1/0,thin:1,resort:1,smoke:1},{near:.6,reach:900,thin:1,resort:1.5,smoke:1},{near:.3,reach:600,thin:.5,resort:2,smoke:.5},{near:0,reach:350,thin:.3,resort:3,smoke:.25}],nd={tier:1};function rd(e){nd.tier=e,document.body.classList.toggle(`lean`,e>=2)}rd(nd.tier);var id=Math.min(8,ed.capabilities.getMaxAnisotropy()),ad={share:1,pane:!1};function od(){ad.share=Math.min(1,innerWidth*innerHeight/Math.max(1,screen.width*screen.height)),ad.pane=ad.share<=.6,document.body.classList.toggle(`pane`,ad.pane)}od();function sd(){let e=Math.min(devicePixelRatio||1,Qu?1.5:1.75);return ad.pane?Math.max(Math.min(1,e),e*Math.sqrt(ad.share)):e}var cd=sd();ed.setPixelRatio(Math.min(1,cd)),ed.outputColorSpace=ze,ed.toneMapping=4,ed.toneMappingExposure=1,W.fog_vertex=W.fog_vertex.replace(`vFogDepth = - mvPosition.z;`,`vFogDepth = length( mvPosition.xyz );`),W.fog_fragment=W.fog_fragment.replace(`float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );`,`float fogFactor = 1.0 - exp( - max( vFogDepth - fogNear, 0.0 ) / fogFar );`);var ld=new U(13358299),ud=new U(10466246),dd=new yn(ld,60,7500),fd=new bn;fd.fog=dd;var pd=new bn;pd.fog=dd,pd.background=ld;var md=new Io(62,1,.1,1500),hd=new Io(62,1,30,45e3);function gd(e,t){let n=(e,t)=>{let n=Math.imul(e,374761393)+Math.imul(t,668265263)+1442695041;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296},r=(e,t)=>{let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i,s=a*a*(3-2*a),c=o*o*(3-2*o),l=n(r,i)+(n(r+1,i)-n(r,i))*s;return l+(n(r,i+1)+(n(r+1,i+1)-n(r,i+1))*s-l)*c},i=0,a=0;for(let n=0,o=1,s=1;n<5;n++,o*=2.03,s*=.5)i+=r(e*o+n*17.1,t*o-n*9.7)*s,a+=s;return i/a}function _d(){let e=document.createElement(`canvas`);e.width=768,e.height=384;let n=e.getContext(`2d`),r=n.createImageData(768,384),i=new U,a=new U,o=new U(15527663),s=new U(11187131),c=new U(16513265),l=new H;for(let e=0;e<384;e++){let t=e/383*Math.PI;for(let n=0;n<768;n++){let u=n/768*Math.PI*2;l.set(-Math.cos(u)*Math.sin(t),Math.cos(t),Math.sin(u)*Math.sin(t));let d=Math.max(0,l.y);i.copy(ld).lerp(ud,d**.6);let f=Math.max(0,l.dot(vd));if(i.lerp(c,f**8*.15),d>.02){let e=gd(l.x/d*.55,l.z/d*.55),t=q((e-.3)/.14,0,1);if(t>0){let n=q((e-.46)/.3,0,1);a.copy(o).lerp(s,n*.75).lerp(c,f**3*.4*(1-n*.6)),i.lerp(a,t*Math.min(1,d*5))}}i.convertLinearToSRGB();let p=(e*768+n)*4;r.data[p]=Math.round(Math.min(1,i.r)*255),r.data[p+1]=Math.round(Math.min(1,i.g)*255),r.data[p+2]=Math.round(Math.min(1,i.b)*255),r.data[p+3]=255}}n.putImageData(r,0,0);let u=new li(e);u.colorSpace=ze,u.wrapS=t;let d=new Rr(new Ba(4e4,64,32),new Er({map:u,side:1,fog:!1,depthWrite:!1}));d.renderOrder=-2,d.frustumCulled=!1,d.onBeforeRender=()=>d.position.copy(md.position),pd.add(d)}var vd=new H(-.45,.78,.42).normalize();fd.add(new wo(15329507,5660746,2.15));var yd=new zo(16774374,.95);yd.position.copy(vd),fd.add(yd,yd.target),_d();function bd(){hd.position.copy(md.position),hd.quaternion.copy(md.quaternion),(hd.fov!==md.fov||hd.aspect!==md.aspect)&&(hd.fov=md.fov,hd.aspect=md.aspect,hd.updateProjectionMatrix()),ed.autoClear=!1,ed.clear(),ed.render(pd,hd),ed.clearDepth(),ed.render(fd,md)}var xd=1e3/60,Sd=2.5,Y={frames:0,time:0,cpu:0,gaps:new Float32Array(256),seconds:0,slow:0,fast:0,settle:0,loweredFrom:0,lowered:``,held:{pixels:!1,detail:!1},patience:2,raisedAt:-1/0},Cd=12,wd=!0,Td=new URLSearchParams(location.search).has(`fps`)?document.body.appendChild(document.createElement(`div`)):null;Td&&(Td.style.cssText=`position:fixed;left:8px;bottom:8px;z-index:99;font:12px monospace;color:#fff;background:#0008;padding:2px 6px;pointer-events:none`);var Ed=()=>Math.min(1,cd),Dd=e=>Math.round(e*20)/20;function Od(e,t,n){let r=ed.getPixelRatio(),i=Ed(),a=td.length-1;if(n&&!Y.held.pixels&&!Y.held.detail){let t=Math.max(.5,Dd(r*Math.sqrt(xd*1.2/e)));return nd.tier===a&&r-t<.04?``:(rd(a),ed.setPixelRatio(t),`both`)}let o=t>e*.5,s=nd.tier<a&&!Y.held.detail,c=Math.max(r>i+.01&&s?i:.5,Dd(r*(e>40?.7:.85))),l=r-c>=.04&&!Y.held.pixels;return s&&(o||!l||r<=i+.01)?(rd(nd.tier+1),`detail`):l?(ed.setPixelRatio(c),`pixels`):``}function kd(e){let t=ed.getPixelRatio(),n=Ed(),r=e?1.4:1.1;if(t<n-.01)ed.setPixelRatio(Math.min(n,Dd(t*r)));else if(nd.tier>0)rd(nd.tier-1);else if(t<cd-.01)ed.setPixelRatio(Math.min(cd,Dd(t*r)));else return!1;return!0}function Ad(e,t){if(e<=0||e>5||(Y.frames<Y.gaps.length&&(Y.gaps[Y.frames]=e*1e3),Y.frames++,Y.time+=e,Y.cpu+=t,Y.time<1||Y.frames<3))return;let n=Y.time/Y.frames*1e3,r=Math.min(Y.frames,Y.gaps.length),i=Y.gaps.subarray(0,r).sort()[r>>1],a=Y.cpu/Y.frames;Object.assign(Y,{frames:0,time:0,cpu:0}),Y.seconds++;let{held:o}=Y;if(Td&&(Td.textContent=`${Math.round(1e3/n)} fps · ${ed.getPixelRatio().toFixed(2)}× · tier ${nd.tier} · cpu ${a.toFixed(1)} ms${o.pixels&&o.detail?` · held`:``}`),Y.settle>0){Y.settle--;return}Y.lowered&&=(n>Y.loweredFrom*.9&&(Y.lowered===`both`?o.pixels=o.detail=!0:o[Y.lowered]=!0),``),Y.slow=n>20?Y.slow+1:0,Y.fast=n<17.5?Y.fast+1:0,Y.fast&&(o.pixels=o.detail=!1);let s=!1,c=wd&&Y.seconds<=Cd,l=i>xd*Sd;Y.slow>=2||Y.slow&&l?(Y.lowered=Od(n,a,l),Y.loweredFrom=n,s=Y.lowered!==``,s&&Y.seconds-Y.raisedAt<8&&(Y.patience=Math.min(Y.patience*2,48),Y.raisedAt=-1/0,wd=!1)):Y.fast>=(c?1:Y.patience)&&(s=kd(c),s&&(Y.raisedAt=Y.seconds)),s&&(Y.slow=Y.fast=0,Y.settle=c&&!Y.lowered?0:1)}function jd(){let e=innerWidth,t=innerHeight;od(),cd=sd(),ed.getPixelRatio()>cd&&ed.setPixelRatio(cd),ed.setSize(e,t,!1),md.aspect=e/t,md.updateProjectionMatrix()}addEventListener(`resize`,jd),jd();var Md=new H(-.45,.78,.42).normalize();function Nd(){let e=new bn,t=new Ba(10,64,32),n=t.attributes.position,r=new Float32Array(n.count*3),[i,a,o,s]=[4080189,1581338,12898006,5933240].map(e=>new U(e)),c=new U;for(let e=0;e<n.count;e++){let t=n.getX(e)/10,l=n.getY(e)/10,u=n.getZ(e)/10,d=Math.atan2(u,t),f=.07+.035*Math.sin(d*5)+.02*Math.sin(d*13+1);l<-.01?c.copy(i):l<f?c.copy(a):c.lerpColors(o,s,((l-f)/(1-f))**.6);let p=Math.max(0,t*Md.x+l*Md.y+u*Md.z);l>f&&c.multiplyScalar(1+.6*p**6),r.set([c.r,c.g,c.b],e*3)}t.setAttribute(`color`,new $n(r,3)),e.add(new Rr(t,new Er({vertexColors:!0,side:1})));let l=new Rr(new Ba(.45,16,8),new Er({color:new U(1,.95,.85).multiplyScalar(40)}));l.position.copy(Md).multiplyScalar(9),e.add(l);let u=new Ds(ed),d=u.fromScene(e,.025).texture;return u.dispose(),d}var Pd=Nd(),Fd=e=>new Qa({envMap:Pd,...e});function Id(){let e=Fd({color:1381653,roughness:.86,envMapIntensity:.35,side:2});return e.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vTyrePos;
varying vec3 vTyreNormal;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vTyrePos = position;
vTyreNormal = normal;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vTyrePos;
varying vec3 vTyreNormal;`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
  vec3 tn = normalize(vTyreNormal);
  float tread = 1.0 - smoothstep(0.3, 0.55, abs(tn.x));
  float across = abs(vTyrePos.x);
  float grooves = max(1.0 - smoothstep(0.004, 0.007, abs(across - 0.028)), 1.0 - smoothstep(0.004, 0.007, abs(across - 0.068)));
  float around = atan(vTyrePos.y, vTyrePos.z) * 28.6479;
  float sipes = step(0.082, across) * (1.0 - smoothstep(0.08, 0.2, abs(fract(around) - 0.5)));
  float cut = max(grooves, sipes) * tread;
  // The sidewall's face is smoother than the tread, with a dull band towards the rim.
  float side = smoothstep(0.55, 0.85, abs(tn.x));
  diffuseColor.rgb *= 1.0 - 0.6 * cut;
  roughnessFactor = mix(roughnessFactor, 1.0, cut);
  roughnessFactor = mix(roughnessFactor, 0.72, side);`)},e.customProgramCacheKey=()=>`car-tyre`,e}var Ld={glass:Fd({color:725270,transparent:!0,opacity:.5,roughness:.03,metalness:.6,envMapIntensity:1.4,depthWrite:!1,side:2}),lamp:Fd({color:724496,transparent:!0,opacity:.22,roughness:.02,metalness:.6,envMapIntensity:1.5,depthWrite:!1}),tyre:Id(),rim:Fd({color:12896460,roughness:.22,metalness:.92}),chrome:Fd({color:15264234,roughness:.06,metalness:1,side:2}),trim:Fd({color:723981,roughness:.18,envMapIntensity:.9,side:2}),plastic:Fd({color:1710877,roughness:.72,envMapIntensity:.5,side:2}),metal:Fd({color:7830400,roughness:.4,metalness:.75,side:2}),carbon:Fd({color:1776928,roughness:.22,metalness:.3,side:2}),light:Fd({color:15330542,emissive:16774880,emissiveIntensity:.25,roughness:.16,metalness:.35,side:2}),tail:Fd({color:10097423,emissive:16722458,emissiveIntensity:.35,roughness:.12,metalness:.2,side:2}),signal:Fd({color:14255647,emissive:16747034,emissiveIntensity:.18,roughness:.12,metalness:.2,side:2}),disc:Fd({color:8027522,roughness:.38,metalness:.85}),caliper:Fd({color:12069150,roughness:.32}),interior:Fd({color:3816513,roughness:.82,envMapIntensity:.7,side:2}),velour:Fd({color:5052456,roughness:.92,envMapIntensity:.35,side:2}),cage:Fd({color:9343638,roughness:.35,metalness:.6,side:2}),plate:Fd({color:15329247,roughness:.45,side:2}),red:Fd({color:12592669,roughness:.35,side:2}),bronze:Fd({color:9068596,roughness:.28,metalness:.85})},Rd=.004,zd=Math.PI/180;function Bd(e,t){let n=.005,[r,i]=[1/0,-1/0];for(let n=0;n<e.length;n+=3)r=Math.min(r,e[n]*t),i=Math.max(i,e[n]*t);let a=new Float32Array(Math.max(1,Math.ceil((i-r)/n)));for(let i=0;i<e.length;i+=3){let o=Math.min(a.length-1,Math.floor((e[i]*t-r)/n));a[o]=Math.max(a[o],Math.hypot(e[i+1],e[i+2]))}return{from:r,step:n,radii:a}}function Vd(e,t,n,r,i,a,o=0){let s=Math.sign(t.x)||1,c=Math.abs(t.x)+n,{from:l,step:u,radii:d}=t.profile,f=i*s,[p,m]=[Math.cos(f),Math.sin(f)],[h,g]=[Math.cos(a),Math.sin(a)],_=1/0;for(let n=0;n<e.length;n+=3){let i=e[n]*s-c,a=e[n+1]-r-o-t.y,f=e[n+2]-t.z,v=i*p-f*m,y=i*m+f*p,b=v*h+a*g,x=a*h-v*g,S=Math.floor((b-l)/u);S<0||S>=d.length||(_=Math.min(_,Math.hypot(x,y)-d[S]))}return _}function Hd(e,t,n){let r=Math.sign(t.x)||1,i=[];for(let a=0;a<e.length;a+=3){if(e[a]*r<t.outer-.06)continue;let o=Math.hypot(e[a+1]-t.y,e[a+2]-t.z);o>t.radius+n||o<t.radius*.55||i.push(e[a],e[a+1],e[a+2])}return new Float32Array(i)}function Ud(e,t){let n=Math.sign(t.x)||1,r=0;for(let i=0;i<e.length;i+=3){let a=e[i+1]-t.y;a>t.radius*.55&&a<t.radius+.2&&Math.abs(e[i+2]-t.z)<t.radius*.8&&(r=Math.max(r,e[i]*n))}return r}var Wd=.008;function Gd(e,t,n){let r=t.map(t=>Hd(e,t,.4)),i=e=>n.camber[e<2?0:1],a=[0,1].map(r=>{let i=t.slice(r*2,r*2+2),a=Math.min(...i.map(t=>Ud(e,t)-t.outer-.004));return Math.max(0,Math.min(n.spacer[r],a))}),o=e=>a[e<2?0:1],s=(e,n,a=0,s=0)=>Vd(r[e],t[e],o(e),n,a,i(e),s),c=t.map((e,t)=>s(t,0)),l=c.map(e=>Math.min(e,Rd)),u=l.map((e,t)=>t<2&&c[t]<Rd?e-Wd:e),d=(e,t,r)=>{let i=n=>[0,1].every(i=>s(i,t,e*n,r)>=u[i]);if(i(n.steer))return n.steer;let[a,o]=[0,n.steer];for(;o-a>zd/2;){let e=(a+o)/2;i(e)?a=e:o=e}return a},f=(e,t)=>Math.min(d(1,e,t),d(-1,e,t)),p=f(0,0),m=0;for(let e=.005;e<=n.drop+1e-9&&!(!t.every((t,n)=>s(n,e)>=l[n]+.015)||f(e,0)<p*.85);e+=.005)m=e;let h=Math.max(0,Math.min(...t.map((e,t)=>s(t,m)-l[t]))),g=f(m,0),_=0;for(let e=.002;e<=h+1e-9&&!(![2,3].every(t=>s(t,m,0,e)>=l[t])||f(m,e)<g*.9);e+=.002)_=e;let v=Math.min(.012,_*.3),y=_-v,b=Math.max(...t.map(e=>Math.abs(e.x))),x=Math.max(...t.map(e=>Math.abs(e.z))),S=Math.min(n.roll,y*.65/b),C=Math.min(n.pitch,y*.35/x);return{drop:m,spacer:a,roll:S,pitch:C,shake:v,steer:[d(1,m,_),d(-1,m,_)]}}var Kd=225*Math.PI/180,qd=270*Math.PI/180,Jd=260,Yd=`"Saira Semi Condensed", "Arial Narrow", Arial, sans-serif`;function Xd(e,t){let n=document.createElement(`canvas`);n.width=n.height=256;let r=n.getContext(`2d`);r.fillStyle=`#0c0d0f`,r.beginPath(),r.arc(128,128,128,0,Math.PI*2),r.fill();let i=e===`rpm`?Math.ceil((t+500)/1e3):Jd,a=(e,t)=>[128+t*Math.cos(Kd-e*qd),128-t*Math.sin(Kd-e*qd)];e===`rpm`&&(r.strokeStyle=`#d9271c`,r.lineWidth=14,r.beginPath(),r.arc(128,128,106,-(Kd-t/1e3/i*qd),-(Kd-qd)),r.stroke());let o=e===`rpm`?i:i/20;r.fillStyle=r.strokeStyle=`#eceae4`,r.font=`600 ${e===`rpm`?34:26}px ${Yd}`,r.textAlign=`center`,r.textBaseline=`middle`;for(let t=0;t<=o*2;t++){let n=t/(o*2),i=t%2==0,[s,c]=a(n,116),[l,u]=a(n,128-(i?34:24));if(r.lineWidth=i?5:3,r.beginPath(),r.moveTo(s,c),r.lineTo(l,u),r.stroke(),i&&(e===`rpm`||t%4==0)){let[i,o]=a(n,70);r.fillText(String(e===`rpm`?t/2:t/2*20),i,o)}}r.font=`600 18px ${Yd}`,r.fillText(e===`rpm`?`x1000 r/min`:`km/h`,128,162);let s=new li(n);return s.colorSpace=ze,s.anisotropy=4,s}function Zd(e,t){let n=new dn,r=new Map,i=[],a=new Ji;a.moveTo(-.0035,-.012),a.lineTo(.0035,-.012),a.lineTo(8e-4,.84),a.lineTo(-8e-4,.84),a.closePath();let o=new Ra(a),s=new mi(.09,16),c=new mi(1,40),l=new Qa({color:16734751,emissive:16730640,emissiveIntensity:.9,roughness:.4}),u=new Qa({color:1710877,roughness:.3,metalness:.6,envMap:Pd});i.push(o,s,c,l,u);let d=[];for(let a of e){let e=r.get(a.reads);e||(e=Xd(a.reads,t),r.set(a.reads,e),i.push(e));let f=new Qa({map:e,emissiveMap:e,emissive:16777215,emissiveIntensity:.5,roughness:.35});i.push(f);let p=new H(...a.face).normalize(),m=new H(...a.up).cross(p).normalize(),h=p.clone().cross(m),g=new dn;g.matrixAutoUpdate=!1,g.matrix.copy(new It().makeBasis(m,h,p).setPosition(...a.centre).scale(new H(a.radius,a.radius,a.radius)));let _=new Rr(c,f),v=new Rr(o,l);v.position.z=.04;let y=new Rr(s,u);y.position.z=.06,g.add(_,v,y),n.add(g),d.push({needle:v,reads:a.reads})}let f=Math.ceil((t+500)/1e3)*1e3;return{group:n,update(e,t){for(let{needle:n,reads:r}of d){let i=r===`rpm`?e/f:t/Jd;n.rotation.z=Kd-Math.PI/2-Math.min(1,Math.max(0,i))*qd}},dispose:()=>i.forEach(e=>e.dispose())}}var Qd={tail:{colour:`#a8130f`,glow:`#ff2c1a`},red:{colour:`#9c1311`},reflector:{colour:`#8e1311`},amber:{colour:`#e98b1d`},clear:{colour:`#d8dbdc`}},$d=512,ef=192,tf=8,nf=8,rf=class{size;g;top;scale;constructor(e,t,n){this.size=e,this.g=t,this.top=n,this.scale=496/Math.max(.01,e.outer+e.wrap-e.inner)}get end(){return this.size.outer+this.size.wrap}get tall(){return this.size.high-this.size.low}up(e){return this.size.low+e*this.tall}out(e){return this.size.inner+e*(this.end-this.size.inner)}px(e){return tf+(e-this.size.inner)*this.scale}py(e){return this.top+nf+(this.size.high-e)/Math.max(.01,this.tall)*176}len(e){return e*this.scale}fill(e){let{g:t}=this;t.fillStyle=e in Qd?Qd[e].colour:e,t.fillRect(0,this.top,$d,ef),t.fillStyle=`#000`,t.fillRect(0,this.top+ef,$d,ef)}cell(e,t,n,r,i,a=`grid`,o=.006){let{g:s}=this,[c,l,u,d]=[this.px(e),this.py(r),this.px(t),this.py(n)],[f,p]=[u-c,d-l];if(f<=0||p<=0)return;s.save(),s.beginPath(),s.rect(c,l,f,p),s.clip(),s.fillStyle=Qd[i].colour,s.fillRect(c,l,f,p);let m=s.createRadialGradient(c+f/2,l+p*.45,0,c+f/2,l+p*.45,Math.max(f,p)*.75);m.addColorStop(0,`rgba(255,255,255,0.16)`),m.addColorStop(1,`rgba(0,0,0,0.22)`),s.fillStyle=m,s.fillRect(c,l,f,p),af(s,c,l,f,p,a,Math.max(2.5,this.len(o))),s.strokeStyle=`rgba(0,0,0,0.45)`,s.lineWidth=3,s.strokeRect(c+1.5,l+1.5,f-3,p-3),s.restore();let h=Qd[i].glow;if(!h)return;s.save(),s.beginPath(),s.rect(c,l+ef,f,p),s.clip(),s.fillStyle=h,s.fillRect(c,l+ef,f,p);let g=s.createRadialGradient(c+f/2,l+ef+p*.45,0,c+f/2,l+ef+p*.45,Math.max(f,p)*.7);g.addColorStop(0,`rgba(255,220,200,0.35)`),g.addColorStop(1,`rgba(0,0,0,0.35)`),s.fillStyle=g,s.fillRect(c,l+ef,f,p),af(s,c,l+ef,f,p,a,Math.max(2.5,this.len(o)),.6),s.restore()}headlamp(e,t,n,r,{round:i=!1,bowls:a=1,radius:o=.012}={}){let{g:s}=this,[c,l,u,d]=[this.px(e),this.py(r),this.px(t),this.py(n)],[f,p]=[u-c,d-l];if(f<=0||p<=0)return;let m=e=>{s.beginPath(),i?s.ellipse(c+f/2,l+e+p/2,f/2,p/2,0,0,Math.PI*2):s.roundRect(c,l+e,f,p,Math.min(this.len(o),f/3,p/3))};s.save(),m(0),s.clip(),s.fillStyle=`#3c4146`,s.fillRect(c,l,f,p);for(let e=0;e<a;e++){let t=f/a,n=c+t*(e+.5),r=l+p*.47,i=Math.max(t,p)*.6,o=s.createRadialGradient(n,r,i*.04,n,r,i);o.addColorStop(0,`#e4e8eb`),o.addColorStop(.3,`#b3bac0`),o.addColorStop(.7,`#737a81`),o.addColorStop(1,`#41474d`),s.fillStyle=o,s.fillRect(c+t*e,l,t,p);let u=Math.min(t,p)*.09,d=s.createRadialGradient(n-u*.35,r-u*.35,0,n,r,u);d.addColorStop(0,`#f2f4f5`),d.addColorStop(1,`#7c838a`),s.fillStyle=d,s.beginPath(),s.arc(n,r,u,0,Math.PI*2),s.fill()}af(s,c,l,f,p,`flutes`,Math.max(3,this.len(.008)),1.3),s.fillStyle=`rgba(255,255,255,0.07)`,s.fillRect(c,l+p*.44,f,p*.1),s.fillStyle=`rgba(0,0,0,0.16)`,s.fillRect(c,l+p*.54,f,Math.max(1,p*.014));let h=s.createLinearGradient(0,l,0,l+p);h.addColorStop(0,`rgba(0,0,0,0.35)`),h.addColorStop(.3,`rgba(0,0,0,0)`),h.addColorStop(1,`rgba(0,0,0,0.12)`),s.fillStyle=h,s.fillRect(c,l,f,p),s.restore(),s.save(),m(0),s.strokeStyle=`#1c1e21`,s.lineWidth=3,s.stroke(),m(ef),s.clip();for(let e=0;e<a;e++){let t=f/a,n=c+t*(e+.5),r=l+ef+p*.5,i=s.createRadialGradient(n,r,0,n,r,Math.max(t,p)*.6);i.addColorStop(0,`#fff7e8`),i.addColorStop(1,`#4a4741`),s.fillStyle=i,s.fillRect(c+t*e,l+ef,t,p)}s.restore()}ring(e,t,n,r,i){let{g:a}=this,[o,s,c,l]=[this.px(e),this.py(t),this.len(n),n/Math.max(.01,this.tall)*176];a.save(),a.beginPath(),a.ellipse(o,s,c,l,0,0,Math.PI*2),a.clip(),a.fillStyle=Qd[r].colour,a.fillRect(o-c,s-l,c*2,l*2);for(let e=6;e>=1;e--)a.strokeStyle=e%2?`rgba(0,0,0,0.22)`:`rgba(255,255,255,0.14)`,a.lineWidth=Math.max(1,c*.06),a.beginPath(),a.ellipse(o,s,c*e/6.4,l*e/6.4,0,0,Math.PI*2),a.stroke();let u=a.createRadialGradient(o,s-l*.2,0,o,s,c);u.addColorStop(0,`rgba(255,255,255,0.18)`),u.addColorStop(1,`rgba(0,0,0,0.3)`),a.fillStyle=u,a.fillRect(o-c,s-l,c*2,l*2),i&&(a.fillStyle=Qd[i].colour,a.beginPath(),a.ellipse(o,s,c*.36,l*.36,0,0,Math.PI*2),a.fill(),af(a,o-c*.36,s-l*.36,c*.72,l*.72,`grid`,Math.max(2,c*.12))),a.restore();let d=Qd[r].glow;if(!d)return;a.save(),a.beginPath(),a.ellipse(o,s+ef,c,l,0,0,Math.PI*2),a.clip();let f=a.createRadialGradient(o,s+ef,0,o,s+ef,c);f.addColorStop(0,`#ff6a50`),f.addColorStop(.7,d),f.addColorStop(1,`#5a0a06`),a.fillStyle=f,a.fillRect(o-c,s+ef-l,c*2,l*2),i&&!Qd[i].glow&&(a.fillStyle=`#000`,a.beginPath(),a.ellipse(o,s+ef,c*.36,l*.36,0,0,Math.PI*2),a.fill()),a.restore()}};function af(e,t,n,r,i,a,o,s=1){if(a===`plain`)return;let c=`rgba(255,255,255,${.13*s})`,l=`rgba(0,0,0,${.24*s})`;if(e.save(),e.beginPath(),e.rect(t,n,r,i),e.clip(),a===`ribs`||a===`grid`)for(let a=n;a<n+i;a+=o)e.fillStyle=c,e.fillRect(t,a,r,o*.28),e.fillStyle=l,e.fillRect(t,a+o*.62,r,o*.22);if(a===`flutes`||a===`grid`){let s=a===`grid`?o:o*1.4;for(let a=t;a<t+r;a+=s)e.fillStyle=c,e.fillRect(a,n,s*.26,i),e.fillStyle=l,e.fillRect(a+s*.6,n,s*.2,i)}if(a===`prisms`){e.lineWidth=Math.max(1,o*.18);for(let a=-i;a<r+i;a+=o)e.strokeStyle=l,e.beginPath(),e.moveTo(t+a,n),e.lineTo(t+a+i,n+i),e.stroke(),e.strokeStyle=c,e.beginPath(),e.moveTo(t+a+i,n),e.lineTo(t+a,n+i),e.stroke()}e.restore()}function of(e,t,n,r=.005){let i=.0035;for(let[a,o,s]of n)a.forEach((n,c)=>{e.cell(t[c]+(c?i:0),t[c+1]-(c<a.length-1?i:0),o,s,n,n===`reflector`?`prisms`:`ribs`,r)})}var sf={v240:[{on:`tail`,end:-1,draw(e){e.fill(`#111214`),of(e,[e.size.inner,.462,.587,e.end],[[[`red`,`clear`,`amber`],e.up(.53),e.up(1)-.0035],[[`tail`,`reflector`,`tail`],e.up(0)+.0035,e.up(.47)]],.006)}},{on:`light`,end:1,draw(e){e.fill(`#1a1c1e`),e.headlamp(e.size.inner+.004,.6655,e.up(.06),e.up(.94),{radius:.01}),e.cell(.6725,e.end,e.up(.5)+.002,e.up(.97),`amber`,`grid`,.007),e.cell(.6725,e.end,e.up(.03),e.up(.5)-.002,`clear`,`grid`,.007)}}],e36:[{on:`tail`,end:-1,draw(e){e.fill(`#141516`),e.cell(e.size.inner,e.end,.766,.819,`clear`,`grid`,.005),e.cell(e.size.inner,e.end,.712,.765,`tail`,`ribs`,.005),e.cell(e.size.inner,e.end,.66,.711,`tail`,`ribs`,.005)}},{on:`lamp`,end:1,across:[.655,.8],draw(e){e.fill(`amber`),e.cell(e.size.inner,e.end,e.size.low,e.size.high,`amber`,`grid`,.006)}}],r32:[{on:`tail`,end:-1,wrap:!1,draw(e){e.fill(`#2a0606`),e.ring(.428,.7295,.0755,`tail`),e.ring(.654,.7295,.0755,`tail`)}},{on:`light`,end:1,up:[.55,.75],draw(e){e.fill(`#1b1d20`),e.headlamp(e.size.inner,e.size.outer,e.size.low,e.size.high,{bowls:2,radius:.008})}}],e30:[{on:`tail`,end:-1,draw(e){e.fill(`#141516`),of(e,[e.size.inner,.36,.49,.585,.68,e.end],[[[`clear`,`tail`,`reflector`,`tail`,`amber`],.652,.724],[[`clear`,`red`,`reflector`,`red`,`amber`],.574,.645]])}},{on:`light`,end:1,wrap:!1,draw(e){e.fill(`#1a1c1f`),e.headlamp(.343,.476,.529,.663,{round:!0}),e.headlamp(.518,.651,.529,.663,{round:!0}),e.cell(.498,.642,.368,.438,`amber`,`ribs`,.005)}}],fd:[{on:`light`,end:1,up:[.54,.72],draw(e){e.fill(`#1b1d20`),e.headlamp(e.size.inner,e.size.outer,e.size.low,e.size.high,{bowls:2,radius:.01})}}]};function cf(e,t){let n=e.geometry.attributes.position.array,r=e.geometry.index.array,i=[];for(let a of e.groups)if(a.kind===t.on)for(let e=a.start;e<a.start+a.count;e++){let a=r[e]*3,[o,s,c]=[Math.abs(n[a]),n[a+1],n[a+2]];c*t.end<=(t.beyond??0)||t.across&&(o<t.across[0]||o>t.across[1])||t.up&&(s<t.up[0]||s>t.up[1])||i.push(o,s,c)}if(!i.length)return null;let a={inner:1/0,outer:-1/0,corner:0,wrap:0,low:1/0,high:-1/0};for(let e=0;e<i.length;e+=3)a.inner=Math.min(a.inner,i[e]),a.outer=Math.max(a.outer,i[e]),a.low=Math.min(a.low,i[e+1]),a.high=Math.max(a.high,i[e+1]);if(t.wrap===!1)return a;let o=-1/0;for(let e=0;e<i.length;e+=3)i[e]>a.outer-lf&&(o=Math.max(o,i[e+2]*t.end));a.corner=o*t.end;for(let e=0;e<i.length;e+=3)i[e]>a.outer-lf&&(a.wrap=Math.max(a.wrap,(a.corner-i[e+2])*t.end));return a}var lf=.02,uf={value:.4},df={tail:uf,light:{value:.16},signal:{value:.2}},ff=new Set;function pf(e){let t=e?2.4:.4;uf.value=t,Ld.tail.emissiveIntensity=t;for(let e of ff)e.emissiveIntensity=t}var mf=`varying vec3 vFacePos;
varying vec3 vFaceNormal;`,hf=`uniform sampler2D faceMap;
uniform vec4 faceRect[2];
uniform vec4 faceTurn[2];
uniform float faceGlow;
varying vec3 vFacePos;
varying vec3 vFaceNormal;`,gf=`
  int faceK = vFacePos.z > 0.0 ? 0 : 1;
  vec4 faceR = faceRect[faceK];
  vec4 faceT = faceTurn[faceK];
  float faceX = abs(vFacePos.x);
  vec3 faceN = normalize(vFaceNormal);
  bool faceWraps = faceR.y > faceT.x + 0.002;
  float faceU = (faceWraps && abs(faceN.x) > abs(faceN.z) && faceX > faceT.x - ${lf.toFixed(3)}) ? faceT.x + max(0.0, (faceT.y - vFacePos.z) * faceT.z) : faceX;
  vec2 faceUv = vec2((faceU - faceR.x) / max(faceR.y - faceR.x, 1e-4), (vFacePos.y - faceR.z) / max(faceR.w - faceR.z, 1e-4));
  float onFace = step(0.5, abs(faceT.z)) * step(faceT.w, vFacePos.z * faceT.z)
    * step(0.0, faceUv.x) * step(faceUv.x, 1.0) * step(0.0, faceUv.y) * step(faceUv.y, 1.0);
  faceUv = clamp(faceUv, 0.0, 1.0);
  vec2 faceAt = vec2((${tf.toFixed(1)} + faceUv.x * ${496 .toFixed(1)}) / ${$d.toFixed(1)},
    1.0 - (float(faceK * 2) * ${ef.toFixed(1)} + ${nf.toFixed(1)} + (1.0 - faceUv.y) * ${176 .toFixed(1)}) / ${768 .toFixed(1)});
  vec3 faceLit = texture2D(faceMap, faceAt - vec2(0.0, 0.25)).rgb;
  diffuseColor.rgb = mix(diffuseColor.rgb, texture2D(faceMap, faceAt).rgb, onFace);
  // A face drawn on a clear cover is a coloured lens there.
  diffuseColor.a = mix(diffuseColor.a, 1.0, onFace);`;function _f(e,t,n,r){let i=Ld[e],a=i.clone();a.metalness=Math.min(i.metalness,.25),a.roughness=Math.min(i.roughness,.14),e===`tail`&&ff.add(a);let o=n.map(e=>e?new jt(e.inner,e.outer+e.wrap,e.low,e.high):new jt),s=n.map((e,t)=>e?new jt(e.outer,e.corner,r[t].end,r[t].beyond??0):new jt),c={faceMap:{value:t},faceRect:{value:o},faceTurn:{value:s},faceGlow:df[e]??{value:0}};return a.onBeforeCompile=e=>{Object.assign(e.uniforms,c),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${mf}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vFacePos = position;
vFaceNormal = normal;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\n${hf}`).replace(`#include <map_fragment>`,`#include <map_fragment>\n${gf}`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
  totalEmissiveRadiance = mix(totalEmissiveRadiance, faceLit * faceGlow, onFace);`)},a.customProgramCacheKey=()=>`car-lamp-face`,a}var vf=null;function yf(e,t){if(vf?.id===e)return vf.finishes;for(let e of Object.values(vf?.finishes??{}))ff.delete(e),e.dispose();vf?.atlases.forEach(e=>e.dispose());let n={},r=[],i=new Map;for(let t of sf[e]??[])i.set(t.on,[...i.get(t.on)??[],t]);for(let[e,a]of i){let i=document.createElement(`canvas`);i.width=$d,i.height=768;let o=i.getContext(`2d`);o.fillStyle=`#000`,o.fillRect(0,0,$d,768);let s=[],c=[1,-1].map((e,n)=>{let r=a.find(t=>t.end===e);if(!r)return null;let i=cf(t,r);return i?(s[n]=r,r.draw(new rf(i,o,n*2*ef)),i):null});if(!c.some(Boolean))continue;let l=new li(i);l.colorSpace=ze,l.anisotropy=4,r.push(l),n[e]=_f(e,l,c,s)}return vf={id:e,finishes:n,atlases:r},n}var bf=Uint8Array,xf=Uint16Array,Sf=Int32Array,Cf=new bf([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),wf=new bf([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Tf=new bf([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Ef=function(e,t){for(var n=new xf(31),r=0;r<31;++r)n[r]=t+=1<<e[r-1];for(var i=new Sf(n[30]),r=1;r<30;++r)for(var a=n[r];a<n[r+1];++a)i[a]=a-n[r]<<5|r;return{b:n,r:i}},Df=Ef(Cf,2),Of=Df.b,kf=Df.r;Of[28]=258,kf[258]=28;var Af=Ef(wf,0),jf=Af.b;Af.r;for(var Mf=new xf(32768),Nf=0;Nf<32768;++Nf){var Pf=(Nf&43690)>>1|(Nf&21845)<<1;Pf=(Pf&52428)>>2|(Pf&13107)<<2,Pf=(Pf&61680)>>4|(Pf&3855)<<4,Mf[Nf]=((Pf&65280)>>8|(Pf&255)<<8)>>1}for(var Ff=(function(e,t,n){for(var r=e.length,i=0,a=new xf(t);i<r;++i)e[i]&&++a[e[i]-1];var o=new xf(t);for(i=1;i<t;++i)o[i]=o[i-1]+a[i-1]<<1;var s;if(n){s=new xf(1<<t);var c=15-t;for(i=0;i<r;++i)if(e[i])for(var l=i<<4|e[i],u=t-e[i],d=o[e[i]-1]++<<u,f=d|(1<<u)-1;d<=f;++d)s[Mf[d]>>c]=l}else for(s=new xf(r),i=0;i<r;++i)e[i]&&(s[i]=Mf[o[e[i]-1]++]>>15-e[i]);return s}),If=new bf(288),Nf=0;Nf<144;++Nf)If[Nf]=8;for(var Nf=144;Nf<256;++Nf)If[Nf]=9;for(var Nf=256;Nf<280;++Nf)If[Nf]=7;for(var Nf=280;Nf<288;++Nf)If[Nf]=8;for(var Lf=new bf(32),Nf=0;Nf<32;++Nf)Lf[Nf]=5;var Rf=Ff(If,9,1),zf=Ff(Lf,5,1),Bf=function(e){for(var t=e[0],n=1;n<e.length;++n)e[n]>t&&(t=e[n]);return t},Vf=function(e,t,n){var r=t/8|0;return(e[r]|e[r+1]<<8)>>(t&7)&n},Hf=function(e,t){var n=t/8|0;return(e[n]|e[n+1]<<8|e[n+2]<<16)>>(t&7)},Uf=function(e){return(e+7)/8|0},Wf=function(e,t,n){return(t==null||t<0)&&(t=0),(n==null||n>e.length)&&(n=e.length),new bf(e.subarray(t,n))},Gf=[`unexpected EOF`,`invalid block type`,`invalid length/literal`,`invalid distance`,`stream finished`,`no stream handler`,,`no callback`,`invalid UTF-8 data`,`extra field too long`,`date not in range 1980-2099`,`filename too long`,`stream finishing`,`invalid zip data`],Kf=function(e,t,n){var r=Error(t||Gf[e]);if(r.code=e,Error.captureStackTrace&&Error.captureStackTrace(r,Kf),!n)throw r;return r},qf=function(e,t,n,r){var i=e.length,a=r?r.length:0;if(!i||t.f&&!t.l)return n||new bf(0);var o=!n,s=o||t.i!=2,c=t.i;o&&(n=new bf(i*3));var l=function(e){var t=n.length;if(e>t){var r=new bf(Math.max(t*2,e));r.set(n),n=r}},u=t.f||0,d=t.p||0,f=t.b||0,p=t.l,m=t.d,h=t.m,g=t.n,_=i*8;do{if(!p){u=Vf(e,d,1);var v=Vf(e,d+1,3);if(d+=3,!v){var y=Uf(d)+4,b=e[y-4]|e[y-3]<<8,x=y+b;if(x>i){c&&Kf(0);break}s&&l(f+b),n.set(e.subarray(y,x),f),t.b=f+=b,t.p=d=x*8,t.f=u;continue}if(v==1)p=Rf,m=zf,h=9,g=5;else if(v==2){var S=Vf(e,d,31)+257,C=Vf(e,d+10,15)+4,w=S+Vf(e,d+5,31)+1;d+=14;for(var T=new bf(w),E=new bf(19),D=0;D<C;++D)E[Tf[D]]=Vf(e,d+D*3,7);d+=C*3;for(var O=Bf(E),ee=(1<<O)-1,k=Ff(E,O,1),D=0;D<w;){var te=k[Vf(e,d,ee)];d+=te&15;var y=te>>4;if(y<16)T[D++]=y;else{var ne=0,A=0;for(y==16?(A=3+Vf(e,d,3),d+=2,ne=T[D-1]):y==17?(A=3+Vf(e,d,7),d+=3):y==18&&(A=11+Vf(e,d,127),d+=7);A--;)T[D++]=ne}}var j=T.subarray(0,S),M=T.subarray(S);h=Bf(j),g=Bf(M),p=Ff(j,h,1),m=Ff(M,g,1)}else Kf(1);if(d>_){c&&Kf(0);break}}s&&l(f+131072);for(var N=(1<<h)-1,re=(1<<g)-1,ie=d;;ie=d){var ne=p[Hf(e,d)&N],ae=ne>>4;if(d+=ne&15,d>_){c&&Kf(0);break}if(ne||Kf(2),ae<256)n[f++]=ae;else if(ae==256){ie=d,p=null;break}else{var oe=ae-254;if(ae>264){var D=ae-257,se=Cf[D];oe=Vf(e,d,(1<<se)-1)+Of[D],d+=se}var ce=m[Hf(e,d)&re],le=ce>>4;ce||Kf(3),d+=ce&15;var M=jf[le];if(le>3){var se=wf[le];M+=Hf(e,d)&(1<<se)-1,d+=se}if(d>_){c&&Kf(0);break}s&&l(f+131072);var P=f+oe;if(f<M){var ue=a-M,de=Math.min(M,P);for(ue+f<0&&Kf(3);f<de;++f)n[f]=r[ue+f]}for(;f<P;++f)n[f]=n[f-M]}}t.l=p,t.p=ie,t.b=f,t.f=u,p&&(u=1,t.m=h,t.d=m,t.n=g)}while(!u);return f!=n.length&&o?Wf(n,0,f):n.subarray(0,f)},Jf=new bf(0),Yf=function(e,t){return((e[0]&15)!=8||e[0]>>4>7||(e[0]<<8|e[1])%31)&&Kf(6,`invalid zlib data`),(e[1]>>5&1)==+!t&&Kf(6,`invalid zlib data: `+(e[1]&32?`need`:`unexpected`)+` dictionary`),(e[1]>>3&4)+2};function Xf(e,t){return qf(e.subarray(Yf(e,t&&t.dictionary),-4),{i:2},t&&t.out,t&&t.dictionary)}var Zf=typeof TextDecoder<`u`&&new TextDecoder;try{Zf.decode(Jf,{stream:!0})}catch{}function Qf(e,t){if(String.fromCharCode(...e.subarray(0,4))!==`DRFT`||e[4]!==2)throw Error(`${t}.car is not a car file`);let n=Xf(e.subarray(8)),r=new DataView(n.buffer,n.byteOffset,4).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(n.subarray(4,4+r))),a=4+r+(4-r%4)%4,o=(e,t)=>n.slice(a+e,a+e+t).buffer,s=new Map;for(let e of i.meshes){let t=new Uint16Array(o(e.positions,e.vertices*6)),n=new Int8Array(o(e.normals,e.vertices*3)),r=new Float32Array(e.vertices*3),i=new Float32Array(e.vertices*3);for(let a=0;a<r.length;a++){let o=a%3;r[a]=e.min[o]+t[a]/65535*e.size[o],i[a]=n[a]/127}let a=e.wide?new Uint32Array(o(e.indices,e.indexCount*4)):new Uint16Array(o(e.indices,e.indexCount*2)),c=new mr;c.setAttribute(`position`,new $n(r,3)),c.setAttribute(`normal`,new $n(i,3)),c.setIndex(new $n(a,1)),e.groups.forEach((e,t)=>c.addGroup(e.start,e.count,t)),c.computeBoundingSphere(),s.set(e.name,{geometry:c,groups:e.groups,origin:e.origin})}let c=[0,1,2,3].map(e=>s.get(`wheel`+e));if(!s.get(`body`)||c.some(e=>!e))throw Error(`${t}.car is missing parts`);return{length:i.length,width:i.width,height:i.height,front:i.front,rear:i.rear,wheels:i.wheels,rightHand:!!i.rightHand,body:s.get(`body`),interior:s.get(`interior`)??null,steer:s.get(`steer`)??null,wheelMeshes:c,hubs:[0,1,2,3].map(e=>s.get(`hub`+e)??null)}}async function $f(e,t){let n=await fetch(e);if(!n.ok)throw Error(`${t}.car did not load (${n.status})`);return Qf(new Uint8Array(await n.arrayBuffer()),t)}var ep=[[`stock`,`Stock`],[`drift`,`Drift`]],tp=`"Saira Semi Condensed", "Arial Narrow", "Helvetica Neue", Arial, sans-serif`,np=[`SIDEWAYS`,`CLUTCH KICK`,`FULL LOCK`,`TANDEM`,`TYRE SMOKE`,`LOCK TO LOCK`,`DRIFTING`],rp={r32:{rim:[10119733,.3,.36],wheel:`spoke6`,cage:15909424,banner:`DRIFTING`,number:`32`,wing:null,camber:[-6,-1.5],livery(e){let t=e.contrast(),n=e.pickAccent([`#f2c230`,`#2fd8ff`,`#ff5a2a`]);e.top(e=>{e.stripe(-.27,-.08,t),e.stripe(.08,.27,t)}),e.sides(r=>{r.poly(t,[[e.box.front+.2,.34],[e.box.front+.2,.44],[e.box.rear-.2,.44],[e.box.rear-.2,.34]]),r.poly(n,[[e.box.front+.2,.3],[e.box.front+.2,.33],[e.box.rear-.2,.33],[e.box.rear-.2,.3]]),r.number(this.number,e.door(),.67,.32,t,n)})}},e30:{rim:[12097087,.35,.32],wheel:`mesh`,cage:15234604,banner:`SIDEWAYS`,number:`30`,wing:null,camber:[-6,-1.5],livery(e){let t=[`#f2a23a`,`#d6342b`,`#5a2d82`];e.sides(n=>{t.forEach((t,r)=>{let i=.6-r*.07;n.poly(t,[[e.box.front+.2,i],[e.box.front+.2,i-.05],[e.box.rearAxle+.25,i-.05],[e.box.rearAxle-.1,i+.12],[e.box.rear-.2,i+.12],[e.box.rear-.2,i+.17],[e.box.rearAxle-.08,i+.17],[e.box.rearAxle+.27,i]])}),n.roundel(this.number,e.door(),e.box.beltline-.36,.15,e.contrast(),e.ink())}),e.top(e=>t.forEach((t,n)=>e.stripe(.12+n*.08,.17+n*.08,t)))}},"180sx":{rim:[15263970,.1,.45],wheel:`spoke5`,cage:3135743,banner:`DRIFTING`,number:`18`,wing:{posts:.2,chord:.26,span:.86,plates:!0},camber:[-6.5,-1.5],livery(e){let{frontAxle:t,rear:n,beltline:r}=e.box,i=e.pickAccent([`#2fd8ff`,`#ff2f92`,`#c6ff2e`]);e.sides(a=>{a.poly(i,[[t-.2,.3],[t-.45,.42],[n-.2,r],[n-.2,r-.16]]),a.poly(e.contrast(),[[t-.5,.45],[t-.58,.49],[n-.2,r+.07],[n-.2,r+.02]]),a.number(this.number,e.door(),r-.22,.24,e.contrast(),i)}),e.top(e=>e.stripe(-.22,.22,i))}},fd:{rim:[1381912,.3,.4],wheel:`split10`,cage:13041454,banner:`SIDEWAYS`,number:`99`,wing:null,camber:[-6.5,-1.5],livery(e){let{frontAxle:t,rearAxle:n,rear:r,beltline:i}=e.box,a=e.pickAccent([`#c6ff2e`,`#ff2f92`,`#2fd8ff`]);e.sides(o=>{o.poly(a,[[t-.3,.28],[t-.65,.5],[n-.1,i-.05],[r-.2,i-.05],[r-.2,i-.2],[n+.2,.4]]),o.poly(e.contrast(),[[t-.68,.52],[t-.74,.56],[n-.12,i],[n-.08,i-.03]]),o.block(`No.`+this.number,n+.1,.3,.32,.08,a,`#111`)})}},e36:{rim:[10119733,.3,.36],wheel:`spoke5`,cage:16734762,banner:`DRIFTING`,number:`36`,wing:null,camber:[-6.5,-1.5],livery(e){let{rear:t,height:n}=e.box,r=e.base.getHSL({h:0,s:0,l:0}).l<.25?`#d9d8d2`:`#16171a`,i=e.pickAccent([`#ff5a2a`,`#f2c230`,`#2fd8ff`]),a=e.door();e.sides(o=>{o.poly(r,[[a+.2,-.1],[a-.35,n+.1],[t-.2,n+.1],[t-.2,-.1]]),o.poly(i,[[a+.26,-.1],[a+.2,-.1],[a-.35,n+.1],[a-.29,n+.1]]),o.roundel(this.number,a+.45,e.box.beltline-.25,.12,e.contrast(),e.ink())})}},v240:{rim:[15263970,.1,.45],wheel:`spoke8`,cage:15909424,banner:`DRIFTING`,number:`240`,wing:null,camber:[-6,-2],livery(e){let{front:t,rear:n,beltline:r}=e.box,i=e.pickAccent([`#f2c230`,`#2f5f9e`,`#d23a2f`]);e.sides(a=>{a.poly(i,[[t+.2,r-.12],[t+.2,r-.05],[n-.2,r-.05],[n-.2,r-.12]]),a.number(this.number,e.door(),r-.4,.24,e.contrast(),i)})}}},ip=e=>rp[e]??rp.r32,ap=1024,op=320,sp=384,cp=1024;function lp(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,[n,n.getContext(`2d`)]}function up(e){let t=new li(e);return t.colorSpace=ze,t.anisotropy=4,t}function dp(e,t,n){let r=ip(e),i=new U(t),a=n.front-n.rear,o=n.halfWidth*2,s=[],c=[],l=e=>.2126*e.r+.7152*e.g+.0722*e.b,u={box:n,base:i,contrast:()=>l(i)>.35?`#111214`:`#f2f1ec`,ink:()=>l(i)>.35?`#f2f1ec`:`#111214`,pickAccent(e){return e.find(e=>{let t=new U(e);return Math.abs(t.r-i.r)+Math.abs(t.g-i.g)+Math.abs(t.b-i.b)>.9})??e[0]},door:()=>n.frontAxle-(n.frontAxle-n.rearAxle)*.42,sides:e=>void s.push(e),top:e=>void c.push(e)};r.livery.call(r,u);let d=np.slice(r.number.length%3).concat(np);s.push(e=>{let t=n.frontAxle-n.wheelRadius-.24,r=n.rearAxle+n.wheelRadius+.24,i=n.beltline-.17;e.block(d[0],t,i,.34,.065,u.contrast(),u.ink()),e.block(d[1],t,i-.085,.3,.055,u.ink(),u.contrast()),e.block(d[2],r,i-.04,.3,.055,u.contrast(),u.ink())});let f=ap/a,p=op/n.height,m=e=>{let[t,r]=lp(ap,op),i=(t,r)=>[e?(n.front-t)*f:(t-n.rear)*f,op-r*p],a=(e,t,n,a,o,s)=>{let[c,l]=i(t,n);r.save(),r.setTransform(f*a/100,0,0,p*a/100,c,l),r.font=`italic 700 100px ${tp}`,r.textAlign=`center`,r.textBaseline=`middle`,s&&(r.lineWidth=9,r.strokeStyle=s,r.strokeText(e,0,4)),r.fillStyle=o,r.fillText(e,0,4),r.restore()},o={poly(e,t){r.fillStyle=e,r.beginPath(),t.forEach(([e,t],n)=>n?r.lineTo(...i(e,t)):r.moveTo(...i(e,t))),r.closePath(),r.fill()},roundel(e,t,n,o,s,c){let[l,u]=i(t,n);r.fillStyle=s,r.beginPath(),r.ellipse(l,u,o*f,o*p,0,0,Math.PI*2),r.fill(),a(e,t,n,o*1.15,c)},block(t,n,o,s,c,l,u){let[d,m]=i(n+(e?s/2:-s/2),o+c/2);r.fillStyle=l,r.fillRect(d,m,s*f,c*p),a(t,n,o,c*.78,u)},number(e,t,n,r,i,o){a(e,t,n,r,i,o)}};for(let e of s)e(o);return up(t)},[h,g]=lp(sp,cp),_={stripe(e,t,r){g.fillStyle=r;let i=(e+n.halfWidth)/o*sp,a=(t+n.halfWidth)/o*sp;g.fillRect(Math.min(i,a),0,Math.abs(a-i),cp)}};for(let e of c)e(_);let[v,y]=lp(512,64);y.fillStyle=`#0d0e10`,y.fillRect(0,0,512,64),y.font=`italic 700 46px ${tp}`,y.textAlign=`center`,y.textBaseline=`middle`,y.fillStyle=`#f2f1ec`,y.fillText(r.banner,256,35,470);let b=[m(!1),m(!0),up(h),up(v)];return{sideA:b[0],sideB:b[1],top:b[2],banner:b[3],dispose:()=>b.forEach(e=>e.dispose())}}var fp=`
uniform sampler2D liverySideA;
uniform sampler2D liverySideB;
uniform sampler2D liveryTop;
uniform vec4 liveryBox; // rear, front, half width, height
uniform float liveryOn;
varying vec3 vCarPos;
varying vec3 vCarNormal;
vec4 liveryAt() {
  if (liveryOn < 0.5) return vec4(0.0);
  vec3 n = normalize(vCarNormal);
  float len = liveryBox.y - liveryBox.x;
  float along = (vCarPos.z - liveryBox.x) / len;
  float up = vCarPos.y / liveryBox.w;
  vec4 s = n.x < 0.0 ? texture2D(liverySideA, vec2(along, up)) : texture2D(liverySideB, vec2(1.0 - along, up));
  vec4 t = texture2D(liveryTop, vec2(vCarPos.x / (2.0 * liveryBox.z) + 0.5, along));
  float sideWeight = smoothstep(0.3, 0.6, abs(n.x));
  float topWeight = smoothstep(0.35, 0.7, n.y);
  vec4 c = vec4(s.rgb, s.a * sideWeight);
  c.rgb = mix(c.rgb, t.rgb, t.a * topWeight);
  c.a = max(c.a, t.a * topWeight);
  return c;
}
`,pp=`
  vCarPos = position;
  vCarNormal = normal;
`;function mp(e,t){return{liverySideA:{value:e?.sideA??null},liverySideB:{value:e?.sideB??null},liveryTop:{value:e?.top??null},liveryBox:{value:[t.rear,t.front,t.halfWidth,t.height]},liveryOn:{value:+!!e}}}var hp=`
  if (!gl_FrontFacing) diffuseColor.rgb = vec3(0.045, 0.046, 0.05);
`,gp=`
  if (!gl_FrontFacing) {
    material.roughness = 1.0;
    material.specularColor = vec3(0.0);
    material.specularColorBlended = vec3(0.0);
    material.specularF90 = 0.0;
    #ifdef USE_CLEARCOAT
      material.clearcoat = 0.0;
    #endif
  }
`;function _p(e,t,n,r){let i=new $a({color:e,roughness:t?.38:.5,metalness:t?.55:0,clearcoat:1,clearcoatRoughness:.06,envMap:Pd,envMapIntensity:.8,side:2}),a=mp(n,r);return i.onBeforeCompile=e=>{Object.assign(e.uniforms,a),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vCarPos;
varying vec3 vCarNormal;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>\n${pp}`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\n${fp}`).replace(`#include <color_fragment>`,`#include <color_fragment>
  vec4 livery = liveryAt();
  diffuseColor.rgb = mix(diffuseColor.rgb, livery.rgb, livery.a);
  ${hp}`).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>\n${gp}`)},i.customProgramCacheKey=()=>`drift-body-paint`,i}function vp(e,t,n,r){let i=e.clone(),a={bannerMap:{value:t},bannerBox:{value:[n,r]}};return i.onBeforeCompile=e=>{Object.assign(e.uniforms,a),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vCarPos;
varying vec3 vCarNormal;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>\n${pp}`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D bannerMap;
uniform vec2 bannerBox;
varying vec3 vCarPos;
varying vec3 vCarNormal;`).replace(`#include <color_fragment>`,`#include <color_fragment>
  float bannerDepth = bannerBox.y - vCarPos.y;
  if (normalize(vCarNormal).z > 0.25 && bannerDepth < 0.06 && bannerDepth > -0.05) {
    vec4 ink = texture2D(bannerMap, vec2(vCarPos.x / (2.0 * bannerBox.x) + 0.5, 1.0 - max(bannerDepth, 0.0) / 0.06));
    diffuseColor = gl_FrontFacing ? vec4(ink.rgb, 1.0) : vec4(ink.rgb * 0.3, 0.62);
  }`)},i.customProgramCacheKey=()=>`drift-banner-glass`,i}var yp=(e,t)=>{let n=-1/0;for(let r=0;r<e.length;r+=3)t(e[r],e[r+1],e[r+2])&&e[r+1]>n&&(n=e[r+1]);return n};function bp(e,t,n){return yp(e,(e,r,i)=>Math.abs(i-t)<.06&&Math.abs(e)<n*.55)}function xp(e,t){let n=new Ji;e.forEach(([e,t],r)=>r?n.lineTo(-e,t):n.moveTo(-e,t)),n.closePath();let r=new Ma(n,{depth:t,bevelEnabled:!1,curveSegments:1});return r.rotateY(Math.PI/2),r.translate(-t/2,0,0),r}function Sp(e,t){let n=new Ji,r=[],i=[];for(let n=0;n<=14;n++){let a=n/14,o=5*t*(.2969*Math.sqrt(a)-.126*a-.3516*a*a+.2843*a**3-.1036*a**4),s=-.06*Math.sin(Math.PI*a)*.5;r.push([a*e,(s+o)*e]),i.push([a*e,(s-o)*e])}return n.moveTo(...r[0]),r.slice(1).forEach(e=>n.lineTo(...e)),i.reverse().forEach(e=>n.lineTo(...e)),n.closePath(),n}function Cp(e,t,n,r){let i=ip(e),a=new dn;if(i.wing){let{posts:e,chord:o,span:s,plates:c}=i.wing,l=n.rear+.22,u=bp(t,l,n.halfWidth);if(Number.isFinite(u)){let t=n.halfWidth*2*s,i=new Ma(Sp(o,.12),{depth:t,bevelEnabled:!1,curveSegments:1});i.rotateY(Math.PI/2),i.translate(-t/2,0,0);let d=new Rr(i,r.carbon);d.rotation.x=.14,d.position.set(0,u+e,l+o*.55),a.add(d);let f=new Rr(new pi(t,.016,.004),r.carbon);if(f.position.set(0,o*.04,-o+.002),d.add(f),e>.08)for(let t of[-.42,.42]){let i=new Rr(xp([[.09,0],[-.1,0],[-.05,e+.01],[.05,e+.01]],.01),r.carbon);i.position.set(t*n.halfWidth*1.25,u,l+.05),a.add(i)}else{let n=new Rr(new pi(t*.96,e+.02,.05),r.carbon);n.position.set(0,u+e/2,l+.06),a.add(n)}if(c){let e=[[.04,-.03],[.03,.035],[-o*.55,.06],[-o-.03,.07],[-o-.045,-.02],[-o*.7,-.09],[-.02,-.07]];for(let n of[-1,1]){let i=new Rr(xp(e,.006),r.carbon);i.position.x=n*t/2,d.add(i)}}}}let o=1/0;for(let e=0;e<t.length;e+=3)t[e+2]>n.front-.45&&Math.abs(t[e])<n.halfWidth*.8&&(o=Math.min(o,t[e+1]));if(Number.isFinite(o)){let e=[];for(let r=0;r<17;r++){let i=(r/16-.5)*2*n.halfWidth*.9,a=-1/0;for(let e=0;e<t.length;e+=3)Math.abs(t[e]-i)<.06&&t[e+1]<o+.1&&t[e+2]>n.front-.6&&(a=Math.max(a,t[e+2]));Number.isFinite(a)&&e.push([i,a])}if(e.length>4){let t=new Ji;e.forEach(([e,n],r)=>r?t.lineTo(e,n+.05):t.moveTo(e,n+.05));for(let n=e.length-1;n>=0;n--)t.lineTo(e[n][0],e[n][1]-.22);t.closePath();let i=new Ma(t,{depth:.014,bevelEnabled:!1,curveSegments:1});i.rotateX(Math.PI/2);let s=new Rr(i,r.carbon);s.position.y=o+.012,a.add(s);let c=new Rr(new pi(.035,.012,.13),r.red);c.position.set(-n.halfWidth*.42,o+.05,e[Math.floor(e.length*.29)][1]+.02),c.rotation.x=.5,a.add(c)}}let s=1/0;for(let e=0;e<t.length;e+=3)t[e+2]<n.rear+.4&&Math.abs(t[e])<n.halfWidth*.8&&(s=Math.min(s,t[e+1]));if(Number.isFinite(s)){let e=new Rr(new pi(.035,.012,.13),r.red);e.position.set(n.halfWidth*.38,s+.06,n.rear+.02),e.rotation.x=-.5,a.add(e)}return a}function wp(e){let t=ip(e),[n,r,i]=t.rim;return{rim:new Qa({color:n,metalness:r,roughness:i,envMap:Pd}),cage:new Qa({color:t.cage,roughness:.3,metalness:.2,envMap:Pd})}}function Tp(e,t,n){let[r,i]=ip(e).camber;return q(-(t<2?r:i),0,12)*(Math.PI/180)*Math.sign(n||1)}var Ep={spoke5:[.03,.018],spoke6:[.045,.022],spoke8:[.05,.026],split10:[.065,.03],mesh:[.07,.034]},Dp=(e,t,n)=>[n,e*Math.cos(t),e*Math.sin(t)];function Op(e,t,[n,r,i,a],[o,s,c,l],u){let d=(e,t,n,r,i)=>{let[a,o]=[Math.cos(t),Math.sin(t)];return[n+i,e*a-r*o,e*o+r*a]},f=e=>[d(n,r,i,-a/2,e),d(n,r,i,a/2,e),d(o,s,c,l/2,e),d(o,s,c,-l/2,e)];e.hexa(t,[...f(-u/2),...f(u/2)])}function kp(e,t,n,r){let i=new Pu,a=t/2,o=Math.min(.105,Math.max(.075,t*.4)),s=e-o,c=a*1.04,[l,u]=Ep[n],d=c-l,f=s-u,p=n===`split10`||n===`mesh`?`chrome`:`rim`;i.lathe(`tyre`,[[s+.008,-c+.006],[s+o*.35,-a-.003],[s+o*.7,-a+.001],[e-.014,-a+.008],[e-.004,-a+.02],[e,-a+.035],[e,a-.035],[e-.004,a-.02],[e-.014,a-.008],[s+o*.7,a-.001],[s+o*.35,a+.003],[s+.008,c-.006]],[s+o*.5,0],56);let m=[[s+.012,-c],[s+.012,-c+.006],[s-.002,-c+.01],[s-.006,-c+.03],[s-.006,d-.012],[f,d-.012]];i.lathe(`metal`,m,[s+.03,-c+.02],48);let h=[[s-.006,c-.014],[s+.002,c-.004],[s+.012,c],[s+.012,c+.004],[s+.004,c+.008],[f,c+.008],[f-.003,c+.004],[f-.005,d]];i.lathe(p,h,[s-.03,c-.04],48);let g=.082;i.lathe(`rim`,[[g,d-.02],[g,d+.008],[.07,d+.016],[.034,d+.018]],[0,d-.01],32),i.lathe(`trim`,[[.034,d+.018],[.03,d+.026],[.012,d+.03],[5e-4,d+.03]],[0,d],24);for(let e=0;e<5;e++){let t=e/5*Math.PI*2+.3;i.tube(`chrome`,Dp(.057,t,d+.014),Dp(.057,t,d+.03),.0095,6)}let _=.07200000000000001,v=f+.003,y=d+.006,b=d-.004,x=d-.002,S=(_+v)/2,C=(e,t,n,r,a)=>{let o=(e+t)/2;Op(i,`rim`,[_,e,y,n],[S,o,b,(n+r)/2],a),Op(i,`rim`,[S,o,b,(n+r)/2],[v,t,x,r],a)},w=Math.PI*2;if(n===`spoke5`||n===`spoke6`||n===`spoke8`){let e=Number(n.slice(5)),[t,r]=e===5?[.05,.034]:e===6?[.04,.03]:[.03,.024];for(let n=0;n<e;n++)C(n/e*w,n/e*w,t,r,.022)}else if(n===`split10`)for(let e=0;e<5;e++){let t=e/5*w;C(t,t-.13,.022,.016,.018),C(t,t+.13,.022,.016,.018)}else{for(let e=0;e<10;e++){let t=e/10*w;C(t,t+.42,.012,.01,.014),C(t,t-.42,.012,.01,.014)}i.lathe(`rim`,[[.084,y+.004],[.084,y-.01],[.068,y-.01],[.068,y+.004]],[.07600000000000001,y],40)}let T=new Pu,E=Math.min(s-.03,.172),[D,O]=[d-.07,d-.042];T.lathe(`disc`,[[E*.56,D],[E,D],[E,O],[E*.56,O]],[E*.8,(D+O)/2],40),T.lathe(`metal`,[[E*.56,O],[E*.56,d-.026],[.07,d-.022],[.07,d-.03]],[E*.4,d-.04],32);for(let e=0;e<6;e++){let[t,n]=[Math.PI*(-.65+e/6*.35),Math.PI*(-.65+(e+1)/6*.35)],r=(e,t,n)=>Dp(t,e,n),[i,a,o,s]=[E-.05,E+.012,D-.022,O+.018];T.hexa(`caliper`,[r(t,i,o),r(n,i,o),r(n,a,o),r(t,a,o),r(t,i,s),r(n,i,s),r(n,a,s),r(t,a,s)])}return r>0?{wheel:i.pack(),brake:T.pack()}:{wheel:i.mirrored().pack(),brake:T.mirrored().pack()}}var Ap=new URL(`e30-CvrR7Naa.car.bin`,import.meta.url).href,jp=new URL(`e36-DcldGxwn.car.bin`,import.meta.url).href,Mp=new URL(`fd-DREsap4m.car.bin`,import.meta.url).href,Np=new URL(`r32-BNS8kSH3.car.bin`,import.meta.url).href,Pp=new URL(`v240-Bt5nBXVu.car.bin`,import.meta.url).href,Fp=Object.assign({"./assets/cars/e30.car":Ap,"./assets/cars/e36.car":jp,"./assets/cars/fd.car":Mp,"./assets/cars/r32.car":Np,"./assets/cars/v240.car":Pp}),Ip=e=>Fp[`./assets/cars/${e}.car`]??null,Lp=[{id:`180sx`,name:`180SX`,blurb:`A turbo straight-six swapped in: more weight on the nose, more pull everywhere.`,model:Ip(`180sx`),m:1300,frontShare:.56,H:.48,dragArea:.6,gears:[3.214,1.925,1.302,1,.752],final:4.083,rev:3.369,redline:7800,torque:[[1e3,170],[2e3,260],[3e3,390],[4e3,465],[5e3,480],[6e3,455],[7e3,405],[7500,360],[7800,320]],turbo:!0,power:`400 hp`,credit:{title:`Nissan 240SX`,author:`InstaSky`,url:`https://sketchfab.com/3d-models/nissan-240sx-8c653e23d1d74a5991c947e8a57887a3`,licence:`CC BY 4.0`}},{id:`r32`,name:`R32`,blurb:`Big twin-turbo six, converted to rear drive like most drift R32s.`,model:Ip(`r32`),m:1420,frontShare:.57,H:.5,dragArea:.74,gears:[3.214,1.925,1.302,1,.752],final:4.111,rev:3.369,redline:8e3,torque:[[1e3,200],[2e3,330],[3e3,480],[4e3,560],[4500,570],[5500,560],[7e3,502],[7800,440]],turbo:!0,power:`500 hp`,credit:{title:`Nissan Skyline R32 GTR`,author:`Blue3D (Blueberry12)`,url:`https://sketchfab.com/3d-models/nissan-skyline-r32-gtr-e2a16f567a7e4d0ab99c0bd6460ba396`,licence:`CC BY 4.0`}},{id:`fd`,name:`FD`,blurb:`Twin-rotor on a big single turbo: little low down, then a scream to 9,000.`,model:Ip(`fd`),m:1300,frontShare:.5,H:.45,dragArea:.57,gears:[3.483,2.015,1.391,1,.762],final:4.1,rev:3.288,redline:9e3,torque:[[1e3,120],[2e3,190],[3e3,300],[4e3,400],[5e3,455],[6e3,470],[7e3,455],[8e3,400],[8800,350],[9200,310]],turbo:!0,power:`450 hp`,credit:{title:`Mazda RX-7`,author:`Jiaxing (saitoyang)`,url:`https://sketchfab.com/3d-models/mazda-rx-7-600f981cd5974bf5be71b488c3cacc43`,licence:`CC BY 4.0`}},{id:`e30`,name:`E30`,blurb:`Revvy straight-six swap, no turbo: keep it near the limiter.`,model:Ip(`e30`),m:1280,frontShare:.51,H:.48,dragArea:.61,gears:[3.83,2.2,1.4,1,.81],final:3.91,rev:3.46,redline:8e3,torque:[[1e3,170],[2e3,250],[3e3,300],[4e3,340],[4900,365],[6e3,355],[7e3,335],[7900,308],[8200,280]],turbo:!1,power:`340 hp`,credit:{title:`[FREE] BMW M3 E30`,author:`Martin Trafas (Bexxie)`,url:`https://sketchfab.com/3d-models/free-bmw-m3-e30-ac3c7013434e403e8faff87948caf422`,licence:`CC BY 4.0`}},{id:`e36`,name:`E36`,blurb:`Turbo straight-six in a long, stable chassis: it holds a slide at big angles.`,model:Ip(`e36`),m:1420,frontShare:.52,H:.5,dragArea:.62,gears:[4.2,2.49,1.66,1.24,1],final:3.45,rev:3.85,redline:7200,torque:[[1e3,180],[2e3,280],[3e3,430],[3500,510],[4500,560],[5500,545],[6500,495],[7e3,440],[7300,400]],turbo:!0,power:`450 hp`,credit:{title:`BMW E36 M3`,author:`Martin Trafas (Bexxie)`,url:`https://sketchfab.com/3d-models/bmw-e36-m3-762b90efd3dc413cb61c3e3c8097b8ac`,licence:`CC BY 4.0`}},{id:`v240`,name:`240`,blurb:`The brick: a boxy saloon on a big turbo, long in the nose and happy sideways. Grassroots drifting in one car.`,model:Ip(`v240`),m:1330,frontShare:.53,H:.52,dragArea:.88,gears:[3.54,2.05,1.38,1,.81],final:3.73,rev:3.68,redline:6800,torque:[[1e3,170],[2e3,260],[3e3,380],[3500,440],[4500,470],[5500,450],[6200,400],[6800,350]],turbo:!0,power:`350 hp`,credit:{title:`Volvo 240 styled sedan car downloadable`,author:`Libau Media (robinmikart)`,url:`https://sketchfab.com/3d-models/volvo-240-styled-sedan-car-downloadable-66697669831b47cea7874fc8c4544e74`,licence:`CC BY 4.0`}}].filter(e=>e.model),Rp=Lp.find(e=>e.id===`r32`)??Lp[0],zp=e=>Lp.find(t=>t.id===e)??Rp,Bp={frontAxle:1.3075,rearAxle:-1.3075,halfTrack:.7578,RW:.3301,width:1.868,nose:2.252,tail:-2.272,length:4.525},Vp=[[463.2,1070.6,53.1],[477.4,1096.5,53.1],[491.2,1122.5,53.1],[504.7,1148.8,53.1],[517.7,1175.3,53.1],[530.8,1201.7,53.1],[544.2,1228,53.1],[558.1,1254.1,53.1],[575,1278.2,53.1],[599.1,1294.8,53.1],[627.9,1299.5,53.1],[655.4,1289.7,53.1],[671.6,1265.7,53.1],[673.3,1236.4,53.1],[663,1209,53.1],[645.4,1185.3,53.1],[626.5,1162.6,53.1],[607.7,1139.9,53.1],[589.3,1116.8,53.1],[572.8,1092.4,53.1],[558.7,1066.5,53.1],[548,1039,53.1],[539.6,1010.7,53.1],[532.7,982,53.1],[525.7,953.4,53.1],[515.8,925.6,53.1],[502.4,899.3,53.1],[488.7,873.2,53.1],[477.9,845.8,53.1],[472.6,816.8,53.1],[475.5,787.6,53.1],[483.8,759.3,53.1],[494,731.6,53.1],[503.8,703.7,53.1],[511.4,675.2,53.1],[515.9,646.1,53.1],[516.7,616.6,53.1],[512.7,587.4,53.1],[502.4,559.9,53.1],[485.9,535.4,53.1],[465.7,514,51.1],[443.8,494.2,48.2],[424.6,471.9,45.8],[412.1,445.2,48.7],[407.4,416.2,51.7],[410.4,386.9,53.1],[417.9,358.4,53.1],[427.3,327.3,53.1],[434.2,298.7,53.1],[436.7,269.3,53.1],[434.7,239.9,53.1],[426.5,211.6,53.1],[411.3,186.4,53.1],[391.4,164.7,53.1],[367,148.2,53.1],[340.1,136.1,53.1],[311.2,130.9,53.1],[282.7,137.4,53.1],[259.4,155.2,53.1],[243.4,179.9,53.1],[234.1,207.8,53.1],[229.7,237,53.1],[226.2,266.3,53.1],[222.6,295.6,53.1],[219.1,324.9,53.1],[215.6,354.2,53.1],[213,383.6,53.1],[214,413,53.1],[224.1,440.5,53.1],[245,460.9,53.1],[272.7,470.7,53.1],[301.9,475.2,53.1],[330.7,481.1,50.9],[357.1,494.1,48],[377.2,515.3,46.1],[385.7,543.4,49.1],[386.8,572.8,52],[383.2,602.1,53.1],[377.9,631.1,53.1],[372.1,660.1,53.1],[366.1,688.9,53.1],[359.7,717.7,53.1],[353.3,746.6,53.1],[348,775.6,53.1],[345.7,805,53.1],[346.1,834.5,53.1],[350.2,863.6,53.1],[361.4,890.9,53.1],[375.9,916.6,53.1],[390.7,942.1,53.1],[405.2,967.8,53.1],[419.6,993.6,53.1],[434.1,1019.3,53.1],[448.7,1044.9,53.1]],Hp=[[[607.3,1274.6],[622.6,1277.9],[638.6,1274.5],[646.9,1266.8],[652.2,1252.1],[651,1236.2]],[[606.9,1103.8],[592.9,1083.3],[580.8,1062],[572.4,1042.5],[564.5,1018.8]],[[506.2,964.6],[499.6,944.1],[492.5,927.4]],[[503,851.5],[496.3,829.7],[494.5,809.3],[498,787.1]],[[495,630.7],[494.5,612.5],[491.5,592.7],[486.1,576.4],[476.8,559.6],[466,545.1]],[[447.7,471],[436.7,455.4],[429.9,434.8],[428.4,415.7],[430.7,396.2]],[[340.3,159.4],[321.7,153.8],[303.5,153.6],[288.7,158.9],[274.1,171.5],[264.2,187.1]],[[234.9,404.9],[238.4,420],[244.6,431.7],[254.9,441.3],[267.5,446.8]],[[326.5,501.4],[343.8,508.6],[357.6,520.1],[364.2,534.1],[366.5,553.7]],[[367.7,800.2],[367.4,822.3],[368.8,843.9],[372.6,862.2],[381,881.3]]],Up=[{from:37,to:72,side:-1,off:1,kind:`concrete`},{from:72,to:275,side:-1,off:1.2,kind:`rail`},{from:275,to:295,side:-1,off:1,kind:`concrete`},{from:296,to:333,side:-1,off:1.2,kind:`rail`},{from:333,to:351,side:-1,off:1,kind:`concrete`},{from:352,to:37,side:-1,off:1.2,kind:`rail`}],Wp=[{kind:`concrete`,points:[[457.8,941.1],[463,950.9],[467.8,960.6],[472.4,970.7],[476.9,980.9],[481.1,991.2],[485.3,1002.1],[488.9,1011.6],[493.2,1022.7],[497.7,1033.9],[505.1,1054.1],[509.6,1063.7],[514.2,1073.5],[519.1,1083.4],[524.1,1093.1],[528.4,1101.3],[534.4,1112.2],[539.6,1121.6],[545,1131],[550.3,1140.2],[555.7,1149.3],[561.2,1158.4],[567.7,1168.3],[574,1178.2],[579.5,1186.8],[586,1196.5],[592.6,1206.5],[598.8,1215.6],[601.6,1220.3]]},{kind:`tyres`,points:[[446.7,570.2],[444.5,562.9],[441.6,555.3],[438,547.6],[434.5,542],[429.8,533],[425.1,525.7],[420.4,520],[414.2,511.3],[408,502.7],[402.3,495.4],[395.8,485.9],[389.8,476.6],[384.3,467.2],[379.5,457.7],[376.8,449.4],[374.9,440.8],[373.7,432.6]]}],Gp=[{side:-1,from:29,step:2,extra:[0,.1,.3,.7,1.1,1.6,1.9,2,2,2,2,2,2,2,2,2,2,2,2,1.9,1.6,1.1,.7,.3,.1,0]},{side:-1,from:234.5,step:2,extra:[0,.1,.3,.7,1.1,1.6,1.9,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,1.9,1.6,1.1,.7,.3,.1,0]},{side:-1,from:323,step:2,extra:[0,.1,.3,.7,1.1,1.6,1.9,2,2,2,2,2,1.9,1.6,1.1,.7,.3,.1,0]},{side:1,from:213,step:2,extra:[0,.1,.4,.9,1.3,1.6,1.6,1.1,.7,.3,.1,0]},{side:1,from:350.6,step:2,extra:[0,.1,.3,.5,.6,.5,.4,.1,0]},{side:1,from:372.6,step:2,extra:[0,.1,.3,.6,.6,.6,.4,.1,0]}],Kp=[[0,470]],qp=[[1347,836.1],[618.4,175.6],[217.5,-177]],Jp=.1695,Yp=Jp,Xp=1170,Zp=1743,Qp=Xp*Jp,$p=Zp*Jp,em=430*Jp,tm=720*Jp,nm=e=>e*Jp-em,rm=e=>e*Jp-tm,im={lot:`#7c7f83`,road:`#5b5e62`,track:`#74777a`,fresh:`#3e4043`,pave:`#9c9b96`,grass:`#5d8a3a`},am=`#c9c7c0`,om=24,X=sm();function sm(){let e=Vp.map(([e,t,n])=>({x:nm(e),z:rm(t),w:n*Yp})),t=e.length,n=[];for(let i=0;i<t;i++){let a=e[(i-1+t)%t],o=e[i],s=e[(i+1)%t],c=e[(i+2)%t],l=(e,t)=>Math.hypot(t.x-e.x,t.z-e.z)**.5||1e-4,u=0+l(a,o),d=u+l(o,s),f=d+l(s,c);for(let e=0;e<om;e++){let t=u+(d-u)*e/om,l=r(a,o,(u-t)/(u-0),(t-0)/(u-0)),p=r(o,s,(d-t)/(d-u),(t-u)/(d-u)),m=r(s,c,(f-t)/(f-d),(t-d)/(f-d)),h=r(r(l,p,(d-t)/(d-0),(t-0)/(d-0)),r(p,m,(f-t)/(f-u),(t-u)/(f-u)),(d-t)/(d-u),(t-u)/(d-u));n.push({x:h.x,z:h.z,w:J(o.w,s.w,e/om),cp:i+e/om})}}function r(e,t,n,r){return{x:e.x*n+t.x*r,z:e.z*n+t.z*r}}let i=[0];for(let e=1;e<=n.length;e++){let t=n[e-1],r=n[e%n.length];i.push(i[e-1]+Math.hypot(r.x-t.x,r.z-t.z))}let a=i[i.length-1],o=.5,s=Math.floor(a/o),c=new Float32Array(s),l=new Float32Array(s),u=new Float32Array(s),d=new Float32Array(s),f=0;for(let e=0;e<s;e++){let r=e*a/s;for(;i[f+1]<r;)f++;let o=n[f],p=n[(f+1)%n.length],m=(r-i[f])/(i[f+1]-i[f]||1);c[e]=J(o.x,p.x,m),l[e]=J(o.z,p.z,m),u[e]=J(o.w,p.w,m)/2;let h=p.cp;h<o.cp&&(h+=t),d[e]=J(o.cp,h,m)%t}let p=new Float32Array(s);for(let e=0;e<s;e++){let t=0;for(let n=-8;n<=8;n++)t+=u[(e+n+s)%s];p[e]=t/17}let m=new Float32Array(s),h=new Float32Array(s),g=new Float32Array(s),_=new Float32Array(s),v=new Float32Array(s);for(let e=0;e<s;e++){let t=(e-1+s)%s,n=(e+1)%s,r=c[n]-c[t],i=l[n]-l[t],a=Math.hypot(r,i)||1;r/=a,i/=a,m[e]=r,h[e]=i,g[e]=i,_[e]=-r}for(let e=0;e<s;e++){let t=(e-4+s)%s,n=(e+4)%s,r=Math.atan2(m[t],h[t]),i=Math.atan2(m[n],h[n])-r;for(;i>Math.PI;)i-=qu;for(;i<-Math.PI;)i+=qu;v[e]=i/(8*o)}let y=e=>{let n=0,r=1e9;for(let i=0;i<s;i++){let a=Math.abs(d[i]-e);a=Math.min(a,t-a),a<r&&(r=a,n=i)}return n},b=0;for(let e=0;e<s;e++)b+=p[e]*2;return{N:s,X:c,Z:l,HW:p,TX:m,TZ:h,NX:g,NZ:_,K:v,CP:d,length:a,step:o,idxOfCP:y,avgWidth:b/s,nCP:t}}function cm(e,t,n=-1,r=80){let{N:i,X:a,Z:o}=X,s=0,c=1/0;if(n<0)for(let n=0;n<i;n++){let r=(a[n]-e)**2+(o[n]-t)**2;r<c&&(c=r,s=n)}else for(let l=-r;l<=r;l++){let r=(n+l+i)%i,u=(a[r]-e)**2+(o[r]-t)**2;u<c&&(c=u,s=r)}return{i:s,d:Math.sqrt(c),lat:(e-X.X[s])*X.NX[s]+(t-X.Z[s])*X.NZ[s]}}var lm=(e,t,n=0)=>{let r=X.HW[e]+n;return[X.X[e]+X.NX[e]*r*t,X.Z[e]+X.NZ[e]*r*t]},um=e=>Math.atan2(X.TX[e]*-1,X.TZ[e]*-1);function dm(e){let t=(e%X.length+X.length)%X.length;return(X.idxOfCP(0)+Math.round(t/X.length*X.N))%X.N}function fm(e,t){let n=[],r=X.N,i=e;for(let e=0;e<r&&(n.push(i),i!==t);e++)i=(i+1)%r;return n}var pm={[-1]:new Float32Array(X.N),1:new Float32Array(X.N)};for(let e of Gp){let t=pm[e.side<0?-1:1],n=dm(e.from),r=Math.round((e.extra.length-1)*e.step/X.step);for(let i=0;i<=r;i++){let r=i*X.step/e.step,a=Math.floor(r),o=J(e.extra[a]??0,e.extra[a+1]??0,r-a),s=(n+i)%X.N;t[s]=Math.max(t[s],o)}}var mm=(e,t)=>pm[t<0?-1:1][e],hm=(e,t,n=0)=>lm(e,t,mm(e,t)+n);function gm(e,t){let n=X.N;for(let r of[-1,1])for(let i=0;i<n;i++){if(mm(i,r)<.02||mm((i-1+n)%n,r)>=.02)continue;let a=[(i-1+n)%n];for(let e=i;a.length<=n&&(a.push(e),!(mm(e,r)<.02));e=(e+1)%n);t(r,a,[...a.map(e=>lm(e,r,-.15)),...a.map(t=>hm(t,r,e)).reverse()])}}var _m=Hp.map(e=>{let t=e.map(([e,t])=>cm(nm(e),rm(t))),n=Math.sign(t.reduce((e,t)=>e+t.lat,0))||1,r=X.N,i=t[0].i,a=t.map(e=>(e.i-i+r+r/2)%r-r/2),o=Math.min(...a)-3,s=Math.max(...a)+3;return{side:n,i0:(i+o+r)%r,i1:(i+s+r)%r}});function vm(e){for(let t of _m){let n=fm(t.i0,t.i1);e(n.map(e=>lm(e,t.side,-.35)),n.map(e=>lm(e,t.side,.85)),n,t)}}var ym={tarmac:{mu:1,drag:0,kind:`tarmac`},kerb:{mu:.92,drag:.02,kind:`kerb`},gravel:{mu:.6,drag:.28,kind:`gravel`},grass:{mu:.45,drag:.45,kind:`grass`}},bm=1,xm=2,Sm=4,Cm=Math.round(Qp*4),wm=Math.round($p*4),Tm,Em,Dm=0,Om=0;function km(e,t,n=0){let{N:r,X:i,Z:a,HW:o}=X;e.lineCap=`round`;for(let s=0;s<r;s++){let c=(s+1)%r;e.lineWidth=t*(o[s]*2+n),e.beginPath(),e.moveTo((i[s]+em)*t,(a[s]+tm)*t),e.lineTo((i[c]+em)*t,(a[c]+tm)*t),e.stroke()}}function Am(e,t,n){e.beginPath(),t.forEach(([t,r],i)=>i?e.lineTo(...n(t,r)):e.moveTo(...n(t,r))),e.closePath(),e.fill()}function jm(e){let t=document.createElement(`canvas`);t.width=Cm,t.height=wm;let n=t.getContext(`2d`,{willReadFrequently:!0});n.fillStyle=`#000`,n.fillRect(0,0,Cm,wm);let r=(e,t)=>[(e+em)*4,(t+tm)*4];n.strokeStyle=n.fillStyle=`rgb(0,0,255)`,km(n,4,7),gm(3.5,(e,t,i)=>Am(n,i,r)),n.globalCompositeOperation=`lighter`,n.strokeStyle=n.fillStyle=`rgb(255,0,0)`,km(n,4,0),gm(0,(e,t,i)=>Am(n,i,r)),n.globalCompositeOperation=`source-over`,vm((e,t)=>{n.beginPath(),e.forEach(([e,t],i)=>i?n.lineTo(...r(e,t)):n.moveTo(...r(e,t)));for(let e=t.length-1;e>=0;e--)n.lineTo(...r(t[e][0],t[e][1]));n.closePath(),n.fillStyle=`rgb(255,255,255)`,n.fill()});let i=n.getImageData(0,0,Cm,wm).data;Tm=new Uint8Array(Cm*wm);for(let e=0;e<Cm*wm;e++){let t=i[e*4],n=i[e*4+1],r=i[e*4+2];Tm[e]=(t>127?bm:0)|(n>127?xm:0)|(r>127||t>127?Sm:0)}t.width=t.height=0;let a=document.createElement(`canvas`);Dm=e.width,Om=e.height,a.width=Dm,a.height=Om;let o=a.getContext(`2d`,{willReadFrequently:!0});o.drawImage(e,0,0),Em=o.getImageData(0,0,Dm,Om).data,a.width=a.height=0}function Mm(e,t){let n=(e+em)*4|0,r=(t+tm)*4|0;return n<0||r<0||n>=Cm||r>=wm?-1:Tm[r*Cm+n]}function Nm(e,t){let n=(e+em)/Qp*Dm,r=(t+tm)/$p*Om;if(n<0||r<0||n>=Dm-1||r>=Om-1)return[1,0,0];let i=((r|0)*Dm+(n|0))*4;return[Em[i]/255,Em[i+1]/255,Em[i+2]/255]}function Pm(e,t){let n=Mm(e,t);if(n<0)return ym.grass;if(n&xm)return ym.kerb;if(n&bm)return ym.tarmac;let[r,i,a]=Nm(e,t);return a>=i&&a>=r?ym.gravel:ym.grass}function Fm(e,t){let n=Mm(e,t);if(n<0)return!0;if(n&Sm)return!1;let[r,,i]=Nm(e,t);return r>.6&&i<.3}var Im=(e,t)=>{let n=Mm(e,t);return n>0&&(n&Sm)!==0};function Lm(e){let t=Math.round(Qp*9),n=Math.round($p*9),r=document.createElement(`canvas`);r.width=t,r.height=n;let i=r.getContext(`2d`,{willReadFrequently:!0}),a=e=>(e+em)*9,o=e=>(e+tm)*9;i.imageSmoothingEnabled=!0,i.imageSmoothingQuality=`high`,i.drawImage(e,0,0,t,n);let s=i.getImageData(0,0,t,n),c=s.data,l=[56,60,40],u=[102,114,64],d=[150,146,136],f=Xu(11);for(let e=0;e<c.length;e+=4){let t=c[e]/255,n=c[e+1]/255,r=c[e+2]/255,i=t+n+r||1,a=(f()-.5)*14;c[e]=(l[0]*t+u[0]*n+d[0]*r)/i+a,c[e+1]=(l[1]*t+u[1]*n+d[1]*r)/i+a,c[e+2]=(l[2]*t+u[2]*n+d[2]*r)/i+a,c[e+3]=255}i.putImageData(s,0,0);let p=[`rgba(60,82,36,0.22)`,`rgba(152,140,90,0.26)`,`rgba(112,96,70,0.14)`];for(let e=0;e<1100;e++){let e=Math.random()*t,r=Math.random()*n,a=Ju(30,160),o=i.createRadialGradient(e,r,0,e,r,a);o.addColorStop(0,Yu(p)),o.addColorStop(1,`rgba(0,0,0,0)`),i.fillStyle=o,i.fillRect(e-a,r-a,a*2,a*2)}let m=[`rgba(52,66,30,0.5)`,`rgba(150,140,92,0.5)`,`rgba(96,110,56,0.5)`,`rgba(176,172,162,0.4)`,`rgba(90,78,60,0.4)`];for(let e=0;e<t*n*.006;e++)i.fillStyle=Yu(m),i.fillRect(Math.random()*t,Math.random()*n,2,2);let h=qp.map(([e,t])=>[nm(e),rm(t)]),g=(e,t,n)=>{i.save(),i.strokeStyle=t,i.lineWidth=e*9,i.lineCap=`butt`,i.lineJoin=`round`,n&&i.setLineDash(n.map(e=>e*9)),i.beginPath(),h.forEach(([e,t],n)=>n?i.lineTo(a(e),o(t)):i.moveTo(a(e),o(t))),i.stroke(),i.restore()};g(10.2,im.pave),g(7.4,am),g(7,im.road),g(.12,`rgba(232,196,64,0.9)`,[3,3]),i.strokeStyle=im.track,km(i,9,0);let _=(e,t)=>[a(e),o(t)];i.fillStyle=im.fresh,gm(0,(e,t,n)=>Am(i,n,_)),Rm(i,t,n,a,o),i.lineWidth=.18*9,i.strokeStyle=am;for(let e of[-1,1]){i.beginPath();let t=!1;for(let n=0;n<=X.N;n++){let r=n%X.N,[s,c]=lm(r,e);mm(r,e)>.05?t=!1:t?i.lineTo(a(s),o(c)):(i.moveTo(a(s),o(c)),t=!0)}i.stroke()}return zm(i,a,o),r}function Rm(e,t,n,r,i){let a=1/0,o=1/0,s=-1/0,c=-1/0;for(let e=0;e<X.N;e++)a=Math.min(a,r(X.X[e])-80),s=Math.max(s,r(X.X[e])+80),o=Math.min(o,i(X.Z[e])-80),c=Math.max(c,i(X.Z[e])+80);let l=s-a,u=c-o,d=document.createElement(`canvas`);d.width=t,d.height=n;let f=d.getContext(`2d`,{willReadFrequently:!0}),{N:p,X:m,Z:h,HW:g,TX:_,TZ:v,NX:y,NZ:b,K:x}=X,S=(e,t)=>[r(m[e]+y[e]*t),i(h[e]+b[e]*t)];for(let e=0;e<420;e++){let e=Yu([46,60,128]);f.fillStyle=`rgba(${e},${e+1},${e+3},0.1)`,f.beginPath(),f.ellipse(a+Math.random()*l,o+Math.random()*u,Ju(2,8)*9,Ju(1.2,4.4)*9,Ju(0,3),0,qu),f.fill()}for(let e=0;e<22;e++){let e=Math.floor(Math.random()*p),t=Ju(1.2,4.5)*9,n=Ju(1,3.2)*9;f.save(),f.translate(...S(e,Ju(-.6,.6)*g[e])),f.rotate(Math.atan2(v[e],_[e])),f.fillStyle=Math.random()<.4?`rgba(150,150,148,${Ju(.05,.1)})`:`rgba(30,31,34,${Ju(.06,.13)})`,f.fillRect(-t/2,-n/2,t,n),f.strokeStyle=`rgba(16,16,18,0.4)`,f.lineWidth=.45,f.strokeRect(-t/2,-n/2,t,n),f.restore()}f.lineCap=`round`,f.lineJoin=`round`;for(let e=0;e<170;e++){let e=Math.floor(Math.random()*p),t=Math.random()<.6,n=m[e]+y[e]*Ju(-1,1)*g[e],a=h[e]+b[e]*Ju(-1,1)*g[e],o=Math.atan2(t?b[e]:v[e],t?y[e]:_[e])+Ju(-.3,.3);f.strokeStyle=`rgba(14,14,16,${Ju(.35,.6)})`,f.lineWidth=Ju(.04,.08)*9,f.beginPath(),f.moveTo(r(n),i(a));for(let e=6+Math.floor(Math.random()*10);e>0;e--){o+=Ju(-.45,.45);let e=Ju(.25,.7);n+=Math.cos(o)*e,a+=Math.sin(o)*e,f.lineTo(r(n),i(a))}f.stroke()}let C=Array.from({length:p},(e,t)=>{let n=0;for(let e=-12;e<=12;e++)n+=x[(t+e+p)%p];return n/25}),w=[];for(let e=0;e<p;e++){let t=Math.abs(C[e]);if(t<.035)continue;let n=!0;for(let r=-40;r<=40&&n;r++)r&&Math.abs(C[(e+r+p)%p])>t&&(n=!1);n&&w.push(e)}let T=X.length/p;for(let e of w){let t=Math.sign(C[e]),n=q(Math.abs(C[e])*9,.45,1.2);for(let r=0;r<34;r++){let r=Math.round(Ju(14,30)/T),i=Math.round(Ju(14,30)/T),a=Ju(.25,.75),o=Ju(.2,.7),s=Ju(.3,.85),c=Ju(-.3,.3),l=Ju(.035,.075)*n;for(let[n,u,d]of[[-.72,0,1],[.72,0,1],[-.72,.35,.35],[.72,.35,.35]]){f.strokeStyle=`rgba(16,16,18,${(l*d).toFixed(3)})`,f.lineWidth=Ju(.2,.26)*9,f.beginPath();for(let l=-r;l<=i;l+=2){let d=(e+l+p)%p,m=l<0?-l/r:l/i,h=1+mm(d,-t)/g[d],_=q(((o+((l<0?-a:-s)*h-o)*m**1.6-u)*g[d]+c)*t+n,-g[d]-mm(d,-1)+.15,g[d]+mm(d,1)-.15);l===-r?f.moveTo(...S(d,_)):f.lineTo(...S(d,_))}f.stroke()}}}for(let e=0;e<4;e++){let e=Math.floor(Math.random()*p);for(let t=0;t<50&&g[e]<4.6;t++)e=Math.floor(Math.random()*p);let[t,n]=S(e,Ju(-.3,.3)*g[e]);for(let e of[Ju(2.3,2.8),Ju(3.6,4.1)])f.strokeStyle=`rgba(16,16,18,${Ju(.05,.09).toFixed(3)})`,f.lineWidth=2.16,f.beginPath(),f.ellipse(t,n,e*9,e*9*Ju(.9,1),Ju(0,3),0,qu),f.stroke()}let E=document.createElement(`canvas`);E.width=t,E.height=n;let D=E.getContext(`2d`,{willReadFrequently:!0});D.strokeStyle=D.fillStyle=`#000`,km(D,9,0),gm(0,(e,t,n)=>Am(D,n,(e,t)=>[r(e),i(t)])),f.globalCompositeOperation=`destination-in`,f.drawImage(E,0,0),E.width=E.height=0,e.drawImage(d,0,0),d.width=d.height=0}function zm(e,t,n){let r=X.idxOfCP(0),[i,a]=lm(r,1),[o,s]=lm(r,-1);e.strokeStyle=`rgba(240,240,236,0.92)`,e.lineWidth=4.5,e.beginPath(),e.moveTo(t(i),n(a)),e.lineTo(t(o),n(s)),e.stroke();let c=X.TX[r]*-1,l=X.TZ[r]*-1,u=X.NX[r],d=X.NZ[r],f=X.HW[r];for(let i=0;i<Math.floor(f*2/.5);i++)for(let a=1;a<3;a++){if((i+a)%2)continue;let o=X.X[r]+u*(-f+.25+i*.5)+c*(.25+a*.5),s=X.Z[r]+d*(-f+.25+i*.5)+l*(.25+a*.5);e.fillStyle=`rgba(240,240,236,0.9)`,e.save(),e.translate(t(o),n(s)),e.rotate(Math.atan2(d,u)),e.fillRect(-2.25,-2.25,4.5,4.5),e.restore()}}var Bm={steer:0,gas:0,brake:0,hand:!1,analog:!1,assist:!0},Vm=()=>({x:0,z:0,th:0,vx:0,vz:0,r:0,delta:0,gear:1,rpm:900,throttle:0,boost:0,spool:0,spin:0,omega:[0,0,0],axb:0,ayb:0,shiftT:0,slipR:0,slipF:0,surf:[`tarmac`,`tarmac`,`tarmac`,`tarmac`],wheelRot:[0,0,0,0],impact:0,onKerb:0,cut:!1,slide:[0,0,0,0],slip:[0,0,0,0],load:[0,0,0,0],scrape:0,hitKind:`rail`,launchCap:1,rearSlip:0,spawn:0}),Z=Vm(),Hm={get(e,t){try{let n=localStorage.getItem(`drifting01.`+e);return n==null?t:JSON.parse(n)}catch{return t}},set(e,t){try{localStorage.setItem(`drifting01.`+e,JSON.stringify(t))}catch{}}},Um=(e,t)=>`kaupanger.clockwise.${e}.${t}`,Wm={assist:!0,sound:!0,color:0,car:Rp.id};Object.assign(Wm,Hm.get(`opt`,{})),delete Wm.shadows,Wm.car=zp(Wm.car).id;var Gm={mode:`menu`,cam:Hm.get(`cam`,0),started:!1,player:1},Q={idx:0,startIdx:0,lapStart:null,lap:1,sec:[!1,!1],best:Hm.get(Um(`lap`,Wm.car),null),last:null,lapScore:0,bestScore:Hm.get(Um(`score`,Wm.car),null),chain:null,offT:0,now:0,lapValid:!0,lat:0,angle:0,spawns:0,toGrid:!1},Km=29.4985,qm=new Int16Array([71,64,63,58,58,61,64,66,67,67,66,66,65,65,64,62,48,42,53,51,52,53,54,53,53,53,52,51,48,44,47,45,43,42,41,42,41,39,40,37,37,69,62,61,59,60,53,62,53,52,53,50,56,63,62,62,62,59,45,51,51,52,53,54,53,52,52,51,50,48,43,47,46,44,41,40,40,38,38,37,36,37,71,63,60,58,57,57,61,68,73,78,79,72,54,58,60,59,60,59,47,50,52,52,52,52,51,51,51,50,48,44,46,47,46,43,39,39,37,38,35,36,36,74,67,59,57,56,55,61,61,71,61,59,59,71,56,49,57,58,58,57,46,51,51,52,54,52,51,49,50,48,44,47,47,47,44,39,37,37,37,35,36,36,73,67,63,62,63,62,62,64,61,60,59,59,58,67,57,49,56,55,57,56,49,52,54,54,49,49,47,49,48,45,46,48,48,45,40,37,37,36,35,35,36,76,69,64,65,69,69,66,63,61,60,59,58,56,55,66,46,49,53,53,56,54,53,59,54,50,47,46,48,48,46,43,47,48,47,43,37,37,36,35,35,36,79,71,64,63,67,71,70,67,61,60,60,58,55,53,51,62,46,37,50,51,54,53,51,53,48,42,46,47,49,47,44,47,49,49,47,43,37,35,34,35,35,74,68,65,66,68,69,72,64,61,61,60,59,55,51,50,50,66,45,34,49,50,52,51,49,44,44,44,46,48,47,46,43,49,50,49,47,46,34,33,34,35,67,64,65,69,70,72,73,62,62,61,59,58,56,52,49,49,49,60,40,36,47,49,51,50,47,44,43,44,48,48,46,44,44,49,51,50,49,45,32,32,34,60,64,66,69,69,68,71,63,62,60,58,57,55,53,50,49,47,46,61,44,33,42,47,48,48,46,41,44,42,48,47,46,44,44,49,51,51,51,46,32,33,61,66,70,68,66,67,69,63,62,62,59,55,54,52,50,49,46,45,43,60,48,31,39,45,46,46,44,38,43,39,47,46,45,43,47,50,51,51,49,35,31,58,62,66,65,63,65,68,63,63,62,60,57,52,52,50,49,47,44,43,43,56,51,35,38,44,44,44,43,42,48,38,46,45,44,43,47,49,50,49,32,32,56,58,58,58,59,63,65,62,62,64,62,57,54,51,50,49,47,45,43,42,42,53,55,41,29,43,42,42,42,41,54,40,46,45,44,43,43,48,48,29,32,52,55,53,55,56,61,62,61,61,64,60,56,53,50,50,48,46,45,43,42,42,42,52,56,40,25,41,40,41,40,38,52,41,45,45,44,42,43,35,25,25,51,49,52,53,52,57,60,59,59,59,56,53,51,50,50,49,46,44,43,42,42,41,40,46,52,32,18,40,39,40,39,39,54,43,45,44,43,42,35,27,29,49,48,49,48,51,52,56,58,56,55,52,50,49,50,50,51,51,46,42,43,42,41,38,37,40,29,12,44,40,38,38,38,35,47,40,43,43,43,42,40,27,49,48,47,48,49,53,54,55,54,52,51,50,49,50,50,50,51,53,48,42,42,40,38,35,34,25,20,49,51,40,37,37,36,35,30,38,41,42,42,42,41,49,49,51,51,54,55,54,54,53,52,50,49,48,49,50,49,50,50,55,42,42,39,38,37,31,30,28,40,30,46,44,35,36,35,32,22,29,41,42,42,42,51,50,55,57,61,57,55,54,54,51,50,50,48,49,50,49,48,49,51,43,41,38,37,36,30,26,24,24,25,27,38,44,34,34,34,33,21,21,18,41,41,52,51,57,61,61,60,58,54,53,48,44,49,48,49,50,50,48,46,47,46,40,37,45,33,38,24,22,19,21,22,22,33,43,33,33,33,32,19,15,27,41,53,54,57,60,61,61,59,54,53,51,44,48,48,49,49,49,46,43,44,47,48,43,25,19,19,33,17,16,14,15,16,20,33,43,32,32,33,32,19,16,34,52,54,58,59,61,59,59,54,53,50,51,45,48,49,49,48,43,40,40,42,39,28,22,22,13,23,18,12,12,10,8,10,22,28,42,32,31,33,32,23,31,53,56,57,59,59,58,57,54,54,55,54,53,49,50,49,46,41,36,37,36,34,24,21,31,12,10,15,10,11,8,7,6,6,12,27,39,33,30,32,32,27,55,56,56,56,56,55,56,54,55,55,54,51,49,49,43,43,37,32,32,34,32,23,19,28,10,8,13,20,12,6,6,5,4,3,8,7,36,32,30,32,32,56,56,54,55,54,52,55,56,56,55,53,51,49,49,45,36,30,30,32,21,28,22,19,27,8,7,16,8,7,5,4,4,3,2,2,0,14,31,33,31,32,58,56,55,55,54,52,54,59,58,56,53,51,49,49,46,41,28,28,30,14,25,24,19,24,10,6,11,6,6,5,2,3,3,2,2,1,2,8,27,40,31,58,58,56,53,57,57,60,61,62,55,53,51,49,48,43,34,28,28,33,18,22,26,20,16,11,8,5,4,6,6,2,4,2,1,1,1,1,1,3,26,41,57,57,60,61,63,63,64,63,62,56,53,52,50,49,39,29,28,28,33,16,20,27,21,16,12,18,18,4,4,11,14,12,9,1,1,1,1,1,0,4,23,59,59,67,65,68,68,66,65,62,58,54,51,50,51,38,29,28,28,28,19,16,17,25,14,11,26,27,7,4,12,32,34,32,14,1,1,0,0,1,0,2,63,68,70,72,72,67,69,65,61,54,52,50,49,50,44,30,29,28,28,17,12,10,18,13,8,26,26,10,2,22,30,22,16,17,10,1,0,0,0,0,0,70,74,78,77,76,74,66,63,56,52,50,49,48,48,46,33,29,28,28,22,5,13,15,11,5,24,27,11,2,17,31,15,15,12,13,1,0,0,0,0,0,77,81,85,84,81,77,70,62,52,46,44,48,46,45,44,42,30,28,28,32,11,12,14,9,12,15,16,5,3,14,31,15,15,27,11,13,1,0,0,-1,-1,81,80,87,87,85,79,72,65,57,52,47,46,48,43,42,42,35,29,29,30,19,12,13,8,8,12,7,2,13,24,21,29,12,12,19,9,14,0,0,-1,-1,83,88,88,85,84,83,75,66,65,63,56,54,49,42,40,39,38,31,30,30,29,8,15,12,7,13,4,1,22,9,8,15,17,9,11,14,8,11,0,-1,-1,93,94,91,89,83,79,75,71,69,71,68,63,52,48,38,38,38,32,30,31,39,17,15,12,6,15,4,3,17,8,15,8,15,9,8,18,11,9,6,0,-1,117,111,98,93,90,84,82,79,77,76,72,70,60,50,44,36,34,33,30,30,30,30,4,8,7,6,6,5,22,9,11,13,10,13,12,17,27,10,8,5,-1,147,139,115,101,92,89,85,83,82,82,75,68,63,54,52,33,33,31,28,28,26,30,2,14,13,6,15,7,20,10,9,17,13,10,16,27,32,24,8,9,2,156,147,129,111,101,94,89,84,83,84,79,69,64,57,51,36,31,30,29,26,23,24,10,8,7,7,15,9,12,21,9,8,20,7,6,19,28,23,19,7,8,165,159,144,123,105,94,91,86,82,80,79,71,66,59,50,46,29,28,29,25,21,18,21,2,-1,13,6,18,8,9,19,11,14,19,5,10,18,11,7,18,6,162,160,155,132,113,102,95,89,83,76,74,66,62,55,48,44,28,25,25,24,18,15,12,17,-6,9,7,10,12,7,8,18,20,13,16,7,11,19,6,6,18,164,164,160,138,121,107,98,92,86,79,69,62,54,47,43,40,28,22,22,21,15,12,11,9,8,-1,9,5,11,13,8,9,16,11,7,14,10,9,15,5,6,161,158,157,144,124,112,104,96,87,81,75,66,52,51,49,39,32,22,20,18,17,11,9,9,9,6,3,8,4,5,16,9,8,9,14,8,8,9,7,13,4,160,157,153,145,130,118,107,93,84,73,69,59,51,51,49,38,36,19,18,16,14,12,8,8,8,12,-1,2,9,3,1,10,14,8,8,8,6,18,6,4,2,156,158,157,148,134,122,109,95,80,71,63,57,51,48,44,37,38,18,17,15,13,12,8,9,9,9,10,-7,-2,12,8,1,2,10,16,9,14,17,14,8,13,161,162,159,150,145,126,109,97,87,76,67,60,51,48,42,39,38,32,16,15,13,12,10,10,10,12,8,-1,-6,-12,-9,2,6,2,0,2,2,2,1,0,-2,166,166,162,157,152,142,128,108,86,76,69,62,57,49,47,42,39,37,30,18,15,13,13,17,21,14,3,-1,0,-2,-13,-12,-6,1,6,2,1,2,1,0,1,170,170,164,162,154,138,125,114,103,85,70,65,57,51,46,42,39,37,32,29,24,26,23,10,1,-2,2,-7,8,-6,-4,-4,-2,-8,-11,-5,0,3,-1,-3,-3,176,170,167,159,154,148,127,109,103,98,92,72,66,61,44,41,39,37,33,31,28,22,13,7,0,-4,-8,-2,4,-6,-4,3,-1,0,1,1,-1,-9,-3,1,-2,182,177,175,174,166,145,143,134,115,100,93,89,81,64,51,40,40,40,39,31,28,22,18,15,12,9,3,3,0,0,0,-2,2,5,7,2,-1,-4,-2,-12,-7,189,187,184,181,173,162,139,138,129,111,101,91,82,77,60,55,39,40,40,39,35,35,34,31,23,10,9,10,9,7,3,3,5,6,3,0,-4,-6,-4,-6,-2,196,194,190,185,179,170,159,140,133,128,112,105,89,75,69,63,49,42,40,40,35,33,31,27,23,18,12,11,9,8,7,7,6,6,6,8,5,-1,-7,-6,-6,202,202,199,194,191,178,169,161,144,127,126,119,102,90,72,62,59,54,48,44,38,35,31,29,26,21,16,14,14,21,19,13,10,8,5,7,6,6,6,6,6,211,209,206,205,194,185,175,170,164,145,123,121,117,99,82,71,56,54,53,51,46,37,32,29,26,24,19,20,24,25,27,25,22,23,21,20,17,14,6,3,4,217,215,212,208,198,190,184,179,174,162,146,129,117,113,92,80,68,62,54,53,52,47,37,30,28,25,22,30,31,33,36,37,36,35,31,28,28,25,25,20,21,230,224,219,217,209,204,200,189,181,172,159,145,128,114,111,96,84,74,64,55,55,54,43,37,30,29,24,35,38,44,47,48,47,51,48,42,45,43,41,39,37,236,234,228,223,219,221,213,207,193,178,168,152,138,117,111,108,94,85,75,65,58,52,51,40,35,33,36,42,47,53,59,61,61,64,61,58,60,54,52,53,49,246,243,236,231,232,230,223,222,208,193,176,165,151,134,116,108,105,92,82,72,61,51,49,46,38,37,47,52,60,68,75,78,74,75,71,67,65,65,61,57,58,259,257,245,240,240,239,233,233,223,206,186,177,167,150,131,113,105,101,86,76,64,55,47,44,42,41,51,58,68,76,81,84,82,84,79,74,71,69,66,65,62,273,268,259,250,250,247,243,236,227,217,198,184,174,160,140,123,102,100,94,80,65,51,46,44,49,48,57,64,75,84,88,87,91,90,84,78,75,71,70,68,65,282,275,271,263,263,256,253,237,223,216,206,190,180,166,149,127,111,98,96,92,67,54,50,50,57,51,64,72,82,91,92,92,92,92,91,87,82,80,76,71,70,289,284,281,278,272,263,251,235,221,213,204,191,182,169,154,131,114,107,90,89,74,60,57,57,61,58,68,80,88,91,92,92,93,92,92,91,86,84,86,77,75]),Jm=Km*Jp,Ym=(e,t)=>qm[t*41+e]/10;function Xm(e,t){let n=q((e+em)/Jm,0,39.9999),r=q((t+tm)/Jm,0,59.9999),i=Math.floor(n),a=Math.floor(r),o=n-i,s=r-a,c=Ym(i,a)+(Ym(i+1,a)-Ym(i,a))*o;return c+(Ym(i,a+1)+(Ym(i+1,a+1)-Ym(i,a+1))*o-c)*s}var Zm=1,Qm=Math.ceil(Qp/Zm)+1,$m=Math.ceil($p/Zm)+1,eh=1,th=6,nh=8,rh=ih();function ih(){let{N:e,X:t,Z:n,HW:r}=X,i=X.length/e,a=Array.from({length:e},(e,r)=>Xm(t[r],n[r])),o=Math.round(nh/i),s=a.map((t,n)=>{let r=0,i=0;for(let t=-o;t<=o;t++){let s=Math.exp(-((t/o)**2)*2);r+=a[(n+t+e)%e]*s,i+=s}return r/i}),c=new Float32Array(Qm*$m),l=new Float32Array(Qm*$m),u=new Float32Array(Qm*$m).fill(1/0),{NX:d,NZ:f}=X;for(let i=0;i<e;i++){let e=r[i]+Math.max(mm(i,-1),mm(i,1))+eh+th,a=Math.max(0,Math.floor((t[i]+em-e)/Zm)),o=Math.min(Qm-1,Math.ceil((t[i]+em+e)/Zm)),p=Math.max(0,Math.floor((n[i]+tm-e)/Zm)),m=Math.min($m-1,Math.ceil((n[i]+tm+e)/Zm));for(let h=p;h<=m;h++)for(let p=a;p<=o;p++){let a=Math.hypot(p*Zm-em-t[i],h*Zm-tm-n[i]);if(a>e)continue;let o=h*Qm+p,m=Math.exp(-((a/2.5)**2));c[o]+=s[i]*m,l[o]+=m;let g=(p*Zm-72.885-t[i])*d[i]+(h*Zm-122.04-n[i])*f[i]<0?-1:1;u[o]=Math.min(u[o],a-r[i]-mm(i,g))}}let p=new Float32Array(Qm*$m);for(let e=0;e<$m;e++)for(let t=0;t<Qm;t++){let n=e*Qm+t,r=Xm(t*Zm-em,e*Zm-tm);if(!l[n]){p[n]=r;continue}let i=q((u[n]-eh)/th,0,1);p[n]=J(c[n]/l[n],r,i*i*(3-2*i))}return p}function ah(e,t){let n=(e+em)/Zm,r=(t+tm)/Zm;if(n<0||r<0||n>=Qm-1||r>=$m-1)return Xm(e,t);let i=Math.floor(n),a=Math.floor(r),o=n-i,s=r-a,c=(e,t)=>rh[t*Qm+e],l=c(i,a)+(c(i+1,a)-c(i,a))*o;return l+(c(i,a+1)+(c(i+1,a+1)-c(i,a+1))*o-l)*s}function oh(e,t){let n=1.5;return[(ah(e+n,t)-ah(e-n,t))/(2*n),(ah(e,t+n)-ah(e,t-n))/(2*n)]}var sh=9.81,ch=1/240,lh=[[0,0],[0,0],[0,0],[0,0]],uh=[[1,1],[-1,1],[1,-1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1],[1,.5],[-1,.5],[1,-.5],[-1,-.5]],dh={m:1250,A:1.154,B:1.25,H:.48,RW:.289,track:1.418,I:1950,gears:[3.32,1.9,1.31,1,.76],final:3.7,rev:3.38,redline:7500,turbo:!0,torque:[],maxLock:1.047,drag:.39,hw:.855,nose:2.238,tail:2.492,L:2.404,modelOffset:.127,wheels:lh,probes:uh.map(()=>[0,0])};function fh(e,t,n=structuredClone(dh)){let r=t.frontAxle-t.rearAxle,i=e.frontShare*r,a=r-i,o=t.frontAxle-a;return Object.assign(n,{m:e.m,A:a,B:i,H:e.H,RW:t.RW,track:t.halfTrack*2,I:1.08*e.m*a*i,gears:e.gears,final:e.final,rev:e.rev,redline:e.redline,turbo:e.turbo,torque:e.torque,drag:.6125*e.dragArea,hw:t.width/2*.95,nose:t.nose-o,tail:o-t.tail,L:r,modelOffset:o}),n.wheels[0]=[t.halfTrack,a],n.wheels[1]=[-t.halfTrack,a],n.wheels[2]=[t.halfTrack,-i],n.wheels[3]=[-t.halfTrack,-i],uh.forEach(([e,t],r)=>n.probes[r]=[e*n.hw,t*(t>0?n.nose:n.tail)]),n}function ph(e,t){fh(e,t,dh)}var mh={segs:[],boxes:[]},hh=1.12,gh=1.05,_h=.12,vh=.14,yh=.1,bh=25,xh=.12,Sh=2.5,Ch=1.1,wh=3.2,Th=.18,Eh=900,Dh=2500,Oh=.88,kh=900,Ah=.55,jh=.014,Mh=.15;function Nh(e){let t=zh.torque;for(let n=1;n<t.length;n++){let[r,i]=t[n];if(e<=r){let[a,o]=t[n-1];return J(o,i,q((e-a)/(r-a),0,1))}}return t[t.length-1][1]}var Ph=e=>Math.sin(1.35*Math.atan(2.32*e)),Fh=[0,1,2,3].map(()=>({mu:1,load:0,sin:0,cos:1,vLong:0,vLat:0})),Ih={fx:0,fy:0,slip:0,sliding:0};function Lh(e,t){let{mu:n,load:r,vLong:i,vLat:a}=Fh[e],o=Math.max(Math.abs(i),Math.abs(t),Sh),s=(t-i)/o/_h,c=-a/o/vh,l=Math.hypot(s,c),u=Math.hypot(t-i,a);if(Ih.slip=l,Ih.sliding=u,l<1e-6){Ih.fx=Ih.fy=0;return}let d=n*r*(1-yh*(4*r/(zh.m*sh)-1))*(1-xh*q(u/bh,0,1))*Ph(l)/l;Ih.fx=d*s,Ih.fy=d*c}function Rh(e,t,n,r,i,a){let o=Math.min(0,n/r),s=Math.max(0,n/r);for(let n=e;n<=t;n++)o=Math.min(o,Fh[n].vLong/zh.RW),s=Math.max(s,Fh[n].vLong/zh.RW);for(let c=0;c<14;c++){let c=(o+s)/2,l=0;for(let n=e;n<=t;n++)Lh(n,c*zh.RW),l+=Ih.fx;r*c-n+a*l*zh.RW+Math.sign(c)*i>0?s=c:o=c}return(o+s)/2}var $=Z,zh=dh;function Bh(e,t,n=Z,r=dh){$=n,zh=r;let{m:i,A:a,B:o,L:s,H:c,RW:l}=zh,u=Math.sin($.th),d=Math.cos($.th),f=d,p=-u,m=$.vx*u+$.vz*d,h=$.vx*f+$.vz*p,g=Math.hypot($.vx,$.vz),_=0,v=0;for(let e=0;e<4;e++){let[t,n]=zh.wheels[e],r=Pm($.x+f*t+u*n,$.z+p*t+d*n);$.surf[e]=r.kind,Fh[e].mu=r.mu*(e<2?hh:gh),_+=r.drag/4,r.kind===`kerb`&&v++}$.onKerb=v,$.gear>0&&t.brake>.1&&t.gas<.1&&m<.6?$.gear=-1:$.gear<0&&t.gas>.1&&m>-.6&&($.gear=1);let y=$.gear<0;if(!y){$.shiftT=Math.max(0,$.shiftT-e);let t=g/l*zh.gears[$.gear-1]*zh.final*60/qu;$.shiftT<=0&&(t>zh.redline-400&&$.gear<zh.gears.length?($.gear++,$.shiftT=.18):t<($.gear===2?1100:3200)&&$.gear>1&&($.gear--,$.shiftT=.12))}let b=(y?-zh.rev:zh.gears[$.gear-1])*zh.final,x=y?t.gas:t.brake,S=g>1.5?Math.atan2(h,Math.abs(m)):0,C=t.assist&&!y&&!t.hand&&m<20&&Math.abs(t.steer)<.2&&Math.abs(S)<.15;$.launchCap=C?q($.launchCap+e*($.rearSlip>Mh?-8:4),.15,1):1;let w=$.shiftT>0?0:y?t.brake:Math.min(t.gas,$.launchCap);$.throttle+=q(w-$.throttle,-e*14,e*5);let T=zh.turbo?$.throttle*q(($.rpm-1800)/2200,0,1):0;$.spool=J($.spool,T,1-Math.exp(-e*(T>$.spool?1.4:.75)));let E=Math.min($.spool,$.throttle);$.boost=J($.boost,E,1-Math.exp(-e*(E>$.boost?8:6)));let D=Math.atan(s*11/Math.max(g*g,1))+.12,O=t.hand?1:q((Math.abs(S)-.25)/.35,0,1),ee=t.assist?.45:zh.maxLock,k=t.analog?zh.maxLock:J(Math.min(D,zh.maxLock),ee,O),te=t.steer*k;t.assist&&g>4&&m>0&&(te+=S*.85*q(g/10,0,1)),te=q(te,-zh.maxLock,zh.maxLock),$.delta+=q(te-$.delta,-5*e,5*e);let ne=$.delta,A=.12*ne*ne,j=i*$.axb*c/s/2,M=i*$.ayb*c/zh.track;for(let e=0;e<4;e++){let t=Fh[e],[n,r]=zh.wheels[e],c=e<2,l=i*sh*(c?o:a)/s/2,u=M*(c?Ah:.44999999999999996);t.load=Math.max(0,l+(c?-j:j)-Math.sign(n)*u);let d=e===0?ne+A:e===1?ne-A:0;t.sin=Math.sin(d),t.cos=Math.cos(d);let f=h+$.r*r,p=m-$.r*n;t.vLong=p*t.cos+f*t.sin,t.vLat=f*t.cos-p*t.sin}let N=x*i*sh*1.12;for(let t=0;t<2;t++)$.omega[t]=Rh(t,t,Ch*$.omega[t],Ch,e*N*.32*l,e);let re=$.rpm;re>zh.redline?$.cut=!0:re<zh.redline-150&&($.cut=!1);let ie=$.cut?0:$.throttle,ae=ie*Nh(re)*(zh.turbo?.55+.45*$.boost:1)*Oh-(1-ie)*(18+re*.011);re<kh&&(ae+=(kh-re)*.4);let oe=re*qu/60+e*ae/Th,se=$.omega[2]*b*60/qu,ce=Eh*($.shiftT>0||t.hand?0:q((Math.max(re,se)-2e3)/1500,0,1)),le=wh*$.omega[2],P=e*(N*.36*l+(t.hand?Dh:0)),ue=b*b*Th,de=Rh(2,3,le+b*Th*oe,wh+ue,P,e),fe=b*de,pe=Th*(oe-fe)/e;if(Math.abs(pe)>ce){let t=Math.sign(pe)*ce;de=Rh(2,3,le+e*b*t,wh,P,e),fe=oe-e*t/Th}$.rpm=Math.max(300,fe*60/qu),$.omega[2]=de;let me=0,he=0,ge=-$.r*100;for(let e=0;e<4;e++){let t=Fh[e],[n,r]=zh.wheels[e];Lh(e,$.omega[Math.min(e,2)]*l),$.slip[e]=Ih.slip,$.slide[e]=Ih.sliding,$.load[e]=t.load;let i=Ih.fx*t.sin+Ih.fy*t.cos,a=Ih.fx*t.cos-Ih.fy*t.sin;me+=i,he+=a,ge+=r*i-n*a}let _e=Fh[2];$.rearSlip=Math.abs(de*l-_e.vLong)/Math.max(Math.abs(_e.vLong),Math.abs(de*l),Sh),$.spin=J($.spin,q(($.rearSlip-_h)*2,0,1.3),1-Math.exp(-e*10)),$.slipF=Math.abs(Math.atan2(Fh[0].vLat,Math.max(Math.abs(Fh[0].vLong),2.2))),$.slipR=Math.abs(Math.atan2(_e.vLat,Math.max(Math.abs(_e.vLong),2.2)));let ve=zh.drag*g+i*_+jh*i*sh/Math.max(g,1),[ye,be]=oh($.x,$.z),xe=he*u+me*f-$.vx*ve-i*sh*ye,Se=he*d+me*p-$.vz*ve-i*sh*be;$.vx+=xe/i*e,$.vz+=Se/i*e,$.r+=ge/zh.I*e,Math.abs(m)<.4&&$.throttle<.05&&(x>.05||t.hand||g<.25)&&($.vx*=.85,$.vz*=.85,$.r*=.85),$.axb=J($.axb,he/i,1-Math.exp(-e*8)),$.ayb=J($.ayb,me/i,1-Math.exp(-e*8));let Ce=$.x,we=$.z,Te=$.th;$.th+=$.r*e,$.x+=$.vx*e,$.z+=$.vz*e,Gh(Ce,we,Te);for(let t=0;t<4;t++)$.wheelRot[t]+=$.omega[Math.min(t,2)]*e}var Vh=4,Hh={built:-1,x0:0,z0:0,columns:0,rows:0,cells:[]};function Uh(){let{segs:e}=mh;if(Hh.built===e.length)return Hh;let[t,n,r,i]=[1/0,1/0,-1/0,-1/0];for(let a of e)[t,n]=[Math.min(t,a.ax-a.r,a.bx-a.r),Math.min(n,a.az-a.r,a.bz-a.r)],[r,i]=[Math.max(r,a.ax+a.r,a.bx+a.r),Math.max(i,a.az+a.r,a.bz+a.r)];let a=e.length?Math.floor((r-t)/Vh)+1:0,o=e.length?Math.floor((i-n)/Vh)+1:0,s=Array.from({length:a*o},()=>[]);return e.forEach((e,r)=>{let[i,o]=[Math.floor((Math.min(e.ax,e.bx)-e.r-t)/Vh),Math.floor((Math.max(e.ax,e.bx)+e.r-t)/Vh)],[c,l]=[Math.floor((Math.min(e.az,e.bz)-e.r-n)/Vh),Math.floor((Math.max(e.az,e.bz)+e.r-n)/Vh)];for(let e=c;e<=l;e++)for(let t=i;t<=o;t++)s[e*a+t].push(r)}),Object.assign(Hh,{built:e.length,x0:t,z0:n,columns:a,rows:o,cells:s})}function Wh(e,t){let n=Uh(),r=Math.floor((e-n.x0)/Vh),i=Math.floor((t-n.z0)/Vh),a=r>=0&&r<n.columns&&i>=0&&i<n.rows?n.cells[i*n.columns+r]:[];for(let n of a){let r=mh.segs[n],i=r.bx-r.ax,a=r.bz-r.az,o=i*i+a*a||1,s=q(((e-r.ax)*i+(t-r.az)*a)/o,0,1),c=r.ax+i*s,l=r.az+a*s,u=e-c,d=t-l,f=Math.hypot(u,d);if(f<r.r)return f>1e-4?[u/f,d/f,r.r-f,r.kind]:[0,1,r.r,r.kind]}for(let n of mh.boxes){let r=e-n.x,i=t-n.z,a=n.c*r-n.s*i,o=n.s*r+n.c*i,s=n.hx-Math.abs(a),c=n.hz-Math.abs(o);if(s>0&&c>0){let e=0,t=0,r;return s<c?(e=Math.sign(a),r=s):(t=Math.sign(o),r=c),[n.c*e+n.s*t,-n.s*e+n.c*t,r,`building`]}}if(Fm(e,t)){let n=0,r=0;for(let[i,a]of[[1,0],[-1,0],[0,1],[0,-1],[.7,.7],[-.7,.7],[.7,-.7],[-.7,-.7]])Fm(e+i*1.2,t+a*1.2)||(n+=i,r+=a);let i=Math.hypot(n,r);return i<.001?[0,0,.5,`solid`]:[n/i,r/i,.15,`solid`]}return null}function Gh(e,t,n){let r=Math.sin($.th),i=Math.cos($.th),a=i,o=-r,s=0,c=0,l=0,u=0,d=0;for(let[e,t]of zh.probes){let n=$.x+a*e+r*t,f=$.z+o*e+i*t,p=Wh(n,f);p&&(s+=p[0],c+=p[1],l+=n,u+=f,d++,$.hitKind=p[3])}if($.scrape*=.9,!d)return;let f=Math.hypot(s,c);if(f<.001){let e=$===Z?Q.idx:cm($.x,$.z).i;s=X.X[e]-$.x,c=X.Z[e]-$.z,f=Math.hypot(s,c)||1}s/=f,c/=f,l/=d,u/=d,$.x=e+s*.03,$.z=t+c*.03,$.th=n;let p=l-$.x,m=u-$.z,h=$.vx+$.r*m,g=$.vz-$.r*p,_=h*s+g*c;if(_<0){let e=m*s-p*c,t=-1.22*_/(1/zh.m+e*e/zh.I);$.vx+=t*s/zh.m,$.vz+=t*c/zh.m,$.r+=e*t/zh.I;let n=-c,r=s,i=$.vx*n+$.vz*r;$.vx-=n*i*.12,$.vz-=r*i*.12,$.scrape=Math.max($.scrape,Math.abs(i)),$.r*=.8,$.impact=Math.max($.impact,-_)}}var Kh=.42,qh=.62,Jh=.42,Yh=.6,Xh=.35,Zh=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function Qh(e=dh){let t=e.hw/.95,n=t+Kh,r=e.nose+Kh,i=e.tail+Kh,a=r+i,o=(e.nose-e.tail)/2,c=(e.nose+e.tail)/2,l=document.createElement(`canvas`);l.width=128,l.height=Math.round(128*a/(2*n));let u=l.getContext(`2d`),d=u.createImageData(l.width,l.height);for(let r=0;r<l.height;r++){let s=-i+(r+.5)/l.height*a;for(let i=0;i<l.width;i++){let a=-n+(i+.5)/l.width*2*n,u=Math.abs(a)-(t-Xh),f=Math.abs(s-o)-(c-Xh),p=Math.hypot(Math.max(u,0),Math.max(f,0))+Math.min(Math.max(u,f),0)-Xh,m=p>0?J(qh,1,Zh(p/Kh)):J(qh,Jh,Zh(-p/.6));for(let[t,n]of e.wheels)m*=J(Yh,1,Zh(Math.hypot((a-t)/.32,(s-n)/.48)));let h=(r*l.width+i)*4;d.data[h]=d.data[h+1]=d.data[h+2]=Math.round(m*255),d.data[h+3]=255}}u.putImageData(d,0,0);let f=new li(l);f.colorSpace=ze,f.generateMipmaps=!1,f.minFilter=s;let p=new Ia(2*n,a).rotateX(-Math.PI/2).translate(0,.03,(r-i)/2),m=new Er({map:f,blending:5,blendSrc:200,blendDst:202,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,toneMapped:!1,fog:!1}),h=new Rr(p,m);return h.renderOrder=1,h.addEventListener(`removed`,()=>{p.dispose(),m.dispose(),f.dispose()}),h}var $h=9,eg=.85,tg=.01,ng={drop:0,spacer:[0,0],camber:[0,0],roll:.045,pitch:.03,steer:dh.maxLock*eg},rg=e=>({drop:.035,spacer:[.025,.035],camber:[Tp(e,0,1),Tp(e,2,1)],roll:.035,pitch:.025,steer:dh.maxLock*eg}),ig={drop:0,spacer:[0,0],roll:.045,pitch:.03,shake:.012,steer:[ng.steer,ng.steer]},ag=[[`Signal white`,15855592,!1],[`Kerb red`,13777455,!1],[`Racing yellow`,15909424,!1],[`Pine green`,3107658,!0],[`Fjord blue`,3104670,!0],[`Gunmetal`,4936279,!0],[`Orange`,15234604,!1],[`Silver`,11120049,!0]],og=e=>ag.find(([,t])=>t===e)?.[2]??!1,sg=Hm.get(`style`,`stock`)===`drift`?`drift`:`stock`,cg=()=>sg;function lg(e){sg=e,Hm.set(`style`,e)}var ug=Ld.glass,dg={sidewall:new La(.68,.985,40).rotateY(Math.PI/2),plate:new mi(.685,40).rotateY(Math.PI/2),rubber:Ld.tyre,steel:new Qa({color:2303015,roughness:.7,metalness:.3,side:2,envMap:Pd})};function fg(e,t){e.geometry.boundingBox||e.geometry.computeBoundingBox();let n=e.geometry.boundingBox,r=Math.max(n.max.y-n.min.y,n.max.z-n.min.z)/2,i=(n.min.y+n.max.y)/2,a=(n.min.z+n.max.z)/2,o=t>0?-1:1,s=(o<0?n.min.x:n.max.x)-o*.012,c=new Rr(dg.sidewall,dg.rubber);c.position.set(s,i,a),c.scale.setScalar(r);let l=new Rr(dg.plate,dg.steel);l.position.set(s-o*.001,i,a),l.scale.setScalar(r),e.add(c,l)}var pg=new Map,mg={kind:`box`},hg=Rp.id;ph(Rp,Bp);var gg=()=>({root:new dn,body:new dn,chassis:new dn,wheels:[],steerGroups:[],paint:null,steerWheel:null,steerAxis:new H(0,.3,-.95).normalize(),eye:null,fit:ig,dials:null,glass:[ug],owned:[],tail:null,shows:`box`,drift:!1}),_g=gg();fd.add(_g.root);var vg=!1;function yg(e){let{geometry:t,groups:n}=e.body,r=t.attributes.position.array,i=t.index.array,a=[];for(let e of n)if(e.kind===`paint`||e.kind===`paint2`||e.kind===`plastic`||e.kind===`trim`||e.kind===`chrome`)for(let t=e.start;t<e.start+e.count;t++)a.push(r[i[t]*3],r[i[t]*3+1],r[i[t]*3+2]);return new Float32Array(a)}function bg(e,t){for(let n=0;n<e.length;n+=3){let[r,i,a]=[e[n],e[n+1],e[n+2]];if(Math.abs(r)<.25&&i>t.roof-.04&&a<t.screenTop-.15&&a>t.backTop+.15)return!0}return!1}function xg(e,t){let[n,r,i]=e.origin,a=e.geometry.attributes.position.array,[o,s]=[1/0,-1/0];for(let e=0;e<a.length;e+=3)Math.hypot(a[e+1],a[e+2])<t*.9||(o=Math.min(o,a[e]),s=Math.max(s,a[e]));let[c,l]=[Math.abs(n+o),Math.abs(n+s)];return{x:n,y:r,z:i,radius:t,inner:Math.min(c,l),outer:Math.max(c,l),profile:Bd(a,Math.sign(n)||1)}}async function Sg(e){if(!e.model)throw Error(`The ${e.name} has no model in this build`);let t=await $f(e.model,e.id),n=Fu(Og(t)),r=yg(t);return{kind:`packed`,car:t,house:n.halfWidth?n:null,roofed:bg(r,n),wheels:t.wheelMeshes.map((e,n)=>xg(e,t.wheels[n].radius)),skin:r}}function Cg(e){if(e.kind!==`packed`)return Bp;let{wheels:t,width:n,front:r,rear:i,length:a}=e.car;return{frontAxle:t[0].z,rearAxle:t[2].z,halfTrack:(t[0].x-t[1].x)/2,RW:t[0].radius,width:n,nose:r,tail:i,length:a}}async function wg(e){let t=zp(e);pg.has(t.id)||pg.set(t.id,Sg(t));let n;try{n=await pg.get(t.id)}catch(e){throw pg.delete(t.id),e}return{spec:t,shape:Cg(n),visual:n}}async function Tg(e){let t=await wg(e);return mg=t.visual,hg=t.spec.id,ph(t.spec,t.shape),{spec:t.spec,shape:t.shape}}function Eg(e){let t=e.length/3,n=[0,0,0];for(let r=0;r<e.length;r++)n[r%3]+=e[r]/t;let r=[[0,0,0],[0,0,0],[0,0,0]];for(let i=0;i<t;i++)for(let a=0;a<3;a++)for(let o=0;o<3;o++)r[a][o]+=(e[i*3+a]-n[a])*(e[i*3+o]-n[o])/t;let i=[[1,0,0],[0,1,0],[0,0,1]];for(let e=0;e<24;e++)for(let[e,t]of[[0,1],[0,2],[1,2]]){if(Math.abs(r[e][t])<1e-12)continue;let n=.5*Math.atan2(2*r[e][t],r[t][t]-r[e][e]),a=Math.cos(n),o=Math.sin(n);for(let n=0;n<3;n++){let i=r[n][e],s=r[n][t];r[n][e]=a*i-o*s,r[n][t]=o*i+a*s}for(let n=0;n<3;n++){let i=r[e][n],s=r[t][n];r[e][n]=a*i-o*s,r[t][n]=o*i+a*s}for(let n=0;n<3;n++){let r=i[n][e],s=i[n][t];i[n][e]=a*r-o*s,i[n][t]=o*r+a*s}}let a=0;for(let e=1;e<3;e++)r[e][e]<r[a][a]&&(a=e);let o=new H(i[0][a],i[1][a],i[2][a]).normalize();return o.z>0?o.negate():o}function Dg(e,t,n){let r=new H(t.x,0,t.z).normalize(),i=e.clone().addScaledVector(r,.5);return i.y=Math.min(e.y+.29,n-.14),i}function Og(e){let{geometry:t,groups:n}=e.body,r=t.attributes.position.array,i=t.index.array,a=[];for(let e of n)if(e.kind===`glass`)for(let t=e.start;t<e.start+e.count;t++){let e=i[t]*3;a.push(r[e],r[e+1],r[e+2])}return a}function kg(e,t){let n=e.height*.66;for(let e=1;e<t.length;e+=3)n=Math.min(n,t[e]);return{rear:e.rear,front:e.front,halfWidth:e.width/2,height:e.height,beltline:n,frontAxle:e.wheels[0].z,rearAxle:e.wheels[2].z,wheelRadius:e.wheels[0].radius}}function Ag(e){let t=-1/0;for(let n=2;n<e.length;n+=3)t=Math.max(t,e[n]);let n=-1/0;for(let r=0;r<e.length;r+=3)e[r+2]>t-.9&&(n=Math.max(n,e[r+1]));let r=.4;for(let i=0;i<e.length;i+=3)e[i+2]>t-.9&&e[i+1]>n-.12&&(r=Math.max(r,Math.abs(e[i])));return[r,n]}function jg(e,t,n,r,i,a){let o=new dn;o.position.copy(n),o.position.x+=Math.sign(n.x)*e.fit.spacer[t<2?0:1];let s=new dn;s.rotation.z=a*Math.sign(n.x),o.add(s),fg(r,n.x),s.add(r),i&&s.add(i),e.body.add(o),e.steerGroups.push(t<2?o:null),e.wheels.push(r)}function Mg(e){Lg(_g,mg,hg,e,sg===`drift`,dh,!0)}function Ng(){let e=gg();return fd.add(e.root),e}function Pg(e,t,n,r,i){Lg(e,t.visual,t.spec.id,n,r,i,!1)}function Fg(e,t,n){Lg(e,{kind:`box`},Rp.id,t,!1,n,!1)}function Ig(e){fd.remove(e.root),e.paint?.dispose(),e.owned.forEach(e=>e.dispose())}function Lg(e,t,n,r,i,a,o){let{root:s}=e;for(;s.children.length;)s.remove(s.children[0]);e.body=new dn,e.body.position.z=-a.modelOffset,s.add(e.body),e.chassis=new dn,e.body.add(e.chassis),s.add(Qh(a)),e.wheels=[],e.steerGroups=[],e.steerWheel=null,e.eye=null,e.paint?.dispose(),e.owned.forEach(e=>e.dispose()),e.owned=[],e.glass=[ug],e.dials=null,e.tail=o?null:Ld.tail.clone(),e.tail&&e.owned.push(e.tail);let c=i&&t.kind!==`box`;if(e.fit=zg(t,n,c),e.shows=t.kind===`box`?`box`:n,e.drift=c,t.kind===`packed`){let{car:i,house:s,wheels:l}=t,u=Og(i),d=kg(i,u),f=c?dp(n,r,d):null,p=_p(r,og(r),f,d);e.paint=p;let m=e.tail?{tail:e.tail}:{};if(c&&f){e.owned.push(f);let{rim:t,cage:r}=wp(n),[i,a]=Ag(u),o=vp(ug,f.banner,i,a);Object.assign(m,{rim:t,cage:r,bronze:t,glass:o}),e.glass.push(o),e.owned.push(t,r,o)}let h=e=>e===`paint`||e===`paint2`?p:m[e]??Ld[e],g=(e,t={})=>e.map(e=>t[e.kind]??h(e.kind)),_=(t,n=e.chassis)=>{let r=new Rr(t.geometry,g(t.groups));return n.add(r),r},{body:v,wheelMeshes:y,hubs:b}=i,x=new Rr(v.geometry,g(v.groups,o?yf(n,v):{}));e.chassis.add(x);let{interior:S,steer:C}=i,w=[];if(!S&&!C&&s){let t=Wu(s,!!i.rightHand,c);({interior:S,steer:C}=t),w.push(...t.gauges),e.owned.push(t.interior.geometry,t.steer.geometry)}if(S&&_(S),c&&s&&!S?.groups.some(e=>e.kind===`cage`)){let n=Gu(s,s.screen+Lu,t.roofed);e.owned.push(n.geometry),_(n)}if(C){let t=new H(...C.origin);if(e.steerAxis=Eg(C.geometry.attributes.position.array),e.steerWheel=new dn,e.steerWheel.position.copy(t),_(C,e.steerWheel),e.chassis.add(e.steerWheel),e.eye=Dg(t,e.steerAxis,d.height),c&&i.interior){let{pod:n,gauge:r}=Ku(t.toArray(),e.steerAxis.toArray());e.owned.push(n.geometry),_(n),w.push(r)}}w.length&&o&&Ug(e,w,a.redline),c&&Wg(e,n,v.geometry.attributes.position.array,d),y.forEach((t,r)=>{let a=new H(...t.origin),o=c?Hg(e,n,l[r],g):null;if(o)return jg(e,r,a.setY(a.y-tg),o.wheel,o.brake,Bg(n,r));let s=_(t,new dn),u=b[r];jg(e,r,a,s,u?_(u,new dn):null,i.wheels[r].camber??0)}),Kg(e);return}let l=new Qa({color:r});e.paint=l;let u=new Rr(new pi(1.7,.6,4.6),l);u.position.y=.6,e.chassis.add(u),Kg(e)}var Rg=new Map;function zg(e,t,n){if(e.kind===`box`)return ig;let r=`${t}:${n?`drift`:`stock`}`,i=Rg.get(r);if(!i){let a=n?e.wheels.map(e=>({...e,y:e.y-tg,radius:e.radius-tg,profile:Vg(t,e)})):e.wheels,o=e.car.wheels.map(e=>e.camber??0),s=n?rg(t):{...ng,camber:[(o[0]+o[1])/2,(o[2]+o[3])/2]};Rg.set(r,i=Gd(e.skin,a,s))}return i}var Bg=(e,t)=>Tp(e,t,1);function Vg(e,t){let n=Math.sign(t.x)||1,r=kp(t.radius-tg,t.outer-t.inner,ip(e).wheel,n),i=Bd(r.wheel.geometry.attributes.position.array,n);return r.wheel.geometry.dispose(),r.brake.geometry.dispose(),i}function Hg(e,t,n,r){let i=kp(n.radius-tg,n.outer-n.inner,ip(t).wheel,Math.sign(n.x)||1);return e.owned.push(i.wheel.geometry,i.brake.geometry),{wheel:new Rr(i.wheel.geometry,r(i.wheel.groups)),brake:new Rr(i.brake.geometry,r(i.brake.groups))}}function Ug(e,t,n){e.dials=Zd(t,n),e.owned.push(e.dials),e.chassis.add(e.dials.group)}function Wg(e,t,n,r){let i=Cp(t,n,r,{carbon:Ld.carbon,red:Ld.red});i.traverse(t=>{t instanceof Rr&&e.owned.push(t.geometry)}),e.chassis.add(i)}function Gg(e){vg=e,Kg(_g)}function Kg(e){for(let t of e.glass)t.opacity=vg?.13:.5}var qg=new H;function Jg(e,t){return _g.eye?(_g.chassis.updateWorldMatrix(!0,!1),qg.copy(_g.eye),qg.x-=q(Z.ayb*.004,-.04,.04),qg.z-=q(Z.axb*.003,-.03,.03),e.copy(_g.chassis.localToWorld(qg)),_g.chassis.getWorldQuaternion(t),!0):!1}var Yg={frustum:new ei,matrix:new It,sphere:new or};function Xg(e=_g){let t=e.root.parent===fd&&e.root.visible&&e.root.children.length>0;return md.updateMatrixWorld(),Yg.frustum.setFromProjectionMatrix(Yg.matrix.multiplyMatrices(md.projectionMatrix,md.matrixWorldInverse)),Yg.sphere.center.copy(e.root.position).y+=.7,Yg.sphere.radius=2.2,{model:e.shows,drift:e.drift,shown:t,inView:t&&Yg.frustum.intersectsSphere(Yg.sphere)}}var Zg=new H(0,1,0),Qg=new H,$g=new ft,e_=new ft;function t_(e){let t=Bm.brake>.1||Bm.hand;n_(_g,Z,t,e),pf(t)}function n_(e,t,n,r){e.root.position.set(t.x,ah(t.x,t.z),t.z);let[i,a]=oh(t.x,t.z);Qg.set(-i,1,-a).normalize(),$g.setFromUnitVectors(Zg,Qg),e_.setFromAxisAngle(Zg,t.th),e.root.quaternion.multiplyQuaternions($g,e_);let{fit:o}=e,s=q(t.ayb*.011,-o.roll,o.roll),c=q(-t.axb*.009,-o.pitch,o.pitch);e.chassis.rotation.z=J(e.chassis.rotation.z,s,1-Math.exp(-r*8)),e.chassis.rotation.x=J(e.chassis.rotation.x,c,1-Math.exp(-r*8));let l=Math.hypot(t.vx,t.vz);e.chassis.position.y=-o.drop+(t.onKerb?Math.sin(performance.now()*.09)*o.shake*q(l/10,0,1):0),e.wheels.forEach((e,n)=>{e.rotation.x=t.wheelRot[n]});let u=q(t.delta*eg,-o.steer[1],o.steer[0]);e.steerGroups.forEach(e=>{e&&(e.rotation.y=u)}),e.dials?.update(t.rpm,l*3.6),e.steerWheel?.quaternion.setFromAxisAngle(e.steerAxis,t.delta*$h),e.tail&&(e.tail.emissiveIntensity=n?2.4:.4)}var r_=5e3,i_=420,a_=(e,t)=>new $n(e,t).setUsage(Ge),o_=()=>[null,null,null,null],s_=(()=>{let e=new Float32Array(r_*4*3),t=new Float32Array(r_*4),n=new Uint32Array(r_*6);for(let e=0;e<r_;e++)n.set([e*4,e*4+1,e*4+2,e*4,e*4+2,e*4+3],e*6);let r=new mr;r.setAttribute(`position`,a_(e,3)),r.setAttribute(`aAlpha`,a_(t,1)),r.setIndex(new $n(n,1));let i=new Rr(r,new Xa({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,vertexShader:`attribute float aAlpha; varying float vA; void main(){ vA = aAlpha; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`varying float vA; void main(){ gl_FragColor = vec4(0.07,0.07,0.08, vA); }`}));i.frustumCulled=!1,fd.add(i);let a=()=>{r.attributes.position.needsUpdate=!0,r.attributes.aAlpha.needsUpdate=!0},o=0,s=o_();return{add(n,r,i,c,l,u,d=s){let f=-l*.11,p=c*.11,m=[r+f,i+p],h=[r-f,i-p],g=d[n];if(!(g&&Math.hypot(r-g.x,i-g.z)<.22)){if(g&&Math.hypot(r-g.x,i-g.z)<1.5){let n=o;o=(o+1)%r_;let r=e=>ah(e[0],e[1])+.02;e.set([g.L[0],r(g.L),g.L[1],m[0],r(m),m[1],h[0],r(h),h[1],g.R[0],r(g.R),g.R[1]],n*12),t.set([g.a,u,u,g.a],n*4),a()}d[n]={x:r,z:i,L:m,R:h,a:u}}},lift(e,t=s){t[e]=null},clear(){e.fill(0),t.fill(0),o=0,s.fill(null),a()}}})(),c_=(()=>{let e=new Float32Array(i_*3),t=new Float32Array(i_),n=new Float32Array(i_),r=new Float32Array(i_*3),i=new Float32Array(i_).fill(99),a=new Float32Array(i_).fill(1),o=new Float32Array(i_),s=new mr;s.setAttribute(`position`,a_(e,3)),s.setAttribute(`aSize`,a_(t,1)),s.setAttribute(`aAlpha`,a_(n,1)),s.setAttribute(`aTint`,a_(o,1));let c=new Xa({transparent:!0,depthWrite:!1,uniforms:{uScale:{value:1}},vertexShader:`attribute float aSize; attribute float aAlpha; attribute float aTint; uniform float uScale; varying float vA; varying float vT;
      void main(){ vA = aAlpha; vT = aTint; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = aSize * uScale / max(0.5, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying float vA; varying float vT; void main(){ vec2 p = gl_PointCoord - 0.5; float r = dot(p,p)*4.0; if (r > 1.0) discard;
      float a = vA * (1.0 - r) * (1.0 - r); vec3 c = mix(vec3(0.86,0.86,0.84), vec3(0.62,0.55,0.44), vT); gl_FragColor = vec4(c, a); }`}),l=new oi(s,c);l.frustumCulled=!1,fd.add(l);let u=0,d=!1;return{mat:c,emit(n,s,c,l,f,p){d=!0;let m=u;u=(u+1)%i_,e.set([n+Ju(-.2,.2),ah(n,s)+.25,s+Ju(-.2,.2)],m*3),r.set([c*.25+Ju(-.6,.6),Ju(.5,1.3),l*.25+Ju(-.6,.6)],m*3),i[m]=0,a[m]=Ju(1.4,2.6)*(.6+f*.5),o[m]=+!!p,t[m]=0},update(o){if(d){d=!1;for(let s=0;s<i_;s++){if(i[s]>a[s]){n[s]=0;continue}d=!0,i[s]+=o;let c=i[s]/a[s];r[s*3]*=1-o*1.2,r[s*3+2]*=1-o*1.2,r[s*3+1]*=1-o*.6,e[s*3]+=r[s*3]*o,e[s*3+1]+=r[s*3+1]*o,e[s*3+2]+=r[s*3+2]*o,t[s]=1.2+c*6.5,n[s]=(c<.1?c/.1:1-c)*.42}s.attributes.position.needsUpdate=!0,s.attributes.aSize.needsUpdate=!0,s.attributes.aAlpha.needsUpdate=!0,s.attributes.aTint.needsUpdate=!0}},clear(){i.fill(99),n.fill(0),s.attributes.aAlpha.needsUpdate=!0,d=!1}}})(),l_=e=>c_.update(e);function u_(e){d_(Z,dh,Bm.gas,Bm.hand,void 0,e),c_.update(e),c_.mat.uniforms.uScale.value=innerHeight*ed.getPixelRatio()*.55,uy(e)}function d_(e,t,n,r,i,a){let o=Math.sin(e.th),s=Math.cos(e.th),c=s,l=-o,u=Math.hypot(e.vx,e.vz),d=e.vx*o+e.vz*s,f=q((e.slipR-.12)*2.2,0,1)*q(u/6,0,1),p=q((e.slipF-.2)*2,0,1)*q(u/6,0,1),m=q(e.spin,0,1)*+(Math.abs(d)>.5||n>.5),h=Math.max(f,m,r&&Math.abs(d)>1?.8:0),g=u>.5?e.vx/u:o,_=u>.5?e.vz/u:s;for(let n=0;n<4;n++){let r=n<2?p*.7:h,[d,f]=t.wheels[n],m=e.x+c*d+o*f,v=e.z+l*d+s*f,y=e.surf[n],b=y===`tarmac`||y===`kerb`;if(r>.25&&b?s_.add(n,m,v,g,_,q(.25+r*.5,0,.75),i):s_.lift(n,i),n>=2){let t=!b,n=t?q(u/12,0,1)*.8:r,i=(t?n*30:Math.max(0,r-.3)*70)*a*td[nd.tier].smoke,o=Math.floor(i+Math.random()*(i%1||i));for(;o-->0;)c_.emit(m,v,e.vx,e.vz,n,t)}}}var f_=new Map,p_=fh(Rp,Bp),m_=(e={steer:0,gas:0,brake:0,hand:!0,analog:!1,assist:!0})=>Object.assign(e,{steer:0,gas:0,brake:0,hand:!0,analog:!1});function h_(e){let t=f_.get(e);return t||(t={body:Vm(),input:m_(),car:``,setup:p_,colour:0,drift:!1,wanted:``,parts:null,placed:!1,rig:null,shown:``,strips:o_()},f_.set(e,t)),t}function g_(e){let t=f_.get(e);t&&(t.rig&&Ig(t.rig),f_.delete(e))}function __(e,t,n,r){e.colour=n,e.drift=r,t!==e.car&&t!==e.wanted&&(e.wanted=t,wg(t).then(n=>{e.wanted===t&&(e.parts=n,e.setup=fh(n.spec,n.shape),e.car=n.spec.id)},n=>{console.warn(n),e.wanted===t&&(e.wanted=e.car)}))}function v_(e){for(let t of f_.values())t.placed&&Bh(e,t.input,t.body,t.setup)}function y_(e,t,n){let r=Math.sin(e.th),i=Math.cos(e.th);for(let a=0;a<4;a++){e.wheelRot[a]+=e.omega[Math.min(a,2)]*n;let[o,s]=t.wheels[a];e.surf[a]=Pm(e.x+i*o+r*s,e.z-r*o+i*s).kind}}function b_(e,t){for(let n of f_.values()){let r=(ag[n.colour]??ag[0])[1],i=`${n.parts?n.car:`box`}:${n.colour}:${n.drift}`,a=n.rig??=Ng();if(n.shown!==i&&(n.parts?Pg(a,n.parts,r,n.drift,n.setup):Fg(a,r,n.setup),n.shown=i),a.root.visible=n.placed,!n.placed)continue;let{body:o,input:s}=n;t||y_(o,n.setup,e),n_(a,o,s.brake>.1||s.hand,e),d_(o,n.setup,s.gas,s.hand,n.strips,e)}}var x_={lapNo:K(`lapNo`),lapTime:K(`lapTime`),best:K(`bestLap`),last:K(`lastLap`),lapScore:K(`lapScore`),bestScore:K(`bestScore`),pts:K(`driftPts`),mult:K(`driftMult`),box:K(`driftBox`),angle:K(`angleFill`),angleTxt:K(`angleTxt`),speed:K(`speed`),gear:K(`gear`),rpm:K(`rpmFill`),rpmBox:document.querySelector(`.rpm`)},S_=0,C_,w_={cv:K(`minimap`),bg:null,scale:1,ox:0,oz:0};function T_(e,t=!1){let n=K(`toast`);n.textContent=e,n.classList.toggle(`bad`,t),n.classList.add(`show`),clearTimeout(C_),C_=setTimeout(()=>n.classList.remove(`show`),1800)}function E_(){let e=K(`driftBox`);e.classList.add(`lost`),setTimeout(()=>e.classList.remove(`lost`),700)}function D_(e){if(e==null)return`–`;let t=Math.floor(e/60);return`${t}:${(e-t*60).toFixed(3).padStart(6,`0`)}`}function O_(){let{width:e,height:t}=w_.cv,n=1/0,r=-1/0,i=1/0,a=-1/0;for(let e=0;e<X.N;e++)n=Math.min(n,X.X[e]),r=Math.max(r,X.X[e]),i=Math.min(i,X.Z[e]),a=Math.max(a,X.Z[e]);w_.scale=Math.min((e-16)/(r-n),(t-16)/(a-i)),w_.ox=8+(e-16-(r-n)*w_.scale)/2-n*w_.scale,w_.oz=8+(t-16-(a-i)*w_.scale)/2-i*w_.scale;let o=document.createElement(`canvas`);o.width=e,o.height=t;let s=o.getContext(`2d`);s.lineCap=`round`,s.lineJoin=`round`;let c=()=>{s.beginPath();for(let e=0;e<=X.N;e+=2){let t=e%X.N,n=X.X[t]*w_.scale+w_.ox,r=X.Z[t]*w_.scale+w_.oz;e?s.lineTo(n,r):s.moveTo(n,r)}s.closePath()};s.strokeStyle=`rgba(242,240,234,0.25)`,s.lineWidth=6,c(),s.stroke(),s.strokeStyle=`rgba(242,240,234,0.85)`,s.lineWidth=2,c(),s.stroke();let[l,u]=lm(Q.startIdx,1,2),[d,f]=lm(Q.startIdx,-1,2);s.strokeStyle=`#d23a2f`,s.lineWidth=2.5,s.beginPath(),s.moveTo(l*w_.scale+w_.ox,u*w_.scale+w_.oz),s.lineTo(d*w_.scale+w_.ox,f*w_.scale+w_.oz),s.stroke(),w_.bg=o}function k_(){let e=w_.cv.getContext(`2d`);e.clearRect(0,0,w_.cv.width,w_.cv.height),w_.bg&&e.drawImage(w_.bg,0,0);for(let t of f_.values())t.placed&&A_(e,t.body,`rgba(242,240,234,0.9)`);A_(e,Z,`#f2c230`)}function A_(e,t,n){e.save(),e.translate(t.x*w_.scale+w_.ox,t.z*w_.scale+w_.oz),e.rotate(-t.th),e.fillStyle=n,e.beginPath(),e.moveTo(0,6),e.lineTo(4,-4),e.lineTo(-4,-4),e.closePath(),e.fill(),e.restore()}function j_(e){S_+=e;let t=Q.chain;if(x_.box.classList.toggle(`on`,!!t),S_<.05)return;S_=0,x_.lapNo.textContent=String(Q.lap),x_.lapTime.textContent=Q.lapStart===null?`0:00.000`:D_(Q.now-Q.lapStart),x_.best.textContent=D_(Q.best),x_.last.textContent=D_(Q.last),x_.lapScore.textContent=String(Math.round(Q.lapScore+(t?t.pts:0))),x_.bestScore.textContent=Q.bestScore===null?`–`:String(Q.bestScore),x_.pts.textContent=String(t?Math.round(t.pts):0),x_.mult.textContent=`×`+(t?t.mult:1);let n=q(Q.angle,0,90);x_.angle.style.width=`${100-n/90*100}%`,x_.angleTxt.textContent=`${Math.round(n)}°`;let r=Math.hypot(Z.vx,Z.vz)*3.6;x_.speed.textContent=String(Math.round(r)),x_.gear.textContent=Z.gear<0?`R`:String(Z.gear),x_.rpm.style.width=`${q(Z.rpm/dh.redline,0,1)*100}%`,x_.rpmBox.classList.toggle(`limit`,Z.rpm>dh.redline-400),k_()}var M_=[`Chase`,`Far chase`,`Inside`,`Bonnet`,`Overhead`],N_=()=>M_[Gm.cam]??`Chase`,P_={init:!1,pos:new H,look:new H,dir:new H},F_=0,I_={pos:new H,quat:new ft,yaw:0},L_=new ft,R_=new ft,z_=new H(0,1,0),B_=new H(1,0,0),V_=!1;function H_(){Gm.cam=(Gm.cam+1)%M_.length,Hm.set(`cam`,Gm.cam),P_.init=!1,T_(M_[Gm.cam]+` camera`)}function U_(){P_.init=!1}function W_(e){F_=e}function G_(e){return 2*Math.atan(Math.tan(e*Math.PI/360)/md.aspect)*180/Math.PI}var K_=98,q_=74,J_=84,Y_=()=>q(G_(88),60,92);function X_(e){if(!Jg(I_.pos,I_.quat))return!1;let t=Math.hypot(Z.vx,Z.vz)>3?Math.atan2(Z.vx,Z.vz)-Z.th:0;return t-=Math.round(t/qu)*qu,I_.yaw=J(I_.yaw,q(t*.45,-.55,.55),1-Math.exp(-e*3)),L_.setFromAxisAngle(z_,Math.PI+I_.yaw),R_.setFromAxisAngle(B_,-.075+(F_>0?(Math.random()-.5)*F_*.05:0)),md.position.copy(I_.pos),md.quaternion.copy(I_.quat).multiply(L_).multiply(R_),F_=Math.max(0,F_-e*2.5),md.fov=Y_(),md.updateProjectionMatrix(),P_.init=!1,!0}function Z_(e){let t=N_();if(t===`Inside`!==V_&&(V_=t===`Inside`,Gg(V_),md.near=V_?.05:.1),V_&&X_(e))return;let n=Math.sin(Z.th),r=Math.cos(Z.th),i=Math.hypot(Z.vx,Z.vz),a=ah(Z.x,Z.z),o=new H(Z.x,a,Z.z),s,c,l=62,u=1-Math.exp(-e*6),d=t===`Bonnet`||t===`Inside`;if(t===`Chase`||t===`Far chase`){let e=t===`Far chase`,a=i>2?Z.vx/i:n,u=i>2?Z.vz/i:r,d=q(i/12,0,1)*.55,f=J(n,a,d),p=J(r,u,d),m=Math.hypot(f,p)||1;P_.dir.set(f/m,0,p/m);let h=e?10.5:6.4,g=e?4.2:2.35;s=o.clone().addScaledVector(P_.dir,-h).add(new H(0,g,0)),c=o.clone().addScaledVector(P_.dir,e?4:3).add(new H(0,e?.4:.9,0)),l=(e?55:62)+q(i,0,40)*.28}else d?(s=new H(Z.x+n*.3,a+1.32,Z.z+r*.3),c=new H(Z.x+n*20,ah(Z.x+n*20,Z.z+r*20)+.9,Z.z+r*20),l=72,u=1):(s=new H(Z.x+.01,a+48,Z.z+22),c=o.clone(),l=50,u=1-Math.exp(-e*4));P_.init||=(P_.pos.copy(s),P_.look.copy(c),!0),P_.pos.lerp(s,u),P_.look.lerp(c,d?1:1-Math.exp(-e*10)),md.position.copy(P_.pos),F_>0&&(md.position.x+=(Math.random()-.5)*F_*.4,md.position.y+=(Math.random()-.5)*F_*.3,F_=Math.max(0,F_-e*2.5)),md.position.y=Math.max(md.position.y,ah(md.position.x,md.position.z)+.4),md.lookAt(P_.look);let f=Math.min(Math.max(l,Math.min(G_(q_),J_)),G_(K_));md.fov=J(md.fov,f,1-Math.exp(-e*3)),md.updateProjectionMatrix()}var Q_=32e3,$_=610,ev=520,tv=470,nv=355;function rv(e){let t=e>>>0||1;return()=>(t^=t<<13,t>>>=0,t^=t>>>17,t^=t<<5,t>>>=0,t/4294967296)}var iv=class{a;b;n;i=0;la=0;lb=0;k;g;atEnd=0;atStart=0;intoStart=0;intoEnd=0;constructor(e,t,n=7e3,r=.04){this.n=Math.max(2,Math.round(e/t*Q_)),this.a=new Float32Array(this.n),this.b=new Float32Array(this.n),this.k=1-Math.exp(-2*Math.PI*n/Q_),this.g=Math.exp(-r*e)}arrive(){this.la+=this.k*(this.a[this.i]-this.la),this.lb+=this.k*(this.b[this.i]-this.lb),this.atEnd=this.la*this.g,this.atStart=this.lb*this.g}step(){this.a[this.i]=this.intoStart,this.b[this.i]=this.intoEnd,++this.i===this.n&&(this.i=0)}},av=e=>e.start?e.pipe.atStart:e.pipe.atEnd,ov=(e,t)=>{e.start?e.pipe.intoStart=t:e.pipe.intoEnd=t},sv=class{ports;sumY;constructor(e){this.ports=e,this.sumY=e.reduce((e,t)=>e+t.y,0)}scatter(){let e=0;for(let t of this.ports)e+=t.y*av(t);let t=2*e/this.sumY;for(let e of this.ports)ov(e,t-av(e))}},cv=class{lp=0;k=1-Math.exp(-2*Math.PI*1700/Q_);up;down;keep;constructor(e,t,n){this.up=e,this.down=t,this.keep=n}scatter(){let e=av(this.up),t=av(this.down);this.lp+=this.k*(e-this.lp),ov(this.up,.5*e+.2*t),ov(this.down,this.keep*this.lp+.3*t)}},lv=class{lp=0;flow=0;k;port;constructor(e,t){this.port=e,this.k=1-Math.exp(-2*Math.PI*t/Q_)}scatter(){let e=av(this.port);this.lp+=this.k*(e-this.lp);let t=-.96*this.lp;ov(this.port,t);let n=e-t,r=n-.85*this.flow;return this.flow=n,r}},uv=class{y1=0;y2=0;a1;a2;g;constructor(e,t){let n=Math.exp(-Math.PI*e/(t*Q_)),r=2*Math.PI*e/Q_;this.a1=2*n*Math.cos(r),this.a2=-n*n,this.g=(1-n)*Math.sqrt(1-2*n*Math.cos(2*r)+n*n)}run(e){let t=this.g*e+this.a1*this.y1+this.a2*this.y2;return this.y2=this.y1,this.y1=t,t}},dv={intake:1,valves:.5,clatter:.35,thrum:2.2},fv=class{n;mix={...dv,exhaust:1};offsets;primaries;runners;pipes=[];junctions=[];turbines=[];outlet;mouths;valveEnds;runnerEnds;popPort;valves=[new uv(2900,9),new uv(4700,7)];knock=new uv(1250,3);block=[new uv(140,1.2),new uv(330,1.5)];phase=0;lastDeg;fired;amps;sample=0;noise=new Float32Array(1);jitter=new Float32Array(1);jitterCycles=1;dc=[0,0,0,0];spec;constructor(e){this.spec=e;let t=e.firing.length;this.n=t,this.offsets=[];for(let n=1;n<=t;n++)this.offsets.push(e.firing.indexOf(n)/t);this.lastDeg=Array(t).fill(0),this.fired=Array(t).fill(0),this.amps=Array(t).fill(1),this.periodic(1,Q_,1),this.primaries=e.primaries.map(e=>new iv(e,$_,9e3,.05)),this.valveEnds=this.primaries.map(e=>({pipe:e,start:!0,y:1}));let n=[];for(let t of e.groups){let r=t.length*.55,i=t.map(e=>({pipe:this.primaries[e-1],start:!1,y:1}));if(e.turbo?.perGroup){let t=this.add(new iv(.12,$_));this.junctions.push(new sv([...i,{pipe:t,start:!0,y:r}]));let a=this.add(new iv(e.downpipe,ev,6e3));this.turbines.push(new cv({pipe:t,start:!1,y:r},{pipe:a,start:!0,y:r},e.turbo.keep)),n.push({pipe:a,start:!1,y:r})}else if(e.secondary>0){let t=this.add(new iv(e.secondary,$_,8e3));this.junctions.push(new sv([...i,{pipe:t,start:!0,y:r}])),n.push({pipe:t,start:!1,y:r})}else n.push(...i)}let r=this.add(new iv(e.pipe,ev,5500));if(e.turbo&&!e.turbo.perGroup){let t=this.add(new iv(.15,$_));this.junctions.push(new sv([...n,{pipe:t,start:!0,y:1.6}]));let i=this.add(new iv(e.downpipe,ev,6e3));this.turbines.push(new cv({pipe:t,start:!1,y:1.6},{pipe:i,start:!0,y:1.6},e.turbo.keep)),this.junctions.push(new sv([{pipe:i,start:!1,y:1.6},{pipe:r,start:!0,y:1.6}]))}else this.junctions.push(new sv([...n,{pipe:r,start:!0,y:1.6}]));this.popPort={pipe:r,start:!0,y:1.6};let{length:i,ratio:a,packing:o}=e.muffler,s=this.add(new iv(i,ev,2600-o*1800,.4+o*2.5)),c=this.add(new iv(e.tail,tv,7e3));this.junctions.push(new sv([{pipe:r,start:!1,y:1.6},{pipe:s,start:!0,y:1.6*a}])),this.junctions.push(new sv([{pipe:s,start:!1,y:1.6*a},{pipe:c,start:!0,y:1.6}])),this.outlet=new lv({pipe:c,start:!1,y:1.6},2200),this.runners=this.primaries.map(()=>new iv(e.intake.runner,nv,e.intake.itb?9e3:2500,.1)),this.runnerEnds=this.runners.map(e=>({pipe:e,start:!0,y:1})),this.mouths=this.runners.map(t=>new lv({pipe:t,start:!1,y:1},e.intake.itb?3200:1400))}add(e){return this.pipes.push(e),e}periodic(e,t,n){let r=rv(n);this.jitterCycles=e,this.jitter=new Float32Array(e*this.n);for(let e=0;e<this.jitter.length;e++)this.jitter[e]=(r()+r()+r()-1.5)*2;this.noise=new Float32Array(t);let i=0;for(let e=0;e<2;e++)for(let n=0;n<t;n++)i+=.5*(r()*2-1-i),e&&(this.noise[n]=i*1.7);this.sample=0}run(e,t,n,r,i,a){let{spec:o,n:s,mix:c}=this,l=i.rpm/120/Q_,u=i.rpm*6/Q_,d=Math.max(3,i.rpm*6*(62e-5-22e-5*Math.min(1.4,i.load))),f=360+o.overlap/2,p=360-o.overlap/2,m=f-o.evo,h=o.ivc-p,g=Math.max(0,Math.min(1,(o.idle*2.2-i.rpm)/(o.idle*1.4))),_=o.jitter[0]*g+o.jitter[1]*(1-g),v=.04+Math.min(1.5,i.load)*i.burn,y=.18+.3*Math.min(1.3,i.load),b=(.1+.9*i.throttle)*o.intake.level*(.6+.4*Math.min(1.2,i.load)),x=o.tick*(.35+.65*(i.rpm/o.redline)),S=.06+.12*Math.min(1,i.load*i.burn),C=this.noise.length;for(let w=0;w<r;w++){for(let e of this.pipes)e.arrive();for(let e of this.primaries)e.arrive();for(let e of this.runners)e.arrive();let r=this.noise[this.sample%C];this.phase+=l,this.phase>=1&&--this.phase;let T=0,E=0;for(let e=0;e<s;e++){let t=this.phase-this.offsets[e];t<0&&(t+=1);let n=t*720,a=this.lastDeg[e];if(this.lastDeg[e]=n,n<a){this.fired[e]++;let t=this.jitter[(this.fired[e]%this.jitterCycles*s+e)%this.jitter.length],n=1+t*_;o.lope>0&&t>2.2-1.6*o.lope*g&&(n*=.35),this.amps[e]=Math.max(.1,n)}(a<f&&n>=f||a<o.ivc&&n>=o.ivc)&&(T+=1+.25*r);let c=0;if(n>=o.evo&&n<f){let t=n-o.evo,i=t/d,a=i<14?i*Math.exp(1-i):0,s=n>=180?Math.sin((n-180)/180*Math.PI):0,l=Math.min(1,(m-t)/25);c=(this.amps[e]*v*a*(1+S*r)+y*s*(1+.04*r))*l}let l=this.valveEnds[e];ov(l,(c===0?.92:.55)*l.pipe.atStart+c),n<60&&(E+=this.amps[e]*i.load*i.burn*Math.sin(n/60*Math.PI));let u=0,x=.95;if(n>=p&&n<o.ivc){let e=Math.sin((n-p)/h*Math.PI);u=-b*e*e*(1+.08*r),x=.35}else n>=o.ivc&&n<o.ivc+40&&(u=b*.55*Math.exp(-(n-o.ivc)/7));let C=this.runnerEnds[e];ov(C,x*C.pipe.atStart+u)}for(let e of this.junctions)e.scatter();for(let e of this.turbines)e.scatter();a&&(this.popPort.pipe.intoStart+=a[n+w]);let D=this.outlet.scatter()*c.exhaust,O=0;for(let e of this.mouths)O+=e.scatter();for(let e of this.pipes)e.step();for(let e of this.primaries)e.step();for(let e of this.runners)e.step();let ee=this.valves[0].run(T*x)*.6+this.valves[1].run(T*x)*.4,k=this.knock.run(E*u),te=this.block[0].run(E)+this.block[1].run(E)*.5,ne=O*c.intake+ee*c.valves+k*c.clatter+te*c.thrum*.02;this.dc[0]=.9995*this.dc[0]+D-this.dc[1],this.dc[1]=D,D=this.dc[0],this.dc[2]=.9995*this.dc[2]+ne-this.dc[3],this.dc[3]=ne,ne=this.dc[2],e[n+w]=D,t[n+w]=ne,this.sample++}}};function pv(e){let t=[Math.round(e.idle*.85),e.idle,1250,1600,2e3];for(let n=2500;n<=e.redline+500;n+=500)t.push(n);return t}var mv=e=>Math.min(1,Math.max(0,(e-1800)/2200));function hv(e,t,n){if(n)return{rpm:t,load:e.turbo?1+.45*mv(t):1,burn:1,throttle:1};let r=Math.max(0,Math.min(1,(e.idle*1.8-t)/(e.idle*.8)));return{rpm:t,load:.14+.08*r,burn:r,throttle:.03}}function gv(e,t,n,r){let i=Math.max(2,Math.round((t<1400?.9:.5)*t/120)),a=Math.round(i*120*Q_/t),o=i*120*Q_/a,s=new fv(e);s.periodic(i,a,r);let c=hv(e,o,n),l=Math.max(1,Math.ceil(.25*Q_/a)),u=[new Float32Array(a),new Float32Array(a)];for(let e=0;e<l;e++)s.run(u[0],u[1],0,a,c);let d={rpm:o,exhaust:new Float32Array(a),bay:new Float32Array(a)};return s.run(d.exhaust,d.bay,0,a,c),d}function _v(e,t,n,r){let i=Math.round(Q_*.35),a=new Float32Array(i),o=rv(r),s=(e,n)=>{for(let r=0;e+r<i&&r<t*30;r++){let i=r/t;a[e+r]+=n*(i*Math.exp(1-i)+.35*(o()*2-1)*Math.exp(-r/(Q_*.004)))}};s(40,1),n&&s(40+Math.round(n*Q_),.55);let c=new fv(e),l=new Float32Array(i),u=new Float32Array(i);return c.run(l,u,0,i,{rpm:0,load:0,burn:0,throttle:0},a),l}function vv(e){let t=.75,n=Math.round(Q_*2.4),r=[new Float32Array(n),new Float32Array(n)],i=new fv(e);i.periodic(64,Q_,7);let a=0,o=0,s=rv(11);for(let c=0;c<n;c+=64){let l=c/Q_,u=Math.min(64,n-c),d,f=0;if(l<t)d=205*(1+.25*Math.sin(2*Math.PI*a*i.n));else{let n=l-t;f=Math.min(1,n/.12),d=n<.28?205+1495*(n/.28)**.7:e.idle+(1700-e.idle)*Math.exp(-(n-.28)/.35)}a=(a+d/120*(u/Q_))%1,i.run(r[0],r[1],c,u,{rpm:d,load:l<t?.1:.3,burn:f,throttle:l<t?.02:.15});let p=l<.83,m=p?1:Math.exp(-(l-t-.08)/.12),h=p?d/60*120:410*(1+.6*(1-m));for(let e=0;e<u;e++){o+=h/Q_;let t=Math.min(1,(c+e)/(Q_*.05)),n=Math.sin(2*Math.PI*o)+.5*Math.sin(4*Math.PI*o)+.3*Math.sin(6*Math.PI*o);r[1][c+e]+=.06*t*m*n*(1+.4*(s()*2-1))}}return{out:r,catchAt:t}}function yv(e,t){let n=1e-9;for(let t of e)for(let e=0;e<t.length;e++)n=Math.max(n,Math.abs(t[e]));let r=t/n;for(let t of e)for(let e=0;e<t.length;e++)t[e]*=r}function bv(e){let t=pv(e),n=t.map((t,n)=>gv(e,t,!0,101+n)),r=t.map((t,n)=>gv(e,t,!1,301+n)),i=[_v(e,5,0,1),_v(e,8,.035,2),_v(e,12,0,3),_v(e,18,.05,4)],a=vv(e),o=[...n,...r].map(e=>e.exhaust),s=[...n,...r].map(e=>e.bay),c=xv(n.map(e=>e.exhaust)),l=xv(n.map(e=>e.bay));return Sv(o,.5/c),Sv(s,.5/l),Sv([a.out[0]],.5/c),Sv([a.out[1]],.5/l),yv(i,.8),{rate:Q_,on:n,off:r,pops:i,starter:a.out,catchAt:a.catchAt}}function xv(e){let t=1e-9;for(let n of e)for(let e=0;e<n.length;e++)t=Math.max(t,Math.abs(n[e]));return t}function Sv(e,t){for(let n of e)for(let e=0;e<n.length;e++)n[e]*=t}var Cv={r32:{engine:{firing:[1,5,3,6,2,4],idle:950,redline:8e3,evo:120,ivc:610,overlap:46,primaries:[.36,.31,.38,.37,.3,.36],groups:[[1,2,3],[4,5,6]],secondary:0,turbo:{perGroup:!0,keep:.55},downpipe:.7,pipe:2.4,muffler:{length:.5,ratio:1.6,packing:.5},tail:.4,intake:{runner:.2,itb:!1,level:.25},jitter:[.08,.03],lope:.15,tick:.5},turbo:{whistle:[2100,7400],twin:!0,lift:`flutter`,screamer:!1},dogBox:!1,pops:.5},e30:{engine:{firing:[1,5,3,6,2,4],idle:900,redline:8e3,evo:122,ivc:606,overlap:60,primaries:[.52,.5,.53,.51,.49,.52],groups:[[1,2,3],[4,5,6]],secondary:.55,downpipe:0,pipe:1.6,muffler:{length:.45,ratio:2,packing:.4},tail:.4,intake:{runner:.28,itb:!0,level:.9},jitter:[.09,.03],lope:.25,tick:.6},turbo:null,dogBox:!1,pops:.6},"180sx":{engine:{firing:[1,5,3,6,2,4],idle:900,redline:7800,evo:118,ivc:610,overlap:48,primaries:[.4,.38,.37,.37,.38,.4],groups:[[1,2,3,4,5,6]],secondary:0,turbo:{perGroup:!1,keep:.5},downpipe:.8,pipe:2.3,muffler:{length:.45,ratio:1.7,packing:.45},tail:.35,intake:{runner:.22,itb:!1,level:.3},jitter:[.09,.03],lope:.3,tick:.45},turbo:{whistle:[1500,5600],twin:!1,lift:`vent`,screamer:!0},dogBox:!1,pops:.75},e36:{engine:{firing:[1,5,3,6,2,4],idle:850,redline:7200,evo:116,ivc:604,overlap:42,primaries:[.42,.4,.41,.41,.4,.42],groups:[[1,2,3,4,5,6]],secondary:0,turbo:{perGroup:!1,keep:.5},downpipe:.9,pipe:2.4,muffler:{length:.5,ratio:1.8,packing:.5},tail:.4,intake:{runner:.3,itb:!1,level:.3},jitter:[.08,.03],lope:.2,tick:.4},turbo:{whistle:[1300,5e3],twin:!1,lift:`vent`,screamer:!0},dogBox:!1,pops:.65},v240:{engine:{firing:[1,3,4,2],idle:850,redline:6800,evo:116,ivc:600,overlap:40,primaries:[.3,.24,.24,.3],groups:[[1,2,3,4]],secondary:0,turbo:{perGroup:!1,keep:.45},downpipe:.8,pipe:2.4,muffler:{length:.45,ratio:1.8,packing:.45},tail:.4,intake:{runner:.3,itb:!1,level:.3},jitter:[.12,.04],lope:.4,tick:.5},turbo:{whistle:[1e3,4200],twin:!1,lift:`flutter`,screamer:!1},dogBox:!1,pops:.55},fd:{engine:{firing:[1,2,3,4],idle:1e3,redline:9e3,evo:100,ivc:620,overlap:30,primaries:[.45,.48,.45,.48],groups:[[1,2,3,4]],secondary:0,turbo:{perGroup:!1,keep:.55},downpipe:.7,pipe:2.1,muffler:{length:.4,ratio:1.6,packing:.35},tail:.35,intake:{runner:.25,itb:!1,level:.4},jitter:[.16,.05],lope:.8,tick:0},turbo:{whistle:[1600,6200],twin:!1,lift:`vent`,screamer:!0},dogBox:!1,pops:1}},wv=e=>Cv[e]??Cv.r32,Tv={Chase:{level:1,exhaust:1,exhaustTone:14e3,boom:0,bay:.45,bayTone:5e3,turbo:.55,tyres:1,tyreTone:9e3,ground:1,wind:.5,gears:.4},"Far chase":{level:.85,exhaust:.9,exhaustTone:8e3,boom:0,bay:.32,bayTone:3500,turbo:.4,tyres:.85,tyreTone:6500,ground:.8,wind:.4,gears:.25},Inside:{level:.95,exhaust:.6,exhaustTone:1500,boom:7,bay:.95,bayTone:4200,turbo:.9,tyres:.5,tyreTone:2600,ground:.7,wind:.3,gears:1},Bonnet:{level:1,exhaust:.5,exhaustTone:2600,boom:2,bay:1.15,bayTone:9e3,turbo:1,tyres:.75,tyreTone:5e3,ground:.8,wind:.75,gears:.6},Overhead:{level:.7,exhaust:.8,exhaustTone:5e3,boom:0,bay:.3,bayTone:2500,turbo:.3,tyres:.75,tyreTone:4500,ground:.6,wind:.15,gears:.15}},Ev=2.4,Dv=.3,Ov=null,kv=null,Av=null,jv=null,Mv=new Map,Nv=0,Pv=0,Fv=0,Iv=1,Lv=!1,Rv=0,zv=-1,Bv=-1,Vv=!0,Hv=null,Uv=null,Wv=0,Gv=[],Kv=0;function qv(e){if(Av?.id===e)return;let t=wv(e);Av={id:e,sound:t,bank:null,on:[],off:[],pops:[],starter:null},Vv=!0,ny();let n=(e,t)=>{Av?.id===e&&(Av.bank=t,kv&&Jv(kv.ctx))},r=()=>setTimeout(()=>n(e,bv(t.engine)),30);try{jv??=new Worker(new URL(new URL(`engine-worker-D-6FoG7R.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),jv.onmessage=e=>n(e.data.id,e.data.bank),jv.onerror=()=>{jv=null,r()},jv.postMessage({id:e})}catch{r()}}function Jv(e){let t=Av?.bank;if(!Av||!t)return;let n=(n,r)=>{let i=e.createBuffer(2,n.length,t.rate);return i.getChannelData(0).set(n),i.getChannelData(1).set(r),i};Av.on=t.on.map(e=>n(e.exhaust,e.bay)),Av.off=t.off.map(e=>n(e.exhaust,e.bay)),Av.pops=t.pops.map(n=>{let r=e.createBuffer(1,n.length,t.rate);return r.getChannelData(0).set(n),r}),Av.starter=n(t.starter[0],t.starter[1])}function Yv(){if(Ov)Ov.resume();else{try{Ov=new(window.AudioContext||window.webkitAudioContext)}catch{return}Xv(Ov)}}function Xv(e){kv=$v(e),Av?.bank&&Jv(e),Qv()}function Zv(){Ov?.suspend()}function Qv(){kv&&kv.master.gain.setTargetAtTime(Wm.sound?.9:0,kv.ctx.currentTime,.05)}function $v(e){let t=(t=0,n)=>{let r=e.createGain();return r.gain.value=t,n&&r.connect(n),r},n=(t,n,r=.7,i)=>{let a=e.createBiquadFilter();return a.type=t,a.frequency.value=n,a.Q.value=r,i&&a.connect(i),a},r=(t,n)=>{let r=e.createOscillator();return r.type=t,r.connect(n),r.start(),r},i=e.createBuffer(1,e.sampleRate*2,e.sampleRate),a=i.getChannelData(0);for(let e=0;e<a.length;e++)a[e]=Math.random()*2-1;let o=t=>{let n=e.createBufferSource();return n.buffer=i,n.loop=!0,n.start(0,t),n},s=e.createDynamicsCompressor();s.threshold.value=-9,s.knee.value=6,s.ratio.value=10,s.attack.value=.002,s.release.value=.2,s.connect(e.destination);let c=t(Wm.sound?.9:0,s),l=t(.85,n(`highpass`,45,.7,c)),u=n(`lowpass`,14e3,.6,l),d=e.createBiquadFilter();d.type=`peaking`,d.frequency.value=90,d.Q.value=.9,d.gain.value=0,d.connect(u);let f=t(1,d),p=t(1,d),m=n(`lowpass`,5e3,.6,l),h=t(.45,m),g=e.createChannelSplitter(2);g.connect(f,0),g.connect(h,1);let _=t(1,g),v=t(0,c),y=e.createWaveShaper(),b=new Float32Array(512);for(let e=0;e<b.length;e++)b[e]=Math.tanh((e/256-1)*3);y.curve=b,y.connect(v),f.connect(n(`highpass`,650,.7,y));let x=n(`lowpass`,900,2.5,_),S=t(0,x),C={gain:S,saw:r(`sawtooth`,S),sub:r(`square`,t(.35,S)),tone:x},w=t(.55,c),T=t(0,w),E={gain:T,a:r(`sine`,T),b:r(`sine`,T),air:n(`bandpass`,3e3,9),airGain:t(0,w)};E.air.connect(E.airGain),o(.31).connect(E.air);let D=t(0,w),O={gain:D,filter:n(`bandpass`,1800,.8,D)};o(.77).connect(O.filter);let ee=t(.4,c),k=t(0,ee),te={gain:k,a:r(`triangle`,k),b:r(`triangle`,k)},ne=n(`lowpass`,9e3,.6,c),A=t(1,ne),j=o(.05),M=[0,1].map(e=>{let i=t(0,A),a=n(`bandpass`,1100,18,i),s=n(`bandpass`,1650,11,i),c=t(0,i),l=r(`sine`,c),u=t(0,A),d=n(`bandpass`,1500,.6,u),f=e?o(1.13):j;return f.connect(a),f.connect(s),f.connect(d),{squeal:i,bandA:a,bandB:s,tone:l,toneGain:c,roar:u,roarFilter:d}}),N=t(1,c),re=t(0,N);o(.53).connect(n(`bandpass`,2600,.6,re));let ie=t(0,N),ae=e.createBufferSource();ae.buffer=ey(e),ae.loop=!0,ae.connect(n(`lowpass`,5e3,.5,ie)),ae.start();let oe=t(0,N),se=n(`lowpass`,700,.5,oe);o(1.41).connect(se);let ce=t(0,N),le=r(`square`,n(`lowpass`,180,.8,ce)),P=t(0,c),ue=n(`lowpass`,400,.5,P);o(.97).connect(ue);let de=t(0,c),fe=n(`bandpass`,3200,3,de),pe=n(`bandpass`,5100,4,de),me=o(1.67);me.connect(fe),me.connect(pe);let he=t(.55,c);return{ctx:e,master:c,engineIn:_,exhaust:f,boom:d,exhaustTone:u,bay:h,bayTone:m,popIn:p,wastegate:v,standIn:C,turbo:w,whistle:E,whoosh:O,gears:ee,whine:te,tyres:A,tyreTone:ne,axles:M,ground:N,gravel:{gain:re,crunch:ae,crunchGain:ie},grass:{gain:oe,filter:se},kerb:{gain:ce,osc:le},wind:{gain:P,filter:ue},scrape:{gain:de,a:fe,b:pe,kind:null},impacts:he,noise:i,ping:ty(e)}}function ey(e){let t=e.createBuffer(1,Math.round(e.sampleRate*1.5),e.sampleRate),n=t.getChannelData(0);for(let t=0;t<260;t++){let t=Math.floor(Math.random()*n.length),r=Math.random()**2,i=e.sampleRate*(8e-4+Math.random()*.003);for(let e=0;e<i*5&&t+e<n.length;e++)n[t+e]+=r*(Math.random()*2-1)*Math.exp(-e/i)}return t}function ty(e){let t=e.createBuffer(1,Math.round(e.sampleRate*.08),e.sampleRate),n=t.getChannelData(0);for(let t=0;t<n.length;t++){let r=t/e.sampleRate;n[t]=(Math.sin(2*Math.PI*3300*r)+.6*Math.sin(2*Math.PI*5150*r)+.3*Math.sin(2*Math.PI*7900*r))*Math.exp(-r/.012)*.5}return t}function ny(){for(let e of Mv.values()){try{e.source.stop()}catch{}e.gain.disconnect()}Mv.clear(),Hv?.stop(),Hv=null}function ry(e,t,n,r,i,a,o){if(!kv)return;let s=Mv.get(e);if(!s&&r>5e-4){let r=kv.ctx.createBufferSource();r.buffer=t,r.loop=!0,r.playbackRate.value=i/n;let o=kv.ctx.createGain();o.gain.value=0,r.connect(o).connect(kv.engineIn),r.start(a,Math.random()*t.duration),s={source:r,gain:o,loopRpm:n,quietSince:-1},Mv.set(e,s)}s&&(s.gain.gain.setTargetAtTime(r,a,o?.006:.025),s.source.playbackRate.setTargetAtTime(i/n,a,.012),r>5e-4?s.quietSince=-1:s.quietSince<0?s.quietSince=a:a-s.quietSince>Dv&&(s.source.stop(),s.gain.disconnect(),Mv.delete(e)))}function iy(e,t){if(!kv||!Av?.pops.length)return;let n=kv.ctx.createBufferSource();n.buffer=Av.pops[Math.floor(Math.random()*Av.pops.length)],n.playbackRate.value=.88+Math.random()*.3;let r=kv.ctx.createGain();r.gain.value=e,n.connect(r).connect(kv.popIn),n.start(t),Gv.push(n),n.onended=()=>{r.disconnect(),Gv.splice(Gv.indexOf(n),1)}}function ay(e,t){let n=Math.round(e*(2+Math.random()*5)),r=t+.03+Math.random()*.05;for(let t=0;t<n;t++)iy(e*(.35+.65*Math.random())*.82**t,r),r+=.03+Math.random()*.14}function oy(e,t){if(!kv)return;let n=kv.ctx,r=.22+e*.45,i=n.createBufferSource();i.buffer=kv.noise,i.loop=!0;let a=n.createBiquadFilter();a.type=`bandpass`,a.Q.value=1.3,a.frequency.setValueAtTime(4300,t),a.frequency.exponentialRampToValueAtTime(1500,t+r);let o=n.createGain(),s=.25+e*.5;o.gain.setValueAtTime(1e-4,t),o.gain.exponentialRampToValueAtTime(s,t+.01),o.gain.exponentialRampToValueAtTime(s*.4,t+r*.5),o.gain.exponentialRampToValueAtTime(1e-4,t+r),i.connect(a).connect(o).connect(kv.turbo),i.start(t,Math.random()*1.5),i.stop(t+r);let c=n.createOscillator();c.frequency.setValueAtTime(3100,t),c.frequency.exponentialRampToValueAtTime(1300,t+.07);let l=n.createGain();l.gain.setValueAtTime(1e-4,t),l.gain.exponentialRampToValueAtTime(.06*e,t+.005),l.gain.exponentialRampToValueAtTime(1e-4,t+.08),c.connect(l).connect(kv.turbo),c.start(t),c.stop(t+.09)}function sy(e,t){if(!kv)return;let n=kv.ctx,r=.35+e*.4,i=Math.round(r*1e3),a=new Float32Array(i),o=0;for(;o<r;){let e=24-o/r*11,t=(.5+.5*Math.random())*(1-o/r)**1.3;for(let e=0;e<9&&Math.round((o+e/1e3)*1e3)<i;e++)a[Math.round((o+e/1e3)*1e3)]=t*Math.exp(-e/3);o+=1/e}let s=n.createBufferSource();s.buffer=kv.noise,s.loop=!0;let c=n.createBiquadFilter();c.type=`bandpass`,c.frequency.value=850+250*e,c.Q.value=2.2;let l=n.createGain();l.gain.value=0,l.gain.setValueCurveAtTime(a.map(t=>t*(.5+.6*e)),t,r),s.connect(c).connect(l).connect(kv.turbo),s.start(t,Math.random()*1.5),s.stop(t+r+.05)}function cy(e,t){if(!kv)return;let n=kv.ctx,r=n.createOscillator();r.frequency.setValueAtTime(110,t),r.frequency.exponentialRampToValueAtTime(55,t+.06);let i=n.createGain();if(i.gain.setValueAtTime(1e-4,t),i.gain.exponentialRampToValueAtTime(e?.35:.2,t+.004),i.gain.exponentialRampToValueAtTime(1e-4,t+.09),r.connect(i).connect(kv.gears),r.start(t),r.stop(t+.1),e){let e=n.createBufferSource();e.buffer=kv.noise;let r=n.createBiquadFilter();r.type=`bandpass`,r.frequency.value=2600,r.Q.value=4;let i=n.createGain();i.gain.setValueAtTime(.5,t),i.gain.exponentialRampToValueAtTime(1e-4,t+.035),e.connect(r).connect(i).connect(kv.gears),e.start(t,Math.random()*1.5),e.stop(t+.04)}}function ly(e,t){if(!kv||!Wm.sound)return;let n=kv.ctx,r=n.currentTime,i=q(e/10,.12,1)*1.6,a=(e,t,a,o)=>{let s=n.createOscillator();s.frequency.setValueAtTime(e,r),s.frequency.exponentialRampToValueAtTime(t,r+o);let c=n.createGain();c.gain.setValueAtTime(1e-4,r),c.gain.exponentialRampToValueAtTime(a*i,r+.004),c.gain.exponentialRampToValueAtTime(1e-4,r+o),s.connect(c).connect(kv.impacts),s.start(r),s.stop(r+o+.02)},o=(e,t,a,o,s,c=0)=>{let l=n.createBufferSource();l.buffer=kv.noise;let u=n.createBiquadFilter();u.type=e,u.frequency.value=t,u.Q.value=a;let d=n.createGain();d.gain.setValueAtTime(1e-4,r+c),d.gain.exponentialRampToValueAtTime(o*i,r+c+.003),d.gain.exponentialRampToValueAtTime(1e-4,r+c+s),l.connect(u).connect(d).connect(kv.impacts),l.start(r+c,Math.random()*1.5),l.stop(r+c+s+.02)};if(a(85,42,.45,.22),o(`bandpass`,1300,.9,.3*(t===`tyres`?.3:1),.12),t===`rail`)[[190,.3,.9],[517,.26,.6],[862,.2,.45],[1371,.14,.3],[2236,.09,.2]].forEach(([e,t,n])=>a(e,e*.995,t,n));else if(t===`concrete`||t===`solid`||t===`building`){o(`lowpass`,2400,.5,.5,.25),a(55,35,.4,.3);for(let e=0;e<4;e++)o(`bandpass`,2e3+Math.random()*2500,2,.12,.03,.05+Math.random()*.3)}else a(70,38,.5,.3),o(`lowpass`,500,.6,.3,.1)}function uy(e){if(!kv)return;let t=kv,n=t.ctx.currentTime,r=Gm.mode===`play`,i=Tv[N_()],a=Math.hypot(Z.vx,Z.vz),o=Av?.sound,s=(e,t,r=.05)=>e.setTargetAtTime(t,n,r);s(t.master.gain,Wm.sound?.9*i.level:0,.15),s(t.exhaust.gain,i.exhaust,.15),s(t.exhaustTone.frequency,i.exhaustTone,.15),s(t.boom.gain,i.boom,.15),s(t.bay.gain,i.bay*(o?.engine.intake.itb?1.2:1),.15),s(t.bayTone.frequency,i.bayTone,.15),s(t.turbo.gain,i.turbo,.15),s(t.tyres.gain,i.tyres,.15),s(t.tyreTone.frequency,i.tyreTone,.15),s(t.ground.gain,i.ground,.15),s(t.gears.gain,i.gears,.15);let c=Z.rpm,l=r?Z.throttle:0,u=r&&Z.cut,d=u?0:l,f=Av&&Av.on.length>0;if(r&&Vv&&f&&Av.starter){Vv=!1;let e=t.ctx.createBufferSource();e.buffer=Av.starter,Uv=t.ctx.createGain(),Uv.gain.value=1,e.connect(Uv).connect(t.engineIn),e.start(n),Hv=e,Wv=n+(Av.bank?.catchAt??.75)+1.1}else r&&Vv&&!f&&(Vv=!1);Wv>n&&(l>.25||a>3)&&(Wv=n,Uv?.gain.setTargetAtTime(0,n,.05));let p=Wv>n;if(!p&&Uv&&Hv){Uv.gain.setTargetAtTime(0,n,.15);let e=Hv;Hv=null,e.stop(n+.8)}if(f){s(t.standIn.gain.gain,0,.1);let e=Av.bank.on.map(e=>e.rpm),r=0;for(;r<e.length-2&&e[r+1]<c;)r++;let i=q((c-e[r])/(e[r+1]-e[r]),0,1),a=Math.cos(i*Math.PI/2),o=Math.sin(i*Math.PI/2),l=Math.sin(d*Math.PI/2),f=Math.cos(d*Math.PI/2)*Ev,m=dh.turbo?q(Z.boost/Math.max(.05,q((c-1800)/2200,0,1)),0,1):1,h=+!p,g=u!==Lv;for(let t=0;t<e.length;t++){let i=t===r?a:t===r+1?o:0;ry(`on`+t,Av.on[t],e[t],i*l*(.7+.3*m)*h,c,n,g),ry(`off`+t,Av.off[t],e[t],i*f*h,c,n,g)}}else{let e=c/60*2;s(t.standIn.saw.frequency,e,.02),s(t.standIn.sub.frequency,e/2,.02),s(t.standIn.tone.frequency,500+l*1800+c*.12,.04),s(t.standIn.gain.gain,r?.05+l*.09:.02,.05)}let m=o?.pops??0;(l>Pv||n-Fv>.35)&&(Pv=l,Fv=n);let h=dh.redline;if(r&&m>0&&f&&(l<.15&&Nv>=.15&&Pv>.6&&c>h*.5&&ay(m*q(c/h,0,1),n),l<.1&&c>h*.42&&Math.random()<m*2.2*(c/h)**2*e&&iy(m*(.15+.3*Math.random()),n),u&&!Lv&&n-Bv>.08&&Math.random()<m*.6&&(Bv=n,iy(m*(.6+.4*Math.random()),n+.01))),l>.4)for(let e of Gv.splice(0))try{e.stop()}catch{}let g=o?.turbo;if(g&&r){Rv=Z.boost>Rv?Z.boost:Math.max(Z.boost,Rv*Math.exp(-e/1.3)),Kv+=(Math.random()-.5)*e*4,Kv*=Math.exp(-e*3);let r=J(g.whistle[0],g.whistle[1],Rv**.8)*(1+.01*Kv);if(s(t.whistle.a.frequency,r,.03),s(t.whistle.b.frequency,r*(g.twin?1.035:2.01),.03),s(t.whistle.air.frequency,r,.03),s(t.whistle.gain.gain,Rv**1.5*(.012+.02*l),.05),s(t.whistle.airGain.gain,Rv**1.5*(.05+.08*l),.05),s(t.whoosh.gain.gain,Rv*l*q(c/h,0,1)*.07,.06),s(t.whoosh.filter.frequency,1200+1300*Rv,.06),l<.35&&Nv>=.35&&Z.boost>.3&&n-zv>.6){zv=n;let e=q(Z.boost,0,1)*(Z.shiftT>0?.7:1);g.lift===`vent`?oy(e,n):sy(e,n)}let a=g.screamer?q((Z.boost-.85)/.15,0,1)*q((l-.7)/.3,0,1):0;s(t.wastegate.gain,a*.22*i.exhaust,.04)}else s(t.whistle.gain.gain,0,.1),s(t.whistle.airGain.gain,0,.1),s(t.whoosh.gain.gain,0,.1),s(t.wastegate.gain,0,.05);if(o?.dogBox&&r){let e=c/60*23;s(t.whine.a.frequency,e,.02),s(t.whine.b.frequency,e*[.45,.61,.74,.87,1,1][q(Z.gear,1,6)-1],.02),s(t.whine.gain.gain,.012+.03*q(c/h,0,1),.05)}else s(t.whine.gain.gain,0,.1);r&&Z.gear!==Iv&&cy(!!o?.dogBox,n),fy(t,n,a,r),py(t,n,a,r,e),Nv=l,Iv=Z.gear,Lv=u}var dy=(e,t,n)=>{let r=q((n-e)/(t-e),0,1);return r*r*(3-2*r)};function fy(e,t,n,r){let i=dh.m*9.81/4;for(let a=0;a<2;a++){let o=e.axles[a],[s,c]=a?[2,3]:[0,1],l=e=>e===`tarmac`||e===`kerb`,u=(l(Z.surf[s])?.5:0)+(l(Z.surf[c])?.5:0),d=Math.max(Z.slip[s],Z.slip[c]),f=Math.max(Z.slide[s],Z.slide[c]),p=Math.sqrt(q((Z.load[s]+Z.load[c])/(2*i),0,2)),m=q(f/2.5,0,1),h=dy(4,10,d)*(1-q(n/12,0,1)),g=r?dy(.8,1.4,d)*(1-.55*dy(5,14,d))*m*p*u:0,_=r?(dy(1.6,4,d)*q(f/9,0,1)+h*.6)*p*u:0,v=J(1450,980,dy(1,4,d))*(1+.015*Math.sin(t*(23+a*7))+.012*Math.sin(t*61));o.bandA.frequency.setTargetAtTime(v,t,.05),o.bandB.frequency.setTargetAtTime(v*1.52,t,.05),o.tone.frequency.setTargetAtTime(v,t,.05),o.squeal.gain.setTargetAtTime(g*(a?.32:.22),t,.05),o.toneGain.gain.setTargetAtTime(.025*g,t,.05),o.roar.gain.setTargetAtTime(_*(a?.11:.06),t,.06),o.roarFilter.frequency.setTargetAtTime(J(1700,650,h),t,.08)}}function py(e,t,n,r,i){let a=e=>Z.surf.filter(t=>t===e).length/4,o=r?a(`gravel`):0,s=r?a(`grass`):0,c=q(Math.max(n,Z.slide[2],Z.slide[3])/15,0,1.5);if(e.gravel.gain.gain.setTargetAtTime(o*c*.1,t,.06),e.gravel.crunchGain.gain.setTargetAtTime(o*c*.5,t,.06),e.gravel.crunch.playbackRate.setTargetAtTime(.5+c*.9,t,.1),o>0&&Math.random()<o*n*.35*i){let n=e.ctx.createBufferSource();n.buffer=e.ping,n.playbackRate.value=.7+Math.random()*.8;let r=e.ctx.createGain();r.gain.value=.05+Math.random()*.12,n.connect(r).connect(e.ground),n.start(t)}e.grass.gain.gain.setTargetAtTime(s*c*.22,t,.08),e.grass.filter.frequency.setTargetAtTime(400+n*30,t,.1);let l=r?Z.onKerb/4:0;e.kerb.osc.frequency.setTargetAtTime(Math.max(5,n),t,.03),e.kerb.gain.gain.setTargetAtTime(l*q(n/5,0,1)*.3,t,.04);let u=Tv[N_()];e.wind.gain.gain.setTargetAtTime(r?(n/35)**2*.1*u.wind:0,t,.2),e.wind.filter.frequency.setTargetAtTime(300+n*45,t,.2);let d=Z.hitKind;if(d!==e.scrape.kind){e.scrape.kind=d;let[n,r,i,a]=d===`rail`?[3200,3,5100,4]:d===`tyres`?[320,1.2,900,2]:[1300,.8,2600,1];e.scrape.a.frequency.setValueAtTime(n,t),e.scrape.a.Q.setValueAtTime(r,t),e.scrape.b.frequency.setValueAtTime(i,t),e.scrape.b.Q.setValueAtTime(a,t)}e.scrape.gain.gain.setTargetAtTime(r?q(Z.scrape/6,0,1)*(d===`rail`?.22:.4):0,t,.04)}var my={front:15,row:8,stagger:1.5,side:2.1,places:16},hy=1.4,gy=2.3;function _y(e,t){let n=X.N;return((e-Math.round(t/X.step)*-1)%n+n)%n}function vy(e,t){let n=Math.sign(t)*Math.min(Math.abs(t),Math.max(0,X.HW[e]-1.2));return{i:e,x:X.X[e]+X.NX[e]*n,z:X.Z[e]+X.NZ[e]*n,th:um(e)}}function yy(e){let t=e%2,n=my.front+Math.floor(e/2)*my.row+t*my.stagger;return vy(_y(Q.startIdx,n),t?-my.side:my.side)}function by(e){let t=e===Z?[]:[Z];for(let n of f_.values())n.placed&&n.body!==e&&t.push(n.body);return t}function xy(e,t){let n=Math.sin(e.th)*hy,r=Math.cos(e.th)*hy;for(let i of t){let t=Math.sin(i.th)*hy,a=Math.cos(i.th)*hy;for(let o of[-1,1])for(let s of[-1,1])if(Math.hypot(e.x+o*n-i.x-s*t,e.z+o*r-i.z-s*a)<gy)return!1}return!0}function Sy(e,t,n){let r=by(e),i;if(t){let e=yy(((n-1)%my.places+my.places)%my.places);xy(e,r)&&(i=e);for(let e=0;e<my.places&&!i;e++){let t=yy(e);xy(t,r)&&(i=t)}i??=e}else{let t=cm(e.x,e.z).i;for(let e=0;e<=42&&!i;e+=6)for(let n of[0,my.side,-my.side]){let a=vy(_y(t,e),n);if(xy(a,r)){i=a;break}}i??=vy(t,0)}return e.x=i.x,e.z=i.z,e.th=i.th,e.vx=e.vz=e.r=e.delta=0,e.gear=1,e.spin=0,e.boost=e.spool=0,e.omega.fill(0),e.axb=0,e.ayb=0,i.i}function Cy(e=!1){Q.idx=Sy(Z,e,Gm.player),Z.spawn=++Q.spawns,Q.toGrid=e,Q.chain&&Dy(`Chain lost`),e||(Q.lapValid=!1,T_(`Back on track`,!0));for(let e=0;e<4;e++)s_.lift(e);U_()}function wy(){let e=X.N,t=Q.idx,n=cm(Z.x,Z.z,t,70);Q.idx=n.i,Q.lat=n.lat;let r=t=>((t-Q.startIdx)*-1+e)%e,i=r(t),a=r(n.i);if(a>e*.3&&a<e*.45&&(Q.sec[0]=!0),a>e*.62&&a<e*.8&&Q.sec[0]&&(Q.sec[1]=!0),i>e*.9&&a<e*.1){if(Q.lapStart===null)Q.lapStart=Q.now,Q.sec=[!1,!1],Q.lapScore=0,Q.lapValid=!0,T_(`Timing started`);else if(Q.sec[0]&&Q.sec[1]){Q.chain&&Ey();let e=Q.now-Q.lapStart;Q.last=e;let t=Q.lapValid;t&&(Q.best===null||e<Q.best)&&(Q.best=e,Hm.set(Um(`lap`,Wm.car),e)),(Q.bestScore===null||Q.lapScore>Q.bestScore)&&(Q.bestScore=Math.round(Q.lapScore),Hm.set(Um(`score`,Wm.car),Q.bestScore)),T_(`Lap ${Q.lap}  ${D_(e)}  ·  ${Math.round(Q.lapScore)} pts${t?``:`  (reset used)`}`),Q.lap++,Q.lapStart=Q.now,Q.sec=[!1,!1],Q.lapScore=0,Q.lapValid=!0}}}function Ty(e){let t=Math.sin(Z.th),n=Math.cos(Z.th),r=Z.vx*t+Z.vz*n,i=Z.vx*n-Z.vz*t,a=Math.hypot(Z.vx,Z.vz),o=a>2?Math.abs(Math.atan2(i,r))*180/Math.PI:0;Q.angle=o;let s=Z.surf.filter(e=>e===`tarmac`||e===`kerb`).length,c=a>7&&o>9&&o<115&&r>0&&s>=2;if(Z.impact>3.2&&(Q.chain&&Dy(`Wall. Chain lost`),W_(Math.min(1,Z.impact/10)),ly(Z.impact,Z.hitKind)),Z.impact=0,Q.offT=s===0?Q.offT+e:0,Q.chain&&Q.offT>.45&&Dy(`Off the asphalt. Chain lost`),c){Q.chain??={pts:0,t:0,idle:0,mult:1};let t=Q.chain;t.t+=e,t.idle=0,t.mult=Math.min(5,1+Math.floor(t.t/1.6)),t.pts+=(o-6)*a*e*.9*t.mult}else Q.chain&&(Q.chain.idle+=e,Q.chain.idle>.85&&Ey())}function Ey(){let e=Math.round(Q.chain.pts);Q.chain=null,e>0&&(Q.lapScore+=e,T_(`+${e}`))}function Dy(e){Q.chain=null,E_(),T_(e,!0)}function Oy(){Q.lap=1,Q.lapStart=null,Q.last=null,Q.lapScore=0,Q.chain=null,Q.lapValid=!0,Q.sec=[!1,!1],Q.best=Hm.get(Um(`lap`,Wm.car),null),Q.bestScore=Hm.get(Um(`score`,Wm.car),null),Gm.started=!1,qv(Wm.car),Cy(!0)}function ky(){Yv(),Qv(),Gm.mode===`menu`&&!Gm.started&&(Cy(!0),Gm.started=!0),Gm.mode=`play`,document.body.classList.add(`playing`),K(`menu`).hidden=!0,K(`hud`).hidden=!1,K(`btnStart`).textContent=`Resume`,Zu.focus()}function Ay(){Gm.mode===`play`?(Gm.mode=`menu`,document.body.classList.remove(`playing`),K(`menu`).hidden=!1,K(`hud`).hidden=!0,Zv()):Gm.started&&ky()}var jy=new Set,My={steer:0,gas:0,brake:0,hand:!1,active:!1};function Ny(){addEventListener(`keydown`,e=>{if(e.target instanceof HTMLInputElement)return;let t=e.key.toLowerCase();jy.add(t),[` `,`arrowup`,`arrowdown`,`arrowleft`,`arrowright`].includes(t)&&e.preventDefault(),e.repeat||(t===`c`&&H_(),t===`r`&&Cy(),t===`p`&&Gm.mode===`menu`&&!Gm.started?K(`btnStart`).click():(t===`p`||t===`escape`)&&Ay(),t===`m`&&(Wm.sound=!Wm.sound,K(`optSound`).checked=Wm.sound,Qv()))}),addEventListener(`keyup`,e=>jy.delete(e.key.toLowerCase())),addEventListener(`blur`,()=>jy.clear())}function Py(){if(!Qu)return;K(`touch`).hidden=!1,document.body.classList.add(`touch-on`),Fy();let e=K(`steerPad`),t=K(`steerRail`),n=K(`steerKnob`),r=null,i=0,a=()=>t.clientWidth/2-n.offsetWidth/2;e.addEventListener(`pointerdown`,n=>{Yv(),r=n.pointerId,i=n.clientX,e.setPointerCapture(r),My.active=!0,t.classList.add(`held`),t.style.transform=``;let a=t.getBoundingClientRect(),o=e.getBoundingClientRect(),s=q(n.clientX-(a.left+a.width/2),o.left-a.left,o.right-a.right),c=q(n.clientY-(a.top+a.height/2),o.top-a.top,o.bottom-a.bottom);t.style.transform=`translate(${s}px, ${c}px)`}),e.addEventListener(`pointermove`,e=>{if(e.pointerId!==r)return;let t=q((e.clientX-i)/Math.max(60,a()),-1,1);My.steer=-t,n.style.transform=`translateX(${t*a()}px)`});let o=e=>{e.pointerId===r&&(r=null,My.steer=0,n.style.transform=``,t.classList.remove(`held`),t.style.transform=``)};e.addEventListener(`pointerup`,o),e.addEventListener(`pointercancel`,o);let s=(e,t,n)=>{let r=K(e);r.addEventListener(`pointerdown`,e=>{Yv(),r.setPointerCapture(e.pointerId),r.classList.add(`active`),t(),My.active=!0});let i=()=>{r.classList.remove(`active`),n()};r.addEventListener(`pointerup`,i),r.addEventListener(`pointercancel`,i),r.addEventListener(`lostpointercapture`,i)};s(`tGas`,()=>My.gas=1,()=>My.gas=0),s(`tBrake`,()=>My.brake=1,()=>My.brake=0),s(`tHand`,()=>My.hand=!0,()=>My.hand=!1),addEventListener(`contextmenu`,e=>e.preventDefault())}function Fy(){let e=e=>e.closest?.(`.topbar, .game-tools-panel`);document.addEventListener(`touchstart`,t=>{Gm.mode===`play`&&!e(t.target)&&t.preventDefault()},{passive:!1});let t=0;document.addEventListener(`touchend`,e=>{let n=e.timeStamp-t<400;if(t=e.timeStamp,!n||e.touches.length||e.target.closest?.(`.game-tools-panel, select`))return;e.preventDefault();let r=e.changedTouches[0],i=`button, a[href], label, input, summary`,a=e.target.closest?.(i),o=document.elementFromPoint(r.clientX,r.clientY)?.closest(i);a&&a===o&&a.click()},{passive:!1});for(let e of[`gesturestart`,`gesturechange`])document.addEventListener(e,e=>e.preventDefault())}var Iy=0;function Ly(e){let t=jy.has(`a`)||jy.has(`arrowleft`),n=jy.has(`d`)||jy.has(`arrowright`),r=!!t-+!!n,i=r===0?6:Math.sign(r)!==Math.sign(Iy)&&Iy!==0?9:4;Iy+=q(r-Iy,-i*e,i*e);let a=Iy,o=jy.has(`w`)||jy.has(`arrowup`)?1:0,s=jy.has(`s`)||jy.has(`arrowdown`)?1:0,c=jy.has(` `),l=!1;My.active&&(Math.abs(My.steer)>.01&&(a=My.steer,l=!0),o=Math.max(o,My.gas),s=Math.max(s,My.brake),c||=My.hand),Bm.steer=a,Bm.gas=o,Bm.brake=s,Bm.hand=c,Bm.analog=l,Bm.assist=Wm.assist}var Ry={ready:!1,simulating:!0,driven:!1,sampling:!1,restoredOwn:!1};function zy(e,t){Bh(e,t),v_(e)}function By(e){Ry.simulating||y_(Z,dh,e)}var Vy=29,Hy=[0,1,2,3,4,5,6,8,9,10,11,12,13,14,15,16,17,18,20,21,22,23],Uy=(e,t)=>Array.isArray(e)&&e.length===t&&e.every(e=>typeof e==`number`&&Number.isFinite(e)),Wy=e=>Lp.findIndex(t=>t.id===e),Gy=e=>+(e.gas>.5)|(e.brake>.1?2:0)|(e.hand?4:0);function Ky(e,t,n,r,i){let{omega:a}=e;return[e.x,e.z,e.th,e.vx,e.vz,e.r,e.delta,e.gear,e.rpm,e.throttle,e.boost,e.spool,e.spin,a[0],a[1],a[2],e.axb,e.ayb,e.shiftT,+!!e.cut,e.launchCap,e.rearSlip,e.slipF,e.slipR,e.spawn,Wy(t),n,+!!r,Gy(i)]}function qy(e,t){let{omega:n}=e;[e.x,e.z,e.th,e.vx,e.vz,e.r,e.delta,e.gear,e.rpm,e.throttle,e.boost,e.spool,e.spin]=t,[n[0],n[1],n[2],e.axb,e.ayb,e.shiftT]=t.slice(13,19),e.cut=t[19]===1,[e.launchCap,e.rearSlip,e.slipF,e.slipR,e.spawn]=t.slice(20,25)}var Jy=7;function Yy(){let e=Gm.mode===`play`?Bm:m_(Zy),t=+!!e.hand|(e.analog?2:0)|(Wm.assist?4:0)|(cg()===`drift`?8:0)|(Q.toGrid?16:0);return[e.steer,e.gas,e.brake,t,Wy(Wm.car),Wm.color,Q.spawns]}function Xy(e,t){return Uy(e,Jy)?(t.steer=q(e[0],-1,1),t.gas=q(e[1],0,1),t.brake=q(e[2],0,1),t.hand=!!(e[3]&1),t.analog=!!(e[3]&2),t.assist=!!(e[3]&4),t):m_(t)}var Zy=m_(),Qy=m_(),$y=m_(),eb=[0,0,0,0],tb=0,nb=e=>Math.max(1,Math.round(e/ch));globalThis.gameHooks={me(e){let t=Gm.player;Gm.player=e,g_(e),e!==t&&Ry.ready&&!Gm.started&&Cy(!0)},join(e){e!==Gm.player&&h_(e)},leave(e){e!==Gm.player&&g_(e)},simulate(e){Ry.simulating=e},snapshot(){if(!Ry.ready)return{};let e={};e[`p`+Gm.player]=Ky(Z,Wm.car,Wm.color,cg()===`drift`,Ry.driven?Qy:Bm);for(let[t,n]of f_)n.placed&&(e[`p`+t]=Ky(n.body,n.car,n.colour,n.drift,n.input));return e},restore(e){if(!e||typeof e!=`object`)return;Ry.restoredOwn=!1;let t=new Set;for(let[n,r]of Object.entries(e)){let e=Number(n.slice(1));if(n[0]!==`p`||!Number.isInteger(e)||!Uy(r,Vy))continue;if(e===Gm.player){qy(Z,r),Ry.restoredOwn=!0;continue}t.add(e);let i=h_(e);qy(i.body,r),i.placed=!0;let a=Lp[r[25]];a&&__(i,a.id,q(Math.round(r[26]),0,ag.length-1),r[27]===1),Object.assign(i.input,{gas:r[28]&1?1:0,brake:r[28]&2?1:0,hand:!!(r[28]&4)})}for(let e of[...f_.keys()])t.has(e)||g_(e)},blend(e,t,n){if(!Uy(e,Vy)||!Uy(t,Vy)||e[24]!==t[24]||e[25]!==t[25])return t;let r=t.slice();for(let i of Hy)r[i]=e[i]+(t[i]-e[i])*n;return r},input(){Ry.sampling=!0;let e=performance.now();return Gm.mode===`play`&&Ly(Math.min(.05,(e-tb)/1e3)),tb=e,Yy()},control(e,t){if(e===Gm.player){Xy(t,Qy);return}let n=f_.get(e)??(Uy(t,Jy)?h_(e):void 0);if(!n||(Xy(t,n.input),!Uy(t,Jy)))return;let r=Lp[t[4]];r&&__(n,r.id,q(Math.round(t[5]),0,ag.length-1),!!(t[3]&8)),Ry.ready&&t[6]!==n.body.spawn&&(Sy(n.body,!!(t[3]&16)||!n.placed,e),n.body.spawn=t[6],n.placed=!0)},step(e){if(Ry.driven=!0,Ry.ready){for(let[e,t]of f_)t.placed||Sy(t.body,!0,e),t.placed=!0;if(f_.size||Gm.mode===`play`)for(let t=nb(e);t>0;t--)zy(ch,Qy)}},view(){let e=[{id:Gm.player,own:!0,...Xg(),x:Z.x,z:Z.z}];for(let[t,n]of f_){let r=n.rig?Xg(n.rig):{model:``,drift:!1,shown:!1,inView:!1};e.push({id:t,own:!1,...r,x:n.body.x,z:n.body.z})}return e},predict(e,t){if(Ry.ready&&Ry.restoredOwn){Xy(e,$y),Uy(e,Jy)&&e[6]!==Z.spawn&&(Sy(Z,!!(e[3]&16),Gm.player),Z.spawn=e[6]),Z.impact=0;for(let e=0;e<4;e++)eb[e]=Z.wheelRot[e];for(let e=nb(t);e>0;e--)Bh(ch,$y);for(let e=0;e<4;e++)Z.wheelRot[e]=eb[e]}}};var rb=matchMedia(`(orientation: portrait) and (max-width: 600px)`),ib=K(`rotate`),ab=!1,ob=!1,sb=()=>Qu&&rb.matches&&!ob;async function cb(){try{document.fullscreenEnabled&&!document.fullscreenElement&&await document.documentElement.requestFullscreen({navigationUI:`hide`}),await screen.orientation.lock?.(`landscape`)}catch{}}async function lb(){Qu?(Yv(),rb.matches&&await cb(),sb()?(ab=!0,ib.hidden=!1):ky()):ky()}function ub(){Qu&&(rb.addEventListener(`change`,()=>{sb()?(Gm.mode===`play`&&(Ay(),ab=!0),ib.hidden=!ab):(ib.hidden=!0,ab&&(ab=!1,ky()))}),K(`btnUpright`).addEventListener(`click`,()=>{ob=!0,ib.hidden=!0,ab=!1,ky()}))}var db=document.querySelector(`meta[name="zirbel-stage"]`)!==null,fb=e=>document.querySelector(`.game-tools-dock ${e}`);function pb(){let e=K(`btnMenu`),t=K(`menuSheet`),n=K(`mCamName`);document.body.classList.toggle(`on-zirbel`,db),K(`btnBack`).hidden=!db,K(`mRevisions`).hidden=!db;let r=r=>{t.hidden=!r,e.setAttribute(`aria-expanded`,String(r)),n.textContent=N_()},i=()=>{r(!1),Gm.mode===`play`&&Zu.focus()};e.addEventListener(`click`,()=>r(e.getAttribute(`aria-expanded`)!==`true`)),addEventListener(`pointerdown`,e=>{!t.hidden&&!e.target.closest(`.topbar-menu`)&&r(!1)}),addEventListener(`keydown`,e=>{e.key===`Escape`&&!t.hidden&&i()}),K(`mCam`).addEventListener(`click`,()=>{H_(),n.textContent=N_()}),K(`mReset`).addEventListener(`click`,()=>{i(),Cy()}),K(`mPause`).addEventListener(`click`,()=>{r(!1),Ay()}),K(`mRevisions`).addEventListener(`click`,()=>{r(!1),Gm.mode===`play`&&Ay(),fb(`.game-tools-revisions`)?.click()}),K(`btnBack`).addEventListener(`click`,()=>{let e=fb(`[aria-label="Leave game"]`);e?e.click():location.href=`/`})}function mb(e,t,n){let r=K(e);r.checked=Wm[t],r.addEventListener(`change`,()=>{Wm[t]=r.checked,Hm.set(`opt`,Wm),n?.()})}var hb=!1,gb=e=>document.querySelectorAll(`.car-pick`).forEach(t=>t.setAttribute(`aria-checked`,String(t.dataset.car===e))),_b=()=>document.fonts?.load(`italic 700 40px "Saira Semi Condensed"`).catch(()=>[])??Promise.resolve([]),vb=()=>ag[Wm.color]?.[1]??ag[0][1];async function yb(e){if(hb)return!1;hb=!0;let t=K(`btnStart`);t.disabled=!0,t.textContent=`Loading…`,gb(e);try{let{spec:t,shape:n}=await Tg(e);return cg()===`drift`&&await _b(),Wm.car=t.id,Hm.set(`opt`,Wm),gb(t.id),Mg(vb()),Oy(),K(`factCar`).textContent=`${n.length.toFixed(2)} m`,K(`carBlurb`).textContent=t.blurb,!0}catch(e){return console.warn(e),K(`carBlurb`).textContent=`That car didn't load. Check the connection and pick it again.`,gb(Wm.car),!1}finally{hb=!1,t.disabled=!1,t.textContent=`Drive`}}function bb(){let e=K(`carCredits`);e.append(`Cars: `),Lp.forEach((t,n)=>{let{title:r,author:i,url:a,licence:o}=t.credit;n&&e.append(n===Lp.length-1?` and `:`, `);let s=document.createElement(`a`);s.href=a,s.target=`_blank`,s.rel=`noopener`,s.textContent=i,e.append(`the ${t.name} is “${r}” by `,s,`, ${o}`)});let t=document.createElement(`a`);t.href=`https://creativecommons.org/licenses/by/4.0/`,t.target=`_blank`,t.rel=`noopener`,t.textContent=`CC BY 4.0`,e.append(`. The models are changed for the game: simplified, sized, given its own paint and finishes, badges taken off (`,t,`).`)}function xb(){bb();let e=K(`cars`);for(let t of Lp){let n=document.createElement(`button`);n.type=`button`,n.className=`car-pick`,n.dataset.car=t.id,n.setAttribute(`role`,`radio`),n.setAttribute(`aria-checked`,String(t.id===Wm.car));let r=document.createElement(`b`);r.className=`num`,r.textContent=t.name,n.append(r);for(let e of[t.power,`${t.m.toLocaleString(`en`)} kg`]){let t=document.createElement(`span`);t.textContent=e,n.append(t)}n.addEventListener(`click`,()=>void yb(t.id)),e.append(n)}let t=K(`looks`);for(let[e,n]of ep){let r=document.createElement(`button`);r.type=`button`,r.className=`look-pick`,r.textContent=n,r.setAttribute(`role`,`radio`),r.setAttribute(`aria-checked`,String(e===cg())),r.addEventListener(`click`,async()=>{lg(e),t.querySelectorAll(`.look-pick`).forEach(e=>e.setAttribute(`aria-checked`,String(e===r))),e===`drift`&&await _b(),Mg(vb())}),t.append(r)}let n=K(`swatches`);ag.forEach(([e,t],r)=>{let i=document.createElement(`button`);i.type=`button`,i.className=`swatch`,i.id=`sw`+r,i.setAttribute(`role`,`radio`),i.setAttribute(`aria-label`,e),i.setAttribute(`aria-checked`,String(r===Wm.color)),i.style.background=`#`+t.toString(16).padStart(6,`0`),i.addEventListener(`click`,()=>{Wm.color=r,Hm.set(`opt`,Wm),n.querySelectorAll(`.swatch`).forEach((e,t)=>e.setAttribute(`aria-checked`,String(t===r))),Mg(ag[r][1])}),n.appendChild(i)}),mb(`optAssist`,`assist`),mb(`optSound`,`sound`,Qv),K(`btnStart`).addEventListener(`click`,()=>void lb()),ub(),pb(),K(`factLen`).textContent=`${Math.round(X.length)} m`,K(`factWidth`).textContent=`${Math.round(X.avgWidth)} m`}var Sb=new URL(`valley-SfO9Pmf6.bin`,import.meta.url).href,Cb={heights:1/4,forest:1/255,cover:1/4},wb=169,Tb=60;async function Eb(){let e=await fetch(Sb);if(!e.ok)throw Error(`valley.bin did not load`);let t=new Uint8Array(await e.arrayBuffer());if(String.fromCharCode(...t.subarray(0,4))!==`VALY`||t[4]!==2)throw Error(`valley.bin is not a valley file`);let n=Xf(t.subarray(8)),r=new DataView(n.buffer,n.byteOffset,4).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(n.subarray(4,4+r))),a=4+r+(4+r)%2,[o,s]=i.grids.map(e=>{let t=e.n*e.n,r=new Int16Array(n.slice(a,a+t*2).buffer);a+=t*2;let i=n.slice(a,a+t);a+=t;let o=n.slice(a,a+t);return a+=t,{...e,heights:r,forest:i,cover:o}});return{near:o,far:s}}function Db(e,t,n,r){let i=e[t],a=(n-e.x0)/e.step,o=(r-e.y0)/e.step,s=Math.floor(a),c=Math.floor(o);if(s<0||c<0||s>=e.n-1||c>=e.n-1)return NaN;let l=a-s,u=o-c,d=(t,n)=>i[n*e.n+t],f=d(s,c)+(d(s+1,c)-d(s,c))*l;return(f+(d(s,c+1)+(d(s+1,c+1)-d(s,c+1))*l-f)*u)*Cb[t]}function Ob(e,t,n){let r=(e.n-1)*e.step/2,i=e.x0+r,a=e.y0+r;return q((r-e.step-Math.max(Math.abs(t-i),Math.abs(n-a)))/1e3,0,1)}function kb(e,t,n,r){let i=t+em,a=n+tm,o=Ob(e.near,i,a),s=Db(e.far,r,i,a);if(o<=0)return Number.isNaN(s)?r===`heights`?-169:0:s;let c=Db(e.near,r,i,a);return o>=1||Number.isNaN(s)?c:J(s,c,o)}function Ab(e,t,n,r,i){if(i<20)return kb(e,t,n,r);let a=i/3,o=0;for(let i=-1;i<=1;i++)for(let s=-1;s<=1;s++)o+=kb(e,t+i*a,n+s*a,r);return o/9}function jb(e,t){let n=Math.max(-em-e,e-(Qp-em),0),r=Math.max(-tm-t,t-($p-tm),0);return Math.hypot(n,r)}function Mb(e,t,n){let r=jb(t,n);if(r<=0)return ah(t,n);let i=q(r/Tb,0,1);return J(ah(t,n),kb(e,t,n,`heights`),i*i*(3-2*i))}function Nb(e,t){let n=(e,t)=>{let n=Math.imul(e,374761393)+Math.imul(t,668265263);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296},r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i,s=a*a*(3-2*a),c=o*o*(3-2*o),l=n(r,i)+(n(r+1,i)-n(r,i))*s;return l+(n(r,i+1)+(n(r+1,i+1)-n(r,i+1))*s-l)*c}var Pb=(e,t,n)=>{let r=q((n-e)/(t-e),0,1);return r*r*(3-2*r)},Fb={conifer:new U(2242595),birch:new U(5208628),fieldGreen:new U(4544570),fieldYellow:new U(6580295),heath:new U(6249029),rock:new U(7828589),snow:new U(15330800),water:new U(4150887)};function Ib(){let e=[60];for(;e[e.length-1]<2e4;){let t=e[e.length-1];e.push(t+Math.max(8,t*.045))}return e}function Lb(e){let t=Qp/2-em,n=$p/2-tm,r=Ib(),i=[],a=[],o=new U,s=new U,c=new U,l=(t,n,r)=>{let i=Mb(e,t,n),a=jb(t,n);if(a<=0)return i-(Math.min(t+72.885,125.43000000000002-t,n+122.04,173.3985-n)>10?6:.3);let o=Pb(.25,.6,kb(e,t,n,`forest`)),s=Math.min(22,kb(e,t,n,`cover`))*o*Pb(0,120,a),c=r*r*.87/12742e3;return Math.max(i,-169)+s*.85-c};for(let u of r){let r=Math.max(2,u*.02);for(let d=0;d<256;d++){let f=d/256*qu,p=t+Math.cos(f)*u,m=n+Math.sin(f)*u,h=l(p,m,u);i.push(p,h,m);let g=Mb(e,p,m)+wb,_=(Mb(e,p+r,m)-Mb(e,p-r,m))/(2*r),v=(Mb(e,p,m+r)-Mb(e,p,m-r))/(2*r),y=Math.hypot(_,v);if(g<.6&&y<.05){o.copy(Fb.water).lerp(new U(11123915),.18+.1*Nb(p/400,m/400)),a.push(o.r,o.g,o.b),i[i.length-2]=-169-u*u*.87/12742e3;continue}let b=Nb(p/70,m/70),x=Pb(.2,.75,Ab(e,p,m,`forest`,Math.max(u*.045,u*qu/256)));s.copy(Fb.fieldGreen).lerp(Fb.fieldYellow,b*.55),s.lerp(Fb.heath,Pb(380,800,g)),s.lerp(Fb.rock,Math.max(Pb(.75,1.3,y),Pb(1050,1400,g)*.8));let S=1330+(Nb(p/300,m/300)-.5)*300;s.lerp(Fb.snow,Pb(S,S+120,g)*(1-Pb(.7,1.1,y))),c.copy(Fb.conifer).lerp(Fb.birch,Nb(p/45+7,m/45)**2*.35*(1-Pb(500,750,g))),o.copy(s).lerp(c,x*(1-Pb(950,1150,g)));let C=-_,w=-v,T=Math.hypot(C,1,w),E=Math.max(0,(C*vd.x+vd.y+w*vd.z)/T);o.multiplyScalar(.74+.26*E),a.push(o.r,o.g,o.b)}}let u=[];for(let e=0;e<r.length-1;e++)for(let t=0;t<256;t++){let n=e*256+t,r=e*256+(t+1)%256,i=n+256,a=r+256;u.push(n,r,i,r,a,i)}let d=new mr;return d.setAttribute(`position`,new nr(i,3)),d.setAttribute(`color`,new nr(a,3)),d.setIndex(u),d.computeBoundingSphere(),new Rr(d,new Er({vertexColors:!0}))}var Rb=[];function zb(e,t,n,r,i,a){Rb.push({x:e,z:t,along:n,across:r,heading:i,depth:a})}function Bb(e,t,n){let r=t*.6,i=0;for(let a=1;a<e.length;a++){let[o,s]=e[a-1],[c,l]=e[a],u=Math.hypot(c-o,l-s),d=i;for(;d<u;d+=r){let e=d/u;zb(o+(c-o)*e,s+(l-s)*e,t/2,t/2,0,n)}i=d-u}}var Vb=new Map;function Hb(e){let t=Math.round(Math.min(1,Math.max(0,e))*32),n=Vb.get(t);if(!n){n=document.createElement(`canvas`),n.width=n.height=64;let e=n.getContext(`2d`),r=e=>{let n=Math.round(t/32*e*255);return`rgb(${n},${n},${n})`},i=e.createRadialGradient(32,32,0,32,32,32);i.addColorStop(0,r(1)),i.addColorStop(.5,r(.7)),i.addColorStop(1,`#000`),e.fillStyle=i,e.fillRect(0,0,64,64),Vb.set(t,n)}return n}function Ub(e){let t=document.createElement(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.fillStyle=`#000`,n.fillRect(0,0,t.width,t.height),n.globalCompositeOperation=`lighten`;for(let{x:e,z:t,along:r,across:i,heading:a,depth:o}of Rb)n.setTransform(1,0,0,1,(e+em)*9,(t+tm)*9),n.rotate(Math.PI/2-a),n.scale(r*9,i*9),n.drawImage(Hb(o),-1,-1,2,2);n.setTransform(1,0,0,1,0,0),n.globalCompositeOperation=`difference`,n.fillStyle=`#fff`,n.fillRect(0,0,t.width,t.height);let r=e.getContext(`2d`);r.save(),r.globalCompositeOperation=`multiply`,r.drawImage(t,0,0),r.restore(),t.width=t.height=0,Rb.length=0}var Wb=new Int16Array([2110,-970,95,30,2,2860,-970,50,21,2,-930,-960,62,36,2,-530,-960,132,48,0,1570,-960,36,31,2,-650,-940,139,48,0,2720,-940,113,36,2,-530,-930,129,48,0,-30,-930,66,34,2,-610,-910,144,46,1,-120,-910,105,49,2,-850,-900,178,40,1,2640,-900,113,45,2,2760,-900,76,28,1,2890,-890,124,50,0,-80,-880,127,47,1,-870,-870,165,49,0,0,-870,50,30,2,-770,-860,191,46,1,-720,-860,184,51,0,10,-860,50,32,2,-420,-850,139,44,0,2570,-850,130,50,0,2820,-850,116,48,1,-650,-840,193,54,0,-380,-840,153,48,0,20,-840,51,26,2,210,-840,43,36,2,2870,-840,122,50,0,-960,-830,163,51,0,-600,-830,179,46,0,220,-830,44,32,2,2920,-830,146,49,0,-410,-820,149,47,0,2520,-820,107,44,2,2720,-820,83,30,1,-360,-810,149,38,0,-930,-800,143,49,0,-800,-790,193,46,1,-720,-790,202,52,0,2700,-790,58,29,2,2850,-790,123,55,0,2480,-780,108,47,2,2930,-780,116,37,2,2810,-770,125,51,0,2900,-760,131,55,0,2650,-750,66,31,2,2710,-750,81,30,1,-850,-740,187,53,0,-320,-740,101,33,2,2660,-740,66,32,2,2780,-730,122,50,0,2940,-730,144,49,0,-890,-710,190,46,0,2450,-710,112,27,1,2900,-710,134,54,0,2570,-700,72,22,1,2800,-700,120,53,0,-810,-690,146,46,0,-240,-690,97,46,2,2940,-690,128,47,1,-800,-670,147,43,0,2840,-670,117,53,0,2880,-670,112,48,2,-920,-660,205,54,1,-860,-660,213,49,1,-350,-650,191,47,0,-290,-650,173,46,0,2800,-650,115,49,2,-180,-640,102,41,2,2890,-640,117,55,0,-900,-620,188,41,1,-280,-600,197,49,0,-150,-600,130,46,0,2850,-600,121,51,0,-230,-580,216,48,0,-120,-580,142,49,0,2920,-580,116,48,0,-360,-570,225,51,0,-920,-560,197,39,1,-70,-560,138,41,1,2080,-560,56,30,2,2950,-560,122,41,0,-290,-540,231,55,0,230,-530,71,21,1,-370,-520,215,51,0,-260,-520,223,55,0,2080,-520,41,28,2,2920,-510,60,24,1,-60,-480,102,48,2,-300,-470,228,49,1,-140,-460,34,44,2,-260,-450,235,53,0,300,-450,94,19,1,1120,-430,91,14,1,50,-420,141,51,0,-250,-410,248,51,0,-310,-390,235,54,1,370,-390,79,23,1,-220,-370,252,50,0,110,-360,156,53,0,-320,-350,218,55,0,2100,-350,41,26,2,30,-340,140,51,0,2070,-330,56,25,2,-430,-310,204,50,0,-390,-310,194,49,0,140,-310,137,51,0,-110,-300,130,49,0,510,-300,106,30,1,-410,-270,202,44,0,-260,-270,208,52,0,-50,-260,124,51,0,-320,-250,188,43,1,-170,-250,152,53,0,-140,-250,149,51,0,2150,-250,40,37,2,140,-240,143,53,0,-80,-230,152,53,1,580,-230,66,21,1,850,-230,44,25,2,30,-200,101,51,2,160,-200,167,47,1,-70,-180,112,48,2,270,-180,131,39,0,90,-170,152,51,0,-130,-160,114,44,1,-80,-150,111,39,2,170,-150,163,43,0,2320,-150,52,21,2,-300,-140,175,44,0,290,-140,153,41,1,360,-140,98,40,2,-250,-120,189,46,0,-30,-120,161,47,0,80,-110,143,48,0,-20,-100,164,48,0,710,-100,91,19,1,430,-90,115,41,1,2570,-80,55,18,2,300,-70,173,44,0,2650,-60,63,21,2,420,-50,106,45,2,470,-50,108,42,2,-240,-40,93,34,2,0,-30,107,47,2,40,-20,142,41,0,-150,-10,165,47,0,160,-10,137,48,0,230,-10,147,36,1,790,-10,69,22,1,470,10,136,54,0,330,20,124,38,0,160,30,125,43,0,-120,40,165,48,0,490,50,126,55,0,-250,60,87,38,2,370,60,131,48,0,230,70,64,31,2,560,70,147,51,0,-190,80,140,42,0,50,80,123,39,1,440,80,131,55,0,350,100,135,53,0,650,100,144,49,0,0,110,56,26,2,500,110,112,48,2,50,120,120,34,1,100,130,107,46,2,670,130,137,43,0,-60,140,63,29,2,-260,150,132,37,0,-150,150,111,38,2,-90,150,64,31,2,350,150,142,53,0,150,170,83,37,1,630,170,122,44,1,690,170,126,53,0,730,170,121,45,2,-30,180,113,27,1,230,180,149,33,0,-180,190,100,46,2,-120,200,133,48,0,730,200,130,53,0,110,230,68,23,2,750,230,141,54,0,10,240,64,38,2,350,250,104,39,2,710,260,116,41,2,810,270,143,53,0,-30,280,99,26,1,-220,290,96,22,1,270,290,150,43,0,830,300,136,49,0,340,320,99,37,2,870,340,127,50,0,-100,350,77,43,2,-750,360,109,32,1,-700,360,113,44,0,-210,360,90,23,1,40,370,56,24,2,340,370,97,33,2,960,390,75,46,2,-640,400,136,49,0,260,400,116,26,1,-90,410,121,40,2,60,410,84,26,1,-920,430,100,47,2,-140,430,103,41,2,880,430,110,43,2,-650,440,139,51,0,-70,450,113,35,1,-690,460,130,51,1,30,460,107,27,1,270,460,60,29,2,1e3,460,131,54,0,-320,470,50,29,2,330,470,98,32,1,920,470,115,50,0,-200,480,68,24,2,230,490,57,47,2,270,490,65,38,2,1400,490,132,24,1,-620,500,120,36,1,-300,500,51,35,2,-170,500,78,38,2,180,500,54,42,2,-930,510,37,26,2,-350,510,104,36,1,-70,510,71,34,2,250,520,51,34,2,980,520,120,49,0,1020,520,134,55,0,-900,530,55,26,2,-520,540,125,40,0,-390,540,129,36,1,-840,550,121,33,2,-480,550,105,36,2,-350,550,99,44,2,-160,550,59,30,2,170,550,69,33,2,1120,550,151,47,0,-890,560,74,41,2,-70,560,86,44,2,80,560,59,34,2,-710,570,55,23,1,-250,570,91,44,2,320,570,117,36,0,1030,570,117,46,2,-950,590,51,38,2,-880,590,58,36,2,50,590,82,40,2,190,590,101,33,2,1160,590,120,51,2,-770,600,93,29,1,1090,600,133,54,0,1500,600,115,28,2,-450,610,97,39,2,-80,610,86,38,1,-680,630,61,41,1,-540,630,91,31,1,-920,640,59,36,2,-590,640,97,41,2,-140,640,57,25,2,20,640,83,50,1,1060,640,109,37,2,1230,640,143,51,0,-790,650,105,36,2,1090,650,118,49,0,1570,650,106,19,1,160,660,124,34,0,-870,670,69,34,2,310,670,102,36,2,-120,680,57,22,2,40,680,108,39,2,-700,700,39,38,2,100,700,63,39,2,1140,700,127,48,0,-750,710,38,32,2,1190,730,141,48,0,220,740,81,40,2,1280,740,132,53,0,1340,750,109,41,2,-120,760,41,28,2,300,760,111,39,2,10,770,59,25,2,-310,780,52,21,2,-60,780,52,24,2,1370,780,109,48,2,150,790,61,47,2,1710,790,78,21,1,-190,800,47,24,1,100,800,47,41,2,1250,800,129,53,0,-110,810,48,19,2,300,820,114,40,2,1380,820,118,52,2,-480,830,56,27,2,90,830,41,43,2,210,840,61,38,2,-440,850,36,25,2,20,850,40,29,2,-970,860,94,32,2,1440,860,123,51,2,50,870,49,39,2,150,870,140,32,1,290,870,94,43,2,1810,870,102,19,1,1380,880,126,52,0,1330,890,113,39,2,-940,900,46,28,2,1440,900,135,55,0,-910,910,60,24,2,140,920,147,41,0,220,920,135,38,0,1380,920,129,48,0,1540,920,143,44,0,300,950,90,33,1,1400,960,116,41,2,-940,970,122,39,0,60,970,172,46,0,1520,970,149,54,0,-170,980,53,23,2,-900,990,129,40,0,1570,990,145,50,0,300,1e3,85,37,2,1540,1e3,141,50,0,40,1010,157,44,0,-860,1020,59,33,2,1640,1020,119,48,2,1960,1020,96,22,1,120,1040,170,51,0,180,1040,147,44,0,310,1040,90,39,2,1620,1040,114,43,2,-940,1060,73,31,2,-850,1060,120,33,1,-320,1070,37,36,2,-90,1090,104,31,1,-200,1100,115,54,1,170,1100,150,53,0,1700,1100,104,43,2,-480,1110,134,42,0,130,1110,144,49,0,-690,1120,136,33,1,-390,1120,150,39,0,340,1120,123,35,1,1790,1120,116,36,1,-570,1130,122,45,2,30,1130,110,41,2,2080,1130,70,19,1,-200,1140,115,51,1,-170,1140,122,51,1,-80,1140,96,27,1,240,1140,110,39,1,-930,1150,127,39,1,-820,1150,147,47,0,-340,1150,130,39,1,-260,1150,105,51,2,-480,1160,120,41,0,180,1160,128,48,1,340,1160,114,37,2,-770,1180,123,49,0,-310,1180,103,29,1,-250,1180,116,44,1,-590,1190,88,29,1,-430,1190,62,39,2,-140,1200,112,46,2,-890,1210,77,42,2,-300,1210,54,23,2,-70,1210,95,34,2,60,1210,111,53,2,-860,1220,98,28,1,1880,1220,108,39,2,-660,1230,128,44,0,-560,1230,62,29,2,-500,1230,59,33,2,-440,1230,76,37,2,-250,1230,74,44,1,-190,1230,82,44,2,-450,1240,76,36,2,-330,1240,122,36,1,-150,1240,96,38,2,130,1240,116,55,2,230,1240,81,51,2,380,1240,110,36,1,2210,1240,91,19,1,-970,1250,111,41,2,-390,1250,101,38,2,300,1250,71,35,2,250,1260,84,46,2,1930,1260,116,41,2,-740,1270,122,39,1,30,1270,122,49,0,80,1270,131,51,0,-480,1280,84,46,2,-360,1280,114,48,2,-260,1280,82,49,1,-40,1280,81,34,1,130,1280,110,48,2,400,1280,82,30,2,-800,1290,110,39,2,-200,1290,54,28,2,270,1290,92,48,2,-900,1300,124,51,2,-870,1300,114,48,2,-400,1300,97,41,1,160,1300,116,55,2,1990,1300,102,33,2,-440,1310,113,49,1,200,1310,125,54,0,-600,1320,121,47,0,-290,1320,114,38,1,-120,1320,90,32,2,320,1320,65,28,2,-660,1330,128,42,0,-370,1330,107,44,1,-250,1330,89,46,1,30,1330,98,49,2,440,1330,101,34,2,-320,1340,95,36,1,-150,1340,107,40,2,150,1340,107,51,2,-840,1350,121,54,2,-760,1350,120,42,0,-20,1350,73,34,2,240,1350,101,51,2,70,1360,113,54,2,300,1360,91,43,2,-530,1370,121,47,0,-470,1370,123,54,1,-800,1380,128,53,0,-430,1380,129,52,0,-350,1380,40,29,2,-930,1390,138,48,0,-870,1390,96,43,2,-640,1390,111,34,2,2360,1390,101,24,1,-290,1400,112,38,1,-150,1400,103,50,2,220,1400,99,51,2,280,1400,88,42,2,-810,1410,119,39,1,-750,1410,133,51,0,-620,1410,108,44,2,-10,1410,134,42,0,30,1410,133,54,0,2080,1410,95,33,2,-570,1420,74,39,2,-500,1420,115,44,2,-100,1430,102,46,2,380,1440,105,40,2,-630,1450,107,45,2,-290,1450,109,36,1,-200,1450,128,49,0,280,1450,75,35,2,2140,1450,55,28,2,-930,1470,136,41,0,-650,1470,105,46,2,-260,1470,109,38,1,110,1470,101,51,2,-790,1480,119,43,2,-710,1480,110,41,1,-360,1480,104,36,2,180,1480,120,51,0,-880,1490,68,21,1,-150,1490,112,51,2,2180,1490,87,38,2,-450,1500,89,44,2,80,1500,105,51,2,2490,1500,72,21,1,-650,1510,105,48,2,-330,1510,117,37,1,0,1510,58,23,2,-740,1520,99,47,1,-530,1520,125,35,1,-180,1520,124,55,1,-80,1520,132,47,0,350,1520,45,24,1,410,1520,43,43,2,-670,1530,115,44,1,-580,1530,104,49,2,-420,1530,103,32,1,-850,1550,105,39,2,-770,1550,113,49,2,2240,1550,83,39,2,-480,1560,96,39,2,-80,1560,123,46,0,110,1560,128,46,0,150,1560,124,48,0,190,1560,135,47,0,-970,1570,103,32,2,-690,1570,118,43,2,-590,1570,74,36,2,-150,1570,104,52,2,-800,1580,117,48,0,-410,1580,87,31,1,2280,1580,94,43,2,-360,1590,124,43,0,-210,1590,92,51,2,20,1590,103,34,1,-910,1600,93,30,1,-310,1600,133,44,0,440,1600,38,30,2,2600,1600,79,23,1,-730,1610,55,36,2,-660,1610,61,39,2,-580,1610,96,45,2,-230,1610,89,45,2,-800,1620,108,39,2,-470,1620,84,39,2,-440,1620,74,29,2,-90,1630,99,48,1,390,1630,43,46,2,60,1640,115,45,2,2350,1640,88,38,2,-630,1650,89,33,1,-530,1650,78,40,2,-710,1660,43,31,2,-220,1660,102,54,2,-170,1660,97,51,2,460,1660,54,38,2,-720,1670,43,25,2,140,1670,82,44,2,-440,1680,71,37,2,2700,1680,79,18,1,-480,1690,82,36,2,-340,1690,92,44,2,-100,1690,109,51,2,220,1690,40,22,2,420,1690,42,44,2,480,1690,45,29,2,2410,1690,80,34,2,110,1710,88,46,2,-390,1720,94,36,1,400,1720,34,40,2,-300,1730,99,41,2,70,1730,105,48,2,280,1730,39,29,2,-60,1740,101,35,2,-120,1760,88,33,1,2490,1760,71,29,2,-930,1770,63,32,2,-230,1770,111,38,2,200,1780,46,36,2,400,1780,70,26,1,-900,1790,51,30,1,-940,1800,56,48,2,2810,1800,70,18,1,-110,1810,59,27,2,-50,1810,101,29,2,220,1820,52,30,2,280,1820,63,22,2,-950,1840,70,30,1,320,1840,72,27,2,2540,1840,79,23,1,70,1850,104,27,1,420,1860,82,30,2,2610,1870,84,30,2,2910,1880,125,24,1,390,1900,43,29,2,-420,1910,54,20,2,2640,1910,89,34,2,-350,1920,40,19,2,-530,1930,41,18,2,2690,1940,88,31,2,-30,1950,64,24,2,230,1950,40,28,2,490,1970,48,53,2,480,1980,49,53,2,640,1980,46,36,2,2720,1980,99,42,2,540,2e3,52,51,2,180,2010,43,31,1,310,2010,44,25,1,400,2010,46,41,2,590,2010,67,38,2,660,2010,38,46,2,240,2020,42,44,1,710,2020,44,36,2,2690,2020,96,31,1,360,2030,41,34,1,430,2030,35,46,2,2720,2040,93,30,1,2800,2050,103,25,1,180,2060,42,32,2,450,2060,38,53,1,-680,2100,35,29,2,810,2100,133,29,1,240,2110,56,30,2,730,2110,58,32,2,470,2120,36,38,2,1270,2120,71,29,2,2810,2130,106,29,2,-640,2140,43,33,2,290,2140,64,31,2,830,2140,99,27,1,350,2150,39,36,2,-10,2160,44,28,1,80,2160,59,29,2,730,2160,54,28,2,1280,2160,92,35,2,-380,2180,70,20,1,2820,2180,129,46,0,-310,2190,61,22,2,220,2200,57,25,2,590,2200,37,31,2,230,2210,57,20,2,640,2210,52,31,1,680,2210,63,39,2,1370,2210,64,16,1,2890,2210,92,47,2,350,2220,44,36,2,1330,2220,76,38,2,2790,2220,140,40,1,340,2230,44,37,2,360,2230,44,38,2,480,2230,151,31,0,1260,2230,93,43,2,830,2250,149,33,1,2900,2260,80,45,2,1210,2280,107,44,2,870,2290,157,41,0,1350,2290,85,36,2,2470,2290,48,32,2,-920,2300,169,43,0,-750,2300,173,35,1,1270,2300,110,48,2,2820,2300,112,51,2,450,2310,53,34,2,610,2310,48,28,2,-150,2320,165,40,1,1190,2320,95,51,2,2470,2320,48,30,2,-810,2330,172,37,1,-510,2330,143,36,1,530,2330,47,38,2,-730,2340,184,38,1,-650,2340,182,33,1,-580,2340,186,39,1,560,2340,35,32,2,980,2340,176,40,0,1240,2340,86,46,1,1310,2340,113,54,2,2830,2340,109,49,2,-850,2350,167,43,1,-230,2350,93,33,2,310,2350,41,29,2,1010,2350,179,44,0,-950,2360,145,34,1,-480,2360,145,38,1,-430,2360,170,44,0,-60,2360,120,44,0,580,2360,39,35,2,-390,2370,163,46,0,-100,2370,108,46,1,2790,2370,124,50,2,-810,2380,148,38,1,-740,2380,186,27,1,-330,2380,153,37,0,50,2380,166,41,0,420,2380,183,38,1,1120,2380,168,43,0,2850,2380,101,33,2,120,2390,199,50,0,940,2390,58,27,2,1310,2390,118,48,2,1380,2390,121,46,1,-540,2400,187,49,0,-200,2400,147,44,0,930,2400,58,27,2,1430,2400,111,41,2,2800,2400,128,53,0,-900,2410,186,44,0,-650,2410,206,33,1,-780,2420,181,36,1,-490,2420,186,47,1,-400,2420,190,46,0,-170,2420,178,49,1,370,2420,180,35,1,1460,2420,119,37,1,-80,2430,144,41,0,-730,2440,189,29,1,-580,2440,190,47,0,-110,2440,146,38,1,120,2440,151,44,0,1090,2440,50,24,2,2630,2440,99,46,2,-840,2450,178,46,0,-640,2450,177,43,1,-260,2450,188,39,1,60,2450,154,44,1,1150,2450,40,28,2,1530,2450,90,31,2,-390,2460,187,41,1,540,2460,183,39,1,1620,2460,92,35,2,2750,2460,117,55,2,-920,2470,172,49,1,480,2470,178,41,1,1660,2470,91,40,2,2630,2470,94,49,2,2700,2470,106,49,2,-800,2480,191,47,1,-450,2480,163,40,0,160,2480,153,51,0,1700,2480,94,36,2,2590,2480,86,43,2,-840,2490,183,52,0,-650,2490,187,46,1,-210,2490,136,39,1,-20,2490,147,29,1,220,2500,179,41,1,-380,2510,172,44,1,-310,2510,176,43,1,70,2510,157,35,1,300,2510,138,31,1,510,2510,159,39,1,2620,2510,70,31,2,-690,2520,204,43,1,1830,2520,85,27,2,1890,2520,111,31,2,2580,2520,90,44,2,-900,2530,158,41,1,-260,2530,171,42,1,550,2530,179,44,0,600,2530,190,46,1,650,2530,202,41,1,-620,2540,220,50,1,-200,2540,147,40,1,140,2540,173,48,0,1940,2540,85,36,1,2660,2540,81,36,2,-790,2550,194,48,0,-560,2550,185,31,1,200,2550,198,49,1,940,2550,65,31,2,1950,2550,85,26,1,2010,2550,87,29,1,250,2560,210,46,1,340,2560,139,41,0,1410,2560,164,47,0,2070,2560,62,24,2,-670,2570,210,46,1,-470,2570,147,41,1,-400,2570,168,52,0,-340,2570,169,40,1,-240,2570,184,43,1,-60,2570,192,51,0,-910,2580,166,26,1,-850,2580,95,31,1,-760,2580,198,46,0,-540,2580,205,49,1,670,2580,195,50,0,970,2580,119,26,1,1750,2580,173,43,1,-140,2590,167,37,1,1530,2590,179,48,0,1590,2590,189,38,1,1800,2590,201,41,1,2200,2590,97,23,1,2890,2590,119,44,0,-580,2600,197,51,0,-70,2610,178,42,1,70,2610,179,41,1,380,2610,182,41,1,1260,2610,44,26,2,1680,2610,221,48,1,-690,2620,182,47,1,-530,2620,176,48,0,1440,2620,178,44,1,1830,2620,187,39,1,2270,2620,104,31,2,2920,2620,117,52,0,-940,2630,48,26,2,170,2630,184,34,1,670,2630,185,51,0,990,2630,35,34,2,1360,2630,138,34,1,1510,2630,184,48,0,1980,2630,77,28,1,2830,2630,107,44,2,-860,2640,190,46,0,-640,2640,189,48,0,-600,2640,182,51,0,-500,2640,159,38,1,-410,2640,173,40,1,110,2640,153,47,1,760,2640,207,51,0,820,2640,192,43,1,1620,2640,183,39,0,1760,2640,179,48,1,1790,2640,176,53,0,-360,2650,126,33,0,510,2650,169,42,0,1080,2650,155,28,1,1920,2650,221,36,1,-280,2660,147,39,1,-240,2660,176,43,1,290,2660,175,41,1,400,2660,190,48,1,450,2660,164,44,1,1400,2660,150,39,1,1670,2660,217,53,0,-910,2670,181,33,1,-680,2670,179,42,1,-460,2670,176,46,1,1510,2670,178,49,0,1580,2670,170,45,0,2030,2670,134,24,1,2870,2670,73,41,2,-840,2680,177,37,1,-520,2680,162,55,0,-180,2680,194,42,1,-140,2680,207,49,1,120,2680,153,51,0,740,2680,190,46,0,910,2680,193,38,1,1220,2680,64,38,2,1350,2680,145,39,1,1800,2680,188,48,1,2190,2680,171,41,1,2810,2680,119,44,0,-590,2690,174,48,0,-390,2690,111,36,1,190,2690,178,41,1,260,2690,176,42,1,360,2690,197,46,0,600,2690,87,31,1,1200,2690,66,38,2,1430,2690,175,41,1,2360,2690,104,39,2,-560,2700,166,51,0,-290,2700,155,36,1,460,2700,164,53,0,490,2700,163,53,0,1470,2700,157,41,0,1910,2700,154,31,1,-860,2710,174,48,0,-700,2710,147,31,1,1940,2710,170,43,1,80,2720,165,38,1,1140,2720,132,30,1,1580,2720,175,46,0,-250,2730,170,51,0,-170,2730,178,45,1,-20,2730,194,39,0,190,2730,195,44,1,420,2730,175,49,1,490,2730,159,53,0,960,2730,197,44,1,1980,2730,195,48,1,2160,2730,131,37,0,-620,2740,168,34,1,-420,2740,191,41,0,560,2740,178,43,1,1850,2740,167,39,1,2270,2740,168,43,1,-870,2750,165,38,1,-670,2750,171,30,1,-530,2750,182,50,1,-100,2750,179,43,1,360,2750,181,39,1,1180,2750,102,28,1,1730,2750,171,51,0,1780,2750,188,51,1,2180,2750,124,39,0,-800,2760,172,41,1,60,2760,170,38,1,110,2760,182,49,0,1960,2760,180,48,0,2060,2760,164,43,0,-760,2770,158,38,1,-270,2770,176,47,0,440,2770,163,47,1,630,2770,183,43,0,950,2770,180,51,1,1650,2770,192,44,0,2440,2770,106,33,2,2890,2770,119,44,0,2950,2770,107,51,2,-410,2780,204,48,1,510,2780,163,49,0,1730,2780,168,49,0,1840,2780,169,39,1,1920,2780,185,39,1,2120,2780,68,33,2,-550,2790,180,53,0,-40,2790,208,29,1,1310,2790,194,37,1,1780,2790,149,41,1,-300,2800,181,48,0,-200,2800,131,33,0,-100,2800,180,46,0,930,2800,181,51,0,2e3,2800,199,52,0,2210,2800,150,34,1,-720,2810,167,41,0,-590,2810,185,41,1,230,2810,203,40,1,420,2810,163,32,1,570,2810,170,45,0,660,2810,178,47,1,860,2810,198,42,1,1660,2810,178,46,1,2340,2810,160,37,1,2900,2810,108,53,2,-900,2820,179,41,0,-120,2820,164,40,0,150,2820,215,46,1,500,2820,145,33,1,1710,2820,182,51,1,1880,2820,201,49,0,2070,2820,185,48,0,2270,2820,180,35,1,1070,2830,220,43,1,1340,2830,184,43,0,1580,2830,143,37,1,1760,2830,164,44,0,-790,2840,187,44,1,-700,2840,181,44,1,-500,2840,175,49,1,-450,2840,186,48,0,-390,2840,210,53,0,-270,2840,183,39,1,-210,2840,156,41,0,1420,2840,190,38,1,1550,2840,144,34,1,1870,2840,195,52,0,2380,2840,147,38,1,2920,2840,107,54,2,-870,2850,166,44,0,-320,2850,204,54,1,1010,2850,225,46,1,1720,2850,173,48,0,1810,2850,188,43,1,2030,2850,175,46,0,-960,2860,168,26,1,-300,2860,200,51,0,-120,2860,185,41,1,-50,2860,160,34,1,350,2860,191,38,0,650,2860,189,46,0,1050,2860,220,53,0,1160,2860,143,35,0,1790,2860,183,46,1,1890,2860,201,51,1,1980,2860,202,47,0,2100,2860,167,50,0,-680,2870,184,38,1,-420,2870,209,51,1,-160,2870,200,39,1,180,2870,162,39,1,1090,2870,225,53,1,1380,2870,164,44,0,2150,2870,157,43,1,-810,2880,170,39,1,-580,2880,188,42,1,-280,2880,198,55,0,-230,2880,192,49,1,760,2880,193,36,1,930,2880,185,44,1,2050,2880,174,51,0,2280,2880,122,27,1,-780,2890,173,44,1,-690,2890,182,36,1,60,2890,198,38,1,280,2890,194,42,1,570,2890,166,26,1,690,2890,191,51,0,2410,2890,166,41,0,-720,2900,184,37,1,-120,2900,150,30,1,-40,2900,161,47,0,730,2900,194,50,0,2320,2900,147,29,1,-910,2910,150,46,1,-870,2910,142,39,1,-540,2910,189,50,0,100,2910,170,53,1,260,2910,181,37,0,480,2910,187,41,1,1190,2910,192,40,1,1470,2910,193,46,0,1750,2910,154,44,0,1800,2910,191,46,1,1930,2910,183,47,1,-750,2920,162,36,0,-450,2920,175,48,0,-210,2920,175,47,1,150,2920,165,44,1,2210,2920,142,25,1,-340,2930,185,43,1,-280,2930,207,54,0,-10,2930,170,42,1,190,2930,169,47,0,310,2930,166,43,1,400,2930,173,47,0,570,2930,196,38,1,710,2930,189,49,0,950,2930,191,35,1,1680,2930,141,28,1,1870,2930,201,50,1,1970,2930,147,41,0,-780,2940,177,34,1,620,2940,236,40,1,1620,2940,131,19,1,2250,2940,52,30,1,2410,2940,178,48,1,-530,2950,192,49,0,-200,2950,184,41,1,1100,2950,195,53,0,1190,2950,180,39,0,1490,2950,192,51,0,2040,2950,175,41,0,2100,2950,180,49,0,-920,2960,167,38,1,-600,2960,185,36,1,-290,2960,200,53,1,1740,2960,155,51,0,-370,2970,159,41,0,380,2970,178,46,1,430,2970,173,41,1,810,2970,208,49,0,1040,2970,194,42,1,1910,2970,182,51,1,2500,2970,184,31,1,-240,2980,192,49,1,-170,2980,185,46,1,240,2980,164,40,1,700,2980,158,47,1,2040,2980,171,47,1,2160,2980,189,46,1,2350,2980,172,44,0,2420,2980,178,42,1,100,2990,192,48,0,330,2990,171,47,1,1750,2990,161,51,0,1960,2990,179,42,1,-540,3e3,181,44,0,370,3e3,179,42,1,510,3e3,203,46,1,840,3e3,193,48,1,1100,3e3,203,51,0,1560,3e3,172,46,0,1870,3e3,155,36,1,2260,3e3,127,31,1,-420,3010,196,54,0,290,3010,202,44,1,590,3010,196,51,0,810,3010,194,51,0,1690,3010,126,32,0,2290,3010,126,30,1,-650,3020,144,24,1,-560,3020,195,48,1,-310,3020,198,51,0,430,3020,198,35,1,660,3020,192,40,1,770,3020,211,39,1,1270,3020,177,33,1,1810,3020,179,54,0,2450,3020,189,39,1,-820,3030,158,29,1,-450,3030,159,44,0,-380,3030,202,49,0,-230,3030,150,37,1,-180,3030,193,47,1,-120,3030,195,49,0,-30,3030,167,36,1,210,3030,170,43,0,2080,3030,181,48,0,2530,3030,191,35,1,-510,3040,197,48,0,80,3040,160,41,0,1180,3040,195,41,1,2200,3040,185,46,1,680,3050,207,48,1,1930,3050,184,48,0,2480,3050,185,46,0,-780,3060,174,43,1,-690,3060,200,37,1,-590,3060,171,36,1,1100,3060,204,44,1,2390,3060,153,39,1,2550,3060,189,46,1,-750,3070,182,45,0,-530,3070,203,51,1,-340,3070,179,39,1,270,3070,181,36,1,390,3070,168,49,1,1320,3070,155,44,0,-860,3080,146,31,1,-430,3080,186,52,1,-170,3080,182,41,1,160,3080,185,53,0,910,3080,198,33,1,2020,3080,202,51,0,2240,3080,188,44,1,-580,3090,184,48,1,210,3090,194,54,0,330,3090,173,46,0,450,3090,170,37,1,630,3090,194,49,0,690,3090,211,51,0,1640,3090,148,41,1,1820,3090,164,51,1,1890,3090,172,54,0,1960,3090,159,44,0,550,3100,197,48,1,2300,3100,160,43,0,2350,3100,181,47,0,-800,3110,152,32,1,-290,3110,179,50,0,90,3110,213,52,0,750,3110,228,44,1,1470,3110,152,41,0,1920,3110,175,51,0,2140,3110,168,49,0,-380,3120,195,41,1,250,3120,193,49,1,710,3120,211,54,0,830,3120,163,34,1,1880,3120,176,48,0,2190,3120,174,47,1,2460,3120,173,49,0,-620,3130,178,36,1,-230,3130,171,47,0,-130,3130,125,31,1,-80,3130,168,27,1,950,3130,200,47,0,1160,3130,170,41,0,1410,3130,167,44,0,1690,3130,130,31,1,2070,3130,180,53,0,-850,3140,133,24,1,-20,3140,186,48,0,420,3140,211,49,0,480,3140,173,51,0,570,3140,203,46,1,760,3140,239,51,1,2890,3140,185,28,1,-760,3150,144,29,1,-550,3150,198,48,1,-240,3150,167,49,0,-180,3150,172,43,1,230,3150,197,47,1,520,3150,185,49,0,660,3150,221,43,0,1310,3150,139,44,0,1930,3150,177,43,1,-510,3160,185,36,1,320,3160,195,35,1,2160,3160,165,35,1,2300,3160,196,51,0,2510,3160,158,43,1,2570,3160,185,54,0,-810,3170,67,23,1,100,3170,198,49,0,880,3170,233,48,1,920,3170,232,46,1,1020,3170,235,45,1,1500,3170,171,52,0,2020,3170,153,44,0,-30,3180,193,50,0,130,3180,195,49,0,1380,3180,170,46,0,1830,3180,156,39,0,1920,3180,167,40,1,2620,3180,179,46,1,-910,3190,179,41,0,-220,3190,178,51,0,240,3190,182,33,1,740,3190,197,51,0,2350,3190,182,39,1,2410,3190,181,33,1,-700,3200,171,37,1,-400,3200,157,22,1,-340,3200,45,29,2,-270,3200,169,43,0,470,3210,206,39,1,1410,3210,171,51,0,1550,3210,156,37,0,2230,3210,165,38,1,-750,3220,190,39,1,-600,3220,188,44,1,-90,3220,176,35,1,1040,3220,233,44,1,1840,3220,153,34,0,2090,3220,184,49,1,2490,3220,171,43,1,2660,3220,192,48,0,2930,3220,186,33,1,-660,3230,211,46,1,-40,3230,197,53,0,190,3230,165,34,1,380,3230,200,51,0,570,3230,234,35,1,610,3230,212,36,1,640,3230,210,41,0,740,3230,203,46,1,840,3230,197,51,0,1500,3230,185,40,1,-320,3240,70,40,2,-230,3240,179,37,1,1550,3240,155,41,0,1900,3240,142,36,0,1950,3240,155,48,0,2590,3240,203,49,1,2710,3240,192,47,0,-800,3250,166,21,1,-490,3250,160,21,1,70,3250,188,39,1,430,3250,182,42,1,630,3250,197,48,1,940,3250,247,49,1,1010,3250,230,48,1,1370,3250,190,38,1,2650,3250,184,53,0,160,3260,193,41,0,720,3260,201,52,1,1790,3260,55,23,2,2250,3260,157,31,1,2370,3260,178,34,1,-50,3270,202,36,1,390,3270,202,49,1,500,3270,175,44,0,540,3270,189,45,0,1130,3270,214,49,0,1180,3270,198,39,1,2680,3270,181,51,0,-770,3280,204,34,1,-700,3280,198,38,1,-340,3280,56,27,2,1810,3280,60,28,2,2170,3280,168,45,0,2460,3280,208,40,1,2530,3280,175,53,1,2790,3280,64,30,2,-350,3290,56,26,2,360,3290,195,46,1,550,3290,192,37,1,850,3290,209,42,1,970,3290,216,46,1,-550,3300,181,36,1,250,3300,203,45,1,310,3300,199,48,0,670,3300,188,45,1,760,3300,209,46,1,1960,3300,153,46,0,2e3,3300,168,52,1,2620,3300,198,51,1,2710,3300,167,44,1,-910,3310,195,41,1,-620,3310,200,43,1,730,3310,222,54,1,1010,3310,232,44,1,1150,3310,210,43,1,1640,3310,158,43,0,2060,3310,177,47,0,-950,3320,195,41,1,-840,3320,224,33,1,70,3320,197,40,1,200,3320,208,43,1,430,3320,194,44,1,470,3320,184,38,1,1070,3320,199,47,1,1430,3320,165,38,1,1670,3320,152,37,0,1840,3320,86,22,1,1980,3320,173,53,0,2160,3320,174,36,1,2390,3320,184,33,1,610,3330,211,32,1,930,3330,186,34,1,2220,3330,155,38,0,2600,3330,175,47,0,160,3340,222,43,1,1470,3340,168,43,1,2e3,3340,157,48,0,2500,3340,182,51,1,-720,3350,198,24,1,-110,3350,196,31,1,90,3350,197,45,1,410,3350,204,49,0,700,3350,206,50,0,990,3350,178,36,1,1110,3350,196,45,1,1560,3350,156,38,1,1620,3350,166,53,0,2090,3350,178,51,0,2320,3350,132,24,1,2430,3350,184,51,0,2460,3350,180,49,0,2800,3350,164,34,1,-930,3360,216,39,1,240,3360,204,47,0,770,3360,198,49,1,890,3360,197,39,1,1660,3360,151,51,0,2260,3360,155,38,0,-640,3370,191,29,1,-550,3370,195,34,1,-460,3370,173,31,1,-40,3370,205,37,1,1030,3370,154,46,1,1740,3370,160,40,0,2490,3370,172,49,0,2720,3370,157,38,1,-320,3380,207,44,0,100,3380,197,47,1,600,3380,213,42,1,650,3380,199,46,0,1090,3380,199,45,1,1220,3380,242,51,0,1610,3380,164,46,1,2120,3380,182,48,1,-500,3390,184,48,1,150,3390,219,46,1,480,3390,189,42,1,820,3390,160,32,1,1710,3390,163,49,0,2680,3390,154,49,0,2820,3390,180,32,1,-390,3400,194,49,0,-180,3400,201,37,1,550,3400,220,42,1,1270,3400,229,51,1,1440,3400,219,38,1,1550,3400,154,41,1,2530,3400,190,44,0,-460,3410,191,48,1,380,3410,167,48,0,660,3410,202,49,0,960,3410,172,34,1,1330,3410,188,36,1,2080,3410,159,44,0,-530,3420,201,40,1,10,3420,186,22,1,1080,3420,175,33,1,1740,3420,165,43,1,2010,3420,184,48,0,2180,3420,172,42,0,2470,3420,194,54,0,-380,3430,193,44,1,-250,3430,184,34,1,120,3430,187,48,0,200,3430,201,41,1,430,3430,193,55,0,1e3,3430,196,39,1,2140,3430,156,41,0,2550,3430,203,51,0,-730,3440,227,44,1,-560,3440,205,46,1,90,3440,187,43,1,290,3440,202,41,0,510,3440,206,45,1,630,3440,182,34,1,680,3440,196,48,0,1250,3440,222,51,1,1310,3440,195,48,1,1790,3440,184,43,1,2710,3440,146,35,1,-900,3450,211,29,1,-510,3450,221,53,1,-190,3450,163,34,1,230,3450,194,41,1,1600,3450,172,39,1,2030,3450,185,51,0,2180,3450,169,48,0,400,3460,188,43,1,670,3460,211,46,1,1190,3460,228,47,0,2270,3460,161,36,1,2730,3460,140,32,1,-940,3470,169,33,1,-590,3470,173,37,0,-460,3470,207,53,0,-310,3470,220,40,1,80,3470,172,46,0,460,3470,187,53,0,740,3470,237,44,1,1850,3470,174,43,0,2060,3470,186,52,0,2230,3470,148,40,0,2390,3470,144,31,1,2580,3470,168,42,0,2630,3470,157,31,1,2840,3470,147,29,1,-850,3480,186,21,1,590,3480,216,41,1,1260,3480,228,50,1,1330,3480,171,49,1,1760,3480,168,42,1,-390,3490,198,37,1,180,3490,197,47,1,300,3490,226,37,1,350,3490,168,24,1,540,3490,198,44,1,850,3490,212,48,0,1e3,3490,195,32,1,1060,3490,194,41,1,1630,3490,177,49,0,1860,3490,171,46,0,-620,3500,205,38,1,-510,3500,223,49,1,140,3500,202,41,1,480,3500,172,49,0,940,3500,216,40,1,1570,3500,185,51,0,1710,3500,161,37,1,2180,3500,177,48,1,2220,3500,162,46,1,-910,3510,171,29,1,-320,3510,216,48,1,-80,3510,236,38,1,450,3510,186,48,1,650,3510,179,34,1,880,3510,194,46,1,1150,3510,211,39,1,1810,3510,192,53,0,2350,3510,188,51,1,-270,3520,180,39,1,60,3520,195,42,1,580,3520,170,38,1,690,3520,202,54,0,1100,3520,173,40,1,1680,3520,181,42,1,1870,3520,178,46,0,2520,3520,162,38,1,-640,3530,194,37,1,-550,3530,184,44,0,-450,3530,192,43,1,-10,3530,199,34,1,1360,3530,226,39,1,2390,3530,196,44,1,2770,3530,71,25,2,-700,3540,215,44,1,-350,3540,186,29,1,-190,3540,146,22,1,790,3540,176,41,0,1180,3540,202,38,1,1570,3540,182,40,1,1620,3540,184,49,0,2470,3540,167,50,0,2650,3540,159,39,0,-560,3550,196,34,1,410,3550,204,38,1,490,3550,181,40,1,1290,3550,193,35,1,-950,3560,172,29,1,-810,3560,179,36,1,-480,3560,148,33,1,-120,3560,202,46,0,70,3560,159,45,0,360,3560,179,39,0,670,3560,195,45,1,860,3560,195,49,1,910,3560,217,44,1,1390,3560,212,43,0,2550,3560,156,42,0,200,3570,170,34,1,320,3570,195,41,1,1030,3570,193,29,1,2230,3570,147,44,0,-720,3580,176,41,1,1850,3580,194,53,0,2110,3580,165,41,0,-680,3590,181,35,1,-310,3590,167,37,1,580,3590,201,34,1,1110,3590,197,41,0,1270,3590,135,46,0,1400,3590,203,44,0,2310,3590,167,45,0,-610,3600,174,31,1,-10,3600,216,35,1,140,3600,188,45,1,1e3,3600,206,42,1,1490,3600,130,28,1,1720,3600,154,41,0,1930,3600,198,49,0,2390,3600,171,44,0,2430,3600,176,46,1,-880,3610,189,43,0,-800,3610,186,48,0,-510,3610,178,28,1,-370,3610,206,39,1,-140,3610,209,41,1,60,3610,186,34,1,780,3610,208,53,1,870,3610,187,51,1,2500,3610,170,44,0,450,3620,178,37,1,820,3620,200,48,1,980,3620,200,41,0,1030,3620,202,41,1,1210,3620,184,36,1,2680,3620,71,36,2,-590,3630,181,38,1,350,3630,148,28,1,610,3630,179,38,1,1680,3630,145,33,0,2220,3630,177,43,0,-290,3640,168,29,1,-180,3640,176,43,0,-50,3640,187,40,1,120,3640,202,53,1,200,3640,201,43,1,730,3640,172,42,0,920,3640,207,44,1,1760,3640,166,44,1,1830,3640,177,51,1,1920,3640,177,55,0,2470,3640,183,43,1,2760,3640,75,37,2,-730,3650,220,33,1,2140,3650,183,38,1,2610,3650,184,44,1,-880,3660,193,50,0,-600,3660,179,33,1,-410,3660,219,41,1,-270,3660,180,34,1,90,3660,191,43,0,430,3660,189,38,1,860,3660,174,34,1,1260,3660,179,30,1,1340,3660,202,34,1,2940,3660,43,23,2,-180,3670,180,38,1,-140,3670,174,37,1,570,3670,190,49,0,1100,3670,167,39,1,1680,3670,136,38,0,2540,3670,168,50,0,-830,3680,181,43,1,-770,3680,215,49,0,770,3680,177,46,1,1170,3680,188,46,1,1870,3680,167,53,0,2210,3680,192,51,1,2430,3680,71,34,2,2630,3680,167,43,0,-540,3690,176,23,1,-100,3690,176,34,1,200,3690,181,36,1,320,3690,154,34,1,1830,3690,163,50,0,2760,3690,76,32,2,1420,3700,228,49,1,1530,3700,160,38,1,1920,3700,189,53,0,2490,3700,135,43,1,2900,3700,68,22,1,-720,3710,234,51,0,-30,3710,207,31,1,80,3710,175,40,1,520,3710,165,44,1,1370,3710,205,44,1,1730,3710,155,43,0,2360,3710,155,41,0,550,3720,168,51,1,1030,3720,224,51,0,1210,3720,162,34,0,1780,3720,197,48,0,2160,3720,171,46,0,2550,3720,169,47,0,-350,3730,181,36,1,-100,3730,193,38,1,120,3730,179,51,1,450,3730,182,30,1,590,3730,169,44,1,870,3730,166,36,0,1940,3730,196,53,1,-590,3740,171,36,1,-430,3740,215,40,1,-280,3740,196,34,1,330,3740,180,28,1,1290,3740,203,36,1,1420,3740,194,47,1,1710,3740,162,46,1,1890,3740,185,53,0,2210,3740,179,46,0,2660,3740,144,39,1,150,3750,167,42,0,230,3750,194,43,1,670,3750,181,32,1,780,3750,194,48,0,2340,3750,185,51,1,2950,3750,76,25,1,-850,3760,199,42,1,-160,3760,173,37,1,550,3760,160,48,1,990,3760,182,41,0,1980,3760,169,44,0,2870,3760,52,23,1,-630,3770,182,44,0,880,3770,177,51,0,1100,3770,197,44,1,1330,3770,198,46,1,1600,3770,190,44,0,1850,3770,162,51,0,2260,3770,158,47,0,2370,3770,167,46,0,-370,3780,223,44,1,-250,3780,209,46,1,0,3780,181,29,1,120,3780,181,38,1,410,3780,177,45,1,600,3780,154,39,1,650,3780,192,38,1,1260,3780,196,33,1,2470,3780,164,35,1,2920,3780,73,26,2,-920,3790,167,40,1,-750,3790,200,39,1,-430,3790,206,44,0,-60,3790,186,39,1,280,3790,201,39,1,700,3790,201,43,1,1450,3790,214,46,0,2240,3790,165,49,0,2330,3790,174,48,1,2550,3790,148,46,0,-500,3800,193,28,1,540,3800,169,37,1,740,3800,172,44,0,1750,3800,148,44,1,1810,3800,183,44,1,1950,3800,189,51,1,2870,3800,78,31,1,230,3810,205,54,0,290,3810,198,44,1,440,3810,180,41,1,1050,3810,185,42,1,1530,3810,181,44,1,-820,3820,184,51,0,-130,3820,184,32,1,600,3820,175,29,1,730,3820,172,43,0,2020,3820,175,38,1,2310,3820,157,48,0,2390,3820,128,38,0,2520,3820,140,38,1,2620,3820,150,40,1,2960,3820,60,30,2,-900,3830,168,36,1,-660,3830,180,46,0,-300,3830,201,39,1,340,3830,175,39,1,390,3830,155,38,1,940,3830,209,40,1,1150,3830,188,39,1,2090,3830,145,36,0,-570,3840,209,29,1,-220,3840,56,20,2,1370,3840,181,36,1,1570,3840,178,50,1,1910,3840,183,46,1,2420,3840,136,48,0,2900,3840,96,31,1,-960,3850,184,38,1,-690,3850,172,41,0,-440,3850,225,33,1,810,3850,202,36,1,1100,3850,168,42,1,1630,3850,169,48,1,-160,3860,193,33,1,-30,3860,222,51,0,210,3860,174,44,1,280,3860,172,37,1,510,3860,190,44,0,1260,3860,209,40,1,1850,3860,195,46,1,2080,3860,146,39,0,2650,3860,157,39,1,-840,3870,200,46,1,600,3870,211,36,1,1420,3870,181,38,1,1530,3870,196,34,1,2290,3870,143,43,0,2930,3870,130,39,0,1750,3880,169,42,0,2090,3880,153,39,1,2510,3880,127,33,1,2580,3880,48,19,1,-920,3890,205,36,1,-670,3890,172,31,1,-330,3890,222,38,1,-160,3890,181,44,1,-90,3890,209,41,1,670,3890,170,34,1,770,3890,205,49,0,890,3890,220,31,1,1060,3890,178,41,1,1610,3890,189,46,1,1650,3890,177,44,1,1880,3890,184,52,0,2440,3890,163,39,1,-380,3900,172,39,0,570,3900,178,43,1,1340,3900,180,34,1,2370,3900,116,31,1,2830,3900,131,29,1,-850,3910,202,41,1,290,3910,211,33,1,470,3910,184,31,1,530,3910,183,46,0,1260,3910,186,38,1,1560,3910,191,43,1,1940,3910,179,43,1,2810,3910,122,34,1,2920,3910,127,38,0,-550,3920,184,28,1,-460,3920,225,41,1,-120,3920,184,39,1,150,3920,200,29,1,220,3920,169,39,0,380,3920,180,43,0,1160,3920,163,38,1,1980,3920,158,40,1,-930,3930,160,36,0,-780,3930,208,27,1,-260,3930,176,27,1,660,3930,180,34,1,990,3930,207,41,0,1030,3930,202,46,0,1500,3930,199,35,1,1650,3930,148,30,1,1890,3930,169,40,1,2450,3930,133,30,1,2630,3930,144,38,0,2870,3930,126,26,1,-210,-320,242,32,0,-250,-320,227,32,0,-700,3470,222,32,0,-870,3300,201,32,1,-170,-320,201,32,0,940,3930,204,32,1,890,3240,203,32,0,590,3420,212,32,1,-380,3690,195,32,0,-410,3830,205,32,1,-670,3430,190,32,0,-970,-680,186,32,1,-710,3760,203,32,1,1260,3340,192,32,0,890,3280,201,32,0,-970,3910,196,32,1,-410,3930,188,32,1,980,3710,202,32,0,1080,3210,189,32,0,720,3930,180,32,1,-410,-560,180,32,1,1040,3770,191,32,0,-140,3360,177,32,1,-970,3200,174,32,0,-50,3410,177,32,1,1080,3730,173,32,0,780,3450,186,32,0,-970,2440,187,32,0,-50,3910,176,32,1,820,3180,163,32,1,650,2970,187,32,1,-740,3400,203,32,0,1e3,2740,167,32,0,-210,-510,184,32,1,300,3350,179,32,0,1220,3320,171,32,1,-970,-740,160,32,1,830,3060,173,32,1,-650,3280,175,32,0,520,3640,166,32,1,-120,3500,169,32,0,260,3480,161,32,0,730,3580,159,32,0,-60,3600,160,32,1,-610,3260,171,32,0,-100,3830,156,31,1,-270,-970,168,32,1,1120,3720,157,31,1,1410,3830,160,32,0,600,3930,196,32,1,-60,2720,174,32,0,620,2600,170,32,0,1710,2700,153,31,0,900,3820,152,30,0,620,3690,163,32,0,240,2850,169,32,0,-670,3690,175,32,1,-970,-640,148,30,0,-340,-300,152,30,0,-20,2820,167,32,0,990,2900,164,32,1,1380,2820,155,31,0,1480,3410,155,31,0,90,2570,152,30,1,340,-80,165,32,0,-360,2790,167,32,0,140,3130,149,30,0,850,2770,155,31,1,2080,3930,158,32,0,250,3020,172,32,1,1150,3630,169,32,0,-310,3790,159,32,1,2250,3150,152,30,1,-40,3680,163,32,0,-10,3400,163,32,1,410,3880,159,32,1,2300,3500,165,32,1,1430,2950,157,31,1,-420,3130,160,32,1,-340,3690,166,32,0,1150,2990,155,31,0,100,2810,173,32,0,2010,3130,165,32,1,-200,3750,135,27,0,100,3930,179,32,1,-660,3470,166,32,1,1470,3690,156,31,0,-70,3060,165,32,1,230,3610,157,31,1,-250,3700,165,32,1,-460,2730,148,30,0,-640,-790,155,31,1,-170,3930,172,32,0,1440,3600,154,31,1,-110,2980,160,32,0,-970,3810,156,31,1,2280,2780,156,31,1,970,3860,143,29,0,370,3180,149,30,0,2380,3220,166,32,0,-310,3420,164,32,0,1780,3850,159,32,1,1220,3880,174,32,1,-780,-970,145,29,0,2210,2990,139,28,0,950,3450,169,32,1,-360,3650,132,26,1,1150,3090,152,30,1,1550,3450,145,29,1,1050,2930,158,32,1,1170,3370,151,30,1,2640,3580,138,28,0,-270,-170,141,28,1,80,-970,144,29,1,-700,-950,143,29,1,190,3770,141,28,1,1450,3160,143,29,0,320,3900,168,32,1,-850,3580,135,27,1,-970,-600,148,30,0,2120,3540,141,28,1,750,2590,143,29,1,970,3200,143,29,0,620,3550,111,22,2,40,3130,160,32,0,20,3880,148,30,1,2610,3380,136,27,0,1710,3640,148,30,1,-580,3870,160,32,1,50,2960,157,31,1,840,2680,145,29,0,1600,2780,141,28,1,-400,2940,152,30,1,-50,3540,183,32,0,2690,3340,138,28,1,760,2960,145,29,0,2150,3060,147,29,0,1420,3260,133,27,0,790,3240,136,27,1,-940,3400,162,32,1,-40,2960,137,27,0,2360,3020,151,30,1,-340,3130,146,29,1,1610,2550,123,25,0,-870,3710,141,28,0,2040,3230,150,30,1,-180,3590,154,31,1,470,3850,166,32,1,2460,3470,145,29,1,1090,3100,153,31,1,-620,3930,154,31,1,2070,3520,156,31,1,2460,2950,135,27,1,520,2950,125,25,1,-250,-220,126,25,1,1020,2780,142,28,1,160,2590,133,27,1,2620,3120,134,27,0,1460,2660,140,28,1,2520,3930,144,29,1,400,3690,141,28,0,2150,2690,140,28,1,-710,-910,132,26,0,-740,-970,134,27,0,420,3930,138,28,1,-780,-740,130,26,0,900,2720,146,29,0,-920,2860,138,28,1,-480,3090,130,26,1,1060,3650,142,28,0,180,3820,146,29,1,-250,2620,147,29,1,680,3220,147,29,1,-890,3260,151,30,1,360,3360,154,31,1,1750,2690,151,30,0,960,3660,132,26,0,2540,3230,142,28,1,-10,2550,141,28,0,490,2870,136,27,1,-160,2470,138,28,0,1800,2970,138,28,0,2880,3170,138,28,1,690,3180,118,24,1,320,2630,134,27,0,-490,2490,122,24,0,1300,3930,149,30,0,2350,3670,132,26,1,920,3880,139,28,0,1410,3080,134,27,1,-40,3500,153,31,0,-10,3750,155,31,0,-140,3420,149,30,1,830,2920,136,27,0,800,3500,127,25,1,-500,3930,133,27,1,1460,3840,127,25,0,-200,3800,151,30,0,-520,3830,159,32,1,2510,3100,123,25,0,2410,3130,124,25,0,1770,3070,133,27,1,2920,3190,146,29,1,-860,-790,121,24,0,2140,3230,128,26,0,-360,-470,120,24,1,-750,-930,137,27,1,1190,3580,124,25,0,-850,2400,133,27,1,390,2880,131,26,1,-750,2850,127,25,0,-660,3320,146,29,1,890,2760,119,24,2,-370,-380,135,27,1,-450,-260,130,26,1,-620,2350,131,26,1,-810,2720,147,29,0,30,-120,131,26,0,-830,3290,138,28,0,1800,3560,148,30,1,1250,690,131,26,1,10,3240,144,29,1,-970,2320,122,24,1,1160,2370,127,25,1,1140,2910,135,27,0,1510,3120,125,25,1,-800,2640,142,28,0,-110,2560,115,23,2,1120,3910,137,27,1,-350,2440,134,27,0,-690,3930,148,30,1,670,2760,127,25,1,1960,2670,137,27,1,170,2380,128,26,1,1650,2710,135,27,1,280,3560,117,23,2,380,-90,113,23,2,-10,2780,124,25,0,550,2670,132,26,1,-750,3340,138,28,1,-930,3630,124,25,1,340,2900,125,25,1,2560,3110,123,25,0,2220,2710,132,26,1,-490,2790,117,23,1,2280,3210,138,28,1,150,960,129,26,1,10,-460,124,25,1,2240,2770,130,26,1,900,3920,89,18,1,1420,2900,141,28,1,760,3410,118,24,2,600,3300,133,27,1,530,3560,125,25,1,2260,3710,117,23,2,120,3270,130,26,0,100,-410,119,24,2,930,3760,139,28,0,770,310,116,23,2,2660,3900,125,25,1,-20,2610,123,25,0,2250,3880,110,22,1,-880,2320,130,26,0,1080,2370,126,25,1,1490,920,116,23,1,-80,3450,119,24,2,2040,3930,113,23,2,340,3040,138,28,0,220,3530,144,29,0,-740,3480,134,27,0,1070,530,114,23,2,1210,3510,103,21,2,2300,3540,118,24,1,2190,3550,116,23,2,240,2770,133,27,1,430,3190,115,23,2,-70,2470,123,25,1,-560,2840,111,22,2,1020,2390,113,23,1,160,2770,107,21,2,820,350,113,23,2,2500,3750,114,23,1,1650,3050,118,24,2,-310,-180,119,24,1,2960,3920,108,22,1,2600,3610,93,19,2,110,2860,130,26,1,1980,3040,88,18,1,2960,2710,122,24,0,1170,3410,118,24,2,400,140,113,23,2,1640,2860,133,27,1,390,3590,110,22,2,470,2200,118,24,2,-580,3330,122,24,1,230,270,112,22,1,-650,350,125,25,1,560,2570,125,25,1,420,2600,116,23,1,-650,1270,118,24,2,-700,410,92,18,2,220,1090,120,24,2,2960,2880,117,23,1,2660,3810,123,25,1,1540,2940,113,23,2,-580,-970,109,22,2,1460,3220,99,20,2,-940,3160,106,21,2,-160,2370,109,22,2,450,2880,124,25,0,830,3760,112,22,2,-970,2730,133,27,0,470,3040,111,22,1,2960,-620,108,22,2,250,210,112,22,2,2420,3430,123,25,1,-580,2500,115,23,2,-920,-880,123,25,0,860,390,110,22,2,1040,3450,136,27,1,2760,3480,115,23,1,980,3800,115,23,2,940,3710,117,23,2,1860,3040,105,21,1,2320,2770,118,24,1,2320,2950,143,29,1,-700,3640,127,25,1,2110,3500,110,22,2,-300,1640,115,23,1,30,1050,107,21,1,1160,650,106,21,2,1300,3030,90,18,2,-930,-520,138,28,0,60,3210,120,24,2,1980,3690,116,23,2,2110,3270,113,23,2,300,2590,103,21,2,1020,3670,121,24,1,1290,840,111,22,2,470,2430,109,22,2,-970,-900,112,22,2,-810,1100,112,22,1,1470,2590,115,23,2,2670,3690,109,22,2,600,110,106,21,2,-950,1310,104,21,2,380,2370,101,20,2,2260,3620,94,19,2,170,2420,105,21,1,1500,3e3,113,23,2,-670,3730,116,23,1,10,-290,112,22,1,-460,1430,111,22,2,370,3130,91,18,2,-970,2400,129,26,0,180,3140,100,20,1,2310,2870,118,24,2,110,990,106,21,1,1430,3650,113,23,1,860,2240,105,21,2,-770,1120,110,22,2,2430,3790,105,21,2,40,1460,104,21,2,2960,3210,105,21,2,0,-410,104,21,1,-210,-210,103,21,1,-750,2630,121,24,1,30,-80,97,19,2,830,2720,108,22,2,2180,2900,103,21,1,-870,3200,118,24,1,1370,2910,124,25,1,-950,2270,115,23,2,2830,2230,100,20,2,360,200,108,22,2,2460,3740,99,20,2,350,-40,93,19,2,-160,-200,102,20,1,1060,3270,95,19,2,2550,3360,106,21,2,1870,2630,101,20,1,80,1420,99,20,2,260,3900,136,27,1,1040,2740,108,22,2,2330,3930,115,23,2,-970,3490,112,22,2,2960,2570,100,20,2,-520,1140,105,21,2,1430,810,104,21,2,-660,-890,81,16,2,-770,3180,128,26,0,170,1610,102,20,2,-170,2510,106,21,2,-690,320,103,21,1,-370,1550,116,23,2,1980,3630,110,22,2,80,-250,103,21,1,-740,440,105,21,1,-690,1270,103,21,1,-720,2470,129,26,0,890,3020,107,21,2,1140,3050,80,16,2,2510,3470,108,22,2,-80,2680,90,18,2,1490,880,102,20,1,-420,1430,107,21,1,580,2480,107,21,1,110,950,102,20,2,2940,-900,105,21,2,2110,2670,114,23,1,680,220,96,19,1,-270,2490,84,17,2,620,3160,98,20,2,-240,2410,96,19,2,-930,3440,102,20,2,80,2350,92,18,2,500,3090,97,19,2,1610,3040,95,19,2,940,2330,98,20,1,1330,840,95,19,1,-370,-260,97,19,2,1360,3600,114,23,2,-40,-430,91,18,1,900,390,89,18,2,-360,2890,113,23,1,-700,1430,110,22,1,820,3900,104,21,2,2560,-790,105,21,2,-850,2540,93,19,2,1360,3060,93,19,2,-350,-430,107,21,1,-330,1560,103,21,1,100,-60,105,21,2,1870,3170,104,21,2,-250,110,94,19,1,-760,1230,86,17,2,310,60,95,19,2,1270,3820,103,21,1,2230,3290,100,20,1,2960,2940,95,19,2,1220,590,104,21,1,-460,3820,125,25,0,2850,-720,96,19,2,480,3650,91,18,2,-880,-550,98,20,2,-700,1210,89,18,2,-290,-220,89,18,1,-200,40,92,18,2,-150,90,91,18,2,880,3090,120,24,2,2620,-840,95,19,2,330,610,88,18,2,-970,2980,105,21,1,2330,3880,108,22,1,-710,3240,83,17,2,2660,3460,94,19,2,-300,3170,82,16,1,-230,180,89,18,2,-280,3370,110,22,2,430,2420,92,18,2,-590,1270,98,20,1,310,270,97,19,1,360,3770,100,20,2,1590,3730,104,21,1,1450,2740,83,17,1,-960,1440,96,19,2,740,3070,84,17,1,-810,3920,88,18,1,280,3250,91,18,2,710,2800,102,20,1,1770,3110,92,18,2,-160,2550,113,23,2,2680,2420,94,19,2,520,0,89,18,1,360,1200,89,18,2,1140,3790,90,18,2,-150,390,97,19,2,2470,-830,92,18,2,2620,3760,113,23,2,510,2210,117,23,2,2960,2660,70,14,2,720,3400,85,17,2,-480,3620,87,17,2,-230,1530,94,19,2,-720,2950,114,23,2,1330,3110,88,18,2,-320,3630,74,15,2,260,170,96,19,2,-30,2330,108,22,2,180,2980,101,20,2,-920,1250,99,20,1,-70,3e3,91,18,2,310,2700,81,16,2,2780,2710,92,18,2,-710,3110,95,19,1,-890,3750,75,15,1,2490,3e3,93,19,2,2430,-790,98,20,2,380,10,89,18,1,1300,790,92,18,2,520,3320,89,18,1,-430,3880,109,22,2,-610,2850,94,19,2,2370,2730,87,17,2,180,3930,77,15,2,-560,3200,88,18,2,680,2680,98,20,2,20,2740,70,14,2,160,-110,96,19,2,740,3530,85,17,2,170,-360,92,18,1,-10,1230,86,17,2,790,3060,80,16,1,-830,3470,103,21,2,-590,2390,90,18,1,2190,3810,101,20,1,-170,-360,66,13,2,-140,3720,107,21,2,-880,2970,104,21,2,1570,2530,102,20,2,-560,-870,97,19,2,2690,-910,89,18,2,1430,3920,97,19,2,170,1e3,87,17,2,1280,3120,93,19,2,1840,3930,84,17,2,-970,1350,74,15,2,-940,2520,85,17,2,1250,3730,64,13,1,820,2070,98,20,2,2600,3070,100,20,2,780,2920,86,17,2,-80,3360,58,12,1,-770,3860,108,22,1,1010,3520,104,21,1,800,220,84,17,2,60,2650,66,13,2,1520,2900,92,18,2,1800,3890,79,16,2,1080,3560,81,16,2,450,130,91,18,1,-100,2640,71,14,2,1750,1100,82,16,1,1060,480,91,18,1,-460,2970,69,14,2,610,60,92,18,2,-70,220,85,17,2,1900,3790,65,13,2,1360,2570,79,16,2,2810,2450,91,18,1,1950,2810,89,18,2,-570,1480,91,18,2,2360,3560,56,11,2,-20,-360,84,17,1,1470,980,91,18,2,540,2620,96,19,1,260,2610,94,19,2,1110,2820,72,14,2,120,1190,95,19,2,210,2460,78,16,1,-80,-950,89,18,2,2750,-640,86,17,1,2590,3570,99,20,2,-940,1190,88,18,2,2060,3800,82,16,1,-770,2350,99,20,2,-520,1100,81,16,2,310,1090,81,16,2,2790,2500,98,20,2,-130,1100,91,18,2,70,1050,77,15,1,110,3230,75,15,2,1290,2200,73,15,1,-170,-930,82,16,2,1680,3100,82,16,2,210,30,85,17,2,-250,3070,87,17,2,-350,2480,82,16,2,2180,3230,99,20,2,2920,2900,83,17,2,-250,1090,91,18,2,310,720,82,16,2,320,-170,75,15,2,1850,1190,84,17,2,120,1390,73,15,1,1010,410,85,17,2,80,3770,80,16,2,-890,1450,90,18,1,0,3700,94,19,2,1640,3780,105,21,2,180,3190,70,14,2,-40,20,89,18,1,-520,1320,86,17,1,1190,3080,76,15,1,10,980,90,18,1,2310,3060,109,22,2,2560,3620,69,14,2,2070,2720,85,17,2,2360,3630,53,11,2,330,3240,88,18,1,2100,3620,89,18,1,580,3190,86,17,1,2030,3520,80,16,2,-520,3270,90,18,2,300,2550,59,12,2,780,350,82,16,2,-810,-910,82,16,2,-480,-300,84,17,1,-220,3390,92,18,2,2400,3910,108,22,2,1200,2380,87,17,2,830,3720,91,18,2,0,-250,82,16,1,1450,2520,81,16,2,1690,2560,106,21,1,940,2290,100,20,1,-50,3750,85,17,2,130,60,89,18,2,-830,3060,67,13,2,120,3550,89,18,1,-210,-470,70,14,1,-660,1110,84,17,1,1250,2390,82,16,2,-810,3330,87,17,2,-230,-170,63,13,1,1660,3580,72,14,2,90,1150,80,16,2,20,2410,93,19,2,-270,1700,85,17,2,690,3830,85,17,2,-870,460,77,15,2,-320,2750,85,17,2,1720,3460,85,17,1,1070,3610,65,13,2,1050,3010,63,13,2,890,2840,83,17,1,690,3610,80,16,2,130,1610,79,16,2,2140,2820,76,15,1,2960,3110,83,17,2,170,-60,82,16,2,1190,3820,84,17,1,1060,3050,83,17,2,-310,2420,95,19,2,-20,3070,91,18,2,2700,3730,83,17,1,1020,3880,85,17,2,-220,230,80,16,2,-810,540,78,16,1,270,3200,71,14,2,-580,3810,68,14,1,-180,3350,82,16,2,-720,1140,80,16,2,-670,3390,55,11,2,-90,-10,86,17,2,-620,1140,85,17,2,260,2510,63,13,1,-150,2790,73,15,2,370,3880,90,18,1,1480,3300,82,16,2,210,2620,77,15,2,1300,2840,78,16,2,1700,3790,82,16,1,820,390,77,15,1,1140,3220,86,17,1,1230,3670,75,15,1,1920,3550,73,15,1,-760,3570,61,12,2,90,70,77,15,2,2360,2930,77,15,2,0,1160,76,15,2,540,3050,83,17,2,-970,940,87,17,1,-50,-20,78,16,2,2810,3480,85,17,1,400,180,80,16,2,490,2260,76,15,2,230,2720,66,13,2,2800,3420,78,16,1,-190,2330,66,13,2,-290,3900,68,14,2,2660,-850,82,16,2,2320,1610,88,18,1,320,2740,79,16,2,1290,690,79,16,1,1740,3840,68,14,1,270,910,83,17,2,1380,3780,82,16,1,1270,3160,66,13,1,40,-250,84,17,1,180,1250,74,15,2,-500,2540,81,16,2,1560,3780,63,13,2,1510,3450,79,16,2,1500,2540,72,14,2,-820,-840,71,14,1,2760,3260,76,15,1,-420,3700,25,9,2,1380,520,82,16,2,330,530,78,16,2,-30,1840,77,15,2,-20,210,80,16,2,1290,3670,76,15,1,1910,3310,83,17,2,-170,-400,77,15,1,900,3700,55,11,1,-530,2500,80,16,2,-10,1110,82,16,1,1310,3630,79,16,1,2230,3390,88,18,2,-910,2370,78,16,2,-90,-830,83,17,2,-190,1750,85,17,2,-970,-560,79,16,2,750,2730,75,15,1,440,3700,56,11,2,1050,2330,73,15,1,-150,1060,75,15,1,1860,2530,74,15,1,-200,1390,75,15,2,-430,1130,74,15,2,-20,-190,80,16,2,1380,3470,78,16,2,-110,2310,69,14,1,-740,-740,62,12,2,2600,-800,81,16,2,1280,650,71,14,1,-810,3770,40,9,2,30,2920,63,13,2,1370,2340,77,15,1,1110,2640,73,15,1,880,2650,59,12,1,800,2680,68,14,2,2740,2410,73,15,1,-420,-510,74,15,2,900,3400,51,10,1,1670,1070,69,14,1,-710,3800,44,9,1,-290,580,76,15,2,900,2320,74,15,1,330,3200,69,14,1,-60,-310,61,12,1,1280,2990,67,13,1,1200,2990,72,14,2,2170,3620,69,14,2,2860,3130,75,15,1,940,3070,45,9,2,-380,-770,71,14,1,2470,3860,69,14,2,120,880,70,14,1,-190,1790,80,16,2,1150,3170,77,15,1,-330,1110,69,14,2,1600,3080,81,16,2,-350,2680,83,17,1,420,30,59,12,1,2920,2710,68,14,2,1400,3520,65,13,2,140,710,76,15,2,210,1610,70,14,2,-280,3560,76,15,2,-210,1050,84,17,1,-330,1420,75,15,2,-890,3420,76,15,2,330,400,80,16,1,1410,3370,75,15,2,-640,3170,83,17,2,2220,3250,55,11,1,-290,-720,77,15,2,330,3430,51,10,2,-110,580,70,14,2,-970,-450,73,15,2,1540,3660,80,16,1,2300,3640,70,14,2,2920,-940,75,15,2,-670,-750,77,15,1,2020,3770,70,14,2,230,3220,97,19,2,2880,2310,65,13,1,-580,600,69,14,2,-970,1480,72,14,1,1560,2460,72,14,2,2420,3300,56,11,2,230,960,64,13,2,1790,3600,76,15,2,1210,3920,70,14,2,650,3610,45,9,2,2730,-700,80,16,2,790,3800,67,13,2,-910,1030,75,15,1,1150,2410,70,14,1,1530,880,75,15,1,1620,970,76,15,2,-960,1540,80,16,1,-940,2590,65,13,2,-410,1080,77,15,1,-220,3660,63,13,1,-170,-550,68,14,1,2420,3500,61,12,2,-200,-130,63,13,2,2210,1520,67,13,2,-20,3810,44,9,2,2850,2760,74,15,2,-260,3480,63,13,1,-740,2530,52,10,2,-870,1160,68,14,1,-80,1060,73,15,1,-790,3140,71,14,2,-370,1630,78,16,2,2960,2530,67,13,2,-350,1730,65,13,2,-510,1610,70,14,2,-170,3550,63,13,2,-820,1520,64,13,2,-130,250,70,14,2,400,-130,70,14,2,0,3360,86,17,2,1280,3080,71,14,2,2110,3170,62,12,1,-420,3190,63,13,1,-130,-360,70,14,2,200,230,83,17,2,970,2380,75,15,1,-490,590,76,15,2,40,-970,68,14,1,-170,-60,77,15,2,380,2550,64,13,2,560,2860,57,11,2,480,3740,82,16,2,150,1430,70,14,2,-740,400,58,12,1,-770,1080,73,15,1,300,-210,55,11,2,220,150,59,12,2,-810,-630,72,14,2,2410,2730,66,13,2,2280,2650,74,15,2,2030,2720,51,10,2,2e3,1330,63,13,2,1140,2330,69,14,1,560,3360,57,11,1,640,3730,53,11,2,-630,3570,63,13,2,150,120,68,14,2,-890,3070,67,13,2,1230,3770,103,21,1,60,1580,59,12,2,2600,3420,60,12,2,180,620,65,13,2,1200,780,60,12,2,2110,1400,70,14,2,-510,3770,56,11,2,260,-80,61,12,2,-120,-120,69,14,2,50,20,56,11,1,820,3430,71,14,2,80,1820,70,14,2,860,3930,62,12,2,2440,3180,61,12,2,2770,-600,65,13,1,950,3540,47,9,1,1970,3140,56,11,1,1250,3530,67,13,2,-260,530,61,12,2,530,3220,48,10,1,-370,3860,73,15,2,80,-310,64,13,1,-710,3160,70,14,2,-520,1480,68,14,2,-310,2460,62,12,2,1630,3740,61,12,2,2010,2920,38,9,2,730,3030,48,10,2,-520,3580,54,11,1,2850,2800,66,13,2,860,3330,55,11,1,-610,3690,56,11,2,920,350,62,12,2,-440,2610,59,12,1,230,1450,60,12,2,1520,3360,82,16,2,140,3890,59,12,1,-60,-60,72,14,2,120,640,66,13,1,2370,1680,67,13,1,2750,2010,65,13,1,0,470,71,14,2,1090,2330,64,13,1,1380,3880,37,9,1,2740,2510,66,13,2,2410,2780,62,12,2,-830,580,62,12,2,470,2960,65,13,2,1990,3200,52,10,2,230,1500,66,13,2,-930,3270,74,15,1,460,2620,58,12,1,430,1290,71,14,2,-970,1070,66,13,2,1070,3160,66,13,1,2110,3460,48,10,1,-770,3900,60,12,1,-930,3670,61,12,2,340,440,69,14,1,780,180,71,14,2,-740,3020,80,16,1,60,3930,48,10,1,-500,3230,70,14,1,2600,-760,70,14,2,-120,-60,66,13,2,1330,3700,49,10,2,-80,3170,61,12,2,-680,1150,57,11,2,-620,1100,68,14,1,1580,940,67,13,1,590,150,66,13,2,-70,60,70,14,2,-310,-100,66,13,1,-250,1390,63,13,2,1630,2600,48,10,2,-620,3010,77,15,2,2770,2670,65,13,2,-750,660,65,13,2,-230,1710,61,12,2,1e3,3120,64,13,2,1140,3870,56,11,1,-50,2400,58,12,2,2860,-550,68,14,2,1520,3490,45,9,2,-900,1570,60,12,1,230,2660,52,10,2,1560,2770,61,12,2,320,200,65,13,2,2620,3720,28,9,2,930,3600,25,9,1,550,120,60,12,2,-850,1600,66,13,1,70,650,60,12,2,-630,1560,60,12,2,-860,980,64,13,1,1140,3470,51,10,2,-680,2420,53,11,2,2880,2880,63,13,2,200,-120,59,12,2,-810,2600,45,9,2,-470,3780,35,9,2,-570,3670,41,9,2,-350,3460,56,11,2,2360,3300,52,10,1,2610,3500,60,12,2,940,3370,49,10,2,310,-30,54,11,1,1330,3560,55,11,2,-130,2930,66,13,2,1840,1150,72,14,2,1950,1e3,75,15,1,280,2790,49,10,1,1e3,2960,58,12,1,2340,3230,46,9,2,340,2390,48,10,2,1730,3330,53,11,1,1350,2780,73,15,2,-350,3350,56,11,1,-860,2810,46,9,1,-830,660,60,12,2,-970,3450,56,11,1,-210,2770,38,9,1,1480,3630,55,11,1,-480,640,62,12,1,1260,2090,58,12,2,2690,3530,53,11,2,2060,2680,61,12,2,420,1450,62,12,2,-770,1650,65,13,2,2090,3080,43,9,2,-380,3530,49,10,2,870,2950,51,10,1,2900,3230,39,9,1,1140,3560,28,9,2,20,1740,59,12,1,-210,-80,59,12,2,510,2430,52,10,1,-110,90,55,11,2,1710,1060,58,12,1,2480,-720,63,13,2,1110,3430,56,11,2,-380,2730,51,10,2,-180,2290,51,10,2,2260,2590,55,11,2,1910,2740,43,9,2,-910,480,58,12,2,520,-270,62,12,1,-870,3340,41,9,2,-380,1160,44,9,2,430,2460,54,11,1,1250,860,66,13,1,730,300,53,11,2,-830,1030,56,11,1,-330,2610,61,12,1,190,290,66,13,2,1540,3740,53,11,1,1940,1220,59,12,2,-210,1190,45,9,2,240,3710,59,12,2,1700,3160,52,10,2,1430,3440,47,9,1,-650,2700,53,11,2,300,140,44,9,2,790,2720,52,10,2,200,2780,40,9,2,1380,3290,61,12,2,240,1190,57,11,2,1050,2640,55,11,1,380,3640,43,9,2,1340,2720,49,10,2,910,3440,51,10,1,-100,-530,44,9,1,1660,1110,60,12,1,-810,3e3,55,11,2,70,920,44,9,2,50,2800,74,15,2,-330,590,48,10,2,-130,3460,36,9,1,210,1010,46,9,2,1910,2610,51,10,1,-240,20,56,11,1,-830,450,61,12,2,-150,1710,51,10,2,640,210,58,12,2,-870,3470,42,9,2,-170,240,54,11,2,2760,-950,59,12,2,160,1390,51,10,1,2020,1290,57,11,2,190,-320,48,10,1,-820,3240,50,10,2,-150,2630,44,9,2,-370,2620,58,12,1,1110,2730,59,12,2,-460,3150,50,10,2,2030,3890,65,13,2,2010,3730,40,9,2,1610,2920,46,9,1,-630,2310,59,12,1,-220,-630,48,10,1,-700,1390,57,11,1,820,3320,45,9,1,170,70,48,10,2,510,-40,49,10,1,-660,510,63,13,2,-40,-530,46,9,2,-90,2890,29,9,2,500,3810,32,9,1,-550,510,58,12,2,1880,2670,49,10,1,820,2280,47,9,2,2510,2940,38,9,2,230,410,50,10,2,1400,2610,25,9,2,2220,2890,52,10,2,1440,3560,46,9,1,-400,580,50,10,1,110,180,63,13,2,170,3540,50,10,2,1940,3360,42,9,2,1650,2940,38,9,1,1240,3010,62,12,1,1200,2870,30,9,2,1460,2780,56,11,2,-760,3750,25,9,1,1070,2680,48,10,2,180,910,33,9,2,-970,670,67,13,2,860,3390,43,9,2,1650,3620,48,10,2,-630,3400,41,9,2,1550,3160,30,9,1,-720,510,63,13,1,-740,3620,27,9,2,-60,-390,47,9,1,1700,3560,28,9,2,1740,2500,61,12,1,-210,310,54,11,2,1860,3310,59,12,1,-730,330,48,10,1,1690,1010,52,10,1,-850,520,44,9,1,220,600,49,10,1,2320,2700,41,9,2,-410,-360,35,9,1,1580,3310,57,11,1,540,2900,47,9,2,-400,1490,54,11,1,1860,3430,41,9,2,-730,3840,47,9,1,-120,-970,46,9,2,-140,3160,43,9,2,2900,3110,54,11,2,-560,670,53,11,2,-370,1440,51,10,1,2860,-940,54,11,2,2810,2780,54,11,2,1220,3280,36,9,1,780,2090,46,9,1,-660,3120,47,9,2,1490,630,44,9,1,480,3590,42,9,1,430,2840,44,9,2,1200,3120,54,11,1,2420,2850,35,9,1,-420,3620,63,13,2,-120,1280,53,11,2,-410,-890,48,10,2,-130,3090,25,9,1,-290,-760,53,11,2,-550,1180,45,9,2,1230,2720,54,11,2,-50,1700,39,9,1,240,-210,43,9,2,1050,440,37,9,1,-40,1780,52,10,1,-970,1140,43,9,2,970,570,57,11,2,-270,-70,51,10,1,2320,3020,43,9,1,-60,370,51,10,2,2420,3730,54,11,2,-440,2530,28,9,2,-750,1470,25,9,1,-870,3800,26,9,1,-120,3790,26,9,2,-530,1270,49,10,1,-840,3110,34,9,2,200,780,48,10,2,-830,1260,42,9,2,200,190,35,9,2,1330,710,44,9,2,-300,3690,46,9,2,330,880,64,13,1,1970,1270,40,9,2,-850,3020,45,9,2,1490,840,45,9,1,2720,3630,47,9,1,1410,2780,38,9,2,430,1830,47,9,1,280,1210,53,11,2,1170,540,45,9,1,700,2720,50,10,2,2840,3420,51,10,2,-310,540,37,9,2,-70,2320,41,9,1,720,3870,25,9,2,-250,1430,46,9,2,2070,1380,37,9,2,1610,2990,40,9,2,-330,-710,45,9,1,270,790,49,10,2,2860,2710,52,10,2,2480,1730,53,11,1,290,1850,56,11,2,-960,2940,43,9,2,130,3820,51,10,2,140,3030,30,9,1,2870,3850,52,10,2,560,10,48,10,1,2430,3070,37,9,2,390,2800,40,9,1,1480,3570,58,12,1,10,140,50,10,2,1020,620,44,9,2,-240,610,49,10,1,1100,3470,36,9,2,840,2110,46,9,2,800,2600,39,9,2,-970,630,50,10,1,1890,1270,43,9,2,2620,3890,33,9,2,1290,880,47,9,1,-230,-970,30,9,1,-40,3450,36,9,2,-220,3930,48,10,2,-40,620,50,10,2,-50,2760,25,9,2,2040,2570,45,9,2,280,330,39,9,1,1500,3840,25,9,2,360,3730,45,9,2,-140,340,50,10,2,2540,3860,46,9,2,1560,670,46,9,1,-10,2690,47,9,2,1470,3260,44,9,2,-610,1230,53,11,2,270,730,53,11,2,-970,3650,40,9,2,-170,2830,41,9,1,-10,3920,46,9,2,2360,3150,25,9,2,-200,-20,35,9,1,-100,480,47,9,1,2920,2560,50,10,2,220,1050,40,9,2,1760,3920,45,9,2,-920,-920,38,9,2,2770,2170,49,10,2,620,2640,54,11,2,-370,3240,54,11,1,1710,2900,41,9,2,1590,3220,59,12,1,220,-50,38,9,1,-40,2650,62,12,2,500,2610,42,9,1,1790,860,55,11,2,-910,380,50,10,2,40,3280,54,11,1,1160,3730,25,9,1,180,3890,25,9,1,2780,3310,41,9,1,880,3860,37,9,2,2700,2530,44,9,2,190,3730,25,9,2,2370,2880,32,9,2,-910,2720,35,9,1,30,1690,49,10,1,1540,3280,44,9,2,1680,3470,35,9,1,-270,1570,44,9,2,2850,2420,43,9,1,2110,2710,43,9,1,10,20,39,9,1,2900,1910,60,12,2,290,3600,25,9,1,-620,1180,42,9,2,-490,510,51,10,1,-620,610,42,9,2,190,710,42,9,2,860,3820,38,9,2,600,2730,26,9,2,-630,3650,30,9,1,2740,3520,46,9,2,1330,2880,51,10,2,1320,3190,35,9,1,2710,-850,59,12,2,1700,3040,42,9,2,240,3650,25,9,2,690,3650,39,9,2,-530,580,47,9,2,1720,3910,48,10,1,-590,2920,28,9,1,2300,2610,37,9,2,-940,3530,40,9,1,2940,3250,25,9,1,860,2330,37,9,1,0,3440,25,9,1,2120,3930,34,9,2,2350,3340,34,9,1,10,2880,34,9,2,-210,270,41,9,2,-240,3280,38,9,2,1450,3070,37,9,1,2300,3380,40,9,2,1500,2430,39,9,2,460,3280,29,9,2,2330,2660,40,9,2,-840,1480,51,10,1,2530,2980,40,9,2,-110,540,36,9,2,-450,1080,36,9,1,2940,2220,38,9,1,2790,3700,46,9,1,-640,2970,45,9,2,-190,-680,37,9,1,280,2840,48,10,2,2400,3020,25,9,2,2420,3220,26,9,2,-540,3620,34,9,1,160,580,42,9,1,30,3790,29,9,2,-550,3720,25,9,2,2450,2740,42,9,2,850,2850,43,9,2,-320,-820,58,12,1,-180,3490,41,9,2,-150,1780,37,9,2,-580,3590,25,9,1,0,690,36,9,1,-130,-860,36,9,2,600,2880,33,9,2,1170,2270,46,9,2,-130,-410,40,9,1,260,840,35,9,2,-120,3250,41,9,2,360,3680,40,9,2,1610,3600,47,9,2,-100,3320,25,9,1,0,1460,30,9,1,-440,650,45,9,1,1660,3e3,42,9,2,2770,3380,37,9,1,980,2290,57,11,2,-360,3820,25,9,2,-330,-780,28,9,1,2870,3460,37,9,2,-280,3250,28,9,1,250,40,43,9,2,-450,-880,38,9,1,-970,-940,28,9,1,2320,1570,26,9,1,250,370,41,9,1,1300,3890,25,9,2,-820,3730,30,9,2,40,760,49,10,1,160,840,36,9,1,140,520,45,9,2,550,3840,25,9,2,-710,660,34,9,1,-810,1220,34,9,2,-970,1030,28,9,2,2310,3700,25,9,2,900,2260,37,9,1,190,-280,38,9,2,2550,2550,44,9,2,1530,610,39,9,1,-600,3170,25,9,2,-570,2300,56,11,1,-220,540,37,9,2,470,2830,31,9,2,710,2240,41,9,1,1560,1050,31,9,2,1370,3100,32,9,1,-960,3590,36,9,2,1720,3120,30,9,2,-850,1100,31,9,1,250,2470,25,9,1,910,2940,40,9,1,2860,3890,28,9,2,1110,500,34,9,2,780,-30,41,9,1,-570,560,49,10,2,1530,3550,43,9,1,2770,2320,39,9,2,80,1100,32,9,2,200,670,39,9,2,880,290,29,9,2,-110,1350,33,9,2,-50,2520,25,9,2,-510,3310,44,9,2,-120,1150,34,9,1,370,1480,44,9,2,90,1780,33,9,2,820,2170,42,9,1,-740,580,48,10,2,-420,-770,39,9,2,2520,-870,41,9,2,-40,1070,39,9,1,390,1820,37,9,2,-150,580,29,9,2,-30,550,40,9,2,-380,1370,33,9,2,-930,3230,28,9,1,810,2780,28,9,1,2470,2780,33,9,2,330,2500,35,9,2,-820,-970,26,9,2,220,-550,42,9,2,1370,3420,36,9,1,450,2240,25,9,2,810,3280,25,9,1,2070,2640,44,9,1,2230,1230,46,9,2,720,2080,40,9,1,50,2170,46,9,2,180,1650,33,9,2,-410,-600,25,9,1,730,-110,40,9,2,-760,-680,37,9,2,-620,670,28,9,2,2260,3840,25,9,2,2380,1610,49,10,2,-450,1720,32,9,2,2110,3680,37,9,1,660,3690,31,9,2,260,3410,25,9,2,1010,3e3,26,9,1,-360,3570,25,9,1,2590,-710,44,9,2,60,1880,41,9,1,2140,-960,40,9,1,1130,2690,35,9,2,-40,1180,25,9,2,2850,3380,25,9,2,-780,700,33,9,2,1660,3140,35,9,2,660,2490,44,9,1,640,2680,25,9,2,90,600,45,9,2,270,2730,25,9,2,1310,3820,25,9,1,-210,2600,25,9,2,2390,1380,29,9,1,2800,2100,35,9,2,480,-290,39,9,1,-170,-510,26,9,1,-900,1630,41,9,1,-900,1500,27,9,1,-400,-640,29,9,1,-660,2370,25,9,1,2660,3130,43,9,1,2440,-740,25,9,2,1650,3420,37,9,1,710,2840,28,9,2,2380,3440,35,9,1,-190,-970,33,9,2,-90,-350,31,9,1,1650,2560,25,9,2,-660,2780,25,9,2,650,2240,41,9,2,2820,2720,27,9,2,-670,3780,25,9,2,20,200,32,9,2,-960,1600,31,9,2,1950,1040,25,9,2,-510,3680,32,9,2,-580,1080,38,9,2,1980,3470,25,9,2,1950,2620,25,9,1,2690,-720,40,9,1,-50,1130,37,9,1,2320,3460,25,9,1,2770,-870,33,9,2,20,280,32,9,1,-10,1030,30,9,1,1500,3730,25,9,1,20,3840,25,9,2,-760,480,33,9,2,2260,3670,42,9,2,2710,1700,45,9,2,1220,2240,27,9,2,2770,2750,36,9,2,1470,2380,33,9,2,-810,500,32,9,1,2840,2120,31,9,2,1520,3610,32,9,1,-300,2550,25,9,2,510,3360,25,9,1,230,310,25,9,1,1200,820,29,9,2,730,3760,25,9,1,-90,3400,25,9,1,1320,2260,28,9,2,500,2300,32,9,2,1180,3860,25,9,1,1490,1020,25,9,2,1730,800,36,9,2,-450,-550,26,9,2,-290,2600,30,9,1,1780,3380,28,9,2,2920,3150,25,9,1,-710,2740,45,9,2,1e3,2570,28,9,1,2570,3520,25,9,2,1190,3160,25,9,1,820,2220,25,9,2,-740,620,35,9,2,1390,2700,25,9,1,910,520,36,9,2,-920,3570,25,9,1,630,3830,25,9,2,2670,-70,33,9,1,2230,2670,25,9,2,-160,3810,25,9,2,210,2420,25,9,1,-420,2320,27,9,2,-480,1470,25,9,1,2360,2770,25,9,1,30,2480,25,9,2,2880,1870,28,9,2,10,580,25,9,2,-490,3890,25,9,2,-70,110,35,9,2,340,2820,28,9,1,-910,2260,25,9,2,910,2540,32,9,2,190,110,30,9,2,-940,2680,25,9,2,800,2130,25,9,2,270,3520,25,9,2,-640,3880,26,9,1,20,430,26,9,2,2e3,2660,28,9,2,-370,1080,29,9,2,-720,3880,25,9,1,110,20,28,9,1,2020,3690,28,9,2,-210,3530,25,9,1,50,3650,25,9,2,2850,2580,25,9,2,-540,1570,34,9,2,2130,1480,32,9,1,1910,-70,42,9,1,2960,3780,39,9,1,2690,3770,25,9,2,2390,3670,26,9,2,100,520,27,9,2,1040,930,33,9,2,1300,3350,25,9,2,300,3750,25,9,2,460,1920,33,9,1,330,790,29,9,2,100,2480,27,9,2,200,560,25,9,1,1980,3590,27,9,2,-60,270,33,9,2,140,1880,40,9,1,530,2070,34,9,1,1760,280,41,9,1,-320,2170,38,9,2,-190,1710,25,9,2,-640,3610,25,9,2,-560,-630,39,9,2,-590,1660,33,9,1,700,90,25,9,1,310,-430,29,9,2,1900,2550,27,9,1,-140,-650,26,9,2,-530,2460,25,9,2,-680,2060,40,9,1,-670,670,30,9,2,1580,3690,25,9,2,420,1970,35,9,2,2100,1440,26,9,1,200,3270,25,9,2,-40,3310,25,9,2,2910,3720,30,9,2,290,630,25,9,1,560,1100,32,9,1,-80,2940,25,9,2,1360,2250,34,9,2,2150,2650,25,9,1,-380,3190,25,9,1,-970,420,33,9,2,-280,30,30,9,1,260,560,30,9,1,1580,3270,26,9,2,1870,-960,32,9,2,-770,1720,39,9,2,310,1660,35,9,1,300,1130,25,9,2,-870,420,25,9,2,-670,1650,27,9,2,-580,3930,25,9,1,2330,1380,31,9,2,100,450,36,9,2,-210,3710,25,9,1,60,720,34,9,2,-790,1040,26,9,1,2100,-830,36,9,2,-460,3250,30,9,1,970,2530,38,9,1,-970,3240,25,9,1,-190,390,26,9,2,610,2390,30,9,1,450,1370,26,9,1,190,950,25,9,2,-260,2360,25,9,2,90,2190,31,9,2,2790,2020,25,9,2,-390,620,30,9,2,-700,1320,25,9,1,-380,1680,35,9,2,-540,3870,25,9,1,2240,2630,25,9,2,390,2080,28,9,1,-770,-640,25,9,2,-880,2590,25,9,2,-100,3620,25,9,1,2580,-900,25,9,1,2080,-460,38,9,1,2730,3670,33,9,2,2070,3560,25,9,1,-40,1620,34,9,2,2250,3030,25,9,2,-100,-630,27,9,2,2600,1920,43,9,2,280,2970,25,9,1,-50,1420,25,9,1,-570,3250,25,9,2,20,3200,25,9,2,2930,3070,31,9,2,400,2260,34,9,2,260,-40,25,9,1,550,1140,32,9,2,580,2440,25,9,1,950,2690,25,9,2,20,930,28,9,2,430,2190,28,9,2,-110,-490,28,9,1,2200,1560,30,9,2,-890,3920,25,9,2,-20,310,34,9,1,-900,940,27,9,1,2960,3170,25,9,2,2190,2850,25,9,1,120,-970,26,9,1,2660,1950,25,9,1,1390,3640,25,9,1,2910,3810,25,9,1,-350,-220,25,9,2,2700,3810,25,9,1,650,2180,32,9,2,20,3500,25,9,2,-490,-250,40,9,1,-260,1050,26,9,2,1510,570,25,9,1,2640,2370,31,9,2,-970,2130,26,9,2,260,1810,26,9,2,-770,520,25,9,1,1680,3920,25,9,1,1190,2780,25,9,1,360,1740,32,9,1,1820,240,30,9,1,-590,990,35,9,2,2440,1720,25,9,2,-420,1940,41,9,2,940,2590,29,9,1,0,1960,28,9,1,1430,-950,44,9,2,-700,1090,25,9,1,2830,1790,27,9,2,2610,2550,25,9,2,400,1560,25,9,2,2690,3850,25,9,1,-190,3250,25,9,2,2810,-900,25,9,2,-90,3100,25,9,2,-190,1350,25,9,2,-160,-130,25,9,2,-880,3130,25,9,2,-280,450,28,9,2,2750,2090,29,9,1,-460,-840,25,9,2,2460,-680,25,9,2,-360,470,34,9,2,570,2290,32,9,1,2060,3760,29,9,1,330,2780,25,9,1,-660,590,30,9,1,1860,370,31,9,2,1900,2490,25,9,1,-340,3930,25,9,2,230,1750,37,9,2,540,3600,25,9,1,160,3680,25,9,2,-370,2120,32,9,2,450,2500,27,9,1]),Gb=45,Kb=50,qb=2,Jb=.1,Yb=1,Xb=28,Zb=0,Qb=1,$b=2,ex=[3.8,4.8,4];function tx(e,t,n,r,i,a){let o=(e,t)=>{e.deleteAttribute(`uv`),e.deleteAttribute(`normal`);let n=t?Cu(e,1e-4):e;return n.computeVertexNormals(),n.index?n.toNonIndexed():n},s=e.map(e=>o(e,!1)),c=t.map(e=>o(e,!0)),l=xu([...s,...c]),u=l.getAttribute(`position`),d=l.getAttribute(`normal`),f=s.reduce((e,t)=>e+t.getAttribute(`position`).count,0),p=1/0,m=-1/0,h=new H;for(let e=f;e<u.count;e++)[p,m]=[Math.min(p,u.getY(e)),Math.max(m,u.getY(e))],h.x+=u.getX(e),h.z+=u.getZ(e);h.set(h.x/(u.count-f),(p+m)/2,h.z/(u.count-f));let g=new Float32Array(u.count*3),_=new Float32Array(u.count);for(let e=0;e<f;e++){let t=q(u.getY(e)/.35,0,1);g.set([J(r[0],n[0],t),J(r[1],n[1],t),J(r[2],n[2],t)],e*3)}let v=Xu(a),y=new H,b=new H,x=f;for(let e of c){let t=J(.88,1.12,v());for(let n=x+e.getAttribute(`position`).count;x<n;x++){let e=J(.62,1.1,(u.getY(x)-p)/(m-p||1))*t;g.set([e,e,e],x*3),_[x]=1,y.set(u.getX(x)-h.x,(u.getY(x)-h.y)*i*i,u.getZ(x)-h.z).normalize(),b.fromBufferAttribute(d,x).lerp(y,.6).normalize(),d.setXYZ(x,b.x,b.y,b.z)}}return l.setAttribute(`color`,new $n(g,3)),l.setAttribute(`crown`,new $n(_,1)),Cu(l,1e-5)}function nx(e,t,n,r,i,a,o=1,s=.22){let c=new Fa(1,o);c.deleteAttribute(`uv`),c.deleteAttribute(`normal`);let l=Cu(c),u=l.getAttribute(`position`),d=Xu(a);for(let a=0;a<u.count;a++){let o=1+(d()-.5)*2*s;u.setXYZ(a,u.getX(a)*o*e+n,u.getY(a)*o*t+r,u.getZ(a)*o*e+i)}return l}function rx(e,t,n,r,i,a=.16){let o=new gi(e,t,r,1,!0).translate(0,n+t/2,0);o.deleteAttribute(`uv`),o.deleteAttribute(`normal`);let s=Cu(o),c=s.getAttribute(`position`),l=Xu(i);for(let e=0;e<c.count;e++){if(c.getY(e)>n+1e-6)continue;let r=1+(l()-.5)*2*a;c.setXYZ(e,c.getX(e)*r,n-l()*t*.1,c.getZ(e)*r)}return s}var ix=[.5,.3,.2],ax=[.3,.26,.22],ox=[.25,.2,.16],sx=[.82,.81,.76],cx=[.2,.19,.18];function lx(e,t,n){let r=Xu(e),i=[nx(.52,.1,(r()-.5)*.2,.92,(r()-.5)*.2,e*16,n)];for(let a=0;a<t;a++){let o=a/t*qu+r()*.7,s=J(.34,.6,r());i.push(nx(J(.32,.46,r()),J(.06,.09,r()),Math.cos(o)*s,J(.7,.9,r()),Math.sin(o)*s,e*16+a+1,n,.26))}return tx([new hi(.03,.065,.86,n?7:4).translate(0,.43,0)],i,ix,ax,ex[Zb],e)}function ux(e,t,n){let r=Xu(e),i=[];for(let n=0;n<t;n++){let a=n/(t-1);i.push(rx(J(1,.2,a)*J(.92,1.05,r()),J(.24,.26,a),J(.05,.74,a),Math.round(J(12,7,a)),e*16+n))}return tx([new hi(.035,.06,.3,n?6:4).translate(0,.15,0)],i,ox,ox,ex[Qb],e)}function dx(e,t,n){let r=Xu(e),i=[];for(let a=0;a<t;a++){let t=r()*qu,o=J(.5,.86,r()),s=Math.sqrt(r())*J(.48,.26,(o-.5)/.36);i.push(nx(J(.36,.52,r()),J(.13,.18,r()),Math.cos(t)*s,o,Math.sin(t)*s,e*16+a,n,.26))}return tx([new hi(.026,.05,.8,n?7:4).translate(0,.4,0)],i,sx,cx,ex[$b],e)}var fx=[[e=>lx(1,5,e),e=>lx(2,4,e)],[e=>ux(3,7,e),e=>ux(4,6,e)],[e=>dx(5,6,e),e=>dx(6,5,e)]],px=fx.map(e=>e.map(e=>e(1))),mx=fx.map(e=>e.map(e=>e(0))),hx=[[3428398,3099179,3823410,2835497],[2176807,1913380,2572076,2046506],[6983488,7771978,6260024,8560722,5799222]];function gx(){let e=new eo({vertexColors:!0});return e.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <color_pars_vertex>`,`#include <color_pars_vertex>
attribute float crown;`).replace(`#include <color_vertex>`,W.color_vertex.replace(`vColor.rgb *= instanceColor.rgb;`,`vColor.rgb *= mix( vec3( 1.0 ), instanceColor.rgb, crown );`))},e.customProgramCacheKey=()=>`crown-tint`,e}var _x=null;function vx(){if(_x)return _x;let e=(e,t)=>e>-72.885&&e<125.43000000000002&&t>-122.04&&t<173.3985;_x=[];for(let t=0;t<Wb.length;t+=5){let n=Wb[t]/10-em,r=Wb[t+1]/10-tm;if(e(n,r)&&(Im(n,r)||Nm(n,r)[2]>.6))continue;let i=Math.abs(Math.sin(Wb[t]*12.9898+Wb[t+1]*78.233))*43758.5453%1;_x.push({x:n,z:r,h:Wb[t+2]/10,r:Wb[t+3]/10,kind:Wb[t+4],seed:i})}return _x}var yx=[];function bx(e){let t=gx(),n=new un,r=new U,i=new It;for(let a of[Zb,Qb,$b]){let o=vx().filter(e=>e.kind===a),s=Math.max(1,o.length),c=new Float32Array(o.length*16),l=new Float32Array(o.length*3),u=new Float32Array(o.length*4),d=new Uint8Array(o.length),f=hx[a];o.forEach(({x:t,z:a,h:o,r:s,seed:p},m)=>{let h=Mb(e,t,a)-.15;n.position.set(t,h,a),n.rotation.y=p*qu*7,n.scale.set(s,o,s),n.updateMatrix(),i.copy(n.matrix).toArray(c,m*16),r.set(f[Math.floor(p*9.31%1*f.length)]).multiplyScalar(J(.88,1.1,p*3.7%1)),r.toArray(l,m*3),u.set([t,h+o/2,a,Math.hypot(o/2,s*1.25)],m*4),d[m]=p*5.3%1<.5?0:1});let p=e=>{let n=new Xr(e,t,s);return n.instanceColor=new Hr(new Float32Array(s*3),3),n.count=0,n.frustumCulled=!1,fd.add(n),n},m=[...mx[a],...px[a]].map(p),h=Float32Array.from(o,({seed:e})=>e*13.37%1);yx.push({trees:o,matrices:c,colours:l,bounds:u,variant:d,isNear:new Uint8Array(o.length),rank:h,meshes:m})}let a=[.3,.4,.24];for(let{x:e,z:t,r:n,kind:r}of vx())e<-82.885||t<-122.04-10||e>135.43||t>183.3985||zb(e,t,n*.95,n*.95,0,a[r])}var xx={x:1/0,z:1/0,look:new H,fov:0,aspect:0,tier:-1},Sx=new Io,Cx=new ei,wx=new It,Tx=new or,Ex=new H;function Dx(e){e.updateMatrixWorld(),e.getWorldDirection(Ex);let{x:t,z:n}=e.position,r=Math.abs(e.fov-xx.fov)>Yb||Math.abs(e.aspect-xx.aspect)>.01,i=td[nd.tier],a=Math.hypot(t-xx.x,n-xx.z)>qb*i.resort||nd.tier!==xx.tier;if(!r&&!a&&Ex.dot(xx.look)>Math.cos(Jb))return;Object.assign(xx,{x:t,z:n,tier:nd.tier}),xx.look.copy(Ex),r&&(Object.assign(xx,{fov:e.fov,aspect:e.aspect}),Object.assign(Sx,{fov:Math.min(170,e.fov+Xb),aspect:e.aspect,near:e.near,far:e.far}),Sx.updateProjectionMatrix()),Cx.setFromProjectionMatrix(wx.multiplyMatrices(Sx.projectionMatrix,e.matrixWorldInverse));let o=(ad.pane?Math.max(.5,Math.sqrt(ad.share)):1)*i.near,s=i.reach**2,c=150**2;for(let e of yx){let{bounds:r,matrices:a,colours:l,meshes:u,isNear:d,variant:f,rank:p}=e,m=u.map(()=>0),h=u.length/2;for(let g=0;g<e.trees.length;g++){Tx.center.fromArray(r,g*4),Tx.radius=r[g*4+3];let e=(Tx.center.x-t)**2+(Tx.center.z-n)**2;if(d[g]=+(e<((d[g]?Kb:Gb)*o)**2),e>s||e>c&&p[g]>=i.thin||!Cx.intersectsSphere(Tx))continue;let _=f[g]+(d[g]?h:0),v=m[_]++;u[_].instanceMatrix.array.set(a.subarray(g*16,g*16+16),v*16),u[_].instanceColor.array.set(l.subarray(g*3,g*3+3),v*3)}u.forEach((e,t)=>{if(e.count=m[t],e.count)for(let[t,n]of[[e.instanceMatrix,16],[e.instanceColor,3]])t.clearUpdateRanges(),t.addUpdateRange(0,e.count*n),t.needsUpdate=!0})}}var Ox=1.6,kx=11,Ax=512,jx=256,Mx=4,Nx=(e,t)=>(e%t+t)%t;function Px(){let e=Ax,t=Xu(86),n=new Float32Array(e*e),r=new Float32Array(e*e),i=new Float32Array(e*e);for(let a=0;a<e*e;a++){let e=t();r[a]=.6+e*.24,n[a]=e*.22,i[a]=.88+t()*.08}let a=Ox*1e3/e,o=Math.round(e*e*.08);for(let s=0;s<o;s++){let o=t()*e,s=t()*e,c=(2+t()**1.8*6)/a,l=.7+t()*.6,u=t()*Math.PI,d=Math.cos(u),f=Math.sin(u),p=t(),m=p<.12?.78+t()*.18:p>.97?1.6+t()*.2:1.08+t()*.4,h=.5+t()*.5,g=.55+t()*.17,_=Math.ceil(c*Math.max(l,1/l))+1;for(let t=-_;t<=_;t++)for(let a=-_;a<=_;a++){let u=Math.floor(o)+a,p=Math.floor(s)+t,_=u+.5-o,v=p+.5-s,y=(_*d+v*f)/(c*l),b=(-_*f+v*d)/(c/l),x=y*y+b*b;if(x>=1)continue;let S=Math.sqrt(1-x),C=.2+h*S,w=Nx(p,e)*e+Nx(u,e);C<=n[w]||(n[w]=C,r[w]=m*(.88+.12*S),i[w]=g)}}for(let a=0;a<e*e*.012;a++){let a=Math.floor(t()*e),o=Math.floor(t()*e);for(let[s,c]of[[0,0],[1,0],[0,1]]){if(s+c&&t()<.5)continue;let l=Nx(o+c,e)*e+Nx(a+s,e);n[l]>.3||(n[l]=-.25,r[l]=.4,i[l]=.96)}}let s=0;for(let t=0;t<e*e;t++)s+=r[t]/(e*e);let c=new Uint8Array(e*e*4);for(let t=0;t<e;t++)for(let a=0;a<e;a++){let o=t*e+a,l=(n[t*e+Nx(a+1,e)]-n[t*e+Nx(a-1,e)])/2,u=(n[Nx(t+1,e)*e+a]-n[Nx(t-1,e)*e+a])/2;c[o*4]=Math.round(q(.5-l*.5,0,1)*255),c[o*4+1]=Math.round(q(.5-u*.5,0,1)*255),c[o*4+2]=Math.round(q(r[o]/s/2,0,1)*255),c[o*4+3]=Math.round(q(i[o],0,1)*255)}return Lx(new Vr(c,e,e,T))}function Fx(e,t,n){let r=Array.from({length:t*t},()=>n()),i=new Float32Array(e*e),a=e=>e*e*(3-2*e);for(let n=0;n<e;n++)for(let o=0;o<e;o++){let s=o/e*t,c=n/e*t,l=Math.floor(s),u=Math.floor(c),d=a(s-l),f=a(c-u),p=(e,n)=>r[Nx(n,t)*t+Nx(e,t)],m=p(l,u)+(p(l+1,u)-p(l,u))*d,h=p(l,u+1)+(p(l+1,u+1)-p(l,u+1))*d;i[n*e+o]=m+(h-m)*f}return i}function Ix(){let e=jx,t=Xu(1988),n=[4,8,16,32].map(n=>[Fx(e,n,t),Fx(e,n,t)]),r=new Uint8Array(e*e*4);for(let t=0;t<e*e;t++){let e=0,i=0,a=0;n.forEach(([n,r],o)=>{let s=.55**o;e+=n[t]*s,i+=r[t]*s,a+=s}),r[t*4]=Math.round(q((e/a-.5)*1.8+.5,0,1)*255),r[t*4+1]=Math.round(q((i/a-.5)*1.8+.5,0,1)*255),r[t*4+2]=0,r[t*4+3]=255}return Lx(new Vr(r,e,e,T))}function Lx(e){return e.wrapS=e.wrapT=t,e.magFilter=s,e.minFilter=l,e.generateMipmaps=!0,e.anisotropy=id,e.needsUpdate=!0,e}function Rx(){let e=Math.round(Qp*Mx),t=Math.round($p*Mx),n=document.createElement(`canvas`);n.width=e,n.height=t;let r=n.getContext(`2d`,{willReadFrequently:!0}),i=e=>(e+em)*Mx,a=e=>(e+tm)*Mx;r.fillStyle=`#000`,r.fillRect(0,0,e,t),r.strokeStyle=`#fff`,r.lineCap=`round`;let{N:o,X:c,Z:u,HW:d}=X;for(let e=0;e<o;e++){let t=(e+1)%o;r.lineWidth=d[e]*2*Mx,r.beginPath(),r.moveTo(i(c[e]),a(u[e])),r.lineTo(i(c[t]),a(u[t])),r.stroke()}r.fillStyle=`#fff`,gm(0,(e,t,n)=>{r.beginPath(),n.forEach(([e,t],n)=>n?r.lineTo(i(e),a(t)):r.moveTo(i(e),a(t))),r.closePath(),r.fill()}),r.lineCap=`butt`,r.lineJoin=`round`,r.lineWidth=28,r.beginPath(),qp.forEach(([e,t],n)=>n?r.lineTo(i(nm(e)),a(rm(t))):r.moveTo(i(nm(e)),a(rm(t)))),r.stroke();let f=r.getImageData(0,0,e,t).data;n.width=n.height=0;let p=new Uint8Array(e*t);for(let n=0;n<t;n++){let r=(t-1-n)*e;for(let t=0;t<e;t++)p[r+t]=f[(n*e+t)*4]}let m=new Vr(p,e,t,O);return m.unpackAlignment=1,m.magFilter=s,m.minFilter=l,m.generateMipmaps=!0,m.needsUpdate=!0,m}function zx(e){let t={asphaltStones:{value:Px()},asphaltMottle:{value:Ix()},asphaltMask:{value:Rx()},asphaltRelief:{value:.6}};e.onBeforeCompile=e=>{Object.assign(e.uniforms,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vAsphaltXZ;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
  vAsphaltXZ = (modelMatrix * vec4(transformed, 1.0)).xz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D asphaltStones;
uniform sampler2D asphaltMottle;
uniform sampler2D asphaltMask;
uniform float asphaltRelief;
varying vec2 vAsphaltXZ;`).replace(`#include <map_fragment>`,`#include <map_fragment>
  float asphalt = texture2D(asphaltMask, vMapUv).r;
  vec4 stones = texture2D(asphaltStones, vAsphaltXZ / ${Ox.toFixed(2)});
  vec4 mottle = texture2D(asphaltMottle, mat2(0.8, -0.6, 0.6, 0.8) * vAsphaltXZ / ${kx.toFixed(1)});
  diffuseColor.rgb *= mix(1.0, stones.b * 2.0 * (0.86 + 0.28 * mottle.r), asphalt);`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
  roughnessFactor = mix(roughnessFactor, clamp(stones.a + (mottle.g - 0.5) * 0.16, 0.3, 1.0), asphalt);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
  vec2 asphaltTilt = (stones.rg * 2.0 - 1.0) * asphaltRelief * asphalt;
  normal = normalize(normal + (viewMatrix * vec4(asphaltTilt.x, 0.0, asphaltTilt.y, 0.0)).xyz);`)},e.customProgramCacheKey=()=>`drift-asphalt-ground`}var Bx=4.5,Vx=64;function Hx(){let e=document.createElement(`canvas`);e.width=e.height=64;let n=e.getContext(`2d`);n.strokeStyle=`#c4c9cc`,n.lineWidth=3,n.beginPath();for(let[e,t,r,i]of[[0,0,64,64],[64,0,0,64],[-32,32,32,96],[32,-32,96,32],[32,-32,-32,32],[96,32,32,96]])n.moveTo(e,t),n.lineTo(r,i);n.stroke();let r=new li(e);return r.wrapS=r.wrapT=t,r.colorSpace=ze,r}var Ux=(e,t,n,r,i,a)=>new pi(r-e,i-t,a-n).translate((e+r)/2,(t+i)/2,(n+a)/2).toNonIndexed();function Wx(){let e=new Qa({color:10133925,roughness:.55,metalness:.25}),t=new Qa({map:Hx(),alphaTest:.4,alphaToCoverage:!0,roughness:.5,metalness:.2,side:2}),n=[],r=[],i=Vx/2;for(let[e,a]of Kp){let o=fm(dm(e),dm(a)).filter((e,t)=>t%4==0),s=o.map(e=>hm(e,-1,Bx));qx(s,t),Bb(s,.35,.16),Kx(s,2.5,n);for(let e=1;e<o.length;e++){if(i+=Math.hypot(s[e][0]-s[e-1][0],s[e][1]-s[e-1][1]),i<Vx)continue;i=0;let t=hm(o[e],-1,4.1);r.push({at:t,angle:Gx(o[e],t)}),zb(t[0],t[1],.3,.3,0,.35)}}let a=new un,o=(e,t,n,r)=>{let i=new Xr(e,t,n);for(let e=0;e<n;e++)a.rotation.set(0,0,0),r(e),a.updateMatrix(),i.setMatrixAt(e,a.matrix);fd.add(i)};o(new hi(.03,.03,1.9,6).translate(0,.95,0),e,n.length,e=>a.position.set(n[e][0],ah(...n[e]),n[e][1])),o(xu([new hi(.06,.1,8,8).translate(0,4,0).toNonIndexed(),Ux(-.03,7.85,-.03,.03,7.92,1.4),Ux(-.12,7.78,1.1,.12,7.9,1.65)]),e,r.length,e=>{let{at:t,angle:n}=r[e];a.position.set(t[0],ah(...t)-.1,t[1]),a.rotation.y=n})}function Gx(e,t){let[n,r]=lm(e,-1);return Math.atan2(n-t[0],r-t[1])}function Kx(e,t,n){let r=0;for(let i=1;i<e.length;i++){let[a,o]=e[i-1],[s,c]=e[i],l=Math.hypot(s-a,c-o),u=r;for(;u<l;u+=t)n.push([J(a,s,u/l),J(o,c,u/l)]);r=u-l}}function qx(e,t){let n=[],r=[],i=0;for(let t=0;t<e.length-1;t++){let[a,o]=e[t],[s,c]=e[t+1],l=ah(a,o),u=ah(s,c),d=i+Math.hypot(s-a,c-o);n.push(a,l+.05,o,s,u+.05,c,s,u+1.85,c,a,l+.05,o,s,u+1.85,c,a,l+1.85,o);let[f,p,m]=[i/.5,d/.5,1.8/.5];r.push(f,0,p,0,p,m,f,0,p,m,f,m),i=d}let a=new mr;a.setAttribute(`position`,new nr(n,3)),a.setAttribute(`uv`,new nr(r,2)),a.computeVertexNormals();let o=new Rr(a,t);fd.add(o)}function Jx(e,t){let n=new li(e);n.colorSpace=ze,n.anisotropy=id,n.minFilter=l;let r=new Qa({map:n,roughness:.95,metalness:0});zx(r);let i=new Rr(Yx(new Ia(Qp,$p,Math.round(Qp/2.5),Math.round($p/2.5)),Qp/2-em,$p/2-tm,()=>0),r);i.position.set(Qp/2-em,0,$p/2-tm),fd.add(i),pd.add(Lb(t)),Xx(),Zx(),Wx(),bx(t),Ub(e),n.needsUpdate=!0}function Yx(e,t,n,r){e.rotateX(-Math.PI/2);let i=e.attributes.position;for(let e=0;e<i.count;e++){let a=i.getX(e)+t,o=i.getZ(e)+n;i.setY(e,ah(a,o)+r(a,o))}return e.computeVertexNormals(),e}function Xx(){let e=[],t=[],n=new U(13119787),r=new U(15658472);vm((i,a,o,s)=>{for(let i=0;i<o.length-1;i++){let a=Math.floor(i/2)%2?r:n,c=e=>{let t=o[e],n=lm(t,s.side,-.35),r=lm(t,s.side,.2),i=lm(t,s.side,.85);return[[n[0],ah(...n)+.012,n[1]],[r[0],ah(...r)+.075,r[1]],[i[0],ah(...i)+.06,i[1]]]},l=c(i),u=c(i+1);for(let n=0;n<2;n++){let r=l[n],i=l[n+1],o=u[n+1],s=u[n];e.push(...r,...i,...o,...r,...o,...s);for(let e=0;e<6;e++)t.push(a.r,a.g,a.b)}}});let i=new mr;i.setAttribute(`position`,new nr(e,3)),i.setAttribute(`color`,new nr(t,3)),i.computeVertexNormals();let a=new Rr(i,new Qa({vertexColors:!0,roughness:.7,side:2,polygonOffset:!0,polygonOffsetFactor:-2}));fd.add(a)}function Zx(){let e=new Qa({color:11844543,roughness:.45,metalness:.3,side:2}),t=new Qa({color:9410459,roughness:.55,metalness:.25}),n=new eo({color:1579291}),r=new eo({color:16777215}),i=new eo({vertexColors:!0,side:2}),a=[],o=[],s=[],c=Xu(31),l=(e,t,n,r,i=!1)=>{let a=[],o=[],s=0;for(let r=0;r<e.length-1;r++){let[i,c]=e[r],[l,u]=e[r+1],d=ah(i,c),f=ah(l,u);a.push(i,d+t,c,l,f+t,u,l,f+n,u,i,d+t,c,l,f+n,u,i,d+n,c),s+=Math.hypot(l-i,u-c);let p=Math.floor(s)%2==0;for(let e=0;e<6;e++)o.push(p?.62:.86,p?.07:.85,p?.06:.82)}let c=new mr;c.setAttribute(`position`,new nr(a,3)),i&&c.setAttribute(`color`,new nr(o,3)),c.computeVertexNormals();let l=new Rr(c,r);fd.add(l)},u=(e,t,n)=>{for(let r=0;r<e.length-1;r++)mh.segs.push({ax:e[r][0],az:e[r][1],bx:e[r+1][0],bz:e[r+1][1],r:t,kind:n})},d=(e,t,n)=>{let r=0;for(let i=1;i<e.length;i++){let[a,o]=e[i-1],[s,c]=e[i],l=Math.hypot(s-a,c-o),u=r;for(;u<l;u+=t)n.push([a+(s-a)*u/l,o+(c-o)*u/l]);r=u-l}},f=(e,t)=>e.map(([n,r],i)=>{let[a,o]=e[Math.max(0,i-1)],[s,c]=e[Math.min(e.length-1,i+1)],l=Math.hypot(s-a,c-o)||1;return[n+(c-o)/l*t,r-(s-a)/l*t]}),p=(t,n)=>{let r=[[0,.47],[.035,.5],[.06,.55],[.035,.6],[.015,.625],[.035,.65],[.06,.7],[.035,.75],[0,.78]],i=[],o=[];t.forEach(([e,t],a)=>{let[s,c]=n[a],l=ah(e,t);for(let[n,a]of r)i.push(e+s*n,l+a,t+c*n);if(a){let e=(a-1)*r.length,t=a*r.length;for(let n=0;n<r.length-1;n++)o.push(e+n,t+n,e+n+1,e+n+1,t+n,t+n+1)}});let s=new mr;s.setAttribute(`position`,new nr(i,3)),s.setIndex(o),s.computeVertexNormals();let c=new Rr(s,e);fd.add(c),Bb(t,.7,.3);let l=t.map(([e,t],r)=>[e-n[r][0]*.12,t-n[r][1]*.12]);d(l,2,a)},m=e=>{let t=.9;for(let n=1;n<e.length;n++){let[r,i]=e[n-1],[a,o]=e[n],l=Math.hypot(a-r,o-i),u=t;for(;u<l;u+=1.86){let e=u/l;s.push({x:r+(a-r)*e+(c()-.5)*.06,z:i+(o-i)*e+(c()-.5)*.06,angle:Math.atan2(a-r,o-i)+(c()-.5)*.05,shade:c()<.25?J(.36,.44,c()):J(.47,.6,c())})}t=u-l}};for(let e of Up){let t=fm(dm(e.from),dm(e.to)).filter((e,t)=>t%2==0),n=t.map(t=>hm(t,e.side,e.off));if(e.kind===`rail`)p(n,t.map((t,r)=>{let[i,a]=lm(t,e.side),o=Math.hypot(i-n[r][0],a-n[r][1])||1;return[(i-n[r][0])/o,(a-n[r][1])/o]})),u(n,.18,`rail`);else if(e.kind===`concrete`){let n=t.map(t=>hm(t,e.side,e.off+.3));m(n),u(n,.32,`concrete`)}else d(n,.62,o),l(t.map(t=>hm(t,e.side,e.off-.42)),.36,.7,i,!0),u(n,.42,`tyres`)}for(let e of Wp){let t=e.points.map(([e,t])=>[nm(e),rm(t)]);e.kind===`tyres`?(d(t,.62,o),l(f(t,.42),.36,.7,i,!0),l(f(t,-.42),.36,.7,i,!0),u(t,.42,`tyres`)):(m(t),u(t,.32,`concrete`))}let h=new un,g=(e,t,n,r)=>{let i=new Xr(e,t,n);for(let e=0;e<n;e++)h.rotation.set(0,0,0),r(e),h.updateMatrix(),i.setMatrixAt(e,h.matrix);return fd.add(i),i};for(let[e,t]of a)zb(e,t,.22,.22,0,.4);for(let{x:e,z:t,angle:n}of s)zb(e,t,1.2,.62,n,.5);for(let[e,t]of o)zb(e,t,.62,.62,0,.5);if(a.length&&g(new pi(.1,.82,.12).translate(0,.41,0),t,a.length,e=>h.position.set(a[e][0],ah(...a[e]),a[e][1])),s.length){let e=new U,t=g(new pi(.6,.8,1.8).translate(0,.4,0),r,s.length,e=>{let{x:t,z:n,angle:r}=s[e];h.position.set(t,ah(t,n)-.04,n),h.rotation.y=r});s.forEach(({shade:n},r)=>t.setColorAt(r,e.setRGB(n,n*.99,n*.95)))}o.length&&g(new Va(.3,.11,6,12).rotateX(Math.PI/2),n,o.length*3,e=>{let[t,n]=o[Math.floor(e/3)];h.position.set(t,ah(t,n)+.11+e%3*.22,n)})}var Qx=14,$x=K(`loadMsg`),eS=performance.now(),tS=0;function nS(e){return new Promise((t,n)=>{let r=new Image;r.crossOrigin=`anonymous`,r.onload=()=>t(r),r.onerror=()=>n(Error(`ground-map.png did not load`)),r.src=e})}function rS(e){let t=performance.now(),n=(e-eS)/1e3,r=Math.min(.05,n);if(eS=e,Gm.mode===`play`){if(Ry.sampling||Ly(r),Ry.simulating&&!Ry.driven){tS+=r;let e=0;for(;tS>=.004166666666666667&&e<Qx;)zy(ch,Bm),tS-=ch,e++;e===Qx&&(tS=0)}Q.now+=r,wy(),Ty(r),b_(r,Ry.simulating),By(r),t_(r),u_(r),Z_(r),j_(r)}else{let t=e*12e-5;b_(r,Ry.simulating),By(r),t_(r),l_(r);let n=ah(Z.x,Z.z);md.position.set(Z.x+Math.cos(t)*9,n+3.2,Z.z+Math.sin(t)*9),md.lookAt(Z.x,n+.8,Z.z),uy(r)}Dx(md),bd(),Ad(n,performance.now()-t),requestAnimationFrame(rS)}async function iS(){xb(),Py(),$x.textContent=`Painting the track…`;let[t,n]=await Promise.all([nS(e),Eb()]);jm(t),Q.startIdx=X.idxOfCP(0),Jx(Lm(t),n),O_(),$x.textContent=`Loading the car…`,!await yb(Wm.car)&&!await yb(Rp.id)&&(Mg((ag[Wm.color]??ag[0])[1]),Oy()),$x.textContent=`Lap ${Math.round(X.length)} m.`,window.__drift={st:Z,game:Q,TRK:X,input:Bm,physicsStep:Bh,respawn:Cy,surfaceAt:Pm,solidAt:Fm,view:{renderer:ed,scene:fd,camera:md,farScene:pd,render:bd,cullScenery:Dx,selectCar:yb,detail:nd}},Ry.ready=!0,eS=performance.now(),requestAnimationFrame(rS)}Ny(),document.addEventListener(`visibilitychange`,()=>{document.hidden&&Gm.mode===`play`&&Ay()}),iS().catch(e=>{console.error(e),$x.textContent=`Loading failed: `+e.message});