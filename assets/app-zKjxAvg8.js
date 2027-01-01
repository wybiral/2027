var Ca=Object.defineProperty;var Pa=(r,t,e)=>t in r?Ca(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var G=(r,t,e)=>Pa(r,typeof t!="symbol"?t+"":t,e);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Be="srgb",jn="srgb-linear",qi="linear",Jt="srgb";const Jr="300 es";class Qn{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}}const Me=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ji=Math.PI/180,Dr=180/Math.PI;function _i(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Me[r&255]+Me[r>>8&255]+Me[r>>16&255]+Me[r>>24&255]+"-"+Me[t&255]+Me[t>>8&255]+"-"+Me[t>>16&15|64]+Me[t>>24&255]+"-"+Me[e&63|128]+Me[e>>8&255]+"-"+Me[e>>16&255]+Me[e>>24&255]+Me[n&255]+Me[n>>8&255]+Me[n>>16&255]+Me[n>>24&255]).toLowerCase()}function Vt(r,t,e){return Math.max(t,Math.min(e,r))}function La(r,t){return(r%t+t)%t}function Qi(r,t,e){return(1-e)*r+e*t}function si(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Re(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}class Bt{constructor(t=0,e=0){Bt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Vt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class It{constructor(t,e,n,i,s,a,o,l,h){It.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,h)}set(t,e,n,i,s,a,o,l,h){const c=this.elements;return c[0]=t,c[1]=i,c[2]=o,c[3]=e,c[4]=s,c[5]=l,c[6]=n,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],c=n[4],d=n[7],f=n[2],m=n[5],g=n[8],_=i[0],p=i[3],u=i[6],T=i[1],E=i[4],M=i[7],C=i[2],A=i[5],w=i[8];return s[0]=a*_+o*T+l*C,s[3]=a*p+o*E+l*A,s[6]=a*u+o*M+l*w,s[1]=h*_+c*T+d*C,s[4]=h*p+c*E+d*A,s[7]=h*u+c*M+d*w,s[2]=f*_+m*T+g*C,s[5]=f*p+m*E+g*A,s[8]=f*u+m*M+g*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*a*c-e*o*h-n*s*c+n*o*l+i*s*h-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],d=c*a-o*h,f=o*l-c*s,m=h*s-a*l,g=e*d+n*f+i*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=d*_,t[1]=(i*h-c*n)*_,t[2]=(o*n-i*a)*_,t[3]=f*_,t[4]=(c*e-i*l)*_,t[5]=(i*s-o*e)*_,t[6]=m*_,t[7]=(n*l-h*e)*_,t[8]=(a*e-n*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,o){const l=Math.cos(s),h=Math.sin(s);return this.set(n*l,n*h,-n*(l*a+h*o)+a+t,-i*h,i*l,-i*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(tr.makeScale(t,e)),this}rotate(t){return this.premultiply(tr.makeRotation(-t)),this}translate(t,e){return this.premultiply(tr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const tr=new It;function Qs(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Yi(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Da(){const r=Yi("canvas");return r.style.display="block",r}const Qr={};function qn(r){r in Qr||(Qr[r]=!0,console.warn(r))}function Ia(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function Ua(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Fa(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ts=new It().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),es=new It().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Na(){const r={enabled:!0,workingColorSpace:jn,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Jt&&(i.r=sn(i.r),i.g=sn(i.g),i.b=sn(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Jt&&(i.r=$n(i.r),i.g=$n(i.g),i.b=$n(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===""?qi:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[jn]:{primaries:t,whitePoint:n,transfer:qi,toXYZ:ts,fromXYZ:es,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:t,whitePoint:n,transfer:Jt,toXYZ:ts,fromXYZ:es,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}}),r}const qt=Na();function sn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function $n(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let Dn;class Ba{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Dn===void 0&&(Dn=Yi("canvas")),Dn.width=t.width,Dn.height=t.height;const n=Dn.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Dn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Yi("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=sn(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(sn(e[n]/255)*255):e[n]=sn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Oa=0;class ta{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Oa++}),this.uuid=_i(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(er(i[a].image)):s.push(er(i[a]))}else s=er(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function er(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Ba.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let za=0;class ye extends Qn{constructor(t=ye.DEFAULT_IMAGE,e=ye.DEFAULT_MAPPING,n=1001,i=1001,s=1006,a=1008,o=1023,l=1009,h=ye.DEFAULT_ANISOTROPY,c=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:za++}),this.uuid=_i(),this.name="",this.source=new ta(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new It,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1e3:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1e3:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ye.DEFAULT_IMAGE=null;ye.DEFAULT_MAPPING=300;ye.DEFAULT_ANISOTROPY=1;class te{constructor(t=0,e=0,n=0,i=1){te.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,h=l[0],c=l[4],d=l[8],f=l[1],m=l[5],g=l[9],_=l[2],p=l[6],u=l[10];if(Math.abs(c-f)<.01&&Math.abs(d-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(c+f)<.1&&Math.abs(d+_)<.1&&Math.abs(g+p)<.1&&Math.abs(h+m+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const E=(h+1)/2,M=(m+1)/2,C=(u+1)/2,A=(c+f)/4,w=(d+_)/4,P=(g+p)/4;return E>M&&E>C?E<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(E),i=A/n,s=w/n):M>C?M<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(M),n=A/i,s=P/i):C<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(C),n=w/s,i=P/s),this.set(n,i,s,e),this}let T=Math.sqrt((p-g)*(p-g)+(d-_)*(d-_)+(f-c)*(f-c));return Math.abs(T)<.001&&(T=1),this.x=(p-g)/T,this.y=(d-_)/T,this.z=(f-c)/T,this.w=Math.acos((h+m+u-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this.z=Vt(this.z,t.z,e.z),this.w=Vt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this.z=Vt(this.z,t,e),this.w=Vt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ka extends Qn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new te(0,0,t,e),this.scissorTest=!1,this.viewport=new te(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new ye(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new ta(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class an extends ka{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class ea extends ye{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ga extends ye{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vi{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,o){let l=n[i+0],h=n[i+1],c=n[i+2],d=n[i+3];const f=s[a+0],m=s[a+1],g=s[a+2],_=s[a+3];if(o===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=d;return}if(o===1){t[e+0]=f,t[e+1]=m,t[e+2]=g,t[e+3]=_;return}if(d!==_||l!==f||h!==m||c!==g){let p=1-o;const u=l*f+h*m+c*g+d*_,T=u>=0?1:-1,E=1-u*u;if(E>Number.EPSILON){const C=Math.sqrt(E),A=Math.atan2(C,u*T);p=Math.sin(p*A)/C,o=Math.sin(o*A)/C}const M=o*T;if(l=l*p+f*M,h=h*p+m*M,c=c*p+g*M,d=d*p+_*M,p===1-o){const C=1/Math.sqrt(l*l+h*h+c*c+d*d);l*=C,h*=C,c*=C,d*=C}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,s,a){const o=n[i],l=n[i+1],h=n[i+2],c=n[i+3],d=s[a],f=s[a+1],m=s[a+2],g=s[a+3];return t[e]=o*g+c*d+l*m-h*f,t[e+1]=l*g+c*f+h*d-o*m,t[e+2]=h*g+c*m+o*f-l*d,t[e+3]=c*g-o*d-l*f-h*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(n/2),c=o(i/2),d=o(s/2),f=l(n/2),m=l(i/2),g=l(s/2);switch(a){case"XYZ":this._x=f*c*d+h*m*g,this._y=h*m*d-f*c*g,this._z=h*c*g+f*m*d,this._w=h*c*d-f*m*g;break;case"YXZ":this._x=f*c*d+h*m*g,this._y=h*m*d-f*c*g,this._z=h*c*g-f*m*d,this._w=h*c*d+f*m*g;break;case"ZXY":this._x=f*c*d-h*m*g,this._y=h*m*d+f*c*g,this._z=h*c*g+f*m*d,this._w=h*c*d-f*m*g;break;case"ZYX":this._x=f*c*d-h*m*g,this._y=h*m*d+f*c*g,this._z=h*c*g-f*m*d,this._w=h*c*d+f*m*g;break;case"YZX":this._x=f*c*d+h*m*g,this._y=h*m*d+f*c*g,this._z=h*c*g-f*m*d,this._w=h*c*d-f*m*g;break;case"XZY":this._x=f*c*d-h*m*g,this._y=h*m*d-f*c*g,this._z=h*c*g+f*m*d,this._w=h*c*d+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],o=e[5],l=e[9],h=e[2],c=e[6],d=e[10],f=n+o+d;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(c-l)*m,this._y=(s-h)*m,this._z=(a-i)*m}else if(n>o&&n>d){const m=2*Math.sqrt(1+n-o-d);this._w=(c-l)/m,this._x=.25*m,this._y=(i+a)/m,this._z=(s+h)/m}else if(o>d){const m=2*Math.sqrt(1+o-n-d);this._w=(s-h)/m,this._x=(i+a)/m,this._y=.25*m,this._z=(l+c)/m}else{const m=2*Math.sqrt(1+d-n-o);this._w=(a-i)/m,this._x=(s+h)/m,this._y=(l+c)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Vt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,a=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+a*o+i*h-s*l,this._y=i*c+a*l+s*o-n*h,this._z=s*c+a*h+n*l-i*o,this._w=a*c-n*o-i*l-s*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const m=1-e;return this._w=m*a+e*this._w,this._x=m*n+e*this._x,this._y=m*i+e*this._y,this._z=m*s+e*this._z,this.normalize(),this}const h=Math.sqrt(l),c=Math.atan2(h,o),d=Math.sin((1-e)*c)/h,f=Math.sin(e*c)/h;return this._w=a*d+this._w*f,this._x=n*d+this._x*f,this._y=i*d+this._y*f,this._z=s*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,n=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ns.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ns.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*i-o*n),c=2*(o*e-s*i),d=2*(s*n-a*e);return this.x=e+l*h+a*d-o*c,this.y=n+l*c+o*h-s*d,this.z=i+l*d+s*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this.z=Vt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this.z=Vt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return nr.copy(this).projectOnVector(t),this.sub(nr)}reflect(t){return this.sub(nr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Vt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const nr=new U,ns=new vi;class Pn{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ke.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ke.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=ke.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ke):ke.fromBufferAttribute(s,a),ke.applyMatrix4(t.matrixWorld),this.expandByPoint(ke);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),yi.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yi.copy(n.boundingBox)),yi.applyMatrix4(t.matrixWorld),this.union(yi)}const i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ke),ke.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ai),Ti.subVectors(this.max,ai),In.subVectors(t.a,ai),Un.subVectors(t.b,ai),Fn.subVectors(t.c,ai),on.subVectors(Un,In),ln.subVectors(Fn,Un),Mn.subVectors(In,Fn);let e=[0,-on.z,on.y,0,-ln.z,ln.y,0,-Mn.z,Mn.y,on.z,0,-on.x,ln.z,0,-ln.x,Mn.z,0,-Mn.x,-on.y,on.x,0,-ln.y,ln.x,0,-Mn.y,Mn.x,0];return!ir(e,In,Un,Fn,Ti)||(e=[1,0,0,0,1,0,0,0,1],!ir(e,In,Un,Fn,Ti))?!1:(Ei.crossVectors(on,ln),e=[Ei.x,Ei.y,Ei.z],ir(e,In,Un,Fn,Ti))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ke).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ke).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ze[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ze[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ze[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ze[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ze[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ze[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ze[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ze[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ze),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ze=[new U,new U,new U,new U,new U,new U,new U,new U],ke=new U,yi=new Pn,In=new U,Un=new U,Fn=new U,on=new U,ln=new U,Mn=new U,ai=new U,Ti=new U,Ei=new U,Sn=new U;function ir(r,t,e,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Sn.fromArray(r,s);const o=i.x*Math.abs(Sn.x)+i.y*Math.abs(Sn.y)+i.z*Math.abs(Sn.z),l=t.dot(Sn),h=e.dot(Sn),c=n.dot(Sn);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}const Va=new Pn,oi=new U,rr=new U;class _n{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Va.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;oi.subVectors(t,this.center);const e=oi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(oi,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(rr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(oi.copy(t.center).add(rr)),this.expandByPoint(oi.copy(t.center).sub(rr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const je=new U,sr=new U,bi=new U,cn=new U,ar=new U,Ai=new U,or=new U;class na{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,je)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=je.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(je.copy(this.origin).addScaledVector(this.direction,e),je.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){sr.copy(t).add(e).multiplyScalar(.5),bi.copy(e).sub(t).normalize(),cn.copy(this.origin).sub(sr);const s=t.distanceTo(e)*.5,a=-this.direction.dot(bi),o=cn.dot(this.direction),l=-cn.dot(bi),h=cn.lengthSq(),c=Math.abs(1-a*a);let d,f,m,g;if(c>0)if(d=a*l-o,f=a*o-l,g=s*c,d>=0)if(f>=-g)if(f<=g){const _=1/c;d*=_,f*=_,m=d*(d+a*f+2*o)+f*(a*d+f+2*l)+h}else f=s,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*l)+h;else f=-s,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*l)+h;else f<=-g?(d=Math.max(0,-(-a*s+o)),f=d>0?-s:Math.min(Math.max(-s,-l),s),m=-d*d+f*(f+2*l)+h):f<=g?(d=0,f=Math.min(Math.max(-s,-l),s),m=f*(f+2*l)+h):(d=Math.max(0,-(a*s+o)),f=d>0?s:Math.min(Math.max(-s,-l),s),m=-d*d+f*(f+2*l)+h);else f=a>0?-s:s,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(sr).addScaledVector(bi,f),m}intersectSphere(t,e){je.subVectors(t.center,this.origin);const n=je.dot(this.direction),i=je.dot(je)-n*n,s=t.radius*t.radius;if(i>s)return null;const a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,a,o,l;const h=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,f=this.origin;return h>=0?(n=(t.min.x-f.x)*h,i=(t.max.x-f.x)*h):(n=(t.max.x-f.x)*h,i=(t.min.x-f.x)*h),c>=0?(s=(t.min.y-f.y)*c,a=(t.max.y-f.y)*c):(s=(t.max.y-f.y)*c,a=(t.min.y-f.y)*c),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,je)!==null}intersectTriangle(t,e,n,i,s){ar.subVectors(e,t),Ai.subVectors(n,t),or.crossVectors(ar,Ai);let a=this.direction.dot(or),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;cn.subVectors(this.origin,t);const l=o*this.direction.dot(Ai.crossVectors(cn,Ai));if(l<0)return null;const h=o*this.direction.dot(ar.cross(cn));if(h<0||l+h>a)return null;const c=-o*cn.dot(or);return c<0?null:this.at(c/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ne{constructor(t,e,n,i,s,a,o,l,h,c,d,f,m,g,_,p){ne.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,h,c,d,f,m,g,_,p)}set(t,e,n,i,s,a,o,l,h,c,d,f,m,g,_,p){const u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=i,u[1]=s,u[5]=a,u[9]=o,u[13]=l,u[2]=h,u[6]=c,u[10]=d,u[14]=f,u[3]=m,u[7]=g,u[11]=_,u[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ne().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Nn.setFromMatrixColumn(t,0).length(),s=1/Nn.setFromMatrixColumn(t,1).length(),a=1/Nn.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),h=Math.sin(i),c=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){const f=a*c,m=a*d,g=o*c,_=o*d;e[0]=l*c,e[4]=-l*d,e[8]=h,e[1]=m+g*h,e[5]=f-_*h,e[9]=-o*l,e[2]=_-f*h,e[6]=g+m*h,e[10]=a*l}else if(t.order==="YXZ"){const f=l*c,m=l*d,g=h*c,_=h*d;e[0]=f+_*o,e[4]=g*o-m,e[8]=a*h,e[1]=a*d,e[5]=a*c,e[9]=-o,e[2]=m*o-g,e[6]=_+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*c,m=l*d,g=h*c,_=h*d;e[0]=f-_*o,e[4]=-a*d,e[8]=g+m*o,e[1]=m+g*o,e[5]=a*c,e[9]=_-f*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*c,m=a*d,g=o*c,_=o*d;e[0]=l*c,e[4]=g*h-m,e[8]=f*h+_,e[1]=l*d,e[5]=_*h+f,e[9]=m*h-g,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,m=a*h,g=o*l,_=o*h;e[0]=l*c,e[4]=_-f*d,e[8]=g*d+m,e[1]=d,e[5]=a*c,e[9]=-o*c,e[2]=-h*c,e[6]=m*d+g,e[10]=f-_*d}else if(t.order==="XZY"){const f=a*l,m=a*h,g=o*l,_=o*h;e[0]=l*c,e[4]=-d,e[8]=h*c,e[1]=f*d+_,e[5]=a*c,e[9]=m*d-g,e[2]=g*d-m,e[6]=o*c,e[10]=_*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ha,t,Wa)}lookAt(t,e,n){const i=this.elements;return Pe.subVectors(t,e),Pe.lengthSq()===0&&(Pe.z=1),Pe.normalize(),hn.crossVectors(n,Pe),hn.lengthSq()===0&&(Math.abs(n.z)===1?Pe.x+=1e-4:Pe.z+=1e-4,Pe.normalize(),hn.crossVectors(n,Pe)),hn.normalize(),wi.crossVectors(Pe,hn),i[0]=hn.x,i[4]=wi.x,i[8]=Pe.x,i[1]=hn.y,i[5]=wi.y,i[9]=Pe.y,i[2]=hn.z,i[6]=wi.z,i[10]=Pe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],c=n[1],d=n[5],f=n[9],m=n[13],g=n[2],_=n[6],p=n[10],u=n[14],T=n[3],E=n[7],M=n[11],C=n[15],A=i[0],w=i[4],P=i[8],y=i[12],x=i[1],R=i[5],z=i[9],B=i[13],X=i[2],Z=i[6],q=i[10],Q=i[14],V=i[3],ot=i[7],pt=i[11],yt=i[15];return s[0]=a*A+o*x+l*X+h*V,s[4]=a*w+o*R+l*Z+h*ot,s[8]=a*P+o*z+l*q+h*pt,s[12]=a*y+o*B+l*Q+h*yt,s[1]=c*A+d*x+f*X+m*V,s[5]=c*w+d*R+f*Z+m*ot,s[9]=c*P+d*z+f*q+m*pt,s[13]=c*y+d*B+f*Q+m*yt,s[2]=g*A+_*x+p*X+u*V,s[6]=g*w+_*R+p*Z+u*ot,s[10]=g*P+_*z+p*q+u*pt,s[14]=g*y+_*B+p*Q+u*yt,s[3]=T*A+E*x+M*X+C*V,s[7]=T*w+E*R+M*Z+C*ot,s[11]=T*P+E*z+M*q+C*pt,s[15]=T*y+E*B+M*Q+C*yt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],o=t[5],l=t[9],h=t[13],c=t[2],d=t[6],f=t[10],m=t[14],g=t[3],_=t[7],p=t[11],u=t[15];return g*(+s*l*d-i*h*d-s*o*f+n*h*f+i*o*m-n*l*m)+_*(+e*l*m-e*h*f+s*a*f-i*a*m+i*h*c-s*l*c)+p*(+e*h*d-e*o*m-s*a*d+n*a*m+s*o*c-n*h*c)+u*(-i*o*c-e*l*d+e*o*f+i*a*d-n*a*f+n*l*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],d=t[9],f=t[10],m=t[11],g=t[12],_=t[13],p=t[14],u=t[15],T=d*p*h-_*f*h+_*l*m-o*p*m-d*l*u+o*f*u,E=g*f*h-c*p*h-g*l*m+a*p*m+c*l*u-a*f*u,M=c*_*h-g*d*h+g*o*m-a*_*m-c*o*u+a*d*u,C=g*d*l-c*_*l-g*o*f+a*_*f+c*o*p-a*d*p,A=e*T+n*E+i*M+s*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/A;return t[0]=T*w,t[1]=(_*f*s-d*p*s-_*i*m+n*p*m+d*i*u-n*f*u)*w,t[2]=(o*p*s-_*l*s+_*i*h-n*p*h-o*i*u+n*l*u)*w,t[3]=(d*l*s-o*f*s-d*i*h+n*f*h+o*i*m-n*l*m)*w,t[4]=E*w,t[5]=(c*p*s-g*f*s+g*i*m-e*p*m-c*i*u+e*f*u)*w,t[6]=(g*l*s-a*p*s-g*i*h+e*p*h+a*i*u-e*l*u)*w,t[7]=(a*f*s-c*l*s+c*i*h-e*f*h-a*i*m+e*l*m)*w,t[8]=M*w,t[9]=(g*d*s-c*_*s-g*n*m+e*_*m+c*n*u-e*d*u)*w,t[10]=(a*_*s-g*o*s+g*n*h-e*_*h-a*n*u+e*o*u)*w,t[11]=(c*o*s-a*d*s-c*n*h+e*d*h+a*n*m-e*o*m)*w,t[12]=C*w,t[13]=(c*_*i-g*d*i+g*n*f-e*_*f-c*n*p+e*d*p)*w,t[14]=(g*o*i-a*_*i-g*n*l+e*_*l+a*n*p-e*o*p)*w,t[15]=(a*d*i-c*o*i+c*n*l-e*d*l-a*n*f+e*o*f)*w,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,h=s*a,c=s*o;return this.set(h*a+n,h*o-i*l,h*l+i*o,0,h*o+i*l,c*o+n,c*l-i*a,0,h*l-i*o,c*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,h=s+s,c=a+a,d=o+o,f=s*h,m=s*c,g=s*d,_=a*c,p=a*d,u=o*d,T=l*h,E=l*c,M=l*d,C=n.x,A=n.y,w=n.z;return i[0]=(1-(_+u))*C,i[1]=(m+M)*C,i[2]=(g-E)*C,i[3]=0,i[4]=(m-M)*A,i[5]=(1-(f+u))*A,i[6]=(p+T)*A,i[7]=0,i[8]=(g+E)*w,i[9]=(p-T)*w,i[10]=(1-(f+_))*w,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=Nn.set(i[0],i[1],i[2]).length();const a=Nn.set(i[4],i[5],i[6]).length(),o=Nn.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Ge.copy(this);const h=1/s,c=1/a,d=1/o;return Ge.elements[0]*=h,Ge.elements[1]*=h,Ge.elements[2]*=h,Ge.elements[4]*=c,Ge.elements[5]*=c,Ge.elements[6]*=c,Ge.elements[8]*=d,Ge.elements[9]*=d,Ge.elements[10]*=d,e.setFromRotationMatrix(Ge),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,i,s,a,o=2e3){const l=this.elements,h=2*s/(e-t),c=2*s/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i);let m,g;if(o===2e3)m=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===2001)m=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=c,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,a,o=2e3){const l=this.elements,h=1/(e-t),c=1/(n-i),d=1/(a-s),f=(e+t)*h,m=(n+i)*c;let g,_;if(o===2e3)g=(a+s)*d,_=-2*d;else if(o===2001)g=s*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Nn=new U,Ge=new ne,Ha=new U(0,0,0),Wa=new U(1,1,1),hn=new U,wi=new U,Pe=new U,is=new ne,rs=new vi;class Xe{constructor(t=0,e=0,n=0,i=Xe.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],a=i[4],o=i[8],l=i[1],h=i[5],c=i[9],d=i[2],f=i[6],m=i[10];switch(e){case"XYZ":this._y=Math.asin(Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Vt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return is.makeRotationFromQuaternion(t),this.setFromRotationMatrix(is,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rs.setFromEuler(this),this.setFromQuaternion(rs,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Xe.DEFAULT_ORDER="XYZ";class ia{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Xa=0;const ss=new U,Bn=new vi,Je=new ne,Ri=new U,li=new U,qa=new U,Ya=new vi,as=new U(1,0,0),os=new U(0,1,0),ls=new U(0,0,1),cs={type:"added"},$a={type:"removed"},On={type:"childadded",child:null},lr={type:"childremoved",child:null};class ue extends Qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xa++}),this.uuid=_i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ue.DEFAULT_UP.clone();const t=new U,e=new Xe,n=new vi,i=new U(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ne},normalMatrix:{value:new It}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=ue.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Bn.setFromAxisAngle(t,e),this.quaternion.multiply(Bn),this}rotateOnWorldAxis(t,e){return Bn.setFromAxisAngle(t,e),this.quaternion.premultiply(Bn),this}rotateX(t){return this.rotateOnAxis(as,t)}rotateY(t){return this.rotateOnAxis(os,t)}rotateZ(t){return this.rotateOnAxis(ls,t)}translateOnAxis(t,e){return ss.copy(t).applyQuaternion(this.quaternion),this.position.add(ss.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(as,t)}translateY(t){return this.translateOnAxis(os,t)}translateZ(t){return this.translateOnAxis(ls,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Je.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ri.copy(t):Ri.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),li.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Je.lookAt(li,Ri,this.up):Je.lookAt(Ri,li,this.up),this.quaternion.setFromRotationMatrix(Je),i&&(Je.extractRotation(i.matrixWorld),Bn.setFromRotationMatrix(Je),this.quaternion.premultiply(Bn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(cs),On.child=t,this.dispatchEvent(On),On.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($a),lr.child=t,this.dispatchEvent(lr),lr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Je.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Je.multiply(t.parent.matrixWorld)),t.applyMatrix4(Je),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(cs),On.child=t,this.dispatchEvent(On),On.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(li,t,qa),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(li,Ya,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){const d=l[h];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(s(t.materials,this.material[l]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(s(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),h=a(t.textures),c=a(t.images),d=a(t.shapes),f=a(t.skeletons),m=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const l=[];for(const h in o){const c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}ue.DEFAULT_UP=new U(0,1,0);ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ve=new U,Qe=new U,cr=new U,tn=new U,zn=new U,kn=new U,hs=new U,hr=new U,ur=new U,dr=new U,fr=new te,pr=new te,mr=new te;class He{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Ve.subVectors(t,e),i.cross(Ve);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Ve.subVectors(i,e),Qe.subVectors(n,e),cr.subVectors(t,e);const a=Ve.dot(Ve),o=Ve.dot(Qe),l=Ve.dot(cr),h=Qe.dot(Qe),c=Qe.dot(cr),d=a*h-o*o;if(d===0)return s.set(0,0,0),null;const f=1/d,m=(h*l-o*c)*f,g=(a*c-o*l)*f;return s.set(1-m-g,g,m)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,tn)===null?!1:tn.x>=0&&tn.y>=0&&tn.x+tn.y<=1}static getInterpolation(t,e,n,i,s,a,o,l){return this.getBarycoord(t,e,n,i,tn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,tn.x),l.addScaledVector(a,tn.y),l.addScaledVector(o,tn.z),l)}static getInterpolatedAttribute(t,e,n,i,s,a){return fr.setScalar(0),pr.setScalar(0),mr.setScalar(0),fr.fromBufferAttribute(t,e),pr.fromBufferAttribute(t,n),mr.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(fr,s.x),a.addScaledVector(pr,s.y),a.addScaledVector(mr,s.z),a}static isFrontFacing(t,e,n,i){return Ve.subVectors(n,e),Qe.subVectors(t,e),Ve.cross(Qe).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ve.subVectors(this.c,this.b),Qe.subVectors(this.a,this.b),Ve.cross(Qe).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return He.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return He.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return He.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return He.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return He.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let a,o;zn.subVectors(i,n),kn.subVectors(s,n),hr.subVectors(t,n);const l=zn.dot(hr),h=kn.dot(hr);if(l<=0&&h<=0)return e.copy(n);ur.subVectors(t,i);const c=zn.dot(ur),d=kn.dot(ur);if(c>=0&&d<=c)return e.copy(i);const f=l*d-c*h;if(f<=0&&l>=0&&c<=0)return a=l/(l-c),e.copy(n).addScaledVector(zn,a);dr.subVectors(t,s);const m=zn.dot(dr),g=kn.dot(dr);if(g>=0&&m<=g)return e.copy(s);const _=m*h-l*g;if(_<=0&&h>=0&&g<=0)return o=h/(h-g),e.copy(n).addScaledVector(kn,o);const p=c*g-m*d;if(p<=0&&d-c>=0&&m-g>=0)return hs.subVectors(s,i),o=(d-c)/(d-c+(m-g)),e.copy(i).addScaledVector(hs,o);const u=1/(p+_+f);return a=_*u,o=f*u,e.copy(n).addScaledVector(zn,a).addScaledVector(kn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const ra={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},un={h:0,s:0,l:0},Ci={h:0,s:0,l:0};function gr(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class it{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,qt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,qt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=qt.workingColorSpace){if(t=La(t,1),e=Vt(e,0,1),n=Vt(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=gr(a,s,t+1/3),this.g=gr(a,s,t),this.b=gr(a,s,t-1/3)}return qt.toWorkingColorSpace(this,i),this}setStyle(t,e=Be){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){const n=ra[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=sn(t.r),this.g=sn(t.g),this.b=sn(t.b),this}copyLinearToSRGB(t){return this.r=$n(t.r),this.g=$n(t.g),this.b=$n(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return qt.fromWorkingColorSpace(Se.copy(this),t),Math.round(Vt(Se.r*255,0,255))*65536+Math.round(Vt(Se.g*255,0,255))*256+Math.round(Vt(Se.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=qt.workingColorSpace){qt.fromWorkingColorSpace(Se.copy(this),e);const n=Se.r,i=Se.g,s=Se.b,a=Math.max(n,i,s),o=Math.min(n,i,s);let l,h;const c=(o+a)/2;if(o===a)l=0,h=0;else{const d=a-o;switch(h=c<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=qt.workingColorSpace){return qt.fromWorkingColorSpace(Se.copy(this),e),t.r=Se.r,t.g=Se.g,t.b=Se.b,t}getStyle(t=Be){qt.fromWorkingColorSpace(Se.copy(this),t);const e=Se.r,n=Se.g,i=Se.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(un),this.setHSL(un.h+t,un.s+e,un.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(un),t.getHSL(Ci);const n=Qi(un.h,Ci.h,e),i=Qi(un.s,Ci.s,e),s=Qi(un.l,Ci.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Se=new it;it.NAMES=ra;let Ka=0;class ti extends Qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ka++}),this.uuid=_i(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(e){const s=i(t.textures),a=i(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class sa extends ti{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xe,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const he=new U,Pi=new Bt;class Qt{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Pi.fromBufferAttribute(this,e),Pi.applyMatrix3(t),this.setXY(e,Pi.x,Pi.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)he.fromBufferAttribute(this,e),he.applyMatrix3(t),this.setXYZ(e,he.x,he.y,he.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)he.fromBufferAttribute(this,e),he.applyMatrix4(t),this.setXYZ(e,he.x,he.y,he.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)he.fromBufferAttribute(this,e),he.applyNormalMatrix(t),this.setXYZ(e,he.x,he.y,he.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)he.fromBufferAttribute(this,e),he.transformDirection(t),this.setXYZ(e,he.x,he.y,he.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=si(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Re(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=si(e,this.array)),e}setX(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=si(e,this.array)),e}setY(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=si(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=si(e,this.array)),e}setW(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array),i=Re(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array),i=Re(i,this.array),s=Re(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==35044&&(t.usage=this.usage),t}}class aa extends Qt{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class oa extends Qt{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ve extends Qt{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Za=0;const Ne=new ne,_r=new ue,Gn=new U,Le=new Pn,ci=new Pn,me=new U;class Ae extends Qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Za++}),this.uuid=_i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qs(t)?oa:aa)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new It().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ne.makeRotationFromQuaternion(t),this.applyMatrix4(Ne),this}rotateX(t){return Ne.makeRotationX(t),this.applyMatrix4(Ne),this}rotateY(t){return Ne.makeRotationY(t),this.applyMatrix4(Ne),this}rotateZ(t){return Ne.makeRotationZ(t),this.applyMatrix4(Ne),this}translate(t,e,n){return Ne.makeTranslation(t,e,n),this.applyMatrix4(Ne),this}scale(t,e,n){return Ne.makeScale(t,e,n),this.applyMatrix4(Ne),this}lookAt(t){return _r.lookAt(t),_r.updateMatrix(),this.applyMatrix4(_r.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gn).negate(),this.translate(Gn.x,Gn.y,Gn.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ve(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];Le.setFromBufferAttribute(s),this.morphTargetsRelative?(me.addVectors(this.boundingBox.min,Le.min),this.boundingBox.expandByPoint(me),me.addVectors(this.boundingBox.max,Le.max),this.boundingBox.expandByPoint(me)):(this.boundingBox.expandByPoint(Le.min),this.boundingBox.expandByPoint(Le.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _n);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const n=this.boundingSphere.center;if(Le.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];ci.setFromBufferAttribute(o),this.morphTargetsRelative?(me.addVectors(Le.min,ci.min),Le.expandByPoint(me),me.addVectors(Le.max,ci.max),Le.expandByPoint(me)):(Le.expandByPoint(ci.min),Le.expandByPoint(ci.max))}Le.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)me.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(me));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)me.fromBufferAttribute(o,h),l&&(Gn.fromBufferAttribute(t,h),me.add(Gn)),i=Math.max(i,n.distanceToSquared(me))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new U,l[P]=new U;const h=new U,c=new U,d=new U,f=new Bt,m=new Bt,g=new Bt,_=new U,p=new U;function u(P,y,x){h.fromBufferAttribute(n,P),c.fromBufferAttribute(n,y),d.fromBufferAttribute(n,x),f.fromBufferAttribute(s,P),m.fromBufferAttribute(s,y),g.fromBufferAttribute(s,x),c.sub(h),d.sub(h),m.sub(f),g.sub(f);const R=1/(m.x*g.y-g.x*m.y);isFinite(R)&&(_.copy(c).multiplyScalar(g.y).addScaledVector(d,-m.y).multiplyScalar(R),p.copy(d).multiplyScalar(m.x).addScaledVector(c,-g.x).multiplyScalar(R),o[P].add(_),o[y].add(_),o[x].add(_),l[P].add(p),l[y].add(p),l[x].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let P=0,y=T.length;P<y;++P){const x=T[P],R=x.start,z=x.count;for(let B=R,X=R+z;B<X;B+=3)u(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const E=new U,M=new U,C=new U,A=new U;function w(P){C.fromBufferAttribute(i,P),A.copy(C);const y=o[P];E.copy(y),E.sub(C.multiplyScalar(C.dot(y))).normalize(),M.crossVectors(A,y);const R=M.dot(l[P])<0?-1:1;a.setXYZW(P,E.x,E.y,E.z,R)}for(let P=0,y=T.length;P<y;++P){const x=T[P],R=x.start,z=x.count;for(let B=R,X=R+z;B<X;B+=3)w(t.getX(B+0)),w(t.getX(B+1)),w(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);const i=new U,s=new U,a=new U,o=new U,l=new U,h=new U,c=new U,d=new U;if(t)for(let f=0,m=t.count;f<m;f+=3){const g=t.getX(f+0),_=t.getX(f+1),p=t.getX(f+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),a.fromBufferAttribute(e,p),c.subVectors(a,s),d.subVectors(i,s),c.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),h.fromBufferAttribute(n,p),o.add(c),l.add(c),h.add(c),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,h.x,h.y,h.z)}else for(let f=0,m=e.count;f<m;f+=3)i.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),c.subVectors(a,s),d.subVectors(i,s),c.cross(d),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)me.fromBufferAttribute(t,e),me.normalize(),t.setXYZ(e,me.x,me.y,me.z)}toNonIndexed(){function t(o,l){const h=o.array,c=o.itemSize,d=o.normalized,f=new h.constructor(l.length*c);let m=0,g=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?m=l[_]*o.data.stride+o.offset:m=l[_]*c;for(let u=0;u<c;u++)f[g++]=h[m++]}return new Qt(f,c,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ae,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],h=t(l,n);e.setAttribute(o,h)}const s=this.morphAttributes;for(const o in s){const l=[],h=s[o];for(let c=0,d=h.length;c<d;c++){const f=h[c],m=t(f,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const h=n[l];t.data.attributes[l]=h.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],c=[];for(let d=0,f=h.length;d<f;d++){const m=h[d];c.push(m.toJSON(t.data))}c.length>0&&(i[l]=c,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const h in i){const c=i[h];this.setAttribute(h,c.clone(e))}const s=t.morphAttributes;for(const h in s){const c=[],d=s[h];for(let f=0,m=d.length;f<m;f++)c.push(d[f].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let h=0,c=a.length;h<c;h++){const d=a[h];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const us=new ne,yn=new na,Li=new _n,ds=new U,Di=new U,Ii=new U,Ui=new U,vr=new U,Fi=new U,fs=new U,Ni=new U;class ae extends ue{constructor(t=new Ae,e=new sa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(s&&o){Fi.set(0,0,0);for(let l=0,h=s.length;l<h;l++){const c=o[l],d=s[l];c!==0&&(vr.fromBufferAttribute(d,t),a?Fi.addScaledVector(vr,c):Fi.addScaledVector(vr.sub(e),c))}e.add(Fi)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Li.copy(n.boundingSphere),Li.applyMatrix4(s),yn.copy(t.ray).recast(t.near),!(Li.containsPoint(yn.origin)===!1&&(yn.intersectSphere(Li,ds)===null||yn.origin.distanceToSquared(ds)>(t.far-t.near)**2))&&(us.copy(s).invert(),yn.copy(t.ray).applyMatrix4(us),!(n.boundingBox!==null&&yn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,yn)))}_computeIntersections(t,e,n){let i;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,h=s.attributes.uv,c=s.attributes.uv1,d=s.attributes.normal,f=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const p=f[g],u=a[p.materialIndex],T=Math.max(p.start,m.start),E=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let M=T,C=E;M<C;M+=3){const A=o.getX(M),w=o.getX(M+1),P=o.getX(M+2);i=Bi(this,u,t,n,h,c,d,A,w,P),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let p=g,u=_;p<u;p+=3){const T=o.getX(p),E=o.getX(p+1),M=o.getX(p+2);i=Bi(this,a,t,n,h,c,d,T,E,M),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const p=f[g],u=a[p.materialIndex],T=Math.max(p.start,m.start),E=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let M=T,C=E;M<C;M+=3){const A=M,w=M+1,P=M+2;i=Bi(this,u,t,n,h,c,d,A,w,P),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let p=g,u=_;p<u;p+=3){const T=p,E=p+1,M=p+2;i=Bi(this,a,t,n,h,c,d,T,E,M),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}}function ja(r,t,e,n,i,s,a,o){let l;if(t.side===1?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,t.side===0,o),l===null)return null;Ni.copy(o),Ni.applyMatrix4(r.matrixWorld);const h=e.ray.origin.distanceTo(Ni);return h<e.near||h>e.far?null:{distance:h,point:Ni.clone(),object:r}}function Bi(r,t,e,n,i,s,a,o,l,h){r.getVertexPosition(o,Di),r.getVertexPosition(l,Ii),r.getVertexPosition(h,Ui);const c=ja(r,t,e,n,Di,Ii,Ui,fs);if(c){const d=new U;He.getBarycoord(fs,Di,Ii,Ui,d),i&&(c.uv=He.getInterpolatedAttribute(i,o,l,h,d,new Bt)),s&&(c.uv1=He.getInterpolatedAttribute(s,o,l,h,d,new Bt)),a&&(c.normal=He.getInterpolatedAttribute(a,o,l,h,d,new U),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));const f={a:o,b:l,c:h,normal:new U,materialIndex:0};He.getNormal(Di,Ii,Ui,f.normal),c.face=f,c.barycoord=d}return c}class Ye extends Ae{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const l=[],h=[],c=[],d=[];let f=0,m=0;g("z","y","x",-1,-1,n,e,t,a,s,0),g("z","y","x",1,-1,n,e,-t,a,s,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new ve(h,3)),this.setAttribute("normal",new ve(c,3)),this.setAttribute("uv",new ve(d,2));function g(_,p,u,T,E,M,C,A,w,P,y){const x=M/w,R=C/P,z=M/2,B=C/2,X=A/2,Z=w+1,q=P+1;let Q=0,V=0;const ot=new U;for(let pt=0;pt<q;pt++){const yt=pt*R-B;for(let Nt=0;Nt<Z;Nt++){const Zt=Nt*x-z;ot[_]=Zt*T,ot[p]=yt*E,ot[u]=X,h.push(ot.x,ot.y,ot.z),ot[_]=0,ot[p]=0,ot[u]=A>0?1:-1,c.push(ot.x,ot.y,ot.z),d.push(Nt/w),d.push(1-pt/P),Q+=1}}for(let pt=0;pt<P;pt++)for(let yt=0;yt<w;yt++){const Nt=f+yt+Z*pt,Zt=f+yt+Z*(pt+1),$=f+(yt+1)+Z*(pt+1),nt=f+(yt+1)+Z*pt;l.push(Nt,Zt,nt),l.push(Zt,$,nt),V+=6}o.addGroup(m,V,y),m+=V,f+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ye(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Jn(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function be(r){const t={};for(let e=0;e<r.length;e++){const n=Jn(r[e]);for(const i in n)t[i]=n[i]}return t}function Ja(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function la(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:qt.workingColorSpace}const Br={clone:Jn,merge:be};var Qa=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,to=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class de extends ti{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qa,this.fragmentShader=to,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Jn(t.uniforms),this.uniformsGroups=Ja(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class ca extends ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=2e3}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const dn=new U,ps=new Bt,ms=new Bt;class De extends ca{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Dr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ji*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Dr*2*Math.atan(Math.tan(Ji*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){dn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(dn.x,dn.y).multiplyScalar(-t/dn.z),dn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(dn.x,dn.y).multiplyScalar(-t/dn.z)}getViewSize(t,e){return this.getViewBounds(t,ps,ms),e.subVectors(ms,ps)}setViewOffset(t,e,n,i,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ji*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,h=a.fullHeight;s+=a.offsetX*i/l,e-=a.offsetY*n/h,i*=a.width/l,n*=a.height/h}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Vn=-90,Hn=1;class eo extends ue{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new De(Vn,Hn,t,e);i.layers=this.layers,this.add(i);const s=new De(Vn,Hn,t,e);s.layers=this.layers,this.add(s);const a=new De(Vn,Hn,t,e);a.layers=this.layers,this.add(a);const o=new De(Vn,Hn,t,e);o.layers=this.layers,this.add(o);const l=new De(Vn,Hn,t,e);l.layers=this.layers,this.add(l);const h=new De(Vn,Hn,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,o,l]=e;for(const h of e)this.remove(h);if(t===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,h,c]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,h),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,c),t.setRenderTarget(d,f,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class ha extends ye{constructor(t,e,n,i,s,a,o,l,h,c){t=t!==void 0?t:[],e=e!==void 0?e:301,super(t,e,n,i,s,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class no extends an{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ha(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:1006}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ye(5,5,5),s=new de({name:"CubemapFromEquirect",uniforms:Jn(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=e;const a=new ae(i,s),o=e.minFilter;return e.minFilter===1008&&(e.minFilter=1006),new eo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}}class Or{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new it(t),this.density=e}clone(){return new Or(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class io extends ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xe,this.environmentIntensity=1,this.environmentRotation=new Xe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class ro extends ye{constructor(t=null,e=1,n=1,i,s,a,o,l,h=1003,c=1003,d,f){super(null,a,o,l,h,c,i,s,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class gs extends Qt{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Wn=new ne,_s=new ne,Oi=[],vs=new Pn,so=new ne,hi=new ae,ui=new _n;class Kn extends ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new gs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,so)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Pn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wn),vs.copy(t.boundingBox).applyMatrix4(Wn),this.boundingBox.union(vs)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new _n),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wn),ui.copy(t.boundingSphere).applyMatrix4(Wn),this.boundingSphere.union(ui)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(hi.geometry=this.geometry,hi.material=this.material,hi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ui.copy(this.boundingSphere),ui.applyMatrix4(n),t.ray.intersectsSphere(ui)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Wn),_s.multiplyMatrices(n,Wn),hi.matrixWorld=_s,hi.raycast(t,Oi);for(let a=0,o=Oi.length;a<o;a++){const l=Oi[a];l.instanceId=s,l.object=this,e.push(l)}Oi.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new gs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ro(new Float32Array(i*this.count),i,this.count,1028,1015));const s=this.morphTexture.source.data.data;let a=0;for(let h=0;h<n.length;h++)a+=n[h];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const xr=new U,ao=new U,oo=new It;class An{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=xr.subVectors(n,e).cross(ao.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(xr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||oo.getNormalMatrix(t),i=this.coplanarPoint(xr).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Tn=new _n,zi=new U;class zr{constructor(t=new An,e=new An,n=new An,i=new An,s=new An,a=new An){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2e3){const n=this.planes,i=t.elements,s=i[0],a=i[1],o=i[2],l=i[3],h=i[4],c=i[5],d=i[6],f=i[7],m=i[8],g=i[9],_=i[10],p=i[11],u=i[12],T=i[13],E=i[14],M=i[15];if(n[0].setComponents(l-s,f-h,p-m,M-u).normalize(),n[1].setComponents(l+s,f+h,p+m,M+u).normalize(),n[2].setComponents(l+a,f+c,p+g,M+T).normalize(),n[3].setComponents(l-a,f-c,p-g,M-T).normalize(),n[4].setComponents(l-o,f-d,p-_,M-E).normalize(),e===2e3)n[5].setComponents(l+o,f+d,p+_,M+E).normalize();else if(e===2001)n[5].setComponents(o,d,_,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Tn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Tn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Tn)}intersectsSprite(t){return Tn.center.set(0,0,0),Tn.radius=.7071067811865476,Tn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Tn)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(zi.x=i.normal.x>0?t.max.x:t.min.x,zi.y=i.normal.y>0?t.max.y:t.min.y,zi.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(zi)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ua extends ti{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new it(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const xs=new ne,Ir=new na,ki=new _n,Gi=new U;class $i extends ue{constructor(t=new Ae,e=new ua){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ki.copy(n.boundingSphere),ki.applyMatrix4(i),ki.radius+=s,t.ray.intersectsSphere(ki)===!1)return;xs.copy(i).invert(),Ir.copy(t.ray).applyMatrix4(xs);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let g=f,_=m;g<_;g++){const p=h.getX(g);Gi.fromBufferAttribute(d,p),Ms(Gi,p,l,i,t,e,this)}}else{const f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let g=f,_=m;g<_;g++)Gi.fromBufferAttribute(d,g),Ms(Gi,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Ms(r,t,e,n,i,s,a){const o=Ir.distanceSqToPoint(r);if(o<e){const l=new U;Ir.closestPointToPoint(r,l),l.applyMatrix4(n);const h=i.ray.origin.distanceTo(l);if(h<i.near||h>i.far)return;s.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class We extends ue{constructor(){super(),this.isGroup=!0,this.type="Group"}}class da extends ye{constructor(t,e,n,i,s,a,o,l,h){super(t,e,n,i,s,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class fa extends ye{constructor(t,e,n,i,s,a,o,l,h,c=1026){if(c!==1026&&c!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===1026&&(n=1014),n===void 0&&c===1027&&(n=1020),super(null,i,s,a,o,l,c,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:1003,this.minFilter=l!==void 0?l:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class gn extends Ae{constructor(t=1,e=1,n=1,i=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const h=this;i=Math.floor(i),s=Math.floor(s);const c=[],d=[],f=[],m=[];let g=0;const _=[],p=n/2;let u=0;T(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(c),this.setAttribute("position",new ve(d,3)),this.setAttribute("normal",new ve(f,3)),this.setAttribute("uv",new ve(m,2));function T(){const M=new U,C=new U;let A=0;const w=(e-t)/n;for(let P=0;P<=s;P++){const y=[],x=P/s,R=x*(e-t)+t;for(let z=0;z<=i;z++){const B=z/i,X=B*l+o,Z=Math.sin(X),q=Math.cos(X);C.x=R*Z,C.y=-x*n+p,C.z=R*q,d.push(C.x,C.y,C.z),M.set(Z,w,q).normalize(),f.push(M.x,M.y,M.z),m.push(B,1-x),y.push(g++)}_.push(y)}for(let P=0;P<i;P++)for(let y=0;y<s;y++){const x=_[y][P],R=_[y+1][P],z=_[y+1][P+1],B=_[y][P+1];(t>0||y!==0)&&(c.push(x,R,B),A+=3),(e>0||y!==s-1)&&(c.push(R,z,B),A+=3)}h.addGroup(u,A,0),u+=A}function E(M){const C=g,A=new Bt,w=new U;let P=0;const y=M===!0?t:e,x=M===!0?1:-1;for(let z=1;z<=i;z++)d.push(0,p*x,0),f.push(0,x,0),m.push(.5,.5),g++;const R=g;for(let z=0;z<=i;z++){const X=z/i*l+o,Z=Math.cos(X),q=Math.sin(X);w.x=y*q,w.y=p*x,w.z=y*Z,d.push(w.x,w.y,w.z),f.push(0,x,0),A.x=Z*.5+.5,A.y=q*.5*x+.5,m.push(A.x,A.y),g++}for(let z=0;z<i;z++){const B=C+z,X=R+z;M===!0?c.push(X,X+1,B):c.push(X+1,X,B),P+=3}h.addGroup(u,P,M===!0?1:2),u+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class gi extends gn{constructor(t=1,e=1,n=32,i=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new gi(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ei extends Ae{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),h=o+1,c=l+1,d=t/o,f=e/l,m=[],g=[],_=[],p=[];for(let u=0;u<c;u++){const T=u*f-a;for(let E=0;E<h;E++){const M=E*d-s;g.push(M,-T,0),_.push(0,0,1),p.push(E/o),p.push(1-u/l)}}for(let u=0;u<l;u++)for(let T=0;T<o;T++){const E=T+h*u,M=T+h*(u+1),C=T+1+h*(u+1),A=T+1+h*u;m.push(E,M,A),m.push(M,C,A)}this.setIndex(m),this.setAttribute("position",new ve(g,3)),this.setAttribute("normal",new ve(_,3)),this.setAttribute("uv",new ve(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ei(t.width,t.height,t.widthSegments,t.heightSegments)}}class xi extends Ae{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let h=0;const c=[],d=new U,f=new U,m=[],g=[],_=[],p=[];for(let u=0;u<=n;u++){const T=[],E=u/n;let M=0;u===0&&a===0?M=.5/e:u===n&&l===Math.PI&&(M=-.5/e);for(let C=0;C<=e;C++){const A=C/e;d.x=-t*Math.cos(i+A*s)*Math.sin(a+E*o),d.y=t*Math.cos(a+E*o),d.z=t*Math.sin(i+A*s)*Math.sin(a+E*o),g.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),p.push(A+M,1-E),T.push(h++)}c.push(T)}for(let u=0;u<n;u++)for(let T=0;T<e;T++){const E=c[u][T+1],M=c[u][T],C=c[u+1][T],A=c[u+1][T+1];(u!==0||a>0)&&m.push(E,M,A),(u!==n-1||l<Math.PI)&&m.push(M,C,A)}this.setIndex(m),this.setAttribute("position",new ve(g,3)),this.setAttribute("normal",new ve(_,3)),this.setAttribute("uv",new ve(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class lo extends de{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class $e extends ti{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class co extends ti{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class ho extends ti{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class kr extends ue{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new it(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class uo extends kr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ue.DEFAULT_UP),this.updateMatrix(),this.groundColor=new it(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Mr=new ne,Ss=new U,ys=new U;class pa{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Bt(512,512),this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zr,this._frameExtents=new Bt(1,1),this._viewportCount=1,this._viewports=[new te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Ss.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ss),ys.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ys),e.updateMatrixWorld(),Mr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Mr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Ts=new ne,di=new U,Sr=new U;class fo extends pa{constructor(){super(new De(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Bt(4,2),this._viewportCount=6,this._viewports=[new te(2,1,1,1),new te(0,1,1,1),new te(3,1,1,1),new te(1,1,1,1),new te(3,0,1,1),new te(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),di.setFromMatrixPosition(t.matrixWorld),n.position.copy(di),Sr.copy(n.position),Sr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Sr),n.updateMatrixWorld(),i.makeTranslation(-di.x,-di.y,-di.z),Ts.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ts)}}class ma extends kr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new fo}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Gr extends ca{constructor(t=-1,e=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,a=s+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class po extends pa{constructor(){super(new Gr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class mo extends kr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ue.DEFAULT_UP),this.updateMatrix(),this.target=new ue,this.shadow=new po}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class go extends De{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class _o{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Es(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Es();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Es(){return performance.now()}function bs(r,t,e,n){const i=vo(n);switch(e){case 1021:return r*t;case 1024:return r*t;case 1025:return r*t*2;case 1028:return r*t/i.components*i.byteLength;case 1029:return r*t/i.components*i.byteLength;case 1030:return r*t*2/i.components*i.byteLength;case 1031:return r*t*2/i.components*i.byteLength;case 1022:return r*t*3/i.components*i.byteLength;case 1023:return r*t*4/i.components*i.byteLength;case 1033:return r*t*4/i.components*i.byteLength;case 33776:case 33777:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(r,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(r,8)*Math.max(t,8)/2;case 36196:case 37492:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case 37496:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(r/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(r/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function vo(r){switch(r){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="172");/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ga(){let r=null,t=!1,e=null,n=null;function i(s,a){e(s,a),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function xo(r){const t=new WeakMap;function e(o,l){const h=o.array,c=o.usage,d=h.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,h,c),o.onUploadCallback();let m;if(h instanceof Float32Array)m=r.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?m=r.HALF_FLOAT:m=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=r.SHORT;else if(h instanceof Uint32Array)m=r.UNSIGNED_INT;else if(h instanceof Int32Array)m=r.INT;else if(h instanceof Int8Array)m=r.BYTE;else if(h instanceof Uint8Array)m=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,h){const c=l.array,d=l.updateRanges;if(r.bindBuffer(h,o),d.length===0)r.bufferSubData(h,0,c);else{d.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<d.length;m++){const g=d[f],_=d[m];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,d[f]=_)}d.length=f+1;for(let m=0,g=d.length;m<g;m++){const _=d[m];r.bufferSubData(h,_.start*c.BYTES_PER_ELEMENT,c,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(r.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const h=t.get(o);if(h===void 0)t.set(o,e(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,l),h.version=o.version}}return{get:i,remove:s,update:a}}var Mo=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,So=`#ifdef USE_ALPHAHASH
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
#endif`,yo=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,To=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Eo=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bo=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ao=`#ifdef USE_AOMAP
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
#endif`,wo=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ro=`#ifdef USE_BATCHING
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
#endif`,Co=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Po=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lo=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Do=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Io=`#ifdef USE_IRIDESCENCE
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
#endif`,Uo=`#ifdef USE_BUMPMAP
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
#endif`,Fo=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,No=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bo=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Oo=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zo=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ko=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Go=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Vo=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ho=`#define PI 3.141592653589793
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
} // validated`,Wo=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Xo=`vec3 transformedNormal = objectNormal;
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
#endif`,qo=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yo=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$o=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ko=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zo="gl_FragColor = linearToOutputTexel( gl_FragColor );",jo=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jo=`#ifdef USE_ENVMAP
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
#endif`,Qo=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,tl=`#ifdef USE_ENVMAP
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
#endif`,el=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nl=`#ifdef USE_ENVMAP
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
#endif`,il=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rl=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sl=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,al=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ol=`#ifdef USE_GRADIENTMAP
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
}`,ll=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cl=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ul=`uniform bool receiveShadow;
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
#endif`,dl=`#ifdef USE_ENVMAP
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
#endif`,fl=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ml=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_l=`PhysicalMaterial material;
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
#endif`,vl=`struct PhysicalMaterial {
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
}`,xl=`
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
#endif`,Ml=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sl=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yl=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tl=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,El=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bl=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Al=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wl=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rl=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cl=`#if defined( USE_POINTS_UV )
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
#endif`,Pl=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ll=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dl=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Il=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ul=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fl=`#ifdef USE_MORPHTARGETS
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
#endif`,Nl=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bl=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ol=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gl=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vl=`#ifdef USE_NORMALMAP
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
#endif`,Hl=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wl=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xl=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ql=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yl=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$l=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Kl=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zl=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jl=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jl=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ql=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tc=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ec=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ic=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rc=`float getShadowMask() {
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
}`,sc=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ac=`#ifdef USE_SKINNING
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
#endif`,oc=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lc=`#ifdef USE_SKINNING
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
#endif`,cc=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hc=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,uc=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dc=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fc=`#ifdef USE_TRANSMISSION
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
#endif`,pc=`#ifdef USE_TRANSMISSION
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
#endif`,mc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_c=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vc=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const xc=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mc=`uniform sampler2D t2D;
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
}`,Sc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yc=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Tc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ec=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bc=`#include <common>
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
}`,Ac=`#if DEPTH_PACKING == 3200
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
}`,wc=`#define DISTANCE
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
}`,Rc=`#define DISTANCE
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
}`,Cc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pc=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lc=`uniform float scale;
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
}`,Dc=`uniform vec3 diffuse;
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
}`,Ic=`#include <common>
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
}`,Uc=`uniform vec3 diffuse;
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
}`,Fc=`#define LAMBERT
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
}`,Nc=`#define LAMBERT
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
}`,Bc=`#define MATCAP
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
}`,Oc=`#define MATCAP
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
}`,zc=`#define NORMAL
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
}`,kc=`#define NORMAL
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
}`,Gc=`#define PHONG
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
}`,Vc=`#define PHONG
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
}`,Hc=`#define STANDARD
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
}`,Wc=`#define STANDARD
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
}`,Xc=`#define TOON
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
}`,qc=`#define TOON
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
}`,Yc=`uniform float size;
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
}`,$c=`uniform vec3 diffuse;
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
}`,Kc=`#include <common>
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
}`,Zc=`uniform vec3 color;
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
}`,jc=`uniform float rotation;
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
}`,Jc=`uniform vec3 diffuse;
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
}`,Ft={alphahash_fragment:Mo,alphahash_pars_fragment:So,alphamap_fragment:yo,alphamap_pars_fragment:To,alphatest_fragment:Eo,alphatest_pars_fragment:bo,aomap_fragment:Ao,aomap_pars_fragment:wo,batching_pars_vertex:Ro,batching_vertex:Co,begin_vertex:Po,beginnormal_vertex:Lo,bsdfs:Do,iridescence_fragment:Io,bumpmap_pars_fragment:Uo,clipping_planes_fragment:Fo,clipping_planes_pars_fragment:No,clipping_planes_pars_vertex:Bo,clipping_planes_vertex:Oo,color_fragment:zo,color_pars_fragment:ko,color_pars_vertex:Go,color_vertex:Vo,common:Ho,cube_uv_reflection_fragment:Wo,defaultnormal_vertex:Xo,displacementmap_pars_vertex:qo,displacementmap_vertex:Yo,emissivemap_fragment:$o,emissivemap_pars_fragment:Ko,colorspace_fragment:Zo,colorspace_pars_fragment:jo,envmap_fragment:Jo,envmap_common_pars_fragment:Qo,envmap_pars_fragment:tl,envmap_pars_vertex:el,envmap_physical_pars_fragment:dl,envmap_vertex:nl,fog_vertex:il,fog_pars_vertex:rl,fog_fragment:sl,fog_pars_fragment:al,gradientmap_pars_fragment:ol,lightmap_pars_fragment:ll,lights_lambert_fragment:cl,lights_lambert_pars_fragment:hl,lights_pars_begin:ul,lights_toon_fragment:fl,lights_toon_pars_fragment:pl,lights_phong_fragment:ml,lights_phong_pars_fragment:gl,lights_physical_fragment:_l,lights_physical_pars_fragment:vl,lights_fragment_begin:xl,lights_fragment_maps:Ml,lights_fragment_end:Sl,logdepthbuf_fragment:yl,logdepthbuf_pars_fragment:Tl,logdepthbuf_pars_vertex:El,logdepthbuf_vertex:bl,map_fragment:Al,map_pars_fragment:wl,map_particle_fragment:Rl,map_particle_pars_fragment:Cl,metalnessmap_fragment:Pl,metalnessmap_pars_fragment:Ll,morphinstance_vertex:Dl,morphcolor_vertex:Il,morphnormal_vertex:Ul,morphtarget_pars_vertex:Fl,morphtarget_vertex:Nl,normal_fragment_begin:Bl,normal_fragment_maps:Ol,normal_pars_fragment:zl,normal_pars_vertex:kl,normal_vertex:Gl,normalmap_pars_fragment:Vl,clearcoat_normal_fragment_begin:Hl,clearcoat_normal_fragment_maps:Wl,clearcoat_pars_fragment:Xl,iridescence_pars_fragment:ql,opaque_fragment:Yl,packing:$l,premultiplied_alpha_fragment:Kl,project_vertex:Zl,dithering_fragment:jl,dithering_pars_fragment:Jl,roughnessmap_fragment:Ql,roughnessmap_pars_fragment:tc,shadowmap_pars_fragment:ec,shadowmap_pars_vertex:nc,shadowmap_vertex:ic,shadowmask_pars_fragment:rc,skinbase_vertex:sc,skinning_pars_vertex:ac,skinning_vertex:oc,skinnormal_vertex:lc,specularmap_fragment:cc,specularmap_pars_fragment:hc,tonemapping_fragment:uc,tonemapping_pars_fragment:dc,transmission_fragment:fc,transmission_pars_fragment:pc,uv_pars_fragment:mc,uv_pars_vertex:gc,uv_vertex:_c,worldpos_vertex:vc,background_vert:xc,background_frag:Mc,backgroundCube_vert:Sc,backgroundCube_frag:yc,cube_vert:Tc,cube_frag:Ec,depth_vert:bc,depth_frag:Ac,distanceRGBA_vert:wc,distanceRGBA_frag:Rc,equirect_vert:Cc,equirect_frag:Pc,linedashed_vert:Lc,linedashed_frag:Dc,meshbasic_vert:Ic,meshbasic_frag:Uc,meshlambert_vert:Fc,meshlambert_frag:Nc,meshmatcap_vert:Bc,meshmatcap_frag:Oc,meshnormal_vert:zc,meshnormal_frag:kc,meshphong_vert:Gc,meshphong_frag:Vc,meshphysical_vert:Hc,meshphysical_frag:Wc,meshtoon_vert:Xc,meshtoon_frag:qc,points_vert:Yc,points_frag:$c,shadow_vert:Kc,shadow_frag:Zc,sprite_vert:jc,sprite_frag:Jc},at={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new It}},envmap:{envMap:{value:null},envMapRotation:{value:new It},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new It}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new It}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new It},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new It},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new It},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new It}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new It}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new It}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0},uvTransform:{value:new It}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}}},qe={basic:{uniforms:be([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:Ft.meshbasic_vert,fragmentShader:Ft.meshbasic_frag},lambert:{uniforms:be([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new it(0)}}]),vertexShader:Ft.meshlambert_vert,fragmentShader:Ft.meshlambert_frag},phong:{uniforms:be([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30}}]),vertexShader:Ft.meshphong_vert,fragmentShader:Ft.meshphong_frag},standard:{uniforms:be([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag},toon:{uniforms:be([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new it(0)}}]),vertexShader:Ft.meshtoon_vert,fragmentShader:Ft.meshtoon_frag},matcap:{uniforms:be([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:Ft.meshmatcap_vert,fragmentShader:Ft.meshmatcap_frag},points:{uniforms:be([at.points,at.fog]),vertexShader:Ft.points_vert,fragmentShader:Ft.points_frag},dashed:{uniforms:be([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ft.linedashed_vert,fragmentShader:Ft.linedashed_frag},depth:{uniforms:be([at.common,at.displacementmap]),vertexShader:Ft.depth_vert,fragmentShader:Ft.depth_frag},normal:{uniforms:be([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:Ft.meshnormal_vert,fragmentShader:Ft.meshnormal_frag},sprite:{uniforms:be([at.sprite,at.fog]),vertexShader:Ft.sprite_vert,fragmentShader:Ft.sprite_frag},background:{uniforms:{uvTransform:{value:new It},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ft.background_vert,fragmentShader:Ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new It}},vertexShader:Ft.backgroundCube_vert,fragmentShader:Ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ft.cube_vert,fragmentShader:Ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ft.equirect_vert,fragmentShader:Ft.equirect_frag},distanceRGBA:{uniforms:be([at.common,at.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ft.distanceRGBA_vert,fragmentShader:Ft.distanceRGBA_frag},shadow:{uniforms:be([at.lights,at.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:Ft.shadow_vert,fragmentShader:Ft.shadow_frag}};qe.physical={uniforms:be([qe.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new It},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new It},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new It},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new It},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new It},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new It},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new It},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new It},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new It},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new It},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new It},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new It}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag};const Vi={r:0,b:0,g:0},En=new Xe,Qc=new ne;function th(r,t,e,n,i,s,a){const o=new it(0);let l=s===!0?0:1,h,c,d=null,f=0,m=null;function g(E){let M=E.isScene===!0?E.background:null;return M&&M.isTexture&&(M=(E.backgroundBlurriness>0?e:t).get(M)),M}function _(E){let M=!1;const C=g(E);C===null?u(o,l):C&&C.isColor&&(u(C,1),M=!0);const A=r.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function p(E,M){const C=g(M);C&&(C.isCubeTexture||C.mapping===306)?(c===void 0&&(c=new ae(new Ye(1,1,1),new de({name:"BackgroundCubeMaterial",uniforms:Jn(qe.backgroundCube.uniforms),vertexShader:qe.backgroundCube.vertexShader,fragmentShader:qe.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,w,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),En.copy(M.backgroundRotation),En.x*=-1,En.y*=-1,En.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(En.y*=-1,En.z*=-1),c.material.uniforms.envMap.value=C,c.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Qc.makeRotationFromEuler(En)),c.material.toneMapped=qt.getTransfer(C.colorSpace)!==Jt,(d!==C||f!==C.version||m!==r.toneMapping)&&(c.material.needsUpdate=!0,d=C,f=C.version,m=r.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):C&&C.isTexture&&(h===void 0&&(h=new ae(new ei(2,2),new de({name:"BackgroundMaterial",uniforms:Jn(qe.background.uniforms),vertexShader:qe.background.vertexShader,fragmentShader:qe.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h)),h.material.uniforms.t2D.value=C,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.toneMapped=qt.getTransfer(C.colorSpace)!==Jt,C.matrixAutoUpdate===!0&&C.updateMatrix(),h.material.uniforms.uvTransform.value.copy(C.matrix),(d!==C||f!==C.version||m!==r.toneMapping)&&(h.material.needsUpdate=!0,d=C,f=C.version,m=r.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null))}function u(E,M){E.getRGB(Vi,la(r)),n.buffers.color.setClear(Vi.r,Vi.g,Vi.b,M,a)}function T(){c!==void 0&&(c.geometry.dispose(),c.material.dispose()),h!==void 0&&(h.geometry.dispose(),h.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(E,M=1){o.set(E),l=M,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,u(o,l)},render:_,addToRenderList:p,dispose:T}}function eh(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null);let s=i,a=!1;function o(x,R,z,B,X){let Z=!1;const q=d(B,z,R);s!==q&&(s=q,h(s.object)),Z=m(x,B,z,X),Z&&g(x,B,z,X),X!==null&&t.update(X,r.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,M(x,R,z,B),X!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return r.createVertexArray()}function h(x){return r.bindVertexArray(x)}function c(x){return r.deleteVertexArray(x)}function d(x,R,z){const B=z.wireframe===!0;let X=n[x.id];X===void 0&&(X={},n[x.id]=X);let Z=X[R.id];Z===void 0&&(Z={},X[R.id]=Z);let q=Z[B];return q===void 0&&(q=f(l()),Z[B]=q),q}function f(x){const R=[],z=[],B=[];for(let X=0;X<e;X++)R[X]=0,z[X]=0,B[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:z,attributeDivisors:B,object:x,attributes:{},index:null}}function m(x,R,z,B){const X=s.attributes,Z=R.attributes;let q=0;const Q=z.getAttributes();for(const V in Q)if(Q[V].location>=0){const pt=X[V];let yt=Z[V];if(yt===void 0&&(V==="instanceMatrix"&&x.instanceMatrix&&(yt=x.instanceMatrix),V==="instanceColor"&&x.instanceColor&&(yt=x.instanceColor)),pt===void 0||pt.attribute!==yt||yt&&pt.data!==yt.data)return!0;q++}return s.attributesNum!==q||s.index!==B}function g(x,R,z,B){const X={},Z=R.attributes;let q=0;const Q=z.getAttributes();for(const V in Q)if(Q[V].location>=0){let pt=Z[V];pt===void 0&&(V==="instanceMatrix"&&x.instanceMatrix&&(pt=x.instanceMatrix),V==="instanceColor"&&x.instanceColor&&(pt=x.instanceColor));const yt={};yt.attribute=pt,pt&&pt.data&&(yt.data=pt.data),X[V]=yt,q++}s.attributes=X,s.attributesNum=q,s.index=B}function _(){const x=s.newAttributes;for(let R=0,z=x.length;R<z;R++)x[R]=0}function p(x){u(x,0)}function u(x,R){const z=s.newAttributes,B=s.enabledAttributes,X=s.attributeDivisors;z[x]=1,B[x]===0&&(r.enableVertexAttribArray(x),B[x]=1),X[x]!==R&&(r.vertexAttribDivisor(x,R),X[x]=R)}function T(){const x=s.newAttributes,R=s.enabledAttributes;for(let z=0,B=R.length;z<B;z++)R[z]!==x[z]&&(r.disableVertexAttribArray(z),R[z]=0)}function E(x,R,z,B,X,Z,q){q===!0?r.vertexAttribIPointer(x,R,z,X,Z):r.vertexAttribPointer(x,R,z,B,X,Z)}function M(x,R,z,B){_();const X=B.attributes,Z=z.getAttributes(),q=R.defaultAttributeValues;for(const Q in Z){const V=Z[Q];if(V.location>=0){let ot=X[Q];if(ot===void 0&&(Q==="instanceMatrix"&&x.instanceMatrix&&(ot=x.instanceMatrix),Q==="instanceColor"&&x.instanceColor&&(ot=x.instanceColor)),ot!==void 0){const pt=ot.normalized,yt=ot.itemSize,Nt=t.get(ot);if(Nt===void 0)continue;const Zt=Nt.buffer,$=Nt.type,nt=Nt.bytesPerElement,_t=$===r.INT||$===r.UNSIGNED_INT||ot.gpuType===1013;if(ot.isInterleavedBufferAttribute){const st=ot.data,St=st.stride,wt=ot.offset;if(st.isInstancedInterleavedBuffer){for(let Pt=0;Pt<V.locationSize;Pt++)u(V.location+Pt,st.meshPerAttribute);x.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Pt=0;Pt<V.locationSize;Pt++)p(V.location+Pt);r.bindBuffer(r.ARRAY_BUFFER,Zt);for(let Pt=0;Pt<V.locationSize;Pt++)E(V.location+Pt,yt/V.locationSize,$,pt,St*nt,(wt+yt/V.locationSize*Pt)*nt,_t)}else{if(ot.isInstancedBufferAttribute){for(let st=0;st<V.locationSize;st++)u(V.location+st,ot.meshPerAttribute);x.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let st=0;st<V.locationSize;st++)p(V.location+st);r.bindBuffer(r.ARRAY_BUFFER,Zt);for(let st=0;st<V.locationSize;st++)E(V.location+st,yt/V.locationSize,$,pt,yt*nt,yt/V.locationSize*st*nt,_t)}}else if(q!==void 0){const pt=q[Q];if(pt!==void 0)switch(pt.length){case 2:r.vertexAttrib2fv(V.location,pt);break;case 3:r.vertexAttrib3fv(V.location,pt);break;case 4:r.vertexAttrib4fv(V.location,pt);break;default:r.vertexAttrib1fv(V.location,pt)}}}}T()}function C(){P();for(const x in n){const R=n[x];for(const z in R){const B=R[z];for(const X in B)c(B[X].object),delete B[X];delete R[z]}delete n[x]}}function A(x){if(n[x.id]===void 0)return;const R=n[x.id];for(const z in R){const B=R[z];for(const X in B)c(B[X].object),delete B[X];delete R[z]}delete n[x.id]}function w(x){for(const R in n){const z=n[R];if(z[x.id]===void 0)continue;const B=z[x.id];for(const X in B)c(B[X].object),delete B[X];delete z[x.id]}}function P(){y(),a=!0,s!==i&&(s=i,h(s.object))}function y(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:P,resetDefaultState:y,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:p,disableUnusedAttributes:T}}function nh(r,t,e){let n;function i(h){n=h}function s(h,c){r.drawArrays(n,h,c),e.update(c,n,1)}function a(h,c,d){d!==0&&(r.drawArraysInstanced(n,h,c,d),e.update(c,n,d))}function o(h,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,c,0,d);let m=0;for(let g=0;g<d;g++)m+=c[g];e.update(m,n,1)}function l(h,c,d,f){if(d===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<h.length;g++)a(h[g],c[g],f[g]);else{m.multiDrawArraysInstancedWEBGL(n,h,0,c,0,f,0,d);let g=0;for(let _=0;_<d;_++)g+=c[_]*f[_];e.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function ih(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(w){return!(w!==1023&&n.convert(w)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){const P=w===1016&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==1009&&n.convert(w)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==1015&&!P)}function l(w){if(w==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp";const c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);const d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),u=r.getParameter(r.MAX_VERTEX_ATTRIBS),T=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),E=r.getParameter(r.MAX_VARYING_VECTORS),M=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,A=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:u,maxVertexUniforms:T,maxVaryings:E,maxFragmentUniforms:M,vertexTextures:C,maxSamples:A}}function rh(r){const t=this;let e=null,n=0,i=!1,s=!1;const a=new An,o=new It,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const m=d.length!==0||f||n!==0||i;return i=f,n=d.length,m},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){e=c(d,f,0)},this.setState=function(d,f,m){const g=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,u=r.get(d);if(!i||g===null||g.length===0||s&&!p)s?c(null):h();else{const T=s?0:n,E=T*4;let M=u.clippingState||null;l.value=M,M=c(g,f,E,m);for(let C=0;C!==E;++C)M[C]=e[C];u.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=T}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(d,f,m,g){const _=d!==null?d.length:0;let p=null;if(_!==0){if(p=l.value,g!==!0||p===null){const u=m+_*4,T=f.matrixWorldInverse;o.getNormalMatrix(T),(p===null||p.length<u)&&(p=new Float32Array(u));for(let E=0,M=m;E!==_;++E,M+=4)a.copy(d[E]).applyMatrix4(T,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function sh(r){let t=new WeakMap;function e(a,o){return o===303?a.mapping=301:o===304&&(a.mapping=302),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===303||o===304)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const h=new no(l.height);return h.fromEquirectangularTexture(r,a),t.set(a,h),a.addEventListener("dispose",i),e(h.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const Yn=4,As=[.125,.215,.35,.446,.526,.582],Rn=20,yr=new Gr,ws=new it;let Tr=null,Er=0,br=0,Ar=!1;const wn=(1+Math.sqrt(5))/2,Xn=1/wn,Rs=[new U(-wn,Xn,0),new U(wn,Xn,0),new U(-Xn,0,wn),new U(Xn,0,wn),new U(0,wn,-Xn),new U(0,wn,Xn),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)];class Cs{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Tr=this._renderer.getRenderTarget(),Er=this._renderer.getActiveCubeFace(),br=this._renderer.getActiveMipmapLevel(),Ar=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ds(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ls(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Tr,Er,br),this._renderer.xr.enabled=Ar,t.scissorTest=!1,Hi(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===301||t.mapping===302?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Tr=this._renderer.getRenderTarget(),Er=this._renderer.getActiveCubeFace(),br=this._renderer.getActiveMipmapLevel(),Ar=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:jn,depthBuffer:!1},i=Ps(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ps(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ah(s)),this._blurMaterial=oh(s,t,e)}return i}_compileMaterial(t){const e=new ae(this._lodPlanes[0],t);this._renderer.compile(e,yr)}_sceneToCubeUV(t,e,n,i){const o=new De(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,d=c.autoClear,f=c.toneMapping;c.getClearColor(ws),c.toneMapping=0,c.autoClear=!1;const m=new sa({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),g=new ae(new Ye,m);let _=!1;const p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,_=!0):(m.color.copy(ws),_=!0);for(let u=0;u<6;u++){const T=u%3;T===0?(o.up.set(0,l[u],0),o.lookAt(h[u],0,0)):T===1?(o.up.set(0,0,l[u]),o.lookAt(0,h[u],0)):(o.up.set(0,l[u],0),o.lookAt(0,0,h[u]));const E=this._cubeSize;Hi(i,T*E,u>2?E:0,E,E),c.setRenderTarget(i),_&&c.render(g,o),c.render(t,o)}g.geometry.dispose(),g.material.dispose(),c.toneMapping=f,c.autoClear=d,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===301||t.mapping===302;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ds()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ls());const s=i?this._cubemapMaterial:this._equirectMaterial,a=new ae(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;Hi(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,yr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Rs[(i-s-1)%Rs.length];this._blur(t,s-1,s,a,o)}e.autoClear=n}_blur(t,e,n,i,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",s),this._halfBlur(a,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,a,o){const l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,d=new ae(this._lodPlanes[i],h),f=h.uniforms,m=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*Rn-1),_=s/g,p=isFinite(s)?1+Math.floor(c*_):Rn;p>Rn&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Rn}`);const u=[];let T=0;for(let w=0;w<Rn;++w){const P=w/_,y=Math.exp(-P*P/2);u.push(y),w===0?T+=y:w<p&&(T+=2*y)}for(let w=0;w<u.length;w++)u[w]=u[w]/T;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=u,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:E}=this;f.dTheta.value=g,f.mipInt.value=E-n;const M=this._sizeLods[i],C=3*M*(i>E-Yn?i-E+Yn:0),A=4*(this._cubeSize-M);Hi(e,C,A,3*M,2*M),l.setRenderTarget(e),l.render(d,yr)}}function ah(r){const t=[],e=[],n=[];let i=r;const s=r-Yn+1+As.length;for(let a=0;a<s;a++){const o=Math.pow(2,i);e.push(o);let l=1/o;a>r-Yn?l=As[a-r+Yn-1]:a===0&&(l=0),n.push(l);const h=1/(o-2),c=-h,d=1+h,f=[c,c,d,c,d,d,c,c,d,d,c,d],m=6,g=6,_=3,p=2,u=1,T=new Float32Array(_*g*m),E=new Float32Array(p*g*m),M=new Float32Array(u*g*m);for(let A=0;A<m;A++){const w=A%3*2/3-1,P=A>2?0:-1,y=[w,P,0,w+2/3,P,0,w+2/3,P+1,0,w,P,0,w+2/3,P+1,0,w,P+1,0];T.set(y,_*g*A),E.set(f,p*g*A);const x=[A,A,A,A,A,A];M.set(x,u*g*A)}const C=new Ae;C.setAttribute("position",new Qt(T,_)),C.setAttribute("uv",new Qt(E,p)),C.setAttribute("faceIndex",new Qt(M,u)),t.push(C),i>Yn&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ps(r,t,e){const n=new an(r,t,e);return n.texture.mapping=306,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Hi(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function oh(r,t,e){const n=new Float32Array(Rn),i=new U(0,1,0);return new de({name:"SphericalGaussianBlur",defines:{n:Rn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Vr(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ls(){return new de({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vr(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ds(){return new de({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Vr(){return`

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
	`}function lh(r){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,h=l===303||l===304,c=l===301||l===302;if(h||c){let d=t.get(o);const f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Cs(r)),d=h?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const m=o.image;return h&&m&&m.height>0||c&&m&&i(m)?(e===null&&(e=new Cs(r)),d=h?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",s),d.texture):null}}}return o}function i(o){let l=0;const h=6;for(let c=0;c<h;c++)o[c]!==void 0&&l++;return l===h}function s(o){const l=o.target;l.removeEventListener("dispose",s);const h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function ch(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&qn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function hh(r,t,e,n){const i={},s=new WeakMap;function a(d){const f=d.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete i[f.id];const m=s.get(f);m&&(t.remove(m),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(d,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,e.memory.geometries++),f}function l(d){const f=d.attributes;for(const m in f)t.update(f[m],r.ARRAY_BUFFER)}function h(d){const f=[],m=d.index,g=d.attributes.position;let _=0;if(m!==null){const T=m.array;_=m.version;for(let E=0,M=T.length;E<M;E+=3){const C=T[E+0],A=T[E+1],w=T[E+2];f.push(C,A,A,w,w,C)}}else if(g!==void 0){const T=g.array;_=g.version;for(let E=0,M=T.length/3-1;E<M;E+=3){const C=E+0,A=E+1,w=E+2;f.push(C,A,A,w,w,C)}}else return;const p=new(Qs(f)?oa:aa)(f,1);p.version=_;const u=s.get(d);u&&t.remove(u),s.set(d,p)}function c(d){const f=s.get(d);if(f){const m=d.index;m!==null&&f.version<m.version&&h(d)}else h(d);return s.get(d)}return{get:o,update:l,getWireframeAttribute:c}}function uh(r,t,e){let n;function i(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,m){r.drawElements(n,m,s,f*a),e.update(m,n,1)}function h(f,m,g){g!==0&&(r.drawElementsInstanced(n,m,s,f*a,g),e.update(m,n,g))}function c(f,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,s,f,0,g);let p=0;for(let u=0;u<g;u++)p+=m[u];e.update(p,n,1)}function d(f,m,g,_){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<f.length;u++)h(f[u]/a,m[u],_[u]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,s,f,0,_,0,g);let u=0;for(let T=0;T<g;T++)u+=m[T]*_[T];e.update(u,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=d}function dh(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function fh(r,t,e){const n=new WeakMap,i=new te;function s(a,o,l){const h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0;let f=n.get(o);if(f===void 0||f.count!==d){let x=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",x)};var m=x;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],T=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let M=0;g===!0&&(M=1),_===!0&&(M=2),p===!0&&(M=3);let C=o.attributes.position.count*M,A=1;C>t.maxTextureSize&&(A=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const w=new Float32Array(C*A*4*d),P=new ea(w,C,A,d);P.type=1015,P.needsUpdate=!0;const y=M*4;for(let R=0;R<d;R++){const z=u[R],B=T[R],X=E[R],Z=C*A*4*R;for(let q=0;q<z.count;q++){const Q=q*y;g===!0&&(i.fromBufferAttribute(z,q),w[Z+Q+0]=i.x,w[Z+Q+1]=i.y,w[Z+Q+2]=i.z,w[Z+Q+3]=0),_===!0&&(i.fromBufferAttribute(B,q),w[Z+Q+4]=i.x,w[Z+Q+5]=i.y,w[Z+Q+6]=i.z,w[Z+Q+7]=0),p===!0&&(i.fromBufferAttribute(X,q),w[Z+Q+8]=i.x,w[Z+Q+9]=i.y,w[Z+Q+10]=i.z,w[Z+Q+11]=X.itemSize===4?i.w:1)}}f={count:d,texture:P,size:new Bt(C,A)},n.set(o,f),o.addEventListener("dispose",x)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let g=0;for(let p=0;p<h.length;p++)g+=h[p];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(r,"morphTargetBaseInfluence",_),l.getUniforms().setValue(r,"morphTargetInfluences",h)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function ph(r,t,e,n){let i=new WeakMap;function s(l){const h=n.render.frame,c=l.geometry,d=t.get(l,c);if(i.get(d)!==h&&(t.update(d),i.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==h&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,h))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==h&&(f.update(),i.set(f,h))}return d}function a(){i=new WeakMap}function o(l){const h=l.target;h.removeEventListener("dispose",o),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:s,dispose:a}}const _a=new ye,Is=new fa(1,1),va=new ea,xa=new Ga,Ma=new ha,Us=[],Fs=[],Ns=new Float32Array(16),Bs=new Float32Array(9),Os=new Float32Array(4);function ni(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=Us[i];if(s===void 0&&(s=new Float32Array(i),Us[i]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function fe(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function pe(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Ki(r,t){let e=Fs[t];e===void 0&&(e=new Int32Array(t),Fs[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function mh(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function gh(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fe(e,t))return;r.uniform2fv(this.addr,t),pe(e,t)}}function _h(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fe(e,t))return;r.uniform3fv(this.addr,t),pe(e,t)}}function vh(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fe(e,t))return;r.uniform4fv(this.addr,t),pe(e,t)}}function xh(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(fe(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),pe(e,t)}else{if(fe(e,n))return;Os.set(n),r.uniformMatrix2fv(this.addr,!1,Os),pe(e,n)}}function Mh(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(fe(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),pe(e,t)}else{if(fe(e,n))return;Bs.set(n),r.uniformMatrix3fv(this.addr,!1,Bs),pe(e,n)}}function Sh(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(fe(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),pe(e,t)}else{if(fe(e,n))return;Ns.set(n),r.uniformMatrix4fv(this.addr,!1,Ns),pe(e,n)}}function yh(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Th(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fe(e,t))return;r.uniform2iv(this.addr,t),pe(e,t)}}function Eh(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fe(e,t))return;r.uniform3iv(this.addr,t),pe(e,t)}}function bh(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fe(e,t))return;r.uniform4iv(this.addr,t),pe(e,t)}}function Ah(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function wh(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fe(e,t))return;r.uniform2uiv(this.addr,t),pe(e,t)}}function Rh(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fe(e,t))return;r.uniform3uiv(this.addr,t),pe(e,t)}}function Ch(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fe(e,t))return;r.uniform4uiv(this.addr,t),pe(e,t)}}function Ph(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Is.compareFunction=515,s=Is):s=_a,e.setTexture2D(t||s,i)}function Lh(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||xa,i)}function Dh(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Ma,i)}function Ih(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||va,i)}function Uh(r){switch(r){case 5126:return mh;case 35664:return gh;case 35665:return _h;case 35666:return vh;case 35674:return xh;case 35675:return Mh;case 35676:return Sh;case 5124:case 35670:return yh;case 35667:case 35671:return Th;case 35668:case 35672:return Eh;case 35669:case 35673:return bh;case 5125:return Ah;case 36294:return wh;case 36295:return Rh;case 36296:return Ch;case 35678:case 36198:case 36298:case 36306:case 35682:return Ph;case 35679:case 36299:case 36307:return Lh;case 35680:case 36300:case 36308:case 36293:return Dh;case 36289:case 36303:case 36311:case 36292:return Ih}}function Fh(r,t){r.uniform1fv(this.addr,t)}function Nh(r,t){const e=ni(t,this.size,2);r.uniform2fv(this.addr,e)}function Bh(r,t){const e=ni(t,this.size,3);r.uniform3fv(this.addr,e)}function Oh(r,t){const e=ni(t,this.size,4);r.uniform4fv(this.addr,e)}function zh(r,t){const e=ni(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function kh(r,t){const e=ni(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Gh(r,t){const e=ni(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Vh(r,t){r.uniform1iv(this.addr,t)}function Hh(r,t){r.uniform2iv(this.addr,t)}function Wh(r,t){r.uniform3iv(this.addr,t)}function Xh(r,t){r.uniform4iv(this.addr,t)}function qh(r,t){r.uniform1uiv(this.addr,t)}function Yh(r,t){r.uniform2uiv(this.addr,t)}function $h(r,t){r.uniform3uiv(this.addr,t)}function Kh(r,t){r.uniform4uiv(this.addr,t)}function Zh(r,t,e){const n=this.cache,i=t.length,s=Ki(e,i);fe(n,s)||(r.uniform1iv(this.addr,s),pe(n,s));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||_a,s[a])}function jh(r,t,e){const n=this.cache,i=t.length,s=Ki(e,i);fe(n,s)||(r.uniform1iv(this.addr,s),pe(n,s));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||xa,s[a])}function Jh(r,t,e){const n=this.cache,i=t.length,s=Ki(e,i);fe(n,s)||(r.uniform1iv(this.addr,s),pe(n,s));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||Ma,s[a])}function Qh(r,t,e){const n=this.cache,i=t.length,s=Ki(e,i);fe(n,s)||(r.uniform1iv(this.addr,s),pe(n,s));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||va,s[a])}function tu(r){switch(r){case 5126:return Fh;case 35664:return Nh;case 35665:return Bh;case 35666:return Oh;case 35674:return zh;case 35675:return kh;case 35676:return Gh;case 5124:case 35670:return Vh;case 35667:case 35671:return Hh;case 35668:case 35672:return Wh;case 35669:case 35673:return Xh;case 5125:return qh;case 36294:return Yh;case 36295:return $h;case 36296:return Kh;case 35678:case 36198:case 36298:case 36306:case 35682:return Zh;case 35679:case 36299:case 36307:return jh;case 35680:case 36300:case 36308:case 36293:return Jh;case 36289:case 36303:case 36311:case 36292:return Qh}}class eu{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Uh(e.type)}}class nu{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=tu(e.type)}}class iu{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const o=i[s];o.setValue(t,e[o.id],n)}}}const wr=/(\w+)(\])?(\[|\.)?/g;function zs(r,t){r.seq.push(t),r.map[t.id]=t}function ru(r,t,e){const n=r.name,i=n.length;for(wr.lastIndex=0;;){const s=wr.exec(n),a=wr.lastIndex;let o=s[1];const l=s[2]==="]",h=s[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===i){zs(e,h===void 0?new eu(o,r,t):new nu(o,r,t));break}else{let d=e.map[o];d===void 0&&(d=new iu(o),zs(e,d)),e=d}}}class Xi{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),a=t.getUniformLocation(e,s.name);ru(s,a,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){const o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function ks(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const su=37297;let au=0;function ou(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=i;a<s;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Gs=new It;function lu(r){qt._getMatrix(Gs,qt.workingColorSpace,r);const t=`mat3( ${Gs.elements.map(e=>e.toFixed(4))} )`;switch(qt.getTransfer(r)){case qi:return[t,"LinearTransferOETF"];case Jt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Vs(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const a=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+ou(r.getShaderSource(t),a)}else return i}function cu(r,t){const e=lu(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function hu(r,t){let e;switch(t){case 1:e="Linear";break;case 2:e="Reinhard";break;case 3:e="Cineon";break;case 4:e="ACESFilmic";break;case 6:e="AgX";break;case 7:e="Neutral";break;case 5:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Wi=new U;function uu(){qt.getLuminanceCoefficients(Wi);const r=Wi.x.toFixed(4),t=Wi.y.toFixed(4),e=Wi.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function du(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pi).join(`
`)}function fu(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function pu(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function pi(r){return r!==""}function Hs(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ws(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const mu=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ur(r){return r.replace(mu,_u)}const gu=new Map;function _u(r,t){let e=Ft[t];if(e===void 0){const n=gu.get(t);if(n!==void 0)e=Ft[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ur(e)}const vu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xs(r){return r.replace(vu,xu)}function xu(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function qs(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Mu(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===1?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===2?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===3&&(t="SHADOWMAP_TYPE_VSM"),t}function Su(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case 301:case 302:t="ENVMAP_TYPE_CUBE";break;case 306:t="ENVMAP_TYPE_CUBE_UV";break}return t}function yu(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case 302:t="ENVMAP_MODE_REFRACTION";break}return t}function Tu(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case 0:t="ENVMAP_BLENDING_MULTIPLY";break;case 1:t="ENVMAP_BLENDING_MIX";break;case 2:t="ENVMAP_BLENDING_ADD";break}return t}function Eu(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function bu(r,t,e,n){const i=r.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Mu(e),h=Su(e),c=yu(e),d=Tu(e),f=Eu(e),m=du(e),g=fu(s),_=i.createProgram();let p,u,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(pi).join(`
`),p.length>0&&(p+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(pi).join(`
`),u.length>0&&(u+=`
`)):(p=[qs(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pi).join(`
`),u=[qs(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==0?"#define TONE_MAPPING":"",e.toneMapping!==0?Ft.tonemapping_pars_fragment:"",e.toneMapping!==0?hu("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ft.colorspace_pars_fragment,cu("linearToOutputTexel",e.outputColorSpace),uu(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(pi).join(`
`)),a=Ur(a),a=Hs(a,e),a=Ws(a,e),o=Ur(o),o=Hs(o,e),o=Ws(o,e),a=Xs(a),o=Xs(o),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,u=["#define varying in",e.glslVersion===Jr?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const E=T+p+a,M=T+u+o,C=ks(i,i.VERTEX_SHADER,E),A=ks(i,i.FRAGMENT_SHADER,M);i.attachShader(_,C),i.attachShader(_,A),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function w(R){if(r.debug.checkShaderErrors){const z=i.getProgramInfoLog(_).trim(),B=i.getShaderInfoLog(C).trim(),X=i.getShaderInfoLog(A).trim();let Z=!0,q=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(Z=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,_,C,A);else{const Q=Vs(i,C,"vertex"),V=Vs(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+Q+`
`+V)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(B===""||X==="")&&(q=!1);q&&(R.diagnostics={runnable:Z,programLog:z,vertexShader:{log:B,prefix:p},fragmentShader:{log:X,prefix:u}})}i.deleteShader(C),i.deleteShader(A),P=new Xi(i,_),y=pu(i,_)}let P;this.getUniforms=function(){return P===void 0&&w(this),P};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=i.getProgramParameter(_,su)),x},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=au++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=A,this}let Au=0;class wu{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Ru(t),e.set(t,n)),n}}class Ru{constructor(t){this.id=Au++,this.code=t,this.usedTimes=0}}function Cu(r,t,e,n,i,s,a){const o=new ia,l=new wu,h=new Set,c=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures;let m=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return h.add(y),y===0?"uv":`uv${y}`}function p(y,x,R,z,B){const X=z.fog,Z=B.geometry,q=y.isMeshStandardMaterial?z.environment:null,Q=(y.isMeshStandardMaterial?e:t).get(y.envMap||q),V=Q&&Q.mapping===306?Q.image.height:null,ot=g[y.type];y.precision!==null&&(m=i.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));const pt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,yt=pt!==void 0?pt.length:0;let Nt=0;Z.morphAttributes.position!==void 0&&(Nt=1),Z.morphAttributes.normal!==void 0&&(Nt=2),Z.morphAttributes.color!==void 0&&(Nt=3);let Zt,$,nt,_t;if(ot){const jt=qe[ot];Zt=jt.vertexShader,$=jt.fragmentShader}else Zt=y.vertexShader,$=y.fragmentShader,l.update(y),nt=l.getVertexShaderID(y),_t=l.getFragmentShaderID(y);const st=r.getRenderTarget(),St=r.state.buffers.depth.getReversed(),wt=B.isInstancedMesh===!0,Pt=B.isBatchedMesh===!0,ee=!!y.map,kt=!!y.matcap,re=!!Q,L=!!y.aoMap,Te=!!y.lightMap,Ot=!!y.bumpMap,Gt=!!y.normalMap,W=!!y.displacementMap,Tt=!!y.emissiveMap,dt=!!y.metalnessMap,b=!!y.roughnessMap,v=y.anisotropy>0,N=y.clearcoat>0,K=y.dispersion>0,j=y.iridescence>0,Y=y.sheen>0,mt=y.transmission>0,rt=v&&!!y.anisotropyMap,ht=N&&!!y.clearcoatMap,zt=N&&!!y.clearcoatNormalMap,et=N&&!!y.clearcoatRoughnessMap,vt=j&&!!y.iridescenceMap,At=j&&!!y.iridescenceThicknessMap,Rt=Y&&!!y.sheenColorMap,xt=Y&&!!y.sheenRoughnessMap,Ht=!!y.specularMap,Ut=!!y.specularColorMap,ie=!!y.specularIntensityMap,D=mt&&!!y.transmissionMap,lt=mt&&!!y.thicknessMap,H=!!y.gradientMap,J=!!y.alphaMap,ft=y.alphaTest>0,ut=!!y.alphaHash,Dt=!!y.extensions;let oe=0;y.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(oe=r.toneMapping);const xe={shaderID:ot,shaderType:y.type,shaderName:y.name,vertexShader:Zt,fragmentShader:$,defines:y.defines,customVertexShaderID:nt,customFragmentShaderID:_t,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,batching:Pt,batchingColor:Pt&&B._colorsTexture!==null,instancing:wt,instancingColor:wt&&B.instanceColor!==null,instancingMorph:wt&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:st===null?r.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:jn,alphaToCoverage:!!y.alphaToCoverage,map:ee,matcap:kt,envMap:re,envMapMode:re&&Q.mapping,envMapCubeUVHeight:V,aoMap:L,lightMap:Te,bumpMap:Ot,normalMap:Gt,displacementMap:f&&W,emissiveMap:Tt,normalMapObjectSpace:Gt&&y.normalMapType===1,normalMapTangentSpace:Gt&&y.normalMapType===0,metalnessMap:dt,roughnessMap:b,anisotropy:v,anisotropyMap:rt,clearcoat:N,clearcoatMap:ht,clearcoatNormalMap:zt,clearcoatRoughnessMap:et,dispersion:K,iridescence:j,iridescenceMap:vt,iridescenceThicknessMap:At,sheen:Y,sheenColorMap:Rt,sheenRoughnessMap:xt,specularMap:Ht,specularColorMap:Ut,specularIntensityMap:ie,transmission:mt,transmissionMap:D,thicknessMap:lt,gradientMap:H,opaque:y.transparent===!1&&y.blending===1&&y.alphaToCoverage===!1,alphaMap:J,alphaTest:ft,alphaHash:ut,combine:y.combine,mapUv:ee&&_(y.map.channel),aoMapUv:L&&_(y.aoMap.channel),lightMapUv:Te&&_(y.lightMap.channel),bumpMapUv:Ot&&_(y.bumpMap.channel),normalMapUv:Gt&&_(y.normalMap.channel),displacementMapUv:W&&_(y.displacementMap.channel),emissiveMapUv:Tt&&_(y.emissiveMap.channel),metalnessMapUv:dt&&_(y.metalnessMap.channel),roughnessMapUv:b&&_(y.roughnessMap.channel),anisotropyMapUv:rt&&_(y.anisotropyMap.channel),clearcoatMapUv:ht&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:zt&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:At&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:xt&&_(y.sheenRoughnessMap.channel),specularMapUv:Ht&&_(y.specularMap.channel),specularColorMapUv:Ut&&_(y.specularColorMap.channel),specularIntensityMapUv:ie&&_(y.specularIntensityMap.channel),transmissionMapUv:D&&_(y.transmissionMap.channel),thicknessMapUv:lt&&_(y.thicknessMap.channel),alphaMapUv:J&&_(y.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Gt||v),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!Z.attributes.uv&&(ee||J),fog:!!X,useFog:y.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:St,skinning:B.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Nt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:r.shadowMap.enabled&&R.length>0,shadowMapType:r.shadowMap.type,toneMapping:oe,decodeVideoTexture:ee&&y.map.isVideoTexture===!0&&qt.getTransfer(y.map.colorSpace)===Jt,decodeVideoTextureEmissive:Tt&&y.emissiveMap.isVideoTexture===!0&&qt.getTransfer(y.emissiveMap.colorSpace)===Jt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===2,flipSided:y.side===1,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Dt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&y.extensions.multiDraw===!0||Pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return xe.vertexUv1s=h.has(1),xe.vertexUv2s=h.has(2),xe.vertexUv3s=h.has(3),h.clear(),xe}function u(y){const x=[];if(y.shaderID?x.push(y.shaderID):(x.push(y.customVertexShaderID),x.push(y.customFragmentShaderID)),y.defines!==void 0)for(const R in y.defines)x.push(R),x.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(T(x,y),E(x,y),x.push(r.outputColorSpace)),x.push(y.customProgramCacheKey),x.join()}function T(y,x){y.push(x.precision),y.push(x.outputColorSpace),y.push(x.envMapMode),y.push(x.envMapCubeUVHeight),y.push(x.mapUv),y.push(x.alphaMapUv),y.push(x.lightMapUv),y.push(x.aoMapUv),y.push(x.bumpMapUv),y.push(x.normalMapUv),y.push(x.displacementMapUv),y.push(x.emissiveMapUv),y.push(x.metalnessMapUv),y.push(x.roughnessMapUv),y.push(x.anisotropyMapUv),y.push(x.clearcoatMapUv),y.push(x.clearcoatNormalMapUv),y.push(x.clearcoatRoughnessMapUv),y.push(x.iridescenceMapUv),y.push(x.iridescenceThicknessMapUv),y.push(x.sheenColorMapUv),y.push(x.sheenRoughnessMapUv),y.push(x.specularMapUv),y.push(x.specularColorMapUv),y.push(x.specularIntensityMapUv),y.push(x.transmissionMapUv),y.push(x.thicknessMapUv),y.push(x.combine),y.push(x.fogExp2),y.push(x.sizeAttenuation),y.push(x.morphTargetsCount),y.push(x.morphAttributeCount),y.push(x.numDirLights),y.push(x.numPointLights),y.push(x.numSpotLights),y.push(x.numSpotLightMaps),y.push(x.numHemiLights),y.push(x.numRectAreaLights),y.push(x.numDirLightShadows),y.push(x.numPointLightShadows),y.push(x.numSpotLightShadows),y.push(x.numSpotLightShadowsWithMaps),y.push(x.numLightProbes),y.push(x.shadowMapType),y.push(x.toneMapping),y.push(x.numClippingPlanes),y.push(x.numClipIntersection),y.push(x.depthPacking)}function E(y,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),y.push(o.mask)}function M(y){const x=g[y.type];let R;if(x){const z=qe[x];R=Br.clone(z.uniforms)}else R=y.uniforms;return R}function C(y,x){let R;for(let z=0,B=c.length;z<B;z++){const X=c[z];if(X.cacheKey===x){R=X,++R.usedTimes;break}}return R===void 0&&(R=new bu(r,x,y,s),c.push(R)),R}function A(y){if(--y.usedTimes===0){const x=c.indexOf(y);c[x]=c[c.length-1],c.pop(),y.destroy()}}function w(y){l.remove(y)}function P(){l.dispose()}return{getParameters:p,getProgramCacheKey:u,getUniforms:M,acquireProgram:C,releaseProgram:A,releaseShaderCache:w,programs:c,dispose:P}}function Pu(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function Lu(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Ys(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function $s(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function a(d,f,m,g,_,p){let u=r[t];return u===void 0?(u={id:d.id,object:d,geometry:f,material:m,groupOrder:g,renderOrder:d.renderOrder,z:_,group:p},r[t]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=m,u.groupOrder=g,u.renderOrder=d.renderOrder,u.z=_,u.group=p),t++,u}function o(d,f,m,g,_,p){const u=a(d,f,m,g,_,p);m.transmission>0?n.push(u):m.transparent===!0?i.push(u):e.push(u)}function l(d,f,m,g,_,p){const u=a(d,f,m,g,_,p);m.transmission>0?n.unshift(u):m.transparent===!0?i.unshift(u):e.unshift(u)}function h(d,f){e.length>1&&e.sort(d||Lu),n.length>1&&n.sort(f||Ys),i.length>1&&i.sort(f||Ys)}function c(){for(let d=t,f=r.length;d<f;d++){const m=r[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:o,unshift:l,finish:c,sort:h}}function Du(){let r=new WeakMap;function t(n,i){const s=r.get(n);let a;return s===void 0?(a=new $s,r.set(n,[a])):i>=s.length?(a=new $s,s.push(a)):a=s[i],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function Iu(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new it};break;case"SpotLight":e={position:new U,direction:new U,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new it,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new it,groundColor:new it};break;case"RectAreaLight":e={color:new it,position:new U,halfWidth:new U,halfHeight:new U};break}return r[t.id]=e,e}}}function Uu(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let Fu=0;function Nu(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Bu(r){const t=new Iu,e=Uu(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new U);const i=new U,s=new ne,a=new ne;function o(h){let c=0,d=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let m=0,g=0,_=0,p=0,u=0,T=0,E=0,M=0,C=0,A=0,w=0;h.sort(Nu);for(let y=0,x=h.length;y<x;y++){const R=h[y],z=R.color,B=R.intensity,X=R.distance,Z=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)c+=z.r*B,d+=z.g*B,f+=z.b*B;else if(R.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(R.sh.coefficients[q],B);w++}else if(R.isDirectionalLight){const q=t.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const Q=R.shadow,V=e.get(R);V.shadowIntensity=Q.intensity,V.shadowBias=Q.bias,V.shadowNormalBias=Q.normalBias,V.shadowRadius=Q.radius,V.shadowMapSize=Q.mapSize,n.directionalShadow[m]=V,n.directionalShadowMap[m]=Z,n.directionalShadowMatrix[m]=R.shadow.matrix,T++}n.directional[m]=q,m++}else if(R.isSpotLight){const q=t.get(R);q.position.setFromMatrixPosition(R.matrixWorld),q.color.copy(z).multiplyScalar(B),q.distance=X,q.coneCos=Math.cos(R.angle),q.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),q.decay=R.decay,n.spot[_]=q;const Q=R.shadow;if(R.map&&(n.spotLightMap[C]=R.map,C++,Q.updateMatrices(R),R.castShadow&&A++),n.spotLightMatrix[_]=Q.matrix,R.castShadow){const V=e.get(R);V.shadowIntensity=Q.intensity,V.shadowBias=Q.bias,V.shadowNormalBias=Q.normalBias,V.shadowRadius=Q.radius,V.shadowMapSize=Q.mapSize,n.spotShadow[_]=V,n.spotShadowMap[_]=Z,M++}_++}else if(R.isRectAreaLight){const q=t.get(R);q.color.copy(z).multiplyScalar(B),q.halfWidth.set(R.width*.5,0,0),q.halfHeight.set(0,R.height*.5,0),n.rectArea[p]=q,p++}else if(R.isPointLight){const q=t.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),q.distance=R.distance,q.decay=R.decay,R.castShadow){const Q=R.shadow,V=e.get(R);V.shadowIntensity=Q.intensity,V.shadowBias=Q.bias,V.shadowNormalBias=Q.normalBias,V.shadowRadius=Q.radius,V.shadowMapSize=Q.mapSize,V.shadowCameraNear=Q.camera.near,V.shadowCameraFar=Q.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=R.shadow.matrix,E++}n.point[g]=q,g++}else if(R.isHemisphereLight){const q=t.get(R);q.skyColor.copy(R.color).multiplyScalar(B),q.groundColor.copy(R.groundColor).multiplyScalar(B),n.hemi[u]=q,u++}}p>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=at.LTC_FLOAT_1,n.rectAreaLTC2=at.LTC_FLOAT_2):(n.rectAreaLTC1=at.LTC_HALF_1,n.rectAreaLTC2=at.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=d,n.ambient[2]=f;const P=n.hash;(P.directionalLength!==m||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==p||P.hemiLength!==u||P.numDirectionalShadows!==T||P.numPointShadows!==E||P.numSpotShadows!==M||P.numSpotMaps!==C||P.numLightProbes!==w)&&(n.directional.length=m,n.spot.length=_,n.rectArea.length=p,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=M+C-A,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=w,P.directionalLength=m,P.pointLength=g,P.spotLength=_,P.rectAreaLength=p,P.hemiLength=u,P.numDirectionalShadows=T,P.numPointShadows=E,P.numSpotShadows=M,P.numSpotMaps=C,P.numLightProbes=w,n.version=Fu++)}function l(h,c){let d=0,f=0,m=0,g=0,_=0;const p=c.matrixWorldInverse;for(let u=0,T=h.length;u<T;u++){const E=h[u];if(E.isDirectionalLight){const M=n.directional[d];M.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(p),d++}else if(E.isSpotLight){const M=n.spot[m];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(p),m++}else if(E.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(p),a.identity(),s.copy(E.matrixWorld),s.premultiply(p),a.extractRotation(s),M.halfWidth.set(E.width*.5,0,0),M.halfHeight.set(0,E.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(E.isPointLight){const M=n.point[f];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(p),f++}else if(E.isHemisphereLight){const M=n.hemi[_];M.direction.setFromMatrixPosition(E.matrixWorld),M.direction.transformDirection(p),_++}}}return{setup:o,setupView:l,state:n}}function Ks(r){const t=new Bu(r),e=[],n=[];function i(c){h.camera=c,e.length=0,n.length=0}function s(c){e.push(c)}function a(c){n.push(c)}function o(){t.setup(e)}function l(c){t.setupView(e,c)}const h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:h,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function Ou(r){let t=new WeakMap;function e(i,s=0){const a=t.get(i);let o;return a===void 0?(o=new Ks(r),t.set(i,[o])):s>=a.length?(o=new Ks(r),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const zu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ku=`uniform sampler2D shadow_pass;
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
}`;function Gu(r,t,e){let n=new zr;const i=new Bt,s=new Bt,a=new te,o=new co({depthPacking:3201}),l=new ho,h={},c=e.maxTextureSize,d={0:1,1:0,2:2},f=new de({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:zu,fragmentShader:ku}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const g=new Ae;g.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ae(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let u=this.type;this.render=function(A,w,P){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;const y=r.getRenderTarget(),x=r.getActiveCubeFace(),R=r.getActiveMipmapLevel(),z=r.state;z.setBlending(0),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const B=u!==3&&this.type===3,X=u===3&&this.type!==3;for(let Z=0,q=A.length;Z<q;Z++){const Q=A[Z],V=Q.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);const ot=V.getFrameExtents();if(i.multiply(ot),s.copy(V.mapSize),(i.x>c||i.y>c)&&(i.x>c&&(s.x=Math.floor(c/ot.x),i.x=s.x*ot.x,V.mapSize.x=s.x),i.y>c&&(s.y=Math.floor(c/ot.y),i.y=s.y*ot.y,V.mapSize.y=s.y)),V.map===null||B===!0||X===!0){const yt=this.type!==3?{minFilter:1003,magFilter:1003}:{};V.map!==null&&V.map.dispose(),V.map=new an(i.x,i.y,yt),V.map.texture.name=Q.name+".shadowMap",V.camera.updateProjectionMatrix()}r.setRenderTarget(V.map),r.clear();const pt=V.getViewportCount();for(let yt=0;yt<pt;yt++){const Nt=V.getViewport(yt);a.set(s.x*Nt.x,s.y*Nt.y,s.x*Nt.z,s.y*Nt.w),z.viewport(a),V.updateMatrices(Q,yt),n=V.getFrustum(),M(w,P,V.camera,Q,this.type)}V.isPointLightShadow!==!0&&this.type===3&&T(V,P),V.needsUpdate=!1}u=this.type,p.needsUpdate=!1,r.setRenderTarget(y,x,R)};function T(A,w){const P=t.update(_);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new an(i.x,i.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,r.setRenderTarget(A.mapPass),r.clear(),r.renderBufferDirect(w,null,P,f,_,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,r.setRenderTarget(A.map),r.clear(),r.renderBufferDirect(w,null,P,m,_,null)}function E(A,w,P,y){let x=null;const R=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)x=R;else if(x=P.isPointLight===!0?l:o,r.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const z=x.uuid,B=w.uuid;let X=h[z];X===void 0&&(X={},h[z]=X);let Z=X[B];Z===void 0&&(Z=x.clone(),X[B]=Z,w.addEventListener("dispose",C)),x=Z}if(x.visible=w.visible,x.wireframe=w.wireframe,y===3?x.side=w.shadowSide!==null?w.shadowSide:w.side:x.side=w.shadowSide!==null?w.shadowSide:d[w.side],x.alphaMap=w.alphaMap,x.alphaTest=w.alphaTest,x.map=w.map,x.clipShadows=w.clipShadows,x.clippingPlanes=w.clippingPlanes,x.clipIntersection=w.clipIntersection,x.displacementMap=w.displacementMap,x.displacementScale=w.displacementScale,x.displacementBias=w.displacementBias,x.wireframeLinewidth=w.wireframeLinewidth,x.linewidth=w.linewidth,P.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const z=r.properties.get(x);z.light=P}return x}function M(A,w,P,y,x){if(A.visible===!1)return;if(A.layers.test(w.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&x===3)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);const B=t.update(A),X=A.material;if(Array.isArray(X)){const Z=B.groups;for(let q=0,Q=Z.length;q<Q;q++){const V=Z[q],ot=X[V.materialIndex];if(ot&&ot.visible){const pt=E(A,ot,y,x);A.onBeforeShadow(r,A,w,P,B,pt,V),r.renderBufferDirect(P,null,B,pt,A,V),A.onAfterShadow(r,A,w,P,B,pt,V)}}}else if(X.visible){const Z=E(A,X,y,x);A.onBeforeShadow(r,A,w,P,B,Z,null),r.renderBufferDirect(P,null,B,Z,A,null),A.onAfterShadow(r,A,w,P,B,Z,null)}}const z=A.children;for(let B=0,X=z.length;B<X;B++)M(z[B],w,P,y,x)}function C(A){A.target.removeEventListener("dispose",C);for(const P in h){const y=h[P],x=A.target.uuid;x in y&&(y[x].dispose(),delete y[x])}}}const Vu={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function Hu(r,t){function e(){let D=!1;const lt=new te;let H=null;const J=new te(0,0,0,0);return{setMask:function(ft){H!==ft&&!D&&(r.colorMask(ft,ft,ft,ft),H=ft)},setLocked:function(ft){D=ft},setClear:function(ft,ut,Dt,oe,xe){xe===!0&&(ft*=oe,ut*=oe,Dt*=oe),lt.set(ft,ut,Dt,oe),J.equals(lt)===!1&&(r.clearColor(ft,ut,Dt,oe),J.copy(lt))},reset:function(){D=!1,H=null,J.set(-1,0,0,0)}}}function n(){let D=!1,lt=!1,H=null,J=null,ft=null;return{setReversed:function(ut){if(lt!==ut){const Dt=t.get("EXT_clip_control");lt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT);const oe=ft;ft=null,this.setClear(oe)}lt=ut},getReversed:function(){return lt},setTest:function(ut){ut?st(r.DEPTH_TEST):St(r.DEPTH_TEST)},setMask:function(ut){H!==ut&&!D&&(r.depthMask(ut),H=ut)},setFunc:function(ut){if(lt&&(ut=Vu[ut]),J!==ut){switch(ut){case 0:r.depthFunc(r.NEVER);break;case 1:r.depthFunc(r.ALWAYS);break;case 2:r.depthFunc(r.LESS);break;case 3:r.depthFunc(r.LEQUAL);break;case 4:r.depthFunc(r.EQUAL);break;case 5:r.depthFunc(r.GEQUAL);break;case 6:r.depthFunc(r.GREATER);break;case 7:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}J=ut}},setLocked:function(ut){D=ut},setClear:function(ut){ft!==ut&&(lt&&(ut=1-ut),r.clearDepth(ut),ft=ut)},reset:function(){D=!1,H=null,J=null,ft=null,lt=!1}}}function i(){let D=!1,lt=null,H=null,J=null,ft=null,ut=null,Dt=null,oe=null,xe=null;return{setTest:function(jt){D||(jt?st(r.STENCIL_TEST):St(r.STENCIL_TEST))},setMask:function(jt){lt!==jt&&!D&&(r.stencilMask(jt),lt=jt)},setFunc:function(jt,Oe,Ke){(H!==jt||J!==Oe||ft!==Ke)&&(r.stencilFunc(jt,Oe,Ke),H=jt,J=Oe,ft=Ke)},setOp:function(jt,Oe,Ke){(ut!==jt||Dt!==Oe||oe!==Ke)&&(r.stencilOp(jt,Oe,Ke),ut=jt,Dt=Oe,oe=Ke)},setLocked:function(jt){D=jt},setClear:function(jt){xe!==jt&&(r.clearStencil(jt),xe=jt)},reset:function(){D=!1,lt=null,H=null,J=null,ft=null,ut=null,Dt=null,oe=null,xe=null}}}const s=new e,a=new n,o=new i,l=new WeakMap,h=new WeakMap;let c={},d={},f=new WeakMap,m=[],g=null,_=!1,p=null,u=null,T=null,E=null,M=null,C=null,A=null,w=new it(0,0,0),P=0,y=!1,x=null,R=null,z=null,B=null,X=null;const Z=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,Q=0;const V=r.getParameter(r.VERSION);V.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(V)[1]),q=Q>=1):V.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),q=Q>=2);let ot=null,pt={};const yt=r.getParameter(r.SCISSOR_BOX),Nt=r.getParameter(r.VIEWPORT),Zt=new te().fromArray(yt),$=new te().fromArray(Nt);function nt(D,lt,H,J){const ft=new Uint8Array(4),ut=r.createTexture();r.bindTexture(D,ut),r.texParameteri(D,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(D,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Dt=0;Dt<H;Dt++)D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY?r.texImage3D(lt,0,r.RGBA,1,1,J,0,r.RGBA,r.UNSIGNED_BYTE,ft):r.texImage2D(lt+Dt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ft);return ut}const _t={};_t[r.TEXTURE_2D]=nt(r.TEXTURE_2D,r.TEXTURE_2D,1),_t[r.TEXTURE_CUBE_MAP]=nt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[r.TEXTURE_2D_ARRAY]=nt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),_t[r.TEXTURE_3D]=nt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),st(r.DEPTH_TEST),a.setFunc(3),Ot(!1),Gt(1),st(r.CULL_FACE),L(0);function st(D){c[D]!==!0&&(r.enable(D),c[D]=!0)}function St(D){c[D]!==!1&&(r.disable(D),c[D]=!1)}function wt(D,lt){return d[D]!==lt?(r.bindFramebuffer(D,lt),d[D]=lt,D===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=lt),D===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=lt),!0):!1}function Pt(D,lt){let H=m,J=!1;if(D){H=f.get(lt),H===void 0&&(H=[],f.set(lt,H));const ft=D.textures;if(H.length!==ft.length||H[0]!==r.COLOR_ATTACHMENT0){for(let ut=0,Dt=ft.length;ut<Dt;ut++)H[ut]=r.COLOR_ATTACHMENT0+ut;H.length=ft.length,J=!0}}else H[0]!==r.BACK&&(H[0]=r.BACK,J=!0);J&&r.drawBuffers(H)}function ee(D){return g!==D?(r.useProgram(D),g=D,!0):!1}const kt={100:r.FUNC_ADD,101:r.FUNC_SUBTRACT,102:r.FUNC_REVERSE_SUBTRACT};kt[103]=r.MIN,kt[104]=r.MAX;const re={200:r.ZERO,201:r.ONE,202:r.SRC_COLOR,204:r.SRC_ALPHA,210:r.SRC_ALPHA_SATURATE,208:r.DST_COLOR,206:r.DST_ALPHA,203:r.ONE_MINUS_SRC_COLOR,205:r.ONE_MINUS_SRC_ALPHA,209:r.ONE_MINUS_DST_COLOR,207:r.ONE_MINUS_DST_ALPHA,211:r.CONSTANT_COLOR,212:r.ONE_MINUS_CONSTANT_COLOR,213:r.CONSTANT_ALPHA,214:r.ONE_MINUS_CONSTANT_ALPHA};function L(D,lt,H,J,ft,ut,Dt,oe,xe,jt){if(D===0){_===!0&&(St(r.BLEND),_=!1);return}if(_===!1&&(st(r.BLEND),_=!0),D!==5){if(D!==p||jt!==y){if((u!==100||M!==100)&&(r.blendEquation(r.FUNC_ADD),u=100,M=100),jt)switch(D){case 1:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.ONE,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case 1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}T=null,E=null,C=null,A=null,w.set(0,0,0),P=0,p=D,y=jt}return}ft=ft||lt,ut=ut||H,Dt=Dt||J,(lt!==u||ft!==M)&&(r.blendEquationSeparate(kt[lt],kt[ft]),u=lt,M=ft),(H!==T||J!==E||ut!==C||Dt!==A)&&(r.blendFuncSeparate(re[H],re[J],re[ut],re[Dt]),T=H,E=J,C=ut,A=Dt),(oe.equals(w)===!1||xe!==P)&&(r.blendColor(oe.r,oe.g,oe.b,xe),w.copy(oe),P=xe),p=D,y=!1}function Te(D,lt){D.side===2?St(r.CULL_FACE):st(r.CULL_FACE);let H=D.side===1;lt&&(H=!H),Ot(H),D.blending===1&&D.transparent===!1?L(0):L(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),s.setMask(D.colorWrite);const J=D.stencilWrite;o.setTest(J),J&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Tt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?st(r.SAMPLE_ALPHA_TO_COVERAGE):St(r.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(D){x!==D&&(D?r.frontFace(r.CW):r.frontFace(r.CCW),x=D)}function Gt(D){D!==0?(st(r.CULL_FACE),D!==R&&(D===1?r.cullFace(r.BACK):D===2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):St(r.CULL_FACE),R=D}function W(D){D!==z&&(q&&r.lineWidth(D),z=D)}function Tt(D,lt,H){D?(st(r.POLYGON_OFFSET_FILL),(B!==lt||X!==H)&&(r.polygonOffset(lt,H),B=lt,X=H)):St(r.POLYGON_OFFSET_FILL)}function dt(D){D?st(r.SCISSOR_TEST):St(r.SCISSOR_TEST)}function b(D){D===void 0&&(D=r.TEXTURE0+Z-1),ot!==D&&(r.activeTexture(D),ot=D)}function v(D,lt,H){H===void 0&&(ot===null?H=r.TEXTURE0+Z-1:H=ot);let J=pt[H];J===void 0&&(J={type:void 0,texture:void 0},pt[H]=J),(J.type!==D||J.texture!==lt)&&(ot!==H&&(r.activeTexture(H),ot=H),r.bindTexture(D,lt||_t[D]),J.type=D,J.texture=lt)}function N(){const D=pt[ot];D!==void 0&&D.type!==void 0&&(r.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function K(){try{r.compressedTexImage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function j(){try{r.compressedTexImage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Y(){try{r.texSubImage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function mt(){try{r.texSubImage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function rt(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ht(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function zt(){try{r.texStorage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function et(){try{r.texStorage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function vt(){try{r.texImage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function At(){try{r.texImage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Rt(D){Zt.equals(D)===!1&&(r.scissor(D.x,D.y,D.z,D.w),Zt.copy(D))}function xt(D){$.equals(D)===!1&&(r.viewport(D.x,D.y,D.z,D.w),$.copy(D))}function Ht(D,lt){let H=h.get(lt);H===void 0&&(H=new WeakMap,h.set(lt,H));let J=H.get(D);J===void 0&&(J=r.getUniformBlockIndex(lt,D.name),H.set(D,J))}function Ut(D,lt){const J=h.get(lt).get(D);l.get(lt)!==J&&(r.uniformBlockBinding(lt,J,D.__bindingPointIndex),l.set(lt,J))}function ie(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),c={},ot=null,pt={},d={},f=new WeakMap,m=[],g=null,_=!1,p=null,u=null,T=null,E=null,M=null,C=null,A=null,w=new it(0,0,0),P=0,y=!1,x=null,R=null,z=null,B=null,X=null,Zt.set(0,0,r.canvas.width,r.canvas.height),$.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:st,disable:St,bindFramebuffer:wt,drawBuffers:Pt,useProgram:ee,setBlending:L,setMaterial:Te,setFlipSided:Ot,setCullFace:Gt,setLineWidth:W,setPolygonOffset:Tt,setScissorTest:dt,activeTexture:b,bindTexture:v,unbindTexture:N,compressedTexImage2D:K,compressedTexImage3D:j,texImage2D:vt,texImage3D:At,updateUBOMapping:Ht,uniformBlockBinding:Ut,texStorage2D:zt,texStorage3D:et,texSubImage2D:Y,texSubImage3D:mt,compressedTexSubImage2D:rt,compressedTexSubImage3D:ht,scissor:Rt,viewport:xt,reset:ie}}function Wu(r,t,e,n,i,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Bt,c=new WeakMap;let d;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,v){return m?new OffscreenCanvas(b,v):Yi("canvas")}function _(b,v,N){let K=1;const j=dt(b);if((j.width>N||j.height>N)&&(K=N/Math.max(j.width,j.height)),K<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const Y=Math.floor(K*j.width),mt=Math.floor(K*j.height);d===void 0&&(d=g(Y,mt));const rt=v?g(Y,mt):d;return rt.width=Y,rt.height=mt,rt.getContext("2d").drawImage(b,0,0,Y,mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+Y+"x"+mt+")."),rt}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),b;return b}function p(b){return b.generateMipmaps}function u(b){r.generateMipmap(b)}function T(b){return b.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?r.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function E(b,v,N,K,j=!1){if(b!==null){if(r[b]!==void 0)return r[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let Y=v;if(v===r.RED&&(N===r.FLOAT&&(Y=r.R32F),N===r.HALF_FLOAT&&(Y=r.R16F),N===r.UNSIGNED_BYTE&&(Y=r.R8)),v===r.RED_INTEGER&&(N===r.UNSIGNED_BYTE&&(Y=r.R8UI),N===r.UNSIGNED_SHORT&&(Y=r.R16UI),N===r.UNSIGNED_INT&&(Y=r.R32UI),N===r.BYTE&&(Y=r.R8I),N===r.SHORT&&(Y=r.R16I),N===r.INT&&(Y=r.R32I)),v===r.RG&&(N===r.FLOAT&&(Y=r.RG32F),N===r.HALF_FLOAT&&(Y=r.RG16F),N===r.UNSIGNED_BYTE&&(Y=r.RG8)),v===r.RG_INTEGER&&(N===r.UNSIGNED_BYTE&&(Y=r.RG8UI),N===r.UNSIGNED_SHORT&&(Y=r.RG16UI),N===r.UNSIGNED_INT&&(Y=r.RG32UI),N===r.BYTE&&(Y=r.RG8I),N===r.SHORT&&(Y=r.RG16I),N===r.INT&&(Y=r.RG32I)),v===r.RGB_INTEGER&&(N===r.UNSIGNED_BYTE&&(Y=r.RGB8UI),N===r.UNSIGNED_SHORT&&(Y=r.RGB16UI),N===r.UNSIGNED_INT&&(Y=r.RGB32UI),N===r.BYTE&&(Y=r.RGB8I),N===r.SHORT&&(Y=r.RGB16I),N===r.INT&&(Y=r.RGB32I)),v===r.RGBA_INTEGER&&(N===r.UNSIGNED_BYTE&&(Y=r.RGBA8UI),N===r.UNSIGNED_SHORT&&(Y=r.RGBA16UI),N===r.UNSIGNED_INT&&(Y=r.RGBA32UI),N===r.BYTE&&(Y=r.RGBA8I),N===r.SHORT&&(Y=r.RGBA16I),N===r.INT&&(Y=r.RGBA32I)),v===r.RGB&&N===r.UNSIGNED_INT_5_9_9_9_REV&&(Y=r.RGB9_E5),v===r.RGBA){const mt=j?qi:qt.getTransfer(K);N===r.FLOAT&&(Y=r.RGBA32F),N===r.HALF_FLOAT&&(Y=r.RGBA16F),N===r.UNSIGNED_BYTE&&(Y=mt===Jt?r.SRGB8_ALPHA8:r.RGBA8),N===r.UNSIGNED_SHORT_4_4_4_4&&(Y=r.RGBA4),N===r.UNSIGNED_SHORT_5_5_5_1&&(Y=r.RGB5_A1)}return(Y===r.R16F||Y===r.R32F||Y===r.RG16F||Y===r.RG32F||Y===r.RGBA16F||Y===r.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function M(b,v){let N;return b?v===null||v===1014||v===1020?N=r.DEPTH24_STENCIL8:v===1015?N=r.DEPTH32F_STENCIL8:v===1012&&(N=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===1014||v===1020?N=r.DEPTH_COMPONENT24:v===1015?N=r.DEPTH_COMPONENT32F:v===1012&&(N=r.DEPTH_COMPONENT16),N}function C(b,v){return p(b)===!0||b.isFramebufferTexture&&b.minFilter!==1003&&b.minFilter!==1006?Math.log2(Math.max(v.width,v.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?v.mipmaps.length:1}function A(b){const v=b.target;v.removeEventListener("dispose",A),P(v),v.isVideoTexture&&c.delete(v)}function w(b){const v=b.target;v.removeEventListener("dispose",w),x(v)}function P(b){const v=n.get(b);if(v.__webglInit===void 0)return;const N=b.source,K=f.get(N);if(K){const j=K[v.__cacheKey];j.usedTimes--,j.usedTimes===0&&y(b),Object.keys(K).length===0&&f.delete(N)}n.remove(b)}function y(b){const v=n.get(b);r.deleteTexture(v.__webglTexture);const N=b.source,K=f.get(N);delete K[v.__cacheKey],a.memory.textures--}function x(b){const v=n.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),n.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(v.__webglFramebuffer[K]))for(let j=0;j<v.__webglFramebuffer[K].length;j++)r.deleteFramebuffer(v.__webglFramebuffer[K][j]);else r.deleteFramebuffer(v.__webglFramebuffer[K]);v.__webglDepthbuffer&&r.deleteRenderbuffer(v.__webglDepthbuffer[K])}else{if(Array.isArray(v.__webglFramebuffer))for(let K=0;K<v.__webglFramebuffer.length;K++)r.deleteFramebuffer(v.__webglFramebuffer[K]);else r.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&r.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&r.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let K=0;K<v.__webglColorRenderbuffer.length;K++)v.__webglColorRenderbuffer[K]&&r.deleteRenderbuffer(v.__webglColorRenderbuffer[K]);v.__webglDepthRenderbuffer&&r.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const N=b.textures;for(let K=0,j=N.length;K<j;K++){const Y=n.get(N[K]);Y.__webglTexture&&(r.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(N[K])}n.remove(b)}let R=0;function z(){R=0}function B(){const b=R;return b>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+i.maxTextures),R+=1,b}function X(b){const v=[];return v.push(b.wrapS),v.push(b.wrapT),v.push(b.wrapR||0),v.push(b.magFilter),v.push(b.minFilter),v.push(b.anisotropy),v.push(b.internalFormat),v.push(b.format),v.push(b.type),v.push(b.generateMipmaps),v.push(b.premultiplyAlpha),v.push(b.flipY),v.push(b.unpackAlignment),v.push(b.colorSpace),v.join()}function Z(b,v){const N=n.get(b);if(b.isVideoTexture&&W(b),b.isRenderTargetTexture===!1&&b.version>0&&N.__version!==b.version){const K=b.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(N,b,v);return}}e.bindTexture(r.TEXTURE_2D,N.__webglTexture,r.TEXTURE0+v)}function q(b,v){const N=n.get(b);if(b.version>0&&N.__version!==b.version){$(N,b,v);return}e.bindTexture(r.TEXTURE_2D_ARRAY,N.__webglTexture,r.TEXTURE0+v)}function Q(b,v){const N=n.get(b);if(b.version>0&&N.__version!==b.version){$(N,b,v);return}e.bindTexture(r.TEXTURE_3D,N.__webglTexture,r.TEXTURE0+v)}function V(b,v){const N=n.get(b);if(b.version>0&&N.__version!==b.version){nt(N,b,v);return}e.bindTexture(r.TEXTURE_CUBE_MAP,N.__webglTexture,r.TEXTURE0+v)}const ot={1e3:r.REPEAT,1001:r.CLAMP_TO_EDGE,1002:r.MIRRORED_REPEAT},pt={1003:r.NEAREST,1004:r.NEAREST_MIPMAP_NEAREST,1005:r.NEAREST_MIPMAP_LINEAR,1006:r.LINEAR,1007:r.LINEAR_MIPMAP_NEAREST,1008:r.LINEAR_MIPMAP_LINEAR},yt={512:r.NEVER,519:r.ALWAYS,513:r.LESS,515:r.LEQUAL,514:r.EQUAL,518:r.GEQUAL,516:r.GREATER,517:r.NOTEQUAL};function Nt(b,v){if(v.type===1015&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===1006||v.magFilter===1007||v.magFilter===1005||v.magFilter===1008||v.minFilter===1006||v.minFilter===1007||v.minFilter===1005||v.minFilter===1008)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(b,r.TEXTURE_WRAP_S,ot[v.wrapS]),r.texParameteri(b,r.TEXTURE_WRAP_T,ot[v.wrapT]),(b===r.TEXTURE_3D||b===r.TEXTURE_2D_ARRAY)&&r.texParameteri(b,r.TEXTURE_WRAP_R,ot[v.wrapR]),r.texParameteri(b,r.TEXTURE_MAG_FILTER,pt[v.magFilter]),r.texParameteri(b,r.TEXTURE_MIN_FILTER,pt[v.minFilter]),v.compareFunction&&(r.texParameteri(b,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(b,r.TEXTURE_COMPARE_FUNC,yt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===1003||v.minFilter!==1005&&v.minFilter!==1008||v.type===1015&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const N=t.get("EXT_texture_filter_anisotropic");r.texParameterf(b,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,i.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Zt(b,v){let N=!1;b.__webglInit===void 0&&(b.__webglInit=!0,v.addEventListener("dispose",A));const K=v.source;let j=f.get(K);j===void 0&&(j={},f.set(K,j));const Y=X(v);if(Y!==b.__cacheKey){j[Y]===void 0&&(j[Y]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,N=!0),j[Y].usedTimes++;const mt=j[b.__cacheKey];mt!==void 0&&(j[b.__cacheKey].usedTimes--,mt.usedTimes===0&&y(v)),b.__cacheKey=Y,b.__webglTexture=j[Y].texture}return N}function $(b,v,N){let K=r.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(K=r.TEXTURE_2D_ARRAY),v.isData3DTexture&&(K=r.TEXTURE_3D);const j=Zt(b,v),Y=v.source;e.bindTexture(K,b.__webglTexture,r.TEXTURE0+N);const mt=n.get(Y);if(Y.version!==mt.__version||j===!0){e.activeTexture(r.TEXTURE0+N);const rt=qt.getPrimaries(qt.workingColorSpace),ht=v.colorSpace===""?null:qt.getPrimaries(v.colorSpace),zt=v.colorSpace===""||rt===ht?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,v.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,v.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let et=_(v.image,!1,i.maxTextureSize);et=Tt(v,et);const vt=s.convert(v.format,v.colorSpace),At=s.convert(v.type);let Rt=E(v.internalFormat,vt,At,v.colorSpace,v.isVideoTexture);Nt(K,v);let xt;const Ht=v.mipmaps,Ut=v.isVideoTexture!==!0,ie=mt.__version===void 0||j===!0,D=Y.dataReady,lt=C(v,et);if(v.isDepthTexture)Rt=M(v.format===1027,v.type),ie&&(Ut?e.texStorage2D(r.TEXTURE_2D,1,Rt,et.width,et.height):e.texImage2D(r.TEXTURE_2D,0,Rt,et.width,et.height,0,vt,At,null));else if(v.isDataTexture)if(Ht.length>0){Ut&&ie&&e.texStorage2D(r.TEXTURE_2D,lt,Rt,Ht[0].width,Ht[0].height);for(let H=0,J=Ht.length;H<J;H++)xt=Ht[H],Ut?D&&e.texSubImage2D(r.TEXTURE_2D,H,0,0,xt.width,xt.height,vt,At,xt.data):e.texImage2D(r.TEXTURE_2D,H,Rt,xt.width,xt.height,0,vt,At,xt.data);v.generateMipmaps=!1}else Ut?(ie&&e.texStorage2D(r.TEXTURE_2D,lt,Rt,et.width,et.height),D&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,et.width,et.height,vt,At,et.data)):e.texImage2D(r.TEXTURE_2D,0,Rt,et.width,et.height,0,vt,At,et.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Ut&&ie&&e.texStorage3D(r.TEXTURE_2D_ARRAY,lt,Rt,Ht[0].width,Ht[0].height,et.depth);for(let H=0,J=Ht.length;H<J;H++)if(xt=Ht[H],v.format!==1023)if(vt!==null)if(Ut){if(D)if(v.layerUpdates.size>0){const ft=bs(xt.width,xt.height,v.format,v.type);for(const ut of v.layerUpdates){const Dt=xt.data.subarray(ut*ft/xt.data.BYTES_PER_ELEMENT,(ut+1)*ft/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,H,0,0,ut,xt.width,xt.height,1,vt,Dt)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,H,0,0,0,xt.width,xt.height,et.depth,vt,xt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,H,Rt,xt.width,xt.height,et.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ut?D&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,H,0,0,0,xt.width,xt.height,et.depth,vt,At,xt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,H,Rt,xt.width,xt.height,et.depth,0,vt,At,xt.data)}else{Ut&&ie&&e.texStorage2D(r.TEXTURE_2D,lt,Rt,Ht[0].width,Ht[0].height);for(let H=0,J=Ht.length;H<J;H++)xt=Ht[H],v.format!==1023?vt!==null?Ut?D&&e.compressedTexSubImage2D(r.TEXTURE_2D,H,0,0,xt.width,xt.height,vt,xt.data):e.compressedTexImage2D(r.TEXTURE_2D,H,Rt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ut?D&&e.texSubImage2D(r.TEXTURE_2D,H,0,0,xt.width,xt.height,vt,At,xt.data):e.texImage2D(r.TEXTURE_2D,H,Rt,xt.width,xt.height,0,vt,At,xt.data)}else if(v.isDataArrayTexture)if(Ut){if(ie&&e.texStorage3D(r.TEXTURE_2D_ARRAY,lt,Rt,et.width,et.height,et.depth),D)if(v.layerUpdates.size>0){const H=bs(et.width,et.height,v.format,v.type);for(const J of v.layerUpdates){const ft=et.data.subarray(J*H/et.data.BYTES_PER_ELEMENT,(J+1)*H/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,J,et.width,et.height,1,vt,At,ft)}v.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,vt,At,et.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Rt,et.width,et.height,et.depth,0,vt,At,et.data);else if(v.isData3DTexture)Ut?(ie&&e.texStorage3D(r.TEXTURE_3D,lt,Rt,et.width,et.height,et.depth),D&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,vt,At,et.data)):e.texImage3D(r.TEXTURE_3D,0,Rt,et.width,et.height,et.depth,0,vt,At,et.data);else if(v.isFramebufferTexture){if(ie)if(Ut)e.texStorage2D(r.TEXTURE_2D,lt,Rt,et.width,et.height);else{let H=et.width,J=et.height;for(let ft=0;ft<lt;ft++)e.texImage2D(r.TEXTURE_2D,ft,Rt,H,J,0,vt,At,null),H>>=1,J>>=1}}else if(Ht.length>0){if(Ut&&ie){const H=dt(Ht[0]);e.texStorage2D(r.TEXTURE_2D,lt,Rt,H.width,H.height)}for(let H=0,J=Ht.length;H<J;H++)xt=Ht[H],Ut?D&&e.texSubImage2D(r.TEXTURE_2D,H,0,0,vt,At,xt):e.texImage2D(r.TEXTURE_2D,H,Rt,vt,At,xt);v.generateMipmaps=!1}else if(Ut){if(ie){const H=dt(et);e.texStorage2D(r.TEXTURE_2D,lt,Rt,H.width,H.height)}D&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,vt,At,et)}else e.texImage2D(r.TEXTURE_2D,0,Rt,vt,At,et);p(v)&&u(K),mt.__version=Y.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function nt(b,v,N){if(v.image.length!==6)return;const K=Zt(b,v),j=v.source;e.bindTexture(r.TEXTURE_CUBE_MAP,b.__webglTexture,r.TEXTURE0+N);const Y=n.get(j);if(j.version!==Y.__version||K===!0){e.activeTexture(r.TEXTURE0+N);const mt=qt.getPrimaries(qt.workingColorSpace),rt=v.colorSpace===""?null:qt.getPrimaries(v.colorSpace),ht=v.colorSpace===""||mt===rt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,v.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,v.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);const zt=v.isCompressedTexture||v.image[0].isCompressedTexture,et=v.image[0]&&v.image[0].isDataTexture,vt=[];for(let J=0;J<6;J++)!zt&&!et?vt[J]=_(v.image[J],!0,i.maxCubemapSize):vt[J]=et?v.image[J].image:v.image[J],vt[J]=Tt(v,vt[J]);const At=vt[0],Rt=s.convert(v.format,v.colorSpace),xt=s.convert(v.type),Ht=E(v.internalFormat,Rt,xt,v.colorSpace),Ut=v.isVideoTexture!==!0,ie=Y.__version===void 0||K===!0,D=j.dataReady;let lt=C(v,At);Nt(r.TEXTURE_CUBE_MAP,v);let H;if(zt){Ut&&ie&&e.texStorage2D(r.TEXTURE_CUBE_MAP,lt,Ht,At.width,At.height);for(let J=0;J<6;J++){H=vt[J].mipmaps;for(let ft=0;ft<H.length;ft++){const ut=H[ft];v.format!==1023?Rt!==null?Ut?D&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft,0,0,ut.width,ut.height,Rt,ut.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft,Ht,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?D&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft,0,0,ut.width,ut.height,Rt,xt,ut.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft,Ht,ut.width,ut.height,0,Rt,xt,ut.data)}}}else{if(H=v.mipmaps,Ut&&ie){H.length>0&&lt++;const J=dt(vt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,lt,Ht,J.width,J.height)}for(let J=0;J<6;J++)if(et){Ut?D&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,vt[J].width,vt[J].height,Rt,xt,vt[J].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ht,vt[J].width,vt[J].height,0,Rt,xt,vt[J].data);for(let ft=0;ft<H.length;ft++){const Dt=H[ft].image[J].image;Ut?D&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft+1,0,0,Dt.width,Dt.height,Rt,xt,Dt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft+1,Ht,Dt.width,Dt.height,0,Rt,xt,Dt.data)}}else{Ut?D&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Rt,xt,vt[J]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ht,Rt,xt,vt[J]);for(let ft=0;ft<H.length;ft++){const ut=H[ft];Ut?D&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft+1,0,0,Rt,xt,ut.image[J]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft+1,Ht,Rt,xt,ut.image[J])}}}p(v)&&u(r.TEXTURE_CUBE_MAP),Y.__version=j.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function _t(b,v,N,K,j,Y){const mt=s.convert(N.format,N.colorSpace),rt=s.convert(N.type),ht=E(N.internalFormat,mt,rt,N.colorSpace),zt=n.get(v),et=n.get(N);if(et.__renderTarget=v,!zt.__hasExternalTextures){const vt=Math.max(1,v.width>>Y),At=Math.max(1,v.height>>Y);j===r.TEXTURE_3D||j===r.TEXTURE_2D_ARRAY?e.texImage3D(j,Y,ht,vt,At,v.depth,0,mt,rt,null):e.texImage2D(j,Y,ht,vt,At,0,mt,rt,null)}e.bindFramebuffer(r.FRAMEBUFFER,b),Gt(v)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,K,j,et.__webglTexture,0,Ot(v)):(j===r.TEXTURE_2D||j>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,K,j,et.__webglTexture,Y),e.bindFramebuffer(r.FRAMEBUFFER,null)}function st(b,v,N){if(r.bindRenderbuffer(r.RENDERBUFFER,b),v.depthBuffer){const K=v.depthTexture,j=K&&K.isDepthTexture?K.type:null,Y=M(v.stencilBuffer,j),mt=v.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,rt=Ot(v);Gt(v)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,rt,Y,v.width,v.height):N?r.renderbufferStorageMultisample(r.RENDERBUFFER,rt,Y,v.width,v.height):r.renderbufferStorage(r.RENDERBUFFER,Y,v.width,v.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,mt,r.RENDERBUFFER,b)}else{const K=v.textures;for(let j=0;j<K.length;j++){const Y=K[j],mt=s.convert(Y.format,Y.colorSpace),rt=s.convert(Y.type),ht=E(Y.internalFormat,mt,rt,Y.colorSpace),zt=Ot(v);N&&Gt(v)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,zt,ht,v.width,v.height):Gt(v)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,zt,ht,v.width,v.height):r.renderbufferStorage(r.RENDERBUFFER,ht,v.width,v.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function St(b,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,b),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(v.depthTexture);K.__renderTarget=v,(!K.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),Z(v.depthTexture,0);const j=K.__webglTexture,Y=Ot(v);if(v.depthTexture.format===1026)Gt(v)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,j,0,Y):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,j,0);else if(v.depthTexture.format===1027)Gt(v)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,j,0,Y):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function wt(b){const v=n.get(b),N=b.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==b.depthTexture){const K=b.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),K){const j=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,K.removeEventListener("dispose",j)};K.addEventListener("dispose",j),v.__depthDisposeCallback=j}v.__boundDepthTexture=K}if(b.depthTexture&&!v.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");St(v.__webglFramebuffer,b)}else if(N){v.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(r.FRAMEBUFFER,v.__webglFramebuffer[K]),v.__webglDepthbuffer[K]===void 0)v.__webglDepthbuffer[K]=r.createRenderbuffer(),st(v.__webglDepthbuffer[K],b,!1);else{const j=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Y=v.__webglDepthbuffer[K];r.bindRenderbuffer(r.RENDERBUFFER,Y),r.framebufferRenderbuffer(r.FRAMEBUFFER,j,r.RENDERBUFFER,Y)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=r.createRenderbuffer(),st(v.__webglDepthbuffer,b,!1);else{const K=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,j=v.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,j),r.framebufferRenderbuffer(r.FRAMEBUFFER,K,r.RENDERBUFFER,j)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Pt(b,v,N){const K=n.get(b);v!==void 0&&_t(K.__webglFramebuffer,b,b.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),N!==void 0&&wt(b)}function ee(b){const v=b.texture,N=n.get(b),K=n.get(v);b.addEventListener("dispose",w);const j=b.textures,Y=b.isWebGLCubeRenderTarget===!0,mt=j.length>1;if(mt||(K.__webglTexture===void 0&&(K.__webglTexture=r.createTexture()),K.__version=v.version,a.memory.textures++),Y){N.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(v.mipmaps&&v.mipmaps.length>0){N.__webglFramebuffer[rt]=[];for(let ht=0;ht<v.mipmaps.length;ht++)N.__webglFramebuffer[rt][ht]=r.createFramebuffer()}else N.__webglFramebuffer[rt]=r.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){N.__webglFramebuffer=[];for(let rt=0;rt<v.mipmaps.length;rt++)N.__webglFramebuffer[rt]=r.createFramebuffer()}else N.__webglFramebuffer=r.createFramebuffer();if(mt)for(let rt=0,ht=j.length;rt<ht;rt++){const zt=n.get(j[rt]);zt.__webglTexture===void 0&&(zt.__webglTexture=r.createTexture(),a.memory.textures++)}if(b.samples>0&&Gt(b)===!1){N.__webglMultisampledFramebuffer=r.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let rt=0;rt<j.length;rt++){const ht=j[rt];N.__webglColorRenderbuffer[rt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,N.__webglColorRenderbuffer[rt]);const zt=s.convert(ht.format,ht.colorSpace),et=s.convert(ht.type),vt=E(ht.internalFormat,zt,et,ht.colorSpace,b.isXRRenderTarget===!0),At=Ot(b);r.renderbufferStorageMultisample(r.RENDERBUFFER,At,vt,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+rt,r.RENDERBUFFER,N.__webglColorRenderbuffer[rt])}r.bindRenderbuffer(r.RENDERBUFFER,null),b.depthBuffer&&(N.__webglDepthRenderbuffer=r.createRenderbuffer(),st(N.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Y){e.bindTexture(r.TEXTURE_CUBE_MAP,K.__webglTexture),Nt(r.TEXTURE_CUBE_MAP,v);for(let rt=0;rt<6;rt++)if(v.mipmaps&&v.mipmaps.length>0)for(let ht=0;ht<v.mipmaps.length;ht++)_t(N.__webglFramebuffer[rt][ht],b,v,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ht);else _t(N.__webglFramebuffer[rt],b,v,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);p(v)&&u(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(mt){for(let rt=0,ht=j.length;rt<ht;rt++){const zt=j[rt],et=n.get(zt);e.bindTexture(r.TEXTURE_2D,et.__webglTexture),Nt(r.TEXTURE_2D,zt),_t(N.__webglFramebuffer,b,zt,r.COLOR_ATTACHMENT0+rt,r.TEXTURE_2D,0),p(zt)&&u(r.TEXTURE_2D)}e.unbindTexture()}else{let rt=r.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(rt=b.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(rt,K.__webglTexture),Nt(rt,v),v.mipmaps&&v.mipmaps.length>0)for(let ht=0;ht<v.mipmaps.length;ht++)_t(N.__webglFramebuffer[ht],b,v,r.COLOR_ATTACHMENT0,rt,ht);else _t(N.__webglFramebuffer,b,v,r.COLOR_ATTACHMENT0,rt,0);p(v)&&u(rt),e.unbindTexture()}b.depthBuffer&&wt(b)}function kt(b){const v=b.textures;for(let N=0,K=v.length;N<K;N++){const j=v[N];if(p(j)){const Y=T(b),mt=n.get(j).__webglTexture;e.bindTexture(Y,mt),u(Y),e.unbindTexture()}}}const re=[],L=[];function Te(b){if(b.samples>0){if(Gt(b)===!1){const v=b.textures,N=b.width,K=b.height;let j=r.COLOR_BUFFER_BIT;const Y=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,mt=n.get(b),rt=v.length>1;if(rt)for(let ht=0;ht<v.length;ht++)e.bindFramebuffer(r.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ht,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,mt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ht,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let ht=0;ht<v.length;ht++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(j|=r.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(j|=r.STENCIL_BUFFER_BIT)),rt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,mt.__webglColorRenderbuffer[ht]);const zt=n.get(v[ht]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,zt,0)}r.blitFramebuffer(0,0,N,K,0,0,N,K,j,r.NEAREST),l===!0&&(re.length=0,L.length=0,re.push(r.COLOR_ATTACHMENT0+ht),b.depthBuffer&&b.resolveDepthBuffer===!1&&(re.push(Y),L.push(Y),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,L)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,re))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),rt)for(let ht=0;ht<v.length;ht++){e.bindFramebuffer(r.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ht,r.RENDERBUFFER,mt.__webglColorRenderbuffer[ht]);const zt=n.get(v[ht]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,mt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ht,r.TEXTURE_2D,zt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&l){const v=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[v])}}}function Ot(b){return Math.min(i.maxSamples,b.samples)}function Gt(b){const v=n.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function W(b){const v=a.render.frame;c.get(b)!==v&&(c.set(b,v),b.update())}function Tt(b,v){const N=b.colorSpace,K=b.format,j=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||N!==jn&&N!==""&&(qt.getTransfer(N)===Jt?(K!==1023||j!==1009)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),v}function dt(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(h.width=b.naturalWidth||b.width,h.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(h.width=b.displayWidth,h.height=b.displayHeight):(h.width=b.width,h.height=b.height),h}this.allocateTextureUnit=B,this.resetTextureUnits=z,this.setTexture2D=Z,this.setTexture2DArray=q,this.setTexture3D=Q,this.setTextureCube=V,this.rebindTextures=Pt,this.setupRenderTarget=ee,this.updateRenderTargetMipmap=kt,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=Gt}function Xu(r,t){function e(n,i=""){let s;const a=qt.getTransfer(i);if(n===1009)return r.UNSIGNED_BYTE;if(n===1017)return r.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return r.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===1010)return r.BYTE;if(n===1011)return r.SHORT;if(n===1012)return r.UNSIGNED_SHORT;if(n===1013)return r.INT;if(n===1014)return r.UNSIGNED_INT;if(n===1015)return r.FLOAT;if(n===1016)return r.HALF_FLOAT;if(n===1021)return r.ALPHA;if(n===1022)return r.RGB;if(n===1023)return r.RGBA;if(n===1024)return r.LUMINANCE;if(n===1025)return r.LUMINANCE_ALPHA;if(n===1026)return r.DEPTH_COMPONENT;if(n===1027)return r.DEPTH_STENCIL;if(n===1028)return r.RED;if(n===1029)return r.RED_INTEGER;if(n===1030)return r.RG;if(n===1031)return r.RG_INTEGER;if(n===1033)return r.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(a===Jt)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===33776)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===33776)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===35840)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===36196||n===37492)return a===Jt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===37496)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===37808)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===36492)return a===Jt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===36492)return s.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}const qu={type:"move"};class Rr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new We,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new We,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new We,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,a=null;const o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(const _ of t.hand.values()){const p=e.getJointPose(_,n),u=this._getHandJoint(h,_);p!==null&&(u.matrix.fromArray(p.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=p.radius),u.visible=p!==null}const c=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],f=c.position.distanceTo(d.position),m=.02,g=.005;h.inputState.pinching&&f>m+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&f<=m-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qu)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new We;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Yu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$u=`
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

}`;class Ku{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new ye,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new de({vertexShader:Yu,fragmentShader:$u,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new ei(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Zu extends Qn{constructor(t,e){super();const n=this;let i=null,s=1,a=null,o="local-floor",l=1,h=null,c=null,d=null,f=null,m=null,g=null;const _=new Ku,p=e.getContextAttributes();let u=null,T=null;const E=[],M=[],C=new Bt;let A=null;const w=new De;w.viewport=new te;const P=new De;P.viewport=new te;const y=[w,P],x=new go;let R=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let nt=E[$];return nt===void 0&&(nt=new Rr,E[$]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function($){let nt=E[$];return nt===void 0&&(nt=new Rr,E[$]=nt),nt.getGripSpace()},this.getHand=function($){let nt=E[$];return nt===void 0&&(nt=new Rr,E[$]=nt),nt.getHandSpace()};function B($){const nt=M.indexOf($.inputSource);if(nt===-1)return;const _t=E[nt];_t!==void 0&&(_t.update($.inputSource,$.frame,h||a),_t.dispatchEvent({type:$.type,data:$.inputSource}))}function X(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",X),i.removeEventListener("inputsourceschange",Z);for(let $=0;$<E.length;$++){const nt=M[$];nt!==null&&(M[$]=null,E[$].disconnect(nt))}R=null,z=null,_.reset(),t.setRenderTarget(u),m=null,f=null,d=null,i=null,T=null,Zt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function($){h=$},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(u=t.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",X),i.addEventListener("inputsourceschange",Z),p.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(C),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let _t=null,st=null,St=null;p.depth&&(St=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=p.stencil?1027:1026,st=p.stencil?1020:1014);const wt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:s};d=new XRWebGLBinding(i,e),f=d.createProjectionLayer(wt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),T=new an(f.textureWidth,f.textureHeight,{format:1023,type:1009,depthTexture:new fa(f.textureWidth,f.textureHeight,st,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}else{const _t={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(i,e,_t),i.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),T=new an(m.framebufferWidth,m.framebufferHeight,{format:1023,type:1009,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}T.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await i.requestReferenceSpace(o),Zt.setContext(i),Zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Z($){for(let nt=0;nt<$.removed.length;nt++){const _t=$.removed[nt],st=M.indexOf(_t);st>=0&&(M[st]=null,E[st].disconnect(_t))}for(let nt=0;nt<$.added.length;nt++){const _t=$.added[nt];let st=M.indexOf(_t);if(st===-1){for(let wt=0;wt<E.length;wt++)if(wt>=M.length){M.push(_t),st=wt;break}else if(M[wt]===null){M[wt]=_t,st=wt;break}if(st===-1)break}const St=E[st];St&&St.connect(_t)}}const q=new U,Q=new U;function V($,nt,_t){q.setFromMatrixPosition(nt.matrixWorld),Q.setFromMatrixPosition(_t.matrixWorld);const st=q.distanceTo(Q),St=nt.projectionMatrix.elements,wt=_t.projectionMatrix.elements,Pt=St[14]/(St[10]-1),ee=St[14]/(St[10]+1),kt=(St[9]+1)/St[5],re=(St[9]-1)/St[5],L=(St[8]-1)/St[0],Te=(wt[8]+1)/wt[0],Ot=Pt*L,Gt=Pt*Te,W=st/(-L+Te),Tt=W*-L;if(nt.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Tt),$.translateZ(W),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),St[10]===-1)$.projectionMatrix.copy(nt.projectionMatrix),$.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{const dt=Pt+W,b=ee+W,v=Ot-Tt,N=Gt+(st-Tt),K=kt*ee/b*dt,j=re*ee/b*dt;$.projectionMatrix.makePerspective(v,N,K,j,dt,b),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function ot($,nt){nt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(nt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let nt=$.near,_t=$.far;_.texture!==null&&(_.depthNear>0&&(nt=_.depthNear),_.depthFar>0&&(_t=_.depthFar)),x.near=P.near=w.near=nt,x.far=P.far=w.far=_t,(R!==x.near||z!==x.far)&&(i.updateRenderState({depthNear:x.near,depthFar:x.far}),R=x.near,z=x.far),w.layers.mask=$.layers.mask|2,P.layers.mask=$.layers.mask|4,x.layers.mask=w.layers.mask|P.layers.mask;const st=$.parent,St=x.cameras;ot(x,st);for(let wt=0;wt<St.length;wt++)ot(St[wt],st);St.length===2?V(x,w,P):x.projectionMatrix.copy(w.projectionMatrix),pt($,x,st)};function pt($,nt,_t){_t===null?$.matrix.copy(nt.matrixWorld):($.matrix.copy(_t.matrixWorld),$.matrix.invert(),$.matrix.multiply(nt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(nt.projectionMatrix),$.projectionMatrixInverse.copy(nt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Dr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=$)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(x)};let yt=null;function Nt($,nt){if(c=nt.getViewerPose(h||a),g=nt,c!==null){const _t=c.views;m!==null&&(t.setRenderTargetFramebuffer(T,m.framebuffer),t.setRenderTarget(T));let st=!1;_t.length!==x.cameras.length&&(x.cameras.length=0,st=!0);for(let wt=0;wt<_t.length;wt++){const Pt=_t[wt];let ee=null;if(m!==null)ee=m.getViewport(Pt);else{const re=d.getViewSubImage(f,Pt);ee=re.viewport,wt===0&&(t.setRenderTargetTextures(T,re.colorTexture,f.ignoreDepthValues?void 0:re.depthStencilTexture),t.setRenderTarget(T))}let kt=y[wt];kt===void 0&&(kt=new De,kt.layers.enable(wt),kt.viewport=new te,y[wt]=kt),kt.matrix.fromArray(Pt.transform.matrix),kt.matrix.decompose(kt.position,kt.quaternion,kt.scale),kt.projectionMatrix.fromArray(Pt.projectionMatrix),kt.projectionMatrixInverse.copy(kt.projectionMatrix).invert(),kt.viewport.set(ee.x,ee.y,ee.width,ee.height),wt===0&&(x.matrix.copy(kt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),st===!0&&x.cameras.push(kt)}const St=i.enabledFeatures;if(St&&St.includes("depth-sensing")){const wt=d.getDepthInformation(_t[0]);wt&&wt.isValid&&wt.texture&&_.init(t,wt,i.renderState)}}for(let _t=0;_t<E.length;_t++){const st=M[_t],St=E[_t];st!==null&&St!==void 0&&St.update(st,nt,h||a)}yt&&yt($,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),g=null}const Zt=new ga;Zt.setAnimationLoop(Nt),this.setAnimationLoop=function($){yt=$},this.dispose=function(){}}}const bn=new Xe,ju=new ne;function Ju(r,t){function e(p,u){p.matrixAutoUpdate===!0&&p.updateMatrix(),u.value.copy(p.matrix)}function n(p,u){u.color.getRGB(p.fogColor.value,la(r)),u.isFog?(p.fogNear.value=u.near,p.fogFar.value=u.far):u.isFogExp2&&(p.fogDensity.value=u.density)}function i(p,u,T,E,M){u.isMeshBasicMaterial||u.isMeshLambertMaterial?s(p,u):u.isMeshToonMaterial?(s(p,u),d(p,u)):u.isMeshPhongMaterial?(s(p,u),c(p,u)):u.isMeshStandardMaterial?(s(p,u),f(p,u),u.isMeshPhysicalMaterial&&m(p,u,M)):u.isMeshMatcapMaterial?(s(p,u),g(p,u)):u.isMeshDepthMaterial?s(p,u):u.isMeshDistanceMaterial?(s(p,u),_(p,u)):u.isMeshNormalMaterial?s(p,u):u.isLineBasicMaterial?(a(p,u),u.isLineDashedMaterial&&o(p,u)):u.isPointsMaterial?l(p,u,T,E):u.isSpriteMaterial?h(p,u):u.isShadowMaterial?(p.color.value.copy(u.color),p.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(p,u){p.opacity.value=u.opacity,u.color&&p.diffuse.value.copy(u.color),u.emissive&&p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(p.map.value=u.map,e(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.bumpMap&&(p.bumpMap.value=u.bumpMap,e(u.bumpMap,p.bumpMapTransform),p.bumpScale.value=u.bumpScale,u.side===1&&(p.bumpScale.value*=-1)),u.normalMap&&(p.normalMap.value=u.normalMap,e(u.normalMap,p.normalMapTransform),p.normalScale.value.copy(u.normalScale),u.side===1&&p.normalScale.value.negate()),u.displacementMap&&(p.displacementMap.value=u.displacementMap,e(u.displacementMap,p.displacementMapTransform),p.displacementScale.value=u.displacementScale,p.displacementBias.value=u.displacementBias),u.emissiveMap&&(p.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,p.emissiveMapTransform)),u.specularMap&&(p.specularMap.value=u.specularMap,e(u.specularMap,p.specularMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest);const T=t.get(u),E=T.envMap,M=T.envMapRotation;E&&(p.envMap.value=E,bn.copy(M),bn.x*=-1,bn.y*=-1,bn.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(bn.y*=-1,bn.z*=-1),p.envMapRotation.value.setFromMatrix4(ju.makeRotationFromEuler(bn)),p.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=u.reflectivity,p.ior.value=u.ior,p.refractionRatio.value=u.refractionRatio),u.lightMap&&(p.lightMap.value=u.lightMap,p.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,p.lightMapTransform)),u.aoMap&&(p.aoMap.value=u.aoMap,p.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,p.aoMapTransform))}function a(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,u.map&&(p.map.value=u.map,e(u.map,p.mapTransform))}function o(p,u){p.dashSize.value=u.dashSize,p.totalSize.value=u.dashSize+u.gapSize,p.scale.value=u.scale}function l(p,u,T,E){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.size.value=u.size*T,p.scale.value=E*.5,u.map&&(p.map.value=u.map,e(u.map,p.uvTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function h(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.rotation.value=u.rotation,u.map&&(p.map.value=u.map,e(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function c(p,u){p.specular.value.copy(u.specular),p.shininess.value=Math.max(u.shininess,1e-4)}function d(p,u){u.gradientMap&&(p.gradientMap.value=u.gradientMap)}function f(p,u){p.metalness.value=u.metalness,u.metalnessMap&&(p.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,p.metalnessMapTransform)),p.roughness.value=u.roughness,u.roughnessMap&&(p.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,p.roughnessMapTransform)),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)}function m(p,u,T){p.ior.value=u.ior,u.sheen>0&&(p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),p.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(p.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,p.sheenColorMapTransform)),u.sheenRoughnessMap&&(p.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,p.sheenRoughnessMapTransform))),u.clearcoat>0&&(p.clearcoat.value=u.clearcoat,p.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(p.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,p.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(p.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===1&&p.clearcoatNormalScale.value.negate())),u.dispersion>0&&(p.dispersion.value=u.dispersion),u.iridescence>0&&(p.iridescence.value=u.iridescence,p.iridescenceIOR.value=u.iridescenceIOR,p.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(p.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,p.iridescenceMapTransform)),u.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),u.transmission>0&&(p.transmission.value=u.transmission,p.transmissionSamplerMap.value=T.texture,p.transmissionSamplerSize.value.set(T.width,T.height),u.transmissionMap&&(p.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,p.transmissionMapTransform)),p.thickness.value=u.thickness,u.thicknessMap&&(p.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=u.attenuationDistance,p.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(p.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(p.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=u.specularIntensity,p.specularColor.value.copy(u.specularColor),u.specularColorMap&&(p.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,p.specularColorMapTransform)),u.specularIntensityMap&&(p.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,u){u.matcap&&(p.matcap.value=u.matcap)}function _(p,u){const T=t.get(u).light;p.referencePosition.value.setFromMatrixPosition(T.matrixWorld),p.nearDistance.value=T.shadow.camera.near,p.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Qu(r,t,e,n){let i={},s={},a=[];const o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,E){const M=E.program;n.uniformBlockBinding(T,M)}function h(T,E){let M=i[T.id];M===void 0&&(g(T),M=c(T),i[T.id]=M,T.addEventListener("dispose",p));const C=E.program;n.updateUBOMapping(T,C);const A=t.render.frame;s[T.id]!==A&&(f(T),s[T.id]=A)}function c(T){const E=d();T.__bindingPointIndex=E;const M=r.createBuffer(),C=T.__size,A=T.usage;return r.bindBuffer(r.UNIFORM_BUFFER,M),r.bufferData(r.UNIFORM_BUFFER,C,A),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,E,M),M}function d(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(T){const E=i[T.id],M=T.uniforms,C=T.__cache;r.bindBuffer(r.UNIFORM_BUFFER,E);for(let A=0,w=M.length;A<w;A++){const P=Array.isArray(M[A])?M[A]:[M[A]];for(let y=0,x=P.length;y<x;y++){const R=P[y];if(m(R,A,y,C)===!0){const z=R.__offset,B=Array.isArray(R.value)?R.value:[R.value];let X=0;for(let Z=0;Z<B.length;Z++){const q=B[Z],Q=_(q);typeof q=="number"||typeof q=="boolean"?(R.__data[0]=q,r.bufferSubData(r.UNIFORM_BUFFER,z+X,R.__data)):q.isMatrix3?(R.__data[0]=q.elements[0],R.__data[1]=q.elements[1],R.__data[2]=q.elements[2],R.__data[3]=0,R.__data[4]=q.elements[3],R.__data[5]=q.elements[4],R.__data[6]=q.elements[5],R.__data[7]=0,R.__data[8]=q.elements[6],R.__data[9]=q.elements[7],R.__data[10]=q.elements[8],R.__data[11]=0):(q.toArray(R.__data,X),X+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,z,R.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function m(T,E,M,C){const A=T.value,w=E+"_"+M;if(C[w]===void 0)return typeof A=="number"||typeof A=="boolean"?C[w]=A:C[w]=A.clone(),!0;{const P=C[w];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return C[w]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function g(T){const E=T.uniforms;let M=0;const C=16;for(let w=0,P=E.length;w<P;w++){const y=Array.isArray(E[w])?E[w]:[E[w]];for(let x=0,R=y.length;x<R;x++){const z=y[x],B=Array.isArray(z.value)?z.value:[z.value];for(let X=0,Z=B.length;X<Z;X++){const q=B[X],Q=_(q),V=M%C,ot=V%Q.boundary,pt=V+ot;M+=ot,pt!==0&&C-pt<Q.storage&&(M+=C-pt),z.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=M,M+=Q.storage}}}const A=M%C;return A>0&&(M+=C-A),T.__size=M,T.__cache={},this}function _(T){const E={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(E.boundary=4,E.storage=4):T.isVector2?(E.boundary=8,E.storage=8):T.isVector3||T.isColor?(E.boundary=16,E.storage=12):T.isVector4?(E.boundary=16,E.storage=16):T.isMatrix3?(E.boundary=48,E.storage=48):T.isMatrix4?(E.boundary=64,E.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),E}function p(T){const E=T.target;E.removeEventListener("dispose",p);const M=a.indexOf(E.__bindingPointIndex);a.splice(M,1),r.deleteBuffer(i[E.id]),delete i[E.id],delete s[E.id]}function u(){for(const T in i)r.deleteBuffer(i[T]);a=[],i={},s={}}return{bind:l,update:h,dispose:u}}class td{constructor(t={}){const{canvas:e=Da(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const g=new Uint32Array(4),_=new Int32Array(4);let p=null,u=null;const T=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Be,this.toneMapping=0,this.toneMappingExposure=1;const M=this;let C=!1,A=0,w=0,P=null,y=-1,x=null;const R=new te,z=new te;let B=null;const X=new it(0);let Z=0,q=e.width,Q=e.height,V=1,ot=null,pt=null;const yt=new te(0,0,q,Q),Nt=new te(0,0,q,Q);let Zt=!1;const $=new zr;let nt=!1,_t=!1;this.transmissionResolutionScale=1;const st=new ne,St=new ne,wt=new U,Pt=new te,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let kt=!1;function re(){return P===null?V:1}let L=n;function Te(S,I){return e.getContext(S,I)}try{const S={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r172"),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",ft,!1),e.addEventListener("webglcontextcreationerror",ut,!1),L===null){const I="webgl2";if(L=Te(I,S),L===null)throw Te(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Ot,Gt,W,Tt,dt,b,v,N,K,j,Y,mt,rt,ht,zt,et,vt,At,Rt,xt,Ht,Ut,ie,D;function lt(){Ot=new ch(L),Ot.init(),Ut=new Xu(L,Ot),Gt=new ih(L,Ot,t,Ut),W=new Hu(L,Ot),Gt.reverseDepthBuffer&&f&&W.buffers.depth.setReversed(!0),Tt=new dh(L),dt=new Pu,b=new Wu(L,Ot,W,dt,Gt,Ut,Tt),v=new sh(M),N=new lh(M),K=new xo(L),ie=new eh(L,K),j=new hh(L,K,Tt,ie),Y=new ph(L,j,K,Tt),Rt=new fh(L,Gt,b),et=new rh(dt),mt=new Cu(M,v,N,Ot,Gt,ie,et),rt=new Ju(M,dt),ht=new Du,zt=new Ou(Ot),At=new th(M,v,N,W,Y,m,l),vt=new Gu(M,Y,Gt),D=new Qu(L,Tt,Gt,W),xt=new nh(L,Ot,Tt),Ht=new uh(L,Ot,Tt),Tt.programs=mt.programs,M.capabilities=Gt,M.extensions=Ot,M.properties=dt,M.renderLists=ht,M.shadowMap=vt,M.state=W,M.info=Tt}lt();const H=new Zu(M,L);this.xr=H,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const S=Ot.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=Ot.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(S){S!==void 0&&(V=S,this.setSize(q,Q,!1))},this.getSize=function(S){return S.set(q,Q)},this.setSize=function(S,I,O=!0){if(H.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=S,Q=I,e.width=Math.floor(S*V),e.height=Math.floor(I*V),O===!0&&(e.style.width=S+"px",e.style.height=I+"px"),this.setViewport(0,0,S,I)},this.getDrawingBufferSize=function(S){return S.set(q*V,Q*V).floor()},this.setDrawingBufferSize=function(S,I,O){q=S,Q=I,V=O,e.width=Math.floor(S*O),e.height=Math.floor(I*O),this.setViewport(0,0,S,I)},this.getCurrentViewport=function(S){return S.copy(R)},this.getViewport=function(S){return S.copy(yt)},this.setViewport=function(S,I,O,k){S.isVector4?yt.set(S.x,S.y,S.z,S.w):yt.set(S,I,O,k),W.viewport(R.copy(yt).multiplyScalar(V).round())},this.getScissor=function(S){return S.copy(Nt)},this.setScissor=function(S,I,O,k){S.isVector4?Nt.set(S.x,S.y,S.z,S.w):Nt.set(S,I,O,k),W.scissor(z.copy(Nt).multiplyScalar(V).round())},this.getScissorTest=function(){return Zt},this.setScissorTest=function(S){W.setScissorTest(Zt=S)},this.setOpaqueSort=function(S){ot=S},this.setTransparentSort=function(S){pt=S},this.getClearColor=function(S){return S.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor.apply(At,arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha.apply(At,arguments)},this.clear=function(S=!0,I=!0,O=!0){let k=0;if(S){let F=!1;if(P!==null){const tt=P.texture.format;F=tt===1033||tt===1031||tt===1029}if(F){const tt=P.texture.type,ct=tt===1009||tt===1014||tt===1012||tt===1020||tt===1017||tt===1018,gt=At.getClearColor(),Mt=At.getClearAlpha(),Ct=gt.r,Lt=gt.g,Et=gt.b;ct?(g[0]=Ct,g[1]=Lt,g[2]=Et,g[3]=Mt,L.clearBufferuiv(L.COLOR,0,g)):(_[0]=Ct,_[1]=Lt,_[2]=Et,_[3]=Mt,L.clearBufferiv(L.COLOR,0,_))}else k|=L.COLOR_BUFFER_BIT}I&&(k|=L.DEPTH_BUFFER_BIT),O&&(k|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",ft,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),At.dispose(),ht.dispose(),zt.dispose(),dt.dispose(),v.dispose(),N.dispose(),Y.dispose(),ie.dispose(),D.dispose(),mt.dispose(),H.dispose(),H.removeEventListener("sessionstart",Xr),H.removeEventListener("sessionend",qr),vn.stop()};function J(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function ft(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const S=Tt.autoReset,I=vt.enabled,O=vt.autoUpdate,k=vt.needsUpdate,F=vt.type;lt(),Tt.autoReset=S,vt.enabled=I,vt.autoUpdate=O,vt.needsUpdate=k,vt.type=F}function ut(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Dt(S){const I=S.target;I.removeEventListener("dispose",Dt),oe(I)}function oe(S){xe(S),dt.remove(S)}function xe(S){const I=dt.get(S).programs;I!==void 0&&(I.forEach(function(O){mt.releaseProgram(O)}),S.isShaderMaterial&&mt.releaseShaderCache(S))}this.renderBufferDirect=function(S,I,O,k,F,tt){I===null&&(I=ee);const ct=F.isMesh&&F.matrixWorld.determinant()<0,gt=Ta(S,I,O,k,F);W.setMaterial(k,ct);let Mt=O.index,Ct=1;if(k.wireframe===!0){if(Mt=j.getWireframeAttribute(O),Mt===void 0)return;Ct=2}const Lt=O.drawRange,Et=O.attributes.position;let Wt=Lt.start*Ct,$t=(Lt.start+Lt.count)*Ct;tt!==null&&(Wt=Math.max(Wt,tt.start*Ct),$t=Math.min($t,(tt.start+tt.count)*Ct)),Mt!==null?(Wt=Math.max(Wt,0),$t=Math.min($t,Mt.count)):Et!=null&&(Wt=Math.max(Wt,0),$t=Math.min($t,Et.count));const ce=$t-Wt;if(ce<0||ce===1/0)return;ie.setup(F,k,gt,O,Mt);let le,Yt=xt;if(Mt!==null&&(le=K.get(Mt),Yt=Ht,Yt.setIndex(le)),F.isMesh)k.wireframe===!0?(W.setLineWidth(k.wireframeLinewidth*re()),Yt.setMode(L.LINES)):Yt.setMode(L.TRIANGLES);else if(F.isLine){let bt=k.linewidth;bt===void 0&&(bt=1),W.setLineWidth(bt*re()),F.isLineSegments?Yt.setMode(L.LINES):F.isLineLoop?Yt.setMode(L.LINE_LOOP):Yt.setMode(L.LINE_STRIP)}else F.isPoints?Yt.setMode(L.POINTS):F.isSprite&&Yt.setMode(L.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Yt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Ot.get("WEBGL_multi_draw"))Yt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const bt=F._multiDrawStarts,_e=F._multiDrawCounts,Kt=F._multiDrawCount,ze=Mt?K.get(Mt).bytesPerElement:1,Ln=dt.get(k).currentProgram.getUniforms();for(let Ce=0;Ce<Kt;Ce++)Ln.setValue(L,"_gl_DrawID",Ce),Yt.render(bt[Ce]/ze,_e[Ce])}else if(F.isInstancedMesh)Yt.renderInstances(Wt,ce,F.count);else if(O.isInstancedBufferGeometry){const bt=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,_e=Math.min(O.instanceCount,bt);Yt.renderInstances(Wt,ce,_e)}else Yt.render(Wt,ce)};function jt(S,I,O){S.transparent===!0&&S.side===2&&S.forceSinglePass===!1?(S.side=1,S.needsUpdate=!0,Si(S,I,O),S.side=0,S.needsUpdate=!0,Si(S,I,O),S.side=2):Si(S,I,O)}this.compile=function(S,I,O=null){O===null&&(O=S),u=zt.get(O),u.init(I),E.push(u),O.traverseVisible(function(F){F.isLight&&F.layers.test(I.layers)&&(u.pushLight(F),F.castShadow&&u.pushShadow(F))}),S!==O&&S.traverseVisible(function(F){F.isLight&&F.layers.test(I.layers)&&(u.pushLight(F),F.castShadow&&u.pushShadow(F))}),u.setupLights();const k=new Set;return S.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const tt=F.material;if(tt)if(Array.isArray(tt))for(let ct=0;ct<tt.length;ct++){const gt=tt[ct];jt(gt,O,F),k.add(gt)}else jt(tt,O,F),k.add(tt)}),E.pop(),u=null,k},this.compileAsync=function(S,I,O=null){const k=this.compile(S,I,O);return new Promise(F=>{function tt(){if(k.forEach(function(ct){dt.get(ct).currentProgram.isReady()&&k.delete(ct)}),k.size===0){F(S);return}setTimeout(tt,10)}Ot.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let Oe=null;function Ke(S){Oe&&Oe(S)}function Xr(){vn.stop()}function qr(){vn.start()}const vn=new ga;vn.setAnimationLoop(Ke),typeof self<"u"&&vn.setContext(self),this.setAnimationLoop=function(S){Oe=S,H.setAnimationLoop(S),S===null?vn.stop():vn.start()},H.addEventListener("sessionstart",Xr),H.addEventListener("sessionend",qr),this.render=function(S,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),H.enabled===!0&&H.isPresenting===!0&&(H.cameraAutoUpdate===!0&&H.updateCamera(I),I=H.getCamera()),S.isScene===!0&&S.onBeforeRender(M,S,I,P),u=zt.get(S,E.length),u.init(I),E.push(u),St.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),$.setFromProjectionMatrix(St),_t=this.localClippingEnabled,nt=et.init(this.clippingPlanes,_t),p=ht.get(S,T.length),p.init(),T.push(p),H.enabled===!0&&H.isPresenting===!0){const tt=M.xr.getDepthSensingMesh();tt!==null&&Zi(tt,I,-1/0,M.sortObjects)}Zi(S,I,0,M.sortObjects),p.finish(),M.sortObjects===!0&&p.sort(ot,pt),kt=H.enabled===!1||H.isPresenting===!1||H.hasDepthSensing()===!1,kt&&At.addToRenderList(p,S),this.info.render.frame++,nt===!0&&et.beginShadows();const O=u.state.shadowsArray;vt.render(O,S,I),nt===!0&&et.endShadows(),this.info.autoReset===!0&&this.info.reset();const k=p.opaque,F=p.transmissive;if(u.setupLights(),I.isArrayCamera){const tt=I.cameras;if(F.length>0)for(let ct=0,gt=tt.length;ct<gt;ct++){const Mt=tt[ct];$r(k,F,S,Mt)}kt&&At.render(S);for(let ct=0,gt=tt.length;ct<gt;ct++){const Mt=tt[ct];Yr(p,S,Mt,Mt.viewport)}}else F.length>0&&$r(k,F,S,I),kt&&At.render(S),Yr(p,S,I);P!==null&&w===0&&(b.updateMultisampleRenderTarget(P),b.updateRenderTargetMipmap(P)),S.isScene===!0&&S.onAfterRender(M,S,I),ie.resetDefaultState(),y=-1,x=null,E.pop(),E.length>0?(u=E[E.length-1],nt===!0&&et.setGlobalState(M.clippingPlanes,u.state.camera)):u=null,T.pop(),T.length>0?p=T[T.length-1]:p=null};function Zi(S,I,O,k){if(S.visible===!1)return;if(S.layers.test(I.layers)){if(S.isGroup)O=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(I);else if(S.isLight)u.pushLight(S),S.castShadow&&u.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||$.intersectsSprite(S)){k&&Pt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(St);const ct=Y.update(S),gt=S.material;gt.visible&&p.push(S,ct,gt,O,Pt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||$.intersectsObject(S))){const ct=Y.update(S),gt=S.material;if(k&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Pt.copy(S.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),Pt.copy(ct.boundingSphere.center)),Pt.applyMatrix4(S.matrixWorld).applyMatrix4(St)),Array.isArray(gt)){const Mt=ct.groups;for(let Ct=0,Lt=Mt.length;Ct<Lt;Ct++){const Et=Mt[Ct],Wt=gt[Et.materialIndex];Wt&&Wt.visible&&p.push(S,ct,Wt,O,Pt.z,Et)}}else gt.visible&&p.push(S,ct,gt,O,Pt.z,null)}}const tt=S.children;for(let ct=0,gt=tt.length;ct<gt;ct++)Zi(tt[ct],I,O,k)}function Yr(S,I,O,k){const F=S.opaque,tt=S.transmissive,ct=S.transparent;u.setupLightsView(O),nt===!0&&et.setGlobalState(M.clippingPlanes,O),k&&W.viewport(R.copy(k)),F.length>0&&Mi(F,I,O),tt.length>0&&Mi(tt,I,O),ct.length>0&&Mi(ct,I,O),W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),W.setPolygonOffset(!1)}function $r(S,I,O,k){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[k.id]===void 0&&(u.state.transmissionRenderTarget[k.id]=new an(1,1,{generateMipmaps:!0,type:Ot.has("EXT_color_buffer_half_float")||Ot.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qt.workingColorSpace}));const tt=u.state.transmissionRenderTarget[k.id],ct=k.viewport||R;tt.setSize(ct.z*M.transmissionResolutionScale,ct.w*M.transmissionResolutionScale);const gt=M.getRenderTarget();M.setRenderTarget(tt),M.getClearColor(X),Z=M.getClearAlpha(),Z<1&&M.setClearColor(16777215,.5),M.clear(),kt&&At.render(O);const Mt=M.toneMapping;M.toneMapping=0;const Ct=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),u.setupLightsView(k),nt===!0&&et.setGlobalState(M.clippingPlanes,k),Mi(S,O,k),b.updateMultisampleRenderTarget(tt),b.updateRenderTargetMipmap(tt),Ot.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let Et=0,Wt=I.length;Et<Wt;Et++){const $t=I[Et],ce=$t.object,le=$t.geometry,Yt=$t.material,bt=$t.group;if(Yt.side===2&&ce.layers.test(k.layers)){const _e=Yt.side;Yt.side=1,Yt.needsUpdate=!0,Kr(ce,O,k,le,Yt,bt),Yt.side=_e,Yt.needsUpdate=!0,Lt=!0}}Lt===!0&&(b.updateMultisampleRenderTarget(tt),b.updateRenderTargetMipmap(tt))}M.setRenderTarget(gt),M.setClearColor(X,Z),Ct!==void 0&&(k.viewport=Ct),M.toneMapping=Mt}function Mi(S,I,O){const k=I.isScene===!0?I.overrideMaterial:null;for(let F=0,tt=S.length;F<tt;F++){const ct=S[F],gt=ct.object,Mt=ct.geometry,Ct=k===null?ct.material:k,Lt=ct.group;gt.layers.test(O.layers)&&Kr(gt,I,O,Mt,Ct,Lt)}}function Kr(S,I,O,k,F,tt){S.onBeforeRender(M,I,O,k,F,tt),S.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),F.onBeforeRender(M,I,O,k,S,tt),F.transparent===!0&&F.side===2&&F.forceSinglePass===!1?(F.side=1,F.needsUpdate=!0,M.renderBufferDirect(O,I,k,F,S,tt),F.side=0,F.needsUpdate=!0,M.renderBufferDirect(O,I,k,F,S,tt),F.side=2):M.renderBufferDirect(O,I,k,F,S,tt),S.onAfterRender(M,I,O,k,F,tt)}function Si(S,I,O){I.isScene!==!0&&(I=ee);const k=dt.get(S),F=u.state.lights,tt=u.state.shadowsArray,ct=F.state.version,gt=mt.getParameters(S,F.state,tt,I,O),Mt=mt.getProgramCacheKey(gt);let Ct=k.programs;k.environment=S.isMeshStandardMaterial?I.environment:null,k.fog=I.fog,k.envMap=(S.isMeshStandardMaterial?N:v).get(S.envMap||k.environment),k.envMapRotation=k.environment!==null&&S.envMap===null?I.environmentRotation:S.envMapRotation,Ct===void 0&&(S.addEventListener("dispose",Dt),Ct=new Map,k.programs=Ct);let Lt=Ct.get(Mt);if(Lt!==void 0){if(k.currentProgram===Lt&&k.lightsStateVersion===ct)return jr(S,gt),Lt}else gt.uniforms=mt.getUniforms(S),S.onBeforeCompile(gt,M),Lt=mt.acquireProgram(gt,Mt),Ct.set(Mt,Lt),k.uniforms=gt.uniforms;const Et=k.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Et.clippingPlanes=et.uniform),jr(S,gt),k.needsLights=ba(S),k.lightsStateVersion=ct,k.needsLights&&(Et.ambientLightColor.value=F.state.ambient,Et.lightProbe.value=F.state.probe,Et.directionalLights.value=F.state.directional,Et.directionalLightShadows.value=F.state.directionalShadow,Et.spotLights.value=F.state.spot,Et.spotLightShadows.value=F.state.spotShadow,Et.rectAreaLights.value=F.state.rectArea,Et.ltc_1.value=F.state.rectAreaLTC1,Et.ltc_2.value=F.state.rectAreaLTC2,Et.pointLights.value=F.state.point,Et.pointLightShadows.value=F.state.pointShadow,Et.hemisphereLights.value=F.state.hemi,Et.directionalShadowMap.value=F.state.directionalShadowMap,Et.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Et.spotShadowMap.value=F.state.spotShadowMap,Et.spotLightMatrix.value=F.state.spotLightMatrix,Et.spotLightMap.value=F.state.spotLightMap,Et.pointShadowMap.value=F.state.pointShadowMap,Et.pointShadowMatrix.value=F.state.pointShadowMatrix),k.currentProgram=Lt,k.uniformsList=null,Lt}function Zr(S){if(S.uniformsList===null){const I=S.currentProgram.getUniforms();S.uniformsList=Xi.seqWithValue(I.seq,S.uniforms)}return S.uniformsList}function jr(S,I){const O=dt.get(S);O.outputColorSpace=I.outputColorSpace,O.batching=I.batching,O.batchingColor=I.batchingColor,O.instancing=I.instancing,O.instancingColor=I.instancingColor,O.instancingMorph=I.instancingMorph,O.skinning=I.skinning,O.morphTargets=I.morphTargets,O.morphNormals=I.morphNormals,O.morphColors=I.morphColors,O.morphTargetsCount=I.morphTargetsCount,O.numClippingPlanes=I.numClippingPlanes,O.numIntersection=I.numClipIntersection,O.vertexAlphas=I.vertexAlphas,O.vertexTangents=I.vertexTangents,O.toneMapping=I.toneMapping}function Ta(S,I,O,k,F){I.isScene!==!0&&(I=ee),b.resetTextureUnits();const tt=I.fog,ct=k.isMeshStandardMaterial?I.environment:null,gt=P===null?M.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:jn,Mt=(k.isMeshStandardMaterial?N:v).get(k.envMap||ct),Ct=k.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,Lt=!!O.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Et=!!O.morphAttributes.position,Wt=!!O.morphAttributes.normal,$t=!!O.morphAttributes.color;let ce=0;k.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(ce=M.toneMapping);const le=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Yt=le!==void 0?le.length:0,bt=dt.get(k),_e=u.state.lights;if(nt===!0&&(_t===!0||S!==x)){const Ee=S===x&&k.id===y;et.setState(k,S,Ee)}let Kt=!1;k.version===bt.__version?(bt.needsLights&&bt.lightsStateVersion!==_e.state.version||bt.outputColorSpace!==gt||F.isBatchedMesh&&bt.batching===!1||!F.isBatchedMesh&&bt.batching===!0||F.isBatchedMesh&&bt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&bt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&bt.instancing===!1||!F.isInstancedMesh&&bt.instancing===!0||F.isSkinnedMesh&&bt.skinning===!1||!F.isSkinnedMesh&&bt.skinning===!0||F.isInstancedMesh&&bt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&bt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&bt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&bt.instancingMorph===!1&&F.morphTexture!==null||bt.envMap!==Mt||k.fog===!0&&bt.fog!==tt||bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==et.numPlanes||bt.numIntersection!==et.numIntersection)||bt.vertexAlphas!==Ct||bt.vertexTangents!==Lt||bt.morphTargets!==Et||bt.morphNormals!==Wt||bt.morphColors!==$t||bt.toneMapping!==ce||bt.morphTargetsCount!==Yt)&&(Kt=!0):(Kt=!0,bt.__version=k.version);let ze=bt.currentProgram;Kt===!0&&(ze=Si(k,I,F));let Ln=!1,Ce=!1,ri=!1;const se=ze.getUniforms(),Ue=bt.uniforms;if(W.useProgram(ze.program)&&(Ln=!0,Ce=!0,ri=!0),k.id!==y&&(y=k.id,Ce=!0),Ln||x!==S){W.buffers.depth.getReversed()?(st.copy(S.projectionMatrix),Ua(st),Fa(st),se.setValue(L,"projectionMatrix",st)):se.setValue(L,"projectionMatrix",S.projectionMatrix),se.setValue(L,"viewMatrix",S.matrixWorldInverse);const we=se.map.cameraPosition;we!==void 0&&we.setValue(L,wt.setFromMatrixPosition(S.matrixWorld)),Gt.logarithmicDepthBuffer&&se.setValue(L,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&se.setValue(L,"isOrthographic",S.isOrthographicCamera===!0),x!==S&&(x=S,Ce=!0,ri=!0)}if(F.isSkinnedMesh){se.setOptional(L,F,"bindMatrix"),se.setOptional(L,F,"bindMatrixInverse");const Ee=F.skeleton;Ee&&(Ee.boneTexture===null&&Ee.computeBoneTexture(),se.setValue(L,"boneTexture",Ee.boneTexture,b))}F.isBatchedMesh&&(se.setOptional(L,F,"batchingTexture"),se.setValue(L,"batchingTexture",F._matricesTexture,b),se.setOptional(L,F,"batchingIdTexture"),se.setValue(L,"batchingIdTexture",F._indirectTexture,b),se.setOptional(L,F,"batchingColorTexture"),F._colorsTexture!==null&&se.setValue(L,"batchingColorTexture",F._colorsTexture,b));const Fe=O.morphAttributes;if((Fe.position!==void 0||Fe.normal!==void 0||Fe.color!==void 0)&&Rt.update(F,O,ze),(Ce||bt.receiveShadow!==F.receiveShadow)&&(bt.receiveShadow=F.receiveShadow,se.setValue(L,"receiveShadow",F.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(Ue.envMap.value=Mt,Ue.flipEnvMap.value=Mt.isCubeTexture&&Mt.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&I.environment!==null&&(Ue.envMapIntensity.value=I.environmentIntensity),Ce&&(se.setValue(L,"toneMappingExposure",M.toneMappingExposure),bt.needsLights&&Ea(Ue,ri),tt&&k.fog===!0&&rt.refreshFogUniforms(Ue,tt),rt.refreshMaterialUniforms(Ue,k,V,Q,u.state.transmissionRenderTarget[S.id]),Xi.upload(L,Zr(bt),Ue,b)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Xi.upload(L,Zr(bt),Ue,b),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&se.setValue(L,"center",F.center),se.setValue(L,"modelViewMatrix",F.modelViewMatrix),se.setValue(L,"normalMatrix",F.normalMatrix),se.setValue(L,"modelMatrix",F.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){const Ee=k.uniformsGroups;for(let we=0,ji=Ee.length;we<ji;we++){const xn=Ee[we];D.update(xn,ze),D.bind(xn,ze)}}return ze}function Ea(S,I){S.ambientLightColor.needsUpdate=I,S.lightProbe.needsUpdate=I,S.directionalLights.needsUpdate=I,S.directionalLightShadows.needsUpdate=I,S.pointLights.needsUpdate=I,S.pointLightShadows.needsUpdate=I,S.spotLights.needsUpdate=I,S.spotLightShadows.needsUpdate=I,S.rectAreaLights.needsUpdate=I,S.hemisphereLights.needsUpdate=I}function ba(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(S,I,O){dt.get(S.texture).__webglTexture=I,dt.get(S.depthTexture).__webglTexture=O;const k=dt.get(S);k.__hasExternalTextures=!0,k.__autoAllocateDepthBuffer=O===void 0,k.__autoAllocateDepthBuffer||Ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),k.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,I){const O=dt.get(S);O.__webglFramebuffer=I,O.__useDefaultFramebuffer=I===void 0};const Aa=L.createFramebuffer();this.setRenderTarget=function(S,I=0,O=0){P=S,A=I,w=O;let k=!0,F=null,tt=!1,ct=!1;if(S){const Mt=dt.get(S);if(Mt.__useDefaultFramebuffer!==void 0)W.bindFramebuffer(L.FRAMEBUFFER,null),k=!1;else if(Mt.__webglFramebuffer===void 0)b.setupRenderTarget(S);else if(Mt.__hasExternalTextures)b.rebindTextures(S,dt.get(S.texture).__webglTexture,dt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Et=S.depthTexture;if(Mt.__boundDepthTexture!==Et){if(Et!==null&&dt.has(Et)&&(S.width!==Et.image.width||S.height!==Et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");b.setupDepthRenderbuffer(S)}}const Ct=S.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(ct=!0);const Lt=dt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Lt[I])?F=Lt[I][O]:F=Lt[I],tt=!0):S.samples>0&&b.useMultisampledRTT(S)===!1?F=dt.get(S).__webglMultisampledFramebuffer:Array.isArray(Lt)?F=Lt[O]:F=Lt,R.copy(S.viewport),z.copy(S.scissor),B=S.scissorTest}else R.copy(yt).multiplyScalar(V).floor(),z.copy(Nt).multiplyScalar(V).floor(),B=Zt;if(O!==0&&(F=Aa),W.bindFramebuffer(L.FRAMEBUFFER,F)&&k&&W.drawBuffers(S,F),W.viewport(R),W.scissor(z),W.setScissorTest(B),tt){const Mt=dt.get(S.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+I,Mt.__webglTexture,O)}else if(ct){const Mt=dt.get(S.texture),Ct=I;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Mt.__webglTexture,O,Ct)}else if(S!==null&&O!==0){const Mt=dt.get(S.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Mt.__webglTexture,O)}y=-1},this.readRenderTargetPixels=function(S,I,O,k,F,tt,ct){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=dt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ct!==void 0&&(gt=gt[ct]),gt){W.bindFramebuffer(L.FRAMEBUFFER,gt);try{const Mt=S.texture,Ct=Mt.format,Lt=Mt.type;if(!Gt.textureFormatReadable(Ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Gt.textureTypeReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=S.width-k&&O>=0&&O<=S.height-F&&L.readPixels(I,O,k,F,Ut.convert(Ct),Ut.convert(Lt),tt)}finally{const Mt=P!==null?dt.get(P).__webglFramebuffer:null;W.bindFramebuffer(L.FRAMEBUFFER,Mt)}}},this.readRenderTargetPixelsAsync=async function(S,I,O,k,F,tt,ct){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=dt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ct!==void 0&&(gt=gt[ct]),gt){const Mt=S.texture,Ct=Mt.format,Lt=Mt.type;if(!Gt.textureFormatReadable(Ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Gt.textureTypeReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(I>=0&&I<=S.width-k&&O>=0&&O<=S.height-F){W.bindFramebuffer(L.FRAMEBUFFER,gt);const Et=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Et),L.bufferData(L.PIXEL_PACK_BUFFER,tt.byteLength,L.STREAM_READ),L.readPixels(I,O,k,F,Ut.convert(Ct),Ut.convert(Lt),0);const Wt=P!==null?dt.get(P).__webglFramebuffer:null;W.bindFramebuffer(L.FRAMEBUFFER,Wt);const $t=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Ia(L,$t,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Et),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,tt),L.deleteBuffer(Et),L.deleteSync($t),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,I=null,O=0){S.isTexture!==!0&&(qn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),I=arguments[0]||null,S=arguments[1]);const k=Math.pow(2,-O),F=Math.floor(S.image.width*k),tt=Math.floor(S.image.height*k),ct=I!==null?I.x:0,gt=I!==null?I.y:0;b.setTexture2D(S,0),L.copyTexSubImage2D(L.TEXTURE_2D,O,0,0,ct,gt,F,tt),W.unbindTexture()};const wa=L.createFramebuffer(),Ra=L.createFramebuffer();this.copyTextureToTexture=function(S,I,O=null,k=null,F=0,tt=null){S.isTexture!==!0&&(qn("WebGLRenderer: copyTextureToTexture function signature has changed."),k=arguments[0]||null,S=arguments[1],I=arguments[2],tt=arguments[3]||0,O=null),tt===null&&(F!==0?(qn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),tt=F,F=0):tt=0);let ct,gt,Mt,Ct,Lt,Et,Wt,$t,ce;const le=S.isCompressedTexture?S.mipmaps[tt]:S.image;if(O!==null)ct=O.max.x-O.min.x,gt=O.max.y-O.min.y,Mt=O.isBox3?O.max.z-O.min.z:1,Ct=O.min.x,Lt=O.min.y,Et=O.isBox3?O.min.z:0;else{const Fe=Math.pow(2,-F);ct=Math.floor(le.width*Fe),gt=Math.floor(le.height*Fe),S.isDataArrayTexture?Mt=le.depth:S.isData3DTexture?Mt=Math.floor(le.depth*Fe):Mt=1,Ct=0,Lt=0,Et=0}k!==null?(Wt=k.x,$t=k.y,ce=k.z):(Wt=0,$t=0,ce=0);const Yt=Ut.convert(I.format),bt=Ut.convert(I.type);let _e;I.isData3DTexture?(b.setTexture3D(I,0),_e=L.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(b.setTexture2DArray(I,0),_e=L.TEXTURE_2D_ARRAY):(b.setTexture2D(I,0),_e=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,I.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,I.unpackAlignment);const Kt=L.getParameter(L.UNPACK_ROW_LENGTH),ze=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Ln=L.getParameter(L.UNPACK_SKIP_PIXELS),Ce=L.getParameter(L.UNPACK_SKIP_ROWS),ri=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,le.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,le.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ct),L.pixelStorei(L.UNPACK_SKIP_ROWS,Lt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Et);const se=S.isDataArrayTexture||S.isData3DTexture,Ue=I.isDataArrayTexture||I.isData3DTexture;if(S.isDepthTexture){const Fe=dt.get(S),Ee=dt.get(I),we=dt.get(Fe.__renderTarget),ji=dt.get(Ee.__renderTarget);W.bindFramebuffer(L.READ_FRAMEBUFFER,we.__webglFramebuffer),W.bindFramebuffer(L.DRAW_FRAMEBUFFER,ji.__webglFramebuffer);for(let xn=0;xn<Mt;xn++)se&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,dt.get(S).__webglTexture,F,Et+xn),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,dt.get(I).__webglTexture,tt,ce+xn)),L.blitFramebuffer(Ct,Lt,ct,gt,Wt,$t,ct,gt,L.DEPTH_BUFFER_BIT,L.NEAREST);W.bindFramebuffer(L.READ_FRAMEBUFFER,null),W.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(F!==0||S.isRenderTargetTexture||dt.has(S)){const Fe=dt.get(S),Ee=dt.get(I);W.bindFramebuffer(L.READ_FRAMEBUFFER,wa),W.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ra);for(let we=0;we<Mt;we++)se?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Fe.__webglTexture,F,Et+we):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Fe.__webglTexture,F),Ue?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ee.__webglTexture,tt,ce+we):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ee.__webglTexture,tt),F!==0?L.blitFramebuffer(Ct,Lt,ct,gt,Wt,$t,ct,gt,L.COLOR_BUFFER_BIT,L.NEAREST):Ue?L.copyTexSubImage3D(_e,tt,Wt,$t,ce+we,Ct,Lt,ct,gt):L.copyTexSubImage2D(_e,tt,Wt,$t,Ct,Lt,ct,gt);W.bindFramebuffer(L.READ_FRAMEBUFFER,null),W.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Ue?S.isDataTexture||S.isData3DTexture?L.texSubImage3D(_e,tt,Wt,$t,ce,ct,gt,Mt,Yt,bt,le.data):I.isCompressedArrayTexture?L.compressedTexSubImage3D(_e,tt,Wt,$t,ce,ct,gt,Mt,Yt,le.data):L.texSubImage3D(_e,tt,Wt,$t,ce,ct,gt,Mt,Yt,bt,le):S.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,tt,Wt,$t,ct,gt,Yt,bt,le.data):S.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,tt,Wt,$t,le.width,le.height,Yt,le.data):L.texSubImage2D(L.TEXTURE_2D,tt,Wt,$t,ct,gt,Yt,bt,le);L.pixelStorei(L.UNPACK_ROW_LENGTH,Kt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ze),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ln),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ce),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ri),tt===0&&I.generateMipmaps&&L.generateMipmap(_e),W.unbindTexture()},this.copyTextureToTexture3D=function(S,I,O=null,k=null,F=0){return S.isTexture!==!0&&(qn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),O=arguments[0]||null,k=arguments[1]||null,S=arguments[2],I=arguments[3],F=arguments[4]||0),qn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,I,O,k,F)},this.initRenderTarget=function(S){dt.get(S).__webglFramebuffer===void 0&&b.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?b.setTextureCube(S,0):S.isData3DTexture?b.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?b.setTexture2DArray(S,0):b.setTexture2D(S,0),W.unbindTexture()},this.resetState=function(){A=0,w=0,P=null,W.reset(),ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=qt._getUnpackColorSpace()}}const ed={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ii{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const nd=new Gr(-1,1,1,-1,0,1);class id extends Ae{constructor(){super(),this.setAttribute("position",new ve([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ve([0,2,0,0,2,0],2))}}const rd=new id;class Hr{constructor(t){this._mesh=new ae(rd,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,nd)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class sd extends ii{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof de?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Br.clone(t.uniforms),this.material=new de({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Hr(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Zs extends ii{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class ad extends ii{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class od{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new Bt);this._width=n.width,this._height=n.height,e=new an(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:1016}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new sd(ed),this.copyPass.material.blending=0,this.clock=new _o}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,s=this.passes.length;i<s;i++){const a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Zs!==void 0&&(a instanceof Zs?n=!0:a instanceof ad&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Bt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const ld={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class cd extends ii{constructor(){super();const t=ld;this.uniforms=Br.clone(t.uniforms),this.material=new lo({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Hr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},qt.getTransfer(this._outputColorSpace)===Jt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===7&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class hd extends ii{constructor(t,e,n=null,i=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new it}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=i}}class ud{constructor(){G(this,"ctx",null);G(this,"masterGain",null);G(this,"compressor",null);G(this,"reverbSend",null);G(this,"softClipCurve",null);G(this,"whiteNoiseBuffer",null);G(this,"brownNoiseBuffer",null);G(this,"crackleBuffer",null);G(this,"ambientStarted",!1);G(this,"enabled",!0);G(this,"volume",.65);G(this,"listenerPos",new U);G(this,"forwardVec",new U);G(this,"upVec",new U)}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=new t;this.ctx=e;const n=e.createDynamicsCompressor();n.threshold.value=-10,n.knee.value=14,n.ratio.value=5.5,n.attack.value=.004,n.release.value=.22;const i=e.createGain();i.gain.value=this.enabled?this.volume:0,n.connect(i),i.connect(e.destination),this.compressor=n,this.masterGain=i;const s=e.createGain();s.gain.value=1;const a=e.createConvolver();a.buffer=this.createMountainValleyIR(e,3.2);const o=e.createGain();o.gain.value=.58,s.connect(a),a.connect(o),o.connect(n),this.reverbSend=s,this.whiteNoiseBuffer=this.createWhiteNoiseBuffer(e,2.8),this.brownNoiseBuffer=this.createBrownNoiseBuffer(e,3),this.crackleBuffer=this.createCrackleSnapBuffer(e,.08),this.softClipCurve=this.createSoftClipCurve(512,2.4),this.startNightAmbience(e,n)}this.ctx.state==="suspended"&&this.ctx.resume()}isEnabled(){return this.enabled}setEnabled(t){this.enabled=t,t&&this.unlock(),this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(t?this.volume:0,this.ctx.currentTime,.04)}setVolume(t){this.volume=Math.max(0,Math.min(1,t)),this.masterGain&&this.ctx&&this.enabled&&this.masterGain.gain.setTargetAtTime(this.volume,this.ctx.currentTime,.04)}updateListener(t){var i,s;if(this.listenerPos.copy(t.position),!this.ctx||this.ctx.state!=="running")return;const e=this.ctx.listener;t.getWorldDirection(this.forwardVec),this.upVec.set(0,1,0).applyQuaternion(t.quaternion);const n=this.ctx.currentTime;if(e.positionX)e.positionX.setValueAtTime(t.position.x,n),e.positionY.setValueAtTime(t.position.y,n),e.positionZ.setValueAtTime(t.position.z,n),e.forwardX.setValueAtTime(this.forwardVec.x,n),e.forwardY.setValueAtTime(this.forwardVec.y,n),e.forwardZ.setValueAtTime(this.forwardVec.z,n),e.upX.setValueAtTime(this.upVec.x,n),e.upY.setValueAtTime(this.upVec.y,n),e.upZ.setValueAtTime(this.upVec.z,n);else{const a=e;(i=a.setPosition)==null||i.call(a,t.position.x,t.position.y,t.position.z),(s=a.setOrientation)==null||s.call(a,this.forwardVec.x,this.forwardVec.y,this.forwardVec.z,this.upVec.x,this.upVec.y,this.upVec.z)}}playLaunch(t,e=1,n=!1){if(!this.enabled||!this.ctx||!this.compressor||!this.reverbSend||!this.whiteNoiseBuffer||!this.brownNoiseBuffer||this.ctx.state!=="running")return;const i=this.ctx,s=t.distanceTo(this.listenerPos),a=Math.min(.55,s/343*.62),o=i.currentTime+a,l=this.createPanner(t),h=i.createBiquadFilter();h.type="lowpass",h.frequency.setValueAtTime(this.airCutoffForDistance(s),o),l.connect(h),h.connect(this.compressor);const c=i.createGain();c.gain.value=.22,h.connect(c),c.connect(this.reverbSend);const d=i.createBufferSource();d.buffer=this.brownNoiseBuffer;const f=i.createBiquadFilter();f.type="bandpass";const m=n?215+Math.random()*45:155+Math.random()*38;f.frequency.setValueAtTime(m,o),f.frequency.exponentialRampToValueAtTime(m*.62,o+.14),f.Q.value=3.8;const g=i.createGain();g.gain.setValueAtTime(1e-4,o),g.gain.linearRampToValueAtTime(.52*e,o+.006),g.gain.exponentialRampToValueAtTime(1e-4,o+.17),d.connect(f),f.connect(g),g.connect(l),d.start(o,Math.random()*1.4,.2);const _=i.createOscillator();_.type="triangle",_.frequency.setValueAtTime(n?115:86+Math.random()*16,o),_.frequency.exponentialRampToValueAtTime(36,o+.09);const p=i.createBiquadFilter();p.type="lowpass",p.frequency.value=140;const u=i.createGain();u.gain.setValueAtTime(1e-4,o),u.gain.linearRampToValueAtTime(.22*e,o+.005),u.gain.exponentialRampToValueAtTime(1e-4,o+.11),_.connect(p),p.connect(u),u.connect(l),_.start(o),_.stop(o+.12);const T=i.createBufferSource();T.buffer=this.whiteNoiseBuffer;const E=i.createBiquadFilter();E.type="bandpass",E.frequency.setValueAtTime(n?2400:1750,o),E.frequency.exponentialRampToValueAtTime(n?1200:950,o+(n?.85:.65)),E.Q.value=.85;const M=i.createGain(),C=n?.92:.68;M.gain.setValueAtTime(1e-4,o),M.gain.linearRampToValueAtTime((n?.16:.095)*e,o+.025),M.gain.exponentialRampToValueAtTime(1e-4,o+C),T.connect(E),E.connect(M),M.connect(l),T.start(o,Math.random()*1.2,C+.04)}playMineEruption(t,e=1,n=!1){if(!this.enabled||!this.ctx||!this.compressor||!this.reverbSend||!this.whiteNoiseBuffer||!this.brownNoiseBuffer||!this.crackleBuffer||!this.softClipCurve||this.ctx.state!=="running")return;const i=this.ctx,s=t.distanceTo(this.listenerPos),a=Math.min(.65,s/343*.62),o=i.currentTime+a,l=this.createPanner(t),h=i.createBiquadFilter();h.type="lowpass",h.frequency.setValueAtTime(this.airCutoffForDistance(s),o),l.connect(h),h.connect(this.compressor);const c=i.createGain();c.gain.value=.56,h.connect(c),c.connect(this.reverbSend);const d=i.createBufferSource();d.buffer=this.brownNoiseBuffer;const f=i.createBiquadFilter();f.type="lowpass",f.frequency.setValueAtTime(620+Math.random()*140,o),f.frequency.exponentialRampToValueAtTime(95,o+.42),f.Q.value=1.2;const m=i.createWaveShaper();m.curve=this.softClipCurve;const g=i.createGain();g.gain.setValueAtTime(1e-4,o),g.gain.linearRampToValueAtTime(.72*e,o+.005),g.gain.exponentialRampToValueAtTime(1e-4,o+.48),d.connect(f),f.connect(m),m.connect(g),g.connect(l),d.start(o,Math.random()*1.4,.52);const _=i.createBufferSource();_.buffer=this.whiteNoiseBuffer;const p=i.createBiquadFilter();p.type="bandpass",p.frequency.setValueAtTime(650,o),p.frequency.exponentialRampToValueAtTime(2600,o+.14),p.frequency.exponentialRampToValueAtTime(1150,o+.95),p.Q.value=.72;const u=i.createGain();if(u.gain.setValueAtTime(1e-4,o),u.gain.linearRampToValueAtTime(.32*e,o+.03),u.gain.exponentialRampToValueAtTime(1e-4,o+1.05),_.connect(p),p.connect(u),u.connect(l),_.start(o,Math.random()*1,1.1),n){const T=16+Math.floor(Math.random()*8);for(let E=0;E<T;E++){const M=o+.48+Math.random()*.65,C=i.createBufferSource();C.buffer=this.crackleBuffer,C.playbackRate.value=.8+Math.random()*.85;const A=i.createBiquadFilter();A.type="bandpass",A.frequency.setValueAtTime(2400+Math.random()*3800,M),A.Q.value=1.8;const w=i.createGain(),P=.015+Math.random()*.025;w.gain.setValueAtTime(1e-4,M),w.gain.linearRampToValueAtTime((.12+Math.random()*.16)*e,M+.002),w.gain.exponentialRampToValueAtTime(1e-4,M+P),C.connect(A),A.connect(w),w.connect(l),C.start(M,Math.random()*.02,P+.01)}}}playBurst(t,e=1,n="heavy"){if(!this.enabled||!this.ctx||!this.compressor||!this.reverbSend||!this.whiteNoiseBuffer||!this.brownNoiseBuffer||!this.crackleBuffer||!this.softClipCurve||this.ctx.state!=="running")return;const i=this.ctx,s=t.distanceTo(this.listenerPos),a=Math.min(.75,s/343*.62),o=i.currentTime+a,l=this.createPanner(t),h=i.createBiquadFilter();h.type="lowpass",h.frequency.setValueAtTime(this.airCutoffForDistance(s),o),l.connect(h),h.connect(this.compressor);const c=i.createGain(),d=n==="finale"?.92:n==="willow"?.85:n==="heavy"?.78:.65;c.gain.value=d*Math.min(1.25,.75+s*.003),h.connect(c),c.connect(this.reverbSend);const f=i.createBufferSource();f.buffer=this.whiteNoiseBuffer;const m=i.createBiquadFilter();m.type="bandpass";const g=n==="crisp"||n==="crackle"?1900+Math.random()*650:1250+Math.random()*450;m.frequency.setValueAtTime(g,o),m.frequency.exponentialRampToValueAtTime(220,o+.09),m.Q.value=.65;const _=i.createWaveShaper();_.curve=this.softClipCurve;const p=i.createGain(),u=(n==="willow"?.52:.78)*e;p.gain.setValueAtTime(1e-4,o),p.gain.linearRampToValueAtTime(u,o+.002),p.gain.exponentialRampToValueAtTime(u*.24,o+.024),p.gain.exponentialRampToValueAtTime(1e-4,o+.14),f.connect(m),m.connect(_),_.connect(p),p.connect(l),f.start(o,Math.random()*1.4,.16);const T=i.createBufferSource();T.buffer=this.brownNoiseBuffer;const E=i.createBiquadFilter();E.type="lowpass",E.frequency.setValueAtTime(n==="finale"?680:520+Math.random()*160,o),E.frequency.exponentialRampToValueAtTime(72,o+.85),E.Q.value=.85;const M=i.createGain(),C=(n==="crisp"?.58:.82)*e;M.gain.setValueAtTime(1e-4,o),M.gain.linearRampToValueAtTime(C,o+.009),M.gain.exponentialRampToValueAtTime(C*.35,o+.18),M.gain.exponentialRampToValueAtTime(1e-4,o+1.05),T.connect(E),E.connect(M),M.connect(l),T.start(o,Math.random()*1.4,1.1);const A=i.createOscillator();A.type="sine",A.frequency.setValueAtTime(56+Math.random()*14,o),A.frequency.exponentialRampToValueAtTime(22,o+.24);const w=i.createGain();if(w.gain.setValueAtTime(1e-4,o),w.gain.linearRampToValueAtTime(.24*e,o+.008),w.gain.exponentialRampToValueAtTime(1e-4,o+.3),A.connect(w),w.connect(l),A.start(o),A.stop(o+.32),n==="crackle"||n==="finale"){const P=n==="finale"?28:22+Math.floor(Math.random()*10);for(let y=0;y<P;y++){const x=.28+Math.pow(Math.random(),1.15)*.95,R=o+x,z=i.createBufferSource();z.buffer=this.crackleBuffer,z.playbackRate.value=.72+Math.random()*.95;const B=i.createBiquadFilter();B.type="bandpass",B.frequency.setValueAtTime(1900+Math.random()*4200,R),B.Q.value=1.6+Math.random()*1.8;const X=i.createGain(),Z=(.14+Math.random()*.22)*e,q=.014+Math.random()*.032;X.gain.setValueAtTime(1e-4,R),X.gain.linearRampToValueAtTime(Z,R+.0018),X.gain.exponentialRampToValueAtTime(1e-4,R+q),z.connect(B),B.connect(X),X.connect(l),z.start(R,Math.random()*.02,q+.01)}}if(n==="willow"||n==="finale"){const P=i.createBufferSource();P.buffer=this.whiteNoiseBuffer;const y=i.createBiquadFilter();y.type="bandpass",y.frequency.setValueAtTime(4200,o+.22),y.frequency.exponentialRampToValueAtTime(2400,o+2.2),y.Q.value=1.1;const x=i.createGain();x.gain.setValueAtTime(1e-4,o+.18),x.gain.linearRampToValueAtTime(.075*e,o+.45),x.gain.exponentialRampToValueAtTime(1e-4,o+2.35),P.connect(y),y.connect(x),x.connect(l),P.start(o+.18,Math.random()*.5,2.25)}}airCutoffForDistance(t){return Math.max(950,Math.min(9200,9200*Math.exp(-t/165)))}createPanner(t){var n;const e=this.ctx.createPanner();if(e.panningModel="HRTF",e.distanceModel="inverse",e.refDistance=42,e.maxDistance=420,e.rolloffFactor=.72,e.positionX)e.positionX.value=t.x,e.positionY.value=t.y,e.positionZ.value=t.z;else{const i=e;(n=i.setPosition)==null||n.call(i,t.x,t.y,t.z)}return e}startNightAmbience(t,e){if(this.ambientStarted||!this.brownNoiseBuffer)return;this.ambientStarted=!0;const n=t.createBufferSource();n.buffer=this.brownNoiseBuffer,n.loop=!0;const i=t.createBiquadFilter();i.type="lowpass",i.frequency.value=320;const s=t.createGain();s.gain.value=.022;const a=t.createOscillator();a.frequency.value=.09;const o=t.createGain();o.gain.value=.01,a.connect(o),o.connect(s.gain),n.connect(i),i.connect(s),s.connect(e),n.start(),a.start()}createMountainValleyIR(t,e){const n=t.sampleRate,i=Math.floor(n*e),s=t.createBuffer(2,i,n),a=[[.055,.34,.28],[.098,.24,.32],[.148,.28,.22],[.215,.22,.26],[.295,.19,.17],[.39,.14,.18]];for(let o=0;o<2;o++){const l=s.getChannelData(o);let h=0;for(let c=0;c<i;c++){const d=c/n,f=d/e,m=Math.min(1,d/.11),g=Math.pow(1-f,2.35)*Math.exp(-d*.95),_=.012+.18*Math.pow(1-f,2.6),p=Math.random()*2-1;h+=_*(p-h),l[c]=h*m*g*.85}for(const[c,d,f]of a){const m=Math.floor(c*n),g=o===0?d:f,_=Math.floor(.018*n);for(let p=0;p<_;p++){const u=m+p;if(u>=i)break;const T=Math.sin(p/_*Math.PI);l[u]+=(Math.random()*2-1)*g*T*.35}}}return s}createWhiteNoiseBuffer(t,e){const n=Math.floor(t.sampleRate*e),i=t.createBuffer(1,n,t.sampleRate),s=i.getChannelData(0);for(let a=0;a<n;a++)s[a]=Math.random()*2-1;return i}createBrownNoiseBuffer(t,e){const n=Math.floor(t.sampleRate*e),i=t.createBuffer(1,n,t.sampleRate),s=i.getChannelData(0);let a=0,o=0,l=0;for(let h=0;h<n;h++){const c=Math.random()*2-1;a=(a+.045*c)/1.045,o=.992*o+c*.08,l=.96*l+c*.14,s[h]=Math.max(-1,Math.min(1,a*2.6+(o+l)*.55+c*.09))}return i}createCrackleSnapBuffer(t,e){const n=Math.floor(t.sampleRate*e),i=t.createBuffer(1,n,t.sampleRate),s=i.getChannelData(0);for(let a=0;a<n;a++){const o=a/n,l=Math.pow(1-o,3.2),h=a<12?Math.random()>.35?1:-1:Math.random()*2-1;s[a]=h*l}return i}createSoftClipCurve(t,e){const n=new Float32Array(new ArrayBuffer(t*4));for(let i=0;i<t;i++){const s=i*2/(t-1)-1;n[i]=Math.tanh(s*e)}return n}}const pn=[{id:0,title:"Act I — Midnight Awakening",subtitle:"Golden comet sweeps, opening lake starmine & twin chrysanthemums",startTime:0},{id:1,title:"Act II — Alpine Symphony",subtitle:"Rainbow fan starmine, synchronized 5-barge volleys & Saturn rings",startTime:42},{id:2,title:"Act III — Golden Cascade",subtitle:"Towering kamuro willows, crackle canopies & floating hearts",startTime:94},{id:3,title:"Act IV — Grand Finale 2027",subtitle:"Wide starmine lake curtain & Happy New Year 2027 sky formation",startTime:142}],Cn=192;function dd(){const r=[],t=(i,s)=>{r.push({time:i,request:s})};for(let i=0;i<5;i++)t(.6+i*.35,{bargeIndex:i,kind:"comet",palette:"champagne",targetHeight:38+(i===2?8:i%2===1?4:0),spreadX:(i-2)*5,scale:1.05});t(2.8,{bargeIndex:2,kind:"chrysanthemum",palette:"champagne",targetHeight:56,scale:1.18}),t(5.6,{bargeIndex:1,kind:"peony",palette:"sapphire",targetHeight:48,spreadX:-6,scale:1}),t(5.6,{bargeIndex:3,kind:"peony",palette:"sapphire",targetHeight:48,spreadX:6,scale:1}),t(7.4,{bargeIndex:1,kind:"mine",palette:"champagne",targetHeight:26,spreadX:-7,scale:.92}),t(7.65,{bargeIndex:2,kind:"mine",palette:"sapphire",targetHeight:28,spreadX:0,scale:1,mineCrackle:!0}),t(7.9,{bargeIndex:3,kind:"mine",palette:"champagne",targetHeight:26,spreadX:7,scale:.92});for(let i=0;i<5;i++)t(9.2+i*.3,{bargeIndex:4-i,kind:"comet",palette:"silver",targetHeight:36+i*2,spreadX:(2-i)*4,scale:1});t(11.6,{bargeIndex:0,kind:"palm",palette:"champagne",targetHeight:46,spreadX:-12,scale:1.05}),t(12,{bargeIndex:2,kind:"palm",palette:"goldWillow",targetHeight:58,scale:1.15}),t(12.4,{bargeIndex:4,kind:"palm",palette:"champagne",targetHeight:46,spreadX:12,scale:1.05}),t(16.5,{bargeIndex:1,kind:"chrysanthemum",palette:"ruby",targetHeight:52,spreadX:-5,scale:1.05}),t(18,{bargeIndex:3,kind:"chrysanthemum",palette:"sapphire",targetHeight:54,spreadX:5,scale:1.05}),t(19.6,{bargeIndex:2,kind:"ring",palette:"champagne",targetHeight:60,scale:1.18}),t(24,{bargeIndex:0,kind:"ring",palette:"aurora",targetHeight:48,spreadX:-10,scale:1}),t(24,{bargeIndex:4,kind:"ring",palette:"aurora",targetHeight:48,spreadX:10,scale:1}),t(25.2,{bargeIndex:2,kind:"willow",palette:"goldWillow",targetHeight:62,scale:1.2}),t(30.2,{bargeIndex:1,kind:"crackle",palette:"silver",targetHeight:50,spreadX:-6,scale:1}),t(31,{bargeIndex:3,kind:"crackle",palette:"silver",targetHeight:50,spreadX:6,scale:1});for(let i=0;i<5;i++)t(33.2+i*.24,{bargeIndex:i,kind:"mine",palette:i%2===0?"champagne":"sapphire",targetHeight:28,spreadX:(i-2)*8,scale:.95,mineCrackle:i===2});t(35,{bargeIndex:0,kind:"peony",palette:"emerald",targetHeight:44,spreadX:-10,scale:.95}),t(35.3,{bargeIndex:1,kind:"peony",palette:"sapphire",targetHeight:50,spreadX:-4,scale:1}),t(35.6,{bargeIndex:2,kind:"chrysanthemum",palette:"champagne",targetHeight:60,scale:1.22}),t(35.9,{bargeIndex:3,kind:"peony",palette:"sapphire",targetHeight:50,spreadX:4,scale:1}),t(36.2,{bargeIndex:4,kind:"peony",palette:"emerald",targetHeight:44,spreadX:10,scale:.95}),t(36.4,{bargeIndex:1,kind:"mine",palette:"goldWillow",targetHeight:26,spreadX:-6,scale:1.05,mineCrackle:!0}),t(36.4,{bargeIndex:3,kind:"mine",palette:"goldWillow",targetHeight:26,spreadX:6,scale:1.05,mineCrackle:!0});for(let i=0;i<5;i++)t(42.5,{bargeIndex:i,kind:"comet",palette:i%2===0?"sapphire":"aurora",targetHeight:40+(2-Math.abs(i-2))*5,spreadX:(i-2)*14,scale:1.1});const e=["sapphire","emerald","ruby","aurora","sunset"];for(let i=0;i<5;i++)t(45.2+i*.55,{bargeIndex:i,kind:"peony",palette:e[i],targetHeight:48+i%2*8,spreadX:(i-2)*5,scale:1.05});t(51.4,{bargeIndex:1,kind:"ring",palette:"sapphire",targetHeight:54,spreadX:-8,scale:1.15}),t(51.4,{bargeIndex:3,kind:"ring",palette:"ruby",targetHeight:54,spreadX:8,scale:1.15}),t(53,{bargeIndex:2,kind:"ring",palette:"champagne",targetHeight:64,scale:1.25});for(let i=0;i<5;i++)t(57.5+i*.25,{bargeIndex:i,kind:"comet",palette:"emerald",targetHeight:40,spreadX:8,scale:.95});for(let i=0;i<5;i++)t(59.2+i*.25,{bargeIndex:4-i,kind:"comet",palette:"aurora",targetHeight:42,spreadX:-8,scale:.95});t(61.5,{bargeIndex:0,kind:"chrysanthemum",palette:"emerald",targetHeight:52,spreadX:-8,scale:1.1}),t(61.5,{bargeIndex:4,kind:"chrysanthemum",palette:"aurora",targetHeight:52,spreadX:8,scale:1.1}),t(63.2,{bargeIndex:2,kind:"crackle",palette:"silver",targetHeight:60,scale:1.18}),t(66.4,{bargeIndex:2,kind:"mine",palette:"ruby",targetHeight:28,spreadX:0,scale:1.05}),t(66.85,{bargeIndex:1,kind:"mine",palette:"sunset",targetHeight:28,spreadX:-8,scale:1}),t(66.85,{bargeIndex:3,kind:"mine",palette:"sunset",targetHeight:28,spreadX:8,scale:1}),t(67.3,{bargeIndex:0,kind:"mine",palette:"emerald",targetHeight:28,spreadX:-14,scale:1.05,mineCrackle:!0}),t(67.3,{bargeIndex:4,kind:"mine",palette:"sapphire",targetHeight:28,spreadX:14,scale:1.05,mineCrackle:!0}),t(68,{bargeIndex:2,kind:"peony",palette:"ruby",targetHeight:58,scale:1.15}),t(68.9,{bargeIndex:1,kind:"peony",palette:"sunset",targetHeight:52,spreadX:-5,scale:1.05}),t(68.9,{bargeIndex:3,kind:"peony",palette:"sunset",targetHeight:52,spreadX:5,scale:1.05}),t(69.8,{bargeIndex:0,kind:"palm",palette:"champagne",targetHeight:46,spreadX:-12,scale:1.05}),t(69.8,{bargeIndex:4,kind:"palm",palette:"champagne",targetHeight:46,spreadX:12,scale:1.05});for(let i=0;i<5;i++)t(70.5+i*.14,{bargeIndex:i,kind:"mine",palette:e[i],targetHeight:28,spreadX:(i-2)*10,scale:.95,mineCrackle:i%2===0});t(75.5,{bargeIndex:1,kind:"peony",palette:"aurora",targetHeight:42,spreadX:-6,scale:.95}),t(75.5,{bargeIndex:1,kind:"chrysanthemum",palette:"sapphire",targetHeight:62,spreadX:-10,scale:1.15}),t(77.6,{bargeIndex:3,kind:"peony",palette:"ruby",targetHeight:42,spreadX:6,scale:.95}),t(77.6,{bargeIndex:3,kind:"chrysanthemum",palette:"sunset",targetHeight:62,spreadX:10,scale:1.15});for(let i=0;i<5;i++)t(83.2+Math.abs(i-2)*.25,{bargeIndex:i,kind:i===2?"chrysanthemum":"peony",palette:e[(i+2)%e.length],targetHeight:46+(2-Math.abs(i-2))*7,spreadX:(i-2)*8,scale:i===2?1.25:1.05});t(87.2,{bargeIndex:2,kind:"crackle",palette:"champagne",targetHeight:64,scale:1.25}),t(94.8,{bargeIndex:1,kind:"willow",palette:"goldWillow",targetHeight:58,spreadX:-10,scale:1.15}),t(95.6,{bargeIndex:3,kind:"willow",palette:"goldWillow",targetHeight:58,spreadX:10,scale:1.15}),t(96.8,{bargeIndex:2,kind:"willow",palette:"champagne",targetHeight:68,scale:1.32}),t(103.5,{bargeIndex:1,kind:"heart",palette:"ruby",targetHeight:52,spreadX:-12,scale:1.05}),t(104.2,{bargeIndex:3,kind:"heart",palette:"ruby",targetHeight:52,spreadX:12,scale:1.05}),t(105.6,{bargeIndex:2,kind:"heart",palette:"champagne",targetHeight:62,scale:1.2}),t(111.5,{bargeIndex:0,kind:"willow",palette:"silver",targetHeight:56,spreadX:-10,scale:1.15}),t(111.5,{bargeIndex:4,kind:"willow",palette:"silver",targetHeight:56,spreadX:10,scale:1.15}),t(113,{bargeIndex:1,kind:"crackle",palette:"sapphire",targetHeight:48,spreadX:-4,scale:1.05}),t(113.6,{bargeIndex:3,kind:"crackle",palette:"aurora",targetHeight:48,spreadX:4,scale:1.05});for(let i=0;i<5;i++)t(119.5+i*.45,{bargeIndex:i,kind:"palm",palette:i%2===0?"goldWillow":"sunset",targetHeight:48+(2-Math.abs(i-2))*6,spreadX:(i-2)*7,scale:1.08});t(126.8,{bargeIndex:0,kind:"willow",palette:"goldWillow",targetHeight:54,spreadX:-14,scale:1.15}),t(127.6,{bargeIndex:2,kind:"willow",palette:"goldWillow",targetHeight:66,scale:1.28}),t(128.4,{bargeIndex:4,kind:"willow",palette:"goldWillow",targetHeight:54,spreadX:14,scale:1.15}),t(134.5,{bargeIndex:1,kind:"crackle",palette:"champagne",targetHeight:52,scale:1.1}),t(135.2,{bargeIndex:3,kind:"crackle",palette:"champagne",targetHeight:52,scale:1.1}),t(136,{bargeIndex:2,kind:"crackle",palette:"silver",targetHeight:64,scale:1.25});for(let i=0;i<2;i++)for(let s=0;s<5;s++)t(142.4+i*2.2+s*.18,{bargeIndex:i%2===0?s:4-s,kind:"comet",palette:i===0?"champagne":"sapphire",targetHeight:42+s*2,spreadX:(s-2)*10,scale:1.12});for(let i=0;i<5;i++)t(145.6+Math.abs(i-2)*.18,{bargeIndex:i,kind:"mine",palette:i===2?"champagne":i%2===1?"ruby":"sapphire",targetHeight:30,spreadX:(i-2)*11,scale:1.05,mineCrackle:i===2});const n=["champagne","ruby","sapphire","emerald","aurora","sunset","goldWillow"];for(let i=0;i<5;i++)t(147.2+i*.22,{bargeIndex:i,kind:i%2===0?"chrysanthemum":"peony",palette:n[i],targetHeight:48+i%2*9,spreadX:(i-2)*7,scale:1.12});t(152,{bargeIndex:0,kind:"ring",palette:"sapphire",targetHeight:54,spreadX:-12,scale:1.15}),t(152,{bargeIndex:4,kind:"ring",palette:"ruby",targetHeight:54,spreadX:12,scale:1.15}),t(152.6,{bargeIndex:1,kind:"crackle",palette:"champagne",targetHeight:60,spreadX:-6,scale:1.2}),t(152.6,{bargeIndex:3,kind:"crackle",palette:"champagne",targetHeight:60,spreadX:6,scale:1.2}),t(153.2,{bargeIndex:2,kind:"chrysanthemum",palette:"aurora",targetHeight:68,scale:1.3});for(let i=0;i<10;i++){const s=i%5;t(157.4+i*.42,{bargeIndex:s,kind:i%3===0?"willow":i%3===1?"chrysanthemum":"crackle",palette:n[i%n.length],targetHeight:48+i%4*6,spreadX:(s-2)*6+(i%2===0?-4:4),scale:1.12})}for(let i=0;i<5;i++)t(162.8+i*.2,{bargeIndex:i,kind:"mine",palette:i%2===0?"goldWillow":"champagne",targetHeight:30,spreadX:(i-2)*11,scale:1.08,mineCrackle:!0});t(164.6,{bargeIndex:0,kind:"willow",palette:"goldWillow",targetHeight:52,spreadX:-16,scale:1.22}),t(164.6,{bargeIndex:4,kind:"willow",palette:"goldWillow",targetHeight:52,spreadX:16,scale:1.22}),t(165.4,{bargeIndex:2,kind:"text2027",palette:"champagne",targetHeight:64,scale:1.2});for(let i=0;i<5;i++)t(166.8,{bargeIndex:i,kind:"comet",palette:"champagne",targetHeight:34,spreadX:(i-2)*14,scale:1.1});for(let i=0;i<5;i++)t(167.4+(4-i)*.16,{bargeIndex:4-i,kind:"mine",palette:i%2===0?"sapphire":"champagne",targetHeight:30,spreadX:(2-i)*12,scale:1.05,mineCrackle:i===2});for(let i=0;i<5;i++)t(171.2+i*.16,{bargeIndex:i,kind:i===2?"willow":"chrysanthemum",palette:i===2?"goldWillow":n[(i+1)%n.length],targetHeight:54+(2-Math.abs(i-2))*7,spreadX:(i-2)*9,scale:1.22});for(let i=0;i<5;i++)t(174.2,{bargeIndex:i,kind:"mine",palette:i===2?"silver":"goldWillow",targetHeight:32,spreadX:(i-2)*13,scale:1.18,mineCrackle:!0});return t(174.5,{bargeIndex:1,kind:"willow",palette:"goldWillow",targetHeight:62,spreadX:-12,scale:1.3}),t(174.5,{bargeIndex:3,kind:"willow",palette:"goldWillow",targetHeight:62,spreadX:12,scale:1.3}),t(175.2,{bargeIndex:0,kind:"crackle",palette:"silver",targetHeight:52,spreadX:-14,scale:1.18}),t(175.2,{bargeIndex:4,kind:"crackle",palette:"silver",targetHeight:52,spreadX:14,scale:1.18}),t(175.6,{bargeIndex:2,kind:"willow",palette:"champagne",targetHeight:72,scale:1.42}),t(178.4,{bargeIndex:1,kind:"crackle",palette:"champagne",targetHeight:56,spreadX:-7,scale:1.2}),t(178.4,{bargeIndex:2,kind:"crackle",palette:"silver",targetHeight:66,scale:1.3}),t(178.4,{bargeIndex:3,kind:"crackle",palette:"champagne",targetHeight:56,spreadX:7,scale:1.2}),r.sort((i,s)=>i.time-s.time),r}class fd{constructor(t){G(this,"manager");G(this,"cues");G(this,"time",0);G(this,"nextCueIndex",0);G(this,"playing",!0);this.manager=t,this.cues=dd()}isPlaying(){return this.playing}setPlaying(t){this.playing=t}togglePlaying(){return this.playing=!this.playing,this.playing}getTime(){return this.time}getCurrentAct(){let t=pn[0];for(const e of pn)this.time>=e.startTime&&(t=e);return t}seekTo(t,e=!0){const n=Math.max(0,Math.min(Cn-.1,t));for(e&&this.manager.clear(),this.time=n,this.nextCueIndex=0;this.nextCueIndex<this.cues.length&&this.cues[this.nextCueIndex].time<n;)this.nextCueIndex++}jumpToAct(t){const e=pn.find(n=>n.id===t)??pn[0];this.seekTo(e.startTime,!0),this.playing=!0}restart(){this.seekTo(0,!0),this.playing=!0}update(t){if(this.playing){for(this.time+=Math.min(t,.08);this.nextCueIndex<this.cues.length&&this.cues[this.nextCueIndex].time<=this.time;)this.manager.launch(this.cues[this.nextCueIndex].request),this.nextCueIndex++;this.time>=Cn&&(this.time=0,this.nextCueIndex=0)}}}function pd(r,t,e=1337){let n=r*374761393+t*668265263+e*1442695041|0;return n=(n^n>>13)*1274126177|0,n=n^n>>16,(n>>>0)/4294967295}function nn(r,t,e){const n=Math.max(0,Math.min(1,(e-r)/(t-r)));return n*n*(3-2*n)}function Zn(r,t,e){return r+(t-r)*e}function md(r,t,e){return Math.max(t,Math.min(e,r))}function js(r){return r*r*r*(r*(r*6-15)+10)}function Sa(r,t,e=2027){const n=Math.floor(r),i=Math.floor(t),s=r-n,a=t-i,o=js(s),l=js(a),h=(p,u,T,E)=>{const M=pd(p,u,e)*Math.PI*2;return Math.cos(M)*T+Math.sin(M)*E},c=h(n,i,s,a),d=h(n+1,i,s-1,a),f=h(n,i+1,s,a-1),m=h(n+1,i+1,s-1,a-1),g=Zn(c,d,o),_=Zn(f,m,o);return Zn(g,_,l)*1.414}function mn(r,t,e=4,n=2.05,i=.5,s=2027){let a=0,o=.5,l=1,h=0;for(let c=0;c<e;c++)a+=o*Sa(r*l,t*l,s+c*97),h+=o,l*=n,o*=i;return a/h}function gd(r,t,e=4,n=2.1,i=.52,s=9001){let a=0,o=.5,l=1,h=0;for(let c=0;c<e;c++){const d=1-Math.abs(Sa(r*l,t*l,s+c*131));a+=o*d*d,h+=o,l*=n,o*=i}return a/h}function Wr(r){let t=r>>>0;return()=>{t+=1831565813;let e=Math.imul(t^t>>>15,1|t);return e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}}const mi=0,Js=460,Fr=152,Xt={xCenter:0,halfWidth:2.9,zStart:47,zEnd:17,deckY:1.75},fn=[{id:"pier",name:"Lakeside Pier",x:0,z:24,lookTarget:[0,34,-38]},{id:"shore",name:"West Cove",x:-56,z:34,lookTarget:[2,34,-36]},{id:"ridge",name:"Pine Ridge",x:68,z:48,lookTarget:[-2,36,-34]},{id:"summit",name:"Summit Bluff",x:-74,z:84,lookTarget:[0,34,-32]},{id:"north",name:"North Shore",x:16,z:-94,lookTarget:[0,34,-22]},{id:"east",name:"East Meadow",x:82,z:-16,lookTarget:[-4,34,-36]}];function rn(r,t){const e=r/72,n=(t+24)/56,i=Math.atan2(n,e),s=.11*mn(Math.cos(i)*1.4,Math.sin(i)*1.4,3,2,.5,412)+.06*mn(r*.015,t*.015,2,2,.5,811),a=Math.hypot(e,n)+s,o=-6.8*(1-nn(.62,1.03,a)),l=nn(.96,1.55,a),h=(mn(r*.0085,t*.0085,4,2.05,.5,2027)*.5+.5)*20+mn(r*.022,t*.022,3,2,.45,3133)*3.2,c=Math.hypot(r/155,(t+15)/150),d=nn(20,-140,t)*.65+.35,m=nn(.88,1.42,c)*(36+58*d)*gd(r*.0075,t*.0075,4,2.15,.52,7777),g=11.5*Math.exp(-((r-70)*(r-70)+(t-48)*(t-48))/1400),_=18*Math.exp(-((r+76)*(r+76)+(t-86)*(t-86))/1900),p=Math.exp(-(r*r/380+(t-47)*(t-47)/240)),u=Math.exp(-((r-16)*(r-16)/360+(t+94)*(t+94)/220));let T=o+l*(2.6+h)+g+_+m;return T=Zn(T,1.55,p*.78),T=Zn(T,2.4,u*.55),T}function fi(r,t){const e=Math.abs(r-Xt.xCenter)<=Xt.halfWidth-.35&&t>=Xt.zEnd+.35&&t<=Xt.zStart+2.5,n=rn(r,t),s=Math.hypot(r,t+10)>Fr;if(e){const a=nn(Xt.zStart+2.5,Xt.zStart-2,t);return{height:Math.max(n,Zn(n,Xt.deckY,a)),onPier:!0,inWater:!1,outOfBounds:!1}}return{height:n,onPier:!1,inWater:n<mi+.28,outOfBounds:s}}function ya(r,t){const n=(rn(r+1.5,t)-rn(r-1.5,t))/3,i=(rn(r,t+1.5)-rn(r,t-1.5))/(2*1.5);return Math.hypot(n,i)}function _d(){const r=new We;r.name="WalkableTerrain";const t=240,e=new ei(Js,Js,t,t);e.rotateX(-Math.PI/2);const n=e.attributes.position,i=new Float32Array(n.count*3),s=new it("#09111c"),a=new it("#272b34"),o=new it("#182822"),l=new it("#14201f"),h=new it("#2c3240"),c=new it("#8c9cb8"),d=new it;for(let C=0;C<n.count;C++){const A=n.getX(C),w=n.getZ(C),P=rn(A,w);n.setY(C,P);const y=ya(A,w),x=mn(A*.05,w*.05,2,2,.5,505)*.5+.5;if(P<0)d.copy(s);else if(P<2.2)d.copy(a).lerp(o,nn(.3,2.2,P));else if(P<22)d.copy(o).lerp(l,nn(4,18,P)),y>.42&&d.lerp(h,nn(.42,.85,y));else{d.copy(h);const R=26+x*8+y*14;P>R&&d.lerp(c,nn(R,R+14,P))}d.multiplyScalar(.86+x*.28),i[C*3]=d.r,i[C*3+1]=d.g,i[C*3+2]=d.b}e.setAttribute("color",new Qt(i,3)),e.computeVertexNormals();const f=new $e({vertexColors:!0,roughness:.92,metalness:.04,flatShading:!1}),m=new ae(e,f);m.receiveShadow=!1,r.add(m);const g=vd();r.add(g);const _=xd();r.add(_);const{lanternGroup:p,lanternLights:u,lanternGlobes:T}=Md();r.add(p);const E=Sd();return r.add(E),{group:r,lanternLights:u,update:C=>{for(let w=0;w<u.length;w++){const P=w<2?12:8.5;u[w].intensity=P+Math.sin(C*3.1+w*2.17)*.9}const A=1.65+Math.sin(C*2.4)*.12;T.material.emissiveIntensity=A}}}function vd(){const r=new We,t=new $e({color:"#3b2b20",roughness:.88,metalness:.05}),e=new $e({color:"#241a13",roughness:.92,metalness:.04}),n=Xt.zStart-Xt.zEnd,i=Xt.halfWidth*2,s=(Xt.zStart+Xt.zEnd)*.5,a=new Ye(i,.24,n),o=new ae(a,t);o.position.set(Xt.xCenter,Xt.deckY-.12,s),r.add(o);const l=new Ye(i,.22,4.2),h=new ae(l,t);h.position.set(Xt.xCenter,Xt.deckY-.44,Xt.zStart+1.8),h.rotation.x=.16,r.add(h);const c=new gn(.18,.22,7.5,7),d=new gn(.09,.1,1.05,6);for(let g=Xt.zEnd+.6;g<=Xt.zStart;g+=4.8)for(const _ of[-1,1]){const p=Xt.xCenter+_*(Xt.halfWidth-.25),u=new ae(c,e);u.position.set(p,Xt.deckY-3.6,g),r.add(u);const T=new ae(d,e);T.position.set(p,Xt.deckY+.52,g),r.add(T)}const f=new Ye(.12,.1,n-.8);for(const g of[-1,1]){const _=new ae(f,t);_.position.set(Xt.xCenter+g*(Xt.halfWidth-.25),Xt.deckY+1,s),r.add(_)}const m=new ae(new Ye(2.6,.12,.55),t);return m.position.set(Xt.xCenter,Xt.deckY+.5,Xt.zEnd+2.2),r.add(m),r}function xd(){const r=new We,t=Wr(20270101),e=[],n=560;for(let _=0;_<3600&&e.length<n;_++){const p=t()*Math.PI*2,u=58+t()*140,T=Math.cos(p)*u,E=Math.sin(p)*u-14,M=rn(T,E);if(M<2.2||M>28||ya(T,E)>.62||Math.abs(T)<11&&E>12&&E<60)continue;let A=!1;for(const P of fn)if(Math.hypot(T-P.x,E-P.z)<11.5){A=!0;break}if(A)continue;const w=.72+t()*.95;e.push({x:T,y:M,z:E,scale:w,rot:t()*Math.PI*2})}const i=e.length,s=new gn(.18,.34,2.2,5);s.translate(0,1.1,0);const a=new $e({color:"#211814",roughness:.95}),o=new gi(2.1,4.6,6);o.translate(0,3.8,0);const l=new gi(1.5,4,6);l.translate(0,6.2,0);const h=new $e({color:"#142620",roughness:.9,metalness:.03}),c=new Kn(s,a,i),d=new Kn(o,h,i),f=new Kn(l,h,i),m=new ue,g=new it;for(let _=0;_<i;_++){const p=e[_];m.position.set(p.x,p.y-.25,p.z),m.rotation.set(0,p.rot,0),m.scale.set(p.scale,p.scale*(.95+_%5*.04),p.scale),m.updateMatrix(),c.setMatrixAt(_,m.matrix),d.setMatrixAt(_,m.matrix),f.setMatrixAt(_,m.matrix);const u=.78+_*37%100*.004;g.setRGB(.08*u,.17*u,.14*u),d.setColorAt(_,g),f.setColorAt(_,g.clone().multiplyScalar(1.12))}return c.instanceMatrix.needsUpdate=!0,d.instanceMatrix.needsUpdate=!0,f.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0),f.instanceColor&&(f.instanceColor.needsUpdate=!0),r.add(c,d,f),r}function Md(){const r=new We,t=[],e=[{x:-2.65,z:18.2,yOverride:Xt.deckY,addLight:!0},{x:2.65,z:18.2,yOverride:Xt.deckY,addLight:!0},{x:-2.65,z:32,yOverride:Xt.deckY},{x:2.65,z:32,yOverride:Xt.deckY},{x:-3.4,z:46.5,addLight:!0},{x:3.4,z:46.5},{x:-16,z:48},{x:-32,z:44},{x:-48,z:39,addLight:!0},{x:-60,z:54},{x:-68,z:70},{x:-72,z:81,addLight:!0},{x:18,z:48},{x:36,z:50},{x:54,z:50},{x:66,z:46,addLight:!0},{x:76,z:22},{x:80,z:-12,addLight:!0},{x:10,z:-92,addLight:!0},{x:22,z:-92}],n=new gn(.055,.08,2.3,6);n.translate(0,1.15,0);const i=new $e({color:"#1b1d26",roughness:.7,metalness:.4}),s=new gi(.24,.18,6);s.translate(0,2.48,0);const a=new xi(.16,10,8);a.translate(0,2.28,0);const o=new $e({color:"#ffdf9e",emissive:"#ffaa44",emissiveIntensity:1.65,roughness:.2}),l=new Kn(n,i,e.length),h=new Kn(s,i,e.length),c=new Kn(a,o,e.length),d=new ue;return e.forEach((f,m)=>{const g=f.yOverride!==void 0?f.yOverride:rn(f.x,f.z);if(d.position.set(f.x,g,f.z),d.rotation.set(0,0,0),d.scale.set(1,1,1),d.updateMatrix(),l.setMatrixAt(m,d.matrix),h.setMatrixAt(m,d.matrix),c.setMatrixAt(m,d.matrix),f.addLight){const _=new ma("#ffaa55",9,24,1.8);_.position.set(f.x,g+2.4,f.z),r.add(_),t.push(_)}}),l.instanceMatrix.needsUpdate=!0,h.instanceMatrix.needsUpdate=!0,c.instanceMatrix.needsUpdate=!0,r.add(l,h,c),{lanternGroup:r,lanternLights:t,lanternGlobes:c}}function Sd(){const r=Wr(998877),t=[],e=[],n=[new it("#ffbe6b"),new it("#ffd99a"),new it("#ff9d52"),new it("#d8ebff")],i=[{cx:-102,cz:-78,count:28,spread:24},{cx:98,cz:-84,count:32,spread:26},{cx:36,cz:108,count:18,spread:22}];for(const c of i)for(let d=0;d<c.count;d++){const f=c.cx+(r()-.5)*c.spread*2,m=c.cz+(r()-.5)*c.spread*2,g=rn(f,m);if(g<2||g>32)continue;t.push(f,g+1.1+r()*1.2,m);const _=n[Math.floor(r()*n.length)];e.push(_.r,_.g,_.b)}const s=new Ae;s.setAttribute("position",new ve(t,3)),s.setAttribute("color",new ve(e,3));const a=document.createElement("canvas");a.width=32,a.height=32;const o=a.getContext("2d");if(o){const c=o.createRadialGradient(16,16,0,16,16,16);c.addColorStop(0,"rgba(255,255,255,1)"),c.addColorStop(.35,"rgba(255,245,220,0.65)"),c.addColorStop(1,"rgba(255,220,160,0)"),o.fillStyle=c,o.fillRect(0,0,32,32)}const l=new da(a),h=new ua({size:2.6,map:l,sizeAttenuation:!0,vertexColors:!0,transparent:!0,opacity:.92,blending:2,depthWrite:!1});return new $i(s,h)}function yd(r,t){const e=t+10,n=Math.hypot(r,e);if(n<=Fr)return[r,t];const i=Fr/n;return[r*i,e*i-10]}function Cr(r){return md(r,-Math.PI*.44,Math.PI*.48)}const Ie=10,Td=`
  varying vec3 vWorldPos;
  void main() {
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPosition.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`,Ed=`
  precision highp float;

  uniform float uTime;
  uniform vec3 uCameraPos;
  uniform vec3 uLightPos[${Ie}];
  uniform vec3 uLightColor[${Ie}];
  uniform float uLightIntensity[${Ie}];

  varying vec3 vWorldPos;

  // Procedural multi-directional ripple normal
  vec3 computeWaterNormal(vec2 p, float t) {
    float h1 = sin(p.x * 0.34 + t * 1.15) * cos(p.y * 0.28 - t * 0.85);
    float h2 = sin(p.x * 0.72 - p.y * 0.54 + t * 1.75) * 0.45;
    float h3 = cos(p.x * 1.35 + p.y * 1.12 - t * 2.2) * 0.22;
    float h4 = sin(p.y * 2.1 - p.x * 0.6 + t * 2.6) * 0.12;

    float dx =
      0.34 * cos(p.x * 0.34 + t * 1.15) * cos(p.y * 0.28 - t * 0.85) +
      0.72 * 0.45 * cos(p.x * 0.72 - p.y * 0.54 + t * 1.75) -
      1.35 * 0.22 * sin(p.x * 1.35 + p.y * 1.12 - t * 2.2) -
      0.6 * 0.12 * cos(p.y * 2.1 - p.x * 0.6 + t * 2.6);

    float dz =
      -0.28 * sin(p.x * 0.34 + t * 1.15) * sin(p.y * 0.28 - t * 0.85) -
      0.54 * 0.45 * cos(p.x * 0.72 - p.y * 0.54 + t * 1.75) -
      1.12 * 0.22 * sin(p.x * 1.35 + p.y * 1.12 - t * 2.2) +
      2.1 * 0.12 * cos(p.y * 2.1 - p.x * 0.6 + t * 2.6);

    float waveAmp = 0.042 + 0.01 * (h1 + h2 + h3 + h4);
    return normalize(vec3(-dx * waveAmp, 1.0, -dz * waveAmp));
  }

  void main() {
    vec3 V = normalize(uCameraPos - vWorldPos);
    vec3 N = computeWaterNormal(vWorldPos.xz, uTime);

    // Fresnel term for sky reflection
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.6);
    vec3 deepWater = vec3(0.012, 0.024, 0.052);
    vec3 nightSkyRefl = vec3(0.045, 0.082, 0.165);
    vec3 color = mix(deepWater, nightSkyRefl, clamp(fresnel * 1.15 + 0.08, 0.0, 1.0));

    // Subtle moonlight shimmer path matching the repositioned crescent moon
    vec3 moonDir = normalize(vec3(-0.62, 0.44, -0.65));
    vec3 Hmoon = normalize(moonDir + V);
    float moonSpec = pow(max(dot(N, Hmoon), 0.0), 110.0);
    color += vec3(0.45, 0.58, 0.82) * moonSpec * 0.22;

    // Real-time firework burst reflections shimmering across the ripples!
    for (int i = 0; i < ${Ie}; i++) {
      float intensity = uLightIntensity[i];
      if (intensity <= 0.005) continue;

      vec3 lp = uLightPos[i];
      vec3 toLight = lp - vWorldPos;
      float dist = length(toLight);
      vec3 L = toLight / max(dist, 0.001);

      // Sharp glossy specular sparkle + elongated broad shimmer column
      vec3 H = normalize(L + V);
      float ndoth = max(dot(N, H), 0.0);
      float sharpSpec = pow(ndoth, 110.0) * 1.55;
      float broadShimmer = pow(ndoth, 18.0) * 0.42;
      float diffuseTint = max(dot(N, L), 0.0) * 0.11;

      float atten = 1.0 / (1.0 + dist * dist * 0.00018);
      vec3 contribution = uLightColor[i] * intensity * atten * (sharpSpec + broadShimmer + diffuseTint);
      color += contribution;
    }

    // Distance atmospheric fog blend matching scene FogExp2
    float viewDist = length(uCameraPos - vWorldPos);
    float fogFactor = 1.0 - exp(-pow(viewDist * 0.0042, 2.0));
    vec3 fogColor = vec3(0.032, 0.052, 0.105);
    color = mix(color, fogColor, clamp(fogFactor, 0.0, 1.0));

    gl_FragColor = vec4(color, 0.96);
  }
`;function bd(){const r=new We;r.name="AlpineLakeAndBarges";const t=[],e=[],n=[];for(let _=0;_<Ie;_++)t.push(new U(0,40,-35)),e.push(new it(0,0,0)),n.push(0);const i={uTime:{value:0},uCameraPos:{value:new U},uLightPos:{value:t},uLightColor:{value:e},uLightIntensity:{value:n}},s=new ei(240,200,1,1);s.rotateX(-Math.PI/2);const a=new de({vertexShader:Td,fragmentShader:Ed,uniforms:i,transparent:!0,depthWrite:!0}),o=new ae(s,a);o.position.set(0,mi,-24),r.add(o);const l=[[-52,-32],[-26,-40],[0,-44],[26,-40],[52,-32]],h=[],c=[],d=[],f=new $e({color:"#1b202b",roughness:.75,metalness:.35}),m=new $e({color:"#2d3444",roughness:.65,metalness:.5});return l.forEach(([_,p],u)=>{const T=new We;T.position.set(_,mi+.15,p);const E=new ae(new Ye(5.6,.75,3.2),f);T.add(E);const M=new gn(.14,.16,1.15,6);for(let w=-2;w<=2;w++){const P=new ae(M,m);P.position.set(w*.75,.75,0),P.rotation.z=-w*.06,T.add(P)}const C=new $e({color:"#ff6b4a",emissive:"#ff4824",emissiveIntensity:1.8});d.push(C);const A=new ae(new xi(.2,8,8),C);A.position.set(0,1.35,1.3),T.add(A),r.add(T),c.push(T),h.push({id:u,position:new U(_,mi+1.3,p),baseX:_,baseZ:p})}),{group:r,barges:h,update:(_,p,u)=>{i.uTime.value=_,i.uCameraPos.value.copy(p);for(let T=0;T<Ie;T++)T<u.length?(t[T].copy(u[T].position),e[T].copy(u[T].color),n[T]=u[T].intensity):n[T]=0;for(let T=0;T<c.length;T++){const E=c[T],M=_*1.15+T*1.3;E.position.y=mi+.16+Math.sin(M)*.1,E.rotation.z=Math.sin(M*.85)*.025,E.rotation.x=Math.cos(M*.72)*.02,h[T].position.y=E.position.y+1.15,d[T].emissiveIntensity=1.15+.85*Math.sin(_*2.6+T*.9)}}}}const Ad=`
  attribute vec3 aColor;
  attribute float aAlpha;
  attribute float aSize;

  uniform float uPixelRatio;
  uniform float uViewportHeight;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vColor = aColor;
    vAlpha = aAlpha;

    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    float dist = max(-mvPos.z, 1.0);
    float ptSize = aSize * (uViewportHeight * 0.39 / dist) * uPixelRatio;
    gl_PointSize = clamp(ptSize, 1.8, 46.0);
    gl_Position = projectionMatrix * mvPos;
  }
`,wd=`
  precision mediump float;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    if (vAlpha <= 0.004) discard;
    vec2 uv = gl_PointCoord - 0.5;
    float d2 = dot(uv, uv);
    if (d2 >= 0.25) discard;

    // Smooth circular Gaussian profile tapering cleanly to 0.0 before the point edge
    float edgeMask = smoothstep(0.24, 0.025, d2);
    float core = exp(-d2 * 30.0);
    float halo = exp(-d2 * 11.5) * 0.44;
    float intensity = (core + halo) * edgeMask * vAlpha;

    // Vivid hot glittering spark cores with rich pyrotechnic color
    vec3 sparkColor = mix(vColor, vec3(1.0, 0.98, 0.94), core * 0.48);
    gl_FragColor = vec4(sparkColor * intensity * 1.32, intensity);
  }
`;class Rd{constructor(t=36e3){G(this,"points");G(this,"maxParticles");G(this,"positions");G(this,"colors");G(this,"alphas");G(this,"sizes");G(this,"vx");G(this,"vy");G(this,"vz");G(this,"r1");G(this,"g1");G(this,"b1");G(this,"r2");G(this,"g2");G(this,"b2");G(this,"age");G(this,"life");G(this,"baseSize");G(this,"drag");G(this,"gravityScale");G(this,"twinkle");G(this,"trailRate");G(this,"trailTimer");G(this,"trailSize");G(this,"trailLife");G(this,"alive");G(this,"cursor",0);G(this,"posAttr");G(this,"colAttr");G(this,"alphaAttr");G(this,"sizeAttr");G(this,"uniforms");this.maxParticles=t,this.positions=new Float32Array(t*3),this.colors=new Float32Array(t*3),this.alphas=new Float32Array(t),this.sizes=new Float32Array(t),this.vx=new Float32Array(t),this.vy=new Float32Array(t),this.vz=new Float32Array(t),this.r1=new Float32Array(t),this.g1=new Float32Array(t),this.b1=new Float32Array(t),this.r2=new Float32Array(t),this.g2=new Float32Array(t),this.b2=new Float32Array(t),this.age=new Float32Array(t),this.life=new Float32Array(t),this.baseSize=new Float32Array(t),this.drag=new Float32Array(t),this.gravityScale=new Float32Array(t),this.twinkle=new Float32Array(t),this.trailRate=new Float32Array(t),this.trailTimer=new Float32Array(t),this.trailSize=new Float32Array(t),this.trailLife=new Float32Array(t),this.alive=new Uint8Array(t);const e=new Ae;this.posAttr=new Qt(this.positions,3),this.colAttr=new Qt(this.colors,3),this.alphaAttr=new Qt(this.alphas,1),this.sizeAttr=new Qt(this.sizes,1),this.posAttr.setUsage(35048),this.colAttr.setUsage(35048),this.alphaAttr.setUsage(35048),this.sizeAttr.setUsage(35048),e.setAttribute("position",this.posAttr),e.setAttribute("aColor",this.colAttr),e.setAttribute("aAlpha",this.alphaAttr),e.setAttribute("aSize",this.sizeAttr),e.boundingSphere=new _n(new U(0,60,-25),320),this.uniforms={uPixelRatio:{value:Math.min(window.devicePixelRatio,2)},uViewportHeight:{value:window.innerHeight}};const n=new de({vertexShader:Ad,fragmentShader:wd,uniforms:this.uniforms,transparent:!0,depthWrite:!1,blending:2});this.points=new $i(e,n),this.points.frustumCulled=!1,this.points.renderOrder=2}onResize(t,e){this.uniforms.uViewportHeight.value=t,this.uniforms.uPixelRatio.value=e}clear(){this.alive.fill(0),this.alphas.fill(0),this.alphaAttr.needsUpdate=!0}spawn(t){const e=this.cursor;this.cursor=(this.cursor+1)%this.maxParticles;const n=e*3;this.positions[n]=t.x,this.positions[n+1]=t.y,this.positions[n+2]=t.z,this.vx[e]=t.vx,this.vy[e]=t.vy,this.vz[e]=t.vz,this.r1[e]=t.r,this.g1[e]=t.g,this.b1[e]=t.b,this.r2[e]=t.r2??t.r*.72,this.g2[e]=t.g2??t.g*.68,this.b2[e]=t.b2??t.b*.64,this.colors[n]=t.r,this.colors[n+1]=t.g,this.colors[n+2]=t.b,this.age[e]=0,this.life[e]=Math.max(.05,t.life),this.baseSize[e]=t.size,this.sizes[e]=t.size,this.alphas[e]=.22,this.drag[e]=t.drag??1.65,this.gravityScale[e]=t.gravityScale??1,this.twinkle[e]=t.twinkle??0,this.trailRate[e]=t.trailRate??0,this.trailTimer[e]=0,this.trailSize[e]=t.trailSize??t.size*.52,this.trailLife[e]=t.trailLife??.36,this.alive[e]=1}update(t,e){const n=Math.min(t,.05),i=-9.2,s=Math.sin(e*.25)*.45;for(let a=0;a<this.maxParticles;a++){if(this.alive[a]===0)continue;const o=this.age[a]+n,l=this.life[a];if(o>=l){this.alive[a]=0,this.alphas[a]=0;continue}this.age[a]=o;const h=o/l,c=Math.exp(-this.drag[a]*n);let d=this.vx[a]*c+s*n,f=this.vy[a]*c+i*this.gravityScale[a]*n,m=this.vz[a]*c;const g=a*3,_=this.positions[g]+d*n,p=this.positions[g+1]+f*n,u=this.positions[g+2]+m*n;if(p<.05){this.alive[a]=0,this.alphas[a]=0;continue}this.vx[a]=d,this.vy[a]=f,this.vz[a]=m,this.positions[g]=_,this.positions[g+1]=p,this.positions[g+2]=u;const T=Math.min(1,h*1.15);this.colors[g]=this.r1[a]+(this.r2[a]-this.r1[a])*T,this.colors[g+1]=this.g1[a]+(this.g2[a]-this.g1[a])*T,this.colors[g+2]=this.b1[a]+(this.b2[a]-this.b1[a])*T;let M=Math.min(1,o/.035)*Math.pow(1-h,1.3);const C=this.twinkle[a];if(C>0&&h>.24){const P=.28+1.12*Math.pow(Math.abs(Math.sin(e*28+a*1.7)),3);M*=1-C+C*P}this.alphas[a]=M,this.sizes[a]=this.baseSize[a]*(1-h*.45);const A=this.trailRate[a];A>0&&h<.82&&(this.trailTimer[a]+=n*A,this.trailTimer[a]>=1&&(this.trailTimer[a]-=1,this.spawn({x:_,y:p,z:u,vx:d*.08+(Math.random()-.5)*.6,vy:f*.08-.4,vz:m*.08+(Math.random()-.5)*.6,r:this.colors[g]*.92,g:this.colors[g+1]*.84,b:this.colors[g+2]*.7,r2:this.colors[g]*.45,g2:this.colors[g+1]*.28,b2:this.colors[g+2]*.14,life:this.trailLife[a]*(.7+Math.random()*.5),size:this.trailSize[a],drag:3.2,gravityScale:.25,twinkle:.2})))}this.posAttr.needsUpdate=!0,this.colAttr.needsUpdate=!0,this.alphaAttr.needsUpdate=!0,this.sizeAttr.needsUpdate=!0}}const ge={champagne:{name:"Champagne Gold",primary:new it("#ffdf88"),secondary:new it("#ff9d3b"),accent:new it("#fff5dc")},sapphire:{name:"Royal Sapphire",primary:new it("#4ca8ff"),secondary:new it("#b6e4ff"),accent:new it("#ffe89e")},ruby:{name:"Crimson Rose",primary:new it("#ff3d6e"),secondary:new it("#ff9ec4"),accent:new it("#ffd97d")},emerald:{name:"Alpine Emerald",primary:new it("#2ee89b"),secondary:new it("#9cffd4"),accent:new it("#ffe07a")},aurora:{name:"Aurora Violet",primary:new it("#b96bff"),secondary:new it("#5ef0ff"),accent:new it("#ff89d6")},sunset:{name:"Tangerine Ember",primary:new it("#ff7235"),secondary:new it("#ffd15c"),accent:new it("#ff4978")},silver:{name:"Winter Silver",primary:new it("#e6f2ff"),secondary:new it("#9bc7ff"),accent:new it("#fff9eb")},goldWillow:{name:"Kamuro Gold",primary:new it("#ffd166"),secondary:new it("#ff8822"),accent:new it("#fff4cc")}};function en(r){const t=Math.random(),e=Math.random(),n=2*Math.PI*t,i=Math.acos(2*e-1);return r.set(Math.sin(i)*Math.cos(n),Math.cos(i),Math.sin(i)*Math.sin(n)),r}const Cd={2:["01110","10001","00001","00110","01000","10000","11111"],0:["01110","10001","10011","10101","11001","10001","01110"],7:["11111","00001","00010","00100","01000","01000","01000"]};function Pd(r,t,e,n,i=1){const s=new U,a=[],o=n.primary,l=n.secondary,h=n.accent;for(let c=0;c<8;c++){en(s);const d=(3.5+Math.random()*5.5)*i;r.spawn({x:t.x+s.x*.4,y:t.y+s.y*.4,z:t.z+s.z*.4,vx:s.x*d,vy:s.y*d,vz:s.z*d,r:1,g:.96,b:.88,r2:o.r,g2:o.g,b2:o.b,life:.26+Math.random()*.18,size:1.55*i,drag:3,gravityScale:.15})}if(e==="chrysanthemum"){const c=Math.round(165*i);for(let f=0;f<c;f++){en(s);const m=(22+(Math.random()-.5)*4.5)*i;r.spawn({x:t.x,y:t.y,z:t.z,vx:s.x*m,vy:s.y*m,vz:s.z*m,r:o.r,g:o.g,b:o.b,r2:l.r,g2:l.g,b2:l.b,life:1.85+Math.random()*.65,size:1.95*i,drag:1.42,gravityScale:.68,twinkle:.25,trailRate:11,trailSize:.95*i,trailLife:.42})}const d=Math.round(55*i);for(let f=0;f<d;f++){en(s);const m=(10.5+Math.random()*2.5)*i;r.spawn({x:t.x,y:t.y,z:t.z,vx:s.x*m,vy:s.y*m,vz:s.z*m,r:h.r,g:h.g,b:h.b,r2:o.r,g2:o.g,b2:o.b,life:1.25+Math.random()*.35,size:1.65*i,drag:1.7,gravityScale:.5,twinkle:.45})}return{lightColor:o.clone(),lightIntensity:1.25*i,hasCrackle:!1,secondarySeeds:a}}if(e==="peony"){const c=Math.round(210*i);for(let d=0;d<c;d++){en(s);const f=(20+(Math.random()-.5)*3.8)*i,g=Math.random()<.22?h:o;r.spawn({x:t.x,y:t.y,z:t.z,vx:s.x*f,vy:s.y*f,vz:s.z*f,r:g.r,g:g.g,b:g.b,r2:l.r,g2:l.g,b2:l.b,life:1.65+Math.random()*.55,size:2.25*i,drag:1.55,gravityScale:.58,twinkle:.55,trailRate:4,trailSize:.85*i,trailLife:.26})}return{lightColor:o.clone(),lightIntensity:1.15*i,hasCrackle:!1,secondarySeeds:a}}if(e==="willow"){const c=Math.round(135*i);for(let d=0;d<c;d++){en(s);const f=(17+Math.random()*6.5)*i;r.spawn({x:t.x,y:t.y,z:t.z,vx:s.x*f,vy:s.y*f*.88+2,vz:s.z*f,r:o.r,g:o.g,b:o.b,r2:l.r*.85,g2:l.g*.55,b2:l.b*.3,life:3.1+Math.random()*1.1,size:1.85*i,drag:1.15,gravityScale:.82,twinkle:.35,trailRate:15,trailSize:.92*i,trailLife:.68})}return{lightColor:o.clone(),lightIntensity:1.3*i,hasCrackle:!1,secondarySeeds:a}}if(e==="ring"){const c=(Math.random()-.5)*.95,d=(Math.random()-.5)*.95,f=new Xe(c,Math.random()*Math.PI,d),m=Math.round(120*i);for(let _=0;_<m;_++){const p=_/m*Math.PI*2,u=(24+(Math.random()-.5)*1.6)*i;s.set(Math.cos(p),(Math.random()-.5)*.06,Math.sin(p)).applyEuler(f),r.spawn({x:t.x,y:t.y,z:t.z,vx:s.x*u,vy:s.y*u,vz:s.z*u,r:o.r,g:o.g,b:o.b,r2:l.r,g2:l.g,b2:l.b,life:1.9+Math.random()*.35,size:2.2*i,drag:1.48,gravityScale:.45,twinkle:.3,trailRate:7,trailSize:.9*i,trailLife:.3})}const g=Math.round(64*i);for(let _=0;_<g;_++){en(s);const p=(9.5+Math.random()*2.5)*i;r.spawn({x:t.x,y:t.y,z:t.z,vx:s.x*p,vy:s.y*p,vz:s.z*p,r:h.r,g:h.g,b:h.b,r2:o.r,g2:o.g,b2:o.b,life:1.4+Math.random()*.3,size:1.85*i,drag:1.6,gravityScale:.4,twinkle:.4})}return{lightColor:o.clone(),lightIntensity:1.15*i,hasCrackle:!1,secondarySeeds:a}}if(e==="palm"){for(let d=0;d<8;d++){const f=d/8*Math.PI*2+(Math.random()-.5)*.25,m=.25+d%2*.42,g=Math.cos(f)*Math.cos(m),_=Math.sin(m)+.25,p=Math.sin(f)*Math.cos(m);for(let u=0;u<14;u++){const T=(15+u*.95)*i;r.spawn({x:t.x,y:t.y,z:t.z,vx:(g+(Math.random()-.5)*.08)*T,vy:(_+(Math.random()-.5)*.08)*T,vz:(p+(Math.random()-.5)*.08)*T,r:o.r,g:o.g,b:o.b,r2:l.r,g2:l.g,b2:l.b,life:2+Math.random()*.55,size:2.2*i,drag:1.18,gravityScale:.92,trailRate:14,trailSize:1.05*i,trailLife:.55})}}return{lightColor:o.clone(),lightIntensity:1.15*i,hasCrackle:!1,secondarySeeds:a}}if(e==="crackle"){const c=Math.round(95*i);for(let f=0;f<c;f++){en(s);const m=(18+Math.random()*5)*i;r.spawn({x:t.x,y:t.y,z:t.z,vx:s.x*m,vy:s.y*m,vz:s.z*m,r:o.r,g:o.g,b:o.b,r2:h.r,g2:h.g,b2:h.b,life:1.35+Math.random()*.4,size:2*i,drag:1.5,gravityScale:.6,twinkle:.85,trailRate:6,trailSize:.8*i,trailLife:.28})}const d=Math.round(14*i);for(let f=0;f<d;f++){en(s);const m=(19+Math.random()*5)*i;a.push({x:t.x,y:t.y,z:t.z,vx:s.x*m,vy:s.y*m,vz:s.z*m,delay:.52+Math.random()*.34,color:f%2===0?h.clone():l.clone()})}return{lightColor:h.clone(),lightIntensity:1.35*i,hasCrackle:!0,secondarySeeds:a}}if(e==="heart"){const c=Math.round(150*i),d=(Math.random()-.5)*.45,f=Math.cos(d),m=Math.sin(d);for(let g=0;g<c;g++){const _=g/c*Math.PI*2,p=16*Math.pow(Math.sin(_),3),u=13*Math.cos(_)-5*Math.cos(2*_)-2*Math.cos(3*_)-Math.cos(4*_),T=(Math.random()-.5)*2.2,E=1.15*i,M=(p*f-T*m)*E,C=(p*m+T*f)*E;r.spawn({x:t.x,y:t.y,z:t.z,vx:M,vy:u*E,vz:C,r:o.r,g:o.g,b:o.b,r2:l.r,g2:l.g,b2:l.b,life:2.15+Math.random()*.4,size:2.35*i,drag:1.48,gravityScale:.35,twinkle:.5,trailRate:6,trailSize:.9*i,trailLife:.3})}return{lightColor:o.clone(),lightIntensity:1.2*i,hasCrackle:!1,secondarySeeds:a}}if(e==="text2027"){const c="2027",f=c.length*6.5-1.5,m=1.65*i;for(let g=0;g<c.length;g++){const _=Cd[c[g]];if(_)for(let p=0;p<_.length;p++)for(let u=0;u<_[p].length;u++){if(_[p][u]!=="1")continue;const T=(g*6.5+u-f*.5)*m,E=(3-p)*m*1.18;for(let M=0;M<3;M++){const C=(Math.random()-.5)*.65,A=(Math.random()-.5)*.65,w=(Math.random()-.5)*1.4,P=g===0||g===2,y=P?ge.champagne.primary:ge.sapphire.secondary,x=P?ge.goldWillow.secondary:ge.champagne.accent;r.spawn({x:t.x,y:t.y,z:t.z,vx:T+C,vy:E+A+2.2,vz:w,r:y.r,g:y.g,b:y.b,r2:x.r,g2:x.g,b2:x.b,life:3.6+Math.random()*.8,size:2.85*i,drag:1.52,gravityScale:.14,twinkle:.72,trailRate:5,trailSize:.9*i,trailLife:.35})}}}for(let g=0;g<90;g++){const _=g/90*Math.PI*2;r.spawn({x:t.x,y:t.y,z:t.z,vx:Math.cos(_)*32*i,vy:Math.sin(_)*18*i+2,vz:(Math.random()-.5)*3,r:ge.champagne.accent.r,g:ge.champagne.accent.g,b:ge.champagne.accent.b,r2:ge.goldWillow.primary.r,g2:ge.goldWillow.primary.g,b2:ge.goldWillow.primary.b,life:2.8+Math.random()*.5,size:2.1*i,drag:1.45,gravityScale:.28,twinkle:.7,trailRate:7,trailSize:.85*i,trailLife:.36})}return{lightColor:ge.champagne.primary.clone(),lightIntensity:1.75*i,hasCrackle:!0,secondarySeeds:a}}for(let c=0;c<42;c++){en(s);const d=(8+Math.random()*5)*i;r.spawn({x:t.x,y:t.y,z:t.z,vx:s.x*d,vy:s.y*d,vz:s.z*d,r:o.r,g:o.g,b:o.b,r2:h.r,g2:h.g,b2:h.b,life:.85+Math.random()*.3,size:1.8*i,drag:1.9,gravityScale:.4,twinkle:.7})}return{lightColor:o.clone(),lightIntensity:.65*i,hasCrackle:!1,secondarySeeds:a}}function Ld(r,t,e,n=1,i=0,s=!1){const a=e.primary,o=e.secondary,l=e.accent,h=[];for(let d=0;d<14;d++){const f=5.5*n;r.spawn({x:t.x+(Math.random()-.5)*.8,y:t.y+.3,z:t.z+(Math.random()-.5)*.8,vx:i*4+(Math.random()-.5)*f,vy:(8+Math.random()*12)*n,vz:(Math.random()-.5)*f,r:1,g:.96,b:.88,r2:a.r,g2:a.g,b2:a.b,life:.32+Math.random()*.22,size:1.9*n,drag:2.2,gravityScale:.5,twinkle:.4})}const c=Math.round(88*n);for(let d=0;d<c;d++){const f=Math.pow(Math.random(),.72)*.36,m=Math.random()*Math.PI*2,g=(20+Math.random()*20)*n,_=Math.sin(f)*Math.cos(m)+i*.22,p=Math.cos(f),u=Math.sin(f)*Math.sin(m),T=Math.random()<.26,E=T?l:a,M=T?a:o;r.spawn({x:t.x+(Math.random()-.5)*1.1,y:t.y+.25,z:t.z+(Math.random()-.5)*.9,vx:_*g,vy:p*g,vz:u*g,r:E.r,g:E.g,b:E.b,r2:M.r,g2:M.g,b2:M.b,life:1.25+Math.random()*.75,size:(1.55+Math.random()*.65)*n,drag:1.12,gravityScale:.85,twinkle:s?.85:.42,trailRate:12,trailSize:.85*n,trailLife:.34})}if(s){const d=Math.round(9*n);for(let f=0;f<d;f++){const m=Math.random()*.32,g=Math.random()*Math.PI*2,_=(28+Math.random()*11)*n;h.push({x:t.x,y:t.y+.4,z:t.z,vx:(Math.sin(m)*Math.cos(g)+i*.22)*_,vy:Math.cos(m)*_,vz:Math.sin(m)*Math.sin(g)*_,delay:.65+Math.random()*.35,color:f%2===0?l.clone():a.clone()})}}return{lightColor:a.clone(),lightIntensity:1.35*n,hasCrackle:s,secondarySeeds:h}}const Dd=`
  attribute float aSize;
  attribute float aAlpha;
  attribute float aRotation;
  attribute float aVariant;
  attribute vec3 aTint;
  attribute float aSelfGlow;

  uniform float uPixelRatio;
  uniform float uViewportHeight;
  uniform vec3 uLightPos[${Ie}];
  uniform vec3 uLightColor[${Ie}];
  uniform float uLightIntensity[${Ie}];

  varying float vAlpha;
  varying float vRotation;
  varying float vVariant;
  varying vec3 vLitColor;
  varying vec3 vLitDirView;
  varying float vLitStrength;

  void main() {
    vAlpha = aAlpha;
    vRotation = aRotation;
    vVariant = aVariant;

    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vec4 mvPos = viewMatrix * worldPos;
    float dist = max(-mvPos.z, 1.0);

    // Subtle cool moonlit ambient scatter so unlit smoke barely hints at a dark silhouette
    vec3 accumLight = vec3(0.055, 0.075, 0.125);
    vec3 weightedDir = vec3(0.0, 0.35, 0.5);
    float totalLightEnergy = 0.0;

    // Fresh detonation/trail residual warmth right at birth
    if (aSelfGlow > 0.001) {
      accumLight += aTint * aSelfGlow * 0.24;
      totalLightEnergy += aSelfGlow * 0.45;
    }

    // Dynamic real-time scattering from up to 10 active firework & starmine burst lights
    for (int i = 0; i < ${Ie}; i++) {
      float intensity = uLightIntensity[i];
      if (intensity <= 0.005) continue;

      vec3 toLight = uLightPos[i] - worldPos.xyz;
      float d2 = dot(toLight, toLight);
      float atten = 1.0 / (1.0 + d2 * 0.0018);
      float energy = intensity * atten;

      if (energy > 0.004) {
        accumLight += uLightColor[i] * energy * 0.42;
        vec3 dirView = normalize((viewMatrix * vec4(toLight, 0.0)).xyz);
        weightedDir += dirView * energy;
        totalLightEnergy += energy;
      }
    }

    // Soft-cap RGB strictly below NaturalBloomPass threshold (0.26) so smoke never turns into hazy bloom
    float peak = max(accumLight.r, max(accumLight.g, accumLight.b));
    if (peak > 0.235) {
      accumLight *= 0.235 / peak;
    }

    vLitColor = accumLight;
    vLitDirView = normalize(weightedDir);
    vLitStrength = clamp(totalLightEnergy, 0.0, 1.6);

    float ptSize = aSize * (uViewportHeight * 0.72 / dist) * uPixelRatio;
    gl_PointSize = clamp(ptSize, 2.0, 210.0);
    gl_Position = projectionMatrix * mvPos;
  }
`,Id=`
  precision mediump float;

  uniform sampler2D uAtlas;
  uniform float uSmokeIntensity;

  varying float vAlpha;
  varying float vRotation;
  varying float vVariant;
  varying vec3 vLitColor;
  varying vec3 vLitDirView;
  varying float vLitStrength;

  void main() {
    if (vAlpha <= 0.003 || uSmokeIntensity <= 0.001) discard;

    vec2 centered = gl_PointCoord - 0.5;
    float r2 = dot(centered, centered);
    if (r2 >= 0.25) discard;

    // Rotate sprite cleanly around its center
    float c = cos(vRotation);
    float s = sin(vRotation);
    vec2 rotUv = vec2(
      centered.x * c - centered.y * s,
      centered.x * s + centered.y * c
    ) + 0.5;

    // Sample 1 of 4 organic billowy wisp tiles in the 2x2 procedural atlas
    float idx = floor(vVariant + 0.5);
    float col = mod(idx, 2.0);
    float row = floor(idx * 0.5);
    vec2 atlasUv = (rotUv + vec2(col, row)) * 0.5;

    float wisp = texture2D(uAtlas, atlasUv).r;
    float edgeMask = smoothstep(0.24, 0.04, r2);
    float density = wisp * edgeMask;
    if (density <= 0.005) discard;

    // Pseudo-3D spherical normal gives volumetric lit edge toward the nearest burst
    vec2 nXY = centered * 1.9;
    float nZ = sqrt(max(0.06, 1.0 - dot(nXY, nXY)));
    vec3 pseudoN = normalize(vec3(nXY.x, -nXY.y, nZ));
    float wrapLight = 0.58 + 0.42 * max(dot(pseudoN, normalize(vLitDirView)), 0.0);

    // Night smoke is nearly invisible when unlit, emerging softly as nearby fireworks illuminate it
    float lightVisibility = mix(0.28, 1.0, clamp(vLitStrength * 0.85, 0.0, 1.0));
    float finalAlpha = clamp(vAlpha * density * lightVisibility * uSmokeIntensity, 0.0, 0.26);

    gl_FragColor = vec4(vLitColor * wrapLight, finalAlpha);
  }
`;function Ud(){const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d");if(n){const s=n.createImageData(256,256),a=s.data,o=[101,307,619,947];for(let l=0;l<2;l++)for(let h=0;h<2;h++){const c=o[l*2+h];for(let d=0;d<128;d++)for(let f=0;f<128;f++){const m=f/127*2-1,g=d/127*2-1,_=Math.hypot(m,g),p=Math.max(0,1-_/.92),u=p*p*(3-2*p),T=mn(m*2.2+4.1,g*2.2-1.7,3,2,.5,c+17)*.35,E=mn(m*2.2-2.3,g*2.2+3.4,3,2,.5,c+41)*.35,M=mn((m+T)*2.6,(g+E)*2.6,4,2.05,.52,c)*.5+.5,C=Math.pow(Math.max(0,M*.85+.22),1.45)*u,A=Math.max(0,Math.min(255,Math.round(C*255))),w=h*128+f,y=((l*128+d)*256+w)*4;a[y]=A,a[y+1]=A,a[y+2]=A,a[y+3]=255}}n.putImageData(s,0,0)}const i=new da(e);return i.minFilter=1006,i.magFilter=1006,i.generateMipmaps=!1,i.needsUpdate=!0,i}class Fd{constructor(t=720,e=.55){G(this,"points");G(this,"maxPuffs");G(this,"positions");G(this,"sizes");G(this,"alphas");G(this,"rotations");G(this,"variants");G(this,"tints");G(this,"selfGlows");G(this,"vx");G(this,"vy");G(this,"vz");G(this,"startSize");G(this,"endSize");G(this,"age");G(this,"life");G(this,"maxAlpha");G(this,"drag");G(this,"buoyancy");G(this,"spin");G(this,"baseSelfGlow");G(this,"alive");G(this,"cursor",0);G(this,"posAttr");G(this,"sizeAttr");G(this,"alphaAttr");G(this,"rotAttr");G(this,"varAttr");G(this,"tintAttr");G(this,"glowAttr");G(this,"lightPositions",[]);G(this,"lightColors",[]);G(this,"lightIntensities",[]);G(this,"uniforms");this.maxPuffs=t,this.positions=new Float32Array(t*3),this.sizes=new Float32Array(t),this.alphas=new Float32Array(t),this.rotations=new Float32Array(t),this.variants=new Float32Array(t),this.tints=new Float32Array(t*3),this.selfGlows=new Float32Array(t),this.vx=new Float32Array(t),this.vy=new Float32Array(t),this.vz=new Float32Array(t),this.startSize=new Float32Array(t),this.endSize=new Float32Array(t),this.age=new Float32Array(t),this.life=new Float32Array(t),this.maxAlpha=new Float32Array(t),this.drag=new Float32Array(t),this.buoyancy=new Float32Array(t),this.spin=new Float32Array(t),this.baseSelfGlow=new Float32Array(t),this.alive=new Uint8Array(t);for(let s=0;s<Ie;s++)this.lightPositions.push(new U(0,45,-35)),this.lightColors.push(new it(0,0,0)),this.lightIntensities.push(0);const n=new Ae;this.posAttr=new Qt(this.positions,3),this.sizeAttr=new Qt(this.sizes,1),this.alphaAttr=new Qt(this.alphas,1),this.rotAttr=new Qt(this.rotations,1),this.varAttr=new Qt(this.variants,1),this.tintAttr=new Qt(this.tints,3),this.glowAttr=new Qt(this.selfGlows,1),this.posAttr.setUsage(35048),this.sizeAttr.setUsage(35048),this.alphaAttr.setUsage(35048),this.rotAttr.setUsage(35048),this.tintAttr.setUsage(35048),this.glowAttr.setUsage(35048),n.setAttribute("position",this.posAttr),n.setAttribute("aSize",this.sizeAttr),n.setAttribute("aAlpha",this.alphaAttr),n.setAttribute("aRotation",this.rotAttr),n.setAttribute("aVariant",this.varAttr),n.setAttribute("aTint",this.tintAttr),n.setAttribute("aSelfGlow",this.glowAttr),n.boundingSphere=new _n(new U(0,55,-25),320),this.uniforms={uAtlas:{value:Ud()},uPixelRatio:{value:Math.min(window.devicePixelRatio,2)},uViewportHeight:{value:window.innerHeight},uSmokeIntensity:{value:e},uLightPos:{value:this.lightPositions},uLightColor:{value:this.lightColors},uLightIntensity:{value:this.lightIntensities}};const i=new de({vertexShader:Dd,fragmentShader:Id,uniforms:this.uniforms,transparent:!0,depthTest:!0,depthWrite:!1,blending:1});this.points=new $i(n,i),this.points.frustumCulled=!1,this.points.renderOrder=1}setIntensity(t){this.uniforms.uSmokeIntensity.value=Math.max(0,Math.min(1,t))}onResize(t,e){this.uniforms.uViewportHeight.value=t,this.uniforms.uPixelRatio.value=e}clear(){this.alive.fill(0),this.alphas.fill(0),this.alphaAttr.needsUpdate=!0}spawn(t){const e=this.cursor;this.cursor=(this.cursor+1)%this.maxPuffs;const n=e*3;this.positions[n]=t.x,this.positions[n+1]=t.y,this.positions[n+2]=t.z,this.vx[e]=t.vx??0,this.vy[e]=t.vy??0,this.vz[e]=t.vz??0,this.startSize[e]=t.startSize,this.endSize[e]=t.endSize,this.sizes[e]=t.startSize,this.age[e]=0,this.life[e]=Math.max(.5,t.life),this.maxAlpha[e]=t.maxAlpha,this.alphas[e]=.001,this.drag[e]=t.drag??1.8,this.buoyancy[e]=t.buoyancy??.42,this.rotations[e]=Math.random()*Math.PI*2,this.spin[e]=(Math.random()-.5)*.24,this.variants[e]=Math.floor(Math.random()*4),t.initialTint?(this.tints[n]=t.initialTint.r,this.tints[n+1]=t.initialTint.g,this.tints[n+2]=t.initialTint.b):(this.tints[n]=.85,this.tints[n+1]=.78,this.tints[n+2]=.68),this.baseSelfGlow[e]=t.selfGlow??0,this.selfGlows[e]=this.baseSelfGlow[e],this.alive[e]=1}update(t,e,n){const i=Math.min(t,.05);for(let c=0;c<Ie;c++)c<n.length?(this.lightPositions[c].copy(n[c].position),this.lightColors[c].copy(n[c].color),this.lightIntensities[c]=n[c].intensity):this.lightIntensities[c]=0;let s=0;for(let c=0;c<this.maxPuffs;c++)this.alive[c]===1&&s++;const a=s/this.maxPuffs,o=1+a*1.15,l=1.35+Math.sin(e*.18)*.65+a*.75,h=.35+Math.cos(e*.14)*.35;for(let c=0;c<this.maxPuffs;c++){if(this.alive[c]===0)continue;const d=this.age[c]+i*o,f=this.life[c];if(d>=f){this.alive[c]=0,this.alphas[c]=0;continue}this.age[c]=d;const m=d/f,g=c*3,_=this.positions[g+1],p=Math.exp(-this.drag[c]*i),u=.65+Math.min(1.1,_/55),T=Math.sin(e*.55+c*1.37)*.35,E=Math.cos(e*.48+c*2.11)*.25;this.vx[c]*=p,this.vy[c]*=p,this.vz[c]*=p,this.positions[g]+=(this.vx[c]+(l+T)*u)*i,this.positions[g+1]+=(this.vy[c]+this.buoyancy[c]*(1-m*.6))*i,this.positions[g+2]+=(this.vz[c]+(h+E)*u)*i;const M=1-Math.pow(1-m,1.8);this.sizes[c]=this.startSize[c]+(this.endSize[c]-this.startSize[c])*M,this.rotations[c]+=this.spin[c]*i;const C=Math.min(1,m/.12),A=Math.pow(1-m,1.75);this.alphas[c]=this.maxAlpha[c]*C*A,this.selfGlows[c]=this.baseSelfGlow[c]*Math.exp(-d*2.4)}this.posAttr.needsUpdate=!0,this.sizeAttr.needsUpdate=!0,this.alphaAttr.needsUpdate=!0,this.rotAttr.needsUpdate=!0,this.varAttr.needsUpdate=!0,this.tintAttr.needsUpdate=!0,this.glowAttr.needsUpdate=!0}}class Nd{constructor(t,e,n,i=!1){G(this,"pool");G(this,"smoke");G(this,"barges");G(this,"sound");G(this,"rockets",[]);G(this,"secondaries",[]);G(this,"burstLights",[]);G(this,"activeReflectionLights",[]);this.barges=e,this.sound=n,this.smoke=new Fd(i?360:720,.55),t.add(this.smoke.points),this.pool=new Rd(36e3),t.add(this.pool.points);for(let s=0;s<Ie;s++){const a=new ma("#ffffff",0,250,1.35);a.position.set(0,45,-35),t.add(a),this.burstLights.push({light:a,color:new it("#ffffff"),age:0,duration:1.5,peakIntensity:0,active:!1})}}clear(){this.rockets.length=0,this.secondaries.length=0,this.pool.clear(),this.smoke.clear();for(const t of this.burstLights)t.active=!1,t.light.intensity=0}launch(t){const e=Math.max(0,Math.min(this.barges.length-1,t.bargeIndex)),n=this.barges[e],i=ge[t.palette]??ge.champagne,s=t.scale??1,a=n.position.clone();if(a.x+=(Math.random()-.5)*2.2,a.z+=(Math.random()-.5)*1,t.kind==="mine"){const g=(t.spreadX??0)*.08,_=Ld(this.pool,a,i,s,g,!!t.mineCrackle),p=a.clone();p.y+=4.5,this.spawnBurstLight(p,_.lightColor,_.lightIntensity,1.35),this.sound.playMineEruption(a,Math.min(1.3,.72+s*.35),_.hasCrackle),this.spawnMineSmoke(a,_.lightColor,s,g);for(const u of _.secondarySeeds)this.secondaries.push(u);return}const o=9.2,l=t.kind==="comet"?1.15:1.35+(t.targetHeight-36)*.015,h=n.position.y,d=Math.max(18,t.targetHeight-h)/l+.5*o*l,f=(t.spreadX??0)/l,m=(t.spreadZ??0)/l;this.rockets.push({pos:a,vel:new U(f,d,m),age:0,fuse:l,kind:t.kind,theme:i,scale:s,trailAccum:0,smokeAccum:0}),this.spawnBurstLight(a,ge.champagne.primary,.45,.25),this.smoke.spawn({x:a.x,y:a.y+.7,z:a.z,vx:f*.06,vy:2.2,vz:m*.06,startSize:2.4,endSize:7.5,life:3.6+Math.random()*1.4,maxAlpha:.14,drag:1.9,buoyancy:.35,initialTint:ge.champagne.primary,selfGlow:.55}),this.sound.playLaunch(a,t.kind==="comet"?.72:.95,t.kind==="comet")}update(t,e){const n=Math.min(t,.05),i=-9.2;for(let s=this.rockets.length-1;s>=0;s--){const a=this.rockets[s];a.age+=n,a.vel.y+=i*n,a.pos.addScaledVector(a.vel,n);const o=a.kind==="comet"?88:48;for(a.trailAccum+=n*o;a.trailAccum>=1;){a.trailAccum-=1;const h=a.kind==="comet",c=h?a.theme.primary:ge.champagne.primary,d=h?a.theme.secondary:ge.sunset.primary;this.pool.spawn({x:a.pos.x+(Math.random()-.5)*.22,y:a.pos.y,z:a.pos.z+(Math.random()-.5)*.22,vx:-a.vel.x*.08+(Math.random()-.5)*1.4,vy:-a.vel.y*.08-.6,vz:-a.vel.z*.08+(Math.random()-.5)*1.4,r:c.r,g:c.g,b:c.b,r2:d.r,g2:d.g,b2:d.b,life:h?.72+Math.random()*.28:.34+Math.random()*.2,size:h?2.25*a.scale:1.35,drag:2.2,gravityScale:.35,twinkle:h?.55:.2})}const l=a.kind==="comet"?12:8.5;for(a.smokeAccum+=n*l;a.smokeAccum>=1;){a.smokeAccum-=1;const h=a.kind==="comet";this.smoke.spawn({x:a.pos.x+(Math.random()-.5)*.4,y:a.pos.y,z:a.pos.z+(Math.random()-.5)*.4,vx:(Math.random()-.5)*.6,vy:.4+Math.random()*.4,vz:(Math.random()-.5)*.6,startSize:h?2.4:1.8,endSize:h?7.8:6.2,life:3.4+Math.random()*1.8,maxAlpha:h?.16:.12,drag:2,buoyancy:.32,initialTint:h?a.theme.primary:ge.champagne.primary,selfGlow:h?.65:.4})}if(a.age>=a.fuse){const h=Pd(this.pool,a.pos,a.kind,a.theme,a.scale);if(this.spawnBurstLight(a.pos,h.lightColor,h.lightIntensity,a.kind==="willow"||a.kind==="text2027"?2.6:1.7),this.spawnBurstSmoke(a.pos,a.kind,h.lightColor,a.scale),a.kind!=="comet"){let c="heavy";a.kind==="text2027"?c="finale":h.hasCrackle||a.kind==="crackle"?c="crackle":a.kind==="willow"||a.kind==="palm"?c="willow":(a.kind==="ring"||a.kind==="heart")&&(c="crisp"),this.sound.playBurst(a.pos,Math.min(1.4,.75+a.scale*.35),c)}for(const c of h.secondarySeeds)this.secondaries.push(c);this.rockets.splice(s,1)}}for(let s=this.secondaries.length-1;s>=0;s--){const a=this.secondaries[s];a.delay-=n;const o=Math.exp(-1.5*n);if(a.vx*=o,a.vy=a.vy*o+i*.6*n,a.vz*=o,a.x+=a.vx*n,a.y+=a.vy*n,a.z+=a.vz*n,a.delay<=0){for(let l=0;l<14;l++){const h=Math.random()*Math.PI*2,c=Math.acos(2*Math.random()-1),d=4.5+Math.random()*6.5;this.pool.spawn({x:a.x,y:a.y,z:a.z,vx:Math.sin(c)*Math.cos(h)*d,vy:Math.cos(c)*d,vz:Math.sin(c)*Math.sin(h)*d,r:1,g:.98,b:.92,r2:a.color.r,g2:a.color.g,b2:a.color.b,life:.45+Math.random()*.32,size:1.75,drag:2.3,gravityScale:.4,twinkle:.95})}this.secondaries.splice(s,1)}}this.activeReflectionLights.length=0;for(const s of this.burstLights){if(!s.active)continue;if(s.age+=n,s.age>=s.duration){s.active=!1,s.light.intensity=0;continue}const a=s.age/s.duration,o=Math.min(1,s.age/.06),l=Math.pow(1-a,2.2),h=.9+.1*Math.sin(e*32+s.age*19),c=s.peakIntensity*o*l*h;s.light.intensity=c*3400,this.activeReflectionLights.push({position:s.light.position,color:s.color,intensity:c*1.65})}return this.pool.update(n,e),this.smoke.update(n,e,this.activeReflectionLights),this.activeReflectionLights}spawnBurstSmoke(t,e,n,i){if(e==="comet"){this.smoke.spawn({x:t.x,y:t.y,z:t.z,startSize:3.5*i,endSize:10.5*i,life:3.8+Math.random()*1.4,maxAlpha:.14,drag:1.8,buoyancy:.35,initialTint:n,selfGlow:.55});return}const s=e==="text2027",a=e==="willow"||e==="palm",o=s?4:a?8:6,l=(s?5:3.2)*i;for(let h=0;h<o;h++){const c=h/o*Math.PI*2+Math.random()*.6,d=Math.acos(2*Math.random()-1),f=Math.sin(d)*Math.cos(c),m=Math.cos(d),g=Math.sin(d)*Math.sin(c),_=(a?5.5:7.5)*i;this.smoke.spawn({x:t.x+f*l,y:t.y+m*l*.8,z:t.z+g*l,vx:f*_,vy:m*_*.75+.5,vz:g*_,startSize:(5.5+Math.random()*2.5)*i,endSize:(16.5+Math.random()*5.5)*i,life:(s?4.2:a?7.2:5.8)+Math.random()*2.2,maxAlpha:s?.09:a?.18:.16,drag:2.35,buoyancy:a?.18:.42,initialTint:n,selfGlow:.85})}}spawnMineSmoke(t,e,n,i){for(let s=0;s<4;s++)this.smoke.spawn({x:t.x+(Math.random()-.5)*2.2,y:t.y+1.2+s*1.4,z:t.z+(Math.random()-.5)*1.6,vx:i*3.2+(Math.random()-.5)*2,vy:(5.5+s*2.4)*n,vz:(Math.random()-.5)*2,startSize:(3.8+s*.8)*n,endSize:(13+s*2.2)*n,life:4.5+Math.random()*1.8,maxAlpha:.16,drag:1.9,buoyancy:.45,initialTint:e,selfGlow:.8})}spawnBurstLight(t,e,n,i){let s=this.burstLights[0],a=1/0;for(const o of this.burstLights){if(!o.active){s=o;break}const l=1-o.age/o.duration;l<a&&(a=l,s=o)}s.active=!0,s.age=0,s.duration=i,s.peakIntensity=n,s.color.copy(e),s.light.color.copy(e),s.light.position.copy(t),s.light.intensity=n*1200}}class Bd{constructor(t,e){G(this,"camera");G(this,"domElement");G(this,"position",new U);G(this,"velocity",new U);G(this,"forward",new U);G(this,"right",new U);G(this,"moveDir",new U);G(this,"yaw",0);G(this,"pitch",.28);G(this,"eyeHeight",2.15);G(this,"currentGroundY",1.75);G(this,"bobPhase",0);G(this,"onPier",!0);G(this,"keys",new Set);G(this,"touchStrafe",0);G(this,"touchForward",0);G(this,"activeLookPointerId",null);G(this,"isDragging",!1);G(this,"lastPointerX",0);G(this,"lastPointerY",0);G(this,"pointerLocked",!1);G(this,"onLockChangeCallback");G(this,"walkSpeed",10);G(this,"sprintSpeed",20.5);this.camera=t,this.domElement=e,this.camera.rotation.order="YXZ",this.teleportToVantage(fn[0]),this.bindEvents()}setOnPointerLockChange(t){this.onLockChangeCallback=t}setTouchMoveInput(t,e){this.touchStrafe=Math.max(-1,Math.min(1,t)),this.touchForward=Math.max(-1,Math.min(1,e))}isPointerLocked(){return this.pointerLocked}togglePointerLock(){var t,e;this.pointerLocked?document.exitPointerLock():(e=(t=this.domElement).requestPointerLock)==null||e.call(t)}teleportToVantage(t){const e=fi(t.x,t.z);this.position.set(t.x,e.height+this.eyeHeight,t.z),this.currentGroundY=e.height,this.onPier=e.onPier,this.velocity.set(0,0,0);const n=t.lookTarget[0]-this.position.x,i=t.lookTarget[1]-this.position.y,s=t.lookTarget[2]-this.position.z,a=Math.hypot(n,s);this.yaw=Math.atan2(-n,-s),this.pitch=Cr(Math.atan2(i,Math.max(a,.001))),this.applyCameraTransform(0)}update(t){const e=Math.min(t,.08);this.moveDir.set(0,0,0);const n=(this.keys.has("KeyW")||this.keys.has("ArrowUp")?1:0)-(this.keys.has("KeyS")||this.keys.has("ArrowDown")?1:0),i=(this.keys.has("KeyD")||this.keys.has("ArrowRight")?1:0)-(this.keys.has("KeyA")||this.keys.has("ArrowLeft")?1:0),s=n!==0?n:this.touchForward,a=i!==0?i:this.touchStrafe,o=Math.min(1,Math.hypot(s,a));this.forward.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),this.right.set(Math.cos(this.yaw),0,-Math.sin(this.yaw)),o>.04&&this.moveDir.addScaledVector(this.forward,s).addScaledVector(this.right,a).normalize();const l=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight"),h=n===0&&i===0&&o>.88,c=l||h,d=c?this.sprintSpeed:this.walkSpeed,f=o>.04?d*(n!==0||i!==0?1:o):0,m=1-Math.exp(-11*e);this.velocity.x+=(this.moveDir.x*f-this.velocity.x)*m,this.velocity.z+=(this.moveDir.z*f-this.velocity.z)*m;const g=this.velocity.x*e,_=this.velocity.z*e;if(Math.abs(g)>1e-5||Math.abs(_)>1e-5){const w=this.position.x+g,P=this.position.z+_,y=fi(w,P);if(!y.inWater&&!y.outOfBounds){const[x,R]=yd(w,P);this.position.x=x,this.position.z=R,this.onPier=y.onPier}else{const x=fi(w,this.position.z);!x.inWater&&!x.outOfBounds?(this.position.x=w,this.onPier=x.onPier):this.velocity.x=0;const R=fi(this.position.x,P);!R.inWater&&!R.outOfBounds?(this.position.z=P,this.onPier=R.onPier):this.velocity.z=0}}const p=fi(this.position.x,this.position.z);this.onPier=p.onPier;const u=1-Math.exp(-14*e);this.currentGroundY+=(p.height-this.currentGroundY)*u;const E=Math.hypot(this.velocity.x,this.velocity.z)>.35;let M=0;E?(this.bobPhase+=e*(c?11.5:7.8),M=Math.sin(this.bobPhase)*(c?.12:.075)):this.bobPhase=0,this.position.y=this.currentGroundY+this.eyeHeight,this.applyCameraTransform(M);let C=null,A=18;for(const w of fn){const P=Math.hypot(this.position.x-w.x,this.position.z-w.z);P<A&&(A=P,C=w.id)}return{x:this.position.x,y:this.position.y,z:this.position.z,onPier:this.onPier,isPointerLocked:this.pointerLocked,isMoving:E,nearestVantageId:C}}applyCameraTransform(t){this.camera.position.set(this.position.x,this.position.y+t,this.position.z),this.camera.rotation.y=this.yaw,this.camera.rotation.x=this.pitch,this.camera.rotation.z=0}bindEvents(){window.addEventListener("keydown",e=>{var i;const n=(i=e.target)==null?void 0:i.tagName;n==="INPUT"||n==="TEXTAREA"||this.keys.add(e.code)}),window.addEventListener("keyup",e=>{this.keys.delete(e.code)}),window.addEventListener("blur",()=>{this.keys.clear(),this.touchStrafe=0,this.touchForward=0,this.activeLookPointerId=null,this.isDragging=!1,this.domElement.classList.remove("dragging")}),this.domElement.addEventListener("pointerdown",e=>{this.pointerLocked||e.pointerType==="mouse"&&e.button!==0||this.activeLookPointerId===null&&(this.activeLookPointerId=e.pointerId,this.isDragging=!0,this.lastPointerX=e.clientX,this.lastPointerY=e.clientY,this.domElement.classList.add("dragging"))}),window.addEventListener("pointermove",e=>{if(this.pointerLocked){this.yaw-=e.movementX*.0022,this.pitch=Cr(this.pitch-e.movementY*.0022);return}if(!this.isDragging||e.pointerId!==this.activeLookPointerId)return;const n=e.clientX-this.lastPointerX,i=e.clientY-this.lastPointerY;this.lastPointerX=e.clientX,this.lastPointerY=e.clientY;const s=e.pointerType==="touch"?.0046:.0034;this.yaw-=n*s,this.pitch=Cr(this.pitch-i*s)});const t=e=>{e.pointerId===this.activeLookPointerId&&(this.activeLookPointerId=null,this.isDragging=!1,this.domElement.classList.remove("dragging"))};window.addEventListener("pointerup",t),window.addEventListener("pointercancel",t),this.domElement.addEventListener("dblclick",()=>{this.togglePointerLock()}),document.addEventListener("pointerlockchange",()=>{var e;this.pointerLocked=document.pointerLockElement===this.domElement,this.pointerLocked&&(this.isDragging=!1,this.domElement.classList.remove("dragging")),(e=this.onLockChangeCallback)==null||e.call(this,this.pointerLocked)})}}const Pr=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Od=`
  precision highp float;

  uniform sampler2D tDiffuse;
  uniform vec2 uTexelSize;
  uniform float uThreshold;
  uniform float uKnee;
  uniform int uUseKaris;

  varying vec2 vUv;

  vec3 softThreshold(vec3 col) {
    float br = max(col.r, max(col.g, col.b));
    float soft = br - uThreshold + uKnee;
    soft = clamp(soft, 0.0, 2.0 * uKnee);
    soft = soft * soft / max(4.0 * uKnee, 0.00001);
    float contrib = max(soft, br - uThreshold) / max(br, 0.00001);
    // Soft-compress extreme single-pixel HDR spikes so bloom stays silky and proportional
    vec3 res = col * contrib;
    float peak = max(res.r, max(res.g, res.b));
    if (peak > 2.2) {
      res *= (2.2 + (peak - 2.2) / (1.0 + (peak - 2.2) * 0.65)) / peak;
    }
    return res;
  }

  float karisWeight(vec3 c) {
    float luma = dot(c, vec3(0.2126, 0.7152, 0.0722));
    return 1.0 / (1.0 + luma);
  }

  void main() {
    vec2 ts = uTexelSize;

    // 13 symmetric taps forming 5 overlapping 2x2 groups (isotropic, zero axis bias)
    vec3 a = texture2D(tDiffuse, vUv + ts * vec2(-2.0,  2.0)).rgb;
    vec3 b = texture2D(tDiffuse, vUv + ts * vec2( 0.0,  2.0)).rgb;
    vec3 c = texture2D(tDiffuse, vUv + ts * vec2( 2.0,  2.0)).rgb;

    vec3 d = texture2D(tDiffuse, vUv + ts * vec2(-2.0,  0.0)).rgb;
    vec3 e = texture2D(tDiffuse, vUv).rgb;
    vec3 f = texture2D(tDiffuse, vUv + ts * vec2( 2.0,  0.0)).rgb;

    vec3 g = texture2D(tDiffuse, vUv + ts * vec2(-2.0, -2.0)).rgb;
    vec3 h = texture2D(tDiffuse, vUv + ts * vec2( 0.0, -2.0)).rgb;
    vec3 i = texture2D(tDiffuse, vUv + ts * vec2( 2.0, -2.0)).rgb;

    vec3 j = texture2D(tDiffuse, vUv + ts * vec2(-1.0,  1.0)).rgb;
    vec3 k = texture2D(tDiffuse, vUv + ts * vec2( 1.0,  1.0)).rgb;
    vec3 l = texture2D(tDiffuse, vUv + ts * vec2(-1.0, -1.0)).rgb;
    vec3 m = texture2D(tDiffuse, vUv + ts * vec2( 1.0, -1.0)).rgb;

    if (uUseKaris == 1) {
      a = softThreshold(a); b = softThreshold(b); c = softThreshold(c);
      d = softThreshold(d); e = softThreshold(e); f = softThreshold(f);
      g = softThreshold(g); h = softThreshold(h); i = softThreshold(i);
      j = softThreshold(j); k = softThreshold(k); l = softThreshold(l); m = softThreshold(m);

      vec3 g0 = (j + k + l + m) * 0.25;
      vec3 g1 = (a + b + d + e) * 0.25;
      vec3 g2 = (b + c + e + f) * 0.25;
      vec3 g3 = (d + e + g + h) * 0.25;
      vec3 g4 = (e + f + h + i) * 0.25;

      float w0 = karisWeight(g0) * 0.5;
      float w1 = karisWeight(g1) * 0.125;
      float w2 = karisWeight(g2) * 0.125;
      float w3 = karisWeight(g3) * 0.125;
      float w4 = karisWeight(g4) * 0.125;
      float wSum = max(w0 + w1 + w2 + w3 + w4, 0.00001);

      vec3 outCol = (g0 * w0 + g1 * w1 + g2 * w2 + g3 * w3 + g4 * w4) / wSum;
      gl_FragColor = vec4(outCol, 1.0);
    } else {
      vec3 outCol = e * 0.125;
      outCol += (a + c + g + i) * 0.03125;
      outCol += (b + d + f + h) * 0.0625;
      outCol += (j + k + l + m) * 0.125;
      gl_FragColor = vec4(outCol, 1.0);
    }
  }
`,zd=`
  precision highp float;

  uniform sampler2D tDiffuse;
  uniform vec2 uFilterRadius;
  uniform float uWeight;

  varying vec2 vUv;

  void main() {
    float x = uFilterRadius.x;
    float y = uFilterRadius.y;

    vec3 a = texture2D(tDiffuse, vec2(vUv.x - x, vUv.y + y)).rgb;
    vec3 b = texture2D(tDiffuse, vec2(vUv.x,     vUv.y + y)).rgb;
    vec3 c = texture2D(tDiffuse, vec2(vUv.x + x, vUv.y + y)).rgb;

    vec3 d = texture2D(tDiffuse, vec2(vUv.x - x, vUv.y)).rgb;
    vec3 e = texture2D(tDiffuse, vec2(vUv.x,     vUv.y)).rgb;
    vec3 f = texture2D(tDiffuse, vec2(vUv.x + x, vUv.y)).rgb;

    vec3 g = texture2D(tDiffuse, vec2(vUv.x - x, vUv.y - y)).rgb;
    vec3 h = texture2D(tDiffuse, vec2(vUv.x,     vUv.y - y)).rgb;
    vec3 i = texture2D(tDiffuse, vec2(vUv.x + x, vUv.y - y)).rgb;

    vec3 tent = e * 4.0;
    tent += (b + d + f + h) * 2.0;
    tent += (a + c + g + i);
    tent *= (1.0 / 16.0);

    gl_FragColor = vec4(tent * uWeight, 1.0);
  }
`,kd=`
  precision highp float;

  uniform sampler2D tScene;
  uniform sampler2D tBloom;
  uniform float uStrength;

  varying vec2 vUv;

  void main() {
    vec4 sceneCol = texture2D(tScene, vUv);
    vec3 bloomCol = texture2D(tBloom, vUv).rgb;
    gl_FragColor = vec4(sceneCol.rgb + bloomCol * uStrength, sceneCol.a);
  }
`;class Gd extends ii{constructor(e,n=.72,i=1.15,s=.28){super();G(this,"strength");G(this,"radius");G(this,"threshold");G(this,"knee");G(this,"mipCount",5);G(this,"mipTargets",[]);G(this,"mipSizes",[]);G(this,"downsampleMaterial");G(this,"upsampleMaterial");G(this,"compositeMaterial");G(this,"fsQuad");this.strength=n,this.radius=i,this.threshold=s,this.knee=.42,this.downsampleMaterial=new de({vertexShader:Pr,fragmentShader:Od,uniforms:{tDiffuse:{value:null},uTexelSize:{value:new Bt},uThreshold:{value:this.threshold},uKnee:{value:this.knee},uUseKaris:{value:1}},depthTest:!1,depthWrite:!1}),this.upsampleMaterial=new de({vertexShader:Pr,fragmentShader:zd,uniforms:{tDiffuse:{value:null},uFilterRadius:{value:new Bt},uWeight:{value:.75}},blending:2,transparent:!0,depthTest:!1,depthWrite:!1}),this.compositeMaterial=new de({vertexShader:Pr,fragmentShader:kd,uniforms:{tScene:{value:null},tBloom:{value:null},uStrength:{value:this.strength}},depthTest:!1,depthWrite:!1}),this.fsQuad=new Hr(this.downsampleMaterial);let a=Math.max(2,Math.floor(e.x/2)),o=Math.max(2,Math.floor(e.y/2));for(let l=0;l<this.mipCount;l++){const h=new an(a,o,{type:1016,minFilter:1006,magFilter:1006,wrapS:1001,wrapT:1001,depthBuffer:!1,stencilBuffer:!1});this.mipTargets.push(h),this.mipSizes.push(new Bt(a,o)),a=Math.max(2,Math.floor(a/2)),o=Math.max(2,Math.floor(o/2))}}setSize(e,n){let i=Math.max(2,Math.floor(e/2)),s=Math.max(2,Math.floor(n/2));for(let a=0;a<this.mipCount;a++)this.mipTargets[a].setSize(i,s),this.mipSizes[a].set(i,s),i=Math.max(2,Math.floor(i/2)),s=Math.max(2,Math.floor(s/2))}render(e,n,i){const s=e.autoClear;e.autoClear=!1,this.fsQuad.material=this.downsampleMaterial,this.downsampleMaterial.uniforms.uThreshold.value=this.threshold,this.downsampleMaterial.uniforms.uKnee.value=this.knee;let a=i.texture,o=i.width,l=i.height;for(let c=0;c<this.mipCount;c++){const d=this.mipTargets[c];this.downsampleMaterial.uniforms.tDiffuse.value=a,this.downsampleMaterial.uniforms.uTexelSize.value.set(1/o,1/l),this.downsampleMaterial.uniforms.uUseKaris.value=c===0?1:0,e.setRenderTarget(d),e.clear(),this.fsQuad.render(e),a=d.texture,o=this.mipSizes[c].x,l=this.mipSizes[c].y}const h=[.85,.78,.68,.56];this.fsQuad.material=this.upsampleMaterial;for(let c=this.mipCount-1;c>0;c--){const d=this.mipTargets[c],f=this.mipTargets[c-1],m=this.mipSizes[c];this.upsampleMaterial.uniforms.tDiffuse.value=d.texture,this.upsampleMaterial.uniforms.uFilterRadius.value.set(this.radius/m.x,this.radius/m.y),this.upsampleMaterial.uniforms.uWeight.value=h[c-1]??.65,e.setRenderTarget(f),this.fsQuad.render(e)}this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.tScene.value=i.texture,this.compositeMaterial.uniforms.tBloom.value=this.mipTargets[0].texture,this.compositeMaterial.uniforms.uStrength.value=this.strength,e.setRenderTarget(this.renderToScreen?null:n),e.clear(),this.fsQuad.render(e),e.autoClear=s}dispose(){for(const e of this.mipTargets)e.dispose();this.downsampleMaterial.dispose(),this.upsampleMaterial.dispose(),this.compositeMaterial.dispose(),this.fsQuad.dispose()}}const Vd=`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Hd=`
  precision highp float;

  uniform vec3 uMoonDir;
  varying vec3 vDir;

  void main() {
    vec3 d = normalize(vDir);
    float h = clamp(d.y, 0.0, 1.0);

    vec3 horizonColor = vec3(0.048, 0.075, 0.145);
    vec3 midColor = vec3(0.016, 0.032, 0.082);
    vec3 zenithColor = vec3(0.004, 0.008, 0.026);

    vec3 col = mix(horizonColor, midColor, smoothstep(0.0, 0.24, h));
    col = mix(col, zenithColor, smoothstep(0.2, 0.78, h));

    // Subtle, serene winter moon glow (kept well below bloom blowout so fireworks own the sky)
    vec3 mDir = normalize(uMoonDir);
    float moonDot = max(dot(d, mDir), 0.0);
    float moonHalo = pow(moonDot, 14.0) * 0.045 + pow(moonDot, 110.0) * 0.11;
    float moonDisk = smoothstep(0.99932, 0.99958, moonDot);
    // Gentle crescent shadow offset for a realistic, understated moon
    vec3 shadowDir = normalize(mDir + vec3(0.015, 0.008, 0.0));
    float shadowCut = smoothstep(0.99928, 0.99956, max(dot(d, shadowDir), 0.0));
    float crescent = clamp(moonDisk - shadowCut * 0.78, 0.0, 1.0);

    col += vec3(0.32, 0.42, 0.62) * moonHalo;
    col = mix(col, vec3(0.46, 0.52, 0.64), crescent);

    gl_FragColor = vec4(col, 1.0);
  }
`,Wd=`
  attribute float aSize;
  attribute float aPhase;
  attribute float aTwinkleAmp;
  uniform float uTime;
  uniform float uPixelRatio;
  varying vec3 vColor;
  varying float vTwinkle;

  void main() {
    vColor = color;
    // ~90% of stars are completely steady (aTwinkleAmp == 0.0);
    // only a faint handful softly breathe in brightness.
    float wave = 0.5 + 0.5 * sin(uTime * (0.45 + mod(aPhase, 0.55)) + aPhase * 6.2831);
    vTwinkle = 1.0 - aTwinkleAmp * (1.0 - wave);
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    // Keep point sizes >= 2.6 physical px so radial Gaussian stays smoothly anti-aliased
    // without sub-pixel rasterization flicker when panning the camera.
    gl_PointSize = clamp(aSize * uPixelRatio, 2.6 * uPixelRatio, 5.4 * uPixelRatio);
    gl_Position = projectionMatrix * mvPos;
  }
`,Xd=`
  precision mediump float;
  varying vec3 vColor;
  varying float vTwinkle;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d2 = dot(uv, uv);
    if (d2 >= 0.25) discard;
    float edgeMask = smoothstep(0.24, 0.02, d2);
    float core = exp(-d2 * 22.0) * edgeMask;
    gl_FragColor = vec4(vColor * vTwinkle, core);
  }
`;function qd(r){const t=new We;t.name="NightSky";const e=new U(-.62,.44,-.65).normalize();r.fog=new Or("#080d1b",.0038);const n=new xi(360,32,24),i=new de({vertexShader:Vd,fragmentShader:Hd,uniforms:{uMoonDir:{value:e}},side:1,depthWrite:!1,fog:!1}),s=new ae(n,i);t.add(s);const a=Wr(2027),o=2600,l=new Float32Array(o*3),h=new Float32Array(o*3),c=new Float32Array(o),d=new Float32Array(o),f=new Float32Array(o),m=[new it("#ffffff"),new it("#cfe4ff"),new it("#ffe8c7"),new it("#b6d0ff")];for(let A=0;A<o;A++){const w=a()*Math.PI*2,P=.05+a()*.95,y=Math.acos(P),x=320;l[A*3]=x*Math.sin(y)*Math.cos(w),l[A*3+1]=x*Math.cos(y),l[A*3+2]=x*Math.sin(y)*Math.sin(w);const R=m[Math.floor(a()*m.length)],z=Math.pow(a(),2.4),B=.14+z*.44;h[A*3]=R.r*B,h[A*3+1]=R.g*B,h[A*3+2]=R.b*B,c[A]=2.6+z*2.4,d[A]=a()*10;const X=P<.18?.04:0;f[A]=a()<.1?.07+a()*.08+X:X}const g=new Ae;g.setAttribute("position",new Qt(l,3)),g.setAttribute("color",new Qt(h,3)),g.setAttribute("aSize",new Qt(c,1)),g.setAttribute("aPhase",new Qt(d,1)),g.setAttribute("aTwinkleAmp",new Qt(f,1));const _={uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio,2)}},p=new de({vertexShader:Wd,fragmentShader:Xd,uniforms:_,vertexColors:!0,transparent:!0,depthWrite:!1,blending:2,fog:!1}),u=new $i(g,p);t.add(u);const T=new uo("#3b558a","#0c121e",.62);r.add(T);const E=new mo("#9ab8f2",.55);return E.position.copy(e).multiplyScalar(180),r.add(E),{group:t,onResize:A=>{_.uPixelRatio.value=A},update:(A,w)=>{_.uTime.value=A,s.position.copy(w),u.position.copy(w)}}}function Lr(r){const t=Math.max(0,Math.floor(r)),e=Math.floor(t/60),n=t%60;return`${e}:${n.toString().padStart(2,"0")}`}function Yd(){var i,s;const r=(((i=window.matchMedia)==null?void 0:i.call(window,"(pointer: coarse)").matches)??!1)||(((s=window.matchMedia)==null?void 0:s.call(window,"(any-pointer: coarse)").matches)??!1),t="ontouchstart"in window||navigator.maxTouchPoints>0,e=/Android|iPhone|iPad|iPod|Mobile|Tablet/i.test(navigator.userAgent),n=t&&Math.min(window.innerWidth,window.innerHeight)<=1024;return e||r&&t||n}async function Nr(){const r=document.documentElement;try{document.fullscreenElement||(r.requestFullscreen?await r.requestFullscreen({navigationUI:"hide"}):r.webkitRequestFullscreen&&await r.webkitRequestFullscreen())}catch{}try{const t=screen.orientation;t!=null&&t.lock&&await t.lock("landscape")}catch{}}async function $d(){if(document.fullscreenElement)try{await document.exitFullscreen()}catch{}else await Nr()}function Kd(r,t,e,n){const i=Yd();i&&document.body.classList.add("is-mobile");const s=document.createElement("div");s.className="hud-root";const a=document.createElement("div");a.className="pointer-reticle";const o=document.createElement("button");o.className="hud-restore-hint",o.type="button",o.textContent=i?"Show Controls":"Press H to show controls";const l=fn.map((W,Tt)=>`<button class="vantage-btn" data-vantage-id="${W.id}" title="Press ${Tt+1}">${Tt+1}. ${W.name}</button>`).join(""),h=["Act I","Act II","Act III","Finale"],c=pn.map((W,Tt)=>`<button class="act-pill" data-act-id="${W.id}">${h[Tt]}</button>`).join(""),d=pn.slice(1).map(W=>`<div class="scrubber-marker" style="left: ${(W.startTime/Cn*100).toFixed(2)}%" title="${W.title}"></div>`).join(""),f=i?"Left Thumb: Walk &amp; Jog<br />Right Thumb: Drag to Look Skyward<br />Tap Vantage Points to Fast-Travel":`<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> Walk &nbsp;•&nbsp; <kbd>Shift</kbd> Sprint<br />
       <kbd>Drag</kbd> or <kbd>Dbl-Click</kbd> Look Skyward<br />
       <kbd>1</kbd>–<kbd>6</kbd> Vantage &nbsp;•&nbsp; <kbd>Space</kbd> Pause &nbsp;•&nbsp; <kbd>F</kbd> Finale &nbsp;•&nbsp; <kbd>H</kbd> Hide UI`;s.innerHTML=`
    <div class="hud-header hud-glass">
      <div class="hud-eyebrow">Happy New Year 2027</div>
      <div class="hud-act-title" id="hud-act-title">${pn[0].title}</div>
      <div class="hud-act-subtitle" id="hud-act-subtitle">${pn[0].subtitle}</div>
      <div class="hud-position-badge" id="hud-position-badge">Lakeside Pier • Elev 1.8m</div>
    </div>

    <div class="welcome-toast hud-glass" id="welcome-toast">
      <strong>Happy New Year 2027!</strong> &nbsp;Walk with WASD • Drag or Double-Click to Look • Shift to Sprint
    </div>

    <div class="hud-controls-wrap">
      <div class="hud-top-actions">
        <button class="pill-btn hud-glass active" id="btn-sound" title="Toggle 3D Spatial Audio">🔊 Sound On</button>
        ${i?'<button class="pill-btn hud-glass" id="btn-fullscreen" title="Fullscreen Landscape">⛶ Fullscreen</button>':'<button class="pill-btn hud-glass" id="btn-lock" title="Lock mouse for FPS sky-look (Esc to release)">🎯 Lock Mouse</button>'}
        <button class="pill-btn hud-glass" id="btn-panel-toggle" title="Toggle Vantage & Settings Panel">${i?"☰ Controls":"✕ Controls"}</button>
      </div>

      <div class="hud-panel hud-glass ${i?"collapsed":""}" id="hud-panel">
        <div>
          <div class="panel-section-title">Walkable Vantage Points</div>
          <div class="vantage-grid">${l}</div>
        </div>

        <div class="slider-row">
          <div class="slider-header">
            <span>Spatial Audio Volume</span>
            <span id="val-volume">65%</span>
          </div>
          <input type="range" id="slider-volume" min="0" max="100" value="65" />
        </div>

        <div class="slider-row">
          <div class="slider-header">
            <span>Firework Bloom</span>
            <span id="val-bloom">0.72</span>
          </div>
          <input type="range" id="slider-bloom" min="0.0" max="1.6" step="0.04" value="0.72" />
        </div>

        <div class="slider-row">
          <div class="slider-header">
            <span>Smoke Haze</span>
            <span id="val-smoke">55%</span>
          </div>
          <input type="range" id="slider-smoke" min="0" max="100" value="55" />
        </div>

        ${i?'<button class="vantage-btn hide-ui-mobile-btn" id="btn-hide-ui">👁 Hide Controls for Pure View</button>':""}

        <div class="controls-legend">${f}</div>
      </div>
    </div>

    ${i?`
      <div class="touch-joystick" id="touch-joystick" aria-label="Walk joystick">
        <div class="joystick-ring">
          <div class="joystick-knob" id="joystick-knob"></div>
        </div>
        <div class="joystick-label">WALK</div>
      </div>
      `:""}

    <div class="hud-timeline hud-glass">
      <div class="timeline-top">
        <div class="transport-group">
          <button class="icon-btn" id="btn-play">⏸ Pause</button>
          <button class="icon-btn" id="btn-restart" title="Restart Choreographed Show">↺ Restart</button>
          <button class="icon-btn finale-btn" id="btn-finale" title="Jump to Act IV Grand Finale (F)">✨ 2027 Finale</button>
        </div>

        <div class="act-pills">${c}</div>

        <div class="time-readout" id="time-readout">0:00 / ${Lr(Cn)}</div>
      </div>

      <div class="scrubber-wrap">
        <div class="scrubber-track" id="scrubber-track">
          <div class="scrubber-fill" id="scrubber-fill"></div>
          ${d}
          <div class="scrubber-thumb" id="scrubber-thumb"></div>
        </div>
      </div>
    </div>
  `,document.body.appendChild(s),document.body.appendChild(a),document.body.appendChild(o);let m=!i,g=!1,_=null,p=null;if(i){_=document.createElement("div"),_.className="mobile-overlay mobile-start-overlay",_.innerHTML=`
      <div class="mobile-card hud-glass">
        <div class="mobile-card-eyebrow">Happy New Year 2027</div>
        <h1 class="mobile-card-title">3D Alpine Fireworks Show</h1>
        <p class="mobile-card-desc">
          Walk around the moonlit lake &amp; mountains while watching a 4-act choreographed show with 3D spatial sound.
        </p>
        <button class="mobile-start-btn" id="btn-mobile-start">✨ Tap to Start Fullscreen</button>
        <div class="mobile-card-note">Enters fullscreen landscape mode • Left thumb walks • Drag to look</div>
      </div>
    `,document.body.appendChild(_),p=document.createElement("div"),p.className="mobile-overlay mobile-rotate-overlay hidden",p.innerHTML=`
      <div class="mobile-card hud-glass">
        <div class="rotate-icon">📱</div>
        <h2 class="mobile-card-title">Rotate to Landscape</h2>
        <p class="mobile-card-desc">
          Turn your phone sideways for the full panoramic mountain &amp; fireworks view.
        </p>
        <div class="mobile-rotate-actions">
          <button class="mobile-start-btn" id="btn-rotate-fullscreen">⛶ Try Fullscreen Landscape</button>
          <button class="mobile-ghost-btn" id="btn-continue-portrait">Continue in portrait</button>
        </div>
      </div>
    `,document.body.appendChild(p);const W=()=>{if(!p||!m)return;const v=window.innerHeight>window.innerWidth*1.05;p.classList.toggle("hidden",!v||g)};_.querySelector("#btn-mobile-start").addEventListener("click",async()=>{e.unlock(),await Nr(),m=!0,r.restart(),_==null||_.classList.add("fade-out"),window.setTimeout(()=>_==null?void 0:_.remove(),420),W()}),p.querySelector("#btn-rotate-fullscreen").addEventListener("click",async()=>{e.unlock(),await Nr(),W()}),p.querySelector("#btn-continue-portrait").addEventListener("click",()=>{g=!0,p==null||p.classList.add("hidden")}),window.addEventListener("resize",W),window.addEventListener("orientationchange",W)}const u=s.querySelector("#hud-act-title"),T=s.querySelector("#hud-act-subtitle"),E=s.querySelector("#hud-position-badge"),M=s.querySelector("#welcome-toast"),C=s.querySelector("#btn-sound"),A=s.querySelector("#btn-lock"),w=s.querySelector("#btn-fullscreen"),P=s.querySelector("#btn-hide-ui"),y=s.querySelector("#btn-panel-toggle"),x=s.querySelector("#hud-panel"),R=s.querySelector("#slider-volume"),z=s.querySelector("#val-volume"),B=s.querySelector("#slider-bloom"),X=s.querySelector("#val-bloom"),Z=s.querySelector("#slider-smoke"),q=s.querySelector("#val-smoke"),Q=s.querySelector("#btn-play"),V=s.querySelector("#btn-restart"),ot=s.querySelector("#btn-finale"),pt=s.querySelector("#time-readout"),yt=s.querySelector("#scrubber-track"),Nt=s.querySelector("#scrubber-fill"),Zt=s.querySelector("#scrubber-thumb"),$=Array.from(s.querySelectorAll(".vantage-btn[data-vantage-id]")),nt=Array.from(s.querySelectorAll(".act-pill"));window.setTimeout(()=>{M.classList.add("fade-out")},8e3);let _t=!1;const st=W=>{_t=W,s.classList.toggle("hud-hidden",W),o.classList.toggle("visible",W)};if(o.addEventListener("click",()=>{_t&&st(!1)}),A&&(t.setOnPointerLockChange(W=>{a.classList.toggle("visible",W),A.classList.toggle("active",W),A.textContent=W?"🔓 Mouse Locked (Esc)":"🎯 Lock Mouse"}),A.addEventListener("click",()=>{e.unlock(),t.togglePointerLock()})),w){const W=()=>{const Tt=!!document.fullscreenElement;w.classList.toggle("active",Tt),w.textContent=Tt?"⛶ Exit FS":"⛶ Fullscreen"};document.addEventListener("fullscreenchange",W),w.addEventListener("click",()=>{e.unlock(),$d()})}P&&P.addEventListener("click",()=>{st(!0)});const St=s.querySelector("#touch-joystick"),wt=s.querySelector("#joystick-knob");if(St&&wt){let W=null;const Tt=38,dt=(N,K)=>{const j=St.getBoundingClientRect(),Y=j.left+j.width*.5,mt=j.top+j.height*.5;let rt=N-Y,ht=K-mt;const zt=Math.hypot(rt,ht);zt>Tt&&(rt=rt/zt*Tt,ht=ht/zt*Tt),wt.style.transform=`translate(${rt.toFixed(1)}px, ${ht.toFixed(1)}px)`,t.setTouchMoveInput(rt/Tt,-ht/Tt)},b=()=>{W=null,St.classList.remove("active"),wt.style.transform="translate(0px, 0px)",t.setTouchMoveInput(0,0)};St.addEventListener("pointerdown",N=>{var K;N.stopPropagation(),e.unlock(),W=N.pointerId,St.classList.add("active"),(K=St.setPointerCapture)==null||K.call(St,N.pointerId),dt(N.clientX,N.clientY)}),St.addEventListener("pointermove",N=>{N.pointerId===W&&(N.stopPropagation(),dt(N.clientX,N.clientY))});const v=N=>{N.pointerId===W&&(N.stopPropagation(),b())};St.addEventListener("pointerup",v),St.addEventListener("pointercancel",v)}C.addEventListener("click",()=>{const W=!e.isEnabled();e.setEnabled(W),C.classList.toggle("active",W),C.textContent=W?"🔊 Sound On":"🔇 Muted"}),y.addEventListener("click",()=>{const W=x.classList.toggle("collapsed");y.textContent=W?"☰ Controls":"✕ Controls"}),$.forEach(W=>{W.addEventListener("click",()=>{e.unlock();const Tt=W.dataset.vantageId,dt=fn.find(b=>b.id===Tt);dt&&(t.teleportToVantage(dt),i&&(x.classList.add("collapsed"),y.textContent="☰ Controls"))})}),R.addEventListener("input",()=>{const W=Number(R.value);z.textContent=`${W}%`,e.setVolume(W/100)}),B.addEventListener("input",()=>{const W=Number(B.value);X.textContent=W.toFixed(2),n.onBloomChange(W)}),Z.addEventListener("input",()=>{const W=Number(Z.value);q.textContent=`${W}%`,n.onSmokeChange(W/100)});const Pt=()=>{Q.textContent=r.isPlaying()?"⏸ Pause":"▶ Play"};Q.addEventListener("click",()=>{e.unlock(),r.togglePlaying(),Pt()}),V.addEventListener("click",()=>{e.unlock(),r.restart(),Pt()}),ot.addEventListener("click",()=>{e.unlock(),r.jumpToAct(3),Pt()}),nt.forEach(W=>{W.addEventListener("click",()=>{e.unlock();const Tt=Number(W.dataset.actId??0);r.jumpToAct(Tt),Pt()})});let ee=!1;const kt=W=>{const Tt=yt.getBoundingClientRect(),dt=Math.max(0,Math.min(1,(W-Tt.left)/Math.max(Tt.width,1)));r.seekTo(dt*Cn,!0)};yt.addEventListener("pointerdown",W=>{W.stopPropagation(),e.unlock(),ee=!0,kt(W.clientX)}),window.addEventListener("pointermove",W=>{ee&&kt(W.clientX)}),window.addEventListener("pointerup",()=>{ee=!1}),window.addEventListener("keydown",W=>{var dt;const Tt=(dt=W.target)==null?void 0:dt.tagName;if(!(Tt==="INPUT"||Tt==="TEXTAREA")){if(W.code==="KeyH")st(!_t);else if(W.code==="Space")W.preventDefault(),e.unlock(),r.togglePlaying(),Pt();else if(W.code==="KeyF")e.unlock(),r.jumpToAct(3),Pt();else if(W.code.startsWith("Digit")){const b=Number(W.code.slice(5))-1;b>=0&&b<fn.length&&(e.unlock(),t.teleportToVantage(fn[b]))}}});let re=-1,L=-1,Te,Ot="";return{update:W=>{var Y;const Tt=r.getTime(),dt=Math.min(100,Tt/Cn*100);Nt.style.width=`${dt.toFixed(2)}%`,Zt.style.left=`${dt.toFixed(2)}%`;const b=Math.floor(Tt);b!==L&&(L=b,pt.textContent=`${Lr(Tt)} / ${Lr(Cn)}`);const v=r.getCurrentAct();v.id!==re&&(re=v.id,u.textContent=v.title,T.textContent=v.subtitle,nt.forEach(mt=>{mt.classList.toggle("active",Number(mt.dataset.actId)===v.id)})),W.nearestVantageId!==Te&&(Te=W.nearestVantageId,$.forEach(mt=>{mt.classList.toggle("active",mt.dataset.vantageId===W.nearestVantageId)}));const N=Math.max(0,W.y-2.15),j=`${W.onPier?"Lakeside Pier":((Y=fn.find(mt=>mt.id===W.nearestVantageId))==null?void 0:Y.name)??"Alpine Valley"} • Elev ${N.toFixed(1)}m`;j!==Ot&&(Ot=j,E.textContent=j)}}}function Zd(){var P;const r=document.getElementById("app");if(!r)return;const t=new io;t.background=new it("#040814");const e=new De(64,window.innerWidth/window.innerHeight,.2,650),n=new td({antialias:!0,powerPreference:"high-performance"}),i="ontouchstart"in window||navigator.maxTouchPoints>0||(((P=window.matchMedia)==null?void 0:P.call(window,"(pointer: coarse)").matches)??!1),s=i?1.5:2,a=Math.min(window.devicePixelRatio,s);n.setPixelRatio(a),n.setSize(window.innerWidth,window.innerHeight),n.toneMapping=4,n.toneMappingExposure=1.08,r.appendChild(n.domElement);const o=new od(n),l=new hd(t,e);o.addPass(l);const h=new Gd(new Bt(window.innerWidth*a,window.innerHeight*a),.72,1.25,.26);o.addPass(h);const c=new cd;o.addPass(c);const d=qd(t);t.add(d.group);const f=_d();t.add(f.group);const m=bd();t.add(m.group);const g=new Bd(e,n.domElement),_=new ud,p=()=>{_.unlock(),window.removeEventListener("pointerdown",p),window.removeEventListener("keydown",p)};window.addEventListener("pointerdown",p,{passive:!0}),window.addEventListener("keydown",p,{passive:!0});const u=new Nd(t,m.barges,_,i),T=new fd(u),E=Kd(T,g,_,{onBloomChange:y=>{h.strength=y},onSmokeChange:y=>{u.smoke.setIntensity(y)}}),M=()=>{const y=window.innerWidth,x=window.innerHeight,R=Math.min(window.devicePixelRatio,s);e.aspect=y/x,e.updateProjectionMatrix(),n.setPixelRatio(R),n.setSize(y,x),o.setSize(y,x),h.setSize(y*R,x*R),u.pool.onResize(x,R),u.smoke.onResize(x,R),d.onResize(R)};window.addEventListener("resize",M),window.addEventListener("orientationchange",()=>{M(),window.setTimeout(M,160)}),document.addEventListener("fullscreenchange",()=>{M(),window.setTimeout(M,120)});let C=performance.now(),A=0;const w=y=>{requestAnimationFrame(w);const x=Math.min((y-C)*.001,.1);C=y,A+=x;const R=g.update(x);_.updateListener(e),T.update(x);const z=u.update(x,A);d.update(A,e.position),f.update(A),m.update(A,e.position,z),E.update(R),o.render()};requestAnimationFrame(w)}Zd();
