(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=e(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Fc="172",_f=0,Sl=1,vf=2,Yu=1,qu=2,ei=3,Pi=0,cn=1,sn=2,Ai=0,Dr=1,Fa=2,El=3,wl=4,Mf=5,Xi=100,yf=101,bf=102,Sf=103,Ef=104,wf=200,Tf=201,Af=202,Rf=203,za=204,Oa=205,Cf=206,Pf=207,Lf=208,If=209,Df=210,Uf=211,Nf=212,Ff=213,zf=214,Ba=0,ka=1,Ha=2,zr=3,Ga=4,Va=5,Wa=6,Xa=7,zc=0,Of=1,Bf=2,Ri=0,kf=1,Hf=2,Gf=3,ju=4,Vf=5,Wf=6,Xf=7,Zu=300,Or=301,Br=302,$a=303,Ya=304,Io=306,qa=1e3,qi=1001,ja=1002,ln=1003,$f=1004,Us=1005,Bn=1006,$o=1007,ji=1008,hi=1009,Ju=1010,Ku=1011,Ms=1012,Oc=1013,Ki=1014,$n=1015,ws=1016,Bc=1017,kc=1018,kr=1020,Qu=35902,th=1021,eh=1022,kn=1023,nh=1024,ih=1025,Ur=1026,Hr=1027,Hc=1028,Gc=1029,rh=1030,Vc=1031,Wc=1033,ho=33776,fo=33777,po=33778,mo=33779,Za=35840,Ja=35841,Ka=35842,Qa=35843,tc=36196,ec=37492,nc=37496,ic=37808,rc=37809,sc=37810,oc=37811,ac=37812,cc=37813,lc=37814,uc=37815,hc=37816,fc=37817,dc=37818,pc=37819,mc=37820,gc=37821,go=36492,xc=36494,_c=36495,sh=36283,vc=36284,Mc=36285,yc=36286,Yf=3200,qf=3201,Xc=0,jf=1,wi="",mn="srgb",Gr="srgb-linear",Mo="linear",he="srgb",ar=7680,Tl=519,Zf=512,Jf=513,Kf=514,$c=515,Qf=516,td=517,ed=518,nd=519,bc=35044,id=35048,Al="300 es",ri=2e3,yo=2001;class qr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const r=this._listeners[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}}const Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Rl=1234567;const ps=Math.PI/180,ys=180/Math.PI;function ai(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ye[i&255]+Ye[i>>8&255]+Ye[i>>16&255]+Ye[i>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[n&255]+Ye[n>>8&255]+Ye[n>>16&255]+Ye[n>>24&255]).toLowerCase()}function qt(i,t,e){return Math.max(t,Math.min(e,i))}function Yc(i,t){return(i%t+t)%t}function rd(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function sd(i,t,e){return i!==t?(e-i)/(t-i):0}function ms(i,t,e){return(1-e)*i+e*t}function od(i,t,e,n){return ms(i,t,1-Math.exp(-e*n))}function ad(i,t=1){return t-Math.abs(Yc(i,t*2)-t)}function cd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function ld(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function ud(i,t){return i+Math.floor(Math.random()*(t-i+1))}function hd(i,t){return i+Math.random()*(t-i)}function fd(i){return i*(.5-Math.random())}function dd(i){i!==void 0&&(Rl=i);let t=Rl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function pd(i){return i*ps}function md(i){return i*ys}function gd(i){return(i&i-1)===0&&i!==0}function xd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function _d(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function vd(i,t,e,n,r){const s=Math.cos,o=Math.sin,a=s(e/2),c=o(e/2),l=s((t+n)/2),h=o((t+n)/2),f=s((t-n)/2),u=o((t-n)/2),d=s((n-t)/2),g=o((n-t)/2);switch(r){case"XYX":i.set(a*h,c*f,c*u,a*l);break;case"YZY":i.set(c*u,a*h,c*f,a*l);break;case"ZXZ":i.set(c*f,c*u,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function On(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ue(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const nn={DEG2RAD:ps,RAD2DEG:ys,generateUUID:ai,clamp:qt,euclideanModulo:Yc,mapLinear:rd,inverseLerp:sd,lerp:ms,damp:od,pingpong:ad,smoothstep:cd,smootherstep:ld,randInt:ud,randFloat:hd,randFloatSpread:fd,seededRandom:dd,degToRad:pd,radToDeg:md,isPowerOfTwo:gd,ceilPowerOfTwo:xd,floorPowerOfTwo:_d,setQuaternionFromProperEuler:vd,normalize:ue,denormalize:On};class Et{constructor(t=0,e=0){Et.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Gt{constructor(t,e,n,r,s,o,a,c,l){Gt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l)}set(t,e,n,r,s,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=e,h[4]=s,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],d=n[5],g=n[8],x=r[0],m=r[3],p=r[6],v=r[1],M=r[4],_=r[7],S=r[2],w=r[5],A=r[8];return s[0]=o*x+a*v+c*S,s[3]=o*m+a*M+c*w,s[6]=o*p+a*_+c*A,s[1]=l*x+h*v+f*S,s[4]=l*m+h*M+f*w,s[7]=l*p+h*_+f*A,s[2]=u*x+d*v+g*S,s[5]=u*m+d*M+g*w,s[8]=u*p+d*_+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*s*h+n*a*c+r*s*l-r*o*c}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,u=a*c-h*s,d=l*s-o*c,g=e*f+n*u+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=f*x,t[1]=(r*l-h*n)*x,t[2]=(a*n-r*o)*x,t[3]=u*x,t[4]=(h*e-r*c)*x,t[5]=(r*s-a*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*s)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-r*l,r*c,-r*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Yo.makeScale(t,e)),this}rotate(t){return this.premultiply(Yo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Yo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Yo=new Gt;function oh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function bo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Md(){const i=bo("canvas");return i.style.display="block",i}const Cl={};function Ar(i){i in Cl||(Cl[i]=!0,console.warn(i))}function yd(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function bd(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Sd(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Pl=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ll=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ed(){const i={enabled:!0,workingColorSpace:Gr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===he&&(r.r=ci(r.r),r.g=ci(r.g),r.b=ci(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===he&&(r.r=Nr(r.r),r.g=Nr(r.g),r.b=Nr(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===wi?Mo:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gr]:{primaries:t,whitePoint:n,transfer:Mo,toXYZ:Pl,fromXYZ:Ll,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:t,whitePoint:n,transfer:he,toXYZ:Pl,fromXYZ:Ll,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),i}const ie=Ed();function ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Nr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let cr;class wd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{cr===void 0&&(cr=bo("canvas")),cr.width=t.width,cr.height=t.height;const n=cr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=cr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=bo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ci(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ci(e[n]/255)*255):e[n]=ci(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Td=0;class ah{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=ai(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(qo(r[o].image)):s.push(qo(r[o]))}else s=qo(r);n.url=s}return e||(t.images[this.uuid]=n),n}}function qo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ad=0;class Ze extends qr{constructor(t=Ze.DEFAULT_IMAGE,e=Ze.DEFAULT_MAPPING,n=qi,r=qi,s=Bn,o=ji,a=kn,c=hi,l=Ze.DEFAULT_ANISOTROPY,h=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=ai(),this.name="",this.source=new ah(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case qa:t.x=t.x-Math.floor(t.x);break;case qi:t.x=t.x<0?0:1;break;case ja:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case qa:t.y=t.y-Math.floor(t.y);break;case qi:t.y=t.y<0?0:1;break;case ja:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ze.DEFAULT_IMAGE=null;Ze.DEFAULT_MAPPING=Zu;Ze.DEFAULT_ANISOTROPY=1;class fe{constructor(t=0,e=0,n=0,r=1){fe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s;const c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,_=(d+1)/2,S=(p+1)/2,w=(h+u)/4,A=(f+x)/4,C=(g+m)/4;return M>_&&M>S?M<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(M),r=w/n,s=A/n):_>S?_<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),n=w/r,s=C/r):S<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),n=A/s,r=C/s),this.set(n,r,s,e),this}let v=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(f-x)/v,this.z=(u-h)/v,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this.w=qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this.w=qt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Rd extends qr{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e);const r={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Ze(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,r=t.textures.length;n<r;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new ah(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Li extends Rd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class ch extends Ze{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=ln,this.minFilter=ln,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Cd extends Ze{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=ln,this.minFilter=ln,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ts{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let c=n[r+0],l=n[r+1],h=n[r+2],f=n[r+3];const u=s[o+0],d=s[o+1],g=s[o+2],x=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(f!==x||c!==u||l!==d||h!==g){let m=1-a;const p=c*u+l*d+h*g+f*x,v=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const S=Math.sqrt(M),w=Math.atan2(S,p*v);m=Math.sin(m*w)/S,a=Math.sin(a*w)/S}const _=a*v;if(c=c*m+u*_,l=l*m+d*_,h=h*m+g*_,f=f*m+x*_,m===1-a){const S=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=S,l*=S,h*=S,f*=S}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,r,s,o){const a=n[r],c=n[r+1],l=n[r+2],h=n[r+3],f=s[o],u=s[o+1],d=s[o+2],g=s[o+3];return t[e]=a*g+h*f+c*d-l*u,t[e+1]=c*g+h*u+l*f-a*d,t[e+2]=l*g+h*d+a*u-c*f,t[e+3]=h*g-a*f-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(r/2),f=a(s/2),u=c(n/2),d=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=u*h*f+l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f+u*d*g;break;case"YZX":this._x=u*h*f+l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f-u*d*g;break;case"XZY":this._x=u*h*f-l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f+u*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(n>a&&n>f){const d=2*Math.sqrt(1+n-a-f);this._w=(h-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>f){const d=2*Math.sqrt(1+a-n-f);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+f-n-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-n*l,this._z=s*h+o*l+n*c-r*a,this._w=o*h-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*r+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=r*f+this._y*u,this._z=s*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Il.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Il.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*r-a*n),h=2*(a*e-s*r),f=2*(s*n-o*e);return this.x=e+c*l+o*f-a*h,this.y=n+c*h+a*l-s*f,this.z=r+c*f+s*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return jo.copy(this).projectOnVector(t),this.sub(jo)}reflect(t){return this.sub(jo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const jo=new I,Il=new Ts;class er{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Nn):Nn.fromBufferAttribute(s,o),Nn.applyMatrix4(t.matrixWorld),this.expandByPoint(Nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ns.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ns.copy(n.boundingBox)),Ns.applyMatrix4(t.matrixWorld),this.union(Ns)}const r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Nn),Nn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Kr),Fs.subVectors(this.max,Kr),lr.subVectors(t.a,Kr),ur.subVectors(t.b,Kr),hr.subVectors(t.c,Kr),gi.subVectors(ur,lr),xi.subVectors(hr,ur),Oi.subVectors(lr,hr);let e=[0,-gi.z,gi.y,0,-xi.z,xi.y,0,-Oi.z,Oi.y,gi.z,0,-gi.x,xi.z,0,-xi.x,Oi.z,0,-Oi.x,-gi.y,gi.x,0,-xi.y,xi.x,0,-Oi.y,Oi.x,0];return!Zo(e,lr,ur,hr,Fs)||(e=[1,0,0,0,1,0,0,0,1],!Zo(e,lr,ur,hr,Fs))?!1:(zs.crossVectors(gi,xi),e=[zs.x,zs.y,zs.z],Zo(e,lr,ur,hr,Fs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Zn=[new I,new I,new I,new I,new I,new I,new I,new I],Nn=new I,Ns=new er,lr=new I,ur=new I,hr=new I,gi=new I,xi=new I,Oi=new I,Kr=new I,Fs=new I,zs=new I,Bi=new I;function Zo(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Bi.fromArray(i,s);const a=r.x*Math.abs(Bi.x)+r.y*Math.abs(Bi.y)+r.z*Math.abs(Bi.z),c=t.dot(Bi),l=e.dot(Bi),h=n.dot(Bi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Pd=new er,Qr=new I,Jo=new I;class Di{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Pd.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qr.subVectors(t,this.center);const e=Qr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(Qr,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Jo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qr.copy(t.center).add(Jo)),this.expandByPoint(Qr.copy(t.center).sub(Jo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Jn=new I,Ko=new I,Os=new I,_i=new I,Qo=new I,Bs=new I,ta=new I;class Do{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Jn.copy(this.origin).addScaledVector(this.direction,e),Jn.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Ko.copy(t).add(e).multiplyScalar(.5),Os.copy(e).sub(t).normalize(),_i.copy(this.origin).sub(Ko);const s=t.distanceTo(e)*.5,o=-this.direction.dot(Os),a=_i.dot(this.direction),c=-_i.dot(Os),l=_i.lengthSq(),h=Math.abs(1-o*o);let f,u,d,g;if(h>0)if(f=o*c-a,u=o*a-c,g=s*h,f>=0)if(u>=-g)if(u<=g){const x=1/h;f*=x,u*=x,d=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=s,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u=-s,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u<=-g?(f=Math.max(0,-(-o*s+a)),u=f>0?-s:Math.min(Math.max(-s,-c),s),d=-f*f+u*(u+2*c)+l):u<=g?(f=0,u=Math.min(Math.max(-s,-c),s),d=u*(u+2*c)+l):(f=Math.max(0,-(o*s+a)),u=f>0?s:Math.min(Math.max(-s,-c),s),d=-f*f+u*(u+2*c)+l);else u=o>0?-s:s,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Ko).addScaledVector(Os,u),d}intersectSphere(t,e){Jn.subVectors(t.center,this.origin);const n=Jn.dot(this.direction),r=Jn.dot(Jn)-n*n,s=t.radius*t.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,r=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,r=(t.min.x-u.x)*l),h>=0?(s=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Jn)!==null}intersectTriangle(t,e,n,r,s){Qo.subVectors(e,t),Bs.subVectors(n,t),ta.crossVectors(Qo,Bs);let o=this.direction.dot(ta),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;_i.subVectors(this.origin,t);const c=a*this.direction.dot(Bs.crossVectors(_i,Bs));if(c<0)return null;const l=a*this.direction.dot(Qo.cross(_i));if(l<0||c+l>o)return null;const h=-a*_i.dot(ta);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class $t{constructor(t,e,n,r,s,o,a,c,l,h,f,u,d,g,x,m){$t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l,h,f,u,d,g,x,m)}set(t,e,n,r,s,o,a,c,l,h,f,u,d,g,x,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $t().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,r=1/fr.setFromMatrixColumn(t,0).length(),s=1/fr.setFromMatrixColumn(t,1).length(),o=1/fr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){const u=o*h,d=o*f,g=a*h,x=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=d+g*l,e[5]=u-x*l,e[9]=-a*c,e[2]=x-u*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){const u=c*h,d=c*f,g=l*h,x=l*f;e[0]=u+x*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=x+u*a,e[10]=o*c}else if(t.order==="ZXY"){const u=c*h,d=c*f,g=l*h,x=l*f;e[0]=u-x*a,e[4]=-o*f,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const u=o*h,d=o*f,g=a*h,x=a*f;e[0]=c*h,e[4]=g*l-d,e[8]=u*l+x,e[1]=c*f,e[5]=x*l+u,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const u=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-u*f,e[8]=g*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*f+g,e[10]=u-x*f}else if(t.order==="XZY"){const u=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+x,e[5]=o*h,e[9]=d*f-g,e[2]=g*f-d,e[6]=a*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ld,t,Id)}lookAt(t,e,n){const r=this.elements;return vn.subVectors(t,e),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),vi.crossVectors(n,vn),vi.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),vi.crossVectors(n,vn)),vi.normalize(),ks.crossVectors(vn,vi),r[0]=vi.x,r[4]=ks.x,r[8]=vn.x,r[1]=vi.y,r[5]=ks.y,r[9]=vn.y,r[2]=vi.z,r[6]=ks.z,r[10]=vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],v=n[3],M=n[7],_=n[11],S=n[15],w=r[0],A=r[4],C=r[8],y=r[12],b=r[1],P=r[5],N=r[9],B=r[13],G=r[2],H=r[6],U=r[10],Z=r[14],W=r[3],rt=r[7],ct=r[11],ht=r[15];return s[0]=o*w+a*b+c*G+l*W,s[4]=o*A+a*P+c*H+l*rt,s[8]=o*C+a*N+c*U+l*ct,s[12]=o*y+a*B+c*Z+l*ht,s[1]=h*w+f*b+u*G+d*W,s[5]=h*A+f*P+u*H+d*rt,s[9]=h*C+f*N+u*U+d*ct,s[13]=h*y+f*B+u*Z+d*ht,s[2]=g*w+x*b+m*G+p*W,s[6]=g*A+x*P+m*H+p*rt,s[10]=g*C+x*N+m*U+p*ct,s[14]=g*y+x*B+m*Z+p*ht,s[3]=v*w+M*b+_*G+S*W,s[7]=v*A+M*P+_*H+S*rt,s[11]=v*C+M*N+_*U+S*ct,s[15]=v*y+M*B+_*Z+S*ht,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+s*c*f-r*l*f-s*a*u+n*l*u+r*a*d-n*c*d)+x*(+e*c*d-e*l*u+s*o*u-r*o*d+r*l*h-s*c*h)+m*(+e*l*f-e*a*d-s*o*f+n*o*d+s*a*h-n*l*h)+p*(-r*a*h-e*c*f+e*a*u+r*o*f-n*o*u+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],v=f*m*l-x*u*l+x*c*d-a*m*d-f*c*p+a*u*p,M=g*u*l-h*m*l-g*c*d+o*m*d+h*c*p-o*u*p,_=h*x*l-g*f*l+g*a*d-o*x*d-h*a*p+o*f*p,S=g*f*c-h*x*c-g*a*u+o*x*u+h*a*m-o*f*m,w=e*v+n*M+r*_+s*S;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/w;return t[0]=v*A,t[1]=(x*u*s-f*m*s-x*r*d+n*m*d+f*r*p-n*u*p)*A,t[2]=(a*m*s-x*c*s+x*r*l-n*m*l-a*r*p+n*c*p)*A,t[3]=(f*c*s-a*u*s-f*r*l+n*u*l+a*r*d-n*c*d)*A,t[4]=M*A,t[5]=(h*m*s-g*u*s+g*r*d-e*m*d-h*r*p+e*u*p)*A,t[6]=(g*c*s-o*m*s-g*r*l+e*m*l+o*r*p-e*c*p)*A,t[7]=(o*u*s-h*c*s+h*r*l-e*u*l-o*r*d+e*c*d)*A,t[8]=_*A,t[9]=(g*f*s-h*x*s-g*n*d+e*x*d+h*n*p-e*f*p)*A,t[10]=(o*x*s-g*a*s+g*n*l-e*x*l-o*n*p+e*a*p)*A,t[11]=(h*a*s-o*f*s-h*n*l+e*f*l+o*n*d-e*a*d)*A,t[12]=S*A,t[13]=(h*x*r-g*f*r+g*n*u-e*x*u-h*n*m+e*f*m)*A,t[14]=(g*a*r-o*x*r-g*n*c+e*x*c+o*n*m-e*a*m)*A,t[15]=(o*f*r-h*a*r+h*n*c-e*f*c-o*n*u+e*a*u)*A,this}scale(t){const e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,c=t.z,l=s*o,h=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+n,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){const r=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,h=o+o,f=a+a,u=s*l,d=s*h,g=s*f,x=o*h,m=o*f,p=a*f,v=c*l,M=c*h,_=c*f,S=n.x,w=n.y,A=n.z;return r[0]=(1-(x+p))*S,r[1]=(d+_)*S,r[2]=(g-M)*S,r[3]=0,r[4]=(d-_)*w,r[5]=(1-(u+p))*w,r[6]=(m+v)*w,r[7]=0,r[8]=(g+M)*A,r[9]=(m-v)*A,r[10]=(1-(u+x))*A,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){const r=this.elements;let s=fr.set(r[0],r[1],r[2]).length();const o=fr.set(r[4],r[5],r[6]).length(),a=fr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Fn.copy(this);const l=1/s,h=1/o,f=1/a;return Fn.elements[0]*=l,Fn.elements[1]*=l,Fn.elements[2]*=l,Fn.elements[4]*=h,Fn.elements[5]*=h,Fn.elements[6]*=h,Fn.elements[8]*=f,Fn.elements[9]*=f,Fn.elements[10]*=f,e.setFromRotationMatrix(Fn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,r,s,o,a=ri){const c=this.elements,l=2*s/(e-t),h=2*s/(n-r),f=(e+t)/(e-t),u=(n+r)/(n-r);let d,g;if(a===ri)d=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===yo)d=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=ri){const c=this.elements,l=1/(e-t),h=1/(n-r),f=1/(o-s),u=(e+t)*l,d=(n+r)*h;let g,x;if(a===ri)g=(o+s)*f,x=-2*f;else if(a===yo)g=s*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const fr=new I,Fn=new $t,Ld=new I(0,0,0),Id=new I(1,1,1),vi=new I,ks=new I,vn=new I,Dl=new $t,Ul=new Ts;class Pn{constructor(t=0,e=0,n=0,r=Pn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],f=r[2],u=r[6],d=r[10];switch(e){case"XYZ":this._y=Math.asin(qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-qt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(qt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Dl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Dl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ul.setFromEuler(this),this.setFromQuaternion(Ul,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pn.DEFAULT_ORDER="XYZ";class qc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Dd=0;const Nl=new I,dr=new Ts,Kn=new $t,Hs=new I,ts=new I,Ud=new I,Nd=new Ts,Fl=new I(1,0,0),zl=new I(0,1,0),Ol=new I(0,0,1),Bl={type:"added"},Fd={type:"removed"},pr={type:"childadded",child:null},ea={type:"childremoved",child:null};class Pe extends qr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Pe.DEFAULT_UP.clone();const t=new I,e=new Pn,n=new Ts,r=new I(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new $t},normalMatrix:{value:new Gt}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=Pe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return dr.setFromAxisAngle(t,e),this.quaternion.multiply(dr),this}rotateOnWorldAxis(t,e){return dr.setFromAxisAngle(t,e),this.quaternion.premultiply(dr),this}rotateX(t){return this.rotateOnAxis(Fl,t)}rotateY(t){return this.rotateOnAxis(zl,t)}rotateZ(t){return this.rotateOnAxis(Ol,t)}translateOnAxis(t,e){return Nl.copy(t).applyQuaternion(this.quaternion),this.position.add(Nl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fl,t)}translateY(t){return this.translateOnAxis(zl,t)}translateZ(t){return this.translateOnAxis(Ol,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Hs.copy(t):Hs.set(t,e,n);const r=this.parent;this.updateWorldMatrix(!0,!1),ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt(ts,Hs,this.up):Kn.lookAt(Hs,ts,this.up),this.quaternion.setFromRotationMatrix(Kn),r&&(Kn.extractRotation(r.matrixWorld),dr.setFromRotationMatrix(Kn),this.quaternion.premultiply(dr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bl),pr.child=t,this.dispatchEvent(pr),pr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Fd),ea.child=t,this.dispatchEvent(ea),ea.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bl),pr.child=t,this.dispatchEvent(pr),pr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ts,t,Ud),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ts,Nd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const f=c[l];s(t.shapes,f)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const r=t.children[n];this.add(r.clone())}return this}}Pe.DEFAULT_UP=new I(0,1,0);Pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const zn=new I,Qn=new I,na=new I,ti=new I,mr=new I,gr=new I,kl=new I,ia=new I,ra=new I,sa=new I,oa=new fe,aa=new fe,ca=new fe;class Cn{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),zn.subVectors(t,e),r.cross(zn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){zn.subVectors(r,e),Qn.subVectors(n,e),na.subVectors(t,e);const o=zn.dot(zn),a=zn.dot(Qn),c=zn.dot(na),l=Qn.dot(Qn),h=Qn.dot(na),f=o*l-a*a;if(f===0)return s.set(0,0,0),null;const u=1/f,d=(l*c-a*h)*u,g=(o*h-a*c)*u;return s.set(1-d-g,g,d)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(t,e,n,r,s,o,a,c){return this.getBarycoord(t,e,n,r,ti)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,ti.x),c.addScaledVector(o,ti.y),c.addScaledVector(a,ti.z),c)}static getInterpolatedAttribute(t,e,n,r,s,o){return oa.setScalar(0),aa.setScalar(0),ca.setScalar(0),oa.fromBufferAttribute(t,e),aa.fromBufferAttribute(t,n),ca.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(oa,s.x),o.addScaledVector(aa,s.y),o.addScaledVector(ca,s.z),o}static isFrontFacing(t,e,n,r){return zn.subVectors(n,e),Qn.subVectors(t,e),zn.cross(Qn).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zn.subVectors(this.c,this.b),Qn.subVectors(this.a,this.b),zn.cross(Qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Cn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Cn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return Cn.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return Cn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Cn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,r=this.b,s=this.c;let o,a;mr.subVectors(r,n),gr.subVectors(s,n),ia.subVectors(t,n);const c=mr.dot(ia),l=gr.dot(ia);if(c<=0&&l<=0)return e.copy(n);ra.subVectors(t,r);const h=mr.dot(ra),f=gr.dot(ra);if(h>=0&&f<=h)return e.copy(r);const u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(mr,o);sa.subVectors(t,s);const d=mr.dot(sa),g=gr.dot(sa);if(g>=0&&d<=g)return e.copy(s);const x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(gr,a);const m=h*g-d*f;if(m<=0&&f-h>=0&&d-g>=0)return kl.subVectors(s,r),a=(f-h)/(f-h+(d-g)),e.copy(r).addScaledVector(kl,a);const p=1/(m+x+u);return o=x*p,a=u*p,e.copy(n).addScaledVector(mr,o).addScaledVector(gr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const lh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},Gs={h:0,s:0,l:0};function la(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Lt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.toWorkingColorSpace(this,e),this}setRGB(t,e,n,r=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.toWorkingColorSpace(this,r),this}setHSL(t,e,n,r=ie.workingColorSpace){if(t=Yc(t,1),e=qt(e,0,1),n=qt(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=la(o,s,t+1/3),this.g=la(o,s,t),this.b=la(o,s,t-1/3)}return ie.toWorkingColorSpace(this,r),this}setStyle(t,e=mn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=mn){const n=lh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ci(t.r),this.g=ci(t.g),this.b=ci(t.b),this}copyLinearToSRGB(t){return this.r=Nr(t.r),this.g=Nr(t.g),this.b=Nr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=mn){return ie.fromWorkingColorSpace(qe.copy(this),t),Math.round(qt(qe.r*255,0,255))*65536+Math.round(qt(qe.g*255,0,255))*256+Math.round(qt(qe.b*255,0,255))}getHexString(t=mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.fromWorkingColorSpace(qe.copy(this),e);const n=qe.r,r=qe.g,s=qe.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(r-s)/f+(r<s?6:0);break;case r:c=(s-n)/f+2;break;case s:c=(n-r)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.fromWorkingColorSpace(qe.copy(this),e),t.r=qe.r,t.g=qe.g,t.b=qe.b,t}getStyle(t=mn){ie.fromWorkingColorSpace(qe.copy(this),t);const e=qe.r,n=qe.g,r=qe.b;return t!==mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Mi),this.setHSL(Mi.h+t,Mi.s+e,Mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Mi),t.getHSL(Gs);const n=ms(Mi.h,Gs.h,e),r=ms(Mi.s,Gs.s,e),s=ms(Mi.l,Gs.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const qe=new Lt;Lt.NAMES=lh;let zd=0;class di extends qr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=ai(),this.name="",this.type="Material",this.blending=Dr,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=za,this.blendDst=Oa,this.blendEquation=Xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ar,this.stencilZFail=ar,this.stencilZPass=ar,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Dr&&(n.blending=this.blending),this.side!==Pi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==za&&(n.blendSrc=this.blendSrc),this.blendDst!==Oa&&(n.blendDst=this.blendDst),this.blendEquation!==Xi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==zr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Tl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ar&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ar&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ar&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(e){const s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class xn extends di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ie=new I,Vs=new Et;class Je{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=bc,this.updateRanges=[],this.gpuType=$n,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Vs.fromBufferAttribute(this,e),Vs.applyMatrix3(t),this.setXY(e,Vs.x,Vs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=On(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=On(e,this.array)),e}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=On(e,this.array)),e}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=On(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=On(e,this.array)),e}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),r=ue(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),r=ue(r,this.array),s=ue(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==bc&&(t.usage=this.usage),t}}class uh extends Je{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class hh extends Je{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Zt extends Je{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Od=0;const Tn=new $t,ua=new Pe,xr=new I,Mn=new er,es=new er,Be=new I;class we extends qr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(oh(t)?hh:uh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Gt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Tn.makeRotationFromQuaternion(t),this.applyMatrix4(Tn),this}rotateX(t){return Tn.makeRotationX(t),this.applyMatrix4(Tn),this}rotateY(t){return Tn.makeRotationY(t),this.applyMatrix4(Tn),this}rotateZ(t){return Tn.makeRotationZ(t),this.applyMatrix4(Tn),this}translate(t,e,n){return Tn.makeTranslation(t,e,n),this.applyMatrix4(Tn),this}scale(t,e,n){return Tn.makeScale(t,e,n),this.applyMatrix4(Tn),this}lookAt(t){return ua.lookAt(t),ua.updateMatrix(),this.applyMatrix4(ua.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xr).negate(),this.translate(xr.x,xr.y,xr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let r=0,s=t.length;r<s;r++){const o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Zt(n,3))}else{const n=Math.min(t.length,e.count);for(let r=0;r<n;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new er);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const s=e[n];Mn.setFromBufferAttribute(s),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Di);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];es.setFromBufferAttribute(a),this.morphTargetsRelative?(Be.addVectors(Mn.min,es.min),Mn.expandByPoint(Be),Be.addVectors(Mn.max,es.max),Mn.expandByPoint(Be)):(Mn.expandByPoint(es.min),Mn.expandByPoint(es.max))}Mn.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)Be.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Be));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Be.fromBufferAttribute(a,l),c&&(xr.fromBufferAttribute(t,l),Be.add(xr)),r=Math.max(r,n.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Je(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new I,c[C]=new I;const l=new I,h=new I,f=new I,u=new Et,d=new Et,g=new Et,x=new I,m=new I;function p(C,y,b){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,y),f.fromBufferAttribute(n,b),u.fromBufferAttribute(s,C),d.fromBufferAttribute(s,y),g.fromBufferAttribute(s,b),h.sub(l),f.sub(l),d.sub(u),g.sub(u);const P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(P),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(P),a[C].add(x),a[y].add(x),a[b].add(x),c[C].add(m),c[y].add(m),c[b].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let C=0,y=v.length;C<y;++C){const b=v[C],P=b.start,N=b.count;for(let B=P,G=P+N;B<G;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const M=new I,_=new I,S=new I,w=new I;function A(C){S.fromBufferAttribute(r,C),w.copy(S);const y=a[C];M.copy(y),M.sub(S.multiplyScalar(S.dot(y))).normalize(),_.crossVectors(w,y);const P=_.dot(c[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,P)}for(let C=0,y=v.length;C<y;++C){const b=v[C],P=b.start,N=b.count;for(let B=P,G=P+N;B<G;B+=3)A(t.getX(B+0)),A(t.getX(B+1)),A(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Je(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);const r=new I,s=new I,o=new I,a=new I,c=new I,l=new I,h=new I,f=new I;if(t)for(let u=0,d=t.count;u<d;u+=3){const g=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)r.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h);let d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)u[g++]=l[d++]}return new Je(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new we,n=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=t(c,n);e.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let h=0,f=l.length;h<f;h++){const u=l[h],d=t(u,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){const d=l[f];h.push(d.toJSON(t.data))}h.length>0&&(r[c]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const r=t.attributes;for(const l in r){const h=r[l];this.setAttribute(l,h.clone(e))}const s=t.morphAttributes;for(const l in s){const h=[],f=s[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Hl=new $t,ki=new Do,Ws=new Di,Gl=new I,Xs=new I,$s=new I,Ys=new I,ha=new I,qs=new I,Vl=new I,js=new I;class Pt extends Pe{constructor(t=new we,e=new xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(s&&a){qs.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const h=a[c],f=s[c];h!==0&&(ha.fromBufferAttribute(f,t),o?qs.addScaledVector(ha,h):qs.addScaledVector(ha.sub(e),h))}e.add(qs)}return e}raycast(t,e){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ws.copy(n.boundingSphere),Ws.applyMatrix4(s),ki.copy(t.ray).recast(t.near),!(Ws.containsPoint(ki.origin)===!1&&(ki.intersectSphere(Ws,Gl)===null||ki.origin.distanceToSquared(Gl)>(t.far-t.near)**2))&&(Hl.copy(s).invert(),ki.copy(t.ray).applyMatrix4(Hl),!(n.boundingBox!==null&&ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ki)))}_computeIntersections(t,e,n){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,u=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){const m=u[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,S=M;_<S;_+=3){const w=a.getX(_),A=a.getX(_+1),C=a.getX(_+2);r=Zs(this,p,t,n,l,h,f,w,A,C),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){const v=a.getX(m),M=a.getX(m+1),_=a.getX(m+2);r=Zs(this,o,t,n,l,h,f,v,M,_),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){const m=u[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),M=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,S=M;_<S;_+=3){const w=_,A=_+1,C=_+2;r=Zs(this,p,t,n,l,h,f,w,A,C),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){const v=m,M=m+1,_=m+2;r=Zs(this,o,t,n,l,h,f,v,M,_),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}}function Bd(i,t,e,n,r,s,o,a){let c;if(t.side===cn?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,t.side===Pi,a),c===null)return null;js.copy(a),js.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(js);return l<e.near||l>e.far?null:{distance:l,point:js.clone(),object:i}}function Zs(i,t,e,n,r,s,o,a,c,l){i.getVertexPosition(a,Xs),i.getVertexPosition(c,$s),i.getVertexPosition(l,Ys);const h=Bd(i,t,e,n,Xs,$s,Ys,Vl);if(h){const f=new I;Cn.getBarycoord(Vl,Xs,$s,Ys,f),r&&(h.uv=Cn.getInterpolatedAttribute(r,a,c,l,f,new Et)),s&&(h.uv1=Cn.getInterpolatedAttribute(s,a,c,l,f,new Et)),o&&(h.normal=Cn.getInterpolatedAttribute(o,a,c,l,f,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new I,materialIndex:0};Cn.getNormal(Xs,$s,Ys,u.normal),h.face=u,h.barycoord=f}return h}class Vn extends we{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],h=[],f=[];let u=0,d=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,r,o,2),g("x","z","y",1,-1,t,n,-e,r,o,3),g("x","y","z",1,-1,t,e,n,r,s,4),g("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(f,2));function g(x,m,p,v,M,_,S,w,A,C,y){const b=_/A,P=S/C,N=_/2,B=S/2,G=w/2,H=A+1,U=C+1;let Z=0,W=0;const rt=new I;for(let ct=0;ct<U;ct++){const ht=ct*P-B;for(let J=0;J<H;J++){const wt=J*b-N;rt[x]=wt*v,rt[m]=ht*M,rt[p]=G,l.push(rt.x,rt.y,rt.z),rt[x]=0,rt[m]=0,rt[p]=w>0?1:-1,h.push(rt.x,rt.y,rt.z),f.push(J/A),f.push(1-ct/C),Z+=1}}for(let ct=0;ct<C;ct++)for(let ht=0;ht<A;ht++){const J=u+ht+H*ct,wt=u+ht+H*(ct+1),Y=u+(ht+1)+H*(ct+1),K=u+(ht+1)+H*ct;c.push(J,wt,K),c.push(wt,Y,K),W+=6}a.addGroup(d,W,y),d+=W,u+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Vr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function en(i){const t={};for(let e=0;e<i.length;e++){const n=Vr(i[e]);for(const r in n)t[r]=n[r]}return t}function kd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function fh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}const Hd={clone:Vr,merge:en};var Gd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ln extends di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gd,this.fragmentShader=Vd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vr(t.uniforms),this.uniformsGroups=kd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class dh extends Pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=ri}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const yi=new I,Wl=new Et,Xl=new Et;class gn extends dh{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ys*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ps*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ys*2*Math.atan(Math.tan(ps*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(yi.x,yi.y).multiplyScalar(-t/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yi.x,yi.y).multiplyScalar(-t/yi.z)}getViewSize(t,e){return this.getViewBounds(t,Wl,Xl),e.subVectors(Xl,Wl)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ps*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const _r=-90,vr=1;class Wd extends Pe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new gn(_r,vr,t,e);r.layers=this.layers,this.add(r);const s=new gn(_r,vr,t,e);s.layers=this.layers,this.add(s);const o=new gn(_r,vr,t,e);o.layers=this.layers,this.add(o);const a=new gn(_r,vr,t,e);a.layers=this.layers,this.add(a);const c=new gn(_r,vr,t,e);c.layers=this.layers,this.add(c);const l=new gn(_r,vr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,a,c]=e;for(const l of e)this.remove(l);if(t===ri)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===yo)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,o),t.setRenderTarget(n,2,r),t.render(e,a),t.setRenderTarget(n,3,r),t.render(e,c),t.setRenderTarget(n,4,r),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,r),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class ph extends Ze{constructor(t,e,n,r,s,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Or,super(t,e,n,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Xd extends Li{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new ph(r,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Bn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Vn(5,5,5),s=new Ln({name:"CubemapFromEquirect",uniforms:Vr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:Ai});s.uniforms.tEquirect.value=e;const o=new Pt(r,s),a=e.minFilter;return e.minFilter===ji&&(e.minFilter=Bn),new Wd(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,r){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}}class jc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Lt(t),this.density=e}clone(){return new jc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class $d extends Pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Yd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=bc,this.updateRanges=[],this.version=0,this.uuid=ai()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[n+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ai()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ai()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const tn=new I;class So{constructor(t,e,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=On(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=On(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=On(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=On(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=On(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),r=ue(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),r=ue(r,this.array),s=ue(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new Je(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new So(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class mh extends di{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Mr;const ns=new I,yr=new I,br=new I,Sr=new Et,is=new Et,gh=new $t,Js=new I,rs=new I,Ks=new I,$l=new Et,fa=new Et,Yl=new Et;class qd extends Pe{constructor(t=new mh){if(super(),this.isSprite=!0,this.type="Sprite",Mr===void 0){Mr=new we;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Yd(e,5);Mr.setIndex([0,1,2,0,2,3]),Mr.setAttribute("position",new So(n,3,0,!1)),Mr.setAttribute("uv",new So(n,2,3,!1))}this.geometry=Mr,this.material=t,this.center=new Et(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),yr.setFromMatrixScale(this.matrixWorld),gh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),br.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&yr.multiplyScalar(-br.z);const n=this.material.rotation;let r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));const o=this.center;Qs(Js.set(-.5,-.5,0),br,o,yr,r,s),Qs(rs.set(.5,-.5,0),br,o,yr,r,s),Qs(Ks.set(.5,.5,0),br,o,yr,r,s),$l.set(0,0),fa.set(1,0),Yl.set(1,1);let a=t.ray.intersectTriangle(Js,rs,Ks,!1,ns);if(a===null&&(Qs(rs.set(-.5,.5,0),br,o,yr,r,s),fa.set(0,1),a=t.ray.intersectTriangle(Js,Ks,rs,!1,ns),a===null))return;const c=t.ray.origin.distanceTo(ns);c<t.near||c>t.far||e.push({distance:c,point:ns.clone(),uv:Cn.getInterpolation(ns,Js,rs,Ks,$l,fa,Yl,new Et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Qs(i,t,e,n,r,s){Sr.subVectors(i,e).addScalar(.5).multiply(n),r!==void 0?(is.x=s*Sr.x-r*Sr.y,is.y=r*Sr.x+s*Sr.y):is.copy(Sr),i.copy(t),i.x+=is.x,i.y+=is.y,i.applyMatrix4(gh)}class jd extends Ze{constructor(t=null,e=1,n=1,r,s,o,a,c,l=ln,h=ln,f,u){super(null,o,a,c,l,h,r,s,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ql extends Je{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Er=new $t,jl=new $t,to=[],Zl=new er,Zd=new $t,ss=new Pt,os=new Di;class Hn extends Pt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ql(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Zd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new er),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Er),Zl.copy(t.boundingBox).applyMatrix4(Er),this.boundingBox.union(Zl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Di),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Er),os.copy(t.boundingSphere).applyMatrix4(Er),this.boundingSphere.union(os)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(t,e){const n=this.matrixWorld,r=this.count;if(ss.geometry=this.geometry,ss.material=this.material,ss.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),os.copy(this.boundingSphere),os.applyMatrix4(n),t.ray.intersectsSphere(os)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Er),jl.multiplyMatrices(n,Er),ss.matrixWorld=jl,ss.raycast(t,to);for(let o=0,a=to.length;o<a;o++){const c=to[o];c.instanceId=s,c.object=this,e.push(c)}to.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ql(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new jd(new Float32Array(r*this.count),r,this.count,Hc,$n));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=r*t;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const da=new I,Jd=new I,Kd=new Gt;class Si{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const r=da.subVectors(n,e).cross(Jd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(da),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Kd.getNormalMatrix(t),r=this.coplanarPoint(da).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Hi=new Di,eo=new I;class Uo{constructor(t=new Si,e=new Si,n=new Si,r=new Si,s=new Si,o=new Si){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ri){const n=this.planes,r=t.elements,s=r[0],o=r[1],a=r[2],c=r[3],l=r[4],h=r[5],f=r[6],u=r[7],d=r[8],g=r[9],x=r[10],m=r[11],p=r[12],v=r[13],M=r[14],_=r[15];if(n[0].setComponents(c-s,u-l,m-d,_-p).normalize(),n[1].setComponents(c+s,u+l,m+d,_+p).normalize(),n[2].setComponents(c+o,u+h,m+g,_+v).normalize(),n[3].setComponents(c-o,u-h,m-g,_-v).normalize(),n[4].setComponents(c-a,u-f,m-x,_-M).normalize(),e===ri)n[5].setComponents(c+a,u+f,m+x,_+M).normalize();else if(e===yo)n[5].setComponents(a,f,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(t){return Hi.center.set(0,0,0),Hi.radius=.7071067811865476,Hi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(t){const e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const r=e[n];if(eo.x=r.normal.x>0?t.max.x:t.min.x,eo.y=r.normal.y>0?t.max.y:t.min.y,eo.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(eo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class xh extends di{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Eo=new I,wo=new I,Jl=new $t,as=new Do,no=new Di,pa=new I,Kl=new I;class Qd extends Pe{constructor(t=new we,e=new xh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let r=1,s=e.count;r<s;r++)Eo.fromBufferAttribute(e,r-1),wo.fromBufferAttribute(e,r),n[r]=n[r-1],n[r]+=Eo.distanceTo(wo);t.setAttribute("lineDistance",new Zt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),no.copy(n.boundingSphere),no.applyMatrix4(r),no.radius+=s,t.ray.intersectsSphere(no)===!1)return;Jl.copy(r).invert(),as.copy(t.ray).applyMatrix4(Jl);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){const p=h.getX(x),v=h.getX(x+1),M=io(this,t,as,c,p,v);M&&e.push(M)}if(this.isLineLoop){const x=h.getX(g-1),m=h.getX(d),p=io(this,t,as,c,x,m);p&&e.push(p)}}else{const d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){const p=io(this,t,as,c,x,x+1);p&&e.push(p)}if(this.isLineLoop){const x=io(this,t,as,c,g-1,d);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function io(i,t,e,n,r,s){const o=i.geometry.attributes.position;if(Eo.fromBufferAttribute(o,r),wo.fromBufferAttribute(o,s),e.distanceSqToSegment(Eo,wo,pa,Kl)>n)return;pa.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(pa);if(!(c<t.near||c>t.far))return{distance:c,point:Kl.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}const Ql=new I,tu=new I;class tp extends Qd{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let r=0,s=e.count;r<s;r+=2)Ql.fromBufferAttribute(e,r),tu.fromBufferAttribute(e,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Ql.distanceTo(tu);t.setAttribute("lineDistance",new Zt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class _h extends di{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const eu=new $t,Sc=new Do,ro=new Di,so=new I;class vh extends Pe{constructor(t=new we,e=new _h){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ro.copy(n.boundingSphere),ro.applyMatrix4(r),ro.radius+=s,t.ray.intersectsSphere(ro)===!1)return;eu.copy(r).invert(),Sc.copy(t.ray).applyMatrix4(eu);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){const u=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=u,x=d;g<x;g++){const m=l.getX(g);so.fromBufferAttribute(f,m),nu(so,m,c,r,t,e,this)}}else{const u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let g=u,x=d;g<x;g++)so.fromBufferAttribute(f,g),nu(so,g,c,r,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function nu(i,t,e,n,r,s,o){const a=Sc.distanceSqToPoint(i);if(a<e){const c=new I;Sc.closestPointToPoint(i,c),c.applyMatrix4(n);const l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class de extends Pe{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Mh extends Ze{constructor(t,e,n,r,s,o,a,c,l){super(t,e,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Zc extends Ze{constructor(t,e,n,r,s,o,a,c,l,h=Ur){if(h!==Ur&&h!==Hr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ur&&(n=Ki),n===void 0&&h===Hr&&(n=kr),super(null,r,s,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ln,this.minFilter=c!==void 0?c:ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class pi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let r=0;const s=n.length;let o;e?o=e:o=t*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);const h=n[r],u=n[r+1]-h,d=(o-h)/u;return(r+d)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),c=e||(o.isVector2?new Et:new I);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new I,r=[],s=[],o=[],a=new I,c=new $t;for(let d=0;d<=t;d++){const g=d/t;r[d]=this.getTangentAt(g,new I)}s[0]=new I,o[0]=new I;let l=Number.MAX_VALUE;const h=Math.abs(r[0].x),f=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(qt(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(r[d],s[d])}if(e===!0){let d=Math.acos(qt(s[0].dot(s[t]),-1,1));d/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let g=1;g<=t;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],d*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class yh extends pi{constructor(t=0,e=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Et){const n=e,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+t*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*h-d*f+this.aX,l=u*f+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class ep extends yh{constructor(t,e,n,r,s,o){super(t,e,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Jc(){let i=0,t=0,e=0,n=0;function r(s,o,a,c){i=s,t=a,e=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,f){let u=(o-s)/l-(a-s)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+f)+(c-a)/f;u*=h,d*=h,r(o,a,u,d)},calc:function(s){const o=s*s,a=o*s;return i+t*s+e*o+n*a}}}const oo=new I,ma=new Jc,ga=new Jc,xa=new Jc;class bh extends pi{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new I){const n=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=r[(a-1)%s]:(oo.subVectors(r[0],r[1]).add(r[0]),l=oo);const f=r[a%s],u=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(oo.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=oo),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),ma.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,g,x,m),ga.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,g,x,m),xa.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(ma.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),ga.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),xa.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(ma.calc(c),ga.calc(c),xa.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new I().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function iu(i,t,e,n,r){const s=(n-t)*.5,o=(r-e)*.5,a=i*i,c=i*a;return(2*e-2*n+s+o)*c+(-3*e+3*n-2*s-o)*a+s*i+e}function np(i,t){const e=1-i;return e*e*t}function ip(i,t){return 2*(1-i)*i*t}function rp(i,t){return i*i*t}function gs(i,t,e,n){return np(i,t)+ip(i,e)+rp(i,n)}function sp(i,t){const e=1-i;return e*e*e*t}function op(i,t){const e=1-i;return 3*e*e*i*t}function ap(i,t){return 3*(1-i)*i*i*t}function cp(i,t){return i*i*i*t}function xs(i,t,e,n,r){return sp(i,t)+op(i,e)+ap(i,n)+cp(i,r)}class lp extends pi{constructor(t=new Et,e=new Et,n=new Et,r=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new Et){const n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(xs(t,r.x,s.x,o.x,a.x),xs(t,r.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class up extends pi{constructor(t=new I,e=new I,n=new I,r=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new I){const n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(xs(t,r.x,s.x,o.x,a.x),xs(t,r.y,s.y,o.y,a.y),xs(t,r.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class hp extends pi{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class fp extends pi{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class dp extends pi{constructor(t=new Et,e=new Et,n=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Et){const n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(gs(t,r.x,s.x,o.x),gs(t,r.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Sh extends pi{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){const n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(gs(t,r.x,s.x,o.x),gs(t,r.y,s.y,o.y),gs(t,r.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class pp extends pi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){const n=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],h=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return n.set(iu(a,c.x,l.x,h.x,f.x),iu(a,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new Et().fromArray(r))}return this}}var mp=Object.freeze({__proto__:null,ArcCurve:ep,CatmullRomCurve3:bh,CubicBezierCurve:lp,CubicBezierCurve3:up,EllipseCurve:yh,LineCurve:hp,LineCurve3:fp,QuadraticBezierCurve:dp,QuadraticBezierCurve3:Sh,SplineCurve:pp});class Wr extends we{constructor(t=1,e=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:r},e=Math.max(3,e);const s=[],o=[],a=[],c=[],l=new I,h=new Et;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){const d=n+f/e*r;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new Zt(o,3)),this.setAttribute("normal",new Zt(a,3)),this.setAttribute("uv",new Zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Se extends we{constructor(t=1,e=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const h=[],f=[],u=[],d=[];let g=0;const x=[],m=n/2;let p=0;v(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Zt(f,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(d,2));function v(){const _=new I,S=new I;let w=0;const A=(e-t)/n;for(let C=0;C<=s;C++){const y=[],b=C/s,P=b*(e-t)+t;for(let N=0;N<=r;N++){const B=N/r,G=B*c+a,H=Math.sin(G),U=Math.cos(G);S.x=P*H,S.y=-b*n+m,S.z=P*U,f.push(S.x,S.y,S.z),_.set(H,A,U).normalize(),u.push(_.x,_.y,_.z),d.push(B,1-b),y.push(g++)}x.push(y)}for(let C=0;C<r;C++)for(let y=0;y<s;y++){const b=x[y][C],P=x[y+1][C],N=x[y+1][C+1],B=x[y][C+1];(t>0||y!==0)&&(h.push(b,P,B),w+=3),(e>0||y!==s-1)&&(h.push(P,N,B),w+=3)}l.addGroup(p,w,0),p+=w}function M(_){const S=g,w=new Et,A=new I;let C=0;const y=_===!0?t:e,b=_===!0?1:-1;for(let N=1;N<=r;N++)f.push(0,m*b,0),u.push(0,b,0),d.push(.5,.5),g++;const P=g;for(let N=0;N<=r;N++){const G=N/r*c+a,H=Math.cos(G),U=Math.sin(G);A.x=y*U,A.y=m*b,A.z=y*H,f.push(A.x,A.y,A.z),u.push(0,b,0),w.x=H*.5+.5,w.y=U*.5*b+.5,d.push(w.x,w.y),g++}for(let N=0;N<r;N++){const B=S+N,G=P+N;_===!0?h.push(G,G+1,B):h.push(G+1,G,B),C+=3}l.addGroup(p,C,_===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Se(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class an extends Se{constructor(t=1,e=1,n=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new an(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class As extends we{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};const s=[],o=[];a(r),l(n),h(),this.setAttribute("position",new Zt(s,3)),this.setAttribute("normal",new Zt(s.slice(),3)),this.setAttribute("uv",new Zt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const M=new I,_=new I,S=new I;for(let w=0;w<e.length;w+=3)d(e[w+0],M),d(e[w+1],_),d(e[w+2],S),c(M,_,S,v)}function c(v,M,_,S){const w=S+1,A=[];for(let C=0;C<=w;C++){A[C]=[];const y=v.clone().lerp(_,C/w),b=M.clone().lerp(_,C/w),P=w-C;for(let N=0;N<=P;N++)N===0&&C===w?A[C][N]=y:A[C][N]=y.clone().lerp(b,N/P)}for(let C=0;C<w;C++)for(let y=0;y<2*(w-C)-1;y++){const b=Math.floor(y/2);y%2===0?(u(A[C][b+1]),u(A[C+1][b]),u(A[C][b])):(u(A[C][b+1]),u(A[C+1][b+1]),u(A[C+1][b]))}}function l(v){const M=new I;for(let _=0;_<s.length;_+=3)M.x=s[_+0],M.y=s[_+1],M.z=s[_+2],M.normalize().multiplyScalar(v),s[_+0]=M.x,s[_+1]=M.y,s[_+2]=M.z}function h(){const v=new I;for(let M=0;M<s.length;M+=3){v.x=s[M+0],v.y=s[M+1],v.z=s[M+2];const _=m(v)/2/Math.PI+.5,S=p(v)/Math.PI+.5;o.push(_,1-S)}g(),f()}function f(){for(let v=0;v<o.length;v+=6){const M=o[v+0],_=o[v+2],S=o[v+4],w=Math.max(M,_,S),A=Math.min(M,_,S);w>.9&&A<.1&&(M<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),S<.2&&(o[v+4]+=1))}}function u(v){s.push(v.x,v.y,v.z)}function d(v,M){const _=v*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function g(){const v=new I,M=new I,_=new I,S=new I,w=new Et,A=new Et,C=new Et;for(let y=0,b=0;y<s.length;y+=9,b+=6){v.set(s[y+0],s[y+1],s[y+2]),M.set(s[y+3],s[y+4],s[y+5]),_.set(s[y+6],s[y+7],s[y+8]),w.set(o[b+0],o[b+1]),A.set(o[b+2],o[b+3]),C.set(o[b+4],o[b+5]),S.copy(v).add(M).add(_).divideScalar(3);const P=m(S);x(w,b+0,v,P),x(A,b+2,M,P),x(C,b+4,_,P)}}function x(v,M,_,S){S<0&&v.x===1&&(o[M]=v.x-1),_.x===0&&_.z===0&&(o[M]=S/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new As(t.vertices,t.indices,t.radius,t.details)}}class Ui extends As{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ui(t.radius,t.detail)}}class Rs extends As{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Rs(t.radius,t.detail)}}class nr extends As{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new nr(t.radius,t.detail)}}class ir extends we{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};const s=t/2,o=e/2,a=Math.floor(n),c=Math.floor(r),l=a+1,h=c+1,f=t/a,u=e/c,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){const v=p*u-o;for(let M=0;M<l;M++){const _=M*f-s;g.push(_,-v,0),x.push(0,0,1),m.push(M/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){const M=v+l*p,_=v+l*(p+1),S=v+1+l*(p+1),w=v+1+l*p;d.push(M,_,w),d.push(_,S,w)}this.setIndex(d),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(x,3)),this.setAttribute("uv",new Zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ir(t.width,t.height,t.widthSegments,t.heightSegments)}}class Xr extends we{constructor(t=.5,e=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);const a=[],c=[],l=[],h=[];let f=t;const u=(e-t)/r,d=new I,g=new Et;for(let x=0;x<=r;x++){for(let m=0;m<=n;m++){const p=s+m/n*o;d.x=f*Math.cos(p),d.y=f*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}f+=u}for(let x=0;x<r;x++){const m=x*(n+1);for(let p=0;p<n;p++){const v=p+m,M=v,_=v+n+1,S=v+n+2,w=v+1;a.push(M,_,w),a.push(_,S,w)}}this.setIndex(a),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(l,3)),this.setAttribute("uv",new Zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ne extends we{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],f=new I,u=new I,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){const v=[],M=p/n;let _=0;p===0&&o===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let S=0;S<=e;S++){const w=S/e;f.x=-t*Math.cos(r+w*s)*Math.sin(o+M*a),f.y=t*Math.cos(o+M*a),f.z=t*Math.sin(r+w*s)*Math.sin(o+M*a),g.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),m.push(w+_,1-M),v.push(l++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){const M=h[p][v+1],_=h[p][v],S=h[p+1][v],w=h[p+1][v+1];(p!==0||o>0)&&d.push(M,_,w),(p!==n-1||c<Math.PI)&&d.push(_,S,w)}this.setIndex(d),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(x,3)),this.setAttribute("uv",new Zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ne(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Qi extends we{constructor(t=1,e=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);const o=[],a=[],c=[],l=[],h=new I,f=new I,u=new I;for(let d=0;d<=n;d++)for(let g=0;g<=r;g++){const x=g/r*s,m=d/n*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(x),f.y=(t+e*Math.cos(m))*Math.sin(x),f.z=e*Math.sin(m),a.push(f.x,f.y,f.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(f,h).normalize(),c.push(u.x,u.y,u.z),l.push(g/r),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=r;g++){const x=(r+1)*d+g-1,m=(r+1)*(d-1)+g-1,p=(r+1)*(d-1)+g,v=(r+1)*d+g;o.push(x,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new Zt(a,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Kc extends we{constructor(t=new Sh(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:r,closed:s};const o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new I,c=new I,l=new Et;let h=new I;const f=[],u=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Zt(f,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(d,2));function x(){for(let M=0;M<e;M++)m(M);m(s===!1?e:0),v(),p()}function m(M){h=t.getPointAt(M/e,h);const _=o.normals[M],S=o.binormals[M];for(let w=0;w<=r;w++){const A=w/r*Math.PI*2,C=Math.sin(A),y=-Math.cos(A);c.x=y*_.x+C*S.x,c.y=y*_.y+C*S.y,c.z=y*_.z+C*S.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,f.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=e;M++)for(let _=1;_<=r;_++){const S=(r+1)*(M-1)+(_-1),w=(r+1)*M+(_-1),A=(r+1)*M+_,C=(r+1)*(M-1)+_;g.push(S,w,C),g.push(w,A,C)}}function v(){for(let M=0;M<=e;M++)for(let _=0;_<=r;_++)l.x=M/e,l.y=_/r,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Kc(new mp[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Yt extends di{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xc,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class $r extends di{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xc,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class gp extends di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class xp extends di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Qc extends Pe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class _p extends Qc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const _a=new $t,ru=new I,su=new I;class Eh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Uo,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;ru.setFromMatrixPosition(t.matrixWorld),e.position.copy(ru),su.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(su),e.updateMatrixWorld(),_a.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_a),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(_a)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const ou=new $t,cs=new I,va=new I;class vp extends Eh{constructor(){super(new gn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Et(4,2),this._viewportCount=6,this._viewports=[new fe(2,1,1,1),new fe(0,1,1,1),new fe(3,1,1,1),new fe(1,1,1,1),new fe(3,0,1,1),new fe(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,r=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),cs.setFromMatrixPosition(t.matrixWorld),n.position.copy(cs),va.copy(n.position),va.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(va),n.updateMatrixWorld(),r.makeTranslation(-cs.x,-cs.y,-cs.z),ou.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ou)}}class wh extends Qc{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new vp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Th extends dh{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=r+e,c=r-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Mp extends Eh{constructor(){super(new Th(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ah extends Qc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.shadow=new Mp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class yp extends gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}const au=new $t;class bp{constructor(t,e,n=0,r=1/0){this.ray=new Do(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new qc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return au.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(au),this}intersectObject(t,e=!0,n=[]){return Ec(t,this,n,e),n.sort(cu),n}intersectObjects(t,e=!0,n=[]){for(let r=0,s=t.length;r<s;r++)Ec(t[r],this,n,e);return n.sort(cu),n}}function cu(i,t){return i.distance-t.distance}function Ec(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){const s=i.children;for(let o=0,a=s.length;o<a;o++)Ec(s[o],t,e,!0)}}function lu(i,t,e,n){const r=Sp(n);switch(e){case th:return i*t;case nh:return i*t;case ih:return i*t*2;case Hc:return i*t/r.components*r.byteLength;case Gc:return i*t/r.components*r.byteLength;case rh:return i*t*2/r.components*r.byteLength;case Vc:return i*t*2/r.components*r.byteLength;case eh:return i*t*3/r.components*r.byteLength;case kn:return i*t*4/r.components*r.byteLength;case Wc:return i*t*4/r.components*r.byteLength;case ho:case fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case po:case mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ja:case Qa:return Math.max(i,16)*Math.max(t,8)/4;case Za:case Ka:return Math.max(i,8)*Math.max(t,8)/2;case tc:case ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case sc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case oc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ac:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case cc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case lc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case uc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case hc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case fc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case dc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case pc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case mc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case gc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case go:case xc:case _c:return Math.ceil(i/4)*Math.ceil(t/4)*16;case sh:case vc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Mc:case yc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Sp(i){switch(i){case hi:case Ju:return{byteLength:1,components:1};case Ms:case Ku:case ws:return{byteLength:2,components:1};case Bc:case kc:return{byteLength:2,components:4};case Ki:case Oc:case $n:return{byteLength:4,components:1};case Qu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Fc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Fc);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Rh(){let i=null,t=!1,e=null,n=null;function r(s,o){e(s,o),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function Ep(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){const h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){const g=f[u],x=f[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,f[u]=x)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){const x=f[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var wp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tp=`#ifdef USE_ALPHAHASH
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
#endif`,Ap=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lp=`#ifdef USE_AOMAP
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
#endif`,Ip=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dp=`#ifdef USE_BATCHING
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
#endif`,Up=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Np=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Op=`#ifdef USE_IRIDESCENCE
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
#endif`,Bp=`#ifdef USE_BUMPMAP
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
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$p=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Yp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,qp=`#define PI 3.141592653589793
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
} // validated`,jp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zp=`vec3 transformedNormal = objectNormal;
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
#endif`,Jp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,em="gl_FragColor = linearToOutputTexel( gl_FragColor );",nm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,im=`#ifdef USE_ENVMAP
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
#endif`,rm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sm=`#ifdef USE_ENVMAP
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
#endif`,om=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,am=`#ifdef USE_ENVMAP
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
#endif`,cm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,um=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fm=`#ifdef USE_GRADIENTMAP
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
}`,dm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gm=`uniform bool receiveShadow;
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
#endif`,xm=`#ifdef USE_ENVMAP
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
#endif`,_m=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bm=`PhysicalMaterial material;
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
#endif`,Sm=`struct PhysicalMaterial {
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
}`,Em=`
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
#endif`,wm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Am=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Im=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Um=`#if defined( USE_POINTS_UV )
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
#endif`,Nm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Om=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,km=`#ifdef USE_MORPHTARGETS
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
#endif`,Hm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$m=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ym=`#ifdef USE_NORMALMAP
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
#endif`,qm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Km=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,t0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,e0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,n0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,i0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,r0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,s0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,o0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,l0=`float getShadowMask() {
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
}`,u0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,h0=`#ifdef USE_SKINNING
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
#endif`,f0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,d0=`#ifdef USE_SKINNING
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
#endif`,p0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,m0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,g0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,x0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_0=`#ifdef USE_TRANSMISSION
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
#endif`,v0=`#ifdef USE_TRANSMISSION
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
#endif`,M0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const E0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,w0=`uniform sampler2D t2D;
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
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P0=`#include <common>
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
}`,L0=`#if DEPTH_PACKING == 3200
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
}`,I0=`#define DISTANCE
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
}`,D0=`#define DISTANCE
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
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,N0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F0=`uniform float scale;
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
}`,z0=`uniform vec3 diffuse;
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
}`,O0=`#include <common>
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
}`,B0=`uniform vec3 diffuse;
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
}`,k0=`#define LAMBERT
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
}`,H0=`#define LAMBERT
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
}`,G0=`#define MATCAP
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
}`,V0=`#define MATCAP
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
}`,W0=`#define NORMAL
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
}`,X0=`#define NORMAL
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
}`,$0=`#define PHONG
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
}`,Y0=`#define PHONG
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
}`,q0=`#define STANDARD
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
}`,j0=`#define STANDARD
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
}`,Z0=`#define TOON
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
}`,J0=`#define TOON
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
}`,K0=`uniform float size;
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
}`,Q0=`uniform vec3 diffuse;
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
}`,tg=`#include <common>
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
}`,eg=`uniform vec3 color;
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
}`,ng=`uniform float rotation;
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
}`,ig=`uniform vec3 diffuse;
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
}`,Ht={alphahash_fragment:wp,alphahash_pars_fragment:Tp,alphamap_fragment:Ap,alphamap_pars_fragment:Rp,alphatest_fragment:Cp,alphatest_pars_fragment:Pp,aomap_fragment:Lp,aomap_pars_fragment:Ip,batching_pars_vertex:Dp,batching_vertex:Up,begin_vertex:Np,beginnormal_vertex:Fp,bsdfs:zp,iridescence_fragment:Op,bumpmap_pars_fragment:Bp,clipping_planes_fragment:kp,clipping_planes_pars_fragment:Hp,clipping_planes_pars_vertex:Gp,clipping_planes_vertex:Vp,color_fragment:Wp,color_pars_fragment:Xp,color_pars_vertex:$p,color_vertex:Yp,common:qp,cube_uv_reflection_fragment:jp,defaultnormal_vertex:Zp,displacementmap_pars_vertex:Jp,displacementmap_vertex:Kp,emissivemap_fragment:Qp,emissivemap_pars_fragment:tm,colorspace_fragment:em,colorspace_pars_fragment:nm,envmap_fragment:im,envmap_common_pars_fragment:rm,envmap_pars_fragment:sm,envmap_pars_vertex:om,envmap_physical_pars_fragment:xm,envmap_vertex:am,fog_vertex:cm,fog_pars_vertex:lm,fog_fragment:um,fog_pars_fragment:hm,gradientmap_pars_fragment:fm,lightmap_pars_fragment:dm,lights_lambert_fragment:pm,lights_lambert_pars_fragment:mm,lights_pars_begin:gm,lights_toon_fragment:_m,lights_toon_pars_fragment:vm,lights_phong_fragment:Mm,lights_phong_pars_fragment:ym,lights_physical_fragment:bm,lights_physical_pars_fragment:Sm,lights_fragment_begin:Em,lights_fragment_maps:wm,lights_fragment_end:Tm,logdepthbuf_fragment:Am,logdepthbuf_pars_fragment:Rm,logdepthbuf_pars_vertex:Cm,logdepthbuf_vertex:Pm,map_fragment:Lm,map_pars_fragment:Im,map_particle_fragment:Dm,map_particle_pars_fragment:Um,metalnessmap_fragment:Nm,metalnessmap_pars_fragment:Fm,morphinstance_vertex:zm,morphcolor_vertex:Om,morphnormal_vertex:Bm,morphtarget_pars_vertex:km,morphtarget_vertex:Hm,normal_fragment_begin:Gm,normal_fragment_maps:Vm,normal_pars_fragment:Wm,normal_pars_vertex:Xm,normal_vertex:$m,normalmap_pars_fragment:Ym,clearcoat_normal_fragment_begin:qm,clearcoat_normal_fragment_maps:jm,clearcoat_pars_fragment:Zm,iridescence_pars_fragment:Jm,opaque_fragment:Km,packing:Qm,premultiplied_alpha_fragment:t0,project_vertex:e0,dithering_fragment:n0,dithering_pars_fragment:i0,roughnessmap_fragment:r0,roughnessmap_pars_fragment:s0,shadowmap_pars_fragment:o0,shadowmap_pars_vertex:a0,shadowmap_vertex:c0,shadowmask_pars_fragment:l0,skinbase_vertex:u0,skinning_pars_vertex:h0,skinning_vertex:f0,skinnormal_vertex:d0,specularmap_fragment:p0,specularmap_pars_fragment:m0,tonemapping_fragment:g0,tonemapping_pars_fragment:x0,transmission_fragment:_0,transmission_pars_fragment:v0,uv_pars_fragment:M0,uv_pars_vertex:y0,uv_vertex:b0,worldpos_vertex:S0,background_vert:E0,background_frag:w0,backgroundCube_vert:T0,backgroundCube_frag:A0,cube_vert:R0,cube_frag:C0,depth_vert:P0,depth_frag:L0,distanceRGBA_vert:I0,distanceRGBA_frag:D0,equirect_vert:U0,equirect_frag:N0,linedashed_vert:F0,linedashed_frag:z0,meshbasic_vert:O0,meshbasic_frag:B0,meshlambert_vert:k0,meshlambert_frag:H0,meshmatcap_vert:G0,meshmatcap_frag:V0,meshnormal_vert:W0,meshnormal_frag:X0,meshphong_vert:$0,meshphong_frag:Y0,meshphysical_vert:q0,meshphysical_frag:j0,meshtoon_vert:Z0,meshtoon_frag:J0,points_vert:K0,points_frag:Q0,shadow_vert:tg,shadow_frag:eg,sprite_vert:ng,sprite_frag:ig},pt={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},Wn={basic:{uniforms:en([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:en([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:en([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:en([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:en([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:en([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:en([pt.points,pt.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:en([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:en([pt.common,pt.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:en([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:en([pt.sprite,pt.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distanceRGBA:{uniforms:en([pt.common,pt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distanceRGBA_vert,fragmentShader:Ht.distanceRGBA_frag},shadow:{uniforms:en([pt.lights,pt.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};Wn.physical={uniforms:en([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};const ao={r:0,b:0,g:0},Gi=new Pn,rg=new $t;function sg(i,t,e,n,r,s,o){const a=new Lt(0);let c=s===!0?0:1,l,h,f=null,u=0,d=null;function g(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?e:t).get(_)),_}function x(M){let _=!1;const S=g(M);S===null?p(a,c):S&&S.isColor&&(p(S,1),_=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,_){const S=g(_);S&&(S.isCubeTexture||S.mapping===Io)?(h===void 0&&(h=new Pt(new Vn(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:Vr(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Gi.copy(_.backgroundRotation),Gi.x*=-1,Gi.y*=-1,Gi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Gi.y*=-1,Gi.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(rg.makeRotationFromEuler(Gi)),h.material.toneMapped=ie.getTransfer(S.colorSpace)!==he,(f!==S||u!==S.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=S,u=S.version,d=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Pt(new ir(2,2),new Ln({name:"BackgroundMaterial",uniforms:Vr(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ie.getTransfer(S.colorSpace)!==he,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(f!==S||u!==S.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=S,u=S.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,_){M.getRGB(ao,fh(i)),n.buffers.color.setClear(ao.r,ao.g,ao.b,_,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:x,addToRenderList:m,dispose:v}}function og(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=u(null);let s=r,o=!1;function a(b,P,N,B,G){let H=!1;const U=f(B,N,P);s!==U&&(s=U,l(s.object)),H=d(b,B,N,G),H&&g(b,B,N,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,_(b,P,N,B),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function f(b,P,N){const B=N.wireframe===!0;let G=n[b.id];G===void 0&&(G={},n[b.id]=G);let H=G[P.id];H===void 0&&(H={},G[P.id]=H);let U=H[B];return U===void 0&&(U=u(c()),H[B]=U),U}function u(b){const P=[],N=[],B=[];for(let G=0;G<e;G++)P[G]=0,N[G]=0,B[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:B,object:b,attributes:{},index:null}}function d(b,P,N,B){const G=s.attributes,H=P.attributes;let U=0;const Z=N.getAttributes();for(const W in Z)if(Z[W].location>=0){const ct=G[W];let ht=H[W];if(ht===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(ht=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(ht=b.instanceColor)),ct===void 0||ct.attribute!==ht||ht&&ct.data!==ht.data)return!0;U++}return s.attributesNum!==U||s.index!==B}function g(b,P,N,B){const G={},H=P.attributes;let U=0;const Z=N.getAttributes();for(const W in Z)if(Z[W].location>=0){let ct=H[W];ct===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(ct=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(ct=b.instanceColor));const ht={};ht.attribute=ct,ct&&ct.data&&(ht.data=ct.data),G[W]=ht,U++}s.attributes=G,s.attributesNum=U,s.index=B}function x(){const b=s.newAttributes;for(let P=0,N=b.length;P<N;P++)b[P]=0}function m(b){p(b,0)}function p(b,P){const N=s.newAttributes,B=s.enabledAttributes,G=s.attributeDivisors;N[b]=1,B[b]===0&&(i.enableVertexAttribArray(b),B[b]=1),G[b]!==P&&(i.vertexAttribDivisor(b,P),G[b]=P)}function v(){const b=s.newAttributes,P=s.enabledAttributes;for(let N=0,B=P.length;N<B;N++)P[N]!==b[N]&&(i.disableVertexAttribArray(N),P[N]=0)}function M(b,P,N,B,G,H,U){U===!0?i.vertexAttribIPointer(b,P,N,G,H):i.vertexAttribPointer(b,P,N,B,G,H)}function _(b,P,N,B){x();const G=B.attributes,H=N.getAttributes(),U=P.defaultAttributeValues;for(const Z in H){const W=H[Z];if(W.location>=0){let rt=G[Z];if(rt===void 0&&(Z==="instanceMatrix"&&b.instanceMatrix&&(rt=b.instanceMatrix),Z==="instanceColor"&&b.instanceColor&&(rt=b.instanceColor)),rt!==void 0){const ct=rt.normalized,ht=rt.itemSize,J=t.get(rt);if(J===void 0)continue;const wt=J.buffer,Y=J.type,K=J.bytesPerElement,O=Y===i.INT||Y===i.UNSIGNED_INT||rt.gpuType===Oc;if(rt.isInterleavedBufferAttribute){const q=rt.data,lt=q.stride,mt=rt.offset;if(q.isInstancedInterleavedBuffer){for(let zt=0;zt<W.locationSize;zt++)p(W.location+zt,q.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let zt=0;zt<W.locationSize;zt++)m(W.location+zt);i.bindBuffer(i.ARRAY_BUFFER,wt);for(let zt=0;zt<W.locationSize;zt++)M(W.location+zt,ht/W.locationSize,Y,ct,lt*K,(mt+ht/W.locationSize*zt)*K,O)}else{if(rt.isInstancedBufferAttribute){for(let q=0;q<W.locationSize;q++)p(W.location+q,rt.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let q=0;q<W.locationSize;q++)m(W.location+q);i.bindBuffer(i.ARRAY_BUFFER,wt);for(let q=0;q<W.locationSize;q++)M(W.location+q,ht/W.locationSize,Y,ct,ht*K,ht/W.locationSize*q*K,O)}}else if(U!==void 0){const ct=U[Z];if(ct!==void 0)switch(ct.length){case 2:i.vertexAttrib2fv(W.location,ct);break;case 3:i.vertexAttrib3fv(W.location,ct);break;case 4:i.vertexAttrib4fv(W.location,ct);break;default:i.vertexAttrib1fv(W.location,ct)}}}}v()}function S(){C();for(const b in n){const P=n[b];for(const N in P){const B=P[N];for(const G in B)h(B[G].object),delete B[G];delete P[N]}delete n[b]}}function w(b){if(n[b.id]===void 0)return;const P=n[b.id];for(const N in P){const B=P[N];for(const G in B)h(B[G].object),delete B[G];delete P[N]}delete n[b.id]}function A(b){for(const P in n){const N=n[P];if(N[b.id]===void 0)continue;const B=N[b.id];for(const G in B)h(B[G].object),delete B[G];delete N[b.id]}}function C(){y(),o=!0,s!==r&&(s=r,l(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:y,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function ag(i,t,e){let n;function r(l){n=l}function s(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),e.update(h,n,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let d=0;for(let g=0;g<f;g++)d+=h[g];e.update(d,n,1)}function c(l,h,f,u){if(f===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],u[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x]*u[x];e.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function cg(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==kn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const C=A===ws&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==hi&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==$n&&!C)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:S,maxSamples:w}}function lg(i){const t=this;let e=null,n=0,r=!1,s=!1;const o=new Si,a=new Gt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const d=f.length!==0||u||n!==0||r;return r=u,n=f.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){const g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!r||g===null||g.length===0||s&&!m)s?h(null):l();else{const v=s?0:n,M=v*4;let _=p.clippingState||null;c.value=_,_=h(g,u,M,d);for(let S=0;S!==M;++S)_[S]=e[S];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,g){const x=f!==null?f.length:0;let m=null;if(x!==0){if(m=c.value,g!==!0||m===null){const p=d+x*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,_=d;M!==x;++M,_+=4)o.copy(f[M]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function ug(i){let t=new WeakMap;function e(o,a){return a===$a?o.mapping=Or:a===Ya&&(o.mapping=Br),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===$a||a===Ya)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Xd(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",r),e(l.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const Cr=4,uu=[.125,.215,.35,.446,.526,.582],$i=20,Ma=new Th,hu=new Lt;let ya=null,ba=0,Sa=0,Ea=!1;const Wi=(1+Math.sqrt(5))/2,wr=1/Wi,fu=[new I(-Wi,wr,0),new I(Wi,wr,0),new I(-wr,0,Wi),new I(wr,0,Wi),new I(0,Wi,-wr),new I(0,Wi,wr),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class du{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100){ya=this._renderer.getRenderTarget(),ba=this._renderer.getActiveCubeFace(),Sa=this._renderer.getActiveMipmapLevel(),Ea=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,r,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ya,ba,Sa),this._renderer.xr.enabled=Ea,t.scissorTest=!1,co(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Or||t.mapping===Br?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ya=this._renderer.getRenderTarget(),ba=this._renderer.getActiveCubeFace(),Sa=this._renderer.getActiveMipmapLevel(),Ea=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Bn,minFilter:Bn,generateMipmaps:!1,type:ws,format:kn,colorSpace:Gr,depthBuffer:!1},r=pu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pu(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hg(s)),this._blurMaterial=fg(s,t,e)}return r}_compileMaterial(t){const e=new Pt(this._lodPlanes[0],t);this._renderer.compile(e,Ma)}_sceneToCubeUV(t,e,n,r){const a=new gn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(hu),h.toneMapping=Ri,h.autoClear=!1;const d=new xn({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),g=new Pt(new Vn,d);let x=!1;const m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,x=!0):(d.color.copy(hu),x=!0);for(let p=0;p<6;p++){const v=p%3;v===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):v===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const M=this._cubeSize;co(r,v*M,p>2?M:0,M,M),h.setRenderTarget(r),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,r=t.mapping===Or||t.mapping===Br;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=gu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mu());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new Pt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const c=this._cubeSize;co(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Ma)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=fu[(r-s-1)%fu.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,r,"latitudinal",s),this._halfBlur(o,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new Pt(this._lodPlanes[r],l),u=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*$i-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):$i;m>$i&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${$i}`);const p=[];let v=0;for(let A=0;A<$i;++A){const C=A/x,y=Math.exp(-C*C/2);p.push(y),A===0?v+=y:A<m&&(v+=2*y)}for(let A=0;A<p.length;A++)p[A]=p[A]/v;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:M}=this;u.dTheta.value=g,u.mipInt.value=M-n;const _=this._sizeLods[r],S=3*_*(r>M-Cr?r-M+Cr:0),w=4*(this._cubeSize-_);co(e,S,w,3*_,2*_),c.setRenderTarget(e),c.render(f,Ma)}}function hg(i){const t=[],e=[],n=[];let r=i;const s=i-Cr+1+uu.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);e.push(a);let c=1/a;o>i-Cr?c=uu[o-i+Cr-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*d),M=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let w=0;w<d;w++){const A=w%3*2/3-1,C=w>2?0:-1,y=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];v.set(y,x*g*w),M.set(u,m*g*w);const b=[w,w,w,w,w,w];_.set(b,p*g*w)}const S=new we;S.setAttribute("position",new Je(v,x)),S.setAttribute("uv",new Je(M,m)),S.setAttribute("faceIndex",new Je(_,p)),t.push(S),r>Cr&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function pu(i,t,e){const n=new Li(i,t,e);return n.texture.mapping=Io,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function co(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function fg(i,t,e){const n=new Float32Array($i),r=new I(0,1,0);return new Ln({name:"SphericalGaussianBlur",defines:{n:$i,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:tl(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function mu(){return new Ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tl(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function gu(){return new Ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function tl(){return`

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
	`}function dg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===$a||c===Ya,h=c===Or||c===Br;if(l||h){let f=t.get(a);const u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new du(i)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&r(d)?(e===null&&(e=new du(i)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function pg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const r=e(n);return r===null&&Ar("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function mg(i,t,e,n){const r={},s=new WeakMap;function o(f){const u=f.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete r[u.id];const d=s.get(u);d&&(t.remove(d),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return r[u.id]===!0||(u.addEventListener("dispose",o),r[u.id]=!0,e.memory.geometries++),u}function c(f){const u=f.attributes;for(const d in u)t.update(u[d],i.ARRAY_BUFFER)}function l(f){const u=[],d=f.index,g=f.attributes.position;let x=0;if(d!==null){const v=d.array;x=d.version;for(let M=0,_=v.length;M<_;M+=3){const S=v[M+0],w=v[M+1],A=v[M+2];u.push(S,w,w,A,A,S)}}else if(g!==void 0){const v=g.array;x=g.version;for(let M=0,_=v.length/3-1;M<_;M+=3){const S=M+0,w=M+1,A=M+2;u.push(S,w,w,A,A,S)}}else return;const m=new(oh(u)?hh:uh)(u,1);m.version=x;const p=s.get(f);p&&t.remove(p),s.set(f,m)}function h(f){const u=s.get(f);if(u){const d=f.index;d!==null&&u.version<d.version&&l(f)}else l(f);return s.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function gg(i,t,e){let n;function r(u){n=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function c(u,d){i.drawElements(n,d,s,u*o),e.update(d,n,1)}function l(u,d,g){g!==0&&(i.drawElementsInstanced(n,d,s,u*o,g),e.update(d,n,g))}function h(u,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,u,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function f(u,d,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)l(u[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,s,u,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=d[v]*x[v];e.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function xg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function _g(i,t,e){const n=new WeakMap,r=new fe;function s(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==f){let y=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",y)};u!==void 0&&u.texture.dispose();const d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let M=0;d===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let _=a.attributes.position.count*M,S=1;_>t.maxTextureSize&&(S=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const w=new Float32Array(_*S*4*f),A=new ch(w,_,S,f);A.type=$n,A.needsUpdate=!0;const C=M*4;for(let b=0;b<f;b++){const P=m[b],N=p[b],B=v[b],G=_*S*4*b;for(let H=0;H<P.count;H++){const U=H*C;d===!0&&(r.fromBufferAttribute(P,H),w[G+U+0]=r.x,w[G+U+1]=r.y,w[G+U+2]=r.z,w[G+U+3]=0),g===!0&&(r.fromBufferAttribute(N,H),w[G+U+4]=r.x,w[G+U+5]=r.y,w[G+U+6]=r.z,w[G+U+7]=0),x===!0&&(r.fromBufferAttribute(B,H),w[G+U+8]=r.x,w[G+U+9]=r.y,w[G+U+10]=r.z,w[G+U+11]=B.itemSize===4?r.w:1)}}u={count:f,texture:A,size:new Et(_,S)},n.set(a,u),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];const g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:s}}function vg(i,t,e,n){let r=new WeakMap;function s(c){const l=n.render.frame,h=c.geometry,f=t.get(c,h);if(r.get(f)!==l&&(t.update(f),r.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;r.get(u)!==l&&(u.update(),r.set(u,l))}return f}function o(){r=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}const Ch=new Ze,xu=new Zc(1,1),Ph=new ch,Lh=new Cd,Ih=new ph,_u=[],vu=[],Mu=new Float32Array(16),yu=new Float32Array(9),bu=new Float32Array(4);function jr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const r=t*e;let s=_u[r];if(s===void 0&&(s=new Float32Array(r),_u[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Oe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function No(i,t){let e=vu[t];e===void 0&&(e=new Int32Array(t),vu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Mg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function yg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2fv(this.addr,t),Oe(e,t)}}function bg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;i.uniform3fv(this.addr,t),Oe(e,t)}}function Sg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4fv(this.addr,t),Oe(e,t)}}function Eg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(ze(e,n))return;bu.set(n),i.uniformMatrix2fv(this.addr,!1,bu),Oe(e,n)}}function wg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(ze(e,n))return;yu.set(n),i.uniformMatrix3fv(this.addr,!1,yu),Oe(e,n)}}function Tg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(ze(e,n))return;Mu.set(n),i.uniformMatrix4fv(this.addr,!1,Mu),Oe(e,n)}}function Ag(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Rg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2iv(this.addr,t),Oe(e,t)}}function Cg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3iv(this.addr,t),Oe(e,t)}}function Pg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4iv(this.addr,t),Oe(e,t)}}function Lg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ig(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2uiv(this.addr,t),Oe(e,t)}}function Dg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3uiv(this.addr,t),Oe(e,t)}}function Ug(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4uiv(this.addr,t),Oe(e,t)}}function Ng(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(xu.compareFunction=$c,s=xu):s=Ch,e.setTexture2D(t||s,r)}function Fg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||Lh,r)}function zg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||Ih,r)}function Og(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||Ph,r)}function Bg(i){switch(i){case 5126:return Mg;case 35664:return yg;case 35665:return bg;case 35666:return Sg;case 35674:return Eg;case 35675:return wg;case 35676:return Tg;case 5124:case 35670:return Ag;case 35667:case 35671:return Rg;case 35668:case 35672:return Cg;case 35669:case 35673:return Pg;case 5125:return Lg;case 36294:return Ig;case 36295:return Dg;case 36296:return Ug;case 35678:case 36198:case 36298:case 36306:case 35682:return Ng;case 35679:case 36299:case 36307:return Fg;case 35680:case 36300:case 36308:case 36293:return zg;case 36289:case 36303:case 36311:case 36292:return Og}}function kg(i,t){i.uniform1fv(this.addr,t)}function Hg(i,t){const e=jr(t,this.size,2);i.uniform2fv(this.addr,e)}function Gg(i,t){const e=jr(t,this.size,3);i.uniform3fv(this.addr,e)}function Vg(i,t){const e=jr(t,this.size,4);i.uniform4fv(this.addr,e)}function Wg(i,t){const e=jr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Xg(i,t){const e=jr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function $g(i,t){const e=jr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Yg(i,t){i.uniform1iv(this.addr,t)}function qg(i,t){i.uniform2iv(this.addr,t)}function jg(i,t){i.uniform3iv(this.addr,t)}function Zg(i,t){i.uniform4iv(this.addr,t)}function Jg(i,t){i.uniform1uiv(this.addr,t)}function Kg(i,t){i.uniform2uiv(this.addr,t)}function Qg(i,t){i.uniform3uiv(this.addr,t)}function tx(i,t){i.uniform4uiv(this.addr,t)}function ex(i,t,e){const n=this.cache,r=t.length,s=No(e,r);ze(n,s)||(i.uniform1iv(this.addr,s),Oe(n,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||Ch,s[o])}function nx(i,t,e){const n=this.cache,r=t.length,s=No(e,r);ze(n,s)||(i.uniform1iv(this.addr,s),Oe(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||Lh,s[o])}function ix(i,t,e){const n=this.cache,r=t.length,s=No(e,r);ze(n,s)||(i.uniform1iv(this.addr,s),Oe(n,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||Ih,s[o])}function rx(i,t,e){const n=this.cache,r=t.length,s=No(e,r);ze(n,s)||(i.uniform1iv(this.addr,s),Oe(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||Ph,s[o])}function sx(i){switch(i){case 5126:return kg;case 35664:return Hg;case 35665:return Gg;case 35666:return Vg;case 35674:return Wg;case 35675:return Xg;case 35676:return $g;case 5124:case 35670:return Yg;case 35667:case 35671:return qg;case 35668:case 35672:return jg;case 35669:case 35673:return Zg;case 5125:return Jg;case 36294:return Kg;case 36295:return Qg;case 36296:return tx;case 35678:case 36198:case 36298:case 36306:case 35682:return ex;case 35679:case 36299:case 36307:return nx;case 35680:case 36300:case 36308:case 36293:return ix;case 36289:case 36303:case 36311:case 36292:return rx}}class ox{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Bg(e.type)}}class ax{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sx(e.type)}}class cx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(t,e[a.id],n)}}}const wa=/(\w+)(\])?(\[|\.)?/g;function Su(i,t){i.seq.push(t),i.map[t.id]=t}function lx(i,t,e){const n=i.name,r=n.length;for(wa.lastIndex=0;;){const s=wa.exec(n),o=wa.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Su(e,l===void 0?new ox(a,i,t):new ax(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new cx(a),Su(e,f)),e=f}}}class xo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);lx(s,o,this)}}setValue(t,e,n,r){const s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){const r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){const a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,r)}}static seqWithValue(t,e){const n=[];for(let r=0,s=t.length;r!==s;++r){const o=t[r];o.id in e&&n.push(o)}return n}}function Eu(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const ux=37297;let hx=0;function fx(i,t){const e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const wu=new Gt;function dx(i){ie._getMatrix(wu,ie.workingColorSpace,i);const t=`mat3( ${wu.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(i)){case Mo:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Tu(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=i.getShaderInfoLog(t).trim();if(n&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+fx(i.getShaderSource(t),o)}else return r}function px(i,t){const e=dx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function mx(i,t){let e;switch(t){case kf:e="Linear";break;case Hf:e="Reinhard";break;case Gf:e="Cineon";break;case ju:e="ACESFilmic";break;case Wf:e="AgX";break;case Xf:e="Neutral";break;case Vf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const lo=new I;function gx(){ie.getLuminanceCoefficients(lo);const i=lo.x.toFixed(4),t=lo.y.toFixed(4),e=lo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hs).join(`
`)}function _x(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function vx(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(t,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function hs(i){return i!==""}function Au(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ru(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Mx=/^[ \t]*#include +<([\w\d./]+)>/gm;function wc(i){return i.replace(Mx,bx)}const yx=new Map;function bx(i,t){let e=Ht[t];if(e===void 0){const n=yx.get(t);if(n!==void 0)e=Ht[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return wc(e)}const Sx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cu(i){return i.replace(Sx,Ex)}function Ex(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Pu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function wx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Yu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===qu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ei&&(t="SHADOWMAP_TYPE_VSM"),t}function Tx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Or:case Br:t="ENVMAP_TYPE_CUBE";break;case Io:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ax(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Br:t="ENVMAP_MODE_REFRACTION";break}return t}function Rx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case zc:t="ENVMAP_BLENDING_MULTIPLY";break;case Of:t="ENVMAP_BLENDING_MIX";break;case Bf:t="ENVMAP_BLENDING_ADD";break}return t}function Cx(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Px(i,t,e,n){const r=i.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=wx(e),l=Tx(e),h=Ax(e),f=Rx(e),u=Cx(e),d=xx(e),g=_x(s),x=r.createProgram();let m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(hs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(hs).join(`
`),p.length>0&&(p+=`
`)):(m=[Pu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hs).join(`
`),p=[Pu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ri?"#define TONE_MAPPING":"",e.toneMapping!==Ri?Ht.tonemapping_pars_fragment:"",e.toneMapping!==Ri?mx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,px("linearToOutputTexel",e.outputColorSpace),gx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(hs).join(`
`)),o=wc(o),o=Au(o,e),o=Ru(o,e),a=wc(a),a=Au(a,e),a=Ru(a,e),o=Cu(o),a=Cu(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Al?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Al?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=v+m+o,_=v+p+a,S=Eu(r,r.VERTEX_SHADER,M),w=Eu(r,r.FRAGMENT_SHADER,_);r.attachShader(x,S),r.attachShader(x,w),e.index0AttributeName!==void 0?r.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function A(P){if(i.debug.checkShaderErrors){const N=r.getProgramInfoLog(x).trim(),B=r.getShaderInfoLog(S).trim(),G=r.getShaderInfoLog(w).trim();let H=!0,U=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,S,w);else{const Z=Tu(r,S,"vertex"),W=Tu(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+N+`
`+Z+`
`+W)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(B===""||G==="")&&(U=!1);U&&(P.diagnostics={runnable:H,programLog:N,vertexShader:{log:B,prefix:m},fragmentShader:{log:G,prefix:p}})}r.deleteShader(S),r.deleteShader(w),C=new xo(r,x),y=vx(r,x)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(x,ux)),b},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=w,this}let Lx=0;class Ix{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Dx(t),e.set(t,n)),n}}class Dx{constructor(t){this.id=Lx++,this.code=t,this.usedTimes=0}}function Ux(i,t,e,n,r,s,o){const a=new qc,c=new Ix,l=new Set,h=[],f=r.logarithmicDepthBuffer,u=r.vertexTextures;let d=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,b,P,N,B){const G=N.fog,H=B.geometry,U=y.isMeshStandardMaterial?N.environment:null,Z=(y.isMeshStandardMaterial?e:t).get(y.envMap||U),W=Z&&Z.mapping===Io?Z.image.height:null,rt=g[y.type];y.precision!==null&&(d=r.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));const ct=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ht=ct!==void 0?ct.length:0;let J=0;H.morphAttributes.position!==void 0&&(J=1),H.morphAttributes.normal!==void 0&&(J=2),H.morphAttributes.color!==void 0&&(J=3);let wt,Y,K,O;if(rt){const le=Wn[rt];wt=le.vertexShader,Y=le.fragmentShader}else wt=y.vertexShader,Y=y.fragmentShader,c.update(y),K=c.getVertexShaderID(y),O=c.getFragmentShaderID(y);const q=i.getRenderTarget(),lt=i.state.buffers.depth.getReversed(),mt=B.isInstancedMesh===!0,zt=B.isBatchedMesh===!0,nt=!!y.map,dt=!!y.matcap,It=!!Z,L=!!y.aoMap,re=!!y.lightMap,bt=!!y.bumpMap,at=!!y.normalMap,ft=!!y.displacementMap,Vt=!!y.emissiveMap,Ct=!!y.metalnessMap,R=!!y.roughnessMap,E=y.anisotropy>0,V=y.clearcoat>0,tt=y.dispersion>0,it=y.iridescence>0,Q=y.sheen>0,vt=y.transmission>0,ut=E&&!!y.anisotropyMap,yt=V&&!!y.clearcoatMap,jt=V&&!!y.clearcoatNormalMap,ot=V&&!!y.clearcoatRoughnessMap,Tt=it&&!!y.iridescenceMap,Nt=it&&!!y.iridescenceThicknessMap,Ot=Q&&!!y.sheenColorMap,At=Q&&!!y.sheenRoughnessMap,Jt=!!y.specularMap,Xt=!!y.specularColorMap,ge=!!y.specularIntensityMap,F=vt&&!!y.transmissionMap,gt=vt&&!!y.thicknessMap,j=!!y.gradientMap,et=!!y.alphaMap,Mt=y.alphaTest>0,_t=!!y.alphaHash,Wt=!!y.extensions;let Te=Ri;y.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Te=i.toneMapping);const $e={shaderID:rt,shaderType:y.type,shaderName:y.name,vertexShader:wt,fragmentShader:Y,defines:y.defines,customVertexShaderID:K,customFragmentShaderID:O,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:zt,batchingColor:zt&&B._colorsTexture!==null,instancing:mt,instancingColor:mt&&B.instanceColor!==null,instancingMorph:mt&&B.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:q===null?i.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Gr,alphaToCoverage:!!y.alphaToCoverage,map:nt,matcap:dt,envMap:It,envMapMode:It&&Z.mapping,envMapCubeUVHeight:W,aoMap:L,lightMap:re,bumpMap:bt,normalMap:at,displacementMap:u&&ft,emissiveMap:Vt,normalMapObjectSpace:at&&y.normalMapType===jf,normalMapTangentSpace:at&&y.normalMapType===Xc,metalnessMap:Ct,roughnessMap:R,anisotropy:E,anisotropyMap:ut,clearcoat:V,clearcoatMap:yt,clearcoatNormalMap:jt,clearcoatRoughnessMap:ot,dispersion:tt,iridescence:it,iridescenceMap:Tt,iridescenceThicknessMap:Nt,sheen:Q,sheenColorMap:Ot,sheenRoughnessMap:At,specularMap:Jt,specularColorMap:Xt,specularIntensityMap:ge,transmission:vt,transmissionMap:F,thicknessMap:gt,gradientMap:j,opaque:y.transparent===!1&&y.blending===Dr&&y.alphaToCoverage===!1,alphaMap:et,alphaTest:Mt,alphaHash:_t,combine:y.combine,mapUv:nt&&x(y.map.channel),aoMapUv:L&&x(y.aoMap.channel),lightMapUv:re&&x(y.lightMap.channel),bumpMapUv:bt&&x(y.bumpMap.channel),normalMapUv:at&&x(y.normalMap.channel),displacementMapUv:ft&&x(y.displacementMap.channel),emissiveMapUv:Vt&&x(y.emissiveMap.channel),metalnessMapUv:Ct&&x(y.metalnessMap.channel),roughnessMapUv:R&&x(y.roughnessMap.channel),anisotropyMapUv:ut&&x(y.anisotropyMap.channel),clearcoatMapUv:yt&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:jt&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:At&&x(y.sheenRoughnessMap.channel),specularMapUv:Jt&&x(y.specularMap.channel),specularColorMapUv:Xt&&x(y.specularColorMap.channel),specularIntensityMapUv:ge&&x(y.specularIntensityMap.channel),transmissionMapUv:F&&x(y.transmissionMap.channel),thicknessMapUv:gt&&x(y.thicknessMap.channel),alphaMapUv:et&&x(y.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(at||E),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!H.attributes.uv&&(nt||et),fog:!!G,useFog:y.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:lt,skinning:B.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:J,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Te,decodeVideoTexture:nt&&y.map.isVideoTexture===!0&&ie.getTransfer(y.map.colorSpace)===he,decodeVideoTextureEmissive:Vt&&y.emissiveMap.isVideoTexture===!0&&ie.getTransfer(y.emissiveMap.colorSpace)===he,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===sn,flipSided:y.side===cn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Wt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&y.extensions.multiDraw===!0||zt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return $e.vertexUv1s=l.has(1),$e.vertexUv2s=l.has(2),$e.vertexUv3s=l.has(3),l.clear(),$e}function p(y){const b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(const P in y.defines)b.push(P),b.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(v(b,y),M(b,y),b.push(i.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function v(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapCubeUVHeight),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.morphAttributeCount),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function M(y,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),y.push(a.mask)}function _(y){const b=g[y.type];let P;if(b){const N=Wn[b];P=Hd.clone(N.uniforms)}else P=y.uniforms;return P}function S(y,b){let P;for(let N=0,B=h.length;N<B;N++){const G=h[N];if(G.cacheKey===b){P=G,++P.usedTimes;break}}return P===void 0&&(P=new Px(i,b,y,s),h.push(P)),P}function w(y){if(--y.usedTimes===0){const b=h.indexOf(y);h[b]=h[h.length-1],h.pop(),y.destroy()}}function A(y){c.remove(y)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:S,releaseProgram:w,releaseShaderCache:A,programs:h,dispose:C}}function Nx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function Fx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Lu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Iu(){const i=[];let t=0;const e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(f,u,d,g,x,m){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},i[t]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=x,p.group=m),t++,p}function a(f,u,d,g,x,m){const p=o(f,u,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?r.push(p):e.push(p)}function c(f,u,d,g,x,m){const p=o(f,u,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?r.unshift(p):e.unshift(p)}function l(f,u){e.length>1&&e.sort(f||Fx),n.length>1&&n.sort(u||Lu),r.length>1&&r.sort(u||Lu)}function h(){for(let f=t,u=i.length;f<u;f++){const d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:h,sort:l}}function zx(){let i=new WeakMap;function t(n,r){const s=i.get(n);let o;return s===void 0?(o=new Iu,i.set(n,[o])):r>=s.length?(o=new Iu,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ox(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Lt};break;case"SpotLight":e={position:new I,direction:new I,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function Bx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let kx=0;function Hx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Gx(i){const t=new Ox,e=Bx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);const r=new I,s=new $t,o=new $t;function a(l){let h=0,f=0,u=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,v=0,M=0,_=0,S=0,w=0,A=0;l.sort(Hx);for(let y=0,b=l.length;y<b;y++){const P=l[y],N=P.color,B=P.intensity,G=P.distance,H=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=N.r*B,f+=N.g*B,u+=N.b*B;else if(P.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(P.sh.coefficients[U],B);A++}else if(P.isDirectionalLight){const U=t.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Z=P.shadow,W=e.get(P);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,n.directionalShadow[d]=W,n.directionalShadowMap[d]=H,n.directionalShadowMatrix[d]=P.shadow.matrix,v++}n.directional[d]=U,d++}else if(P.isSpotLight){const U=t.get(P);U.position.setFromMatrixPosition(P.matrixWorld),U.color.copy(N).multiplyScalar(B),U.distance=G,U.coneCos=Math.cos(P.angle),U.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),U.decay=P.decay,n.spot[x]=U;const Z=P.shadow;if(P.map&&(n.spotLightMap[S]=P.map,S++,Z.updateMatrices(P),P.castShadow&&w++),n.spotLightMatrix[x]=Z.matrix,P.castShadow){const W=e.get(P);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,n.spotShadow[x]=W,n.spotShadowMap[x]=H,_++}x++}else if(P.isRectAreaLight){const U=t.get(P);U.color.copy(N).multiplyScalar(B),U.halfWidth.set(P.width*.5,0,0),U.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=U,m++}else if(P.isPointLight){const U=t.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity),U.distance=P.distance,U.decay=P.decay,P.castShadow){const Z=P.shadow,W=e.get(P);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,W.shadowCameraNear=Z.camera.near,W.shadowCameraFar=Z.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=P.shadow.matrix,M++}n.point[g]=U,g++}else if(P.isHemisphereLight){const U=t.get(P);U.skyColor.copy(P.color).multiplyScalar(B),U.groundColor.copy(P.groundColor).multiplyScalar(B),n.hemi[p]=U,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pt.LTC_FLOAT_1,n.rectAreaLTC2=pt.LTC_FLOAT_2):(n.rectAreaLTC1=pt.LTC_HALF_1,n.rectAreaLTC2=pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;const C=n.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==v||C.numPointShadows!==M||C.numSpotShadows!==_||C.numSpotMaps!==S||C.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+S-w,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=A,C.directionalLength=d,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=v,C.numPointShadows=M,C.numSpotShadows=_,C.numSpotMaps=S,C.numLightProbes=A,n.version=kx++)}function c(l,h){let f=0,u=0,d=0,g=0,x=0;const m=h.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){const M=l[p];if(M.isDirectionalLight){const _=n.directional[f];_.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),f++}else if(M.isSpotLight){const _=n.spot[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),d++}else if(M.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),o.identity(),s.copy(M.matrixWorld),s.premultiply(m),o.extractRotation(s),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){const _=n.point[u];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),u++}else if(M.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function Du(i){const t=new Gx(i),e=[],n=[];function r(h){l.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function Vx(i){let t=new WeakMap;function e(r,s=0){const o=t.get(r);let a;return o===void 0?(a=new Du(i),t.set(r,[a])):s>=o.length?(a=new Du(i),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Wx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xx=`uniform sampler2D shadow_pass;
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
}`;function $x(i,t,e){let n=new Uo;const r=new Et,s=new Et,o=new fe,a=new gp({depthPacking:qf}),c=new xp,l={},h=e.maxTextureSize,f={[Pi]:cn,[cn]:Pi,[sn]:sn},u=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:Wx,fragmentShader:Xx}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const g=new we;g.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Pt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yu;let p=this.type;this.render=function(w,A,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const y=i.getRenderTarget(),b=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Ai),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const B=p!==ei&&this.type===ei,G=p===ei&&this.type!==ei;for(let H=0,U=w.length;H<U;H++){const Z=w[H],W=Z.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);const rt=W.getFrameExtents();if(r.multiply(rt),s.copy(W.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/rt.x),r.x=s.x*rt.x,W.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/rt.y),r.y=s.y*rt.y,W.mapSize.y=s.y)),W.map===null||B===!0||G===!0){const ht=this.type!==ei?{minFilter:ln,magFilter:ln}:{};W.map!==null&&W.map.dispose(),W.map=new Li(r.x,r.y,ht),W.map.texture.name=Z.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();const ct=W.getViewportCount();for(let ht=0;ht<ct;ht++){const J=W.getViewport(ht);o.set(s.x*J.x,s.y*J.y,s.x*J.z,s.y*J.w),N.viewport(o),W.updateMatrices(Z,ht),n=W.getFrustum(),_(A,C,W.camera,Z,this.type)}W.isPointLightShadow!==!0&&this.type===ei&&v(W,C),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(y,b,P)};function v(w,A){const C=t.update(x);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Li(r.x,r.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(A,null,C,u,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(A,null,C,d,x,null)}function M(w,A,C,y){let b=null;const P=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)b=P;else if(b=C.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const N=b.uuid,B=A.uuid;let G=l[N];G===void 0&&(G={},l[N]=G);let H=G[B];H===void 0&&(H=b.clone(),G[B]=H,A.addEventListener("dispose",S)),b=H}if(b.visible=A.visible,b.wireframe=A.wireframe,y===ei?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:f[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,C.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const N=i.properties.get(b);N.light=C}return b}function _(w,A,C,y,b){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===ei)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);const B=t.update(w),G=w.material;if(Array.isArray(G)){const H=B.groups;for(let U=0,Z=H.length;U<Z;U++){const W=H[U],rt=G[W.materialIndex];if(rt&&rt.visible){const ct=M(w,rt,y,b);w.onBeforeShadow(i,w,A,C,B,ct,W),i.renderBufferDirect(C,null,B,ct,w,W),w.onAfterShadow(i,w,A,C,B,ct,W)}}}else if(G.visible){const H=M(w,G,y,b);w.onBeforeShadow(i,w,A,C,B,H,null),i.renderBufferDirect(C,null,B,H,w,null),w.onAfterShadow(i,w,A,C,B,H,null)}}const N=w.children;for(let B=0,G=N.length;B<G;B++)_(N[B],A,C,y,b)}function S(w){w.target.removeEventListener("dispose",S);for(const C in l){const y=l[C],b=w.target.uuid;b in y&&(y[b].dispose(),delete y[b])}}}const Yx={[Ba]:ka,[Ha]:Wa,[Ga]:Xa,[zr]:Va,[ka]:Ba,[Wa]:Ha,[Xa]:Ga,[Va]:zr};function qx(i,t){function e(){let F=!1;const gt=new fe;let j=null;const et=new fe(0,0,0,0);return{setMask:function(Mt){j!==Mt&&!F&&(i.colorMask(Mt,Mt,Mt,Mt),j=Mt)},setLocked:function(Mt){F=Mt},setClear:function(Mt,_t,Wt,Te,$e){$e===!0&&(Mt*=Te,_t*=Te,Wt*=Te),gt.set(Mt,_t,Wt,Te),et.equals(gt)===!1&&(i.clearColor(Mt,_t,Wt,Te),et.copy(gt))},reset:function(){F=!1,j=null,et.set(-1,0,0,0)}}}function n(){let F=!1,gt=!1,j=null,et=null,Mt=null;return{setReversed:function(_t){if(gt!==_t){const Wt=t.get("EXT_clip_control");gt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT);const Te=Mt;Mt=null,this.setClear(Te)}gt=_t},getReversed:function(){return gt},setTest:function(_t){_t?q(i.DEPTH_TEST):lt(i.DEPTH_TEST)},setMask:function(_t){j!==_t&&!F&&(i.depthMask(_t),j=_t)},setFunc:function(_t){if(gt&&(_t=Yx[_t]),et!==_t){switch(_t){case Ba:i.depthFunc(i.NEVER);break;case ka:i.depthFunc(i.ALWAYS);break;case Ha:i.depthFunc(i.LESS);break;case zr:i.depthFunc(i.LEQUAL);break;case Ga:i.depthFunc(i.EQUAL);break;case Va:i.depthFunc(i.GEQUAL);break;case Wa:i.depthFunc(i.GREATER);break;case Xa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}et=_t}},setLocked:function(_t){F=_t},setClear:function(_t){Mt!==_t&&(gt&&(_t=1-_t),i.clearDepth(_t),Mt=_t)},reset:function(){F=!1,j=null,et=null,Mt=null,gt=!1}}}function r(){let F=!1,gt=null,j=null,et=null,Mt=null,_t=null,Wt=null,Te=null,$e=null;return{setTest:function(le){F||(le?q(i.STENCIL_TEST):lt(i.STENCIL_TEST))},setMask:function(le){gt!==le&&!F&&(i.stencilMask(le),gt=le)},setFunc:function(le,Dn,jn){(j!==le||et!==Dn||Mt!==jn)&&(i.stencilFunc(le,Dn,jn),j=le,et=Dn,Mt=jn)},setOp:function(le,Dn,jn){(_t!==le||Wt!==Dn||Te!==jn)&&(i.stencilOp(le,Dn,jn),_t=le,Wt=Dn,Te=jn)},setLocked:function(le){F=le},setClear:function(le){$e!==le&&(i.clearStencil(le),$e=le)},reset:function(){F=!1,gt=null,j=null,et=null,Mt=null,_t=null,Wt=null,Te=null,$e=null}}}const s=new e,o=new n,a=new r,c=new WeakMap,l=new WeakMap;let h={},f={},u=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,M=null,_=null,S=null,w=null,A=new Lt(0,0,0),C=0,y=!1,b=null,P=null,N=null,B=null,G=null;const H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,Z=0;const W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(W)[1]),U=Z>=1):W.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),U=Z>=2);let rt=null,ct={};const ht=i.getParameter(i.SCISSOR_BOX),J=i.getParameter(i.VIEWPORT),wt=new fe().fromArray(ht),Y=new fe().fromArray(J);function K(F,gt,j,et){const Mt=new Uint8Array(4),_t=i.createTexture();i.bindTexture(F,_t),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Wt=0;Wt<j;Wt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(gt,0,i.RGBA,1,1,et,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(gt+Wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return _t}const O={};O[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),O[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),O[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),O[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(i.DEPTH_TEST),o.setFunc(zr),bt(!1),at(Sl),q(i.CULL_FACE),L(Ai);function q(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function lt(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function mt(F,gt){return f[F]!==gt?(i.bindFramebuffer(F,gt),f[F]=gt,F===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=gt),F===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=gt),!0):!1}function zt(F,gt){let j=d,et=!1;if(F){j=u.get(gt),j===void 0&&(j=[],u.set(gt,j));const Mt=F.textures;if(j.length!==Mt.length||j[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,Wt=Mt.length;_t<Wt;_t++)j[_t]=i.COLOR_ATTACHMENT0+_t;j.length=Mt.length,et=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,et=!0);et&&i.drawBuffers(j)}function nt(F){return g!==F?(i.useProgram(F),g=F,!0):!1}const dt={[Xi]:i.FUNC_ADD,[yf]:i.FUNC_SUBTRACT,[bf]:i.FUNC_REVERSE_SUBTRACT};dt[Sf]=i.MIN,dt[Ef]=i.MAX;const It={[wf]:i.ZERO,[Tf]:i.ONE,[Af]:i.SRC_COLOR,[za]:i.SRC_ALPHA,[Df]:i.SRC_ALPHA_SATURATE,[Lf]:i.DST_COLOR,[Cf]:i.DST_ALPHA,[Rf]:i.ONE_MINUS_SRC_COLOR,[Oa]:i.ONE_MINUS_SRC_ALPHA,[If]:i.ONE_MINUS_DST_COLOR,[Pf]:i.ONE_MINUS_DST_ALPHA,[Uf]:i.CONSTANT_COLOR,[Nf]:i.ONE_MINUS_CONSTANT_COLOR,[Ff]:i.CONSTANT_ALPHA,[zf]:i.ONE_MINUS_CONSTANT_ALPHA};function L(F,gt,j,et,Mt,_t,Wt,Te,$e,le){if(F===Ai){x===!0&&(lt(i.BLEND),x=!1);return}if(x===!1&&(q(i.BLEND),x=!0),F!==Mf){if(F!==m||le!==y){if((p!==Xi||_!==Xi)&&(i.blendEquation(i.FUNC_ADD),p=Xi,_=Xi),le)switch(F){case Dr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fa:i.blendFunc(i.ONE,i.ONE);break;case El:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Dr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fa:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case El:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}v=null,M=null,S=null,w=null,A.set(0,0,0),C=0,m=F,y=le}return}Mt=Mt||gt,_t=_t||j,Wt=Wt||et,(gt!==p||Mt!==_)&&(i.blendEquationSeparate(dt[gt],dt[Mt]),p=gt,_=Mt),(j!==v||et!==M||_t!==S||Wt!==w)&&(i.blendFuncSeparate(It[j],It[et],It[_t],It[Wt]),v=j,M=et,S=_t,w=Wt),(Te.equals(A)===!1||$e!==C)&&(i.blendColor(Te.r,Te.g,Te.b,$e),A.copy(Te),C=$e),m=F,y=!1}function re(F,gt){F.side===sn?lt(i.CULL_FACE):q(i.CULL_FACE);let j=F.side===cn;gt&&(j=!j),bt(j),F.blending===Dr&&F.transparent===!1?L(Ai):L(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);const et=F.stencilWrite;a.setTest(et),et&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Vt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function bt(F){b!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),b=F)}function at(F){F!==_f?(q(i.CULL_FACE),F!==P&&(F===Sl?i.cullFace(i.BACK):F===vf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):lt(i.CULL_FACE),P=F}function ft(F){F!==N&&(U&&i.lineWidth(F),N=F)}function Vt(F,gt,j){F?(q(i.POLYGON_OFFSET_FILL),(B!==gt||G!==j)&&(i.polygonOffset(gt,j),B=gt,G=j)):lt(i.POLYGON_OFFSET_FILL)}function Ct(F){F?q(i.SCISSOR_TEST):lt(i.SCISSOR_TEST)}function R(F){F===void 0&&(F=i.TEXTURE0+H-1),rt!==F&&(i.activeTexture(F),rt=F)}function E(F,gt,j){j===void 0&&(rt===null?j=i.TEXTURE0+H-1:j=rt);let et=ct[j];et===void 0&&(et={type:void 0,texture:void 0},ct[j]=et),(et.type!==F||et.texture!==gt)&&(rt!==j&&(i.activeTexture(j),rt=j),i.bindTexture(F,gt||O[F]),et.type=F,et.texture=gt)}function V(){const F=ct[rt];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function tt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function it(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Q(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function vt(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ut(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function yt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function jt(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ot(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Tt(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Nt(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ot(F){wt.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),wt.copy(F))}function At(F){Y.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Y.copy(F))}function Jt(F,gt){let j=l.get(gt);j===void 0&&(j=new WeakMap,l.set(gt,j));let et=j.get(F);et===void 0&&(et=i.getUniformBlockIndex(gt,F.name),j.set(F,et))}function Xt(F,gt){const et=l.get(gt).get(F);c.get(gt)!==et&&(i.uniformBlockBinding(gt,et,F.__bindingPointIndex),c.set(gt,et))}function ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},rt=null,ct={},f={},u=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,M=null,_=null,S=null,w=null,A=new Lt(0,0,0),C=0,y=!1,b=null,P=null,N=null,B=null,G=null,wt.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:q,disable:lt,bindFramebuffer:mt,drawBuffers:zt,useProgram:nt,setBlending:L,setMaterial:re,setFlipSided:bt,setCullFace:at,setLineWidth:ft,setPolygonOffset:Vt,setScissorTest:Ct,activeTexture:R,bindTexture:E,unbindTexture:V,compressedTexImage2D:tt,compressedTexImage3D:it,texImage2D:Tt,texImage3D:Nt,updateUBOMapping:Jt,uniformBlockBinding:Xt,texStorage2D:jt,texStorage3D:ot,texSubImage2D:Q,texSubImage3D:vt,compressedTexSubImage2D:ut,compressedTexSubImage3D:yt,scissor:Ot,viewport:At,reset:ge}}function jx(i,t,e,n,r,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Et,h=new WeakMap;let f;const u=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,E){return d?new OffscreenCanvas(R,E):bo("canvas")}function x(R,E,V){let tt=1;const it=Ct(R);if((it.width>V||it.height>V)&&(tt=V/Math.max(it.width,it.height)),tt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const Q=Math.floor(tt*it.width),vt=Math.floor(tt*it.height);f===void 0&&(f=g(Q,vt));const ut=E?g(Q,vt):f;return ut.width=Q,ut.height=vt,ut.getContext("2d").drawImage(R,0,0,Q,vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+Q+"x"+vt+")."),ut}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function v(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(R,E,V,tt,it=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Q=E;if(E===i.RED&&(V===i.FLOAT&&(Q=i.R32F),V===i.HALF_FLOAT&&(Q=i.R16F),V===i.UNSIGNED_BYTE&&(Q=i.R8)),E===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.R8UI),V===i.UNSIGNED_SHORT&&(Q=i.R16UI),V===i.UNSIGNED_INT&&(Q=i.R32UI),V===i.BYTE&&(Q=i.R8I),V===i.SHORT&&(Q=i.R16I),V===i.INT&&(Q=i.R32I)),E===i.RG&&(V===i.FLOAT&&(Q=i.RG32F),V===i.HALF_FLOAT&&(Q=i.RG16F),V===i.UNSIGNED_BYTE&&(Q=i.RG8)),E===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RG8UI),V===i.UNSIGNED_SHORT&&(Q=i.RG16UI),V===i.UNSIGNED_INT&&(Q=i.RG32UI),V===i.BYTE&&(Q=i.RG8I),V===i.SHORT&&(Q=i.RG16I),V===i.INT&&(Q=i.RG32I)),E===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),V===i.UNSIGNED_INT&&(Q=i.RGB32UI),V===i.BYTE&&(Q=i.RGB8I),V===i.SHORT&&(Q=i.RGB16I),V===i.INT&&(Q=i.RGB32I)),E===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),V===i.UNSIGNED_INT&&(Q=i.RGBA32UI),V===i.BYTE&&(Q=i.RGBA8I),V===i.SHORT&&(Q=i.RGBA16I),V===i.INT&&(Q=i.RGBA32I)),E===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),E===i.RGBA){const vt=it?Mo:ie.getTransfer(tt);V===i.FLOAT&&(Q=i.RGBA32F),V===i.HALF_FLOAT&&(Q=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Q=vt===he?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function _(R,E){let V;return R?E===null||E===Ki||E===kr?V=i.DEPTH24_STENCIL8:E===$n?V=i.DEPTH32F_STENCIL8:E===Ms&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ki||E===kr?V=i.DEPTH_COMPONENT24:E===$n?V=i.DEPTH_COMPONENT32F:E===Ms&&(V=i.DEPTH_COMPONENT16),V}function S(R,E){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==ln&&R.minFilter!==Bn?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function w(R){const E=R.target;E.removeEventListener("dispose",w),C(E),E.isVideoTexture&&h.delete(E)}function A(R){const E=R.target;E.removeEventListener("dispose",A),b(E)}function C(R){const E=n.get(R);if(E.__webglInit===void 0)return;const V=R.source,tt=u.get(V);if(tt){const it=tt[E.__cacheKey];it.usedTimes--,it.usedTimes===0&&y(R),Object.keys(tt).length===0&&u.delete(V)}n.remove(R)}function y(R){const E=n.get(R);i.deleteTexture(E.__webglTexture);const V=R.source,tt=u.get(V);delete tt[E.__cacheKey],o.memory.textures--}function b(R){const E=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(E.__webglFramebuffer[tt]))for(let it=0;it<E.__webglFramebuffer[tt].length;it++)i.deleteFramebuffer(E.__webglFramebuffer[tt][it]);else i.deleteFramebuffer(E.__webglFramebuffer[tt]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[tt])}else{if(Array.isArray(E.__webglFramebuffer))for(let tt=0;tt<E.__webglFramebuffer.length;tt++)i.deleteFramebuffer(E.__webglFramebuffer[tt]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let tt=0;tt<E.__webglColorRenderbuffer.length;tt++)E.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[tt]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const V=R.textures;for(let tt=0,it=V.length;tt<it;tt++){const Q=n.get(V[tt]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(V[tt])}n.remove(R)}let P=0;function N(){P=0}function B(){const R=P;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),P+=1,R}function G(R){const E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function H(R,E){const V=n.get(R);if(R.isVideoTexture&&ft(R),R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){const tt=R.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(V,R,E);return}}e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+E)}function U(R,E){const V=n.get(R);if(R.version>0&&V.__version!==R.version){Y(V,R,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+E)}function Z(R,E){const V=n.get(R);if(R.version>0&&V.__version!==R.version){Y(V,R,E);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+E)}function W(R,E){const V=n.get(R);if(R.version>0&&V.__version!==R.version){K(V,R,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+E)}const rt={[qa]:i.REPEAT,[qi]:i.CLAMP_TO_EDGE,[ja]:i.MIRRORED_REPEAT},ct={[ln]:i.NEAREST,[$f]:i.NEAREST_MIPMAP_NEAREST,[Us]:i.NEAREST_MIPMAP_LINEAR,[Bn]:i.LINEAR,[$o]:i.LINEAR_MIPMAP_NEAREST,[ji]:i.LINEAR_MIPMAP_LINEAR},ht={[Zf]:i.NEVER,[nd]:i.ALWAYS,[Jf]:i.LESS,[$c]:i.LEQUAL,[Kf]:i.EQUAL,[ed]:i.GEQUAL,[Qf]:i.GREATER,[td]:i.NOTEQUAL};function J(R,E){if(E.type===$n&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Bn||E.magFilter===$o||E.magFilter===Us||E.magFilter===ji||E.minFilter===Bn||E.minFilter===$o||E.minFilter===Us||E.minFilter===ji)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,rt[E.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,rt[E.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,rt[E.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ct[E.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ct[E.minFilter]),E.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,ht[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ln||E.minFilter!==Us&&E.minFilter!==ji||E.type===$n&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function wt(R,E){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",w));const tt=E.source;let it=u.get(tt);it===void 0&&(it={},u.set(tt,it));const Q=G(E);if(Q!==R.__cacheKey){it[Q]===void 0&&(it[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),it[Q].usedTimes++;const vt=it[R.__cacheKey];vt!==void 0&&(it[R.__cacheKey].usedTimes--,vt.usedTimes===0&&y(E)),R.__cacheKey=Q,R.__webglTexture=it[Q].texture}return V}function Y(R,E,V){let tt=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(tt=i.TEXTURE_3D);const it=wt(R,E),Q=E.source;e.bindTexture(tt,R.__webglTexture,i.TEXTURE0+V);const vt=n.get(Q);if(Q.version!==vt.__version||it===!0){e.activeTexture(i.TEXTURE0+V);const ut=ie.getPrimaries(ie.workingColorSpace),yt=E.colorSpace===wi?null:ie.getPrimaries(E.colorSpace),jt=E.colorSpace===wi||ut===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);let ot=x(E.image,!1,r.maxTextureSize);ot=Vt(E,ot);const Tt=s.convert(E.format,E.colorSpace),Nt=s.convert(E.type);let Ot=M(E.internalFormat,Tt,Nt,E.colorSpace,E.isVideoTexture);J(tt,E);let At;const Jt=E.mipmaps,Xt=E.isVideoTexture!==!0,ge=vt.__version===void 0||it===!0,F=Q.dataReady,gt=S(E,ot);if(E.isDepthTexture)Ot=_(E.format===Hr,E.type),ge&&(Xt?e.texStorage2D(i.TEXTURE_2D,1,Ot,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,Ot,ot.width,ot.height,0,Tt,Nt,null));else if(E.isDataTexture)if(Jt.length>0){Xt&&ge&&e.texStorage2D(i.TEXTURE_2D,gt,Ot,Jt[0].width,Jt[0].height);for(let j=0,et=Jt.length;j<et;j++)At=Jt[j],Xt?F&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,At.width,At.height,Tt,Nt,At.data):e.texImage2D(i.TEXTURE_2D,j,Ot,At.width,At.height,0,Tt,Nt,At.data);E.generateMipmaps=!1}else Xt?(ge&&e.texStorage2D(i.TEXTURE_2D,gt,Ot,ot.width,ot.height),F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot.width,ot.height,Tt,Nt,ot.data)):e.texImage2D(i.TEXTURE_2D,0,Ot,ot.width,ot.height,0,Tt,Nt,ot.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Xt&&ge&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,Ot,Jt[0].width,Jt[0].height,ot.depth);for(let j=0,et=Jt.length;j<et;j++)if(At=Jt[j],E.format!==kn)if(Tt!==null)if(Xt){if(F)if(E.layerUpdates.size>0){const Mt=lu(At.width,At.height,E.format,E.type);for(const _t of E.layerUpdates){const Wt=At.data.subarray(_t*Mt/At.data.BYTES_PER_ELEMENT,(_t+1)*Mt/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,_t,At.width,At.height,1,Tt,Wt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,At.width,At.height,ot.depth,Tt,At.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,Ot,At.width,At.height,ot.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xt?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,At.width,At.height,ot.depth,Tt,Nt,At.data):e.texImage3D(i.TEXTURE_2D_ARRAY,j,Ot,At.width,At.height,ot.depth,0,Tt,Nt,At.data)}else{Xt&&ge&&e.texStorage2D(i.TEXTURE_2D,gt,Ot,Jt[0].width,Jt[0].height);for(let j=0,et=Jt.length;j<et;j++)At=Jt[j],E.format!==kn?Tt!==null?Xt?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,At.width,At.height,Tt,At.data):e.compressedTexImage2D(i.TEXTURE_2D,j,Ot,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?F&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,At.width,At.height,Tt,Nt,At.data):e.texImage2D(i.TEXTURE_2D,j,Ot,At.width,At.height,0,Tt,Nt,At.data)}else if(E.isDataArrayTexture)if(Xt){if(ge&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,Ot,ot.width,ot.height,ot.depth),F)if(E.layerUpdates.size>0){const j=lu(ot.width,ot.height,E.format,E.type);for(const et of E.layerUpdates){const Mt=ot.data.subarray(et*j/ot.data.BYTES_PER_ELEMENT,(et+1)*j/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,ot.width,ot.height,1,Tt,Nt,Mt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,Tt,Nt,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ot,ot.width,ot.height,ot.depth,0,Tt,Nt,ot.data);else if(E.isData3DTexture)Xt?(ge&&e.texStorage3D(i.TEXTURE_3D,gt,Ot,ot.width,ot.height,ot.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,Tt,Nt,ot.data)):e.texImage3D(i.TEXTURE_3D,0,Ot,ot.width,ot.height,ot.depth,0,Tt,Nt,ot.data);else if(E.isFramebufferTexture){if(ge)if(Xt)e.texStorage2D(i.TEXTURE_2D,gt,Ot,ot.width,ot.height);else{let j=ot.width,et=ot.height;for(let Mt=0;Mt<gt;Mt++)e.texImage2D(i.TEXTURE_2D,Mt,Ot,j,et,0,Tt,Nt,null),j>>=1,et>>=1}}else if(Jt.length>0){if(Xt&&ge){const j=Ct(Jt[0]);e.texStorage2D(i.TEXTURE_2D,gt,Ot,j.width,j.height)}for(let j=0,et=Jt.length;j<et;j++)At=Jt[j],Xt?F&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,Tt,Nt,At):e.texImage2D(i.TEXTURE_2D,j,Ot,Tt,Nt,At);E.generateMipmaps=!1}else if(Xt){if(ge){const j=Ct(ot);e.texStorage2D(i.TEXTURE_2D,gt,Ot,j.width,j.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,Nt,ot)}else e.texImage2D(i.TEXTURE_2D,0,Ot,Tt,Nt,ot);m(E)&&p(tt),vt.__version=Q.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function K(R,E,V){if(E.image.length!==6)return;const tt=wt(R,E),it=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+V);const Q=n.get(it);if(it.version!==Q.__version||tt===!0){e.activeTexture(i.TEXTURE0+V);const vt=ie.getPrimaries(ie.workingColorSpace),ut=E.colorSpace===wi?null:ie.getPrimaries(E.colorSpace),yt=E.colorSpace===wi||vt===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);const jt=E.isCompressedTexture||E.image[0].isCompressedTexture,ot=E.image[0]&&E.image[0].isDataTexture,Tt=[];for(let et=0;et<6;et++)!jt&&!ot?Tt[et]=x(E.image[et],!0,r.maxCubemapSize):Tt[et]=ot?E.image[et].image:E.image[et],Tt[et]=Vt(E,Tt[et]);const Nt=Tt[0],Ot=s.convert(E.format,E.colorSpace),At=s.convert(E.type),Jt=M(E.internalFormat,Ot,At,E.colorSpace),Xt=E.isVideoTexture!==!0,ge=Q.__version===void 0||tt===!0,F=it.dataReady;let gt=S(E,Nt);J(i.TEXTURE_CUBE_MAP,E);let j;if(jt){Xt&&ge&&e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Jt,Nt.width,Nt.height);for(let et=0;et<6;et++){j=Tt[et].mipmaps;for(let Mt=0;Mt<j.length;Mt++){const _t=j[Mt];E.format!==kn?Ot!==null?Xt?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt,0,0,_t.width,_t.height,Ot,_t.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt,Jt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt,0,0,_t.width,_t.height,Ot,At,_t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt,Jt,_t.width,_t.height,0,Ot,At,_t.data)}}}else{if(j=E.mipmaps,Xt&&ge){j.length>0&&gt++;const et=Ct(Tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Jt,et.width,et.height)}for(let et=0;et<6;et++)if(ot){Xt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Tt[et].width,Tt[et].height,Ot,At,Tt[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Jt,Tt[et].width,Tt[et].height,0,Ot,At,Tt[et].data);for(let Mt=0;Mt<j.length;Mt++){const Wt=j[Mt].image[et].image;Xt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt+1,0,0,Wt.width,Wt.height,Ot,At,Wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt+1,Jt,Wt.width,Wt.height,0,Ot,At,Wt.data)}}else{Xt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Ot,At,Tt[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Jt,Ot,At,Tt[et]);for(let Mt=0;Mt<j.length;Mt++){const _t=j[Mt];Xt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt+1,0,0,Ot,At,_t.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt+1,Jt,Ot,At,_t.image[et])}}}m(E)&&p(i.TEXTURE_CUBE_MAP),Q.__version=it.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function O(R,E,V,tt,it,Q){const vt=s.convert(V.format,V.colorSpace),ut=s.convert(V.type),yt=M(V.internalFormat,vt,ut,V.colorSpace),jt=n.get(E),ot=n.get(V);if(ot.__renderTarget=E,!jt.__hasExternalTextures){const Tt=Math.max(1,E.width>>Q),Nt=Math.max(1,E.height>>Q);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,Q,yt,Tt,Nt,E.depth,0,vt,ut,null):e.texImage2D(it,Q,yt,Tt,Nt,0,vt,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),at(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,it,ot.__webglTexture,0,bt(E)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,it,ot.__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function q(R,E,V){if(i.bindRenderbuffer(i.RENDERBUFFER,R),E.depthBuffer){const tt=E.depthTexture,it=tt&&tt.isDepthTexture?tt.type:null,Q=_(E.stencilBuffer,it),vt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=bt(E);at(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut,Q,E.width,E.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,Q,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Q,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,R)}else{const tt=E.textures;for(let it=0;it<tt.length;it++){const Q=tt[it],vt=s.convert(Q.format,Q.colorSpace),ut=s.convert(Q.type),yt=M(Q.internalFormat,vt,ut,Q.colorSpace),jt=bt(E);V&&at(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,jt,yt,E.width,E.height):at(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,jt,yt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,yt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function lt(R,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const tt=n.get(E.depthTexture);tt.__renderTarget=E,(!tt.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),H(E.depthTexture,0);const it=tt.__webglTexture,Q=bt(E);if(E.depthTexture.format===Ur)at(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0);else if(E.depthTexture.format===Hr)at(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function mt(R){const E=n.get(R),V=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){const tt=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),tt){const it=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,tt.removeEventListener("dispose",it)};tt.addEventListener("dispose",it),E.__depthDisposeCallback=it}E.__boundDepthTexture=tt}if(R.depthTexture&&!E.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");lt(E.__webglFramebuffer,R)}else if(V){E.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[tt]),E.__webglDepthbuffer[tt]===void 0)E.__webglDepthbuffer[tt]=i.createRenderbuffer(),q(E.__webglDepthbuffer[tt],R,!1);else{const it=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=E.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),q(E.__webglDepthbuffer,R,!1);else{const tt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function zt(R,E,V){const tt=n.get(R);E!==void 0&&O(tt.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&mt(R)}function nt(R){const E=R.texture,V=n.get(R),tt=n.get(E);R.addEventListener("dispose",A);const it=R.textures,Q=R.isWebGLCubeRenderTarget===!0,vt=it.length>1;if(vt||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=E.version,o.memory.textures++),Q){V.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer[ut]=[];for(let yt=0;yt<E.mipmaps.length;yt++)V.__webglFramebuffer[ut][yt]=i.createFramebuffer()}else V.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer=[];for(let ut=0;ut<E.mipmaps.length;ut++)V.__webglFramebuffer[ut]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(vt)for(let ut=0,yt=it.length;ut<yt;ut++){const jt=n.get(it[ut]);jt.__webglTexture===void 0&&(jt.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&at(R)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ut=0;ut<it.length;ut++){const yt=it[ut];V.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[ut]);const jt=s.convert(yt.format,yt.colorSpace),ot=s.convert(yt.type),Tt=M(yt.internalFormat,jt,ot,yt.colorSpace,R.isXRRenderTarget===!0),Nt=bt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,Tt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,V.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),q(V.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),J(i.TEXTURE_CUBE_MAP,E);for(let ut=0;ut<6;ut++)if(E.mipmaps&&E.mipmaps.length>0)for(let yt=0;yt<E.mipmaps.length;yt++)O(V.__webglFramebuffer[ut][yt],R,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,yt);else O(V.__webglFramebuffer[ut],R,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);m(E)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(vt){for(let ut=0,yt=it.length;ut<yt;ut++){const jt=it[ut],ot=n.get(jt);e.bindTexture(i.TEXTURE_2D,ot.__webglTexture),J(i.TEXTURE_2D,jt),O(V.__webglFramebuffer,R,jt,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,0),m(jt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ut=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,tt.__webglTexture),J(ut,E),E.mipmaps&&E.mipmaps.length>0)for(let yt=0;yt<E.mipmaps.length;yt++)O(V.__webglFramebuffer[yt],R,E,i.COLOR_ATTACHMENT0,ut,yt);else O(V.__webglFramebuffer,R,E,i.COLOR_ATTACHMENT0,ut,0);m(E)&&p(ut),e.unbindTexture()}R.depthBuffer&&mt(R)}function dt(R){const E=R.textures;for(let V=0,tt=E.length;V<tt;V++){const it=E[V];if(m(it)){const Q=v(R),vt=n.get(it).__webglTexture;e.bindTexture(Q,vt),p(Q),e.unbindTexture()}}}const It=[],L=[];function re(R){if(R.samples>0){if(at(R)===!1){const E=R.textures,V=R.width,tt=R.height;let it=i.COLOR_BUFFER_BIT;const Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(R),ut=E.length>1;if(ut)for(let yt=0;yt<E.length;yt++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let yt=0;yt<E.length;yt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[yt]);const jt=n.get(E[yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,jt,0)}i.blitFramebuffer(0,0,V,tt,0,0,V,tt,it,i.NEAREST),c===!0&&(It.length=0,L.length=0,It.push(i.COLOR_ATTACHMENT0+yt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(It.push(Q),L.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,It))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let yt=0;yt<E.length;yt++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,vt.__webglColorRenderbuffer[yt]);const jt=n.get(E[yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){const E=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function bt(R){return Math.min(r.maxSamples,R.samples)}function at(R){const E=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ft(R){const E=o.render.frame;h.get(R)!==E&&(h.set(R,E),R.update())}function Vt(R,E){const V=R.colorSpace,tt=R.format,it=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==Gr&&V!==wi&&(ie.getTransfer(V)===he?(tt!==kn||it!==hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),E}function Ct(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=N,this.setTexture2D=H,this.setTexture2DArray=U,this.setTexture3D=Z,this.setTextureCube=W,this.rebindTextures=zt,this.setupRenderTarget=nt,this.updateRenderTargetMipmap=dt,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=O,this.useMultisampledRTT=at}function Zx(i,t){function e(n,r=wi){let s;const o=ie.getTransfer(r);if(n===hi)return i.UNSIGNED_BYTE;if(n===Bc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===kc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Qu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ju)return i.BYTE;if(n===Ku)return i.SHORT;if(n===Ms)return i.UNSIGNED_SHORT;if(n===Oc)return i.INT;if(n===Ki)return i.UNSIGNED_INT;if(n===$n)return i.FLOAT;if(n===ws)return i.HALF_FLOAT;if(n===th)return i.ALPHA;if(n===eh)return i.RGB;if(n===kn)return i.RGBA;if(n===nh)return i.LUMINANCE;if(n===ih)return i.LUMINANCE_ALPHA;if(n===Ur)return i.DEPTH_COMPONENT;if(n===Hr)return i.DEPTH_STENCIL;if(n===Hc)return i.RED;if(n===Gc)return i.RED_INTEGER;if(n===rh)return i.RG;if(n===Vc)return i.RG_INTEGER;if(n===Wc)return i.RGBA_INTEGER;if(n===ho||n===fo||n===po||n===mo)if(o===he)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ho)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===po)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ho)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===po)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Za||n===Ja||n===Ka||n===Qa)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Za)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ja)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ka)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===tc||n===ec||n===nc)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===tc||n===ec)return o===he?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===nc)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ic||n===rc||n===sc||n===oc||n===ac||n===cc||n===lc||n===uc||n===hc||n===fc||n===dc||n===pc||n===mc||n===gc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ic)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rc)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sc)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===oc)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ac)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===cc)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===lc)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===uc)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hc)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fc)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===dc)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pc)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===mc)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gc)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===go||n===xc||n===_c)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===go)return o===he?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_c)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sh||n===vc||n===Mc||n===yc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===go)return s.COMPRESSED_RED_RGTC1_EXT;if(n===vc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Mc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===kr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Jx={type:"move"};class Ta{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new de,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new de,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new de,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;l.inputState.pinching&&u>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Jx)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new de;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Kx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qx=`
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

}`;class t_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const r=new Ze,s=t.properties.get(r);s.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ln({vertexShader:Kx,fragmentShader:Qx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Pt(new ir(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class e_ extends qr{constructor(t,e){super();const n=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,g=null;const x=new t_,m=e.getContextAttributes();let p=null,v=null;const M=[],_=[],S=new Et;let w=null;const A=new gn;A.viewport=new fe;const C=new gn;C.viewport=new fe;const y=[A,C],b=new yp;let P=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let K=M[Y];return K===void 0&&(K=new Ta,M[Y]=K),K.getTargetRaySpace()},this.getControllerGrip=function(Y){let K=M[Y];return K===void 0&&(K=new Ta,M[Y]=K),K.getGripSpace()},this.getHand=function(Y){let K=M[Y];return K===void 0&&(K=new Ta,M[Y]=K),K.getHandSpace()};function B(Y){const K=_.indexOf(Y.inputSource);if(K===-1)return;const O=M[K];O!==void 0&&(O.update(Y.inputSource,Y.frame,l||o),O.dispatchEvent({type:Y.type,data:Y.inputSource}))}function G(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",H);for(let Y=0;Y<M.length;Y++){const K=_[Y];K!==null&&(_[Y]=null,M[Y].disconnect(K))}P=null,N=null,x.reset(),t.setRenderTarget(p),d=null,u=null,f=null,r=null,v=null,wt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(p=t.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",G),r.addEventListener("inputsourceschange",H),m.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(S),r.enabledFeatures!==void 0&&r.enabledFeatures.includes("layers")){let O=null,q=null,lt=null;m.depth&&(lt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,O=m.stencil?Hr:Ur,q=m.stencil?kr:Ki);const mt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:s};f=new XRWebGLBinding(r,e),u=f.createProjectionLayer(mt),r.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new Li(u.textureWidth,u.textureHeight,{format:kn,type:hi,depthTexture:new Zc(u.textureWidth,u.textureHeight,q,void 0,void 0,void 0,void 0,void 0,void 0,O),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}else{const O={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,e,O),r.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Li(d.framebufferWidth,d.framebufferHeight,{format:kn,type:hi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),wt.setContext(r),wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function H(Y){for(let K=0;K<Y.removed.length;K++){const O=Y.removed[K],q=_.indexOf(O);q>=0&&(_[q]=null,M[q].disconnect(O))}for(let K=0;K<Y.added.length;K++){const O=Y.added[K];let q=_.indexOf(O);if(q===-1){for(let mt=0;mt<M.length;mt++)if(mt>=_.length){_.push(O),q=mt;break}else if(_[mt]===null){_[mt]=O,q=mt;break}if(q===-1)break}const lt=M[q];lt&&lt.connect(O)}}const U=new I,Z=new I;function W(Y,K,O){U.setFromMatrixPosition(K.matrixWorld),Z.setFromMatrixPosition(O.matrixWorld);const q=U.distanceTo(Z),lt=K.projectionMatrix.elements,mt=O.projectionMatrix.elements,zt=lt[14]/(lt[10]-1),nt=lt[14]/(lt[10]+1),dt=(lt[9]+1)/lt[5],It=(lt[9]-1)/lt[5],L=(lt[8]-1)/lt[0],re=(mt[8]+1)/mt[0],bt=zt*L,at=zt*re,ft=q/(-L+re),Vt=ft*-L;if(K.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Vt),Y.translateZ(ft),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),lt[10]===-1)Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const Ct=zt+ft,R=nt+ft,E=bt-Vt,V=at+(q-Vt),tt=dt*nt/R*Ct,it=It*nt/R*Ct;Y.projectionMatrix.makePerspective(E,V,tt,it,Ct,R),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function rt(Y,K){K===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(K.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let K=Y.near,O=Y.far;x.texture!==null&&(x.depthNear>0&&(K=x.depthNear),x.depthFar>0&&(O=x.depthFar)),b.near=C.near=A.near=K,b.far=C.far=A.far=O,(P!==b.near||N!==b.far)&&(r.updateRenderState({depthNear:b.near,depthFar:b.far}),P=b.near,N=b.far),A.layers.mask=Y.layers.mask|2,C.layers.mask=Y.layers.mask|4,b.layers.mask=A.layers.mask|C.layers.mask;const q=Y.parent,lt=b.cameras;rt(b,q);for(let mt=0;mt<lt.length;mt++)rt(lt[mt],q);lt.length===2?W(b,A,C):b.projectionMatrix.copy(A.projectionMatrix),ct(Y,b,q)};function ct(Y,K,O){O===null?Y.matrix.copy(K.matrixWorld):(Y.matrix.copy(O.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(K.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ys*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(Y){c=Y,u!==null&&(u.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let ht=null;function J(Y,K){if(h=K.getViewerPose(l||o),g=K,h!==null){const O=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let q=!1;O.length!==b.cameras.length&&(b.cameras.length=0,q=!0);for(let mt=0;mt<O.length;mt++){const zt=O[mt];let nt=null;if(d!==null)nt=d.getViewport(zt);else{const It=f.getViewSubImage(u,zt);nt=It.viewport,mt===0&&(t.setRenderTargetTextures(v,It.colorTexture,u.ignoreDepthValues?void 0:It.depthStencilTexture),t.setRenderTarget(v))}let dt=y[mt];dt===void 0&&(dt=new gn,dt.layers.enable(mt),dt.viewport=new fe,y[mt]=dt),dt.matrix.fromArray(zt.transform.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.projectionMatrix.fromArray(zt.projectionMatrix),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert(),dt.viewport.set(nt.x,nt.y,nt.width,nt.height),mt===0&&(b.matrix.copy(dt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),q===!0&&b.cameras.push(dt)}const lt=r.enabledFeatures;if(lt&&lt.includes("depth-sensing")){const mt=f.getDepthInformation(O[0]);mt&&mt.isValid&&mt.texture&&x.init(t,mt,r.renderState)}}for(let O=0;O<M.length;O++){const q=_[O],lt=M[O];q!==null&&lt!==void 0&&lt.update(q,K,l||o)}ht&&ht(Y,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),g=null}const wt=new Rh;wt.setAnimationLoop(J),this.setAnimationLoop=function(Y){ht=Y},this.dispose=function(){}}}const Vi=new Pn,n_=new $t;function i_(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,fh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,v,M,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),f(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,v,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===cn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===cn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const v=t.get(p),M=v.envMap,_=v.envMapRotation;M&&(m.envMap.value=M,Vi.copy(_),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),m.envMapRotation.value.setFromMatrix4(n_.makeRotationFromEuler(Vi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===cn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function r_(i,t,e,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,M){const _=M.program;n.uniformBlockBinding(v,_)}function l(v,M){let _=r[v.id];_===void 0&&(g(v),_=h(v),r[v.id]=_,v.addEventListener("dispose",m));const S=M.program;n.updateUBOMapping(v,S);const w=t.render.frame;s[v.id]!==w&&(u(v),s[v.id]=w)}function h(v){const M=f();v.__bindingPointIndex=M;const _=i.createBuffer(),S=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,S,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,_),_}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){const M=r[v.id],_=v.uniforms,S=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,A=_.length;w<A;w++){const C=Array.isArray(_[w])?_[w]:[_[w]];for(let y=0,b=C.length;y<b;y++){const P=C[y];if(d(P,w,y,S)===!0){const N=P.__offset,B=Array.isArray(P.value)?P.value:[P.value];let G=0;for(let H=0;H<B.length;H++){const U=B[H],Z=x(U);typeof U=="number"||typeof U=="boolean"?(P.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,N+G,P.__data)):U.isMatrix3?(P.__data[0]=U.elements[0],P.__data[1]=U.elements[1],P.__data[2]=U.elements[2],P.__data[3]=0,P.__data[4]=U.elements[3],P.__data[5]=U.elements[4],P.__data[6]=U.elements[5],P.__data[7]=0,P.__data[8]=U.elements[6],P.__data[9]=U.elements[7],P.__data[10]=U.elements[8],P.__data[11]=0):(U.toArray(P.__data,G),G+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,M,_,S){const w=v.value,A=M+"_"+_;if(S[A]===void 0)return typeof w=="number"||typeof w=="boolean"?S[A]=w:S[A]=w.clone(),!0;{const C=S[A];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return S[A]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function g(v){const M=v.uniforms;let _=0;const S=16;for(let A=0,C=M.length;A<C;A++){const y=Array.isArray(M[A])?M[A]:[M[A]];for(let b=0,P=y.length;b<P;b++){const N=y[b],B=Array.isArray(N.value)?N.value:[N.value];for(let G=0,H=B.length;G<H;G++){const U=B[G],Z=x(U),W=_%S,rt=W%Z.boundary,ct=W+rt;_+=rt,ct!==0&&S-ct<Z.storage&&(_+=S-ct),N.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=_,_+=Z.storage}}}const w=_%S;return w>0&&(_+=S-w),v.__size=_,v.__cache={},this}function x(v){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),M}function m(v){const M=v.target;M.removeEventListener("dispose",m);const _=o.indexOf(M.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function p(){for(const v in r)i.deleteBuffer(r[v]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}class s_{constructor(t={}){const{canvas:e=Md(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,p=null;const v=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=mn,this.toneMapping=Ri,this.toneMappingExposure=1;const _=this;let S=!1,w=0,A=0,C=null,y=-1,b=null;const P=new fe,N=new fe;let B=null;const G=new Lt(0);let H=0,U=e.width,Z=e.height,W=1,rt=null,ct=null;const ht=new fe(0,0,U,Z),J=new fe(0,0,U,Z);let wt=!1;const Y=new Uo;let K=!1,O=!1;this.transmissionResolutionScale=1;const q=new $t,lt=new $t,mt=new I,zt=new fe,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let dt=!1;function It(){return C===null?W:1}let L=n;function re(T,z){return e.getContext(T,z)}try{const T={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Fc}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),L===null){const z="webgl2";if(L=re(z,T),L===null)throw re(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let bt,at,ft,Vt,Ct,R,E,V,tt,it,Q,vt,ut,yt,jt,ot,Tt,Nt,Ot,At,Jt,Xt,ge,F;function gt(){bt=new pg(L),bt.init(),Xt=new Zx(L,bt),at=new cg(L,bt,t,Xt),ft=new qx(L,bt),at.reverseDepthBuffer&&u&&ft.buffers.depth.setReversed(!0),Vt=new xg(L),Ct=new Nx,R=new jx(L,bt,ft,Ct,at,Xt,Vt),E=new ug(_),V=new dg(_),tt=new Ep(L),ge=new og(L,tt),it=new mg(L,tt,Vt,ge),Q=new vg(L,it,tt,Vt),Ot=new _g(L,at,R),ot=new lg(Ct),vt=new Ux(_,E,V,bt,at,ge,ot),ut=new i_(_,Ct),yt=new zx,jt=new Vx(bt),Nt=new sg(_,E,V,ft,Q,d,c),Tt=new $x(_,Q,at),F=new r_(L,Vt,at,ft),At=new ag(L,bt,Vt),Jt=new gg(L,bt,Vt),Vt.programs=vt.programs,_.capabilities=at,_.extensions=bt,_.properties=Ct,_.renderLists=yt,_.shadowMap=Tt,_.state=ft,_.info=Vt}gt();const j=new e_(_,L);this.xr=j,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const T=bt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=bt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(T){T!==void 0&&(W=T,this.setSize(U,Z,!1))},this.getSize=function(T){return T.set(U,Z)},this.setSize=function(T,z,X=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=T,Z=z,e.width=Math.floor(T*W),e.height=Math.floor(z*W),X===!0&&(e.style.width=T+"px",e.style.height=z+"px"),this.setViewport(0,0,T,z)},this.getDrawingBufferSize=function(T){return T.set(U*W,Z*W).floor()},this.setDrawingBufferSize=function(T,z,X){U=T,Z=z,W=X,e.width=Math.floor(T*X),e.height=Math.floor(z*X),this.setViewport(0,0,T,z)},this.getCurrentViewport=function(T){return T.copy(P)},this.getViewport=function(T){return T.copy(ht)},this.setViewport=function(T,z,X,$){T.isVector4?ht.set(T.x,T.y,T.z,T.w):ht.set(T,z,X,$),ft.viewport(P.copy(ht).multiplyScalar(W).round())},this.getScissor=function(T){return T.copy(J)},this.setScissor=function(T,z,X,$){T.isVector4?J.set(T.x,T.y,T.z,T.w):J.set(T,z,X,$),ft.scissor(N.copy(J).multiplyScalar(W).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(T){ft.setScissorTest(wt=T)},this.setOpaqueSort=function(T){rt=T},this.setTransparentSort=function(T){ct=T},this.getClearColor=function(T){return T.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor.apply(Nt,arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha.apply(Nt,arguments)},this.clear=function(T=!0,z=!0,X=!0){let $=0;if(T){let k=!1;if(C!==null){const st=C.texture.format;k=st===Wc||st===Vc||st===Gc}if(k){const st=C.texture.type,xt=st===hi||st===Ki||st===Ms||st===kr||st===Bc||st===kc,St=Nt.getClearColor(),Rt=Nt.getClearAlpha(),Bt=St.r,kt=St.g,Dt=St.b;xt?(g[0]=Bt,g[1]=kt,g[2]=Dt,g[3]=Rt,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=Bt,x[1]=kt,x[2]=Dt,x[3]=Rt,L.clearBufferiv(L.COLOR,0,x))}else $|=L.COLOR_BUFFER_BIT}z&&($|=L.DEPTH_BUFFER_BIT),X&&($|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),Nt.dispose(),yt.dispose(),jt.dispose(),Ct.dispose(),E.dispose(),V.dispose(),Q.dispose(),ge.dispose(),F.dispose(),vt.dispose(),j.dispose(),j.removeEventListener("sessionstart",gl),j.removeEventListener("sessionend",xl),Fi.stop()};function et(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const T=Vt.autoReset,z=Tt.enabled,X=Tt.autoUpdate,$=Tt.needsUpdate,k=Tt.type;gt(),Vt.autoReset=T,Tt.enabled=z,Tt.autoUpdate=X,Tt.needsUpdate=$,Tt.type=k}function _t(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Wt(T){const z=T.target;z.removeEventListener("dispose",Wt),Te(z)}function Te(T){$e(T),Ct.remove(T)}function $e(T){const z=Ct.get(T).programs;z!==void 0&&(z.forEach(function(X){vt.releaseProgram(X)}),T.isShaderMaterial&&vt.releaseShaderCache(T))}this.renderBufferDirect=function(T,z,X,$,k,st){z===null&&(z=nt);const xt=k.isMesh&&k.matrixWorld.determinant()<0,St=ff(T,z,X,$,k);ft.setMaterial($,xt);let Rt=X.index,Bt=1;if($.wireframe===!0){if(Rt=it.getWireframeAttribute(X),Rt===void 0)return;Bt=2}const kt=X.drawRange,Dt=X.attributes.position;let te=kt.start*Bt,se=(kt.start+kt.count)*Bt;st!==null&&(te=Math.max(te,st.start*Bt),se=Math.min(se,(st.start+st.count)*Bt)),Rt!==null?(te=Math.max(te,0),se=Math.min(se,Rt.count)):Dt!=null&&(te=Math.max(te,0),se=Math.min(se,Dt.count));const Le=se-te;if(Le<0||Le===1/0)return;ge.setup(k,$,St,X,Rt);let Ae,ne=At;if(Rt!==null&&(Ae=tt.get(Rt),ne=Jt,ne.setIndex(Ae)),k.isMesh)$.wireframe===!0?(ft.setLineWidth($.wireframeLinewidth*It()),ne.setMode(L.LINES)):ne.setMode(L.TRIANGLES);else if(k.isLine){let Ut=$.linewidth;Ut===void 0&&(Ut=1),ft.setLineWidth(Ut*It()),k.isLineSegments?ne.setMode(L.LINES):k.isLineLoop?ne.setMode(L.LINE_LOOP):ne.setMode(L.LINE_STRIP)}else k.isPoints?ne.setMode(L.POINTS):k.isSprite&&ne.setMode(L.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)ne.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(bt.get("WEBGL_multi_draw"))ne.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Ut=k._multiDrawStarts,Ge=k._multiDrawCounts,oe=k._multiDrawCount,Un=Rt?tt.get(Rt).bytesPerElement:1,or=Ct.get($).currentProgram.getUniforms();for(let _n=0;_n<oe;_n++)or.setValue(L,"_gl_DrawID",_n),ne.render(Ut[_n]/Un,Ge[_n])}else if(k.isInstancedMesh)ne.renderInstances(te,Le,k.count);else if(X.isInstancedBufferGeometry){const Ut=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ge=Math.min(X.instanceCount,Ut);ne.renderInstances(te,Le,Ge)}else ne.render(te,Le)};function le(T,z,X){T.transparent===!0&&T.side===sn&&T.forceSinglePass===!1?(T.side=cn,T.needsUpdate=!0,Ds(T,z,X),T.side=Pi,T.needsUpdate=!0,Ds(T,z,X),T.side=sn):Ds(T,z,X)}this.compile=function(T,z,X=null){X===null&&(X=T),p=jt.get(X),p.init(z),M.push(p),X.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),T!==X&&T.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const $=new Set;return T.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const st=k.material;if(st)if(Array.isArray(st))for(let xt=0;xt<st.length;xt++){const St=st[xt];le(St,X,k),$.add(St)}else le(st,X,k),$.add(st)}),M.pop(),p=null,$},this.compileAsync=function(T,z,X=null){const $=this.compile(T,z,X);return new Promise(k=>{function st(){if($.forEach(function(xt){Ct.get(xt).currentProgram.isReady()&&$.delete(xt)}),$.size===0){k(T);return}setTimeout(st,10)}bt.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let Dn=null;function jn(T){Dn&&Dn(T)}function gl(){Fi.stop()}function xl(){Fi.start()}const Fi=new Rh;Fi.setAnimationLoop(jn),typeof self<"u"&&Fi.setContext(self),this.setAnimationLoop=function(T){Dn=T,j.setAnimationLoop(T),T===null?Fi.stop():Fi.start()},j.addEventListener("sessionstart",gl),j.addEventListener("sessionend",xl),this.render=function(T,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(z),z=j.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,z,C),p=jt.get(T,M.length),p.init(z),M.push(p),lt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Y.setFromProjectionMatrix(lt),O=this.localClippingEnabled,K=ot.init(this.clippingPlanes,O),m=yt.get(T,v.length),m.init(),v.push(m),j.enabled===!0&&j.isPresenting===!0){const st=_.xr.getDepthSensingMesh();st!==null&&Wo(st,z,-1/0,_.sortObjects)}Wo(T,z,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(rt,ct),dt=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,dt&&Nt.addToRenderList(m,T),this.info.render.frame++,K===!0&&ot.beginShadows();const X=p.state.shadowsArray;Tt.render(X,T,z),K===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=m.opaque,k=m.transmissive;if(p.setupLights(),z.isArrayCamera){const st=z.cameras;if(k.length>0)for(let xt=0,St=st.length;xt<St;xt++){const Rt=st[xt];vl($,k,T,Rt)}dt&&Nt.render(T);for(let xt=0,St=st.length;xt<St;xt++){const Rt=st[xt];_l(m,T,Rt,Rt.viewport)}}else k.length>0&&vl($,k,T,z),dt&&Nt.render(T),_l(m,T,z);C!==null&&A===0&&(R.updateMultisampleRenderTarget(C),R.updateRenderTargetMipmap(C)),T.isScene===!0&&T.onAfterRender(_,T,z),ge.resetDefaultState(),y=-1,b=null,M.pop(),M.length>0?(p=M[M.length-1],K===!0&&ot.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Wo(T,z,X,$){if(T.visible===!1)return;if(T.layers.test(z.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(z);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Y.intersectsSprite(T)){$&&zt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(lt);const xt=Q.update(T),St=T.material;St.visible&&m.push(T,xt,St,X,zt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Y.intersectsObject(T))){const xt=Q.update(T),St=T.material;if($&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),zt.copy(T.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),zt.copy(xt.boundingSphere.center)),zt.applyMatrix4(T.matrixWorld).applyMatrix4(lt)),Array.isArray(St)){const Rt=xt.groups;for(let Bt=0,kt=Rt.length;Bt<kt;Bt++){const Dt=Rt[Bt],te=St[Dt.materialIndex];te&&te.visible&&m.push(T,xt,te,X,zt.z,Dt)}}else St.visible&&m.push(T,xt,St,X,zt.z,null)}}const st=T.children;for(let xt=0,St=st.length;xt<St;xt++)Wo(st[xt],z,X,$)}function _l(T,z,X,$){const k=T.opaque,st=T.transmissive,xt=T.transparent;p.setupLightsView(X),K===!0&&ot.setGlobalState(_.clippingPlanes,X),$&&ft.viewport(P.copy($)),k.length>0&&Is(k,z,X),st.length>0&&Is(st,z,X),xt.length>0&&Is(xt,z,X),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function vl(T,z,X,$){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new Li(1,1,{generateMipmaps:!0,type:bt.has("EXT_color_buffer_half_float")||bt.has("EXT_color_buffer_float")?ws:hi,minFilter:ji,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));const st=p.state.transmissionRenderTarget[$.id],xt=$.viewport||P;st.setSize(xt.z*_.transmissionResolutionScale,xt.w*_.transmissionResolutionScale);const St=_.getRenderTarget();_.setRenderTarget(st),_.getClearColor(G),H=_.getClearAlpha(),H<1&&_.setClearColor(16777215,.5),_.clear(),dt&&Nt.render(X);const Rt=_.toneMapping;_.toneMapping=Ri;const Bt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),K===!0&&ot.setGlobalState(_.clippingPlanes,$),Is(T,X,$),R.updateMultisampleRenderTarget(st),R.updateRenderTargetMipmap(st),bt.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let Dt=0,te=z.length;Dt<te;Dt++){const se=z[Dt],Le=se.object,Ae=se.geometry,ne=se.material,Ut=se.group;if(ne.side===sn&&Le.layers.test($.layers)){const Ge=ne.side;ne.side=cn,ne.needsUpdate=!0,Ml(Le,X,$,Ae,ne,Ut),ne.side=Ge,ne.needsUpdate=!0,kt=!0}}kt===!0&&(R.updateMultisampleRenderTarget(st),R.updateRenderTargetMipmap(st))}_.setRenderTarget(St),_.setClearColor(G,H),Bt!==void 0&&($.viewport=Bt),_.toneMapping=Rt}function Is(T,z,X){const $=z.isScene===!0?z.overrideMaterial:null;for(let k=0,st=T.length;k<st;k++){const xt=T[k],St=xt.object,Rt=xt.geometry,Bt=$===null?xt.material:$,kt=xt.group;St.layers.test(X.layers)&&Ml(St,z,X,Rt,Bt,kt)}}function Ml(T,z,X,$,k,st){T.onBeforeRender(_,z,X,$,k,st),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),k.onBeforeRender(_,z,X,$,T,st),k.transparent===!0&&k.side===sn&&k.forceSinglePass===!1?(k.side=cn,k.needsUpdate=!0,_.renderBufferDirect(X,z,$,k,T,st),k.side=Pi,k.needsUpdate=!0,_.renderBufferDirect(X,z,$,k,T,st),k.side=sn):_.renderBufferDirect(X,z,$,k,T,st),T.onAfterRender(_,z,X,$,k,st)}function Ds(T,z,X){z.isScene!==!0&&(z=nt);const $=Ct.get(T),k=p.state.lights,st=p.state.shadowsArray,xt=k.state.version,St=vt.getParameters(T,k.state,st,z,X),Rt=vt.getProgramCacheKey(St);let Bt=$.programs;$.environment=T.isMeshStandardMaterial?z.environment:null,$.fog=z.fog,$.envMap=(T.isMeshStandardMaterial?V:E).get(T.envMap||$.environment),$.envMapRotation=$.environment!==null&&T.envMap===null?z.environmentRotation:T.envMapRotation,Bt===void 0&&(T.addEventListener("dispose",Wt),Bt=new Map,$.programs=Bt);let kt=Bt.get(Rt);if(kt!==void 0){if($.currentProgram===kt&&$.lightsStateVersion===xt)return bl(T,St),kt}else St.uniforms=vt.getUniforms(T),T.onBeforeCompile(St,_),kt=vt.acquireProgram(St,Rt),Bt.set(Rt,kt),$.uniforms=St.uniforms;const Dt=$.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Dt.clippingPlanes=ot.uniform),bl(T,St),$.needsLights=pf(T),$.lightsStateVersion=xt,$.needsLights&&(Dt.ambientLightColor.value=k.state.ambient,Dt.lightProbe.value=k.state.probe,Dt.directionalLights.value=k.state.directional,Dt.directionalLightShadows.value=k.state.directionalShadow,Dt.spotLights.value=k.state.spot,Dt.spotLightShadows.value=k.state.spotShadow,Dt.rectAreaLights.value=k.state.rectArea,Dt.ltc_1.value=k.state.rectAreaLTC1,Dt.ltc_2.value=k.state.rectAreaLTC2,Dt.pointLights.value=k.state.point,Dt.pointLightShadows.value=k.state.pointShadow,Dt.hemisphereLights.value=k.state.hemi,Dt.directionalShadowMap.value=k.state.directionalShadowMap,Dt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Dt.spotShadowMap.value=k.state.spotShadowMap,Dt.spotLightMatrix.value=k.state.spotLightMatrix,Dt.spotLightMap.value=k.state.spotLightMap,Dt.pointShadowMap.value=k.state.pointShadowMap,Dt.pointShadowMatrix.value=k.state.pointShadowMatrix),$.currentProgram=kt,$.uniformsList=null,kt}function yl(T){if(T.uniformsList===null){const z=T.currentProgram.getUniforms();T.uniformsList=xo.seqWithValue(z.seq,T.uniforms)}return T.uniformsList}function bl(T,z){const X=Ct.get(T);X.outputColorSpace=z.outputColorSpace,X.batching=z.batching,X.batchingColor=z.batchingColor,X.instancing=z.instancing,X.instancingColor=z.instancingColor,X.instancingMorph=z.instancingMorph,X.skinning=z.skinning,X.morphTargets=z.morphTargets,X.morphNormals=z.morphNormals,X.morphColors=z.morphColors,X.morphTargetsCount=z.morphTargetsCount,X.numClippingPlanes=z.numClippingPlanes,X.numIntersection=z.numClipIntersection,X.vertexAlphas=z.vertexAlphas,X.vertexTangents=z.vertexTangents,X.toneMapping=z.toneMapping}function ff(T,z,X,$,k){z.isScene!==!0&&(z=nt),R.resetTextureUnits();const st=z.fog,xt=$.isMeshStandardMaterial?z.environment:null,St=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Gr,Rt=($.isMeshStandardMaterial?V:E).get($.envMap||xt),Bt=$.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,kt=!!X.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Dt=!!X.morphAttributes.position,te=!!X.morphAttributes.normal,se=!!X.morphAttributes.color;let Le=Ri;$.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Le=_.toneMapping);const Ae=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ne=Ae!==void 0?Ae.length:0,Ut=Ct.get($),Ge=p.state.lights;if(K===!0&&(O===!0||T!==b)){const Qe=T===b&&$.id===y;ot.setState($,T,Qe)}let oe=!1;$.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==Ge.state.version||Ut.outputColorSpace!==St||k.isBatchedMesh&&Ut.batching===!1||!k.isBatchedMesh&&Ut.batching===!0||k.isBatchedMesh&&Ut.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ut.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ut.instancing===!1||!k.isInstancedMesh&&Ut.instancing===!0||k.isSkinnedMesh&&Ut.skinning===!1||!k.isSkinnedMesh&&Ut.skinning===!0||k.isInstancedMesh&&Ut.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ut.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ut.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ut.instancingMorph===!1&&k.morphTexture!==null||Ut.envMap!==Rt||$.fog===!0&&Ut.fog!==st||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==ot.numPlanes||Ut.numIntersection!==ot.numIntersection)||Ut.vertexAlphas!==Bt||Ut.vertexTangents!==kt||Ut.morphTargets!==Dt||Ut.morphNormals!==te||Ut.morphColors!==se||Ut.toneMapping!==Le||Ut.morphTargetsCount!==ne)&&(oe=!0):(oe=!0,Ut.__version=$.version);let Un=Ut.currentProgram;oe===!0&&(Un=Ds($,z,k));let or=!1,_n=!1,Jr=!1;const ve=Un.getUniforms(),En=Ut.uniforms;if(ft.useProgram(Un.program)&&(or=!0,_n=!0,Jr=!0),$.id!==y&&(y=$.id,_n=!0),or||b!==T){ft.buffers.depth.getReversed()?(q.copy(T.projectionMatrix),bd(q),Sd(q),ve.setValue(L,"projectionMatrix",q)):ve.setValue(L,"projectionMatrix",T.projectionMatrix),ve.setValue(L,"viewMatrix",T.matrixWorldInverse);const hn=ve.map.cameraPosition;hn!==void 0&&hn.setValue(L,mt.setFromMatrixPosition(T.matrixWorld)),at.logarithmicDepthBuffer&&ve.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&ve.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),b!==T&&(b=T,_n=!0,Jr=!0)}if(k.isSkinnedMesh){ve.setOptional(L,k,"bindMatrix"),ve.setOptional(L,k,"bindMatrixInverse");const Qe=k.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),ve.setValue(L,"boneTexture",Qe.boneTexture,R))}k.isBatchedMesh&&(ve.setOptional(L,k,"batchingTexture"),ve.setValue(L,"batchingTexture",k._matricesTexture,R),ve.setOptional(L,k,"batchingIdTexture"),ve.setValue(L,"batchingIdTexture",k._indirectTexture,R),ve.setOptional(L,k,"batchingColorTexture"),k._colorsTexture!==null&&ve.setValue(L,"batchingColorTexture",k._colorsTexture,R));const wn=X.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&Ot.update(k,X,Un),(_n||Ut.receiveShadow!==k.receiveShadow)&&(Ut.receiveShadow=k.receiveShadow,ve.setValue(L,"receiveShadow",k.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(En.envMap.value=Rt,En.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&z.environment!==null&&(En.envMapIntensity.value=z.environmentIntensity),_n&&(ve.setValue(L,"toneMappingExposure",_.toneMappingExposure),Ut.needsLights&&df(En,Jr),st&&$.fog===!0&&ut.refreshFogUniforms(En,st),ut.refreshMaterialUniforms(En,$,W,Z,p.state.transmissionRenderTarget[T.id]),xo.upload(L,yl(Ut),En,R)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(xo.upload(L,yl(Ut),En,R),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&ve.setValue(L,"center",k.center),ve.setValue(L,"modelViewMatrix",k.modelViewMatrix),ve.setValue(L,"normalMatrix",k.normalMatrix),ve.setValue(L,"modelMatrix",k.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const Qe=$.uniformsGroups;for(let hn=0,Xo=Qe.length;hn<Xo;hn++){const zi=Qe[hn];F.update(zi,Un),F.bind(zi,Un)}}return Un}function df(T,z){T.ambientLightColor.needsUpdate=z,T.lightProbe.needsUpdate=z,T.directionalLights.needsUpdate=z,T.directionalLightShadows.needsUpdate=z,T.pointLights.needsUpdate=z,T.pointLightShadows.needsUpdate=z,T.spotLights.needsUpdate=z,T.spotLightShadows.needsUpdate=z,T.rectAreaLights.needsUpdate=z,T.hemisphereLights.needsUpdate=z}function pf(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,z,X){Ct.get(T.texture).__webglTexture=z,Ct.get(T.depthTexture).__webglTexture=X;const $=Ct.get(T);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=X===void 0,$.__autoAllocateDepthBuffer||bt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,z){const X=Ct.get(T);X.__webglFramebuffer=z,X.__useDefaultFramebuffer=z===void 0};const mf=L.createFramebuffer();this.setRenderTarget=function(T,z=0,X=0){C=T,w=z,A=X;let $=!0,k=null,st=!1,xt=!1;if(T){const Rt=Ct.get(T);if(Rt.__useDefaultFramebuffer!==void 0)ft.bindFramebuffer(L.FRAMEBUFFER,null),$=!1;else if(Rt.__webglFramebuffer===void 0)R.setupRenderTarget(T);else if(Rt.__hasExternalTextures)R.rebindTextures(T,Ct.get(T.texture).__webglTexture,Ct.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Dt=T.depthTexture;if(Rt.__boundDepthTexture!==Dt){if(Dt!==null&&Ct.has(Dt)&&(T.width!==Dt.image.width||T.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(T)}}const Bt=T.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(xt=!0);const kt=Ct.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(kt[z])?k=kt[z][X]:k=kt[z],st=!0):T.samples>0&&R.useMultisampledRTT(T)===!1?k=Ct.get(T).__webglMultisampledFramebuffer:Array.isArray(kt)?k=kt[X]:k=kt,P.copy(T.viewport),N.copy(T.scissor),B=T.scissorTest}else P.copy(ht).multiplyScalar(W).floor(),N.copy(J).multiplyScalar(W).floor(),B=wt;if(X!==0&&(k=mf),ft.bindFramebuffer(L.FRAMEBUFFER,k)&&$&&ft.drawBuffers(T,k),ft.viewport(P),ft.scissor(N),ft.setScissorTest(B),st){const Rt=Ct.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+z,Rt.__webglTexture,X)}else if(xt){const Rt=Ct.get(T.texture),Bt=z;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Rt.__webglTexture,X,Bt)}else if(T!==null&&X!==0){const Rt=Ct.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Rt.__webglTexture,X)}y=-1},this.readRenderTargetPixels=function(T,z,X,$,k,st,xt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Ct.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&xt!==void 0&&(St=St[xt]),St){ft.bindFramebuffer(L.FRAMEBUFFER,St);try{const Rt=T.texture,Bt=Rt.format,kt=Rt.type;if(!at.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!at.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=T.width-$&&X>=0&&X<=T.height-k&&L.readPixels(z,X,$,k,Xt.convert(Bt),Xt.convert(kt),st)}finally{const Rt=C!==null?Ct.get(C).__webglFramebuffer:null;ft.bindFramebuffer(L.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(T,z,X,$,k,st,xt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Ct.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&xt!==void 0&&(St=St[xt]),St){const Rt=T.texture,Bt=Rt.format,kt=Rt.type;if(!at.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!at.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=T.width-$&&X>=0&&X<=T.height-k){ft.bindFramebuffer(L.FRAMEBUFFER,St);const Dt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Dt),L.bufferData(L.PIXEL_PACK_BUFFER,st.byteLength,L.STREAM_READ),L.readPixels(z,X,$,k,Xt.convert(Bt),Xt.convert(kt),0);const te=C!==null?Ct.get(C).__webglFramebuffer:null;ft.bindFramebuffer(L.FRAMEBUFFER,te);const se=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await yd(L,se,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Dt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,st),L.deleteBuffer(Dt),L.deleteSync(se),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,z=null,X=0){T.isTexture!==!0&&(Ar("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,T=arguments[1]);const $=Math.pow(2,-X),k=Math.floor(T.image.width*$),st=Math.floor(T.image.height*$),xt=z!==null?z.x:0,St=z!==null?z.y:0;R.setTexture2D(T,0),L.copyTexSubImage2D(L.TEXTURE_2D,X,0,0,xt,St,k,st),ft.unbindTexture()};const gf=L.createFramebuffer(),xf=L.createFramebuffer();this.copyTextureToTexture=function(T,z,X=null,$=null,k=0,st=null){T.isTexture!==!0&&(Ar("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,T=arguments[1],z=arguments[2],st=arguments[3]||0,X=null),st===null&&(k!==0?(Ar("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),st=k,k=0):st=0);let xt,St,Rt,Bt,kt,Dt,te,se,Le;const Ae=T.isCompressedTexture?T.mipmaps[st]:T.image;if(X!==null)xt=X.max.x-X.min.x,St=X.max.y-X.min.y,Rt=X.isBox3?X.max.z-X.min.z:1,Bt=X.min.x,kt=X.min.y,Dt=X.isBox3?X.min.z:0;else{const wn=Math.pow(2,-k);xt=Math.floor(Ae.width*wn),St=Math.floor(Ae.height*wn),T.isDataArrayTexture?Rt=Ae.depth:T.isData3DTexture?Rt=Math.floor(Ae.depth*wn):Rt=1,Bt=0,kt=0,Dt=0}$!==null?(te=$.x,se=$.y,Le=$.z):(te=0,se=0,Le=0);const ne=Xt.convert(z.format),Ut=Xt.convert(z.type);let Ge;z.isData3DTexture?(R.setTexture3D(z,0),Ge=L.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(R.setTexture2DArray(z,0),Ge=L.TEXTURE_2D_ARRAY):(R.setTexture2D(z,0),Ge=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,z.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,z.unpackAlignment);const oe=L.getParameter(L.UNPACK_ROW_LENGTH),Un=L.getParameter(L.UNPACK_IMAGE_HEIGHT),or=L.getParameter(L.UNPACK_SKIP_PIXELS),_n=L.getParameter(L.UNPACK_SKIP_ROWS),Jr=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ae.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ae.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Bt),L.pixelStorei(L.UNPACK_SKIP_ROWS,kt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Dt);const ve=T.isDataArrayTexture||T.isData3DTexture,En=z.isDataArrayTexture||z.isData3DTexture;if(T.isDepthTexture){const wn=Ct.get(T),Qe=Ct.get(z),hn=Ct.get(wn.__renderTarget),Xo=Ct.get(Qe.__renderTarget);ft.bindFramebuffer(L.READ_FRAMEBUFFER,hn.__webglFramebuffer),ft.bindFramebuffer(L.DRAW_FRAMEBUFFER,Xo.__webglFramebuffer);for(let zi=0;zi<Rt;zi++)ve&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ct.get(T).__webglTexture,k,Dt+zi),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ct.get(z).__webglTexture,st,Le+zi)),L.blitFramebuffer(Bt,kt,xt,St,te,se,xt,St,L.DEPTH_BUFFER_BIT,L.NEAREST);ft.bindFramebuffer(L.READ_FRAMEBUFFER,null),ft.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(k!==0||T.isRenderTargetTexture||Ct.has(T)){const wn=Ct.get(T),Qe=Ct.get(z);ft.bindFramebuffer(L.READ_FRAMEBUFFER,gf),ft.bindFramebuffer(L.DRAW_FRAMEBUFFER,xf);for(let hn=0;hn<Rt;hn++)ve?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,wn.__webglTexture,k,Dt+hn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,wn.__webglTexture,k),En?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Qe.__webglTexture,st,Le+hn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Qe.__webglTexture,st),k!==0?L.blitFramebuffer(Bt,kt,xt,St,te,se,xt,St,L.COLOR_BUFFER_BIT,L.NEAREST):En?L.copyTexSubImage3D(Ge,st,te,se,Le+hn,Bt,kt,xt,St):L.copyTexSubImage2D(Ge,st,te,se,Bt,kt,xt,St);ft.bindFramebuffer(L.READ_FRAMEBUFFER,null),ft.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else En?T.isDataTexture||T.isData3DTexture?L.texSubImage3D(Ge,st,te,se,Le,xt,St,Rt,ne,Ut,Ae.data):z.isCompressedArrayTexture?L.compressedTexSubImage3D(Ge,st,te,se,Le,xt,St,Rt,ne,Ae.data):L.texSubImage3D(Ge,st,te,se,Le,xt,St,Rt,ne,Ut,Ae):T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,st,te,se,xt,St,ne,Ut,Ae.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,st,te,se,Ae.width,Ae.height,ne,Ae.data):L.texSubImage2D(L.TEXTURE_2D,st,te,se,xt,St,ne,Ut,Ae);L.pixelStorei(L.UNPACK_ROW_LENGTH,oe),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Un),L.pixelStorei(L.UNPACK_SKIP_PIXELS,or),L.pixelStorei(L.UNPACK_SKIP_ROWS,_n),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Jr),st===0&&z.generateMipmaps&&L.generateMipmap(Ge),ft.unbindTexture()},this.copyTextureToTexture3D=function(T,z,X=null,$=null,k=0){return T.isTexture!==!0&&(Ar("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,$=arguments[1]||null,T=arguments[2],z=arguments[3],k=arguments[4]||0),Ar('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,z,X,$,k)},this.initRenderTarget=function(T){Ct.get(T).__webglFramebuffer===void 0&&R.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?R.setTextureCube(T,0):T.isData3DTexture?R.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?R.setTexture2DArray(T,0):R.setTexture2D(T,0),ft.unbindTexture()},this.resetState=function(){w=0,A=0,C=null,ft.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}}const Ee=44,Gn={fox:{name:"赤耳狐",emoji:"🦊",bodyColor:14839857,bellyColor:16773332,earColor:4927265,tailTipColor:16774888,speedBonus:1,gatherBonus:.45,fishBonus:0,trait:"嗅觉敏锐：采集时 45% 概率额外获得 1 份"},shiba:{name:"暖阳柴",emoji:"🐕",bodyColor:14983756,bellyColor:16774882,earColor:12087080,tailTipColor:16774882,speedBonus:1.18,gatherBonus:.15,fishBonus:0,trait:"活力满满：主角与伙伴移动速度 +18%"},cat:{name:"云朵猫",emoji:"🐱",bodyColor:15460061,bellyColor:16777215,earColor:14655136,tailTipColor:13221032,speedBonus:1.04,gatherBonus:.15,fishBonus:.45,trait:"治愈达人：垂钓更易上钩且更容易钓到双份"}},be={berry:{name:"山野浆果",icon:"🍓",hunger:18,energy:8,bond:5},mushroom:{name:"松林蘑菇",icon:"🍄",hunger:16,energy:10,bond:4},wood:{name:"干燥柴火",icon:"🪵",hunger:0,energy:0,bond:0},herb:{name:"风铃草药",icon:"🌿",hunger:10,energy:18,bond:6},fish:{name:"溪流鲜鱼",icon:"🐟",hunger:26,energy:16,bond:10},starberry:{name:"星光果实",icon:"✨",hunger:32,energy:30,bond:18},roastBerry:{name:"蜜烤浆果串",icon:"🍢",hunger:34,energy:22,bond:14,cooked:!0},shroomSoup:{name:"营地蘑菇汤",icon:"🍲",hunger:42,energy:36,bond:18,cooked:!0},grilledFish:{name:"炭烤松湖鱼",icon:"🐠",hunger:55,energy:45,bond:26,cooked:!0},starPicnic:{name:"星光野餐盒",icon:"🍱",hunger:80,energy:75,bond:42,cooked:!0}},Cs=[{id:"roastBerry",need:{berry:2,wood:1},xp:28},{id:"shroomSoup",need:{mushroom:2,herb:1,wood:1},xp:40},{id:"grilledFish",need:{fish:1,herb:1,wood:1},xp:58},{id:"starPicnic",need:{starberry:1,berry:1,fish:1},xp:95}],Uu=[{id:"camp",name:"向阳主营地",x:-16,z:12},{id:"birch",name:"溪畔白桦林",x:2,z:18},{id:"meadow",name:"风鸣花谷",x:-4,z:-16},{id:"lake",name:"松林瀑布湖",x:20,z:14},{id:"summit",name:"星辉观景台",x:22,z:-18}],Fe=[{id:"base_camp",name:"向阳主营地",en:"BASE CAMP",x:-16,z:12,tentColor:14247486},{id:"flower_camp",name:"花谷小帐篷",en:"MEADOW CAMP",x:-4,z:-16,tentColor:15119434},{id:"summit_camp",name:"星辉露营点",en:"STARLIGHT CAMP",x:20,z:-16,tentColor:6065865}],li=[{id:"spot_camp",name:"晨光篝火",x:-13,z:8,biome:"向阳主营地",emoji:"🔥",desc:"旅程的起点，松香和暖火的味道。"},{id:"spot_bridge",name:"白桦木桥",x:2,z:10,biome:"溪畔白桦林",emoji:"🌉",desc:"清澈的小溪穿过白桦林，流水叮咚。"},{id:"spot_meadow",name:"风鸣石灯笼",x:-1,z:-19,biome:"风鸣花谷",emoji:"🏮",desc:"风吹过花海时，能听见远方的风铃声。"},{id:"spot_dock",name:"松林观水台",x:13,z:14,biome:"松林瀑布湖",emoji:"🏞️",desc:"瀑布激起水雾，湖面映出云影与星光。"},{id:"spot_summit",name:"星辉观景台",x:25,z:-21,biome:"星辉观景台",emoji:"🔭",desc:"站在最高处，整个山谷和银河都尽收眼底。"}],_s=[{id:"sunny",name:"晴朗",icon:"☀️"},{id:"breeze",name:"微风",icon:"🍃"},{id:"rain",name:"小雨",icon:"🌧️"},{id:"clear",name:"晴空",icon:"🌤️"}],Dh=[{lv:2,name:"探险红丝巾"},{lv:3,name:"编织小草帽"},{lv:4,name:"星光徽章"}],ls=new I;function An(i,t,e,n,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;ls.copy(t),ls[n]=0,ls.normalize();const l=.5*o/(o+a),h=1-ls.angleTo(i)/c;return Math.sign(ls[e])===1?h*l:a/(o+a)+l+l*(1-h)}class o_ extends Vn{constructor(t=1,e=1,n=1,r=2,s=.1){if(r=r*2+1,s=Math.min(t/2,e/2,n/2,s),super(1,1,1,r,r,r),r===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new I,c=new I,l=new I(t,e,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,d=h.length/6,g=new I,x=.5/r;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(a.fromArray(h,m),c.copy(a),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),h[m+0]=l.x*Math.sign(a.x)+c.x*s,h[m+1]=l.y*Math.sign(a.y)+c.y*s,h[m+2]=l.z*Math.sign(a.z)+c.z*s,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/d)){case 0:g.set(1,0,0),u[p+0]=An(g,c,"z","y",s,n),u[p+1]=1-An(g,c,"y","z",s,e);break;case 1:g.set(-1,0,0),u[p+0]=1-An(g,c,"z","y",s,n),u[p+1]=1-An(g,c,"y","z",s,e);break;case 2:g.set(0,1,0),u[p+0]=1-An(g,c,"x","z",s,t),u[p+1]=An(g,c,"z","x",s,n);break;case 3:g.set(0,-1,0),u[p+0]=1-An(g,c,"x","z",s,t),u[p+1]=1-An(g,c,"z","x",s,n);break;case 4:g.set(0,0,1),u[p+0]=1-An(g,c,"x","y",s,t),u[p+1]=1-An(g,c,"y","x",s,e);break;case 5:g.set(0,0,-1),u[p+0]=An(g,c,"x","y",s,t),u[p+1]=1-An(g,c,"y","x",s,e);break}}}function He(i,t=0,e=0,n=0){const r=new de;return r.position.set(t,e,n),i.add(r),r}function ee(){const i=[],t=[],e=[],n=[],r=new I,s=new $t,o=new Gt;function a(u,d,g=0,x=0,m=0,p=1,v=1,M=1,_=0,S=0,w=0){var P;const A=new Lt(d),C=u.attributes.position,y=u.attributes.normal,b=i.length/3;s.makeRotationFromEuler(new Pn(S,w,_,"YXZ")),s.scale(r.set(p,v,M)).setPosition(g,x,m),o.getNormalMatrix(s);for(let N=0;N<C.count;N++){r.fromBufferAttribute(C,N).applyMatrix4(s),i.push(r.x,r.y,r.z),r.fromBufferAttribute(y,N).applyNormalMatrix(o),t.push(r.x,r.y,r.z);const B=.89+.11*r.y;e.push(A.r*B,A.g*B,A.b*B)}for(let N=0;N<(((P=u.index)==null?void 0:P.count)??C.count);N++)n.push(b+(u.index?u.index.array[N]:N));u.dispose()}function c(u,d,g,x,m,p=m,v=m,M=0,_=0,S=0,w=12){a(new Ne(1,w,Math.max(5,w*2/3|0)),u,d,g,x,m,p,v,M,_,S)}function l(u,d,g,x,m,p,v,M=0,_=0,S=0,w=0){a(M?new o_(m,p,v,1,M):new Vn(m,p,v),u,d,g,x,1,1,1,_,S,w)}function h(u,d,...g){const x=new bh(g.map(m=>new I(...m)));a(new Kc(x,g.length===2?1:g.length*3,d,6),u)}function f(u,d=!0,g=!1,x=new Yt({vertexColors:!0,roughness:.84})){const m=new we;for(const[v,M]of Object.entries({position:i,normal:t,color:e}))m.setAttribute(v,new Zt(M,3));m.setIndex(n);const p=new Pt(m,x);return p.castShadow=d,p.receiveShadow=g,u.add(p),p}return{ball:c,box:l,line:h,shape:a,mesh:f}}function Fo(i,t,e,n=0){const r=new Wr(1,24).rotateX(-Math.PI/2),s=new Pt(r,new Ln({vertexShader:"varying vec2 st;void main(){st=2.*uv-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 st;void main(){float f=1.-dot(st,st);gl_FragColor=vec4(.19,.105,.06,.38*f*f);}",transparent:!0,depthWrite:!1}));return s.position.set(0,.028,n),s.scale.set(t,1,e),i.add(s),s}function zo(i){return()=>(i=i*16807%2147483647)/2147483647}const Uh=["M-16 17 Q-18 11 -12 11 Q-6 9 -4 10 T5 10 Q9 10 13 14","M-12 11 C-3 4 -15 -12 -4 -16 S10 -11 20 -16 L25 -21","M-16 12 Q-22 11 -21 5","M12 14 C10 8 18 5 23 6 Q32 6 29 16","M-4 -16 Q-9 -18 -8 -24","M-15 12 Q-6 13 -4 19 T-12 28"];function a_(){const i=zo(81),t=1536,e=document.createElement("canvas");e.width=e.height=t;const n=e.getContext("2d");n.translate(t/2,t/2),n.scale(t/(2*Ee),t/(2*Ee));function r(o,a,c,l,h){n.fillStyle=h,n.beginPath(),n.ellipse(o,a,c,l,0,0,Math.PI*2),n.fill()}n.fillStyle="#90c55d",n.fillRect(-44,-44,88,88);for(const[o,a,c]of[[-3,-16,"#c1d869"],[22,-18,"#71b397"],[20,14,"#71c488"],[-16,12,"#a9d255"]]){const l=n.createRadialGradient(o,a,3,o,a,23);l.addColorStop(0,c),l.addColorStop(1,c+"00"),n.fillStyle=l,n.fillRect(o-24,a-24,48,48)}for(let o=0;o<3600;o++){const a=.2+i()*1.5;r(i()*88-44,i()*88-44,a,a*.7,o%2?"#58935021":"#fff67425")}n.lineCap=n.lineJoin="round";for(const[o,a]of[[3.8,"#c6c45b75"],[3.1,"#d5be6f91"],[2.6,"#e0bc74"],[2.2,"#efcc88"],[1.4,"#f4d38a"]]){n.lineWidth=o,n.strokeStyle=a;for(const c of Uh)n.stroke(new Path2D(c));for(const c of Fe)r(c.x,c.z,2.8+o*.62,1.48+o*.62,a)}for(let o=0;o<25e3;o++){const a=.025+i()**3*.24;r(i()*88-44,i()*88-44,a,a*(.25+i()*.55),o%2?"#74502917":"#ffffb836")}const s=new Mh(e);return s.colorSpace=mn,s.anisotropy=4,s}function c_(){const i=zo(63),t=new de,e=new xn({vertexColors:!0});function n(a){return["pine","birch","oak","cedar"].map((c,l)=>{const h=ee(),f=l===1,u=f?16772560:8409135;if(h.shape(new Se(.13,.315,3.45,9),u,0,1.53,0),f&&!a)for(let m=0;m<10;m++)h.ball(7623751,.18*Math.sin(m*4),.22+m*.2,.18*Math.cos(m*4),.107,.036,.096,0,0,0,6);if(l===0||l===3){const m=l===0?[1925202,2523241,3839591,6532458]:[2318663,3967057,6924101,9487178];for(let p=0;p<4;p++){const v=1.76-.32*p,M=1.28+p*1.15,_=new Se(.03,v,2.55,a?9:16,a?1:2),S=_.attributes.position;for(let w=0;w<S.count;w++){const A=Math.atan2(S.getZ(w),S.getX(w)),C=Math.pow(.5-S.getY(w)/2.55,3),y=1+C*(.045+.12*Math.cos(8*A));S.setXYZ(w,S.getX(w)*y,S.getY(w)-C*(.15*Math.cos(8*A)+.11*Math.sin(3*A)),S.getZ(w)*y)}_.computeVertexNormals(),h.shape(_,m[p],0,M+1.12,0,1,1,1,0,0,p*.43)}}else{const m=f?[4556599,7450169,9488190,11786570]:[13196603,15565124,16756025,16762699];for(let p=0;p<10;p++){const v=p*2.4,M=p<6?1.07:.64,_=M*Math.sin(v),S=M*Math.cos(v),w=2.72+i()*.55+(p<6?0:1.06);!a&&p<6&&h.line(u,.105,[0,1.55,0],[_,w-.23,S]),h.ball(m[p<6?p%2:1+p%2],_,w,S,1.18,1.08,1.03,.2,0,v,a?5:8)}if(h.ball(m[3],0,4.58,0,1.3,1,1.24),!a)for(let p=0;p<25;p++){const v=p*2.4;h.ball(m[2],1.91*Math.sin(v),3.18+i()*.5,1.91*Math.cos(v),.26,.18,.21,.34,0,v,6)}}const d=h.mesh(t,!0,!1,e),{normal:g,color:x}=d.geometry.attributes;for(let m=0;m<g.count;m++){const p=.49+.38*g.getY(m)+.21*g.getX(m);x.setXYZ(m,x.getX(m)*p,x.getY(m)*p,x.getZ(m)*p)}return d})}const r=n(!1),s=n(!0),o=(a,c)=>{const l=["pine","birch","oak","cedar"].indexOf(a),h=r[l].clone();return h.full=r[l].geometry,h.coarse=s[l].geometry,h.scale.setScalar(c),h};return o.light=a=>e.color.setScalar(a),o}function l_(i,t,e){const n=zo(487),r=[],s=[];function o(u,d,g,x){r.push(...d,...g,...x);const m=new Lt(u);for(const p of[.55,.8,1.18])s.push(m.r*p,m.g*p,m.b*p)}for(let u=0;u<9;u++){const d=u*2.4,g=.23*Math.cos(d),x=.23*Math.sin(d);o(u%2?11196994:6466622,[g-.052,-.05,x-.02],[g+.052,0,x+.02],[g*1.5,.12+n()*.26,x*1.5])}const a={value:0},c=new xn({vertexColors:!0,side:sn});c.onBeforeCompile=u=>{u.uniforms.time=a,u.vertexShader=`uniform float time;
`+u.vertexShader.replace("#include <begin_vertex>",`
      vec3 transformed = position;
      transformed.x += position.y * .28 * sin(time*2.2 + instanceMatrix[3].x*.91 + instanceMatrix[3].z*.35);
    `)};const l=new $t,h=new Lt;function f(u,d){const g=new we;g.setAttribute("position",new Zt(r,3)),g.setAttribute("color",new Zt(s,3));const x=new Map;for(let m=0;m<u;m++){const p=n()*80-40,v=n()*80-40;if(Math.abs(p+16)<1.95&&v>15.5&&v<24)continue;const M=(p+4)**2+(v+16)**2<111;if(e(p,v)||Fe.some(y=>(p-y.x)**2+(v-y.z)**2<(d?12:17)))continue;const _=Math.abs(v-10)<1.6&&p>-16&&p<13||Math.abs(p+9)<1.3&&v>-16&&v<10;if(!d&&!M&&Math.sin(p*1.13)+Math.cos(v*1.35)<.48)continue;const S=(.52+n()*.79)*(_?.3:.83);l.makeRotationY(n()*6.28).scale(new I(S,S,S)).setPosition(p,t(p,v),v);const w=Math.floor((p+40)/10)+8*Math.floor((v+40)/10);x.has(w)||x.set(w,[]);const A=x.get(w),C=d?16777215:[16776169,16755094,16768850][m%3];A.push(...l.elements,.69+n()*.48,C)}for(const m of x.values()){const p=new Hn(g,c,m.length/18);for(let v=0;v<p.count;v++)p.setMatrixAt(v,l.fromArray(m,v*18)),p.setColorAt(v,h.setHex(m[v*18+17]).multiplyScalar(m[v*18+16]));i.add(p)}r.length=s.length=0}f(15400,!0);{for(let d=0;d<4;d++){const g=.32*Math.sin(2*d),x=.31*Math.cos(2*d),m=.19+n()*.28;o(5018926,[g-.03,0,x],[g+.03,0,x],[g,m,x]);for(let p=0;p<6;p++){const v=Math.PI*p/3,M=v+Math.PI/3,_=S=>[g+.12*Math.cos(S),m+.058+.07*Math.sin(S),x+.065*Math.sin(S)];o(16777215,[g,m,x],_(v),_(M)),o(16777215,_(v),_(M),[g+.156*Math.cos(v+.52),m+.074+.089*Math.sin(v+.52),x+.08*Math.sin(v+.52)])}o(16756258,[g-.06,m,x+.03],[g+.06,m,x+.03],[g,m+.109,x+.03])}f(5490,!1)}return(u,d)=>{a.value=u,c.color.setScalar(d)}}function u_(i,t){const e=new Map;for(const{object:o}of t){o.updateMatrix();for(const a of[o.full,o.coarse])e.has(a)||e.set(a,[]),e.get(a).push(o)}const n=[];for(const[o,a]of e){const c=new Hn(o,a[0].material,a.length);c.castShadow=!0,c.instanceMatrix.setUsage(id),c.frustumCulled=!1,i.add(c),n.push({mesh:c,stems:a})}const r=new Uo,s=new $t;for(const{object:o}of t){const a=o.position.clone();a.y+=3*o.scale.y,o.bounds=new Di(a,4.1*o.scale.y)}return(o,a,c)=>{o.updateMatrixWorld(),r.setFromProjectionMatrix(s.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse));for(const{mesh:l,stems:h}of n){let f=0;for(const u of h)!u.visible||u.geometry!==l.geometry||(u.position.distanceToSquared(a)<(c+8)**2||r.intersectsSphere(u.bounds))&&l.setMatrixAt(f++,u.matrix);l.count=f,l.visible=f>0,l.instanceMatrix.needsUpdate=!0}}}const Ti={x:20,z:14,rx:7.4,rz:5.8},Xe={x:13.35,z:14,w:4.2,d:2.5,y:.7},Zi={x:4,z:10,w:6.2,d:3.6,y:.56};function Oo(i,t){const e=2+Math.sin(t*.14)*2.2;return t<-4||t>Ee-4?99:Math.abs(i-e)}function el(i,t){return Math.abs(i-Zi.x)<Zi.w*.5&&Math.abs(t-Zi.z)<Zi.d*.42}function Bo(i,t){return Math.abs(i-Xe.x)<Xe.w*.5&&Math.abs(t-Xe.z)<Xe.d*.5}function Ni(i,t){if(el(i,t)||Bo(i,t))return!1;const e=(i-Ti.x)/(Ti.rx-.3),n=(t-Ti.z)/(Ti.rz-.3);return e*e+n*n<1||t>-2&&t<Ee-6&&Oo(i,t)<1.95}function ce(i,t){return el(i,t)?Zi.y:Bo(i,t)?Xe.y:Nh(i,t)}function Nh(i,t){let e=.45+Math.sin(i*.08)*Math.cos(t*.08)*.45+Math.sin(i*.18+t*.12)*.16;const n=Math.hypot(i-21,t+18);if(n<18){const l=Math.max(0,1-n/18);e+=l*l*3.8}for(const l of Fe){const h=Math.hypot(i-l.x,t-l.z);if(h<9.5){const f=l.id==="summit_camp"?3.4:.42,u=Math.max(0,1-h/9.5);e=e*(1-u*u)+f*(u*u)}}e=Math.max(.22,e);const r=(i-Ti.x)/Ti.rx,s=(t-Ti.z)/Ti.rz,o=r*r+s*s;if(o<1.2){const l=Math.max(0,1-o/1.2);e=e*(1-l*1.15)+-1.5*Math.min(1,l*1.15)}const a=Oo(i,t);if(a<3.4){const l=Math.max(0,1-a/3.4);e=e*(1-l*.95)+-1.35*(l*.95)}const c=Math.max(Math.abs(i),Math.abs(t));if(c>Ee-8){const l=(c-(Ee-8))/8;e+=l*l*4.5}return e}function h_(){const i=Ee*2,t=96,e=new ir(i,i,t,t);e.rotateX(-Math.PI/2);const n=e.attributes.position,r=[],s=new Lt;for(let c=0;c<n.count;c++){const l=n.getX(c),h=n.getZ(c),f=Nh(l,h);n.setY(c,f);const u=.95+.045*Math.cos(l*1.8+Math.sin(h))*Math.sin(h*1.9);f<-.18||Oo(l,h)<2.64?s.setHex(16767401):s.setScalar(u),r.push(s.r,s.g,s.b)}e.setAttribute("color",new Zt(r,3)),e.computeVertexNormals();const o=new $r({map:a_(),vertexColors:!0}),a=new Pt(e,o);return a.receiveShadow=!0,a}function f_(){const i=new de,t=new ir(Ee*1.9,Ee*1.9);t.rotateX(-Math.PI/2);const e=new Yt({color:4104894,roughness:.16,metalness:.25,transparent:!0,opacity:.82}),n=new Pt(t,e);n.position.y=-.38,n.receiveShadow=!0,i.add(n);const r=new Hn(new Vn,new Yt({roughness:.82}),96),s=new $t;let o=0;function a(f,u,d,g,x,m,p){r.setMatrixAt(o,s.makeScale(g,x,m).setPosition(f,u,d)),r.setColorAt(o++,new Lt(p))}for(const f of[Zi,Xe]){const{x:u,z:d,y:g,w:x,d:m}=f,p=Math.ceil(x/.34);for(let v=0;v<p;v++)a(u+x*((v+.5)/p-.5),g-.08,d,x/p-.014,.16,m+.046*Math.cos(v*4),[12354123,11695175,14063960,13078104][v%4]);for(const v of[-1,1]){const M=d+v*(m/2-.12);a(u,g-.23,M,x,.18,.21,7356967);const _=f===Xe?2:4;for(let S=0;S<=_;S++){const w=u+(x-.36)*(S/_-.5),A=g+(f===Xe?.3:.71);a(w,(A-1.5)/2,M,.19,A+1.5,.19,7749924),a(w,A,M,.21,.062,.21,15516561),a(w,A-.12,M,.22,.088,.22,5257769)}f===Zi&&a(u,g+.56,M,x,.105,.13,10047021)}}r.count=o,r.receiveShadow=r.castShadow=!0,i.add(r);const c=[16773826,16230584,16765286,10146260,16752488],l=new Ui(.18,0),h=new Hn(l,new Yt({roughness:.7}),65);for(let f=0;f<65;f++){const u=f*2.3999%(Math.PI*2),d=2+f%11*.95,g=-4+Math.cos(u)*d,x=-16+Math.sin(u)*d;h.setMatrixAt(f,s.makeTranslation(g,ce(g,x)+.16,x)),h.setColorAt(f,new Lt(c[f%c.length]))}return i.add(h),{group:i,water:n}}const We={x:-9.3,z:13.8,name:"林边小菜地"},Fh=["berry","herb","mushroom"],To=i=>(i==null?void 0:i.growth)>=1;function d_(i,t,e){if(!Number.isInteger(t)||t<0||t>2)return;const n=i.garden??(i.garden=[null,null,null]),r=n[t];if(!r&&Fh.includes(e))return n[t]={key:e,wet:i.weatherIdx===2,growth:0},"sown";if(!(!r||e)){if(!r.wet)return r.wet=!0,"watered";if(To(r))return i.inv[r.key]+=2,n[t]=null,i.stats.gathered++,"picked"}}function zh(i,t){if(!(!(t>0)||!i.garden))for(const e of i.garden)!e||To(e)||(i.weatherIdx===2&&(e.wet=!0),e.wet&&(e.growth=Math.min(1,e.growth+t/60)))}function p_(i,{read:t,modal:e,save:n,sfx:r}){const s=ee(),o=He(i,We.x,ce(We.x,We.z),We.z),a=[-1.51,0,1.51].map((l,h)=>{const f=He(o,0,0,l);s.box(7815465,0,.143,l,1.34,.235,1.3);for(const M of[-1,1])s.box(12022073,M*.687,.095,l,.111,.427,1.428),s.box(14920545,0,.095,l+M*.664,1.3,.427,.104);const u=ee(),d=ee(),g=ee();for(let M=0;M<5;M++){const _=.4*Math.sin(M*2.4),S=.4*Math.cos(M*2.4);u.ball(5278266,_,.29,S,.246,.325,.242,_),u.ball(10404163,_*.74,.412,S*.86,.186,.249,.229,-_),d.ball(14962773,_,.537,S+.073,.151),g.ball(16768931,_,.18,S,.095,.23,.107),g.ball(11881764,_,.326,S,.209,.147,.201),g.ball(16770230,_,.439,S,.076,.039,.073)}const x=u.mesh(f),m=g.mesh(f),p=d.mesh(f),v=new Pt(new Vn(1.27,.025,1.22),new $r);v.position.y=.26,f.add(v);for(const M of[x,m,p])M.position.y=.26;return M=>{var S;const _=(S=M.garden)==null?void 0:S[h];v.material.color.setHex(_!=null&&_.wet?4729113:9458478),x.visible=!!_&&_.key!=="mushroom",p.visible=(_==null?void 0:_.key)==="berry"&&To(_),m.visible=(_==null?void 0:_.key)==="mushroom",_&&(m.visible?m:x).scale.setScalar(.29+.71*_.growth)}});s.mesh(o,!0,!0);function c(){const l=t();e(We.name,`<p>选一包种子，浇水后生长一小时。下雨会自动浇水。</p>
      ${a.map((h,f)=>{var x;const u=(x=l.garden)==null?void 0:x[f],d=(m,p="")=>`<button class="btn-warm btn-sm" data-plot="${f}" data-key="${p}">${m}</button>`,g=u?`${be[u.key].icon} ${be[u.key].name} ${u.wet?To(u)?d("收获 ×2"):Math.floor(u.growth*100)+"%":d("浇水")}`:Fh.map(m=>d(be[m].icon+" "+be[m].name,m)).join("");return`<section class="modal-tile crop"><b>${f+1}</b> ${g}</section>`}).join("")}`),document.querySelectorAll("[data-plot]").forEach(h=>h.onclick=()=>{d_(l,+h.dataset.plot,h.dataset.key)&&(r.gather(),n(),c())})}return{open:c,update(l,h){zh(l,h);for(const f of a)f(l)},prompt(l){return Math.abs(l.x-We.x)<2.25&&Math.abs(l.z-We.z)<2.56}}}const Yn=[{id:"post",icon:"🦝",name:"邮差阿栗",x:-14.23,z:15.85,food:"roastBerry",gift:"风车信箱",line:"最后一封信是给你的。要不要在这里办一场星灯晚餐？我想闻闻浆果烤出糖汁的味道。",thanks:"我来挂风车信箱。去花谷看看吧，绒绒一直在等人尝她种的香草。"},{id:"garden",icon:"🐰",name:"花匠绒绒",x:-2.23,z:-12.15,food:"shroomSoup",gift:"花篮",line:"山里的夜很凉。两朵蘑菇、一把香草，就能熬一锅热汤。",thanks:"我会带花来。山顶的熊师傅说，要是有人能钓到鲜鱼，他就带上压箱底的餐具。"},{id:"chef",icon:"🐻",name:"熊师傅",x:21.77,z:-12.15,food:"grilledFish",gift:"野餐布",line:"我的第一份工作是在松湖摆渡。把鱼皮烤到焦脆，才有小时候的香味。",thanks:"好香！野餐布和餐具就交给我。我们在向阳主营地的篝火边碰头。"}],si=(i,t)=>{var e;return(e=i.friends)==null?void 0:e[t.id]},Tc=i=>Yn.every(t=>si(i,t)),bs=i=>i.supperDay===i.day,nl=(i,t)=>i.inv[t.food]>0?[]:Object.entries(Cs.find(e=>e.id===t.food).need).filter(([e,n])=>!(i.inv[e]>=n));function m_(i,t){var n,r;if(((n=si(i,t))==null?void 0:n.day)===i.day||nl(i,t).length)return!1;if(i.inv[t.food]>0)i.inv[t.food]--;else{for(const[s,o]of Object.entries(Cs.find(a=>a.id===t.food).need))i.inv[s]-=o;i.stats.cooked++}const e=Math.min(3,(((r=si(i,t))==null?void 0:r.hearts)||0)+1);return(i.friends??(i.friends={}))[t.id]={hearts:e,day:i.day},e>1&&(i.inv.starberry+=e-1),!0}function g_(i){return!Tc(i)||bs(i)||Math.hypot(i.player.x+16,i.player.z-12)>6.5?!1:(i.supperDay=i.day,i.inv.starPicnic++,i.pet.bond=Math.min(100,i.pet.bond+16),!0)}function x_(i,t){var o;const e=Yn.find(a=>!si(i,a));if(!e)return i.supperDay?null:{...Fe[0],hint:"回主营地，点亮星灯"};const n=(o=nl(i,e)[0])==null?void 0:o[0];if(!n)return{...e,hint:["招待邮差阿栗","给绒绒送蘑菇汤","给熊师傅送烤鱼"][Yn.indexOf(e)]};if(n==="fish")return{...Xe,name:"松湖栈道",hint:"去湖边钓一条鱼"};let r,s=1/0;for(const a of t){if(a.type!==n||a.picked)continue;const c=(a.x-i.player.x)**2+(a.z-i.player.z)**2;c<s&&(r=a,s=c)}return{...r??e,name:be[n].name,hint:{wood:"捡些干柴",herb:"采一株风铃草药",berry:"收集山野浆果",mushroom:"在林下找蘑菇"}[n]}}const Oh=[{...Fe[0],icon:"🦝",label:"主营地",dx:-10,dz:7},{...Fe[1],icon:"🐰",label:"花谷",dx:-6,dz:-7},{...Fe[2],icon:"🐻",label:"山顶",dx:4,dz:-7},{...We,icon:"🌱",label:"菜地",dx:0,dz:9},{...Xe,name:"松湖栈道",icon:"🎣",label:"松湖",dx:7,dz:7}];function __(i,t){const e=zo(17),r=[[-36,-21],[-27,0],[-27,32],[-3,33],[9,4],[33,1],[35,-13],[30,30],[-35,10]].flatMap(([a,c])=>Array.from({length:7},(l,h)=>{const f=a+e()*10-5,u=c+e()*9-4;return`<use href="#pine" x="${f}" y="${u}" fill="${["#348265","#215f56","#6ea14f"][h%3]}"/>`})).join(""),s=Oh.map((a,c)=>{const l=a.x+a.dx,h=a.z+a.dz;return`<g role="button" tabindex="0" aria-label="${a.name}" data-stop="${c}">
      <path d="M${a.x} ${a.z}L${l} ${h}" stroke="#885539" stroke-width=".7"/>
      <circle cx="${a.x}" cy="${a.z}" r=".95" fill="#885539"/>
      <g transform="translate(${l} ${h})">
        <circle r="4.9" fill="#fffae2" stroke="#895b38" stroke-width=".52"/>
        <rect x="-7.2" y="3.8" width="14.4" height="4.96" rx="1.8" fill="#315948"/>
        <text text-anchor="middle" y="2.1" font-size="6">${a.icon}</text>
        <text x="0" y="7.4" fill="#fff9dc" text-anchor="middle" font-size="3.4" font-weight="bold">${a.label}</text>
        <rect x="-7.4" y="-5" width="14.8" height="14" fill="transparent"/>
      </g></g>`}).join(""),o=t?`<path d="M${i.player.x} ${i.player.z}L${t.x} ${t.z}" stroke="#8a4927" stroke-width=".67" stroke-dasharray="1 1"/><circle cx="${t.x}" cy="${t.z}" r="2.74" stroke="#e45e28" stroke-width=".83" fill="#ffe39491"/>`:"";return`<svg class="pocket" viewBox="-44 -44 88 88" aria-label="山谷地图">
    <defs>
      <g id="pine"><path stroke="#824d2a" stroke-width=".67" d="M0 0v2"/><path d="M-2 1L0 -4L2 1z"/><path d="M-1.6 -1L0 -5L1.6 -1z"/></g>
      <g id="summit"><path d="M-8 4L0 -8L8 4Z" fill="#758e88"/><path d="M0 -8L8 4H0Z" fill="#516e72"/>
        <path d="M-3.6 -2.6L0 -8L3.9 -2.1L1 -3L0 -1L-1.2 -3.3Z" fill="#fff6dc"/></g>
    </defs>
    <rect x="-44" y="-44" width="88" height="88" rx="4" fill="#c5db89"/>
    <path d="M-44 -40Q-12 -44 44 -39V-17Q32 -9 22 -12T-5 -18Q-34 -8 -44 -21Z" fill="#91ba85"/>
    <path d="M-39 -33Q-20 -25 2 -32T41 -32" stroke-width="9" fill="none" stroke="#659a76"/>
    ${[...Array(7)].map((a,c)=>`<use href="#summit" x="${c*11-33}" y="${-31+Math.sin(c*3.8)*3}"/>`).join("")}
    <path d="M-43 42Q-41 26 -24 30T15 31Q35 33 42 8V42Z" fill="#8ebb6e"/>
    <ellipse cx="-6" cy="-15" rx="15" ry="10" fill="#ebcf80"/>
    ${Array.from({length:38},()=>`<circle cx="${e()*22-18}" cy="${e()*12-20}" r=".66" fill="${e()>.5?"#ec8564":"#fff9d6"}"/>`).join("")}
    ${r}
    <ellipse cx="20" cy="14" rx="8.3" ry="6.3" stroke="#fff0af" stroke-width="1.16" fill="#52b0c0"/>
    <path d="M1 -4 Q6 9 2 22 T1 40" stroke="#52b0c0" stroke-width="4.5" fill="none"/>
    <path d="M17 14q1 -1 2 0t2 0m-1 -3q1 -1 2 0t2 0" fill="none" stroke="#d1fbf0" stroke-width=".55"/>
    ${Uh.map(a=>`<path d="${a}" fill="none" stroke="#fff0c2" stroke-width="2" stroke-linecap="round"/>`).join("")}
    <path stroke="#946039" stroke-width="2.8" stroke-dasharray=".9 .3" d="M1 10H7"/>
    ${s}
    <g pointer-events="none">${o}
      <circle cx="${i.player.x}" cy="${i.player.z}" r="1.65" fill="#15548b" stroke="white" stroke-width=".52"/>
      <rect x="-43" y="-43" width="86" height="86" rx="3" stroke="#746f47" stroke-width=".45" stroke-dasharray=".9 .72" fill="none"/>
    </g>
  </svg>`}const Rr=3875624,Xn=16771258,Ei=13847340,vs=16760631;function v_(i,t,e){const n=[11697496,16769985,11692352][e],r=[1468273,14967394,4741252][e],s=He(i,t.x,ce(t.x,t.z),t.z),o=He(s),a=He(o,0,1.19,0),c=He(a,0,.036,0);Fo(s,.62,.42);const l=ee(),h=ee(),f=ee();l.ball(r,0,.57,0,.383,.425,.32),l.ball(Xn,0,.828,0,.368,.091,.31),e?(l.ball(Xn,0,.553,.231,.28,.299,.146),l.box(r,0,.491,.38,.24,.146,.019),l.ball(Ei,0,.803,.317,.104,.078,.052)):(l.line(6698531,.05,[-.3,.81,.16],[0,.62,.334],[.32,.42,.17]),l.box(11359538,.26,.402,.276,.36,.28,.21,.065,0,0,.32),l.box(Xn,.26,.454,.39,.231,.096,.019,0,0,.32)),h.ball(n,0,0,0,.545,.485,.469),h.ball(Xn,0,-.126,.356,.318,.195,.162);for(const d of[-1,1])l.ball(Rr,d*.178,.115,.065,.153,.119,.205),e===1?(h.ball(n,d*.215,.516,0,.133,.418,.149,-d*.19),h.ball(15834260,d*.215,.524,.072,.082,.358,.096,-d*.19)):(h.ball(n,d*.389,.32,0,.182,.194,.152),h.ball(e?8732969:Rr,d*.389,.32,.079,.121,.129,.097)),e||h.ball(5715247,d*.236,.019,.353,.235,.176,.108,-d*.38,0,d*.38),f.ball(Rr,d*.213,0,.449,.048,.072,.039),f.ball(16777215,d*.21-.013,.026,.484,.015),h.ball(16747379,d*.318,-.092,.383,.084,.039,.032,0,0,d*.42),h.line(Rr,.012,[0,-.14,.518],[d*.053,-.164,.515],[d*.099,-.13,.511]);if(h.ball(e===1?14247254:Rr,0,-.069,.508,.084,.059,.045),!e)h.ball(r,0,.418,.045,.442,.222,.415),h.ball(r,0,.351,.345,.417,.052,.317),h.box(vs,0,.491,.467,.179,.106,.024,.011);else if(e===2){h.shape(new Se(.36,.29,.3,16),16774616,0,.538,0);for(let d=-1;d<=1;d++)h.ball(16774616,d*.22,.705,0,.235,.218,.31)}else{for(let d=0;d<6;d++)h.ball(Ei,.334+.114*Math.cos(d*1.047),.352+.114*Math.sin(d*1.047),.22,.088);h.ball(vs,.334,.352,.287,.091)}l.mesh(o),h.mesh(a),f.mesh(c);const u=[-1,1].map(d=>{const g=He(o,d*.329,.727,0),x=ee();return x.ball(r,d*.058,-.119,0,.127,.181,.146,d*.4),x.ball(n,d*.114,-.28,.019,.112,.143,.122,d*.4),x.mesh(g),g});return(d,g)=>{const x=Math.hypot(g.player.x-t.x,g.player.z-t.z)<4.4,m=bs(g),p=m?[-18.61,-14.63,-13.26][e]:t.x,v=m?[16.53,16.43,16.63][e]:t.z;s.visible=g.started,s.position.set(p,ce(p,v),v),s.rotation.y=m?.18-.17*e:x?Math.atan2(g.player.x-p,g.player.z-v):Math.sin(d*.7+e)*.61,c.scale.y=.09+.91*Math.min(1,Math.abs((d+e*.43)%3.1-1.5)*11),a.rotation.z=Math.sin(d*1.9+e)*.096,u[0].rotation.z=x||m?-1.96+.37*Math.sin(d*7):-.09,u[1].rotation.z=.11+.11*Math.sin(d*2.2+e),o.position.y=(x||m?.064:.023)*Math.abs(Math.sin(d*2.93+e))}}function M_(i){const t=Yn.map((f,u)=>v_(i,f,u)),e=Yn.map((f,u)=>He(i,[-20.4,-16.47,-15.94][u],.44,[13.8,12.77,14.96][u])),n=ee(),r=ee(),s=ee(),o=ee();n.box(8209714,0,.66,0,.16,1.5,.16),n.box(Ei,0,1.25,0,.78,.57,.77,.135),n.box(Rr,0,1.33,.39,.52,.077,.034),n.line(Xn,.031,[0,1.5,0],[0,2.2,0]),n.mesh(e[0]);const a=He(e[0],0,2.12,.12);for(let f=0;f<4;f++){const u=f*Math.PI/2;r.box([vs,Ei,Xn,2797458][f],Math.cos(u)*.23,Math.sin(u)*.23,0,.44,.183,.071,.023,u,.4)}r.ball(Xn,0,0,.04,.093),r.mesh(a),s.shape(new Se(.41,.29,.44,12),11951152,0,.21,0);for(let f=0;f<24;f++){const u=.32*Math.sin(f*2.4),d=.32*Math.cos(f*2.4),g=.58+Math.cos(f)*.187;s.ball(6264118,u,.435,d,.16,.219,.169),s.ball([Ei,vs,Xn][f%3],u,g,d,.124)}s.mesh(e[1]);for(let f=0;f<8;f++)for(let u=0;u<5;u++)o.box((f+u)%2?15562851:Xn,.388*(f-3.5),.007,.36*(u-2),.389,.063,.361);for(let f=-1;f<2;f++)o.ball(Xn,f*.94,.091,0,.32,.044,.32),o.ball([Ei,vs,6723392][f+1],f*.94,.17,0,.194,.086,.16);o.mesh(e[2]);const c=ee(),l=ee();for(let f=0;f<35;f++){const u=Math.sin(f*2.4)*14,d=-3-f%7*3,g=2.7+f*3.74%10;l.ball(f%2?16757544:16772504,u,g,d,.239,.362,.239),c.box(Ei,u,g-.32,d,.31,.084,.31),c.box(Ei,u,g+.32,d,.31,.084,.31)}const h=He(i,-16,0,12);return c.mesh(h,!1),l.mesh(h,!1,!1,new xn({vertexColors:!0,toneMapped:!1})),(f,u)=>{a.rotation.z=u*1.93,t.forEach((d,g)=>{d(u,f),e[g].visible=!!si(f,Yn[g])}),h.visible=bs(f),h.position.y=Math.sin(.72*u)*.64,h.rotation.y=Math.sin(u*.23)*.19}}function y_({portrait:i,read:t,items:e,modal:n,close:r,sfx:s,save:o,addXP:a,remote:c,refresh:l}){const h=S=>document.getElementById(S),f=S=>{var w;return"♥".repeat(((w=si(t(),S))==null?void 0:w.hearts)||0).padEnd(3,"♡")},u=()=>Math.hypot(t().player.x+16,t().player.z-12)<6.5;let d;function g(){const S=t();return d&&Math.hypot(S.player.x-d.x,S.player.z-d.z)<2.15&&(d=null),d||x_(S,e)}const x=S=>{const w=t(),A=be[S.food];return`<div class="order"><span>${S.icon} ${S.name}</span><strong>${f(S)}</strong>
      <div>${A.icon} ${A.name}</div><div class="ingredients">${Object.entries(Cs.find(C=>C.id===S.food).need).map(([C,y])=>`<span class="${w.inv[C]<y?"missing":""}">${be[C].icon} ${w.inv[C]}/${y}</span>`).join("")}</div>
      </div>`};function m(){const S=t(),w=g(),A=Tc(S)&&!bs(S);n("星灯晚餐",`<div class="mapSpread">${__(S,w)}
      <div>${Yn.map(x).join("")}</div></div>
      <div class="trailHint">点图标导航</div><div class="trailHint">${(w==null?void 0:w.hint)??"每天都能招待老朋友，收下星光果实。"}</div>
      ${A?u()?'<button class="btn-warm btn-lg" id="banquet">点亮星灯</button>':"<p>回主营地，点亮星灯</p>":""}`),h("banquet")&&(h("banquet").onclick=p);for(const C of document.querySelectorAll("[data-stop]"))C.onclick=()=>{const y=Oh[+C.dataset.stop];d={...y,hint:y.name},S.trail&&(S.trail.active=!1),s.gather(),r()},C.onkeydown=y=>{(y.key==="Enter"||y.key===" ")&&C.onclick()}}function p(){const S=t();g_(S)&&(c()||(S.time=Math.max(1190,S.time),S.weatherIdx=3,S.weatherTimer=105),Object.assign(S.player,{x:-16,z:17.28,rotY:.08}),S.pet.jump=1,i(),s.discover(),a(95),r(),l(),o())}function v(S){if(!m_(t(),S))return;s.cook(),a(40),o(),l();const w=si(t(),S).hearts>1;n(S.icon+" "+S.name+"　"+f(S),`<div class="chat"><p>${w?"明天再来吧，树上的星光果又要熟了。":S.thanks}</p>
      <strong>🎁 ${w?"星光果实":S.gift}</strong>
      <button id="nextStop" class="btn-warm btn-lg">山谷地图</button></div>`),h("nextStop").onclick=m}function M(S){n(be[S.food].name,`<div class="chat"><p id="recipeTip">指针到金色区时起锅</p>
      <div class="heat"><i></i></div><button class="btn-warm btn-lg" id="serve">起锅</button></div>`);const A=document.querySelector(".heat i").animate([{left:"0%"},{left:"100%"}],{duration:1550-Yn.indexOf(S)*175,direction:"alternate",iterations:1/0});h("serve").onclick=()=>{Math.abs(A.effect.getComputedTiming().progress-.5)<=.18?v(S):(h("recipeTip").textContent="再试一次，食材还在锅里。",s.step())}}function _(S){s.greeting(Yn.indexOf(S));const w=t(),A=si(w,S),C=w.inv[S.food]>0,y=!nl(w,S).length,b=A?"今天还想和你一起做饭。我给你留了星光果。":S.line;n(S.icon+" "+S.name,`<div class="chat"><p>${b}</p>${x(S)}
      <button class="btn-warm btn-lg" id="shareDish">${y?C?"分享料理":"一起生火做饭":"山谷地图"}</button></div>`),h("shareDish").onclick=y?()=>C?v(S):M(S):m}return{map:m,talk:_,light:p,target:g,prompt(){const S=t();if(bs(S))return;const w=Yn.find(A=>{var C;return Math.hypot(A.x-S.player.x,A.z-S.player.z)<2.45&&((C=si(S,A))==null?void 0:C.day)!==S.day});if(w)return{kind:"neighbor",label:w.icon+" "+w.name,obj:w};if(Tc(S)&&u())return{kind:"supper",label:"点亮星灯"}}}}const yn=16772542,Rn=8736820,Ac=4012336,Yi=2652019,Pr=16757030;function Bh(i,t){return t.mesh(i,!1,!1,new xn({vertexColors:!0,toneMapped:!1}))}function b_(i,t){const e=He(i,-2.5,0,-1.15);e.rotation.y=.34;const n=ee(),r=ee(),s=ee(),o=t.tentColor,a=(u,d,g=1)=>[g*1.85*Math.cos(u),.11+g*2.6*Math.sin(u),d],c=(u,d)=>Array.from({length:15},(g,x)=>a(x*Math.PI/14,u,d));n.shape(new Se(1,1,3.35,28,1,!0,-Math.PI/2,Math.PI),o,0,.11,0,1.85,3.35/3.35,2.6,0,-Math.PI/2);for(const u of[-1,1])n.shape(new Wr(1,28,0,Math.PI),yn,0,.11,u*1.67,1.85,2.6,1,0,0,u<0?Math.PI:0),n.line(Rn,.026,[u*1.17,2.1,1.5],[u*2.52,.05,2.23]),n.box(Rn,u*2.52,.13,2.23,.074,.4,.09,.018,-u*.23),n.box(Yi,u*1.81,.207,0,.106,.34,3.42,.04),n.ball(o,u*1.005,.82,1.718,.23,.89,.145,-u*.12),n.box(Rn,u*.98,.79,1.74,.46,.117,.29,.055);for(const u of[-1.68,-.91,.9,1.7])n.line(yn,.04,...c(u,1.006));n.shape(new Wr(1,24,0,Math.PI),5843750,0,.1,1.682,1.1,1.94),n.line(o,.049,...c(1.7,.73).map(([u,d,g])=>[u*.8,d,g])),n.ball(10835766,0,1.92,1.7,.56,.108,.104),n.box(Yi,0,.091,1.96,1.94,.09,1.62,.035);for(let u=0;u<6;u++)n.box(u%2?yn:Pr,0,.143,1.92+u*.13,1.9,.012,.044);n.ball(Pr,-.31,.21,1.77,.47,.18,.22),n.mesh(e,!0,!0),Fo(e,3.14,2.7);const l=[[-5.2,3.6,-.08],[-1,4.35,-3.7],[4.28,3.52,-2.14],[4.75,3,2.36]];for(const[u,d,g]of l)s.box(Rn,u,d*.5,g,.128,d+.28,.128,.026),s.box(yn,u,d-.2,g,.14,.22,.14),s.ball(Pr,u,d+.14,g,.11);for(let u=0;u<3;u++){const d=g=>l[u].map((x,m)=>nn.lerp(x,l[u+1][m],g)-(m===1?.74*Math.sin(g*Math.PI):0));s.line(Ac,.022,...[0,.25,.5,.75,1].map(d));for(let g=1;g<12;g++){const[x,m,p]=d(g/12);g%2?(s.box(Rn,x,m-.053,p,.09,.146,.09),r.ball(16768902,x,m-.18,p,.105,.129,.105)):s.shape(new an(.21,.396,4),[Yi,o,yn,Pr][(g/2+u)%4],x,m-.202,p,1,1,1,Math.PI)}}const h=He(i,3.35,.04,.36);h.rotation.y=-.91;const f=ee();for(const u of[-1,1])f.line(Rn,.051,[u*.61,0,.46],[u*.61,1.42,-.65]),f.line(Rn,.051,[u*.61,0,-.51],[u*.61,.73,.49]),f.box(yn,u*.61,.81,0,.13,.078,1.05,.02),f.ball(Ac,u*.656,.443,.078,.054);f.box(Yi,0,.53,0,1.19,.103,1,.041),f.box(Yi,0,1,-.45,1.22,.89,.099,.035,0,-.35);for(const u of[-.43,-.34,.34,.43])f.box(yn,u,1,-.39,.056,.86,.014,0,0,-.35);f.mesh(h);for(let u=0;u<5;u++)s.box(13798213,1.01,.58,-1.21+u*.197,1.92,.089,.184,.02);for(const u of[.32,1.68])for(const d of[-1.12,-.5])s.box(Rn,u,.29,d,.11,.58,.11);for(const u of[.49,1.18])s.shape(new Se(.14,.13,.22,12),yn,u,.74,-.61),s.ball(6369571,u,.857,-.61,.125,.012,.125),s.shape(new Qi(.076,.022,5,10),yn,u+.151,.756,-.61);return s.box(o,1.6,.912,-1,.28,.59,.28,.098),s.box(yn,1.6,1.231,-1,.246,.076,.246,.03),s.mesh(i,!0,!0),Bh(i,r),e}function S_(i,t,e,n,r){const s=He(i,t,n,e),o=ee(),a=ee(),c=[12010022,3900532,3560299][r];o.box(Rn,0,.12,0,5.8,1.38,4.55);for(let l=0;l<10;l++)o.box(l%2?13075278:13735768,0,.92+.264*l,0,5.47,.27,4.11,.042);for(const l of[-1,1]){o.shape(new an(1,1,4),Rn,0,4.2,0,3,2.2,3),o.box(c,l*1.65,4.13,0,4.18,.32,5.56,.05,-l*.63);for(let h=-2.7;h<=2.8;h+=.52)o.box(16768672,l*1.65,4.28,h,4.16,.081,.075,.02,-l*.63);for(const h of[-1.56,1.56]){o.box(Ac,h,2.14,l*2.07,1.39,1.48,.18),a.box(16767878,h,2.14,l*2.17,1.1,1.23,.036),o.box(yn,h,2.14,l*2.2,.076,1.28,.07),o.box(yn,h,2.14,l*2.2,1.19,.09,.07),o.box(Yi,h,1.26,l*2.32,1.58,.36,.53);for(let f=0;f<6;f++)o.ball(f%2?16412742:Pr,h-.57+.23*f,1.52,l*2.33,.16)}o.box(Rn,l*2.54,1.84,2.5,.2,3.1,.2)}o.box(c,0,3.1,2.57,5.74,.15,1.4,0,0,.22),o.box(Yi,0,1.77,2.14,1.2,2,.19,.034),o.ball(Pr,.39,1.77,2.32,.097);for(let l=0;l<4;l++)o.box(9790011,0,.689-l*.18,2.43+l*.39,2.2,.26,.43);return o.box(Rn,1.69,4.95,-.6,.69,2.63,.74),o.box(yn,1.69,6.23,-.6,.84,.27,.91),o.mesh(s,!0,!0),Bh(s,a),s}const uo=16760721,us=4924964,E_=3284775,Tr=16770732,w_=10768423,Aa=16759882;function kh(i=2519919){const t=new de,e=He(t),n=He(e,0,1.51,.02),r=new Yt({vertexColors:!0,color:i,roughness:.93}),s=ee(),o=ee(),a=ee(),c=He(n),l=ee();Fo(t,.69,.46),s.ball(16777215,0,.82,0,.375,.43,.328),s.box(16777215,0,.72,0,.728,.41,.613,.14),s.mesh(e,!0,!1,r),o.box(2178627,0,.55,0,.678,.119,.546,.05),o.line(1390912,.025,[0,.55,.3],[0,.79,.34],[0,1.16,.25]);for(let g=0;g<3;g++)o.ball(Aa,0,.64+g*.14,.35,.031);for(const g of[-1,1])o.box(1394502,.212*g,.714,.296,.181,.146,.06,.028,.14*g,0,.39*g),o.box(16429908,.212*g,.764,.316,.189,.047,.05,.013,.14*g,0,.39*g),o.line(w_,.043,[g*.24,.79,.275],[g*.273,1.09,.191],[g*.238,1.148,0],[g*.24,1,-.26]),o.box(Aa,g*.25,.929,.274,.097,.072,.049,.01,0,0,.58*g);o.ball(12733223,0,1.135,0,.46,.16,.394),o.ball(15893304,0,1.18,.012,.445,.129,.387),o.box(14898216,.143,.955,.348,.158,.426,.075,.032,.25);for(const g of[.822,.879])o.box(Tr,.17,g,.39,.155,.024,.009,0,.25);o.mesh(e),l.box(6894367,0,.824,-.342,.726,.682,.358,.11),l.box(12806188,0,.808,-.379,.686,.636,.367,.1),l.box(8467992,0,.723,-.54,.573,.299,.177,.059),l.box(15046725,0,.768,-.584,.553,.173,.125,.048),l.box(16495959,0,.971,-.54,.71,.208,.131,.051),l.shape(new Se(.136,.136,.872,16),5603186,0,1.146,-.414,1,1,1,Math.PI/2);for(const g of[-1,1])l.shape(new Se(.146,.146,.058,16),us,.235*g,1.146,-.414,1,1,1,Math.PI/2),l.box(us,.207*g,.957,-.609,.067,.248,.024,.008),l.box(Aa,.207*g,.908,-.631,.091,.054,.033,.01),l.ball(Tr,.44*g,1.146,-.414,.012,.101,.101),l.ball(3497044,.45*g,1.146,-.414,.012,.063,.063);l.box(Tr,0,.77,-.655,.156,.094,.014,.007),l.shape(new an(.042,.062,3),3171155,0,.777,-.664);const h=l.mesh(e),f=[],u=[];for(const g of[-1,1]){const x=He(e,g*.172,.553,0),m=He(e,g*.384,1.016,0);f.push(m),u.push(x);const p=ee(),v=ee(),M=ee();p.ball(3224905,0,-.161,0,.143,.247,.152),p.box(5056545,0,-.489,.035,.274,.105,.394,.049),p.box(12147247,0,-.394,.035,.268,.181,.396,.079),p.box(6961189,0,-.317,-.009,.275,.134,.277,.052);for(const _ of[0,.05])p.box(Tr,0,-.356+_,.15-_,.136,.024,.039,.01);p.mesh(x),M.ball(16777215,.041*g,-.154,0,.142,.284,.142,g*.225),M.mesh(m,!0,!1,r),v.ball(1326659,g*.083,-.339,.008,.124,.084,.131),v.ball(uo,g*.087,-.432,.037,.108,.137,.113),v.ball(uo,g*.014,-.411,.095,.061),v.mesh(m)}a.ball(us,0,.014,-.063,.544,.497,.467,0,0,0,24),a.ball(uo,0,0,.043,.51,.455,.46,0,0,0,32);const d=ee();for(const g of[-1,1]){a.ball(uo,g*.5,-.047,.038,.088,.108,.09),a.ball(16746616,g*.302,-.099,.397,.086,.04,.016,0,.16,g*.64);for(const x of[-.032,.018])a.ball(12150087,g*(.283+x),-.092,.428-x*.65,.009);a.line(us,.017,[g*.113,.094,.481],[g*.182,.122,.465],[g*.248,.101,.437]),d.ball(E_,g*.183,0,.473,.052,.081,.021,0,0,g*.39,16),d.ball(16777215,g*.183-.011,.028,.496,.015,.02,.009),d.ball(10051651,g*.18,-.038,.494,.015,.012,.005),a.ball(us,g*.437,.092,.183,.089,.211,.146,-.23*g),a.ball(6631201,.492*g,-.033,-.157,.138,.161,.171),a.ball(5515551,.482*g,-.15,-.165,.102,.112,.121)}c.position.y=-.028,d.mesh(c,!1),a.ball(16423274,0,-.114,.491,.047,.032,.033),a.line(7681836,.014,[-.076,-.177,.46],[-.039,-.204,.454],[0,-.21,.448],[.046,-.197,.455],[.071,-.169,.462]);for(let g=-2;g<=2;g++)a.ball(g%2?5448991:6631458,.158*g,.278-.012*g,.414-g*g*.025,.125,.167,.075,-.38+.08*g);a.ball(12796196,0,.368,-.04,.571,.421,.531,0,0,0,28),a.ball(15885099,0,.324,0,.605,.203,.553,0,0,0,28);for(let g=0;g<42;g++){const x=g*Math.PI/21;a.ball(g%2?15290923:15886130,.566*Math.sin(x),.326,.521*Math.cos(x),.055,.132,.04,0,0,x,8)}return a.ball(Tr,0,.804,-.055,.158,.157,.158),a.box(8404004,0,.327,.572,.211,.144,.022,.01),a.box(Tr,0,.328,.588,.19,.121,.021,.01),a.shape(new an(.066,.08,3),2645328,0,.331,.608),a.mesh(n),{root:t,parts:{bodyPivot:e,leftLeg:u[0],rightLeg:u[1],leftArm:f[0],rightArm:f[1],jacketMat:r,head:n,eyes:c,backpack:h}}}function Hh(i,t,e,n){const r=Math.abs((t+1.5)%3.9-1.95);i.eyes.scale.y=.07+.93*Math.min(1,r*10),i.head.rotation.set(n?.04+e*.045:Math.sin(t*1.9)*.035,Math.sin(t*1.35)*.11,e*.063+.037*Math.sin(t*2)),i.backpack.rotation.z=-e*.12}const T_=`
#ifdef USE_SHADOWMAP
uniform highp sampler2DShadow sunDepth;
float sunFactor(vec2 size, float strength, float bias, vec4 coord) {
  vec3 p = coord.xyz / coord.w;
  p.z += bias;
  if (any(lessThan(p.xy, vec2(0.))) || any(greaterThan(p, vec3(1.)))) return 1.;
  vec2 texel = p.xy * size + .5;
  vec2 f = fract(texel);
  vec2 origin = floor(texel) - .5;
  vec2 a = 2. - f, b = 1. + f;
  vec2 lo = (origin - (1. - f) / a) / size;
  vec2 hi = (origin + 1. + f / b) / size;
  float s = a.y * (a.x * texture(sunDepth, vec3(lo, p.z)) +
                   b.x * texture(sunDepth, vec3(hi.x, lo.y, p.z))) +
            b.y * (a.x * texture(sunDepth, vec3(lo.x, hi.y, p.z)) +
                   b.x * texture(sunDepth, vec3(hi, p.z)));
  return mix(1., s / 9., strength);
}
#endif
`;function A_(i,t){const e=Ht.lights_fragment_begin.replace(/getShadow\( directionalShadowMap\[ i \], [^;]*?vDirectionalShadowCoord\[ i \] \)/,"sunFactor( directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, vDirectionalShadowCoord[ i ] )");if(e===Ht.lights_fragment_begin)return;const{x:n,y:r}=i.mapSize,s=new Zc(n,r);s.minFilter=s.magFilter=Bn,s.compareFunction=$c,i.map=new Li(n,r,{minFilter:ln,magFilter:ln,depthTexture:s}),i.camera.updateProjectionMatrix(),t.onBeforeCompile=o=>{o.uniforms.sunDepth={value:s},o.fragmentShader=T_+o.fragmentShader.replace("#include <lights_fragment_begin>",e)}}function R_(i){let t=0,e=0,n=0;return{ratio(r,s,o){const a=Math.min(2,o||1);if(!i)return a;const c=[115e4,74e4,48e4,34e4][t],l=Math.min([2,1.5,1.22,1][t],Math.sqrt(c/Math.max(1,r*s)));return Math.min(a,Math.max(.8,l))},observe(r){if(!i||!Number.isFinite(r)||r<=0||r>650)return e=n=0,!1;if(e=r>33.5?e+1:Math.max(0,e-2),n=r<19?n+1:Math.max(0,n-6),e>=6&&r>75&&t<3)t=3;else if(e>=9&&t<3)t++;else if(n>=105&&t>0)t--;else return!1;return e=n=0,!0}}}const Ao=[["晨溪鳟","清晨 05:00–10:00",38,"#ff9964"],["金鳞鲤","白天 10:00–18:00",62,"#ffd051"],["月光鲈","入夜 18:00–05:00",49,"#8bbfff"],["雨纹鳅","小雨时段",27,"#8aebca"]],Gh=i=>Math.max(0,Math.min(1,1-i/2.6));function C_(i,t){const e=i.weatherIdx===2?3:i.time<300||i.time>=1080?2:i.time<600?0:1,[n,,r]=Ao[e],s=Math.abs(Gh(t)-.5)*2,o=s<=.24,a=Math.round(r*(1-.53*s)),c=i.fishBook??(i.fishBook={}),l=!c[e];c[e]=Math.max(c[e]||0,a);const h=l&&Ao.every((f,u)=>c[u]>0);return h&&(i.inv.starPicnic=(i.inv.starPicnic||0)+1),{name:n,cm:a,perfect:o,complete:h,xp:26+(o?12:0)+(l?8:0)}}function Rc(i){const t=document.getElementById("biteTrack");t.hidden=i<=0,t.style.setProperty("--cast",Gh(i)*100+"%")}function P_(i,t){const e=[11,15,13,7][i];return`<svg viewBox="0 0 96 52" width="78" aria-hidden="true" fill="${t}">
    <path d="M22 26 6 13 9 26 6 39Z M34 22 41 4 59 14 52 20 M43 34 59 47 62 33" opacity=".8"/>
    <ellipse cx="52" cy="26" rx="34" ry="${e}"/>
    <g fill="#142722" opacity=".48">
    ${Array.from({length:5},(n,r)=>i===1||i===3?`<path d="M${28+r*7} ${29-e} q-6 ${e*.6} -1 ${e} l3 -2Z"/>`:`<circle cx="${31+r*6}" cy="${21+r%2*4}" r="2"/>`).join("")}</g>
    <path d="M67 18Q61 25 67 34M26 28Q44 32 60 30" fill="none" stroke="#273531" opacity=".45"/>
    <circle cx="75" cy="24" r="3" fill="#142722"/><circle cx="76" cy="23" r="1" fill="white"/>
  </svg>`}function L_(i){const t=i.fishBook||{};return`<section class="lake-book"><strong>松湖鱼谱</strong>　${Ao.filter((e,n)=>t[n]>0).length}/4
    <div class="modal-grid-2">${Ao.map(([e,n,,r],s)=>`<div class="modal-tile ${t[s]?"highlight":""}">${P_(s,t[s]?r:"#7b8d79")}
      <b>${e}</b> <span>${Number(t[s])>0?Number(t[s])+" cm":"—"}</span>
      <small>${n}</small></div>`).join("")}</div>
    <small>集齐四种鱼，获得星光野餐盒</small></section>`}const oi=[{name:"松脂琥珀",icon:"🍯",color:16755758,item:"herb",path:[[-12.5,13],[-9,9.5],[-5.5,6]]},{name:"花瓣化石",icon:"🌸",color:16744096,item:"mushroom",path:[[-8,0],[-8,-8],[-7,-16]]},{name:"流星晶石",icon:"💎",color:5824511,item:"starberry",path:[[0,-16],[8,-16],[14.5,-16]]}];function Zr(i){const t=i.trail;return(!t||!Number.isSafeInteger(t.count)||t.count<0||!Number.isInteger(t.step)||t.step<0||t.step>2)&&(i.trail={active:!1,count:0,step:0}),i.trail}function Ps(i){const t=i.count%(oi.length*2),e=t>=oi.length,n=oi[e?oi.length*2-t-1:t],[r,s]=n.path[e?[1,2,0][i.step]:i.step];return{x:r,z:s,trail:n,name:i.step===2?"宝藏":"爪印"}}function il(i){const t=Zr(i);if(!t.active)return!1;const e=Ps(t);return Math.hypot(i.player.x-e.x,i.player.z-e.z)<2.25}function I_(i){const t=Zr(i);return t.step>=2||!il(i)?!1:(++t.step,!0)}function D_(i){const t=Zr(i);if(t.step!==2||!il(i))return;const{trail:e}=Ps(t),n=t.count<oi.length;return i.pet.bond=Math.min(100,i.pet.bond+6),i.inv[e.item]=(i.inv[e.item]||0)+1,t.active=!1,++t.count,t.step=0,{trail:e,first:n,xp:n?30:15}}function U_(i,t){const e=new de,n=new de,r=new de,s=new de;i.add(e),e.visible=!1,e.add(n,r),r.add(s);const o=new Yt({color:16764261,metalness:.32,roughness:.35,emissive:6958083}),a=new Yt({color:9454883,flatShading:!0}),c=new Yt({color:8472872,flatShading:!0}),l=new xn({color:16771772}),h=new Rs(.5,0),f=new Vn(1,1,1);function u(_,S,w,A,C,y,b,P=b,N=b){const B=new Pt(S,w);return B.position.set(A,C,y),B.scale.set(b,P,N),_.add(B),B}const d=new nr(.5),g=oi.map(_=>new Yt({color:_.color,emissive:_.color,emissiveIntensity:.56,flatShading:!0})),x=g.map((_,S)=>{const w=new de;return w.position.set((S-1)*.175,.99,-.51),t.parts.bodyPivot.add(w),u(w,d,o,0,0,0,.18,.215,.048),u(w,d,_,0,0,-.018,.138,.17,.066),w.visible=!1,w}),m=u(e,new Ui(.5),c,0,.012,0,1.55,.46,1.3),p=u(e,new Qi(.94,.037,5,40),l,0,.146,0,1);p.rotation.x=-Math.PI/2,u(n,new Qi(.49,.052,6,28),o,0,0,0,1),u(n,h,l,0,-.108,0,.49,.39,.16);for(let _=0;_<4;_++){const S=_*.65-.975;u(n,h,l,Math.sin(S)*.367,.36*Math.cos(S)-.064,0,.155,.202,.155).rotation.z=-S}u(r,f,a,0,.286,0,1.18,.545,.83),u(r,f,o,0,.54,0,1.2,.06,.84),s.position.set(0,.574,-.415),u(s,f,a,0,.115,.415,1.2,.23,.84);for(const _ of[-1,1])u(r,f,o,_*.432,.288,0,.105,.547,.857),u(s,f,o,_*.432,.116,.415,.105,.244,.866);u(r,f,o,0,.456,.454,.221,.234,.061);const v=u(e,d,g[0],0,0,0,.79,1.02,.79),M=Array.from({length:13},()=>u(e,h,c,0,0,0,.12));return function(S,w,A,C,y){if(x.forEach((N,B)=>N.visible=B<S.count),e.visible=S.active||!!y,!e.visible)return;const b=(y==null?void 0:y.age)||0,P=(y==null?void 0:y.point)||w;e.position.set(P.x,ce(P.x,P.z),P.z),e.rotation.y=A,n.visible=!y,n.position.y=1.26+.14*Math.sin(C*3),n.rotation.x=-.61,m.visible=S.step===2&&!(y!=null&&y.paid),p.scale.setScalar(.97+.065*Math.sin(C*4)),p.visible=!(y!=null&&y.paid),r.visible=b>.95,r.position.y=.09-.94*(1-nn.smoothstep(b,.95,1.44)),s.rotation.x=-1.98*nn.smoothstep(b,1.4,1.85),v.visible=b>1.57,v.material=g[oi.indexOf(P.trail)],v.rotation.y=C*3,v.position.y=.51+1.18*nn.smoothstep(b,1.57,2.1),M.forEach((N,B)=>{const G=b>1.5,H=(B*.618+C*(y?1.67:.52))%1,U=B*2.4,Z=y!=null&&y.paid?.9+H*.58:y?H*1.14:.83;N.position.set(Math.sin(U)*Z,.14+(y&&!G?.7*Math.sin(Math.PI*H):H*1.66),Math.cos(U)*Z),N.material=y&&!G?c:l,N.scale.setScalar(.01+Math.sin(H*Math.PI)*(y!=null&&y.paid?.137:y?.169:.077))})}}function N_(i,t,e){const n=new Map,r=()=>{const[s,o]=n.values();return Math.hypot(s.clientX-o.clientX,s.clientY-o.clientY)};i.addEventListener("contextmenu",s=>s.preventDefault()),i.addEventListener("pointerdown",s=>{n.size>=2||s.pointerType==="mouse"&&s.button===0||(i.setPointerCapture(s.pointerId),n.set(s.pointerId,s))}),i.addEventListener("pointermove",s=>{const o=n.get(s.pointerId);if(!o)return;const a=n.size===2?r():0;n.set(s.pointerId,s),n.size===1?t((o.clientX-s.clientX)*.008):a>12&&r()>12&&e(a/r())});for(const s of["pointercancel","pointerup","lostpointercapture"])i.addEventListener(s,o=>n.delete(o.pointerId));window.addEventListener("blur",()=>n.clear())}const F_={spot_camp:2.48,spot_bridge:-1.57,spot_dock:-1.1,spot_meadow:-.44,spot_summit:2.42};function Nu(i,t){const e=i.yaw??F_[i.id],n=i.x+t*Math.cos(e),r=i.z-t*Math.sin(e);return{x:n,z:r,y:ce(n,r),a:e}}function rl(i,t,e,n,r,s,o,a=[],c=[]){var x,m,p;const l=[{person:e,pet:n,name:(x=o.pet)==null?void 0:x.name},...a],h=l.flatMap(v=>[v.person.root,v.pet.root]),f=[];for(const{badge:v}of a){const M=v.visible;f.push(()=>{v.visible=M}),v.visible=!1}for(const v of h)v.traverse(M=>{const _=M.position.clone(),S=M.quaternion.clone();f.push(()=>{M.position.copy(_),M.quaternion.copy(S)})});const u=i.getSize(new Et),d=i.getPixelRatio();for(const{group:v}of r){const M=v.visible;f.push(()=>{v.visible=M}),v.visible=!1}const g=t.children.find(v=>v.isHemisphereLight);if(g){const v=g.intensity;f.push(()=>{g.intensity=v}),g.intensity+=1.05}try{const{x:v,y:M,z:_,a:S}=Nu(s,0);for(const{mesh:G}of c){const H=G.position.x-v,U=G.position.z-_,Z=H*Math.cos(S)-U*Math.sin(S),W=H*Math.sin(S)+U*Math.cos(S);G.visible&&W>-.52&&W<2.7&&Math.abs(Z)<l.length*.72+.55&&(G.visible=!1,f.push(()=>{G.visible=!0}))}const w=l.length>1,A=s.id==="supper"?8.9:w?5.25+(l.length-2)*.64:4.9,C=new gn(36,1.6,w?A-2.04:.08,145);C.position.set(v+Math.sin(S)*A,M+(s.id==="supper"?2.6:w?2.72:2.15),_+Math.cos(S)*A),C.lookAt(v,M+(s.id==="supper"?1.77:w?.99:1.15),_),l.forEach(({person:G,pet:H},U)=>{const Z=(U-(l.length-1)/2)*1.36,W=U<l.length/2?1:-1,rt=G.parts;for(const[ct,ht]of[[G.root,!1],[H.root,!0]]){const J=w?Z+(ht?-.26*W:0):s.id==="supper"?ht?-1.29:0:ht?.77:-.48,wt=Nu(s,J),Y=w?(ht?.86:0)+Math.abs(Z)*.095:0,K=wt.x+Math.sin(S)*Y,O=wt.z+Math.cos(S)*Y;ct.position.set(K,ce(K,O),O),ct.rotation.set(0,S+(w?W*(ht?.33:.1):ht?-.26:.15),0)}rt.bodyPivot.position.y=0,rt.leftLeg.rotation.x=rt.rightLeg.rotation.x=0,rt.leftArm.rotation.set(-.35,0,s.id==="spot_bridge"?-1.25:-2.43),rt.rightArm.rotation.set(-.24,0,.2),w&&U===l.length-1?(rt.leftArm.rotation.z=-.24,rt.rightArm.rotation.z=2.47):w&&U>0&&(rt.leftArm.rotation.z=-.28),s.id==="spot_summit"&&(rt.rightArm.rotation.z=2.47),H.parts.bodyPivot.position.y=0,H.parts.head.rotation.z=w?.17*W:s.id==="spot_camp"?.18:-.18,H.parts.legs.forEach(ct=>ct.rotation.x=0)});const y=960,b=600;i.setSize(y/d,b/d,!1),i.render(t,C);const P=document.createElement("canvas");P.width=y+40,P.height=b+103;const N=P.getContext("2d");N.fillStyle="#fff6df",N.fillRect(0,0,P.width,P.height),N.drawImage(i.domElement,20,20,y,b),N.fillStyle="#1d463a",N.font="bold 29px serif",N.fillText(l.map(G=>G.name).join(" · ")+"  /  "+(((p=(m=window.dreamLanguage)==null?void 0:m.t)==null?void 0:p.call(m,s.name))||s.name),32,670,555),N.textAlign="right",N.font="bold 20px monospace",N.fillStyle="#985333";const B=[Math.floor(o.time/60),Math.floor(o.time%60)].map(G=>String(G).padStart(2,"0")).join(":");return N.fillText("WILDTRAIL   •   DAY "+o.day+"   "+B,966,668),P.toDataURL("image/jpeg",.88)}finally{f.forEach(v=>v()),i.setSize(u.x,u.y,!1)}}function ii(i){return typeof i=="string"&&/^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(i)?i:""}function z_(i,t){return _s[i.weatherIdx]||(i.weatherIdx=0),Number.isFinite(i.weatherTimer)||(i.weatherTimer=90),i.weatherTimer-=t,i.weatherTimer<=0&&(i.weatherIdx=(i.weatherIdx+1)%_s.length,i.weatherTimer=[90,46,58,104][i.weatherIdx]),_s[i.weatherIdx].id}function Vh(i,t){const e=new Float32Array(i*3);for(let n=0;n<i;n++)e.set(t(n),n*3);return new we().setAttribute("position",new Je(e,3))}function O_(){let i=251;return()=>((i=i*16807%2147483647)-1)/2147483646}function B_(i,t,e,n){const r=Vh(e?890:1850,o=>{if(o%2){const a=n()*Math.PI*2;return[Math.cos(a)*75,5+n()*30,Math.sin(a)*75]}return[n()*120-60,o%3===0?2+n()*4:-9,n()*120-60]}),s=new vh(r,new Ln({uniforms:t,transparent:!0,depthWrite:!1,blending:Fa,vertexShader:`
      uniform float seconds;
      varying float light;
      void main() {
        vec3 p=position;
        p.x += .52*sin(seconds*.33 + p.z);
        p.z += .21*cos(seconds*.46 + p.x);
        vec4 eye=modelViewMatrix*vec4(p,1.);
        light=.56+.44*sin(seconds*1.55 + position.x*4.);
        light*=smoothstep(8.,15.,-eye.z);
        gl_PointSize=1.8+light*3.5;
        gl_Position=projectionMatrix*eye;
      }`,fragmentShader:`
      uniform float night, rain;
      varying float light;
      void main() {
        vec2 uv=abs(gl_PointCoord-.5)*2.;
        float sparkle=max(0.,1.-length(uv)-3.5*min(uv.x,uv.y));
        gl_FragColor=vec4(.76,.92,1.,(sparkle+.17*(1.-smoothstep(.1,1.,length(uv))))*light*night*(1.-rain));
      }`}));return i.add(s),s}function k_(i,t,e,n){const r=t?520:1250,s=Vh(r*2,()=>[0,0,0]),o=s.attributes.position,a=Array.from({length:r},()=>[n()*30,n()*13,n()*30]),c=new tp(s,new xh({color:14019071,transparent:!0,opacity:0,depthWrite:!1}));c.frustumCulled=!1,i.add(c);const l=new Hn(new Xr(.85,1,12).rotateX(-Math.PI/2),new xn({color:12840447,transparent:!0,depthWrite:!1}),r),h=new $t;return l.frustumCulled=!1,i.add(l),(f,u,d)=>{if(c.visible=l.visible=d>.02,!c.visible)return;const g=(m,p)=>m+30*Math.round((p-m)/30);c.material.opacity=.49*d,l.material.opacity=.66*d,l.count=0;const x=.16+.08*Math.sin(u*.65);for(let m=0;m<r;m++){const[p,v,M]=a[m],_=13-(u*12+v)%13,S=g(p,f.x),w=g(M,f.z);if(o.setXYZ(2*m,S+_*x,_-.38,w-_*.075),o.setXYZ(2*m+1,S+(_+.44)*x,_+.06,w-(_+.44)*.075),_<9||ce(S,w)>-.42)continue;const A=.035+(13-_)*.065;l.setMatrixAt(l.count++,h.makeScale(A,1,A).setPosition(S,-.327,w))}l.instanceMatrix.needsUpdate=!0,o.needsUpdate=!0}}function H_(i,t,e){const n=t?39:87,r=new Hn(new nr(1),new $r({emissive:2431755}),n),s=new Pe,o=(c,l)=>c+24*Math.round((l-c)/24),a=Array.from({length:n},(c,l)=>(r.setColorAt(l,new Lt([15387238,11192386,16762031,15504276][l%4])),[e()*24,e()*24,e()*6.28]));return i.add(r),r.frustumCulled=!1,(c,l,h)=>{if(r.visible=h>.03,!!r.visible){for(let f=0;f<n;f++){const[u,d,g]=a[f],x=o(u-l*2.9,c.x),m=o(d+.75*Math.sin(g+l),c.z),p=Math.max(0,ce(x,m))+.22+(1+Math.sin(g+l*1.7))*1.27;s.position.set(x,p,m),s.rotation.set(g+l*2.2,g+l*3.1,Math.sin(l+g)),s.scale.set(.13*h,.018*h,.061*h),s.updateMatrix(),r.setMatrixAt(f,s.matrix)}r.instanceMatrix.needsUpdate=!0}}}function G_(i,t){i.material.onBeforeCompile=e=>{Object.assign(e.uniforms,t),e.vertexShader=`varying vec2 shore;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
shore=position.xz;`),e.fragmentShader=`varying vec2 shore; uniform float seconds, night, rain, wind;
`+e.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        float t=seconds*(1.+wind*.33);
        float waves=sin(shore.y*8.+t*2.+sin(shore.x*2.+t))*.5+
          sin(shore.y*11.-t*2.7+sin(shore.x*1.9-t*.6)*2.)*.5;
        float radius=length((shore-vec2(20.,14.))/vec2(7.4,5.8));
        float shallow=smoothstep(.35,.86,radius);
        float ripple=sin(shore.x*3.+shore.y*3.-t*2.);
        float foam=smoothstep(.86,.99,waves+.06*ripple);
        diffuseColor.rgb=mix(vec3(.026,.245,.36),vec3(.088,.58,.58),shallow);
        diffuseColor.rgb+=waves*.038+foam*vec3(.52,.59,.49);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.12,.27,.36)+waves*.072,rain*.73);
        diffuseColor.rgb+=night*vec3(.09,.27,.47)*foam;
      `)}}function V_(i,t,e,n){const r=new de;r.position.set(18.7,-.38,10.5),r.rotation.y=-.34,i.add(r);const s=new $t,o=new Hn(new Ui(1),new Yt({flatShading:!0,roughness:.96}),30);for(let u=0;u<30;u++){const d=(u%10-4.5)*.56,g=u>=20,x=u>=10&&!g,m=g?.27+.42*n():x?1.27+.25*n():1.56+n()*.64;s.makeRotationY(n()*6).scale(new I(.73,m,.66)).setPosition(d,m*.52,(g?.51:x?-.83:-1.64)-.14*d*d),o.setMatrixAt(u,s),o.setColorAt(u,new Lt([5663593,7438708,7829365,5398884][u%4]))}o.receiveShadow=o.castShadow=!0,r.add(o);const a=new ir(1,1,16,18),c=a.attributes.position;for(let u=0;u<c.count;u++){const d=c.getX(u),g=.5-c.getY(u);c.setXYZ(u,d*(2+g*.57),2.56-g*g*2.48,-1.02+g*2.12-.14*d*d)}a.computeVertexNormals();const l=new Pt(a,new Ln({uniforms:e,side:sn,vertexShader:`
      varying vec2 coord;
      void main(){coord=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
    `,fragmentShader:`
      varying vec2 coord;
      uniform float seconds,night;
      void main(){
        float bands=sin(coord.x*55.)*.5+sin(coord.x*84.)*.32;
        float flow=sin(seconds*8.+coord.y*14.+.58*sin(coord.x*12.));
        float white=smoothstep(.14,.87,bands+flow*.32)+(1.-smoothstep(.0,.32,coord.y));
        vec3 c=mix(vec3(.094,.49,.64),vec3(.91,1.,1.),clamp(white,0.,1.));
        gl_FragColor=vec4(c*(1.-.63*night),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}));r.add(l);const h=Array.from({length:t?48:92},()=>[n()*2.9-1.45,n(),n()]),f=new Hn(new Rs(1,0),new $r({color:14090239,emissive:1456971}),h.length);return r.add(f),(u,d)=>{if(r.visible=Math.hypot(d.x-18.7,d.z-10.5)<36,!!r.visible){for(let g=0;g<h.length;g++){const[x,m,p]=h[g],v=(m+u*(.94+p*.52))%1,M=(1-v)*.12+.035;s.makeScale(M*1.5,M,M).setPosition(x,.06+4*v*(1-v)*(.19+.42*p),1.05+v*(.66+p*.79)),f.setMatrixAt(g,s)}f.instanceMatrix.needsUpdate=!0}}}function W_(i,t){const e=new $r({vertexColors:!0,flatShading:!0,side:sn}),n=[],r=[],s=[];for(let h=0;h<3;h++){const f=n.length/3;for(let u=0;u<272;u++){const d=2*Math.PI*u/272,g=5+h*4+Math.abs(Math.sin(6*d+h*2))*6+Math.sin(d*17+h)+t()*1.36,x=53+14*h+4*Math.sin(8*d+h);for(const[m,p]of[-3,g*.56,g-1.4-t()*1.7,g].entries()){const v=x+(m-2)*3+t()*2;n.push(Math.cos(d)*v,p,Math.sin(d)*v);const M=new Lt([5474421,7180960,7967155][h]);if(m===3&&g>16&&M.setHex(16775935),r.push(M.r,M.g,M.b),m<3){const _=f+4*u+m,S=f+4*((u+1)%272)+m;s.push(_,_+1,S,S,_+1,S+1)}}}}const o=new we;o.setAttribute("position",new Zt(n,3)),o.setAttribute("color",new Zt(r,3)),o.setIndex(s),o.computeVertexNormals(),i.add(new Pt(o,e));const a=new Pt(new Ne(154,24,12),new Ln({side:cn,depthWrite:!1,uniforms:{skyTint:{value:i.background},noon:{value:1}},vertexShader:"varying vec3 dir; void main(){dir=position;gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);}",fragmentShader:`uniform vec3 skyTint; uniform float noon; varying vec3 dir;
    void main(){
      float h=normalize(dir).y;
      vec3 horizon=mix(skyTint,vec3(1.,.84,.52),noon*.7);
      vec3 zenith=mix(skyTint,vec3(.019,.38,.73),noon);
      gl_FragColor=vec4(mix(horizon,zenith,smoothstep(-.07,.47,h)),1.);
      #include <colorspace_fragment>
    }`}));a.renderOrder=3,i.add(a);const c=new Hn(new Ne(1,9,6),new $r,96),l=new $t;for(let h=0;h<96;h++){const f=Math.floor(h/6)*2.4,u=(h%6-2.5)*2;l.makeScale(4,1+t()*2.28,3.1).setPosition(58*Math.cos(f)+u*Math.sin(f),16+Math.sin(f*8)*4-Math.abs(u)*.41,58*Math.sin(f)-u*Math.cos(f)),c.setMatrixAt(h,l)}return i.add(c),(h,f)=>{a.material.uniforms.noon.value=(1-f)*Math.min(1,i.background.b*1.14),c.rotation.y=h*.005,c.material.color.setScalar(1-.65*f)}}function X_(i,t,e,n){const r=innerWidth<850||matchMedia("(pointer: coarse)").matches,s=O_(),o={seconds:{value:0},night:{value:0},rain:{value:0},wind:{value:0}},a=W_(i,s),c=B_(i,o,r,s),l=k_(i,r,o,s),h=V_(i,r,o,s),f=H_(i,r,s);G_(t,o);const u=new Lt(9480887),d=new Lt(16753510),g=new Lt(9088767),x=new Lt(14019583);let m;return(p,v,M,_,S)=>{const w=z_(p,v),A=m!==p;m=p;const C=A?1:1-Math.exp(-v*.82);o.rain.value+=((w==="rain"?1:0)-o.rain.value)*C,o.wind.value+=((w==="breeze"?1:0)-o.wind.value)*C,o.night.value=_,o.seconds.value=M;const y=o.rain.value;return S.lerp(u,y*(.82-.74*_)),i.fog.density=.0115+.013*y,e.intensity*=1-y*.66,n.intensity*=1+y*.24,e.color.setHex(16773580).lerp(d,Math.max(0,1-Math.abs(p.time-1080)/95)).lerp(g,_).lerp(x,y*.49),n.color.setHex(14283007).lerp(g,_*.69),c.visible=_>.06&&y<.97,a(M,y),l(p.player,M,y),f(p.player,M,o.wind.value),h(M,p.player),t.position.y=-.38+Math.sin(M*1.6)*.022,y}}const $_="modulepreload",Y_=function(i,t){return new URL(i,t).href},Fu={},q_=function(t,e,n){let r=Promise.resolve();if(e&&e.length>0){let o=function(h){return Promise.all(h.map(f=>Promise.resolve(f).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),l=(c==null?void 0:c.nonce)||(c==null?void 0:c.getAttribute("nonce"));r=o(e.map(h=>{if(h=Y_(h,n),h in Fu)return;Fu[h]=!0;const f=h.endsWith(".css"),u=f?'[rel="stylesheet"]':"";if(!!n)for(let x=a.length-1;x>=0;x--){const m=a[x];if(m.href===h&&(!f||m.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${u}`))return;const g=document.createElement("link");if(g.rel=f?"stylesheet":$_,f||(g.as="script"),g.crossOrigin="",g.href=h,l&&g.setAttribute("nonce",l),document.head.appendChild(g),f)return new Promise((x,m)=>{g.addEventListener("load",x),g.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${h}`)))})}))}function s(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return r.then(o=>{for(const a of o||[])a.status==="rejected"&&s(a.reason);return t().catch(s)})},zu=4,Ou="wildtrail_coop_v1",sl=i=>typeof i=="string"&&/^[a-f0-9]{24}$/.test(i),Cc=i=>{var e;const t=typeof i=="string"&&((e=i.match(/^[^#]*#camp=([a-f0-9]{24})$/))==null?void 0:e[1]);return sl(t)?t:null};function j_(i,t){const{player:e,pet:n}=i;return{x:e.x,z:e.z,a:e.rotY,moving:!!e.moving,pet:n.type,name:n.name,gear:Math.min(4,n.lv||1),u:n.x,v:n.z,b:n.rotY,wave:!!t}}function Bu(i){if(!(!i||!["fox","cat","shiba"].includes(i.pet)||typeof i.name!="string")&&[i.x,i.z,i.u,i.v,i.a,i.b].every(t=>Number.isFinite(t)&&Math.abs(t)<50))return{x:i.x,z:i.z,a:i.a,moving:i.moving===!0,pet:i.pet,gear:[2,3,4].includes(i.gear)?i.gear:1,name:i.name.slice(0,12).replace(/[\x00-\x1f<>]/g,""),u:i.u,v:i.v,b:i.b,wave:i.wave===!0}}function Z_(i){return Number.isSafeInteger(i==null?void 0:i.day)&&i.day>0&&Number.isFinite(i.time)&&i.time>=0&&i.time<1440&&[0,1,2,3].includes(i.weatherIdx)&&Number.isFinite(i.weatherTimer)&&i.weatherTimer>=0}function J_(i,t,e,n){if((e==null?void 0:e.rev)!==t||!e.command)return null;const{op:r,id:s,type:o,x:a,z:c,rot:l}=e.command;if(!["add","move","remove"].includes(r)||typeof s!="string"||!/^[a-f0-9]{12}$/.test(s))return null;const h=n(i,{op:r,id:s,type:o,x:a,z:c,rot:l});return h?{layout:h,rev:t+1}:null}const ku=()=>Array.from(crypto.getRandomValues(new Uint8Array(12)),i=>i.toString(16).padStart(2,"0")).join(""),K_=["127.0.0.1","localhost"].includes(location.hostname)&&new URLSearchParams(location.search).get("signal")==="local"?{host:location.hostname,port:9078,path:"/",secure:!1,config:{iceServers:[]}}:{};function Q_({state:i,apply:t,validLayout:e,change:n,toast:r}){const s=new Map;let o,a,c,l="solo",h="",f,u,d,g,x=0,m=0,p=0,v=[],M=0,_=!1,S=0;const w=()=>j_(i(),performance.now()<p),A=(J,wt)=>{J!=null&&J.open&&J.send(wt)},C=()=>({kind:"layout",rev:x,layout:i().campBuild}),y=J=>{for(const wt of s.keys())A(wt,J)},b=J=>{h=J,n()};function P(){try{localStorage.setItem(Ou,JSON.stringify(i().campBuild))}catch{r("共建存档空间不足")}}function N(J,wt){var K;const Y=J_(i().campBuild,x,J,t);return Y?(x=Y.rev,i().campBuild=Y.layout,P(),y({...C(),author:wt?(K=s.get(wt))==null?void 0:K.slot:0}),!0):(wt?A(wt,{...C(),failed:!0}):r("位置已变化，请重新放置"),!1)}function B(J){return l==="host"?N({command:J,rev:x}):!(c!=null&&c.open)||_?(r("请等待营地同步"),!1):(_=!0,A(c,{kind:"edit",rev:x,command:J}),!0)}function G(){S++,clearInterval(f),clearTimeout(u),clearTimeout(d);const J=o;o=null,c=null,s.clear(),v=[],_=!1,J==null||J.destroy()}function H(J=""){l==="host"&&y({kind:"end"}),G(),g&&Object.assign(i(),g),g=null,l="solo",m=x=M=0,a=null,location.hash.startsWith("#camp=")&&history.replaceState(null,"",location.pathname+location.search),b(J),J&&r(J)}function U(){const{campBuild:J,day:wt,time:Y,weatherIdx:K,weatherTimer:O}=i();g={campBuild:J||[]},l!=="host"&&Object.assign(g,{day:wt,time:Y,weatherIdx:K,weatherTimer:O})}function Z(){if(l==="host"){const{time:J,day:wt,weatherIdx:Y,weatherTimer:K}=i(),O=[{...w(),slot:0}];for(const{slot:lt,info:mt}of s.values())mt&&O.push({...mt,slot:lt});const q=v.length!==O.length;v=O,y({kind:"frame",roster:O,time:J,day:wt,weatherIdx:Y,weatherTimer:K}),q&&n()}else l==="guest"&&A(c,{kind:"pose",data:w()})}function W(J,wt){if(l!=="host"||s.size>=zu-1){J.on("open",()=>{A(J,{kind:"full"}),setTimeout(()=>J.close(),500)});return}const Y=[1,2,3].find(lt=>![...s.values()].some(mt=>mt.slot===lt)),K={slot:Y,info:null};s.set(J,K);const O=()=>{s.delete(J)&&Z()};J.on("close",O),J.on("error",()=>{O(),J.close()});const q=setTimeout(()=>{K.info||(O(),J.close())},15e3);J.on("open",()=>{if(wt!==o||!s.has(J))return J.close();A(J,{...C(),kind:"welcome",slot:Y})}),J.on("data",lt=>{if(!(wt!==o||!s.has(J)))if((lt==null?void 0:lt.kind)==="pose"){const mt=Bu(lt.data);if(!mt)return;K.info||(clearTimeout(q),r("新伙伴加入了营地")),K.info=mt}else(lt==null?void 0:lt.kind)==="edit"&&K.info&&N(lt,J)})}function rt(J){if(J){if(J.kind==="full")return H("营地已满");if(J.kind==="end")return H("房主已结束露营");if(J.kind==="welcome"||J.kind==="layout"){if(!Number.isSafeInteger(J.rev)||J.rev<0||!Array.isArray(J.layout)||!e(J.layout))return H("营地数据无效");if(J.kind==="welcome"){if(![1,2,3].includes(J.slot))return H("营地数据无效");g||U(),clearTimeout(u),M=0,m=J.slot,l="guest",history.replaceState(null,"",location.pathname+location.search+"#camp="+a),r("已加入共建营地")}else if(l!=="guest")return;(J.failed||J.author===m)&&(_=!1),J.failed&&r("位置已变化，请重新放置"),i().campBuild=J.layout,x=J.rev,J.kind==="welcome"&&(Z(),b(""))}else if(l==="guest"&&J.kind==="frame"&&Z_(J)&&Array.isArray(J.roster)&&J.roster.length<=zu){const wt=[];for(const mt of J.roster){const zt=Bu(mt);zt&&[0,1,2,3].includes(mt.slot)&&wt.push({...zt,slot:mt.slot})}const Y=v.length!==wt.length;v=wt;const{time:K,day:O,weatherIdx:q,weatherTimer:lt}=J;Object.assign(i(),{time:K,day:O,weatherIdx:q,weatherTimer:lt}),Y&&n()}}}async function ct(J){G();const wt=S;let Y;try{({Peer:Y}=await q_(()=>import("./bundler-BzGNi5Dv.js"),[],import.meta.url))}catch{wt===S&&H("连接未成功，请重试");return}if(wt!==S)return;if(!window.RTCPeerConnection)return H("浏览器不支持联机");const K=o=new Y("wt2-"+(J?a:ku()),K_);function O(){o===K&&(G(),!J&&M++<2?(l="joining",b("正在重连…"),d=setTimeout(()=>ct(!1),1200*M)):H("连接未成功，请重试"))}u=setTimeout(O,14e3),K.on("error",q=>{o===K&&(l==="host"&&["webrtc","peer-unavailable"].includes(q.type)||O())}),K.on("disconnected",()=>{o===K&&!K.destroyed&&K.disconnected&&K.reconnect()}),K.on("connection",q=>{K===o&&J?W(q,K):q.close()}),K.on("open",()=>{if(!(K!==o||l==="host"||c))if(f=setInterval(Z,110),J){clearTimeout(u),l="host",U();let q;try{q=JSON.parse(localStorage.getItem(Ou))}catch{}i().campBuild=Array.isArray(q)&&e(q)?q:[...g.campBuild],P(),Z(),b("")}else{const q=c=K.connect("wt2-"+a,{reliable:!0,serialization:"json"});q.on("close",O),q.on("error",O),q.on("data",lt=>{o===K&&rt(lt)})}})}function ht(J){l!=="solo"||J&&!sl(J)||(a=J||ku(),l=J?"joining":"creating",b("正在连接…"),ct(!J))}return{get role(){return l},get status(){return h},get code(){return a},get members(){return v},get slot(){return m},get active(){return l!=="solo"},get remote(){return l==="guest"||l==="joining"},get waving(){return performance.now()<p},wave(){p=performance.now()+2300,Z()},start:ht,leave:H,submit:B,forSave(){return g?{...i(),...g}:i()}}}function _e(i,t=!1){return i.castShadow=!0,i.receiveShadow=t,i}function ol(i){const t=Gn[i]||Gn.fox,e=new de,n=new de;e.add(n);const r=new Yt({color:t.bodyColor,roughness:.72}),s=new Yt({color:t.bellyColor,roughness:.8}),o=new Yt({color:t.earColor,roughness:.78}),a=new Yt({color:t.tailTipColor,roughness:.82}),c=new Yt({color:2234130,roughness:.2}),l=new Yt({color:i==="cat"?15899824:2891803,roughness:.35}),h=_e(new Pt(new Ne(.36,12,10),r));h.scale.set(.92,.8,1.32),h.position.set(0,.44,0),n.add(h);const f=_e(new Pt(new Ne(.26,10,8),s));f.position.set(0,.42,.28),n.add(f);const u=[],d=[[-.19,.24,.24],[.19,.24,.24],[-.19,.24,-.24],[.19,.24,-.24]],g=new Se(.075,.065,.32,8);d.forEach(([U,Z,W])=>{const rt=new de;rt.position.set(U,Z,W);const ct=_e(new Pt(g,r));ct.position.y=-.09,rt.add(ct);const ht=new Pt(new Ne(.068,8,8),s);ht.position.set(0,-.22,.03),rt.add(ht),n.add(rt),u.push(rt)});const x=new de;x.position.set(0,.72,.36),n.add(x);const m=_e(new Pt(new Ne(.3,14,12),r));m.scale.set(1.06,.94,.98),x.add(m);const p=_e(new Pt(new Ne(.14,10,8),s));p.scale.set(1.1,.78,1.18),p.position.set(0,-.08,.26),x.add(p);const v=new Pt(new Ne(.048,8,8),l);v.position.set(0,-.04,.41),x.add(v);const M=new Pt(new Ne(.042,8,8),c);M.position.set(-.12,.05,.25);const _=new Pt(new Ne(.042,8,8),c);_.position.set(.12,.05,.25),x.add(M,_);for(const U of[M,_]){const Z=new Pt(new Ne(.012,6,4),new xn({color:16774888}));Z.position.set(-.01,.014,.039),U.add(Z)}const S=i==="fox"?new an(.11,.34,6):i==="cat"?new an(.1,.24,5):new an(.1,.22,6),w=_e(new Pt(S,o));w.position.set(-.18,.3,.02),w.rotation.z=.25;const A=_e(new Pt(S,o));A.position.set(.18,.3,.02),A.rotation.z=-.25,x.add(w,A),x.scale.setScalar(1.28),x.position.y=.819;const C=ee();for(const U of[-1,1])C.ball(t.bellyColor,.139*U,-.088,.218,.146,.104,.061,.22*U),C.ball(16619634,.181*U,-.031,.273,.058,.026,.013),C.ball(16757146,.18*U,.273,.089,.043,.099,.019,-U*.25),C.line(6368545,.009,[0,-.079,.424],[U*.04,-.105,.424],[U*.079,-.083,.406]);C.mesh(x);const y=ee();y.ball(12926504,0,.565,.287,.339,.093,.3),y.ball(16760374,0,.49,.58,.073),y.mesh(n),Fo(e,.61,.75);const b=new de;if(b.position.set(0,.52,-.44),n.add(b),i==="fox"){const U=_e(new Pt(new an(.16,.65,8),r));U.rotation.x=-Math.PI*.62,U.position.set(0,.14,-.24),b.add(U);const Z=_e(new Pt(new Ne(.11,8,8),a));Z.position.set(0,.28,-.5),b.add(Z)}else if(i==="shiba"){const U=_e(new Pt(new Qi(.13,.065,8,12,Math.PI*1.4),r));U.position.set(0,.14,-.06),U.rotation.y=Math.PI/2,b.add(U)}else{const U=_e(new Pt(new Se(.055,.065,.58,8),r));U.rotation.x=-.45,U.position.set(0,.24,-.14),b.add(U);const Z=new Pt(new Ne(.06,8,8),a);Z.position.set(0,.48,-.26),b.add(Z)}const P=_e(new Pt(new Qi(.24,.055,8,14),new Yt({color:14699339,roughness:.7})));P.rotation.x=Math.PI/2,P.position.set(0,.56,.24),P.visible=!1,n.add(P);const N=new de,B=_e(new Pt(new Se(.28,.3,.04,14),new Yt({color:16042600,roughness:.78}))),G=_e(new Pt(new Se(.16,.19,.15,12),new Yt({color:15185482,roughness:.78})));G.position.y=.09,N.add(B,G),N.position.set(0,.28,.04),N.visible=!1,x.add(N);const H=new Pt(new nr(.12,0),new Yt({color:16769126,emissive:16758531,emissiveIntensity:.8,roughness:.2}));return H.position.set(0,1.38,.26),H.visible=!1,n.add(H),{root:e,parts:{bodyPivot:n,head:x,legs:u,tailPivot:b,scarf:P,hat:N,starBadge:H}}}function Fr(i,t,e,n){const r=new Hn(i,t,e),s=new Pe;for(let o=0;o<e;o++)n(s,o),s.updateMatrix(),r.setMatrixAt(o,s.matrix);return r}function tv(i){const t=new de,e=b_(t,i),n=new de;n.position.set(1.1,0,.6);const r=new Yt({color:8157812,roughness:.95,flatShading:!0}),s=Fr(new Ui(.24,0),r,9,(m,p)=>{const v=p/9*Math.PI*2;m.position.set(Math.cos(v)*.82,.14,Math.sin(v)*.82)});n.add(_e(s,!0));const o=new Yt({color:6437920,roughness:.9}),a=Fr(new Se(.1,.12,1.3,7),o,3,(m,p)=>{m.rotation.set(0,p/3*Math.PI,Math.PI/2.2),m.position.y=.22});n.add(_e(a));const c=new Pt(new an(.45,1.15,7),new Yt({color:16739108,emissive:16734738,emissiveIntensity:1.4,transparent:!0,opacity:.9}));c.position.y=.7,n.add(c);const l=new Pt(new an(.25,.72,6),new Yt({color:16769126,emissive:16762941,emissiveIntensity:1.8}));l.position.y=.56,n.add(l);const h=new wh(16751426,4.5,14,1.5);h.position.set(0,1.3,0),n.add(h);const f=new Yt({color:4929578,roughness:.9}),u=Fr(new Se(.04,.05,2.2,6),f,3,(m,p)=>{const v=p/3*Math.PI*2+.4;m.position.set(Math.cos(v)*.52,.95,Math.sin(v)*.52),m.rotation.set(Math.sin(v)*.38,0,-Math.cos(v)*.38)});n.add(_e(u));const d=_e(new Pt(new Ne(.32,10,8),new Yt({color:3487546,roughness:.55,metalness:.45})));d.position.set(0,1.12,0),n.add(d),t.add(n);const g=_e(new Pt(new Se(.28,.3,2.1,8),new Yt({color:9263924,roughness:.9})),!0);g.rotation.z=Math.PI/2,g.rotation.y=-.3,g.position.set(1.2,.25,2.9),t.add(g);const x=ee();return x.line(4142385,.028,[0,2,0],[0,1.61,0]),x.line(4404778,.028,[-.29,1.19,0],[0,1.61,0],[.29,1.19,0]),x.shape(new Se(.347,.33,.09,14),9528650,0,1.23,0),x.mesh(n),{group:t,tent:e,flameOuter:c,flameInner:l,fireLight:h}}function ev(i){const t=new de;if(i==="berry"){const n=_e(new Pt(new Ui(.42,0),new Yt({color:3897925,roughness:.85})));n.position.y=.32,t.add(n);const r=new Yt({color:15087958,emissive:5572632,emissiveIntensity:.25,roughness:.3}),s=[[-.2,.5,.28],[.22,.45,.22],[0,.65,-.1]];t.add(Fr(new Ne(.11,8,8),r,s.length,(o,a)=>{o.position.set(...s[a])}))}else if(i==="mushroom"){const n=_e(new Pt(new Se(.11,.14,.38,8),new Yt({color:16050898,roughness:.85})));n.position.y=.19;const r=_e(new Pt(new an(.38,.34,9),new Yt({color:14241343,roughness:.7})));r.position.y=.44,t.add(n,r)}else if(i==="wood"){const n=new Yt({color:9132596,roughness:.9}),r=Fr(new Se(.09,.09,.82,7),n,3,(s,o)=>{s.rotation.z=Math.PI/2,s.position.set(0,o===2?.25:.1,o===0?-.1:o===1?.1:0)});t.add(_e(r))}else if(i==="herb"){const n=new Yt({color:4569213,emissive:1397301,emissiveIntensity:.25,roughness:.75}),r=Fr(new an(.12,.65,5),n,4,(s,o)=>{s.position.set(Math.cos(o*1.57)*.16,.32,Math.sin(o*1.57)*.16),s.rotation.z=(Math.random()-.5)*.45});t.add(_e(r))}else{const n=_e(new Pt(new nr(.32,0),new Yt({color:16770669,emissive:16758531,emissiveIntensity:.95,roughness:.18})));n.position.y=.58,t.add(n)}const e=new Pt(new Xr(.45,.58,16),new xn({color:16774064,side:sn,transparent:!0,opacity:.38}));return e.rotation.x=-Math.PI/2,e.position.y=.06,t.add(e),t}function nv(){const i=new de,t=ee();t.box(8410163,0,.66,0,.16,1.47,.16),t.box(11298611,0,1.18,0,1.13,.79,.24,.065),t.box(16772538,0,1.16,.13,.73,.408,.044,.02),t.box(16772538,0,1.37,.13,.31,.128,.04),t.ball(2314317,0,1.16,.17,.158,.158,.03),t.ball(7651001,0,1.16,.21,.088,.088,.014),t.mesh(i);const e=new Pt(new nr(.38,0),new Yt({color:16769658,emissive:16758531,emissiveIntensity:.85,roughness:.2}));return e.position.y=1.9,e.scale.setScalar(.45),i.add(e),{group:i,orb:e}}const Ro=["#38735a","#bb5140","#4059b0","#9150a9"],fn=i=>document.getElementById(i);function iv(i){const t=kh(parseInt(Ro[i.slot].slice(1),16)),e=ol(i.pet),n=new de,r=document.createElement("canvas");r.width=320,r.height=72;const s=r.getContext("2d");s.fillStyle=Ro[i.slot],s.beginPath(),s.roundRect(3,3,314,66,30),s.fill(),s.strokeStyle="#fff2bd",s.lineWidth=4,s.stroke(),s.fillStyle="white",s.textAlign="center",s.font="bold 35px sans-serif",s.fillText(i.slot+1+" · "+i.name,160,48,282);const o=new Mh(r);o.colorSpace=mn;const a=new qd(new mh({map:o,transparent:!0,depthWrite:!1,toneMapped:!1}));return a.scale.set(2.28,.51,1),a.position.y=2.55,t.root.add(a),n.add(t.root,e.root),t.root.position.set(i.x,0,i.z),e.root.position.set(i.u,0,i.v),{root:n,person:t,pet:e,badge:a,texture:o,kind:i.pet,name:i.name}}function rv(i){i.root.removeFromParent(),i.texture.dispose(),i.root.traverse(t=>{var e;t.isMesh&&t.geometry.dispose(),(e=t.material)==null||e.dispose()})}function Hu(i,t,e,n,r){const s=i.position,o=Math.hypot(s.x-t,s.z-e)>7?1:r;s.x+=(t-s.x)*o,s.z+=(e-s.z)*o,s.y=ce(s.x,s.z),i.rotation.y+=Math.atan2(Math.sin(n-i.rotation.y),Math.cos(n-i.rotation.y))*o}function Ra(i,t,e){i.leftArm.rotation.z=t?-2.28+Math.sin(e*12)*.44:0}function sv(i,t,e){const n=new Map;let r=0;function s(o,a){if(r!==e.slot&&(r=e.slot,t.parts.jacketMat.color.set(r?Ro[r]:3896928)),!e.active&&!n.size&&!e.waving){Ra(t.parts,!1,a);return}const c=e.members.filter(l=>l.slot!==e.slot);for(const[l,h]of n){const f=c.find(u=>u.slot===l);(!f||f.pet!==h.kind||f.name!==h.name)&&(rv(h),n.delete(l))}Ra(t.parts,e.waving,a);for(const l of c){let h=n.get(l.slot);h||(h=iv(l),i.add(h.root),n.set(l.slot,h));const{person:f,pet:u,badge:d}=h,g=1-Math.exp(-o*15);Hu(f.root,l.x,l.z,l.a,g),Hu(u.root,l.u,l.v,l.b,g),u.parts.scarf.visible=l.gear>=2,u.parts.hat.visible=l.gear>=3,u.parts.starBadge.visible=l.gear>=4;const x=l.moving?Math.sin(a*11)*.53:0,m=f.parts;m.leftLeg.rotation.x=x,Hh(m,a,x,l.moving),m.rightLeg.rotation.x=-x,m.leftArm.rotation.x=-x*.72,m.rightArm.rotation.x=x*.72,m.bodyPivot.position.y=Math.abs(x)*.14,Ra(m,l.wave,a),d.position.y=2.55+(l.wave?.16*Math.sin(a*7):0),u.parts.tailPivot.rotation.y=Math.sin(a*8)*.37,u.parts.legs.forEach((p,v)=>p.rotation.x=(v%2===0?1:-1)*x)}}return s.nearby=o=>e.members.filter(a=>a.slot!==e.slot&&Math.hypot(o.x-a.x,o.z-a.z)<=8).sort((a,c)=>a.slot-c.slot).map(a=>n.get(a.slot)).filter(Boolean),s}function ov({get:i,party:t,portrait:e,clearSpot:n,open:r,close:s,visible:o,toast:a,locked:c}){const l=fn("btnParty"),h="🏕️ 一起露营";let f=!1;function u(g,x=!1){if(!g)return;const m=i();for(let p=0;p<24;p++){const v=(p+t.slot*3)*Math.PI/6,M=p<12?1.85:3.2,_=g.x+Math.cos(v)*M,S=g.z+Math.sin(v)*M;if(!(Math.max(Math.abs(_),Math.abs(S))>40.8||Ni(_,S)||!n(_,S))&&!t.members.some(w=>w.slot!==t.slot&&Math.hypot(w.x-_,w.z-S)<1.1)){Object.assign(m.player,{x:_,z:S,rotY:Math.atan2(g.x-_,g.z-S)}),Object.assign(m.pet,{x:_,z:S}),x||(s(),t.wave());return}}x||a("附近没有空地")}function d(){if(c())return;const g=t.code,x=location.href.split("#")[0]+"#camp="+g,m=t.role==="host"||t.role==="guest",p=t.role==="host"?"房主":"访客",v=m?`
      <div class="room-head"><b>${p}</b><strong>${t.members.length} / 4</strong></div>
      <div class="room-list"></div>
      <div class="room-invite"><input id="inviteURL" readonly aria-label="邀请链接"><button id="shareRoom" class="btn-warm">复制邀请链接</button></div>
      <div class="room-actions"><button id="wave" class="btn-soft">👋 挥手打招呼</button>
      <button id="portrait" class="btn-warm" ${t.members.length<2?"disabled":""}>📸 伙伴合影</button></div>`:t.active?`<strong>${t.status}</strong>`:`
      <button id="hostCamp" class="btn-warm">创建共建营地</button>
      <div class="room-invite"><input id="joinCode" maxlength="500" placeholder="粘贴邀请链接"><button id="joinCamp" class="btn-soft">加入</button></div>
      <small id="connectIssue">${t.status}</small>`;if(r(h,`<div class="party-card">${v}
      <small>最多四人，自由共建。房主保留共建布局，个人营地和手账各自保存。</small>
      <small>仅分享给信任的朋友。房主离开后，本次联机结束。</small>
      ${t.active?'<button class="btn-soft" id="partCamp">退出联机</button>':""}</div>`),m){fn("inviteURL").value=x,fn("shareRoom").onclick=async()=>{try{await navigator.clipboard.writeText(x),fn("shareRoom").textContent="已复制"}catch{fn("inviteURL").select(),fn("shareRoom").textContent="请手动复制"}},fn("portrait").onclick=e,fn("wave").onclick=()=>{t.wave(),s()};const M=document.querySelector(".room-list");for(const _ of t.members){const S=document.createElement("div");S.style.borderLeftColor=Ro[_.slot];const w=document.createElement("span");w.textContent=_.slot+1+" · "+Gn[_.pet].emoji+" "+_.name,S.append(w);const A=document.createElement(_.slot===t.slot?"b":"button");A.textContent=_.slot===t.slot?"我":"去会合",_.slot!==t.slot&&(A.onclick=()=>u(t.members.find(C=>C.slot===_.slot))),S.append(A),M.append(S)}}else t.active||(fn("hostCamp").onclick=()=>t.start(),fn("joinCamp").onclick=()=>{const M=fn("joinCode").value.trim(),_=Cc(M)||M;sl(_)?t.start(_):fn("connectIssue").textContent="邀请链接无效"});t.active&&(fn("partCamp").onclick=()=>{t.leave(),s()})}return l.onclick=d,{update(){if(t.role==="guest"&&l.dataset.role!=="guest"&&(f=!0),f&&t.role==="guest"&&t.members.some(g=>g.slot===t.slot)){f=!1;const{x:g,z:x}=i().player,m=t.members.find(p=>p.slot!==t.slot&&Math.hypot(p.x-g,p.z-x)<.95);m&&u(m,!0)}l.dataset.role=t.role,fn("partyCount").textContent=t.active?(t.members.length||"…")+(t.members.length?"/4":""):"联机",o()===h&&d()},enter(){const g=Cc(location.href);g&&(t.start(g),d())}}}function av(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,c=new we;let l=0;for(let h=0;h<i.length;++h){const f=i[h];let u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in f.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0;const f=[];for(let u=0;u<i.length;++u){const d=i[u].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+h);h+=i[u].attributes.position.count}c.setIndex(f)}for(const h in s){const f=Gu(s[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(const h in o){const f=o[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<f;++u){const d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][u]);const g=Gu(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Gu(i){let t,e,n,r=-1,s=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}const o=new t(s),a=new Je(o,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const f=c/e;for(let u=0,d=h.count;u<d;u++)for(let g=0;g<e;g++){const x=h.getComponent(u,g);a.setComponent(u+f,g,x)}}else o.set(h.array,c);c+=h.count*e}return r!==void 0&&(a.gpuType=r),a}const Ca=new Map,cv=new Yt({vertexColors:!0,flatShading:!0,roughness:.82}),lv=new xn({vertexColors:!0}),uv=[new Vn,new Rs(.5),new Se(.48,.4,1,9)];function Vu(i){return Ca.has(i)||Ca.set(i,hv(i)),Ca.get(i).clone()}function hv(i){const t=new de,e=9457714,n=15048279,r=16769697,s=13579317,o=4817995,a=[[],[]];function c(u,d,g,x,m,p,v,M,_=0,S=0,w=0){const A=uv[u],C=A.index?A.toNonIndexed():A.clone();C.deleteAttribute("uv"),C.scale(p,v,M).rotateZ(_).rotateY(S).translate(g,x,m);const y=new Float32Array(3*C.attributes.position.count),b=new Lt(d);for(let P=0;P<y.length;P+=3)b.toArray(y,P);C.setAttribute("color",new Je(y,3)),a[w].push(C)}const l=(...u)=>c(0,...u),h=(...u)=>c(1,...u),f=(...u)=>c(2,...u);for(const u of[-.78,.78])for(const d of[-.38,.38])l(e,u,.12,d,.16,.49,.14);if(i==="garden"){l(5518118,0,.38,0,1.57,.25,.76);for(let u=0;u<3;u++)for(const d of[-1,1])l(u===1?n:e,0,.15+u*.16,d*.46,1.81,.135,.1),l(n,d*.86,.15+u*.16,0,.12,.14,.86);for(let u=-1;u<=1;u++)for(const d of[-1,1]){const g=u*.51,x=d*.22,m=.78+.1*Math.cos(3*u+d);l(o,g,.65,x,.04,.45,.04);for(const p of[-1,1])h(p===1?o:9289027,g+p*.11,.65,x,.22,.43,.2,-p*.97);for(let p=0;p<5;p++)h(u?16756032:16745621,g+.095*Math.sin(p*1.256),m,x+.095*Math.cos(p*1.256),.17,.13,.16);h(r,g,m+.056,x,.135,.16,.135)}}else if(i==="bed"){l(n,0,.28,0,1.82,.25,1.06),l(3241610,0,.46,0,1.7,.17,1.02);for(const u of[-.84,.84])l(e,u,.51,0,.14,.35,1.04);for(let u=0;u<8;u++)l(u%2?5808032:8901565,-.64+u*.117,.556,0,.115,.05,1.02);h(r,.52,.65,0,.65,.38,1.05),l(e,0,.37,-.5,1.74,.74,.16),h(r,0,.66,-.431,.28,.23,.1);for(let u=-1;u<2;u++)h(r,u*.146,.82-.036*Math.abs(u),-.43,.105,.125,.12)}else if(i==="stall"){l(e,0,.55,0,1.73,.83,1);for(let u=0;u<9;u++){const d=(u-4)*.213;l(u%2?n:13007168,d,.59,.5,.193,.72,.05),l(u%2?r:s,d,1.94,0,.215,.132,1.3),h(u%2?r:s,d,1.83,.58,.268,.38,.23)}l(r,0,.99,0,1.94,.116,1.13);for(const u of[-1,1])l(e,u*.816,1.47,-.39,.088,1.1,.11);for(let u=-2;u<=2;u++)f(u%2?14505521:s,u*.3,1.22,0,.253,.32,.25),f(r,u*.3,1.39,0,.27,.074,.27),l(r,u*.3,1.23,.106,.144,.106,.03);h(s,0,.6,.56,.46,.5,.25),h(o,.053,.8,.61,.31,.16,.11,.66)}else{l(e,0,.133,0,1.86,.34,.94);for(const u of[-1,1])l(e,u*.805,1.18,0,.134,2.17,.14),f(n,u*.805,2.28,0,.203,.16,.19),l(n,u*.805,.55,0,.191,.58,.23);for(let u=-2;u<=2;u++){const d=1.92+.051*u*u;l(e,u*.306,d,0,.365,.044,.04,u*.3),f(n,u*.306,d-.075,0,.14,.133,.14),h(u%2?16750933:16772732,u*.306,d-.26,0,.32,.43,.32,0,0,1)}for(const u of[-.42,0,.42])f(r,u,.41,0,.31,.25,.31)}return a.forEach((u,d)=>{if(!u.length)return;const g=new Pt(av(u),d?lv:cv);g.name=d?"glow":"frame",g.castShadow=!d,g.receiveShadow=!0,t.add(g),u.forEach(x=>x.dispose())}),t}const rn={garden:{icon:"🌱",name:"香草花圃",cost:{wood:1},label:"采收香草",item:"herb",r:1.12},bed:{icon:"🛏️",name:"伙伴软床",cost:{wood:1,herb:1},label:"恢复活力",r:1.07},stall:{icon:"🍓",name:"果酱小铺",cost:{wood:2,berry:1},label:"领取烤浆果",item:"roastBerry",r:1.28},light:{icon:"🏮",name:"星光灯架",cost:{wood:2},label:"夜采星光果",item:"starberry",r:1.07}},pn=(i,t,e)=>Math.hypot(i.x-t.x,i.z-t.z)<e,Pc=i=>Fe.find(t=>pn(i,t,6.1)),Wh=[[-2.3,-1.2,2.3],[1.1,.6,1.15],[1.2,2.9,1.18],[-.2,2.9,.53],[0,4.4,.54]],fv=oi.flatMap(i=>i.path.map(([t,e])=>({x:t,z:e}))),Xh=i=>typeof i=="string"&&/^[a-f0-9]{12}$/.test(i),$h=i=>i!==null&&typeof i=="object"&&Object.getPrototypeOf(i)===Object.prototype,Co=24,Wu=[];function al(i,t){if(!$h(i)||Object.keys(i).length!==5||!Xh(i.id)||typeof i.type!="string"||!Object.hasOwn(rn,i.type)||typeof i.x!="number"||!Number.isInteger(i.x*2)||typeof i.z!="number"||!Number.isInteger(i.z*2)||!Number.isInteger(i.rot)||i.rot<0||i.rot>7)return!1;const e=Pc(i),n=rn[i.type].r;return!!e&&!Ni(i.x,i.z)&&!Wh.some(([r,s,o])=>pn(i,{x:e.x+r,z:e.z+s},o+n))&&!fv.some(r=>pn(i,r,n+.88))&&!li.some(r=>pn(i,r,n+.7))&&!t.some(r=>r.id===i.id||pn(i,r,n+rn[r.type].r))}function cl(i){if(!Array.isArray(i)||i.length>Co)return!1;for(let t=0;t<i.length;t++)if(!al(i[t],i.slice(0,t)))return!1;return!0}function Yh(i=[],t){if(!cl(i)||!$h(t)||!Xh(t.id))return null;const{op:e,id:n,type:r,x:s,z:o,rot:a}=t,c=i.find(f=>f.id===n);if(e==="remove")return c?i.filter(f=>f.id!==n):null;if(e==="add"?c||i.length>=Co:e!=="move"||!c||c.type!==r)return null;const l={id:n,type:r,x:s,z:o,rot:a},h=i.filter(f=>f.id!==n);return al(l,h)?[...h,l]:null}function dv(i,t){const e=Yh(i.campBuild,t);if(!e)return!1;const n=(t.op==="remove"?i.campBuild:e).find(s=>s.id===t.id),r=Object.entries(rn[n.type].cost);if(t.op==="add"&&r.some(([s,o])=>(i.inv[s]||0)<o))return!1;if(t.op!=="move")for(const[s,o]of r)i.inv[s]=(i.inv[s]||0)+o*(t.op==="remove"?1:-1);return i.campBuild=e,!0}function pv(i,t){const e=rn[t.type],n=i.campDaily??(i.campDaily={});if(n[t.type]===i.day)return"明天再来";if(t.type==="light"&&i.time>=340&&i.time<=1200)return"夜晚再来";if(t.type==="bed"&&i.pet.energy>=100)return"活力已满";if(n[t.type]=i.day,e.item){i.inv[e.item]=(i.inv[e.item]||0)+1;const r=be[e.item];return r.icon+" "+r.name+" +1"}return i.pet.energy=100,i.pet.jump=1,"活力已满"}function mv({scene:i,camera:t,canvas:e,read:n,save:r,toast:s,sfx:o,canEdit:a,collectibles:c,companions:l}){const h=document.createElement("div");h.id="buildDock",h.innerHTML=`
 <div class="build-title glass-pill">🔨 <strong></strong><span id="woodStock"></span><button type="button" data-act="exit" title="退出建造">✕</button></div>
 <section class="build-tools glass-panel">
   <div class="build-picker">${Object.entries(rn).map(([nt,dt])=>`<button type="button" data-plan="${nt}">${dt.icon}<b>${dt.name}</b></button>`).join("")}</div>
   <div class="build-note"></div>
   <div class="build-action">
     <button type="button" data-act="rotate">↻ 旋转</button>
     <button type="button" data-act="remove">拆除</button>
     <button type="button" data-act="place"></button>
   </div>
 </section>`,document.body.append(h);const f=nt=>h.querySelector(nt),u=f(".build-title strong"),d=f(".build-note"),g=f("#woodStock"),x=f("[data-act=place]"),m=f("[data-act=remove]"),p=new Map,v=new bp,M=new Et,_=new de,S=new de,w=new xn({color:10616706,side:sn}),A=new Pt(new Xr(.96,1,48),w);A.rotation.x=-Math.PI*.5;const C=new Pt(new an(.145,.32,5),w);C.position.z=1.18,C.rotation.x=Math.PI*.5;const y=new Hn(new Wr(.083,8),new xn({color:16773036}),500);y.frustumCulled=!1;const b=new wh(16756818,0,5);b.visible=!1;const P=new Pt(new Xr(6.04,6.1,96),new xn({color:16766600,side:sn}));P.rotation.x=-Math.PI*.5,S.add(A,C),_.add(S,y,P),_.visible=!1,i.add(_,b);let N=()=>!1,B=null,G=null,H=null,U=null,Z=null,W=null,rt=!1,ct=!1;const ht=()=>n().campBuild??Wu,J=()=>Array.from(crypto.getRandomValues(new Uint8Array(6)),nt=>nt.toString(16).padStart(2,"0")).join("");function wt(nt){return Pc(nt)===H&&!(Math.abs(nt.x-We.x)<rn[nt.type].r+.7&&Math.abs(nt.z-We.z)<rn[nt.type].r+2.1)&&![[1.77,3.85,.64],[3.35,.36,.78],[1,-.8,.9],[-4.4,1.8,.5]].some(([dt,It,L])=>pn(nt,{x:H.x+dt,z:H.z+It},rn[nt.type].r+L))&&!c.some(dt=>pn(dt,nt,rn[nt.type].r+.38))&&(nt.op==="move"||ht().length<Co)&&al({id:nt.id,type:nt.type,x:nt.x,z:nt.z,rot:nt.rot},nt.op==="move"?ht().filter(dt=>dt.id!==nt.id):ht())}function Y(nt){const dt={op:"add",type:nt,id:J(),x:H.x,z:H.z,rot:1};let It=1/0,L;const re=n().player,bt=[re,n().pet];for(const at of l())bt.push(at,{x:at.u,z:at.v});for(let at=-6;at<=6;at++)for(let ft=-6;ft<=6;ft++){const Vt={...dt,x:H.x+ft,z:H.z+at};if(!wt(Vt))continue;const Ct=Math.hypot(re.x-Vt.x,re.z-Vt.z),R=Math.abs(Ct-2.72)+.035*Math.hypot(ft,at)+(bt.some(E=>pn(Vt,E,rn[nt].r+.52))?20:0);R<It&&(It=R,L=Vt)}U=L||dt,K()}function K(){const{x:nt,z:dt,type:It,rot:L,op:re}=U,bt=re==="move",at=rn[It],ft=n(),Vt=rt||bt,Ct=Object.entries(at.cost),R=Vt||Ct.every(([vt,ut])=>ft.inv[vt]>=ut),E=wt(U);ct=!1,(Z==null?void 0:Z.name)!==It&&(Z&&S.remove(Z),Z=Vu(It),Z.name=It,S.add(Z)),S.position.set(nt,ce(nt,dt)+.088,dt),S.rotation.y=L*Math.PI/4,A.scale.setScalar(at.r),C.position.z=at.r+.175,w.color.setHex(E&&R?8650614:16725273);for(const[vt,ut]of p)ut.visible=vt!==U.id;h.querySelectorAll("[data-plan]").forEach(vt=>vt.setAttribute("aria-pressed",String(vt.dataset.plan===It))),u.textContent=H.name,g.textContent=rt?"共建免费":`🪵 ${ft.inv.wood} · 🌿 ${ft.inv.herb} · 🍓 ${ft.inv.berry}`;const V=Vt?"":Ct.map(([vt,ut])=>be[vt].icon+"×"+ut).join(" ")+" · ",tt=bt?"点空地移动":R?E?"点地面预览，点设施编辑":ht().length>=Co?"已达建造上限":"请选择亮点":"材料不足";d.textContent=V+tt+" · "+at.label,m.hidden=!bt,m.textContent="拆除",x.disabled=!E||!R,x.textContent=bt?"✓ 保存位置":"✓ 放置";let it=0;const Q=new $t().makeRotationX(-Math.PI/2);for(let vt=-6;vt<=6;vt++)for(let ut=-6;ut<=6;ut++){const yt=H.x+ut,jt=H.z+vt;wt({...U,x:yt,z:jt})&&(Q.setPosition(yt,ce(yt,jt)+.1,jt),y.setMatrixAt(it++,Q))}y.count=it,y.instanceMatrix.needsUpdate=!0}function O(){H=null,U=null,W=null,_.visible=!1,document.body.classList.remove("placing");for(const nt of p.values())nt.visible=!0}function q(){if(H){O();return}if(!a())return;const nt=n();if(H=Fe.find(It=>pn(nt.player,It,9)),!H){s("请靠近营地建造");return}rt=N();const dt=ht().find(It=>pn(nt.player,It,1.5));_.visible=!0,P.position.set(H.x,ce(H.x,H.z)+.18,H.z),document.body.classList.add("placing"),dt?(U={...dt,op:"move"},K()):Y("garden")}function lt(nt){if(rt!==N()){O();return}if(!(nt.op!=="remove"&&!wt(nt))){if(rt){if(B(nt)===!1)return}else{if(!dv(n(),nt)){s("材料不足");return}r(),s(nt.op==="remove"?"材料已退回":nt.op==="move"?"位置已保存":"建好啦，靠近使用")}o.cook(),O()}}function mt(nt){nt==="exit"&&O(),nt==="rotate"&&(U.rot=(U.rot+1)%8,K()),nt==="place"&&!x.disabled&&lt(U),nt==="remove"&&U.op==="move"&&(ct?lt({op:"remove",id:U.id}):(ct=!0,m.textContent="确认拆除"))}h.addEventListener("click",nt=>{const dt=nt.target.closest("button");!H||!dt||(dt.dataset.plan?Y(dt.dataset.plan):mt(dt.dataset.act))}),document.getElementById("btnBuild").addEventListener("click",q),e.addEventListener("pointerdown",nt=>{H&&(W=nt.isPrimary&&nt.button===0?nt:null)}),e.addEventListener("pointercancel",()=>W=null),e.addEventListener("pointerup",nt=>{if(!H||!W||W.pointerId!==nt.pointerId||Math.hypot(nt.clientX-W.clientX,nt.clientY-W.clientY)>9)return;W=null;const dt=e.getBoundingClientRect();M.set(2*(nt.clientX-dt.left)/dt.width-1,1-2*(nt.clientY-dt.top)/dt.height),v.setFromCamera(M,t);const It=v.intersectObjects([...p.values()].filter(at=>at.visible),!0)[0],L=new I,re=new Si(new I(0,1,0),-ce(H.x,H.z));for(let at=0;at<4;at++){if(!v.ray.intersectPlane(re,L))return;re.constant=-ce(L.x,L.z)}const bt=ht().find(at=>at.id===(It==null?void 0:It.object.parent.name))??ht().find(at=>pn(at,L,.85));if(bt&&Pc(bt)===H)U={op:"move",...bt};else if(U.x=Math.round(L.x*2)/2,U.z=Math.round(L.z*2)/2,nt.pointerType==="touch"&&!wt(U)){const at=new $t;let ft=.98;for(let Vt=0;Vt<y.count;Vt++){y.getMatrixAt(Vt,at);const Ct=at.elements[12],R=at.elements[14],E=Math.hypot(L.x-Ct,L.z-R);E<ft&&(ft=E,U.x=Ct,U.z=R)}}K()});function zt(nt,dt,It){const L=ht();if(H&&(!a()||rt!==N())&&O(),G!==L){G=L;const bt=cl(L)?L:Wu;for(const[at,ft]of p)bt.some(Vt=>Vt.id===at&&Vt.type===ft.userData.type)||(i.remove(ft),p.delete(at));for(const at of bt){let ft=p.get(at.id);ft||(ft=Vu(at.type),ft.name=at.id,ft.userData.type=at.type,ft.scale.setScalar(.08),i.add(ft),p.set(at.id,ft)),ft.position.set(at.x,ce(at.x,at.z),at.z),ft.rotation.y=at.rot*Math.PI/4}H&&(U.op==="move"&&!bt.some(at=>at.id===U.id)?O():K())}let re=1/0;for(const bt of p.values())if(bt.scale.x<1&&bt.scale.setScalar(Math.min(1,bt.scale.x+nt*3.2)),bt.userData.type==="light"){bt.children[1].rotation.z=Math.sin(dt*2.8+bt.position.x)*.011;const at=bt.position.distanceToSquared(t.position);bt.visible&&at<re&&(re=at,b.position.copy(bt.position),b.position.y+=1.32)}b.visible=re<1/0&&It>.01,b.intensity=It*4.2,H&&(Z.position.y=.052+.048*Math.sin(dt*3))}return{sync:zt,toggle:q,get focus(){return H},clearSpot(nt,dt){const It={x:nt,z:dt};return!c.some(L=>pn(L,It,.94))&&!Fe.some(L=>Wh.some(([re,bt,at])=>pn(It,{x:L.x+re,z:L.z+bt},at+.35)))&&!ht().some(L=>pn(L,It,rn[L.type].r+.45))},setNetwork(nt,dt){N=nt,B=dt},key(nt){nt==="escape"||nt==="b"?O():nt==="r"?mt("rotate"):(nt==="enter"||nt===" ")&&mt("place")},prompt(){var re;const nt=n();let dt,It=1.95;for(const bt of ht()){const at=Math.hypot(nt.player.x-bt.x,nt.player.z-bt.z);at<It&&(It=at,dt=bt)}if(!dt||!Object.hasOwn(rn,dt.type))return null;const L=rn[dt.type];return{kind:"facility",obj:dt,dist:It,label:L.icon+" "+(((re=nt.campDaily)==null?void 0:re[dt.type])===nt.day?"明天再来":L.label)}},use(nt){s(pv(n(),nt)),o.gather(),r()}}}class gv{constructor(){this.ctx=null,this.muted=!1,this.stepTimer=0}ensure(){if(this.muted)return null;if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;t&&(this.ctx=new t)}return this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}tone(t,e=.12,n="sine",r=.08,s=null,o=0){const a=this.ensure();if(!a)return;const c=a.currentTime+o,l=a.createOscillator(),h=a.createGain();l.type=n,l.frequency.setValueAtTime(t,c),s&&l.frequency.exponentialRampToValueAtTime(s,c+e),h.gain.setValueAtTime(1e-4,c),h.gain.linearRampToValueAtTime(r,c+.015),h.gain.exponentialRampToValueAtTime(1e-4,c+e),l.connect(h),h.connect(a.destination),l.start(c),l.stop(c+e+.02)}greeting(t){const e=[380,515,214][t];for(const[n,r]of[1,1.38,1.13].entries()){const s=e*r;this.tone(s,.113,"triangle",.054,s*.83,.121*n),this.tone(s*2.03,.069,"sine",.014,s*2.2,.121*n)}}step(){this.tone(130+Math.random()*30,.05,"triangle",.03,72)}gather(){this.tone(520,.09,"sine",.08,740),this.tone(780,.12,"triangle",.06,980,.06)}petSound(t){t==="fox"?(this.tone(680,.08,"triangle",.07,960),this.tone(860,.1,"sine",.06,1200,.07)):t==="shiba"?(this.tone(360,.09,"sawtooth",.04,480),this.tone(520,.08,"triangle",.05,420,.09)):(this.tone(580,.16,"sine",.06,760),this.tone(640,.14,"sine",.05,500,.14))}eat(){this.tone(320,.07,"triangle",.06,410),this.tone(370,.07,"triangle",.06,470,.1),this.tone(540,.14,"sine",.07,680,.2)}cook(){[392,493.88,587.33,783.99].forEach((t,e)=>this.tone(t,.18,"triangle",.07,null,e*.07))}discover(){[523.25,659.25,783.99,1046.5].forEach((t,e)=>this.tone(t,.34,"sine",.08,null,e*.09))}levelUp(){[440,554.37,659.25,880,1108.73].forEach((t,e)=>this.tone(t,.28,"triangle",.08,null,e*.08))}splash(){this.tone(280,.12,"sine",.09,120),this.tone(640,.14,"sine",.06,980,.05)}}const Lc="wildtrail_3d_save_v1",ae=new gv,ko=document.getElementById("gameCanvas"),In=new s_({canvas:ko,antialias:!0,powerPreference:"high-performance"}),ll=Math.min(innerWidth,innerHeight)<=540||matchMedia("(pointer:coarse)").matches,qh=R_(ll);function ul(){const i=qh.ratio(innerWidth,innerHeight,devicePixelRatio);Math.abs(In.getPixelRatio()-i)>.01&&In.setPixelRatio(i)}ul();In.setSize(window.innerWidth,window.innerHeight);In.shadowMap.enabled=!0;In.shadowMap.type=qu;In.toneMapping=ju;In.toneMappingExposure=1.08;const Qt=new $d;Qt.background=new Lt(9489648);Qt.fog=new jc(10408690,.0115);const bn=new gn(46,window.innerWidth/window.innerHeight,.22,220);let xe=0,Yr=10.8,Pa=0;const Ve=new I(-16,1.7,16.5),Ic=new Ah(16772041,1.28);Qt.add(Ic);const Lr=new _p(14283007,5668166,.85);Qt.add(Lr);const ye=new Ah(16773580,1.85);ye.position.set(28,38,22);ye.castShadow=!0;const Xu=ll?1024:2048;ye.shadow.mapSize.set(Xu,Xu);ye.shadow.camera.near=5;ye.shadow.camera.far=110;const Ho=21;ye.shadow.camera.left=-Ho;ye.shadow.camera.right=Ho;ye.shadow.camera.top=Ho;ye.shadow.camera.bottom=-Ho;ye.shadow.bias=-6e-4;Qt.add(ye);Qt.add(ye.target);const jh=h_();A_(ye.shadow,jh.material);Qt.add(jh);const{group:xv,water:_v}=f_();Qt.add(xv);let La=7331;const on=()=>(La=La*16807%2147483647,(La-1)/2147483646),Ls=[[-21,3],[-8,-24],[28,-14]].map(([i,t],e)=>({x:i,z:t,r:2.04,object:S_(Qt,i,t,ce(i,t),e)})),Zh=c_(),vv=l_(Qt,ce,(i,t)=>Ni(i,t)||Bo(i,t)||el(i,t)),Ss=[];for(let i=0;i<302;i++){const t=(on()-.5)*(Ee*1.85),e=(on()-.5)*(Ee*1.85);if(Bo(t,e)||Ni(t,e)||Oo(t,e)<3.6||Fe.some(o=>Math.hypot(t-o.x,e-o.z)<7.2)||li.some(o=>Math.hypot(t-o.x,e-o.z)<3.6)||Math.abs(e-10)<2.8&&t>-18&&t<14||Math.abs(t+8)<2.8&&e>-18&&e<12||Math.abs(e+16)<2.8&&t>-6&&t<22||Math.hypot(t-Xe.x,e-Xe.z)<4.5||e>15&&e<26&&Math.abs(t+16)<5||Math.hypot(t+13,e-6)<4||Ls.some(o=>Math.hypot(t-o.x,e-o.z)<5)||Ss.some(o=>(t-o.x)**2+(e-o.z)**2<7))continue;const n=e<-9&&t<4?"oak":t>9||i%3===0?"pine":i%2?"cedar":"birch",r=.85+on()*.55,s=Zh(n,r);s.rotation.y=on()*Math.PI*2,!(Math.abs(t-We.x)<1.8&&Math.abs(e-We.z)<3.5)&&(s.position.set(t,ce(t,e)-.08,e),Ss.push({x:s.position.x,z:e,r:.72*r,object:s}))}const Mv=u_(Qt,Ss),yv=new Yt({color:8883078,roughness:.92,flatShading:!0});for(let i=0;i<28;i++){const t=(on()-.5)*(Ee*1.8),e=(on()-.5)*(Ee*1.8);if(Ni(t,e)||Fe.some(s=>Math.hypot(t-s.x,e-s.z)<7)||Math.hypot(t+16,e-16)<7)continue;const n=.48+on()*.6;if(Math.abs(t-We.x)<2&&Math.abs(e-We.z)<3.6)continue;const r=new Pt(new Ui(n,0),yv);r.castShadow=!0,r.receiveShadow=!0,r.position.set(t,ce(t,e)+n*.3,e),r.scale.set(1.2,.75,1),Qt.add(r)}const Po=Fe.map(i=>{const t=tv(i);return t.group.position.set(i.x,ce(i.x,i.z),i.z),Qt.add(t.group),{...i,...t}}),bv=[...Ss,...Ls,...Po.map(i=>({x:i.x-2.5,z:i.z-1.15,r:1.08,object:i.tent}))];function $u(i,t){return!Ni(i,t)&&!Ls.some(e=>Math.abs(e.x-i)<3&&Math.abs(e.z-t)<2.5)}const Es=li.map(i=>{const t=nv();return t.group.position.set(i.x,ce(i.x,i.z),i.z),Qt.add(t.group),{...i,...t}}),Ii=[];function rr(i,t,e,n,r){let s=0,o=0;for(;s<r&&o<60;){o++;const a=on()*Math.PI*2,c=2.6+on()*n,l=t+Math.cos(a)*c;let h=e+Math.sin(a)*c;if(Math.abs(l+16)<3.5&&h>16&&h<19&&(h+=2.25),Math.abs(l)>Ee-5||Math.abs(h)>Ee-5||Math.abs(l-We.x)<1.65&&Math.abs(h-We.z)<2.7||Ni(l,h)||Ls.some(d=>Math.hypot(l-d.x,h-d.z)<4.2)||Ss.some(d=>Math.hypot(l-d.x,h-d.z)<1.05)||Fe.some(d=>Math.hypot(d.x-l,d.z-h)<5.2)||Ii.some(d=>Math.hypot(d.x-l,d.z-h)<2.2))continue;const f=ev(i),u=ce(l,h);f.scale.setScalar(.81),f.position.set(l,u,h),Qt.add(f),Ii.push({type:i,x:l,z:h,y:u,mesh:f,picked:!1,respawn:0,phase:on()*6.28}),s++}}rr("berry",-15,12,8.5,6);rr("wood",-17,13,9,5);rr("mushroom",2,18,9,6);rr("herb",-4,-16,9,6);rr("berry",-3,-15,7,3);rr("mushroom",16,6,8,4);rr("starberry",22,-18,7,4);const Lo=new we,hl=48,fs=new Float32Array(hl*3),_o=[];for(let i=0;i<hl;i++){const t=(on()-.5)*62,e=(on()-.5)*62;fs[i*3]=t,fs[i*3+1]=ce(t,e)+1.2+on()*1.8,fs[i*3+2]=e,_o.push({baseY:fs[i*3+1],phase:on()*6.28,sp:1+on()*1.4})}Lo.setAttribute("position",new Je(fs,3));const Jh=new _h({color:16771450,size:.32,transparent:!0,opacity:0}),Sv=new vh(Lo,Jh);Qt.add(Sv);const Ci=new Pt(new Ne(.22,10,8),new Yt({color:15087942,emissive:5572624,emissiveIntensity:.3}));Ci.visible=!1;Qt.add(Ci);const ui=new Pt(new Se(.06,.07,.95,6),new Yt({color:8146474,roughness:.9}));ui.rotation.z=Math.PI/2;ui.visible=!1;Qt.add(ui);function Kh(i="fox",t="橘宝"){return{started:!1,day:1,time:8.6*60,weatherIdx:0,weatherTimer:90,player:{x:-16,z:16.5,rotY:.12,walkCycle:0,moving:!1},pet:{type:i,name:t||Gn[i].name,x:-17.6,z:16.2,rotY:.12,walkCycle:0,lv:1,xp:0,xpNext:60,hunger:86,energy:92,bond:30,bubble:"",bubbleTimer:0,jump:0,sleeping:!1},inv:{berry:2,mushroom:1,wood:2,herb:1,fish:0,starberry:0,roastBerry:0,shroomSoup:0,grilledFish:0,starPicnic:0},discovered:[],photos:{},stats:{gathered:0,cooked:0,fished:0,petted:0}}}let D=Kh(),ds="fox",Ue=kh();Qt.add(Ue.root);let Me=ol(D.pet.type);Qt.add(Me.root);function fl(i){Qt.remove(Me.root),Me=ol(i),Qt.add(Me.root)}const dn={},Ji={up:!1,down:!1,left:!1,right:!1};let Ce=null,ke=null,vo="base_camp",pe={active:!1,phase:"idle",timer:0,biteWindow:0},Kt=null;const je=mv({scene:Qt,camera:bn,canvas:ko,collectibles:Ii,sfx:ae,read:()=>D,save:Ke,toast:me,companions:()=>Sn.members.filter(i=>i.slot!==Sn.slot),canEdit:()=>D.started&&(!Sn.active||["host","guest"].includes(Sn.role))&&!Ce&&!pe.active&&!Ft}),dl=p_(Qt,{read:()=>D,modal:sr,save:Ke,sfx:ae}),Ev=M_(Qt);let Dc=!1;const tr=y_({read:()=>D,items:Ii,modal:sr,close:fi,sfx:ae,save:Ke,addXP:qn,portrait:()=>{Dc=!0},remote:()=>Sn.remote,refresh:()=>{xe=0,mi()}});document.getElementById("btnMap").onclick=()=>{!je.focus&&!Ce&&!pe.active&&!Ft&&tr.map()};const wv=U_(Qt,Ue);let Ft=null;const Sn=Q_({state:()=>D,apply:Yh,validLayout:cl,toast:me,change:()=>Qh.update()}),Qh=ov({party:Sn,portrait:Iv,clearSpot:je.clearSpot,get:()=>D,open:sr,close:fi,toast:me,visible:()=>Ce,locked:()=>!!(je.focus||Ft||pe.active)});je.setNetwork(()=>Sn.active,Sn.submit);const Uc=sv(Qt,Ue,Sn),Nc=document.getElementById("btnTrack");function tf(){if(!D.started||Ce||pe.active||Ft)return;const i=Zr(D);i.active=!i.active,i.active?(document.getElementById("campBanner").classList.add("hidden"),Kt=null,ui.visible=!1,D.pet.sleeping=!1,ae.petSound(D.pet.type),un("闻到了，跟我来！",1.6)):me("已暂停寻宝，爪印已记下"),Ke(),mi()}Nc.addEventListener("click",tf);function Tv(){const i=Ps(D.trail),t=Math.cos(xe),e=-Math.sin(xe),n=(D.player.x-i.x)*t+(D.player.z-i.z)*e<-.35?-1:1;Ft={point:i,age:0,paid:!1,standX:i.x+n*t*1.72,standZ:i.z+n*e*1.72,petX:i.x-n*t*1.17,petZ:i.z-n*e*1.17},Kt=null,ui.visible=!1,D.pet.sleeping=!1,D.pet.bubbleTimer=0,D.pet.jump=0,D.player.rotY=Math.atan2(i.x-D.player.x,i.z-D.player.z),ae.petSound(D.pet.type)}function Av(i){const t=Ft.age;if(Ft.age+=i,t<1.24&&Math.floor(t*7)!==Math.floor(Ft.age*7)&&ae.tone(240,.078,"triangle",.07,62),!Ft.paid&&Ft.age>=1.8){const e=D_(D);if(!e){Ft=null;return}Ft.paid=!0;const{trail:n,xp:r}=e,s=be[n.item];ae.discover(),D.pet.jump=1,me(`${n.icon} ${n.name} · ${s.icon} ${s.name} +1 · EXP +${r}`,"#ffe399"),un("宝藏到手！",1.6),qn(r)}Ft.age>=3.4&&(Ft=null)}function Ke(){const i=Sn.forSave();try{localStorage.setItem(Lc,JSON.stringify(i))}catch{try{const t={...D.photos},e=Object.keys(t);for(;;){if(!e.length)throw new Error("No space for progress");delete t[e.pop()];try{localStorage.setItem(Lc,JSON.stringify({...i,photos:t}));break}catch{}}}catch{me("无法保存进度");return}me("照片仅本次可用，请下载留存")}}function Rv(){try{const i=localStorage.getItem(Lc);return i?JSON.parse(i):null}catch{return null}}function me(i,t="#fff7e0"){const e=document.getElementById("toastLayer"),n=document.createElement("div");n.className="toast-item glass-pill",n.style.color=t,n.textContent=i,e.appendChild(n),setTimeout(()=>n.remove(),2350)}function ef(i,t){const e=document.getElementById("campBanner");document.getElementById("campBannerTitle").textContent=i,document.getElementById("campBannerSub").textContent=t,e.classList.remove("hidden"),e.style.animation="none",e.offsetWidth,e.style.animation="",setTimeout(()=>e.classList.add("hidden"),3400)}function un(i,t=2.6){D.pet.bubble=i,D.pet.bubbleTimer=t}function qn(i){const t=D.pet;for(t.xp+=i;t.xp>=t.xpNext;){t.xp-=t.xpNext,t.lv+=1,t.xpNext=Math.round(t.xpNext*1.45),t.bond=Math.min(100,t.bond+10),t.energy=Math.min(100,t.energy+20),ae.levelUp();const e=Dh.find(n=>n.lv===t.lv);me(`🎉 ${t.name} 升到 Lv.${t.lv}！`+(e?` 解锁 3D 配饰「${e.name}」`:""),"#ffe28a"),un(e?`新配饰: ${e.name}!`:"变强啦! ★",3.4)}Ke()}function nf(i){const t=Math.floor(i)%1440;return`${String(Math.floor(t/60)).padStart(2,"0")}:${String(Math.floor(t%60/5)*5).padStart(2,"0")}`}function rf(){let i=Uu[0],t=1/0;for(const e of Uu){const n=Math.hypot(D.player.x-e.x,D.player.z-e.z);n<t&&(t=n,i=e)}return i.name}function Cv(i){var t;return Ft?Ft.paid?"打开手账查看宝藏":"伙伴正在挖掘…":(t=D.trail)!=null&&t.active?D.trail.step===2?"找到土堆，和伙伴一起挖掘":`追踪金色爪印 · ${D.trail.step}/2`:i?i.hint:D.stats.petted<1?"按 P 或点击伙伴，和它打个招呼":D.stats.gathered<2?`在附近采集 2 份物资（${D.stats.gathered}/2）`:D.discovered.length<3?`跟随指南针打卡风景地标（${D.discovered.length}/5）`:D.stats.cooked<1?"靠近篝火按 Space 烹饪露营美食":D.stats.fished<1?"前往「松林瀑布湖」木栈道钓鱼":D.discovered.length<5?`收集全部 5 处旅途明信片（${D.discovered.length}/5）`:"自由露营中！陪伴伙伴解锁全部 3D 配饰 ✨"}function De(i,t){var r;const e=document.getElementById(i),n=String(t);e.textContent!==(((r=window.dreamLanguage)==null?void 0:r.t(n))??n)&&(e.textContent=n)}function mi(){var m,p,v;const i=D.pet,t=Gn[i.type];De("biomeName",rf());const e=(m=D.trail)!=null&&m.active?null:tr.target();De("objectiveText",Cv(e)),De("clockText",nf(D.time)),De("dayText",`D${D.day}`);const n=D.time<340||D.time>1200,r=_s[D.weatherIdx];De("weatherIcon",n&&r.id!=="rain"?"🌙":r.icon),De("weatherText",n&&r.id!=="rain"?"星空":r.name),De("photoBadge",`${D.discovered.length}/${li.length}`),De("petAvatar",t.emoji),De("petNameHud",i.name),De("petLvHud",`Lv.${i.lv}`),De("petMoodHud",i.sleeping?"💤 正在打盹":i.hunger<28?"🥺 肚子饿了":i.energy<25?"😪 有点累了":i.bond>=70?"🥰 超级粘你":"😊 心情愉快"),document.getElementById("barHunger").style.width=`${Math.round(i.hunger)}%`,De("valHunger",Math.round(i.hunger)),document.getElementById("barEnergy").style.width=`${Math.round(i.energy)}%`,De("valEnergy",Math.round(i.energy)),document.getElementById("barBond").style.width=`${Math.round(i.bond)}%`,De("valBond",Math.round(i.bond)),document.getElementById("barXp").style.width=`${Math.min(100,Math.round(i.xp/i.xpNext*100))}%`,De("petAccHint",`EXP ${i.xp}/${i.xpNext}`);const s=String(!!((p=D.trail)!=null&&p.active));Nc.getAttribute("aria-pressed")!==s&&Nc.setAttribute("aria-pressed",s);const o=(v=D.trail)!=null&&v.active?Ps(D.trail):e||li.find(M=>!D.discovered.includes(M.id))||li[4],a=o.x-D.player.x,c=o.z-D.player.z,l=Math.round(Math.hypot(a,c)*1.4),f=(Math.atan2(a,-c)+xe)*180/Math.PI;document.getElementById("compassArrow").style.transform=`rotate(${f}deg)`,De("compassLabel",`${o.name} · ${l}m`);const u=["N","NE","E","SE","S","SW","W","NW"],d=Math.round((-xe*180/Math.PI%360+360)%360/45)%8;De("compassCardinal",u[d]);const g=document.getElementById("interactBanner"),x=ke&&!Ce&&!pe.active;g.classList.toggle("hidden",!x),x&&De("interactText",ke.label)}function Go(){const i=D.pet;ae.petSound(i.type),i.sleeping=!1,i.jump=1,i.bond=Math.min(100,i.bond+8),D.stats.petted+=1;const t=["好舒服~ ♥","最喜欢 3D 露营啦！","蹭蹭你的裤脚~","继续去山顶探险吧！"];un(t[Math.floor(Math.random()*t.length)],2.4),qn(10),me(`抚摸了 ${i.name} · 亲密度 +8`,"#ffb8c2"),mi()}function Vo(i=null){const e=(i?[i]:["grilledFish","shroomSoup","roastBerry","starPicnic","starberry","fish","berry","mushroom","herb"]).find(s=>(D.inv[s]||0)>0&&be[s].hunger>0);if(!e)return me("背包里没有食物啦，去采集或钓鱼吧！","#ffd18a"),!1;const n=be[e];D.inv[e]-=1;const r=D.pet;return r.sleeping=!1,r.hunger=Math.min(100,r.hunger+n.hunger),r.energy=Math.min(100,r.energy+n.energy),r.bond=Math.min(100,r.bond+n.bond),r.jump=1,ae.eat(),un(`好吃！${n.icon}`,2.5),qn(n.cooked?22:12),me(`喂了 ${n.name}：饱食+${n.hunger} 亲密+${n.bond}`,"#ffe399"),Ke(),mi(),!0}function sf(){if(Ft)return;const i=D.player,t=Math.max(-Ee+6,Math.min(Ee-6,i.x+Math.sin(i.rotY)*6.5)),e=Math.max(-Ee+6,Math.min(Ee-6,i.z+Math.cos(i.rotY)*6.5));if(Ni(t,e)){me("前面是水边，换个方向丢树枝吧~","#bfe9ff");return}Kt={sx:i.x,sz:i.z,tx:t,tz:e,x:i.x,z:i.z,t:0,fetched:!1},ui.visible=!0,D.pet.sleeping=!1,un("我去捡回来！",2.2),ae.gather()}function of(){var s,o,a;if(Ft||je.focus)return null;if(((s=D.trail)==null?void 0:s.step)===2&&il(D))return{kind:"cache",label:"🐾 一起挖宝"};const i=D.player,t=tr.prompt();if((t==null?void 0:t.kind)==="neighbor")return t;const e=je.prompt();if(dl.prompt(i)&&(!e||e.dist>=1.35))return{kind:"plant",label:"🌱 "+We.name};if(e&&e.dist<1.35)return e;let n,r=2.6**2;for(const c of Ii){if(c.picked)continue;const l=(i.x-c.x)**2+(i.z-c.z)**2;l<r&&(r=l,n=c)}if(n){const c=be[n.type];return{kind:"collect",obj:n,label:`采集 ${c.icon} ${c.name}`}}for(const c of Es)if(!(D.discovered.includes(c.id)&&((o=D.photos)!=null&&o[c.id]))&&Math.hypot(i.x-c.x,i.z-c.z)<3.4)return{kind:"landmark",obj:c,label:`📸 拍照打卡「${c.name}」`};if(Math.hypot(i.x-Xe.x,i.z-Xe.z)<3.2)return{kind:"fish",obj:Xe,label:"🎣 在松林瀑布湖垂钓"};if(e&&((a=D.campDaily)==null?void 0:a[e.obj.type])!==D.day)return e;for(const c of Po)if(Math.hypot(i.x-c.x,i.z-c.z)<4.5)return{kind:"camp",obj:c,label:`⛺ 进入「${c.name}」`};return e}function af(){if(!Ce){if(pe.active){cf();return}if(ke=of(),!!ke){if(ke.kind==="plant"){dl.open();return}if(ke.kind==="neighbor"){tr.talk(ke.obj);return}if(ke.kind==="facility"){je.use(ke.obj);return}if(ke.kind==="cache"){Tv();return}if(ke.kind==="collect"){const i=ke.obj;i.picked=!0,i.mesh.visible=!1,i.respawn=45;const t=Math.random()<Gn[D.pet.type].gatherBonus?1:0,e=1+t;D.inv[i.type]=(D.inv[i.type]||0)+e,D.stats.gathered+=1,D.pet.energy=Math.max(10,D.pet.energy-1.5),ae.gather(),me(`获得 ${be[i.type].icon} ${be[i.type].name} ×${e}`+(t?"（伙伴嗅到啦！）":""),"#e9ffba"),t&&un("找到双份啦！",2),qn(8)}else if(ke.kind==="landmark"){const i=ke.obj,t=!D.discovered.includes(i.id);t&&D.discovered.push(i.id),D.photos??(D.photos={});try{D.photos[i.id]=rl(In,Qt,Ue,Me,Es,i,D)}catch(e){console.warn("Postcard capture failed",e)}ae.discover(),un("咔嚓！风景超赞！",3),t&&qn(38),ml(i,t)}else ke.kind==="fish"?Pv():ke.kind==="camp"&&Lv(ke.obj);Ke(),mi()}}}function Pv(){pe={active:!0,phase:"waiting",timer:Math.max(1.2,(2.2+Math.random()*2.2)*(1-Gn[D.pet.type].fishBonus*.4)),biteWindow:0},Rc(0),Ci.visible=!0,Ci.position.set(Xe.x+3.4,-.25,Xe.z),document.getElementById("fishingPanel").classList.remove("hidden"),document.getElementById("fishIcon").textContent="🎣",document.getElementById("fishStatus").textContent="等待鱼儿上钩…",un("静静等鱼来~",2.2)}function cf(){var i,t;if(pe.active){if(pe.phase==="bite"){ae.splash();const n=Math.random()<Gn[D.pet.type].fishBonus?2:1;D.inv.fish=(D.inv.fish||0)+n,D.stats.fished+=1;const r=C_(D,pe.biteWindow),s=((t=(i=window.dreamLanguage)==null?void 0:i.t)==null?void 0:t.call(i,r.name))||r.name;me(`${r.perfect?"★":"🎣"} ${s} · ${r.cm} cm　🐟 ×${n}　+${r.xp} XP`,"#b8f2ff"),un(r.perfect?"漂亮！正中金区！":"有烤鱼吃啦！",2.6),r.complete&&me("鱼谱收齐！获得星光野餐盒"),qn(r.xp),Ke()}else me("太早拉竿啦，鱼儿游走了~","#d7e3fc");pe.active=!1,pe.phase="idle",Ci.visible=!1,document.getElementById("fishingPanel").classList.add("hidden")}}function pl(i){const t=document.createElement("span");return t.textContent=i,t.innerHTML}function sr(i,t){Ce=i,document.getElementById("modalBody").scrollTop=0,document.getElementById("modalTitle").innerHTML=i,document.getElementById("modalBody").innerHTML=t,document.getElementById("modalOverlay").classList.remove("hidden")}function fi(){Ce=null,document.getElementById("modalOverlay").classList.add("hidden")}function Lv(i){var n;const t=`
    <div class="modal-tile highlight" style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
      <div>
        <div style="font-weight:700;font-size:15px;">${i.name} · ${i.en}</div>
        <div style="font-size:12px;opacity:.8;margin-top:3px;">在篝火旁休整恢复活力、切换昼夜，或烹饪美食喂给 ${pl(D.pet.name)}。</div>
      </div>
      <span style="font-size:30px;">🔥</span>
    </div>
    <div class="modal-grid-2">
      <button type="button" class="btn-soft modal-tile" onclick="window.restAtCamp(6.5*60)">
        <div style="font-weight:700;">🌅 睡到清晨 (06:30)</div>
        <div style="font-size:11px;opacity:.72;margin-top:3px;">恢复 100% 活力，开启新的一天</div>
      </button>
      <button type="button" class="btn-soft modal-tile" onclick="window.restAtCamp(17.5*60)">
        <div style="font-weight:700;">🌇 休整到晚霞 (17:30)</div>
        <div style="font-size:11px;opacity:.72;margin-top:3px;">最适合看山谷日落的黄金时刻</div>
      </button>
      <button type="button" class="btn-soft modal-tile" onclick="window.restAtCamp(21*60)">
        <div style="font-weight:700;">🌌 守候星空 (21:00)</div>
        <div style="font-size:11px;opacity:.72;margin-top:3px;">萤火虫与暖黄营火最迷人</div>
      </button>
      <button type="button" class="btn-warm modal-tile" onclick="window.openBagModal()">
        <div style="font-weight:700;">🍲 篝火烹饪与背包</div>
        <div style="font-size:11px;opacity:.9;margin-top:3px;">做一道热腾腾的露营料理</div>
      </button>
    </div>
    <div style="font-size:12px;color:#ffe399;font-weight:700;">快速移步其他营地</div>
    <div style="display:flex;flex-wrap:wrap;gap:8px;">
      ${Fe.map(r=>`<button type="button" class="btn-soft btn-sm" onclick="window.travelToCamp('${r.id}')">⛺ ${r.name}</button>`).join("")}
    </div>
  `,e=i.id==="base_camp"&&((n=tr.prompt())==null?void 0:n.kind)==="supper";sr(`⛺ ${i.name}`,(e?'<button class="btn-warm btn-lg" id="banquet">点亮星灯</button>':"")+t),e&&(document.getElementById("banquet").onclick=tr.light)}window.restAtCamp=i=>{if(Sn.remote){fi(),me("由房主调整营地时间");return}zh(D,i-D.time+(i<=D.time?1440:0)),i<=D.time&&(D.day+=1),D.time=i,D.pet.energy=100,D.pet.bond=Math.min(100,D.pet.bond+6),D.pet.sleeping=!1,D.weatherIdx=Math.floor(Math.random()*_s.length),D.weatherTimer=90,ae.cook(),un("睡得真香！活力满满~",2.8),qn(15),me(`⛺ 休息好了！现在是第 ${D.day} 天 ${nf(D.time)}`,"#ffe8a3"),Ke(),fi(),mi()};window.travelToCamp=i=>{const t=Fe.find(e=>e.id===i);t&&(D.player.x=t.x,D.player.z=t.z+4.2,D.pet.x=t.x-1.6,D.pet.z=t.z+4.2,ef(t.en,t.name),ae.gather(),fi(),Ke())};window.openBagModal=()=>{const i=Object.keys(be).filter(e=>(D.inv[e]||0)>0),t=`
    <div style="display:flex;justify-content:space-between;font-size:12px;color:#ffe399;">
      <span>点击食物直接喂给 ${pl(D.pet.name)}</span>
      <span>EXP ${D.pet.xp}/${D.pet.xpNext}</span>
    </div>
    <div class="modal-grid-3">
      ${i.length?i.map(e=>{const n=be[e];return`<button type="button" class="btn-soft modal-tile" ${n.hunger>0?`onclick="window.feedFromBag('${e}')"`:""}>
          <div style="display:flex;justify-content:space-between;font-size:18px;"><span>${n.icon}</span><strong style="font-size:12px;color:#ffd166;">×${D.inv[e]}</strong></div>
          <div style="font-size:12px;font-weight:700;margin-top:4px;">${n.name}</div>
          <div style="font-size:10px;opacity:.72;">${n.hunger>0?`饱食+${n.hunger} 亲密+${n.bond}`:"露营材料"}</div>
        </button>`}).join(""):'<div style="opacity:.7;font-size:12px;">背包空空的，快去采集吧！</div>'}
    </div>
    <div style="font-size:12px;color:#ffe399;font-weight:700;margin-top:4px;">🍲 篝火料理食谱</div>
    <div style="display:flex;flex-direction:column;gap:8px;">
      ${Cs.map(e=>{const n=be[e.id],r=Object.entries(e.need).every(([o,a])=>(D.inv[o]||0)>=a),s=Object.entries(e.need).map(([o,a])=>{const c=D.inv[o]||0;return`<span class="${c>=a?"ok-txt":"bad-txt"}">${be[o].icon}${be[o].name} ${c}/${a}</span>`}).join(" · ");return`<div class="recipe-row">
          <div>
            <div style="font-weight:700;font-size:13px;">${n.icon} ${n.name} <span style="font-size:10px;color:#ffd166;">+${e.xp}XP</span></div>
            <div style="font-size:11px;opacity:.82;margin-top:2px;">${s}</div>
          </div>
          <button type="button" class="${r?"btn-warm":"btn-soft"} btn-sm" onclick="window.cookRecipe('${e.id}')">烹饪</button>
        </div>`}).join("")}
    </div>
  `;sr("🎒 营包与篝火烹饪",t)};window.feedFromBag=i=>{Vo(i)&&window.openBagModal()};window.cookRecipe=i=>{const t=Cs.find(e=>e.id===i);if(!t||!Object.entries(t.need).every(([e,n])=>(D.inv[e]||0)>=n)){me("材料还不够哦！","#ffd1a3");return}Object.entries(t.need).forEach(([e,n])=>{D.inv[e]-=n}),D.inv[i]=(D.inv[i]||0)+1,D.stats.cooked+=1,ae.cook(),qn(t.xp),me(`🍲 做好了 ${be[i].icon} ${be[i].name}！`,"#ffe88a"),un("好香啊！流口水~",2.6),Ke(),window.openBagModal(),mi()};const lf={id:"supper",name:"星灯晚餐",desc:"山谷里的第一张全家福。"},Ir=Array.from({length:3},(i,t)=>({id:"party"+t,name:"伙伴合影",desc:"手账会保留最近三张伙伴合影"}));function Iv(){Uc(0,Re);const i=Uc.nearby(D.player);if(!i.length)return me("请先与伙伴会合");const t={...D.player,name:rf(),yaw:xe};let e;try{e=rl(In,Qt,Ue,Me,Es,t,D,i,Ii)}catch{return me("合影失败，请重试")}if(!ii(e))return me("合影失败，请重试");const n=D.photos??(D.photos={});for(let r=Ir.length-1;r>0;r--){const s=ii(n[Ir[r-1].id]);s&&(n[Ir[r].id]=s)}n.party0=e,Ke(),ae.discover(),ml(Ir[0])}window.openJournalModal=()=>{var s,o;const i=D.pet,t=Gn[i.type],e=Zr(D).count,n=Dh.filter(a=>i.lv>=a.lv).map(a=>a.name).join("、")||"暂无（Lv.2 解锁红丝巾）",r=`
    <div class="modal-tile highlight" style="display:flex;align-items:center;gap:12px;">
      <span style="font-size:36px;">${t.emoji}</span>
      <div>
        <div style="font-weight:700;font-size:15px;">${pl(i.name)} · ${t.name} (Lv.${i.lv})</div>
        <div style="font-size:12px;opacity:.82;margin-top:2px;">${t.trait}</div>
        <div style="font-size:11px;color:#ffe399;margin-top:2px;">3D 配饰：${n}</div>
      </div>
    </div>
    ${ii((s=D.photos)==null?void 0:s.supper)?`<button class="photo-thumb" data-shot="supper"><img src="${ii(D.photos.supper)}" alt="星灯晚餐"></button>`:""}
    ${ii((o=D.photos)==null?void 0:o.party0)?`<div class="modal-tile"><strong>📸 伙伴合影</strong><div class="team-album">${Ir.map(({id:a})=>{const c=ii(D.photos[a]);return c?`<button class="photo-thumb" data-shot="${a}"><img src="${c}" alt="伙伴合影"></button>`:""}).join("")}</div></div>`:""}
    <div class="modal-tile treasure-page">
      <strong>🐾 伙伴寻宝 · ${e}</strong>
      <div>${oi.map((a,c)=>`<span>${c<e?a.icon+" "+a.name:"🔒"}</span>`).join("")}</div>
      <small>点指南针旁的爪印追踪宝藏。集齐三枚，回程还能再找！</small>
    </div>
    <div class="modal-grid-4">
      <div class="modal-tile"><div style="font-size:18px;font-weight:800;color:#ffe399;">${D.stats.gathered}</div><div style="font-size:10px;opacity:.72;">采集</div></div>
      <div class="modal-tile"><div style="font-size:18px;font-weight:800;color:#ffe399;">${D.stats.cooked}</div><div style="font-size:10px;opacity:.72;">烹饪</div></div>
      <div class="modal-tile"><div style="font-size:18px;font-weight:800;color:#ffe399;">${D.stats.fished}</div><div style="font-size:10px;opacity:.72;">垂钓</div></div>
      <div class="modal-tile"><div style="font-size:18px;font-weight:800;color:#ffe399;">${D.day}</div><div style="font-size:10px;opacity:.72;">天数</div></div>
    </div>
    <div style="font-size:12px;color:#ffe399;font-weight:700;">📸 旅途明信片 (${D.discovered.length}/${li.length})</div>
    <div class="modal-grid-2">
      ${li.map(a=>{var h;const c=D.discovered.includes(a.id),l=ii((h=D.photos)==null?void 0:h[a.id]);return`<div class="modal-tile ${c?"highlight":""}">
          ${l?`<button class="photo-thumb" data-shot="${a.id}"><img src="${l}" alt="${a.name}"></button>`:""}
          <div style="display:flex;justify-content:space-between;"><span>${c?a.emoji:"🔒"}</span><span style="font-size:10px;opacity:.7;">${a.biome}</span></div>
          <div style="font-weight:700;font-size:13px;margin-top:4px;">${c?a.name:"未探索地标"}</div>
          <div style="font-size:11px;opacity:.78;margin-top:2px;">${c?a.desc:"跟随顶部指南针去打卡拍照"}</div>
        </div>`}).join("")}
    </div>
  `;sr("📖 山野旅途手账",r+L_(D))};document.getElementById("modalBody").addEventListener("click",i=>{var n,r;const t=(n=i.target.closest("[data-shot]"))==null?void 0:n.dataset.shot;if(!t)return;const e=t==="supper"?lf:li.find(s=>s.id===t)||Ir.find(s=>s.id===t);e&&ii((r=D.photos)==null?void 0:r[t])&&ml(e,!1,!0)});function ml(i,t=!1,e=!1){var r;const n=ii((r=D.photos)==null?void 0:r[i.id]);sr(e?"📖 山野旅途手账":"📸 拍到新明信片！",`
    ${n?`<img class="souvenir" src="${n}" alt="${i.name}">`:""}
    <div class="caption"><strong>${i.name}</strong>${t?" · EXP +38":""}<br>${i.desc}</div>
    <div class="photo-actions">
      ${n?`<a class="btn-soft" href="${n}" download="WildTrail-${i.id}.jpg">保存合影</a>`:""}
      <button type="button" class="btn-warm btn-lg" id="keepCard">${e?"返回手账":"收入旅途手账 ✨"}</button>
    </div>
  `),document.getElementById("keepCard").onclick=e?window.openJournalModal:fi}window.addEventListener("pagehide",()=>{D.started&&Ke()});window.addEventListener("resize",()=>{bn.aspect=window.innerWidth/window.innerHeight,bn.updateProjectionMatrix(),ul(),In.setSize(window.innerWidth,window.innerHeight)});window.addEventListener("keydown",i=>{var e;const t=i.key.toLowerCase();if(!(i.target instanceof HTMLInputElement&&t!=="escape")&&(["arrowup","arrowdown","arrowleft","arrowright"," "].includes(t)&&i.preventDefault(),dn[t]=!0,!!D.started)){if(t==="escape"&&Ce){fi();return}if(Ce){!i.repeat&&(t===" "||t==="r")&&((e=document.getElementById("serve"))==null||e.click());return}if(je.focus){i.repeat||je.key(t),t==="enter"&&i.preventDefault();return}t==="g"&&!i.repeat?document.getElementById("btnMap").click():t==="n"&&!i.repeat?document.getElementById("btnParty").click():t==="b"&&!i.repeat?je.toggle():(t===" "||t==="r")&&!i.repeat?af():t==="t"&&!i.repeat?tf():t==="p"?Go():t==="f"?Vo():t==="c"?window.openBagModal():t==="m"&&window.openJournalModal()}});window.addEventListener("keyup",i=>{dn[i.key.toLowerCase()]=!1});N_(ko,i=>{xe+=i},i=>{Yr=Math.max(6,Math.min(32,Yr*i))});window.addEventListener("blur",()=>{for(const i of Object.keys(dn))dn[i]=!1;for(const i of Object.keys(Ji))Ji[i]=!1;document.querySelectorAll(".dpad-btn").forEach(i=>i.classList.remove("active"))});ko.addEventListener("wheel",i=>{Yr=Math.max(6,Math.min(32,Yr+i.deltaY*.015))},{passive:!0});document.querySelectorAll(".dpad-btn").forEach(i=>{const t=i.dataset.dir,e=n=>{Ji[t]=n,i.classList.toggle("active",n)};i.addEventListener("pointerdown",n=>{n.preventDefault(),e(!0)}),i.addEventListener("pointerup",()=>e(!1)),i.addEventListener("pointercancel",()=>e(!1)),i.addEventListener("pointerleave",()=>e(!1))});document.getElementById("touchPlay").addEventListener("click",sf);document.getElementById("touchPet").addEventListener("click",Go);document.getElementById("touchFeed").addEventListener("click",()=>Vo());document.getElementById("btnInteractPrompt").addEventListener("click",af);document.getElementById("btnPetQuick").addEventListener("click",Go);document.getElementById("btnFeedQuick").addEventListener("click",()=>Vo());document.getElementById("btnPlayQuick").addEventListener("click",sf);document.getElementById("petCard").addEventListener("click",Go);document.getElementById("btnBag").addEventListener("click",window.openBagModal);document.getElementById("btnJournal").addEventListener("click",window.openJournalModal);document.getElementById("btnModalClose").addEventListener("click",fi);document.getElementById("modalOverlay").addEventListener("click",i=>{i.target.id==="modalOverlay"&&fi()});document.getElementById("btnFishPull").addEventListener("click",cf);document.getElementById("btnCamReset").addEventListener("click",()=>{xe=0,Yr=10.8});document.getElementById("btnAudio").addEventListener("click",()=>{ae.muted=!ae.muted,document.getElementById("btnAudio").textContent=ae.muted?"🔇":"🔊"});document.querySelectorAll(".pet-choice").forEach(i=>{i.addEventListener("click",()=>{ds=i.dataset.pet,document.querySelectorAll(".pet-choice").forEach(e=>e.classList.remove("selected")),i.classList.add("selected");const t={fox:"橘宝",shiba:"豆豆",cat:"雪团"};document.getElementById("petNameInput").value=t[ds],fl(ds),ae.petSound(ds)})});function uf(){var i;for(const t of Ls)Math.abs(D.player.x-t.x)<3&&Math.abs(D.player.z-t.z)<2.5&&(D.player.z=t.z+3.65,D.pet.z=t.z+3.7);document.getElementById("titleScreen").classList.add("hidden"),document.getElementById("hudRoot").classList.remove("hidden"),document.getElementById("touchControls").classList.remove("hidden"),xe=0,vo=(i=Fe.find(t=>Math.hypot(D.player.x-t.x,D.player.z-t.z)<6.5))==null?void 0:i.id,Qh.enter(),mi(),ae.discover()}document.getElementById("btnStartNew").addEventListener("click",()=>{const i=document.getElementById("petNameInput").value.trim();D=Kh(ds,i),xe=0,D.started=!0,fl(D.pet.type),Ke(),uf()});const ni=Rv();if(Cc(location.href)){document.querySelector(".title-sub").textContent="朋友邀请你一起建设营地";const i=document.getElementById("btnStartNew");ni!=null&&ni.pet&&i.classList.add("hidden"),document.getElementById(ni!=null&&ni.pet?"btnContinue":"btnStartNew").textContent="加入朋友的营地"}if(ni&&ni.pet){const i=document.getElementById("btnContinue");i.classList.remove("hidden"),i.addEventListener("click",()=>{D=ni,D.started=!0,fl(D.pet.type),uf()})}const Ia=new Lt(9489648),Dv=new Lt(15900525),Da=new Lt(1450555),bi=new Lt,Ua=new I;let Na=performance.now(),Re=0;const Uv=X_(Qt,_v,ye,Lr);function hf(i){var K;requestAnimationFrame(hf),D.started&&!Ce&&!document.hidden&&qh.observe(i-Na)&&ul();const t=Math.min(.05,(i-Na)/1e3);Na=i,Re+=t,D.started&&!Ce&&(dn.q&&(xe+=t*1.45),dn.e&&(xe-=t*1.45)),D.started&&!Ce&&!Sn.remote&&(D.time+=t*1.5,D.time>=1440&&(D.time-=1440,D.day+=1));const e=D.time/60;let n=0;if(e>=6&&e<16.5)bi.copy(Ia),ye.intensity=1.85,Lr.intensity=.85;else if(e>=16.5&&e<19.5){const O=(e-16.5)/3;bi.copy(Ia).lerp(Dv,Math.sin(O*Math.PI)),n=nn.smoothstep(O,.3,1),bi.lerp(Da,n),ye.intensity=1.85-O*1.5,Lr.intensity=.85-O*.51}else if(e>=19.5||e<5.2)bi.copy(Da),n=1,ye.intensity=.35,Lr.intensity=.34;else{const O=(e-5.2)/.8;bi.copy(Da).lerp(Ia,O),n=1-O,ye.intensity=.35+O*1.5,Lr.intensity=.34+O*.51}Ic.position.set(Math.sin(xe),.4,Math.cos(xe)),Ic.intensity=1.14-n*(D.supperDay===D.day?.13:.56);const r=Uv(D,D.started&&!Ce&&!Sn.remote?t:0,Re,n,bi),s=(1-.858*n)*(1-.38*r);Zh.light(s),vv(Re,s),Qt.background.copy(bi),Qt.fog.color.copy(bi),Jh.opacity=Math.max(0,n*.9)*(1-r);const o=Lo.attributes.position.array;for(let O=0;O<hl;O++)o[O*3+1]=_o[O].baseY+Math.sin(Re*_o[O].sp+_o[O].phase)*.45;Lo.attributes.position.needsUpdate=!0;const a=ll?Po.reduce((O,q)=>O.group.position.distanceToSquared(Ve)<q.group.position.distanceToSquared(Ve)?O:q):null;for(const O of Po){const q=Math.sin(Re*11+O.x)*.14;O.flameOuter.scale.set(1+q*.6,1+q,1+q*.6),O.flameInner.scale.set(1-q*.4,1+q*1.2,1-q*.4),O.fireLight.visible=!a||O===a,O.fireLight.intensity=3.8+n*4.5+Math.sin(Re*14)*.6}for(const O of Es)O.orb.rotation.y+=t*1.2,O.orb.position.y=1.9+Math.sin(Re*2.4+O.x)*.18;for(const O of Ii)O.picked?(O.respawn-=t,O.respawn<=0&&(O.picked=!1,O.mesh.visible=!0)):(O.mesh.rotation.y+=t*.7,O.mesh.position.y=O.y+Math.sin(Re*2.6+O.phase)*.08);pe.active&&!Ce&&(pe.phase==="waiting"?(pe.timer-=t,Ci.position.y=-.25+Math.sin(Re*4)*.05,pe.timer<=0&&(pe.phase="bite",pe.biteWindow=2.6,Rc(2.6),ae.splash(),document.getElementById("fishIcon").textContent="❗",document.getElementById("fishStatus").textContent="鱼儿咬钩了！快收竿！",un("上钩啦！！",1.5))):pe.phase==="bite"&&(Ci.position.y=-.25+Math.sin(Re*18)*.16,pe.biteWindow-=t,Rc(pe.biteWindow),pe.biteWindow<=0&&(pe.active=!1,pe.phase="idle",Ci.visible=!1,document.getElementById("fishingPanel").classList.add("hidden"),me("慢了一拍，鱼儿挣脱了~","#ffd7ba"))));const c=D.player;let l=0,h=0;D.started&&!Ce&&!pe.active&&!Ft&&!je.focus&&((dn.w||dn.arrowup||Ji.up)&&(h-=1),(dn.s||dn.arrowdown||Ji.down)&&(h+=1),(dn.a||dn.arrowleft||Ji.left)&&(l-=1),(dn.d||dn.arrowright||Ji.right)&&(l+=1));const f=l!==0||h!==0;if(c.moving=f,f){const O=Math.hypot(l,h);l/=O,h/=O;const q=Math.cos(xe),lt=Math.sin(xe),mt=l*q+h*lt,zt=-l*lt+h*q,nt=7.4*Gn[D.pet.type].speedBonus,dt=Math.max(-Ee+3,Math.min(Ee-3,c.x+mt*nt*t)),It=Math.max(-Ee+3,Math.min(Ee-3,c.z+zt*nt*t));$u(dt,c.z)&&(c.x=dt),$u(c.x,It)&&(c.z=It),c.rotY=Math.atan2(mt,zt),c.walkCycle+=t*11,ae.stepTimer-=t,ae.stepTimer<=0&&(ae.step(),ae.stepTimer=.28)}if(Ft&&!Ce){const O=Ft.standX-c.x,q=Ft.standZ-c.z,lt=Math.hypot(O,q);if(lt>.01){const mt=Math.min(1,t*5/lt);c.x+=O*mt,c.z+=q*mt,c.walkCycle+=t*11,c.moving=!0,c.rotY=Math.atan2(Ft.point.x-c.x,Ft.point.z-c.z)}}Ue.root.position.set(c.x,ce(c.x,c.z),c.z);const u=Ce&&((K=tr.prompt())==null?void 0:K.obj),g=(u?Math.atan2(u.x-c.x,u.z-c.z):c.rotY)-Ue.root.rotation.y;Ue.root.rotation.y+=Math.atan2(Math.sin(g),Math.cos(g))*(1-Math.exp(-t*18));const x=c.moving?Math.sin(c.walkCycle)*.55:0;Ue.parts.bodyPivot.rotation.z=x*.082,Ue.parts.bodyPivot.rotation.x=c.moving?.087:0,Ue.parts.leftLeg.rotation.x=x,Hh(Ue.parts,Re,x,c.moving),Ue.parts.rightLeg.rotation.x=-x,Ue.parts.leftArm.rotation.x=-x*.7,Ue.parts.rightArm.rotation.x=x*.7,Ue.parts.leftArm.rotation.z=nn.damp(Ue.parts.leftArm.rotation.z,u?-2+.25*Math.sin(Re*6):0,11,t),Ue.parts.bodyPivot.position.y=f?Math.abs(Math.sin(c.walkCycle))*.08:Math.sin(Re*2.5)*.02;const m=D.pet;D.started&&!Ce&&(m.hunger=Math.max(0,m.hunger-t*.14),m.energy=Math.max(0,m.energy-t*(f?.12:.025))),m.bubbleTimer>0&&(m.bubbleTimer-=t),m.jump>0&&(m.jump=Math.max(0,m.jump-t*2.6));let p=c.x-Math.sin(c.rotY)*2+Math.cos(c.rotY)*.6,v=c.z-Math.cos(c.rotY)*2-Math.sin(c.rotY)*.6;!f&&!Kt&&(p=c.x-1.38*Math.cos(xe),v=c.z+1.38*Math.sin(xe)+.18),Kt&&(Kt.t<1&&(Kt.t=Math.min(1,Kt.t+t*2.2),Kt.x=Kt.sx+(Kt.tx-Kt.sx)*Kt.t,Kt.z=Kt.sz+(Kt.tz-Kt.sz)*Kt.t,ui.position.set(Kt.x,ce(Kt.x,Kt.z)+.18+Math.sin(Kt.t*Math.PI)*1.4,Kt.z)),Kt.fetched?(ui.position.set(m.x+Math.sin(m.rotY)*.55,ce(m.x,m.z)+.65,m.z+Math.cos(m.rotY)*.55),Math.hypot(m.x-c.x,m.z-c.z)<2.2&&(Kt=null,ui.visible=!1,m.bond=Math.min(100,m.bond+6),ae.petSound(m.type),qn(12),me(`🪵 和 ${m.name} 玩了丢树枝！亲密 +6`,"#ffe399"))):(p=Kt.x,v=Kt.z,Math.hypot(m.x-Kt.x,m.z-Kt.z)<.9&&Kt.t>=1&&(Kt.fetched=!0,m.jump=1,un("捡到啦！",1.8))));const M=Zr(D);D.started&&!Ce&&!pe.active&&!Kt&&!Ft&&I_(D)&&(ae.gather(),un(M.step===2?"前面有宝藏！":"还有一串爪印！",1.3),Ke());const _=(Ft==null?void 0:Ft.point)||Ps(M),S=!Kt&&!pe.active&&(Ft||M.active&&Math.hypot(c.x-_.x,c.z-_.z)<6.8);S&&(p=(Ft==null?void 0:Ft.petX)??_.x-.95,v=(Ft==null?void 0:Ft.petZ)??_.z+.45,m.sleeping=!1);const w=p-m.x,A=v-m.z,C=Math.hypot(w,A),y=C>(S?.15:.7);if(y){m.sleeping=!1;const O=Math.min(9.5,Math.max(3.8,C*2.4))*Gn[m.type].speedBonus;m.x+=w/C*Math.min(C,O*t),m.z+=A/C*Math.min(C,O*t),m.rotY=Math.atan2(w,A),m.walkCycle+=t*13}else S?(m.rotY=Math.atan2(_.x-m.x,_.z-m.z),Ft&&!Ce&&Av(t)):n>.7&&Fe.some(O=>Math.hypot(m.x-O.x,m.z-O.z)<6)&&!f&&(m.sleeping=!0);!y&&!S&&!Kt&&!f&&(m.rotY+=Math.sin(xe+.27-m.rotY)*t*5),Me.parts.head.rotation.z=Math.sin(Re*1.9)*.071,Me.parts.head.rotation.x=y?Math.sin(m.walkCycle)*.068:Math.cos(Re*1.4)*.056;const b=.92+Math.min(.32,(m.lv-1)*.09);Me.root.position.set(m.x,ce(m.x,m.z)+Math.sin(m.jump*Math.PI)*.85,m.z),Me.root.rotation.y=m.rotY,Me.root.scale.setScalar(b),Me.parts.tailPivot.rotation.y=Math.sin(Re*8.5)*.35,Me.parts.legs.forEach((O,q)=>{O.rotation.x=y?Math.sin(m.walkCycle+(q%2===0?0:Math.PI))*.5:0}),Me.parts.bodyPivot.position.y=m.sleeping?-.14:y?Math.abs(Math.sin(m.walkCycle))*.06:0;const P=Ft&&!y&&Ft.age<1.4,N=Ft?Math.sin(Ft.age*22):0;Me.parts.bodyPivot.rotation.x=P?.34+.075*N:0,P&&(Me.parts.legs[0].rotation.x=-.58+N*.68,Me.parts.legs[1].rotation.x=-.58-N*.68,Me.parts.tailPivot.rotation.y=N*.51),wv(M,_,xe,Re,Ft),Me.parts.scarf.visible=m.lv>=2,Me.parts.hat.visible=m.lv>=3,Me.parts.starBadge.visible=m.lv>=4,m.lv>=4&&(Me.parts.starBadge.rotation.y+=t*2.2);const B=Fe.find(O=>Math.hypot(c.x-O.x,c.z-O.z)<6.5);D.started&&B&&B.id!==vo?(vo=B.id,ef(B.en,B.name)):B||(vo=null);const G=bn.aspect<.95;if(!D.started)xe=-.1+Math.sin(Re*.22)*.13,Ve.set(G?-16.53:-17.45,G?.27:1.65,16.45);else{const O=je.focus??(Ft==null?void 0:Ft.point)??c;Ve.lerp(new I(O.x,ce(O.x,O.z)+1.28,O.z),Math.hypot(O.x-Ve.x,O.z-Ve.z)>8?1:Math.min(1,t*8))}const H=Ft?nn.smoothstep(Ft.age,0,.8)*(1-nn.smoothstep(Ft.age,2.6,3.4)):0,U=D.started?je.focus?Math.max(23,18/bn.aspect):nn.lerp(Yr,Math.max(11,3.1/(bn.aspect*Math.tan(bn.fov*Math.PI/360))),H):G?7.6:5.65,Z=Math.sin(xe),W=Math.cos(xe);let rt=0;if(D.started&&!je.focus&&B){const O=B.x+1.1-c.x,q=B.z+.6-c.z,lt=Math.abs(O*W-q*Z),mt=O*Z+q*W;rt=.48*(1-nn.smoothstep(lt,.21,1.22))*nn.smoothstep(mt,0,.85)*(1-nn.smoothstep(mt,2.4,4.6))}Pa=nn.damp(Pa,rt,9,t);const ct=D.started?je.focus?Math.PI/4:nn.lerp(.172+Pa+H*.26,.79,nn.smoothstep(U,10,26)):G?.159:.078,ht=Math.cos(ct)*U,J=Math.sin(ct)*U;bn.position.set(Ve.x+Math.sin(xe)*ht,Ve.y+J,Ve.z+Math.cos(xe)*ht),bn.lookAt(Ve);for(const O of bv){const q=O.x-Ve.x,lt=O.z-Ve.z,mt=q*Z+lt*W;O.object.coarse&&(O.object.geometry=q*q+lt*lt>324?O.object.coarse:O.object.full),O.object.visible=mt<0||mt>ht+2||mt*Math.tan(ct)>7||Math.abs(q*W-lt*Z)>O.r*2.65+.7}Mv(bn,Ve,ye.shadow.camera.right),ye.position.set(Ve.x+24,Ve.y+34,Ve.z+20),ye.target.position.copy(Ve);{const O=Math.min(36,Math.max(18,Math.ceil(U*Math.max(.85,bn.aspect*.54)))),q=ye.shadow.camera;q.right!==O&&(Object.assign(q,{left:-O,bottom:-O,right:O,top:O}),q.updateProjectionMatrix(),ye.shadow.bias=-6e-4*O/18)}const wt=document.getElementById("petBubble3D"),Y=D.started&&m.bubbleTimer>0&&m.bubble;if(Y){Ua.set(m.x,ce(m.x,m.z)+1.85,m.z).project(bn);const O=(Ua.x*.5+.5)*window.innerWidth,q=(-Ua.y*.5+.5)*window.innerHeight;wt.style.left=`${O}px`,wt.style.top=`${q}px`,De("petBubble3D",m.bubble)}if(wt.classList.toggle("hidden",!Y),D.started&&(ke=of(),mi()),dl.update(D,D.started&&!Ce?t*1.5:0),Ev(D,Re),je.sync(t,Re,n),Uc(t,Re),Dc){Dc=!1,D.photos??(D.photos={});try{D.photos.supper=rl(In,Qt,Ue,Me,Es,{...lf,x:-16,z:17.28,yaw:0},D,[],Ii),Ke(),me("星灯合影已收入手账")}catch{me("无法保存合影")}}In.render(Qt,bn)}requestAnimationFrame(hf);
