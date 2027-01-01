var La=Object.defineProperty;var Ia=(r,t,e)=>t in r?La(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var k=(r,t,e)=>Ia(r,typeof t!="symbol"?t+"":t,e);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Fe="srgb",jn="srgb-linear",Zi="linear",te="srgb";const ns="300 es";class Qn{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}}const Te=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],er=Math.PI/180,Nr=180/Math.PI;function vi(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Te[r&255]+Te[r>>8&255]+Te[r>>16&255]+Te[r>>24&255]+"-"+Te[t&255]+Te[t>>8&255]+"-"+Te[t>>16&15|64]+Te[t>>24&255]+"-"+Te[e&63|128]+Te[e>>8&255]+"-"+Te[e>>16&255]+Te[e>>24&255]+Te[n&255]+Te[n>>8&255]+Te[n>>16&255]+Te[n>>24&255]).toLowerCase()}function Wt(r,t,e){return Math.max(t,Math.min(e,r))}function Fa(r,t){return(r%t+t)%t}function nr(r,t,e){return(1-e)*r+e*t}function si(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Pe(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}class Vt{constructor(t=0,e=0){Vt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ft{constructor(t,e,n,i,s,a,o,l,c){Ft.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c)}set(t,e,n,i,s,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],m=n[5],g=n[8],_=i[0],p=i[3],u=i[6],b=i[1],y=i[4],M=i[7],R=i[2],w=i[5],E=i[8];return s[0]=a*_+o*b+l*R,s[3]=a*p+o*y+l*w,s[6]=a*u+o*M+l*E,s[1]=c*_+h*b+f*R,s[4]=c*p+h*y+f*w,s[7]=c*u+h*M+f*E,s[2]=d*_+m*b+g*R,s[5]=d*p+m*y+g*w,s[8]=d*u+m*M+g*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,d=o*l-h*s,m=c*s-a*l,g=e*f+n*d+i*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=f*_,t[1]=(i*c-h*n)*_,t[2]=(o*n-i*a)*_,t[3]=d*_,t[4]=(h*e-i*l)*_,t[5]=(i*s-o*e)*_,t[6]=m*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ir.makeScale(t,e)),this}rotate(t){return this.premultiply(ir.makeRotation(-t)),this}translate(t,e){return this.premultiply(ir.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ir=new Ft;function ra(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Ki(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Ua(){const r=Ki("canvas");return r.style.display="block",r}const is={};function Yn(r){r in is||(is[r]=!0,console.warn(r))}function Na(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function Ba(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function za(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const rs=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ss=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ka(){const r={enabled:!0,workingColorSpace:jn,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===te&&(i.r=an(i.r),i.g=an(i.g),i.b=an(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===te&&(i.r=Zn(i.r),i.g=Zn(i.g),i.b=Zn(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===""?Zi:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[jn]:{primaries:t,whitePoint:n,transfer:Zi,toXYZ:rs,fromXYZ:ss,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:t,whitePoint:n,transfer:te,toXYZ:rs,fromXYZ:ss,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}}),r}const $t=ka();function an(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Zn(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let In;class Oa{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{In===void 0&&(In=Ki("canvas")),In.width=t.width,In.height=t.height;const n=In.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=In}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ki("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=an(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(an(e[n]/255)*255):e[n]=an(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ga=0;class sa{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ga++}),this.uuid=vi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(rr(i[a].image)):s.push(rr(i[a]))}else s=rr(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function rr(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Oa.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Va=0;class we extends Qn{constructor(t=we.DEFAULT_IMAGE,e=we.DEFAULT_MAPPING,n=1001,i=1001,s=1006,a=1008,o=1023,l=1009,c=we.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Va++}),this.uuid=vi(),this.name="",this.source=new sa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1e3:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1e3:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}we.DEFAULT_IMAGE=null;we.DEFAULT_MAPPING=300;we.DEFAULT_ANISOTROPY=1;class ne{constructor(t=0,e=0,n=0,i=1){ne.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],m=l[5],g=l[9],_=l[2],p=l[6],u=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,M=(m+1)/2,R=(u+1)/2,w=(h+d)/4,E=(f+_)/4,A=(g+p)/4;return y>M&&y>R?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=w/n,s=E/n):M>R?M<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(M),n=w/i,s=A/i):R<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(R),n=E/s,i=A/s),this.set(n,i,s,e),this}let b=Math.sqrt((p-g)*(p-g)+(f-_)*(f-_)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(p-g)/b,this.y=(f-_)/b,this.z=(d-h)/b,this.w=Math.acos((c+m+u-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this.w=Wt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this.w=Wt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ha extends Qn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ne(0,0,t,e),this.scissorTest=!1,this.viewport=new ne(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new we(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new sa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class on extends Ha{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class aa extends we{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Wa extends we{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class xi{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],f=n[i+3];const d=s[a+0],m=s[a+1],g=s[a+2],_=s[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=d,t[e+1]=m,t[e+2]=g,t[e+3]=_;return}if(f!==_||l!==d||c!==m||h!==g){let p=1-o;const u=l*d+c*m+h*g+f*_,b=u>=0?1:-1,y=1-u*u;if(y>Number.EPSILON){const R=Math.sqrt(y),w=Math.atan2(R,u*b);p=Math.sin(p*w)/R,o=Math.sin(o*w)/R}const M=o*b;if(l=l*p+d*M,c=c*p+m*M,h=h*p+g*M,f=f*p+_*M,p===1-o){const R=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=R,c*=R,h*=R,f*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,s,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],f=s[a],d=s[a+1],m=s[a+2],g=s[a+3];return t[e]=o*g+h*f+l*m-c*d,t[e+1]=l*g+h*d+c*f-o*m,t[e+2]=c*g+h*m+o*d-l*f,t[e+3]=h*g-o*f-l*d-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),f=o(s/2),d=l(n/2),m=l(i/2),g=l(s/2);switch(a){case"XYZ":this._x=d*h*f+c*m*g,this._y=c*m*f-d*h*g,this._z=c*h*g+d*m*f,this._w=c*h*f-d*m*g;break;case"YXZ":this._x=d*h*f+c*m*g,this._y=c*m*f-d*h*g,this._z=c*h*g-d*m*f,this._w=c*h*f+d*m*g;break;case"ZXY":this._x=d*h*f-c*m*g,this._y=c*m*f+d*h*g,this._z=c*h*g+d*m*f,this._w=c*h*f-d*m*g;break;case"ZYX":this._x=d*h*f-c*m*g,this._y=c*m*f+d*h*g,this._z=c*h*g-d*m*f,this._w=c*h*f+d*m*g;break;case"YZX":this._x=d*h*f+c*m*g,this._y=c*m*f+d*h*g,this._z=c*h*g-d*m*f,this._w=c*h*f-d*m*g;break;case"XZY":this._x=d*h*f-c*m*g,this._y=c*m*f-d*h*g,this._z=c*h*g+d*m*f,this._w=c*h*f+d*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+o+f;if(d>0){const m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-l)*m,this._y=(s-c)*m,this._z=(a-i)*m}else if(n>o&&n>f){const m=2*Math.sqrt(1+n-o-f);this._w=(h-l)/m,this._x=.25*m,this._y=(i+a)/m,this._z=(s+c)/m}else if(o>f){const m=2*Math.sqrt(1+o-n-f);this._w=(s-c)/m,this._x=(i+a)/m,this._y=.25*m,this._z=(l+h)/m}else{const m=2*Math.sqrt(1+f-n-o);this._w=(a-i)/m,this._x=(s+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Wt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const m=1-e;return this._w=m*a+e*this._w,this._x=m*n+e*this._x,this._y=m*i+e*this._y,this._z=m*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*f+this._w*d,this._x=n*f+this._x*d,this._y=i*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(as.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(as.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-s*i),f=2*(s*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-s*f,this.z=i+l*f+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return sr.copy(this).projectOnVector(t),this.sub(sr)}reflect(t){return this.sub(sr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const sr=new I,as=new xi;class Dn{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ge.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ge.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Ge.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ge):Ge.fromBufferAttribute(s,a),Ge.applyMatrix4(t.matrixWorld),this.expandByPoint(Ge);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ti.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ti.copy(n.boundingBox)),Ti.applyMatrix4(t.matrixWorld),this.union(Ti)}const i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ge),Ge.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ai),Ei.subVectors(this.max,ai),Fn.subVectors(t.a,ai),Un.subVectors(t.b,ai),Nn.subVectors(t.c,ai),cn.subVectors(Un,Fn),hn.subVectors(Nn,Un),Sn.subVectors(Fn,Nn);let e=[0,-cn.z,cn.y,0,-hn.z,hn.y,0,-Sn.z,Sn.y,cn.z,0,-cn.x,hn.z,0,-hn.x,Sn.z,0,-Sn.x,-cn.y,cn.x,0,-hn.y,hn.x,0,-Sn.y,Sn.x,0];return!ar(e,Fn,Un,Nn,Ei)||(e=[1,0,0,0,1,0,0,0,1],!ar(e,Fn,Un,Nn,Ei))?!1:(wi.crossVectors(cn,hn),e=[wi.x,wi.y,wi.z],ar(e,Fn,Un,Nn,Ei))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ge).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ge).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(je[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),je[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),je[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),je[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),je[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),je[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),je[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),je[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(je),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const je=[new I,new I,new I,new I,new I,new I,new I,new I],Ge=new I,Ti=new Dn,Fn=new I,Un=new I,Nn=new I,cn=new I,hn=new I,Sn=new I,ai=new I,Ei=new I,wi=new I,yn=new I;function ar(r,t,e,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){yn.fromArray(r,s);const o=i.x*Math.abs(yn.x)+i.y*Math.abs(yn.y)+i.z*Math.abs(yn.z),l=t.dot(yn),c=e.dot(yn),h=n.dot(yn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Xa=new Dn,oi=new I,or=new I;class ln{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Xa.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;oi.subVectors(t,this.center);const e=oi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(oi,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(or.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(oi.copy(t.center).add(or)),this.expandByPoint(oi.copy(t.center).sub(or))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Je=new I,lr=new I,Ai=new I,un=new I,cr=new I,Ci=new I,hr=new I;class oa{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Je)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Je.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Je.copy(this.origin).addScaledVector(this.direction,e),Je.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){lr.copy(t).add(e).multiplyScalar(.5),Ai.copy(e).sub(t).normalize(),un.copy(this.origin).sub(lr);const s=t.distanceTo(e)*.5,a=-this.direction.dot(Ai),o=un.dot(this.direction),l=-un.dot(Ai),c=un.lengthSq(),h=Math.abs(1-a*a);let f,d,m,g;if(h>0)if(f=a*l-o,d=a*o-l,g=s*h,f>=0)if(d>=-g)if(d<=g){const _=1/h;f*=_,d*=_,m=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=s,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-a*s+o)),d=f>0?-s:Math.min(Math.max(-s,-l),s),m=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-s,-l),s),m=d*(d+2*l)+c):(f=Math.max(0,-(a*s+o)),d=f>0?s:Math.min(Math.max(-s,-l),s),m=-f*f+d*(d+2*l)+c);else d=a>0?-s:s,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(lr).addScaledVector(Ai,d),m}intersectSphere(t,e){Je.subVectors(t.center,this.origin);const n=Je.dot(this.direction),i=Je.dot(Je)-n*n,s=t.radius*t.radius;if(i>s)return null;const a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Je)!==null}intersectTriangle(t,e,n,i,s){cr.subVectors(e,t),Ci.subVectors(n,t),hr.crossVectors(cr,Ci);let a=this.direction.dot(hr),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;un.subVectors(this.origin,t);const l=o*this.direction.dot(Ci.crossVectors(un,Ci));if(l<0)return null;const c=o*this.direction.dot(cr.cross(un));if(c<0||l+c>a)return null;const h=-o*un.dot(hr);return h<0?null:this.at(h/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ie{constructor(t,e,n,i,s,a,o,l,c,h,f,d,m,g,_,p){ie.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c,h,f,d,m,g,_,p)}set(t,e,n,i,s,a,o,l,c,h,f,d,m,g,_,p){const u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=i,u[1]=s,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=f,u[14]=d,u[3]=m,u[7]=g,u[11]=_,u[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ie().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Bn.setFromMatrixColumn(t,0).length(),s=1/Bn.setFromMatrixColumn(t,1).length(),a=1/Bn.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){const d=a*h,m=a*f,g=o*h,_=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=m+g*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=g+m*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*h,m=l*f,g=c*h,_=c*f;e[0]=d+_*o,e[4]=g*o-m,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=m*o-g,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*h,m=l*f,g=c*h,_=c*f;e[0]=d-_*o,e[4]=-a*f,e[8]=g+m*o,e[1]=m+g*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*h,m=a*f,g=o*h,_=o*f;e[0]=l*h,e[4]=g*c-m,e[8]=d*c+_,e[1]=l*f,e[5]=_*c+d,e[9]=m*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,m=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-d*f,e[8]=g*f+m,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*f+g,e[10]=d-_*f}else if(t.order==="XZY"){const d=a*l,m=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+_,e[5]=a*h,e[9]=m*f-g,e[2]=g*f-m,e[6]=o*h,e[10]=_*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qa,t,Ya)}lookAt(t,e,n){const i=this.elements;return Le.subVectors(t,e),Le.lengthSq()===0&&(Le.z=1),Le.normalize(),dn.crossVectors(n,Le),dn.lengthSq()===0&&(Math.abs(n.z)===1?Le.x+=1e-4:Le.z+=1e-4,Le.normalize(),dn.crossVectors(n,Le)),dn.normalize(),Ri.crossVectors(Le,dn),i[0]=dn.x,i[4]=Ri.x,i[8]=Le.x,i[1]=dn.y,i[5]=Ri.y,i[9]=Le.y,i[2]=dn.z,i[6]=Ri.z,i[10]=Le.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],m=n[13],g=n[2],_=n[6],p=n[10],u=n[14],b=n[3],y=n[7],M=n[11],R=n[15],w=i[0],E=i[4],A=i[8],v=i[12],x=i[1],P=i[5],B=i[9],U=i[13],O=i[2],W=i[6],V=i[10],$=i[14],G=i[3],et=i[7],tt=i[11],ut=i[15];return s[0]=a*w+o*x+l*O+c*G,s[4]=a*E+o*P+l*W+c*et,s[8]=a*A+o*B+l*V+c*tt,s[12]=a*v+o*U+l*$+c*ut,s[1]=h*w+f*x+d*O+m*G,s[5]=h*E+f*P+d*W+m*et,s[9]=h*A+f*B+d*V+m*tt,s[13]=h*v+f*U+d*$+m*ut,s[2]=g*w+_*x+p*O+u*G,s[6]=g*E+_*P+p*W+u*et,s[10]=g*A+_*B+p*V+u*tt,s[14]=g*v+_*U+p*$+u*ut,s[3]=b*w+y*x+M*O+R*G,s[7]=b*E+y*P+M*W+R*et,s[11]=b*A+y*B+M*V+R*tt,s[15]=b*v+y*U+M*$+R*ut,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],m=t[14],g=t[3],_=t[7],p=t[11],u=t[15];return g*(+s*l*f-i*c*f-s*o*d+n*c*d+i*o*m-n*l*m)+_*(+e*l*m-e*c*d+s*a*d-i*a*m+i*c*h-s*l*h)+p*(+e*c*f-e*o*m-s*a*f+n*a*m+s*o*h-n*c*h)+u*(-i*o*h-e*l*f+e*o*d+i*a*f-n*a*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],m=t[11],g=t[12],_=t[13],p=t[14],u=t[15],b=f*p*c-_*d*c+_*l*m-o*p*m-f*l*u+o*d*u,y=g*d*c-h*p*c-g*l*m+a*p*m+h*l*u-a*d*u,M=h*_*c-g*f*c+g*o*m-a*_*m-h*o*u+a*f*u,R=g*f*l-h*_*l-g*o*d+a*_*d+h*o*p-a*f*p,w=e*b+n*y+i*M+s*R;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/w;return t[0]=b*E,t[1]=(_*d*s-f*p*s-_*i*m+n*p*m+f*i*u-n*d*u)*E,t[2]=(o*p*s-_*l*s+_*i*c-n*p*c-o*i*u+n*l*u)*E,t[3]=(f*l*s-o*d*s-f*i*c+n*d*c+o*i*m-n*l*m)*E,t[4]=y*E,t[5]=(h*p*s-g*d*s+g*i*m-e*p*m-h*i*u+e*d*u)*E,t[6]=(g*l*s-a*p*s-g*i*c+e*p*c+a*i*u-e*l*u)*E,t[7]=(a*d*s-h*l*s+h*i*c-e*d*c-a*i*m+e*l*m)*E,t[8]=M*E,t[9]=(g*f*s-h*_*s-g*n*m+e*_*m+h*n*u-e*f*u)*E,t[10]=(a*_*s-g*o*s+g*n*c-e*_*c-a*n*u+e*o*u)*E,t[11]=(h*o*s-a*f*s-h*n*c+e*f*c+a*n*m-e*o*m)*E,t[12]=R*E,t[13]=(h*_*i-g*f*i+g*n*d-e*_*d-h*n*p+e*f*p)*E,t[14]=(g*o*i-a*_*i-g*n*l+e*_*l+a*n*p-e*o*p)*E,t[15]=(a*f*i-h*o*i+h*n*l-e*f*l-a*n*d+e*o*d)*E,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,f=o+o,d=s*c,m=s*h,g=s*f,_=a*h,p=a*f,u=o*f,b=l*c,y=l*h,M=l*f,R=n.x,w=n.y,E=n.z;return i[0]=(1-(_+u))*R,i[1]=(m+M)*R,i[2]=(g-y)*R,i[3]=0,i[4]=(m-M)*w,i[5]=(1-(d+u))*w,i[6]=(p+b)*w,i[7]=0,i[8]=(g+y)*E,i[9]=(p-b)*E,i[10]=(1-(d+_))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=Bn.set(i[0],i[1],i[2]).length();const a=Bn.set(i[4],i[5],i[6]).length(),o=Bn.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Ve.copy(this);const c=1/s,h=1/a,f=1/o;return Ve.elements[0]*=c,Ve.elements[1]*=c,Ve.elements[2]*=c,Ve.elements[4]*=h,Ve.elements[5]*=h,Ve.elements[6]*=h,Ve.elements[8]*=f,Ve.elements[9]*=f,Ve.elements[10]*=f,e.setFromRotationMatrix(Ve),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,i,s,a,o=2e3){const l=this.elements,c=2*s/(e-t),h=2*s/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i);let m,g;if(o===2e3)m=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===2001)m=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,a,o=2e3){const l=this.elements,c=1/(e-t),h=1/(n-i),f=1/(a-s),d=(e+t)*c,m=(n+i)*h;let g,_;if(o===2e3)g=(a+s)*f,_=-2*f;else if(o===2001)g=s*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Bn=new I,Ve=new ie,qa=new I(0,0,0),Ya=new I(1,1,1),dn=new I,Ri=new I,Le=new I,os=new ie,ls=new xi;class qe{constructor(t=0,e=0,n=0,i=qe.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],f=i[2],d=i[6],m=i[10];switch(e){case"XYZ":this._y=Math.asin(Wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Wt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Wt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Wt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Wt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return os.makeRotationFromQuaternion(t),this.setFromRotationMatrix(os,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ls.setFromEuler(this),this.setFromQuaternion(ls,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}qe.DEFAULT_ORDER="XYZ";class la{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let $a=0;const cs=new I,zn=new xi,Qe=new ie,Pi=new I,li=new I,Za=new I,Ka=new xi,hs=new I(1,0,0),us=new I(0,1,0),ds=new I(0,0,1),fs={type:"added"},ja={type:"removed"},kn={type:"childadded",child:null},ur={type:"childremoved",child:null};class de extends Qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$a++}),this.uuid=vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=de.DEFAULT_UP.clone();const t=new I,e=new qe,n=new xi,i=new I(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ie},normalMatrix:{value:new Ft}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=de.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=de.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new la,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zn.setFromAxisAngle(t,e),this.quaternion.multiply(zn),this}rotateOnWorldAxis(t,e){return zn.setFromAxisAngle(t,e),this.quaternion.premultiply(zn),this}rotateX(t){return this.rotateOnAxis(hs,t)}rotateY(t){return this.rotateOnAxis(us,t)}rotateZ(t){return this.rotateOnAxis(ds,t)}translateOnAxis(t,e){return cs.copy(t).applyQuaternion(this.quaternion),this.position.add(cs.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hs,t)}translateY(t){return this.translateOnAxis(us,t)}translateZ(t){return this.translateOnAxis(ds,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qe.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Pi.copy(t):Pi.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),li.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qe.lookAt(li,Pi,this.up):Qe.lookAt(Pi,li,this.up),this.quaternion.setFromRotationMatrix(Qe),i&&(Qe.extractRotation(i.matrixWorld),zn.setFromRotationMatrix(Qe),this.quaternion.premultiply(zn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fs),kn.child=t,this.dispatchEvent(kn),kn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ja),ur.child=t,this.dispatchEvent(ur),ur.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qe.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qe.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qe),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fs),kn.child=t,this.dispatchEvent(kn),kn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(li,t,Za),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(li,Ka,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];s(t.shapes,f)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(s(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),d=a(t.skeletons),m=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}de.DEFAULT_UP=new I(0,1,0);de.DEFAULT_MATRIX_AUTO_UPDATE=!0;de.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const He=new I,tn=new I,dr=new I,en=new I,On=new I,Gn=new I,ps=new I,fr=new I,pr=new I,mr=new I,gr=new ne,_r=new ne,vr=new ne;class We{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),He.subVectors(t,e),i.cross(He);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){He.subVectors(i,e),tn.subVectors(n,e),dr.subVectors(t,e);const a=He.dot(He),o=He.dot(tn),l=He.dot(dr),c=tn.dot(tn),h=tn.dot(dr),f=a*c-o*o;if(f===0)return s.set(0,0,0),null;const d=1/f,m=(c*l-o*h)*d,g=(a*h-o*l)*d;return s.set(1-m-g,g,m)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,en)===null?!1:en.x>=0&&en.y>=0&&en.x+en.y<=1}static getInterpolation(t,e,n,i,s,a,o,l){return this.getBarycoord(t,e,n,i,en)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,en.x),l.addScaledVector(a,en.y),l.addScaledVector(o,en.z),l)}static getInterpolatedAttribute(t,e,n,i,s,a){return gr.setScalar(0),_r.setScalar(0),vr.setScalar(0),gr.fromBufferAttribute(t,e),_r.fromBufferAttribute(t,n),vr.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(gr,s.x),a.addScaledVector(_r,s.y),a.addScaledVector(vr,s.z),a}static isFrontFacing(t,e,n,i){return He.subVectors(n,e),tn.subVectors(t,e),He.cross(tn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return He.subVectors(this.c,this.b),tn.subVectors(this.a,this.b),He.cross(tn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return We.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return We.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return We.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return We.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return We.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let a,o;On.subVectors(i,n),Gn.subVectors(s,n),fr.subVectors(t,n);const l=On.dot(fr),c=Gn.dot(fr);if(l<=0&&c<=0)return e.copy(n);pr.subVectors(t,i);const h=On.dot(pr),f=Gn.dot(pr);if(h>=0&&f<=h)return e.copy(i);const d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(On,a);mr.subVectors(t,s);const m=On.dot(mr),g=Gn.dot(mr);if(g>=0&&m<=g)return e.copy(s);const _=m*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Gn,o);const p=h*g-m*f;if(p<=0&&f-h>=0&&m-g>=0)return ps.subVectors(s,i),o=(f-h)/(f-h+(m-g)),e.copy(i).addScaledVector(ps,o);const u=1/(p+_+d);return a=_*u,o=d*u,e.copy(n).addScaledVector(On,a).addScaledVector(Gn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const ca={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fn={h:0,s:0,l:0},Di={h:0,s:0,l:0};function xr(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class ot{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$t.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=$t.workingColorSpace){return this.r=t,this.g=e,this.b=n,$t.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=$t.workingColorSpace){if(t=Fa(t,1),e=Wt(e,0,1),n=Wt(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=xr(a,s,t+1/3),this.g=xr(a,s,t),this.b=xr(a,s,t-1/3)}return $t.toWorkingColorSpace(this,i),this}setStyle(t,e=Fe){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fe){const n=ca[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=an(t.r),this.g=an(t.g),this.b=an(t.b),this}copyLinearToSRGB(t){return this.r=Zn(t.r),this.g=Zn(t.g),this.b=Zn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fe){return $t.fromWorkingColorSpace(Ee.copy(this),t),Math.round(Wt(Ee.r*255,0,255))*65536+Math.round(Wt(Ee.g*255,0,255))*256+Math.round(Wt(Ee.b*255,0,255))}getHexString(t=Fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$t.workingColorSpace){$t.fromWorkingColorSpace(Ee.copy(this),e);const n=Ee.r,i=Ee.g,s=Ee.b,a=Math.max(n,i,s),o=Math.min(n,i,s);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(i-s)/f+(i<s?6:0);break;case i:l=(s-n)/f+2;break;case s:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=$t.workingColorSpace){return $t.fromWorkingColorSpace(Ee.copy(this),e),t.r=Ee.r,t.g=Ee.g,t.b=Ee.b,t}getStyle(t=Fe){$t.fromWorkingColorSpace(Ee.copy(this),t);const e=Ee.r,n=Ee.g,i=Ee.b;return t!==Fe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(fn),this.setHSL(fn.h+t,fn.s+e,fn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(fn),t.getHSL(Di);const n=nr(fn.h,Di.h,e),i=nr(fn.s,Di.s,e),s=nr(fn.l,Di.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ee=new ot;ot.NAMES=ca;let Ja=0;class ti extends Qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ja++}),this.uuid=vi(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(e){const s=i(t.textures),a=i(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ha extends ti{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qe,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ue=new I,Li=new Vt;class Gt{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Li.fromBufferAttribute(this,e),Li.applyMatrix3(t),this.setXY(e,Li.x,Li.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyMatrix3(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyMatrix4(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyNormalMatrix(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.transformDirection(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=si(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Pe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=si(e,this.array)),e}setX(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=si(e,this.array)),e}setY(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=si(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=si(e,this.array)),e}setW(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),i=Pe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),i=Pe(i,this.array),s=Pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==35044&&(t.usage=this.usage),t}}class ua extends Gt{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class da extends Gt{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ce extends Gt{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Qa=0;const ze=new ie,Mr=new de,Vn=new I,Ie=new Dn,ci=new Dn,Me=new I;class ye extends Qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qa++}),this.uuid=vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ra(t)?da:ua)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Ft().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ze.makeRotationFromQuaternion(t),this.applyMatrix4(ze),this}rotateX(t){return ze.makeRotationX(t),this.applyMatrix4(ze),this}rotateY(t){return ze.makeRotationY(t),this.applyMatrix4(ze),this}rotateZ(t){return ze.makeRotationZ(t),this.applyMatrix4(ze),this}translate(t,e,n){return ze.makeTranslation(t,e,n),this.applyMatrix4(ze),this}scale(t,e,n){return ze.makeScale(t,e,n),this.applyMatrix4(ze),this}lookAt(t){return Mr.lookAt(t),Mr.updateMatrix(),this.applyMatrix4(Mr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vn).negate(),this.translate(Vn.x,Vn.y,Vn.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ce(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];Ie.setFromBufferAttribute(s),this.morphTargetsRelative?(Me.addVectors(this.boundingBox.min,Ie.min),this.boundingBox.expandByPoint(Me),Me.addVectors(this.boundingBox.max,Ie.max),this.boundingBox.expandByPoint(Me)):(this.boundingBox.expandByPoint(Ie.min),this.boundingBox.expandByPoint(Ie.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ln);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(Ie.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];ci.setFromBufferAttribute(o),this.morphTargetsRelative?(Me.addVectors(Ie.min,ci.min),Ie.expandByPoint(Me),Me.addVectors(Ie.max,ci.max),Ie.expandByPoint(Me)):(Ie.expandByPoint(ci.min),Ie.expandByPoint(ci.max))}Ie.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)Me.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Me));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Me.fromBufferAttribute(o,c),l&&(Vn.fromBufferAttribute(t,c),Me.add(Vn)),i=Math.max(i,n.distanceToSquared(Me))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Gt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let A=0;A<n.count;A++)o[A]=new I,l[A]=new I;const c=new I,h=new I,f=new I,d=new Vt,m=new Vt,g=new Vt,_=new I,p=new I;function u(A,v,x){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,v),f.fromBufferAttribute(n,x),d.fromBufferAttribute(s,A),m.fromBufferAttribute(s,v),g.fromBufferAttribute(s,x),h.sub(c),f.sub(c),m.sub(d),g.sub(d);const P=1/(m.x*g.y-g.x*m.y);isFinite(P)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(f,-m.y).multiplyScalar(P),p.copy(f).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(P),o[A].add(_),o[v].add(_),o[x].add(_),l[A].add(p),l[v].add(p),l[x].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let A=0,v=b.length;A<v;++A){const x=b[A],P=x.start,B=x.count;for(let U=P,O=P+B;U<O;U+=3)u(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const y=new I,M=new I,R=new I,w=new I;function E(A){R.fromBufferAttribute(i,A),w.copy(R);const v=o[A];y.copy(v),y.sub(R.multiplyScalar(R.dot(v))).normalize(),M.crossVectors(w,v);const P=M.dot(l[A])<0?-1:1;a.setXYZW(A,y.x,y.y,y.z,P)}for(let A=0,v=b.length;A<v;++A){const x=b[A],P=x.start,B=x.count;for(let U=P,O=P+B;U<O;U+=3)E(t.getX(U+0)),E(t.getX(U+1)),E(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Gt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);const i=new I,s=new I,a=new I,o=new I,l=new I,c=new I,h=new I,f=new I;if(t)for(let d=0,m=t.count;d<m;d+=3){const g=t.getX(d+0),_=t.getX(d+1),p=t.getX(d+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),a.fromBufferAttribute(e,p),h.subVectors(a,s),f.subVectors(i,s),h.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,m=e.count;d<m;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,s),f.subVectors(i,s),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Me.fromBufferAttribute(t,e),Me.normalize(),t.setXYZ(e,Me.x,Me.y,Me.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h);let m=0,g=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?m=l[_]*o.data.stride+o.offset:m=l[_]*h;for(let u=0;u<h;u++)d[g++]=c[m++]}return new Gt(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ye,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,f=c.length;h<f;h++){const d=c[h],m=t(d,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){const m=c[f];h.push(m.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],f=s[c];for(let d=0,m=f.length;d<m;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ms=new ie,bn=new oa,Ii=new ln,gs=new I,Fi=new I,Ui=new I,Ni=new I,Sr=new I,Bi=new I,_s=new I,zi=new I;class se extends de{constructor(t=new ye,e=new ha){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(s&&o){Bi.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],f=s[l];h!==0&&(Sr.fromBufferAttribute(f,t),a?Bi.addScaledVector(Sr,h):Bi.addScaledVector(Sr.sub(e),h))}e.add(Bi)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ii.copy(n.boundingSphere),Ii.applyMatrix4(s),bn.copy(t.ray).recast(t.near),!(Ii.containsPoint(bn.origin)===!1&&(bn.intersectSphere(Ii,gs)===null||bn.origin.distanceToSquared(gs)>(t.far-t.near)**2))&&(ms.copy(s).invert(),bn.copy(t.ray).applyMatrix4(ms),!(n.boundingBox!==null&&bn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,bn)))}_computeIntersections(t,e,n){let i;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,d=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const p=d[g],u=a[p.materialIndex],b=Math.max(p.start,m.start),y=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let M=b,R=y;M<R;M+=3){const w=o.getX(M),E=o.getX(M+1),A=o.getX(M+2);i=ki(this,u,t,n,c,h,f,w,E,A),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let p=g,u=_;p<u;p+=3){const b=o.getX(p),y=o.getX(p+1),M=o.getX(p+2);i=ki(this,a,t,n,c,h,f,b,y,M),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const p=d[g],u=a[p.materialIndex],b=Math.max(p.start,m.start),y=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let M=b,R=y;M<R;M+=3){const w=M,E=M+1,A=M+2;i=ki(this,u,t,n,c,h,f,w,E,A),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let p=g,u=_;p<u;p+=3){const b=p,y=p+1,M=p+2;i=ki(this,a,t,n,c,h,f,b,y,M),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}}function to(r,t,e,n,i,s,a,o){let l;if(t.side===1?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,t.side===0,o),l===null)return null;zi.copy(o),zi.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(zi);return c<e.near||c>e.far?null:{distance:c,point:zi.clone(),object:r}}function ki(r,t,e,n,i,s,a,o,l,c){r.getVertexPosition(o,Fi),r.getVertexPosition(l,Ui),r.getVertexPosition(c,Ni);const h=to(r,t,e,n,Fi,Ui,Ni,_s);if(h){const f=new I;We.getBarycoord(_s,Fi,Ui,Ni,f),i&&(h.uv=We.getInterpolatedAttribute(i,o,l,c,f,new Vt)),s&&(h.uv1=We.getInterpolatedAttribute(s,o,l,c,f,new Vt)),a&&(h.normal=We.getInterpolatedAttribute(a,o,l,c,f,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new I,materialIndex:0};We.getNormal(Fi,Ui,Ni,d.normal),h.face=d,h.barycoord=f}return h}class $e extends ye{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],f=[];let d=0,m=0;g("z","y","x",-1,-1,n,e,t,a,s,0),g("z","y","x",1,-1,n,e,-t,a,s,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(f,2));function g(_,p,u,b,y,M,R,w,E,A,v){const x=M/E,P=R/A,B=M/2,U=R/2,O=w/2,W=E+1,V=A+1;let $=0,G=0;const et=new I;for(let tt=0;tt<V;tt++){const ut=tt*P-U;for(let wt=0;wt<W;wt++){const Ut=wt*x-B;et[_]=Ut*b,et[p]=ut*y,et[u]=O,c.push(et.x,et.y,et.z),et[_]=0,et[p]=0,et[u]=w>0?1:-1,h.push(et.x,et.y,et.z),f.push(wt/E),f.push(1-tt/A),$+=1}}for(let tt=0;tt<A;tt++)for(let ut=0;ut<E;ut++){const wt=d+ut+W*tt,Ut=d+ut+W*(tt+1),Z=d+(ut+1)+W*(tt+1),it=d+(ut+1)+W*tt;l.push(wt,Ut,it),l.push(Ut,Z,it),G+=6}o.addGroup(m,G,v),m+=G,d+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Jn(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ce(r){const t={};for(let e=0;e<r.length;e++){const n=Jn(r[e]);for(const i in n)t[i]=n[i]}return t}function eo(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function fa(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}const Gr={clone:Jn,merge:Ce};var no=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,io=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class fe extends ti{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=no,this.fragmentShader=io,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Jn(t.uniforms),this.uniformsGroups=eo(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class pa extends de{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=2e3}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const pn=new I,vs=new Vt,xs=new Vt;class Ue extends pa{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Nr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(er*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Nr*2*Math.atan(Math.tan(er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){pn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(pn.x,pn.y).multiplyScalar(-t/pn.z),pn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pn.x,pn.y).multiplyScalar(-t/pn.z)}getViewSize(t,e){return this.getViewBounds(t,vs,xs),e.subVectors(xs,vs)}setViewOffset(t,e,n,i,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(er*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Hn=-90,Wn=1;class ro extends de{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ue(Hn,Wn,t,e);i.layers=this.layers,this.add(i);const s=new Ue(Hn,Wn,t,e);s.layers=this.layers,this.add(s);const a=new Ue(Hn,Wn,t,e);a.layers=this.layers,this.add(a);const o=new Ue(Hn,Wn,t,e);o.layers=this.layers,this.add(o);const l=new Ue(Hn,Wn,t,e);l.layers=this.layers,this.add(l);const c=new Ue(Hn,Wn,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,o,l]=e;for(const c of e)this.remove(c);if(t===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(f,d,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class ma extends we{constructor(t,e,n,i,s,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:301,super(t,e,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class so extends on{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ma(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:1006}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new $e(5,5,5),s=new fe({name:"CubemapFromEquirect",uniforms:Jn(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=e;const a=new se(i,s),o=e.minFilter;return e.minFilter===1008&&(e.minFilter=1006),new ro(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}}class Vr{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ot(t),this.density=e}clone(){return new Vr(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ao extends de{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qe,this.environmentIntensity=1,this.environmentRotation=new qe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class oo extends we{constructor(t=null,e=1,n=1,i,s,a,o,l,c=1003,h=1003,f,d){super(null,a,o,l,c,h,i,s,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ms extends Gt{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Xn=new ie,Ss=new ie,Oi=[],ys=new Dn,lo=new ie,hi=new se,ui=new ln;class gi extends se{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ms(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,lo)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Dn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xn),ys.copy(t.boundingBox).applyMatrix4(Xn),this.boundingBox.union(ys)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ln),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xn),ui.copy(t.boundingSphere).applyMatrix4(Xn),this.boundingSphere.union(ui)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(hi.geometry=this.geometry,hi.material=this.material,hi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ui.copy(this.boundingSphere),ui.applyMatrix4(n),t.ray.intersectsSphere(ui)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Xn),Ss.multiplyMatrices(n,Xn),hi.matrixWorld=Ss,hi.raycast(t,Oi);for(let a=0,o=Oi.length;a<o;a++){const l=Oi[a];l.instanceId=s,l.object=this,e.push(l)}Oi.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ms(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new oo(new Float32Array(i*this.count),i,this.count,1028,1015));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const yr=new I,co=new I,ho=new Ft;class An{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=yr.subVectors(n,e).cross(co.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(yr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||ho.getNormalMatrix(t),i=this.coplanarPoint(yr).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Tn=new ln,Gi=new I;class Hr{constructor(t=new An,e=new An,n=new An,i=new An,s=new An,a=new An){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2e3){const n=this.planes,i=t.elements,s=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],f=i[6],d=i[7],m=i[8],g=i[9],_=i[10],p=i[11],u=i[12],b=i[13],y=i[14],M=i[15];if(n[0].setComponents(l-s,d-c,p-m,M-u).normalize(),n[1].setComponents(l+s,d+c,p+m,M+u).normalize(),n[2].setComponents(l+a,d+h,p+g,M+b).normalize(),n[3].setComponents(l-a,d-h,p-g,M-b).normalize(),n[4].setComponents(l-o,d-f,p-_,M-y).normalize(),e===2e3)n[5].setComponents(l+o,d+f,p+_,M+y).normalize();else if(e===2001)n[5].setComponents(o,f,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Tn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Tn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Tn)}intersectsSprite(t){return Tn.center.set(0,0,0),Tn.radius=.7071067811865476,Tn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Tn)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Gi.x=i.normal.x>0?t.max.x:t.min.x,Gi.y=i.normal.y>0?t.max.y:t.min.y,Gi.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Gi)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ga extends ti{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const bs=new ie,Br=new oa,Vi=new ln,Hi=new I;class ji extends de{constructor(t=new ye,e=new ga){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vi.copy(n.boundingSphere),Vi.applyMatrix4(i),Vi.radius+=s,t.ray.intersectsSphere(Vi)===!1)return;bs.copy(i).invert(),Br.copy(t.ray).applyMatrix4(bs);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let g=d,_=m;g<_;g++){const p=c.getX(g);Hi.fromBufferAttribute(f,p),Ts(Hi,p,l,i,t,e,this)}}else{const d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let g=d,_=m;g<_;g++)Hi.fromBufferAttribute(f,g),Ts(Hi,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Ts(r,t,e,n,i,s,a){const o=Br.distanceSqToPoint(r);if(o<e){const l=new I;Br.closestPointToPoint(r,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Xe extends de{constructor(){super(),this.isGroup=!0,this.type="Group"}}class _i extends we{constructor(t,e,n,i,s,a,o,l,c){super(t,e,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class _a extends we{constructor(t,e,n,i,s,a,o,l,c,h=1026){if(h!==1026&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===1026&&(n=1014),n===void 0&&h===1027&&(n=1020),super(null,i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:1003,this.minFilter=l!==void 0?l:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class vn extends ye{constructor(t=1,e=1,n=1,i=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],f=[],d=[],m=[];let g=0;const _=[],p=n/2;let u=0;b(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ce(f,3)),this.setAttribute("normal",new ce(d,3)),this.setAttribute("uv",new ce(m,2));function b(){const M=new I,R=new I;let w=0;const E=(e-t)/n;for(let A=0;A<=s;A++){const v=[],x=A/s,P=x*(e-t)+t;for(let B=0;B<=i;B++){const U=B/i,O=U*l+o,W=Math.sin(O),V=Math.cos(O);R.x=P*W,R.y=-x*n+p,R.z=P*V,f.push(R.x,R.y,R.z),M.set(W,E,V).normalize(),d.push(M.x,M.y,M.z),m.push(U,1-x),v.push(g++)}_.push(v)}for(let A=0;A<i;A++)for(let v=0;v<s;v++){const x=_[v][A],P=_[v+1][A],B=_[v+1][A+1],U=_[v][A+1];(t>0||v!==0)&&(h.push(x,P,U),w+=3),(e>0||v!==s-1)&&(h.push(P,B,U),w+=3)}c.addGroup(u,w,0),u+=w}function y(M){const R=g,w=new Vt,E=new I;let A=0;const v=M===!0?t:e,x=M===!0?1:-1;for(let B=1;B<=i;B++)f.push(0,p*x,0),d.push(0,x,0),m.push(.5,.5),g++;const P=g;for(let B=0;B<=i;B++){const O=B/i*l+o,W=Math.cos(O),V=Math.sin(O);E.x=v*V,E.y=p*x,E.z=v*W,f.push(E.x,E.y,E.z),d.push(0,x,0),w.x=W*.5+.5,w.y=V*.5*x+.5,m.push(w.x,w.y),g++}for(let B=0;B<i;B++){const U=R+B,O=P+B;M===!0?h.push(O,O+1,U):h.push(O+1,O,U),A+=3}c.addGroup(u,A,M===!0?1:2),u+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Wr extends vn{constructor(t=1,e=1,n=32,i=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Wr(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ei extends ye{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,f=t/o,d=e/l,m=[],g=[],_=[],p=[];for(let u=0;u<h;u++){const b=u*d-a;for(let y=0;y<c;y++){const M=y*f-s;g.push(M,-b,0),_.push(0,0,1),p.push(y/o),p.push(1-u/l)}}for(let u=0;u<l;u++)for(let b=0;b<o;b++){const y=b+c*u,M=b+c*(u+1),R=b+1+c*(u+1),w=b+1+c*u;m.push(y,M,w),m.push(M,R,w)}this.setIndex(m),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(_,3)),this.setAttribute("uv",new ce(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ei(t.width,t.height,t.widthSegments,t.heightSegments)}}class Mi extends ye{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],f=new I,d=new I,m=[],g=[],_=[],p=[];for(let u=0;u<=n;u++){const b=[],y=u/n;let M=0;u===0&&a===0?M=.5/e:u===n&&l===Math.PI&&(M=-.5/e);for(let R=0;R<=e;R++){const w=R/e;f.x=-t*Math.cos(i+w*s)*Math.sin(a+y*o),f.y=t*Math.cos(a+y*o),f.z=t*Math.sin(i+w*s)*Math.sin(a+y*o),g.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),p.push(w+M,1-y),b.push(c++)}h.push(b)}for(let u=0;u<n;u++)for(let b=0;b<e;b++){const y=h[u][b+1],M=h[u][b],R=h[u+1][b],w=h[u+1][b+1];(u!==0||a>0)&&m.push(y,M,w),(u!==n-1||l<Math.PI)&&m.push(M,R,w)}this.setIndex(m),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(_,3)),this.setAttribute("uv",new ce(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class uo extends fe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ze extends ti{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class fo extends ti{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class po extends ti{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Xr extends de{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ot(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class mo extends Xr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const br=new ie,Es=new I,ws=new I;class va{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Vt(512,512),this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hr,this._frameExtents=new Vt(1,1),this._viewportCount=1,this._viewports=[new ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Es.setFromMatrixPosition(t.matrixWorld),e.position.copy(Es),ws.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ws),e.updateMatrixWorld(),br.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(br),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(br)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const As=new ie,di=new I,Tr=new I;class go extends va{constructor(){super(new Ue(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Vt(4,2),this._viewportCount=6,this._viewports=[new ne(2,1,1,1),new ne(0,1,1,1),new ne(3,1,1,1),new ne(1,1,1,1),new ne(3,0,1,1),new ne(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),di.setFromMatrixPosition(t.matrixWorld),n.position.copy(di),Tr.copy(n.position),Tr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Tr),n.updateMatrixWorld(),i.makeTranslation(-di.x,-di.y,-di.z),As.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(As)}}class xa extends Xr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new go}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class qr extends pa{constructor(t=-1,e=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class _o extends va{constructor(){super(new qr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class vo extends Xr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.target=new de,this.shadow=new _o}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class xo extends Ue{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Mo{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Cs(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Cs();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Cs(){return performance.now()}function Rs(r,t,e,n){const i=So(n);switch(e){case 1021:return r*t;case 1024:return r*t;case 1025:return r*t*2;case 1028:return r*t/i.components*i.byteLength;case 1029:return r*t/i.components*i.byteLength;case 1030:return r*t*2/i.components*i.byteLength;case 1031:return r*t*2/i.components*i.byteLength;case 1022:return r*t*3/i.components*i.byteLength;case 1023:return r*t*4/i.components*i.byteLength;case 1033:return r*t*4/i.components*i.byteLength;case 33776:case 33777:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(r,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(r,8)*Math.max(t,8)/2;case 36196:case 37492:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case 37496:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(r/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(r/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function So(r){switch(r){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="172");/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ma(){let r=null,t=!1,e=null,n=null;function i(s,a){e(s,a),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function yo(r){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,f=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,h),o.onUploadCallback();let m;if(c instanceof Float32Array)m=r.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=r.HALF_FLOAT:m=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=r.SHORT;else if(c instanceof Uint32Array)m=r.UNSIGNED_INT;else if(c instanceof Int32Array)m=r.INT;else if(c instanceof Int8Array)m=r.BYTE;else if(c instanceof Uint8Array)m=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){const h=l.array,f=l.updateRanges;if(r.bindBuffer(c,o),f.length===0)r.bufferSubData(c,0,h);else{f.sort((m,g)=>m.start-g.start);let d=0;for(let m=1;m<f.length;m++){const g=f[d],_=f[m];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,f[d]=_)}f.length=d+1;for(let m=0,g=f.length;m<g;m++){const _=f[m];r.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(r.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:s,update:a}}var bo=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,To=`#ifdef USE_ALPHAHASH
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
#endif`,Eo=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wo=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ao=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Co=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ro=`#ifdef USE_AOMAP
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
#endif`,Po=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Do=`#ifdef USE_BATCHING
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
#endif`,Lo=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Io=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fo=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Uo=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,No=`#ifdef USE_IRIDESCENCE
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
#endif`,Bo=`#ifdef USE_BUMPMAP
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
#endif`,zo=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ko=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Oo=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Go=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vo=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ho=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wo=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Xo=`#if defined( USE_COLOR_ALPHA )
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
#endif`,qo=`#define PI 3.141592653589793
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
} // validated`,Yo=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$o=`vec3 transformedNormal = objectNormal;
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
#endif`,Zo=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ko=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jo=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jo=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qo="gl_FragColor = linearToOutputTexel( gl_FragColor );",tl=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,el=`#ifdef USE_ENVMAP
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
#endif`,nl=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,il=`#ifdef USE_ENVMAP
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
#endif`,rl=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sl=`#ifdef USE_ENVMAP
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
#endif`,al=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ol=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ll=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cl=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hl=`#ifdef USE_GRADIENTMAP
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
}`,ul=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dl=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pl=`uniform bool receiveShadow;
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
#endif`,ml=`#ifdef USE_ENVMAP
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
#endif`,gl=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_l=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vl=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ml=`PhysicalMaterial material;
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
#endif`,Sl=`struct PhysicalMaterial {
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
}`,yl=`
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
#endif`,bl=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tl=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,El=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wl=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Al=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cl=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rl=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pl=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dl=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ll=`#if defined( USE_POINTS_UV )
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
#endif`,Il=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fl=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ul=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nl=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bl=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zl=`#ifdef USE_MORPHTARGETS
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
#endif`,kl=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ol=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gl=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wl=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xl=`#ifdef USE_NORMALMAP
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
#endif`,ql=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yl=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$l=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zl=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kl=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jl=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jl=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ql=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tc=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ec=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nc=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ic=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ac=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,oc=`float getShadowMask() {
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
}`,lc=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cc=`#ifdef USE_SKINNING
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
#endif`,hc=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,uc=`#ifdef USE_SKINNING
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
#endif`,dc=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fc=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pc=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mc=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gc=`#ifdef USE_TRANSMISSION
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
#endif`,_c=`#ifdef USE_TRANSMISSION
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
#endif`,vc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sc=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const yc=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bc=`uniform sampler2D t2D;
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
}`,Tc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ec=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ac=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cc=`#include <common>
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
}`,Rc=`#if DEPTH_PACKING == 3200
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
}`,Pc=`#define DISTANCE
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
}`,Dc=`#define DISTANCE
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
}`,Lc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ic=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fc=`uniform float scale;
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
}`,Uc=`uniform vec3 diffuse;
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
}`,Nc=`#include <common>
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
}`,Bc=`uniform vec3 diffuse;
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
}`,zc=`#define LAMBERT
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
}`,kc=`#define LAMBERT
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
}`,Oc=`#define MATCAP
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
}`,Gc=`#define MATCAP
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
}`,Vc=`#define NORMAL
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
}`,Hc=`#define NORMAL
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
}`,Wc=`#define PHONG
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
}`,Xc=`#define PHONG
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
}`,qc=`#define STANDARD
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
}`,Yc=`#define STANDARD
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
}`,$c=`#define TOON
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
}`,Zc=`#define TOON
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
}`,Kc=`uniform float size;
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
}`,jc=`uniform vec3 diffuse;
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
}`,Jc=`#include <common>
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
}`,Qc=`uniform vec3 color;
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
}`,th=`uniform float rotation;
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
}`,eh=`uniform vec3 diffuse;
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
}`,zt={alphahash_fragment:bo,alphahash_pars_fragment:To,alphamap_fragment:Eo,alphamap_pars_fragment:wo,alphatest_fragment:Ao,alphatest_pars_fragment:Co,aomap_fragment:Ro,aomap_pars_fragment:Po,batching_pars_vertex:Do,batching_vertex:Lo,begin_vertex:Io,beginnormal_vertex:Fo,bsdfs:Uo,iridescence_fragment:No,bumpmap_pars_fragment:Bo,clipping_planes_fragment:zo,clipping_planes_pars_fragment:ko,clipping_planes_pars_vertex:Oo,clipping_planes_vertex:Go,color_fragment:Vo,color_pars_fragment:Ho,color_pars_vertex:Wo,color_vertex:Xo,common:qo,cube_uv_reflection_fragment:Yo,defaultnormal_vertex:$o,displacementmap_pars_vertex:Zo,displacementmap_vertex:Ko,emissivemap_fragment:jo,emissivemap_pars_fragment:Jo,colorspace_fragment:Qo,colorspace_pars_fragment:tl,envmap_fragment:el,envmap_common_pars_fragment:nl,envmap_pars_fragment:il,envmap_pars_vertex:rl,envmap_physical_pars_fragment:ml,envmap_vertex:sl,fog_vertex:al,fog_pars_vertex:ol,fog_fragment:ll,fog_pars_fragment:cl,gradientmap_pars_fragment:hl,lightmap_pars_fragment:ul,lights_lambert_fragment:dl,lights_lambert_pars_fragment:fl,lights_pars_begin:pl,lights_toon_fragment:gl,lights_toon_pars_fragment:_l,lights_phong_fragment:vl,lights_phong_pars_fragment:xl,lights_physical_fragment:Ml,lights_physical_pars_fragment:Sl,lights_fragment_begin:yl,lights_fragment_maps:bl,lights_fragment_end:Tl,logdepthbuf_fragment:El,logdepthbuf_pars_fragment:wl,logdepthbuf_pars_vertex:Al,logdepthbuf_vertex:Cl,map_fragment:Rl,map_pars_fragment:Pl,map_particle_fragment:Dl,map_particle_pars_fragment:Ll,metalnessmap_fragment:Il,metalnessmap_pars_fragment:Fl,morphinstance_vertex:Ul,morphcolor_vertex:Nl,morphnormal_vertex:Bl,morphtarget_pars_vertex:zl,morphtarget_vertex:kl,normal_fragment_begin:Ol,normal_fragment_maps:Gl,normal_pars_fragment:Vl,normal_pars_vertex:Hl,normal_vertex:Wl,normalmap_pars_fragment:Xl,clearcoat_normal_fragment_begin:ql,clearcoat_normal_fragment_maps:Yl,clearcoat_pars_fragment:$l,iridescence_pars_fragment:Zl,opaque_fragment:Kl,packing:jl,premultiplied_alpha_fragment:Jl,project_vertex:Ql,dithering_fragment:tc,dithering_pars_fragment:ec,roughnessmap_fragment:nc,roughnessmap_pars_fragment:ic,shadowmap_pars_fragment:rc,shadowmap_pars_vertex:sc,shadowmap_vertex:ac,shadowmask_pars_fragment:oc,skinbase_vertex:lc,skinning_pars_vertex:cc,skinning_vertex:hc,skinnormal_vertex:uc,specularmap_fragment:dc,specularmap_pars_fragment:fc,tonemapping_fragment:pc,tonemapping_pars_fragment:mc,transmission_fragment:gc,transmission_pars_fragment:_c,uv_pars_fragment:vc,uv_pars_vertex:xc,uv_vertex:Mc,worldpos_vertex:Sc,background_vert:yc,background_frag:bc,backgroundCube_vert:Tc,backgroundCube_frag:Ec,cube_vert:wc,cube_frag:Ac,depth_vert:Cc,depth_frag:Rc,distanceRGBA_vert:Pc,distanceRGBA_frag:Dc,equirect_vert:Lc,equirect_frag:Ic,linedashed_vert:Fc,linedashed_frag:Uc,meshbasic_vert:Nc,meshbasic_frag:Bc,meshlambert_vert:zc,meshlambert_frag:kc,meshmatcap_vert:Oc,meshmatcap_frag:Gc,meshnormal_vert:Vc,meshnormal_frag:Hc,meshphong_vert:Wc,meshphong_frag:Xc,meshphysical_vert:qc,meshphysical_frag:Yc,meshtoon_vert:$c,meshtoon_frag:Zc,points_vert:Kc,points_frag:jc,shadow_vert:Jc,shadow_frag:Qc,sprite_vert:th,sprite_frag:eh},lt={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},Ye={basic:{uniforms:Ce([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:Ce([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new ot(0)}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:Ce([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:Ce([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:Ce([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new ot(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:Ce([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:Ce([lt.points,lt.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:Ce([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:Ce([lt.common,lt.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:Ce([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:Ce([lt.sprite,lt.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distanceRGBA:{uniforms:Ce([lt.common,lt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distanceRGBA_vert,fragmentShader:zt.distanceRGBA_frag},shadow:{uniforms:Ce([lt.lights,lt.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};Ye.physical={uniforms:Ce([Ye.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};const Wi={r:0,b:0,g:0},En=new qe,nh=new ie;function ih(r,t,e,n,i,s,a){const o=new ot(0);let l=s===!0?0:1,c,h,f=null,d=0,m=null;function g(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?e:t).get(M)),M}function _(y){let M=!1;const R=g(y);R===null?u(o,l):R&&R.isColor&&(u(R,1),M=!0);const w=r.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function p(y,M){const R=g(M);R&&(R.isCubeTexture||R.mapping===306)?(h===void 0&&(h=new se(new $e(1,1,1),new fe({name:"BackgroundCubeMaterial",uniforms:Jn(Ye.backgroundCube.uniforms),vertexShader:Ye.backgroundCube.vertexShader,fragmentShader:Ye.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),En.copy(M.backgroundRotation),En.x*=-1,En.y*=-1,En.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(En.y*=-1,En.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(nh.makeRotationFromEuler(En)),h.material.toneMapped=$t.getTransfer(R.colorSpace)!==te,(f!==R||d!==R.version||m!==r.toneMapping)&&(h.material.needsUpdate=!0,f=R,d=R.version,m=r.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new se(new ei(2,2),new fe({name:"BackgroundMaterial",uniforms:Jn(Ye.background.uniforms),vertexShader:Ye.background.vertexShader,fragmentShader:Ye.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=$t.getTransfer(R.colorSpace)!==te,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(f!==R||d!==R.version||m!==r.toneMapping)&&(c.material.needsUpdate=!0,f=R,d=R.version,m=r.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function u(y,M){y.getRGB(Wi,fa(r)),n.buffers.color.setClear(Wi.r,Wi.g,Wi.b,M,a)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(y,M=1){o.set(y),l=M,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,u(o,l)},render:_,addToRenderList:p,dispose:b}}function rh(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null);let s=i,a=!1;function o(x,P,B,U,O){let W=!1;const V=f(U,B,P);s!==V&&(s=V,c(s.object)),W=m(x,U,B,O),W&&g(x,U,B,O),O!==null&&t.update(O,r.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,M(x,P,B,U),O!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return r.createVertexArray()}function c(x){return r.bindVertexArray(x)}function h(x){return r.deleteVertexArray(x)}function f(x,P,B){const U=B.wireframe===!0;let O=n[x.id];O===void 0&&(O={},n[x.id]=O);let W=O[P.id];W===void 0&&(W={},O[P.id]=W);let V=W[U];return V===void 0&&(V=d(l()),W[U]=V),V}function d(x){const P=[],B=[],U=[];for(let O=0;O<e;O++)P[O]=0,B[O]=0,U[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:B,attributeDivisors:U,object:x,attributes:{},index:null}}function m(x,P,B,U){const O=s.attributes,W=P.attributes;let V=0;const $=B.getAttributes();for(const G in $)if($[G].location>=0){const tt=O[G];let ut=W[G];if(ut===void 0&&(G==="instanceMatrix"&&x.instanceMatrix&&(ut=x.instanceMatrix),G==="instanceColor"&&x.instanceColor&&(ut=x.instanceColor)),tt===void 0||tt.attribute!==ut||ut&&tt.data!==ut.data)return!0;V++}return s.attributesNum!==V||s.index!==U}function g(x,P,B,U){const O={},W=P.attributes;let V=0;const $=B.getAttributes();for(const G in $)if($[G].location>=0){let tt=W[G];tt===void 0&&(G==="instanceMatrix"&&x.instanceMatrix&&(tt=x.instanceMatrix),G==="instanceColor"&&x.instanceColor&&(tt=x.instanceColor));const ut={};ut.attribute=tt,tt&&tt.data&&(ut.data=tt.data),O[G]=ut,V++}s.attributes=O,s.attributesNum=V,s.index=U}function _(){const x=s.newAttributes;for(let P=0,B=x.length;P<B;P++)x[P]=0}function p(x){u(x,0)}function u(x,P){const B=s.newAttributes,U=s.enabledAttributes,O=s.attributeDivisors;B[x]=1,U[x]===0&&(r.enableVertexAttribArray(x),U[x]=1),O[x]!==P&&(r.vertexAttribDivisor(x,P),O[x]=P)}function b(){const x=s.newAttributes,P=s.enabledAttributes;for(let B=0,U=P.length;B<U;B++)P[B]!==x[B]&&(r.disableVertexAttribArray(B),P[B]=0)}function y(x,P,B,U,O,W,V){V===!0?r.vertexAttribIPointer(x,P,B,O,W):r.vertexAttribPointer(x,P,B,U,O,W)}function M(x,P,B,U){_();const O=U.attributes,W=B.getAttributes(),V=P.defaultAttributeValues;for(const $ in W){const G=W[$];if(G.location>=0){let et=O[$];if(et===void 0&&($==="instanceMatrix"&&x.instanceMatrix&&(et=x.instanceMatrix),$==="instanceColor"&&x.instanceColor&&(et=x.instanceColor)),et!==void 0){const tt=et.normalized,ut=et.itemSize,wt=t.get(et);if(wt===void 0)continue;const Ut=wt.buffer,Z=wt.type,it=wt.bytesPerElement,gt=Z===r.INT||Z===r.UNSIGNED_INT||et.gpuType===1013;if(et.isInterleavedBufferAttribute){const st=et.data,xt=st.stride,At=et.offset;if(st.isInstancedInterleavedBuffer){for(let Rt=0;Rt<G.locationSize;Rt++)u(G.location+Rt,st.meshPerAttribute);x.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Rt=0;Rt<G.locationSize;Rt++)p(G.location+Rt);r.bindBuffer(r.ARRAY_BUFFER,Ut);for(let Rt=0;Rt<G.locationSize;Rt++)y(G.location+Rt,ut/G.locationSize,Z,tt,xt*it,(At+ut/G.locationSize*Rt)*it,gt)}else{if(et.isInstancedBufferAttribute){for(let st=0;st<G.locationSize;st++)u(G.location+st,et.meshPerAttribute);x.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let st=0;st<G.locationSize;st++)p(G.location+st);r.bindBuffer(r.ARRAY_BUFFER,Ut);for(let st=0;st<G.locationSize;st++)y(G.location+st,ut/G.locationSize,Z,tt,ut*it,ut/G.locationSize*st*it,gt)}}else if(V!==void 0){const tt=V[$];if(tt!==void 0)switch(tt.length){case 2:r.vertexAttrib2fv(G.location,tt);break;case 3:r.vertexAttrib3fv(G.location,tt);break;case 4:r.vertexAttrib4fv(G.location,tt);break;default:r.vertexAttrib1fv(G.location,tt)}}}}b()}function R(){A();for(const x in n){const P=n[x];for(const B in P){const U=P[B];for(const O in U)h(U[O].object),delete U[O];delete P[B]}delete n[x]}}function w(x){if(n[x.id]===void 0)return;const P=n[x.id];for(const B in P){const U=P[B];for(const O in U)h(U[O].object),delete U[O];delete P[B]}delete n[x.id]}function E(x){for(const P in n){const B=n[P];if(B[x.id]===void 0)continue;const U=B[x.id];for(const O in U)h(U[O].object),delete U[O];delete B[x.id]}}function A(){v(),a=!0,s!==i&&(s=i,c(s.object))}function v(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:A,resetDefaultState:v,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:p,disableUnusedAttributes:b}}function sh(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,f){f!==0&&(r.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function o(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let m=0;for(let g=0;g<f;g++)m+=h[g];e.update(m,n,1)}function l(c,h,f,d){if(f===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,f);let g=0;for(let _=0;_<f;_++)g+=h[_]*d[_];e.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function ah(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(E){return!(E!==1023&&n.convert(E)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const A=E===1016&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==1009&&n.convert(E)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==1015&&!A)}function l(E){if(E==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),u=r.getParameter(r.MAX_VERTEX_ATTRIBS),b=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),y=r.getParameter(r.MAX_VARYING_VECTORS),M=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,w=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:u,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:M,vertexTextures:R,maxSamples:w}}function oh(r){const t=this;let e=null,n=0,i=!1,s=!1;const a=new An,o=new Ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const m=f.length!==0||d||n!==0||i;return i=d,n=f.length,m},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,m){const g=f.clippingPlanes,_=f.clipIntersection,p=f.clipShadows,u=r.get(f);if(!i||g===null||g.length===0||s&&!p)s?h(null):c();else{const b=s?0:n,y=b*4;let M=u.clippingState||null;l.value=M,M=h(g,d,y,m);for(let R=0;R!==y;++R)M[R]=e[R];u.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,m,g){const _=f!==null?f.length:0;let p=null;if(_!==0){if(p=l.value,g!==!0||p===null){const u=m+_*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(p===null||p.length<u)&&(p=new Float32Array(u));for(let y=0,M=m;y!==_;++y,M+=4)a.copy(f[y]).applyMatrix4(b,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function lh(r){let t=new WeakMap;function e(a,o){return o===303?a.mapping=301:o===304&&(a.mapping=302),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===303||o===304)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new so(l.height);return c.fromEquirectangularTexture(r,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const $n=4,Ps=[.125,.215,.35,.446,.526,.582],Rn=20,Er=new qr,Ds=new ot;let wr=null,Ar=0,Cr=0,Rr=!1;const Cn=(1+Math.sqrt(5))/2,qn=1/Cn,Ls=[new I(-Cn,qn,0),new I(Cn,qn,0),new I(-qn,0,Cn),new I(qn,0,Cn),new I(0,Cn,-qn),new I(0,Cn,qn),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class Is{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){wr=this._renderer.getRenderTarget(),Ar=this._renderer.getActiveCubeFace(),Cr=this._renderer.getActiveMipmapLevel(),Rr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ns(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Us(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(wr,Ar,Cr),this._renderer.xr.enabled=Rr,t.scissorTest=!1,Xi(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===301||t.mapping===302?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),wr=this._renderer.getRenderTarget(),Ar=this._renderer.getActiveCubeFace(),Cr=this._renderer.getActiveMipmapLevel(),Rr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:jn,depthBuffer:!1},i=Fs(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fs(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ch(s)),this._blurMaterial=hh(s,t,e)}return i}_compileMaterial(t){const e=new se(this._lodPlanes[0],t);this._renderer.compile(e,Er)}_sceneToCubeUV(t,e,n,i){const o=new Ue(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Ds),h.toneMapping=0,h.autoClear=!1;const m=new ha({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),g=new se(new $e,m);let _=!1;const p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,_=!0):(m.color.copy(Ds),_=!0);for(let u=0;u<6;u++){const b=u%3;b===0?(o.up.set(0,l[u],0),o.lookAt(c[u],0,0)):b===1?(o.up.set(0,0,l[u]),o.lookAt(0,c[u],0)):(o.up.set(0,l[u],0),o.lookAt(0,0,c[u]));const y=this._cubeSize;Xi(i,b*y,u>2?y:0,y,y),h.setRenderTarget(i),_&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===301||t.mapping===302;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ns()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Us());const s=i?this._cubemapMaterial:this._equirectMaterial,a=new se(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;Xi(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Er)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Ls[(i-s-1)%Ls.length];this._blur(t,s-1,s,a,o)}e.autoClear=n}_blur(t,e,n,i,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",s),this._halfBlur(a,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new se(this._lodPlanes[i],c),d=c.uniforms,m=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*Rn-1),_=s/g,p=isFinite(s)?1+Math.floor(h*_):Rn;p>Rn&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Rn}`);const u=[];let b=0;for(let E=0;E<Rn;++E){const A=E/_,v=Math.exp(-A*A/2);u.push(v),E===0?b+=v:E<p&&(b+=2*v)}for(let E=0;E<u.length;E++)u[E]=u[E]/b;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=u,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;const M=this._sizeLods[i],R=3*M*(i>y-$n?i-y+$n:0),w=4*(this._cubeSize-M);Xi(e,R,w,3*M,2*M),l.setRenderTarget(e),l.render(f,Er)}}function ch(r){const t=[],e=[],n=[];let i=r;const s=r-$n+1+Ps.length;for(let a=0;a<s;a++){const o=Math.pow(2,i);e.push(o);let l=1/o;a>r-$n?l=Ps[a-r+$n-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],m=6,g=6,_=3,p=2,u=1,b=new Float32Array(_*g*m),y=new Float32Array(p*g*m),M=new Float32Array(u*g*m);for(let w=0;w<m;w++){const E=w%3*2/3-1,A=w>2?0:-1,v=[E,A,0,E+2/3,A,0,E+2/3,A+1,0,E,A,0,E+2/3,A+1,0,E,A+1,0];b.set(v,_*g*w),y.set(d,p*g*w);const x=[w,w,w,w,w,w];M.set(x,u*g*w)}const R=new ye;R.setAttribute("position",new Gt(b,_)),R.setAttribute("uv",new Gt(y,p)),R.setAttribute("faceIndex",new Gt(M,u)),t.push(R),i>$n&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Fs(r,t,e){const n=new on(r,t,e);return n.texture.mapping=306,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Xi(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function hh(r,t,e){const n=new Float32Array(Rn),i=new I(0,1,0);return new fe({name:"SphericalGaussianBlur",defines:{n:Rn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Yr(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Us(){return new fe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yr(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ns(){return new fe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Yr(){return`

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
	`}function uh(r){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===303||l===304,h=l===301||l===302;if(c||h){let f=t.get(o);const d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Is(r)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{const m=o.image;return c&&m&&m.height>0||h&&m&&i(m)?(e===null&&(e=new Is(r)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",s),f.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function dh(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Yn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function fh(r,t,e,n){const i={},s=new WeakMap;function a(f){const d=f.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete i[d.id];const m=s.get(d);m&&(t.remove(m),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(f,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,e.memory.geometries++),d}function l(f){const d=f.attributes;for(const m in d)t.update(d[m],r.ARRAY_BUFFER)}function c(f){const d=[],m=f.index,g=f.attributes.position;let _=0;if(m!==null){const b=m.array;_=m.version;for(let y=0,M=b.length;y<M;y+=3){const R=b[y+0],w=b[y+1],E=b[y+2];d.push(R,w,w,E,E,R)}}else if(g!==void 0){const b=g.array;_=g.version;for(let y=0,M=b.length/3-1;y<M;y+=3){const R=y+0,w=y+1,E=y+2;d.push(R,w,w,E,E,R)}}else return;const p=new(ra(d)?da:ua)(d,1);p.version=_;const u=s.get(f);u&&t.remove(u),s.set(f,p)}function h(f){const d=s.get(f);if(d){const m=f.index;m!==null&&d.version<m.version&&c(f)}else c(f);return s.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function ph(r,t,e){let n;function i(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,m){r.drawElements(n,m,s,d*a),e.update(m,n,1)}function c(d,m,g){g!==0&&(r.drawElementsInstanced(n,m,s,d*a,g),e.update(m,n,g))}function h(d,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,s,d,0,g);let p=0;for(let u=0;u<g;u++)p+=m[u];e.update(p,n,1)}function f(d,m,g,_){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<d.length;u++)c(d[u]/a,m[u],_[u]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,s,d,0,_,0,g);let u=0;for(let b=0;b<g;b++)u+=m[b]*_[b];e.update(u,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function mh(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function gh(r,t,e){const n=new WeakMap,i=new ne;function s(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==f){let x=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",x)};var m=x;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],b=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let M=0;g===!0&&(M=1),_===!0&&(M=2),p===!0&&(M=3);let R=o.attributes.position.count*M,w=1;R>t.maxTextureSize&&(w=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const E=new Float32Array(R*w*4*f),A=new aa(E,R,w,f);A.type=1015,A.needsUpdate=!0;const v=M*4;for(let P=0;P<f;P++){const B=u[P],U=b[P],O=y[P],W=R*w*4*P;for(let V=0;V<B.count;V++){const $=V*v;g===!0&&(i.fromBufferAttribute(B,V),E[W+$+0]=i.x,E[W+$+1]=i.y,E[W+$+2]=i.z,E[W+$+3]=0),_===!0&&(i.fromBufferAttribute(U,V),E[W+$+4]=i.x,E[W+$+5]=i.y,E[W+$+6]=i.z,E[W+$+7]=0),p===!0&&(i.fromBufferAttribute(O,V),E[W+$+8]=i.x,E[W+$+9]=i.y,E[W+$+10]=i.z,E[W+$+11]=O.itemSize===4?i.w:1)}}d={count:f,texture:A,size:new Vt(R,w)},n.set(o,d),o.addEventListener("dispose",x)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(r,"morphTargetBaseInfluence",_),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function _h(r,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,f=t.get(l,h);if(i.get(f)!==c&&(t.update(f),i.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return f}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:a}}const Sa=new we,Bs=new _a(1,1),ya=new aa,ba=new Wa,Ta=new ma,zs=[],ks=[],Os=new Float32Array(16),Gs=new Float32Array(9),Vs=new Float32Array(4);function ni(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=zs[i];if(s===void 0&&(s=new Float32Array(i),zs[i]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function _e(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function ve(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Ji(r,t){let e=ks[t];e===void 0&&(e=new Int32Array(t),ks[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function vh(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function xh(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;r.uniform2fv(this.addr,t),ve(e,t)}}function Mh(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_e(e,t))return;r.uniform3fv(this.addr,t),ve(e,t)}}function Sh(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;r.uniform4fv(this.addr,t),ve(e,t)}}function yh(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),ve(e,t)}else{if(_e(e,n))return;Vs.set(n),r.uniformMatrix2fv(this.addr,!1,Vs),ve(e,n)}}function bh(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),ve(e,t)}else{if(_e(e,n))return;Gs.set(n),r.uniformMatrix3fv(this.addr,!1,Gs),ve(e,n)}}function Th(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),ve(e,t)}else{if(_e(e,n))return;Os.set(n),r.uniformMatrix4fv(this.addr,!1,Os),ve(e,n)}}function Eh(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function wh(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;r.uniform2iv(this.addr,t),ve(e,t)}}function Ah(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_e(e,t))return;r.uniform3iv(this.addr,t),ve(e,t)}}function Ch(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;r.uniform4iv(this.addr,t),ve(e,t)}}function Rh(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Ph(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;r.uniform2uiv(this.addr,t),ve(e,t)}}function Dh(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_e(e,t))return;r.uniform3uiv(this.addr,t),ve(e,t)}}function Lh(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;r.uniform4uiv(this.addr,t),ve(e,t)}}function Ih(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Bs.compareFunction=515,s=Bs):s=Sa,e.setTexture2D(t||s,i)}function Fh(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||ba,i)}function Uh(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Ta,i)}function Nh(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||ya,i)}function Bh(r){switch(r){case 5126:return vh;case 35664:return xh;case 35665:return Mh;case 35666:return Sh;case 35674:return yh;case 35675:return bh;case 35676:return Th;case 5124:case 35670:return Eh;case 35667:case 35671:return wh;case 35668:case 35672:return Ah;case 35669:case 35673:return Ch;case 5125:return Rh;case 36294:return Ph;case 36295:return Dh;case 36296:return Lh;case 35678:case 36198:case 36298:case 36306:case 35682:return Ih;case 35679:case 36299:case 36307:return Fh;case 35680:case 36300:case 36308:case 36293:return Uh;case 36289:case 36303:case 36311:case 36292:return Nh}}function zh(r,t){r.uniform1fv(this.addr,t)}function kh(r,t){const e=ni(t,this.size,2);r.uniform2fv(this.addr,e)}function Oh(r,t){const e=ni(t,this.size,3);r.uniform3fv(this.addr,e)}function Gh(r,t){const e=ni(t,this.size,4);r.uniform4fv(this.addr,e)}function Vh(r,t){const e=ni(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Hh(r,t){const e=ni(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Wh(r,t){const e=ni(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Xh(r,t){r.uniform1iv(this.addr,t)}function qh(r,t){r.uniform2iv(this.addr,t)}function Yh(r,t){r.uniform3iv(this.addr,t)}function $h(r,t){r.uniform4iv(this.addr,t)}function Zh(r,t){r.uniform1uiv(this.addr,t)}function Kh(r,t){r.uniform2uiv(this.addr,t)}function jh(r,t){r.uniform3uiv(this.addr,t)}function Jh(r,t){r.uniform4uiv(this.addr,t)}function Qh(r,t,e){const n=this.cache,i=t.length,s=Ji(e,i);_e(n,s)||(r.uniform1iv(this.addr,s),ve(n,s));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||Sa,s[a])}function tu(r,t,e){const n=this.cache,i=t.length,s=Ji(e,i);_e(n,s)||(r.uniform1iv(this.addr,s),ve(n,s));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||ba,s[a])}function eu(r,t,e){const n=this.cache,i=t.length,s=Ji(e,i);_e(n,s)||(r.uniform1iv(this.addr,s),ve(n,s));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||Ta,s[a])}function nu(r,t,e){const n=this.cache,i=t.length,s=Ji(e,i);_e(n,s)||(r.uniform1iv(this.addr,s),ve(n,s));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||ya,s[a])}function iu(r){switch(r){case 5126:return zh;case 35664:return kh;case 35665:return Oh;case 35666:return Gh;case 35674:return Vh;case 35675:return Hh;case 35676:return Wh;case 5124:case 35670:return Xh;case 35667:case 35671:return qh;case 35668:case 35672:return Yh;case 35669:case 35673:return $h;case 5125:return Zh;case 36294:return Kh;case 36295:return jh;case 36296:return Jh;case 35678:case 36198:case 36298:case 36306:case 35682:return Qh;case 35679:case 36299:case 36307:return tu;case 35680:case 36300:case 36308:case 36293:return eu;case 36289:case 36303:case 36311:case 36292:return nu}}class ru{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Bh(e.type)}}class su{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=iu(e.type)}}class au{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const o=i[s];o.setValue(t,e[o.id],n)}}}const Pr=/(\w+)(\])?(\[|\.)?/g;function Hs(r,t){r.seq.push(t),r.map[t.id]=t}function ou(r,t,e){const n=r.name,i=n.length;for(Pr.lastIndex=0;;){const s=Pr.exec(n),a=Pr.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Hs(e,c===void 0?new ru(o,r,t):new su(o,r,t));break}else{let f=e.map[o];f===void 0&&(f=new au(o),Hs(e,f)),e=f}}}class $i{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),a=t.getUniformLocation(e,s.name);ou(s,a,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){const o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function Ws(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const lu=37297;let cu=0;function hu(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=i;a<s;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Xs=new Ft;function uu(r){$t._getMatrix(Xs,$t.workingColorSpace,r);const t=`mat3( ${Xs.elements.map(e=>e.toFixed(4))} )`;switch($t.getTransfer(r)){case Zi:return[t,"LinearTransferOETF"];case te:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function qs(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const a=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+hu(r.getShaderSource(t),a)}else return i}function du(r,t){const e=uu(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function fu(r,t){let e;switch(t){case 1:e="Linear";break;case 2:e="Reinhard";break;case 3:e="Cineon";break;case 4:e="ACESFilmic";break;case 6:e="AgX";break;case 7:e="Neutral";break;case 5:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const qi=new I;function pu(){$t.getLuminanceCoefficients(qi);const r=qi.x.toFixed(4),t=qi.y.toFixed(4),e=qi.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mu(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pi).join(`
`)}function gu(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function _u(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function pi(r){return r!==""}function Ys(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function $s(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const vu=/^[ \t]*#include +<([\w\d./]+)>/gm;function zr(r){return r.replace(vu,Mu)}const xu=new Map;function Mu(r,t){let e=zt[t];if(e===void 0){const n=xu.get(t);if(n!==void 0)e=zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return zr(e)}const Su=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zs(r){return r.replace(Su,yu)}function yu(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Ks(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function bu(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===1?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===2?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===3&&(t="SHADOWMAP_TYPE_VSM"),t}function Tu(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case 301:case 302:t="ENVMAP_TYPE_CUBE";break;case 306:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Eu(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case 302:t="ENVMAP_MODE_REFRACTION";break}return t}function wu(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case 0:t="ENVMAP_BLENDING_MULTIPLY";break;case 1:t="ENVMAP_BLENDING_MIX";break;case 2:t="ENVMAP_BLENDING_ADD";break}return t}function Au(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Cu(r,t,e,n){const i=r.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=bu(e),c=Tu(e),h=Eu(e),f=wu(e),d=Au(e),m=mu(e),g=gu(s),_=i.createProgram();let p,u,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(pi).join(`
`),p.length>0&&(p+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(pi).join(`
`),u.length>0&&(u+=`
`)):(p=[Ks(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pi).join(`
`),u=[Ks(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==0?"#define TONE_MAPPING":"",e.toneMapping!==0?zt.tonemapping_pars_fragment:"",e.toneMapping!==0?fu("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,du("linearToOutputTexel",e.outputColorSpace),pu(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(pi).join(`
`)),a=zr(a),a=Ys(a,e),a=$s(a,e),o=zr(o),o=Ys(o,e),o=$s(o,e),a=Zs(a),o=Zs(o),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,u=["#define varying in",e.glslVersion===ns?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ns?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const y=b+p+a,M=b+u+o,R=Ws(i,i.VERTEX_SHADER,y),w=Ws(i,i.FRAGMENT_SHADER,M);i.attachShader(_,R),i.attachShader(_,w),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function E(P){if(r.debug.checkShaderErrors){const B=i.getProgramInfoLog(_).trim(),U=i.getShaderInfoLog(R).trim(),O=i.getShaderInfoLog(w).trim();let W=!0,V=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(W=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,_,R,w);else{const $=qs(i,R,"vertex"),G=qs(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+B+`
`+$+`
`+G)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(U===""||O==="")&&(V=!1);V&&(P.diagnostics={runnable:W,programLog:B,vertexShader:{log:U,prefix:p},fragmentShader:{log:O,prefix:u}})}i.deleteShader(R),i.deleteShader(w),A=new $i(i,_),v=_u(i,_)}let A;this.getUniforms=function(){return A===void 0&&E(this),A};let v;this.getAttributes=function(){return v===void 0&&E(this),v};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=i.getProgramParameter(_,lu)),x},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=cu++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=w,this}let Ru=0;class Pu{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Du(t),e.set(t,n)),n}}class Du{constructor(t){this.id=Ru++,this.code=t,this.usedTimes=0}}function Lu(r,t,e,n,i,s,a){const o=new la,l=new Pu,c=new Set,h=[],f=i.logarithmicDepthBuffer,d=i.vertexTextures;let m=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(v){return c.add(v),v===0?"uv":`uv${v}`}function p(v,x,P,B,U){const O=B.fog,W=U.geometry,V=v.isMeshStandardMaterial?B.environment:null,$=(v.isMeshStandardMaterial?e:t).get(v.envMap||V),G=$&&$.mapping===306?$.image.height:null,et=g[v.type];v.precision!==null&&(m=i.getMaxPrecision(v.precision),m!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",m,"instead."));const tt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ut=tt!==void 0?tt.length:0;let wt=0;W.morphAttributes.position!==void 0&&(wt=1),W.morphAttributes.normal!==void 0&&(wt=2),W.morphAttributes.color!==void 0&&(wt=3);let Ut,Z,it,gt;if(et){const Qt=Ye[et];Ut=Qt.vertexShader,Z=Qt.fragmentShader}else Ut=v.vertexShader,Z=v.fragmentShader,l.update(v),it=l.getVertexShaderID(v),gt=l.getFragmentShaderID(v);const st=r.getRenderTarget(),xt=r.state.buffers.depth.getReversed(),At=U.isInstancedMesh===!0,Rt=U.isBatchedMesh===!0,Jt=!!v.map,Ot=!!v.matcap,ee=!!$,D=!!v.aoMap,xe=!!v.lightMap,Nt=!!v.bumpMap,kt=!!v.normalMap,Y=!!v.displacementMap,bt=!!v.emissiveMap,pt=!!v.metalnessMap,C=!!v.roughnessMap,S=v.anisotropy>0,z=v.clearcoat>0,j=v.dispersion>0,J=v.iridescence>0,K=v.sheen>0,_t=v.transmission>0,at=S&&!!v.anisotropyMap,dt=z&&!!v.clearcoatMap,Ht=z&&!!v.clearcoatNormalMap,rt=z&&!!v.clearcoatRoughnessMap,Mt=J&&!!v.iridescenceMap,Ct=J&&!!v.iridescenceThicknessMap,Pt=K&&!!v.sheenColorMap,St=K&&!!v.sheenRoughnessMap,Xt=!!v.specularMap,Bt=!!v.specularColorMap,re=!!v.specularIntensityMap,L=_t&&!!v.transmissionMap,ct=_t&&!!v.thicknessMap,q=!!v.gradientMap,Q=!!v.alphaMap,mt=v.alphaTest>0,ft=!!v.alphaHash,It=!!v.extensions;let oe=0;v.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(oe=r.toneMapping);const be={shaderID:et,shaderType:v.type,shaderName:v.name,vertexShader:Ut,fragmentShader:Z,defines:v.defines,customVertexShaderID:it,customFragmentShaderID:gt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:m,batching:Rt,batchingColor:Rt&&U._colorsTexture!==null,instancing:At,instancingColor:At&&U.instanceColor!==null,instancingMorph:At&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:st===null?r.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:jn,alphaToCoverage:!!v.alphaToCoverage,map:Jt,matcap:Ot,envMap:ee,envMapMode:ee&&$.mapping,envMapCubeUVHeight:G,aoMap:D,lightMap:xe,bumpMap:Nt,normalMap:kt,displacementMap:d&&Y,emissiveMap:bt,normalMapObjectSpace:kt&&v.normalMapType===1,normalMapTangentSpace:kt&&v.normalMapType===0,metalnessMap:pt,roughnessMap:C,anisotropy:S,anisotropyMap:at,clearcoat:z,clearcoatMap:dt,clearcoatNormalMap:Ht,clearcoatRoughnessMap:rt,dispersion:j,iridescence:J,iridescenceMap:Mt,iridescenceThicknessMap:Ct,sheen:K,sheenColorMap:Pt,sheenRoughnessMap:St,specularMap:Xt,specularColorMap:Bt,specularIntensityMap:re,transmission:_t,transmissionMap:L,thicknessMap:ct,gradientMap:q,opaque:v.transparent===!1&&v.blending===1&&v.alphaToCoverage===!1,alphaMap:Q,alphaTest:mt,alphaHash:ft,combine:v.combine,mapUv:Jt&&_(v.map.channel),aoMapUv:D&&_(v.aoMap.channel),lightMapUv:xe&&_(v.lightMap.channel),bumpMapUv:Nt&&_(v.bumpMap.channel),normalMapUv:kt&&_(v.normalMap.channel),displacementMapUv:Y&&_(v.displacementMap.channel),emissiveMapUv:bt&&_(v.emissiveMap.channel),metalnessMapUv:pt&&_(v.metalnessMap.channel),roughnessMapUv:C&&_(v.roughnessMap.channel),anisotropyMapUv:at&&_(v.anisotropyMap.channel),clearcoatMapUv:dt&&_(v.clearcoatMap.channel),clearcoatNormalMapUv:Ht&&_(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&_(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Mt&&_(v.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&_(v.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&_(v.sheenColorMap.channel),sheenRoughnessMapUv:St&&_(v.sheenRoughnessMap.channel),specularMapUv:Xt&&_(v.specularMap.channel),specularColorMapUv:Bt&&_(v.specularColorMap.channel),specularIntensityMapUv:re&&_(v.specularIntensityMap.channel),transmissionMapUv:L&&_(v.transmissionMap.channel),thicknessMapUv:ct&&_(v.thicknessMap.channel),alphaMapUv:Q&&_(v.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(kt||S),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!W.attributes.uv&&(Jt||Q),fog:!!O,useFog:v.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:xt,skinning:U.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:wt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:r.shadowMap.enabled&&P.length>0,shadowMapType:r.shadowMap.type,toneMapping:oe,decodeVideoTexture:Jt&&v.map.isVideoTexture===!0&&$t.getTransfer(v.map.colorSpace)===te,decodeVideoTextureEmissive:bt&&v.emissiveMap.isVideoTexture===!0&&$t.getTransfer(v.emissiveMap.colorSpace)===te,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===2,flipSided:v.side===1,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:It&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&v.extensions.multiDraw===!0||Rt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return be.vertexUv1s=c.has(1),be.vertexUv2s=c.has(2),be.vertexUv3s=c.has(3),c.clear(),be}function u(v){const x=[];if(v.shaderID?x.push(v.shaderID):(x.push(v.customVertexShaderID),x.push(v.customFragmentShaderID)),v.defines!==void 0)for(const P in v.defines)x.push(P),x.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(b(x,v),y(x,v),x.push(r.outputColorSpace)),x.push(v.customProgramCacheKey),x.join()}function b(v,x){v.push(x.precision),v.push(x.outputColorSpace),v.push(x.envMapMode),v.push(x.envMapCubeUVHeight),v.push(x.mapUv),v.push(x.alphaMapUv),v.push(x.lightMapUv),v.push(x.aoMapUv),v.push(x.bumpMapUv),v.push(x.normalMapUv),v.push(x.displacementMapUv),v.push(x.emissiveMapUv),v.push(x.metalnessMapUv),v.push(x.roughnessMapUv),v.push(x.anisotropyMapUv),v.push(x.clearcoatMapUv),v.push(x.clearcoatNormalMapUv),v.push(x.clearcoatRoughnessMapUv),v.push(x.iridescenceMapUv),v.push(x.iridescenceThicknessMapUv),v.push(x.sheenColorMapUv),v.push(x.sheenRoughnessMapUv),v.push(x.specularMapUv),v.push(x.specularColorMapUv),v.push(x.specularIntensityMapUv),v.push(x.transmissionMapUv),v.push(x.thicknessMapUv),v.push(x.combine),v.push(x.fogExp2),v.push(x.sizeAttenuation),v.push(x.morphTargetsCount),v.push(x.morphAttributeCount),v.push(x.numDirLights),v.push(x.numPointLights),v.push(x.numSpotLights),v.push(x.numSpotLightMaps),v.push(x.numHemiLights),v.push(x.numRectAreaLights),v.push(x.numDirLightShadows),v.push(x.numPointLightShadows),v.push(x.numSpotLightShadows),v.push(x.numSpotLightShadowsWithMaps),v.push(x.numLightProbes),v.push(x.shadowMapType),v.push(x.toneMapping),v.push(x.numClippingPlanes),v.push(x.numClipIntersection),v.push(x.depthPacking)}function y(v,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),v.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),v.push(o.mask)}function M(v){const x=g[v.type];let P;if(x){const B=Ye[x];P=Gr.clone(B.uniforms)}else P=v.uniforms;return P}function R(v,x){let P;for(let B=0,U=h.length;B<U;B++){const O=h[B];if(O.cacheKey===x){P=O,++P.usedTimes;break}}return P===void 0&&(P=new Cu(r,x,v,s),h.push(P)),P}function w(v){if(--v.usedTimes===0){const x=h.indexOf(v);h[x]=h[h.length-1],h.pop(),v.destroy()}}function E(v){l.remove(v)}function A(){l.dispose()}return{getParameters:p,getProgramCacheKey:u,getUniforms:M,acquireProgram:R,releaseProgram:w,releaseShaderCache:E,programs:h,dispose:A}}function Iu(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function Fu(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function js(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Js(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function a(f,d,m,g,_,p){let u=r[t];return u===void 0?(u={id:f.id,object:f,geometry:d,material:m,groupOrder:g,renderOrder:f.renderOrder,z:_,group:p},r[t]=u):(u.id=f.id,u.object=f,u.geometry=d,u.material=m,u.groupOrder=g,u.renderOrder=f.renderOrder,u.z=_,u.group=p),t++,u}function o(f,d,m,g,_,p){const u=a(f,d,m,g,_,p);m.transmission>0?n.push(u):m.transparent===!0?i.push(u):e.push(u)}function l(f,d,m,g,_,p){const u=a(f,d,m,g,_,p);m.transmission>0?n.unshift(u):m.transparent===!0?i.unshift(u):e.unshift(u)}function c(f,d){e.length>1&&e.sort(f||Fu),n.length>1&&n.sort(d||js),i.length>1&&i.sort(d||js)}function h(){for(let f=t,d=r.length;f<d;f++){const m=r[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:o,unshift:l,finish:h,sort:c}}function Uu(){let r=new WeakMap;function t(n,i){const s=r.get(n);let a;return s===void 0?(a=new Js,r.set(n,[a])):i>=s.length?(a=new Js,s.push(a)):a=s[i],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function Nu(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new ot};break;case"SpotLight":e={position:new I,direction:new I,color:new ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new ot,groundColor:new ot};break;case"RectAreaLight":e={color:new ot,position:new I,halfWidth:new I,halfHeight:new I};break}return r[t.id]=e,e}}}function Bu(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let zu=0;function ku(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Ou(r){const t=new Nu,e=Bu(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const i=new I,s=new ie,a=new ie;function o(c){let h=0,f=0,d=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let m=0,g=0,_=0,p=0,u=0,b=0,y=0,M=0,R=0,w=0,E=0;c.sort(ku);for(let v=0,x=c.length;v<x;v++){const P=c[v],B=P.color,U=P.intensity,O=P.distance,W=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=B.r*U,f+=B.g*U,d+=B.b*U;else if(P.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(P.sh.coefficients[V],U);E++}else if(P.isDirectionalLight){const V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const $=P.shadow,G=e.get(P);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,n.directionalShadow[m]=G,n.directionalShadowMap[m]=W,n.directionalShadowMatrix[m]=P.shadow.matrix,b++}n.directional[m]=V,m++}else if(P.isSpotLight){const V=t.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(B).multiplyScalar(U),V.distance=O,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,n.spot[_]=V;const $=P.shadow;if(P.map&&(n.spotLightMap[R]=P.map,R++,$.updateMatrices(P),P.castShadow&&w++),n.spotLightMatrix[_]=$.matrix,P.castShadow){const G=e.get(P);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,n.spotShadow[_]=G,n.spotShadowMap[_]=W,M++}_++}else if(P.isRectAreaLight){const V=t.get(P);V.color.copy(B).multiplyScalar(U),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),n.rectArea[p]=V,p++}else if(P.isPointLight){const V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){const $=P.shadow,G=e.get(P);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,G.shadowCameraNear=$.camera.near,G.shadowCameraFar=$.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=P.shadow.matrix,y++}n.point[g]=V,g++}else if(P.isHemisphereLight){const V=t.get(P);V.skyColor.copy(P.color).multiplyScalar(U),V.groundColor.copy(P.groundColor).multiplyScalar(U),n.hemi[u]=V,u++}}p>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=lt.LTC_FLOAT_1,n.rectAreaLTC2=lt.LTC_FLOAT_2):(n.rectAreaLTC1=lt.LTC_HALF_1,n.rectAreaLTC2=lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;const A=n.hash;(A.directionalLength!==m||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==p||A.hemiLength!==u||A.numDirectionalShadows!==b||A.numPointShadows!==y||A.numSpotShadows!==M||A.numSpotMaps!==R||A.numLightProbes!==E)&&(n.directional.length=m,n.spot.length=_,n.rectArea.length=p,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=M+R-w,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=E,A.directionalLength=m,A.pointLength=g,A.spotLength=_,A.rectAreaLength=p,A.hemiLength=u,A.numDirectionalShadows=b,A.numPointShadows=y,A.numSpotShadows=M,A.numSpotMaps=R,A.numLightProbes=E,n.version=zu++)}function l(c,h){let f=0,d=0,m=0,g=0,_=0;const p=h.matrixWorldInverse;for(let u=0,b=c.length;u<b;u++){const y=c[u];if(y.isDirectionalLight){const M=n.directional[f];M.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(p),f++}else if(y.isSpotLight){const M=n.spot[m];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(p),m++}else if(y.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(p),a.identity(),s.copy(y.matrixWorld),s.premultiply(p),a.extractRotation(s),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){const M=n.point[d];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(p),d++}else if(y.isHemisphereLight){const M=n.hemi[_];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(p),_++}}}return{setup:o,setupView:l,state:n}}function Qs(r){const t=new Ou(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function Gu(r){let t=new WeakMap;function e(i,s=0){const a=t.get(i);let o;return a===void 0?(o=new Qs(r),t.set(i,[o])):s>=a.length?(o=new Qs(r),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Vu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hu=`uniform sampler2D shadow_pass;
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
}`;function Wu(r,t,e){let n=new Hr;const i=new Vt,s=new Vt,a=new ne,o=new fo({depthPacking:3201}),l=new po,c={},h=e.maxTextureSize,f={0:1,1:0,2:2},d=new fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:Vu,fragmentShader:Hu}),m=d.clone();m.defines.HORIZONTAL_PASS=1;const g=new ye;g.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new se(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let u=this.type;this.render=function(w,E,A){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;const v=r.getRenderTarget(),x=r.getActiveCubeFace(),P=r.getActiveMipmapLevel(),B=r.state;B.setBlending(0),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const U=u!==3&&this.type===3,O=u===3&&this.type!==3;for(let W=0,V=w.length;W<V;W++){const $=w[W],G=$.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);const et=G.getFrameExtents();if(i.multiply(et),s.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/et.x),i.x=s.x*et.x,G.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/et.y),i.y=s.y*et.y,G.mapSize.y=s.y)),G.map===null||U===!0||O===!0){const ut=this.type!==3?{minFilter:1003,magFilter:1003}:{};G.map!==null&&G.map.dispose(),G.map=new on(i.x,i.y,ut),G.map.texture.name=$.name+".shadowMap",G.camera.updateProjectionMatrix()}r.setRenderTarget(G.map),r.clear();const tt=G.getViewportCount();for(let ut=0;ut<tt;ut++){const wt=G.getViewport(ut);a.set(s.x*wt.x,s.y*wt.y,s.x*wt.z,s.y*wt.w),B.viewport(a),G.updateMatrices($,ut),n=G.getFrustum(),M(E,A,G.camera,$,this.type)}G.isPointLightShadow!==!0&&this.type===3&&b(G,A),G.needsUpdate=!1}u=this.type,p.needsUpdate=!1,r.setRenderTarget(v,x,P)};function b(w,E){const A=t.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new on(i.x,i.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,r.setRenderTarget(w.mapPass),r.clear(),r.renderBufferDirect(E,null,A,d,_,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,r.setRenderTarget(w.map),r.clear(),r.renderBufferDirect(E,null,A,m,_,null)}function y(w,E,A,v){let x=null;const P=A.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)x=P;else if(x=A.isPointLight===!0?l:o,r.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const B=x.uuid,U=E.uuid;let O=c[B];O===void 0&&(O={},c[B]=O);let W=O[U];W===void 0&&(W=x.clone(),O[U]=W,E.addEventListener("dispose",R)),x=W}if(x.visible=E.visible,x.wireframe=E.wireframe,v===3?x.side=E.shadowSide!==null?E.shadowSide:E.side:x.side=E.shadowSide!==null?E.shadowSide:f[E.side],x.alphaMap=E.alphaMap,x.alphaTest=E.alphaTest,x.map=E.map,x.clipShadows=E.clipShadows,x.clippingPlanes=E.clippingPlanes,x.clipIntersection=E.clipIntersection,x.displacementMap=E.displacementMap,x.displacementScale=E.displacementScale,x.displacementBias=E.displacementBias,x.wireframeLinewidth=E.wireframeLinewidth,x.linewidth=E.linewidth,A.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const B=r.properties.get(x);B.light=A}return x}function M(w,E,A,v,x){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&x===3)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,w.matrixWorld);const U=t.update(w),O=w.material;if(Array.isArray(O)){const W=U.groups;for(let V=0,$=W.length;V<$;V++){const G=W[V],et=O[G.materialIndex];if(et&&et.visible){const tt=y(w,et,v,x);w.onBeforeShadow(r,w,E,A,U,tt,G),r.renderBufferDirect(A,null,U,tt,w,G),w.onAfterShadow(r,w,E,A,U,tt,G)}}}else if(O.visible){const W=y(w,O,v,x);w.onBeforeShadow(r,w,E,A,U,W,null),r.renderBufferDirect(A,null,U,W,w,null),w.onAfterShadow(r,w,E,A,U,W,null)}}const B=w.children;for(let U=0,O=B.length;U<O;U++)M(B[U],E,A,v,x)}function R(w){w.target.removeEventListener("dispose",R);for(const A in c){const v=c[A],x=w.target.uuid;x in v&&(v[x].dispose(),delete v[x])}}}const Xu={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function qu(r,t){function e(){let L=!1;const ct=new ne;let q=null;const Q=new ne(0,0,0,0);return{setMask:function(mt){q!==mt&&!L&&(r.colorMask(mt,mt,mt,mt),q=mt)},setLocked:function(mt){L=mt},setClear:function(mt,ft,It,oe,be){be===!0&&(mt*=oe,ft*=oe,It*=oe),ct.set(mt,ft,It,oe),Q.equals(ct)===!1&&(r.clearColor(mt,ft,It,oe),Q.copy(ct))},reset:function(){L=!1,q=null,Q.set(-1,0,0,0)}}}function n(){let L=!1,ct=!1,q=null,Q=null,mt=null;return{setReversed:function(ft){if(ct!==ft){const It=t.get("EXT_clip_control");ct?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT);const oe=mt;mt=null,this.setClear(oe)}ct=ft},getReversed:function(){return ct},setTest:function(ft){ft?st(r.DEPTH_TEST):xt(r.DEPTH_TEST)},setMask:function(ft){q!==ft&&!L&&(r.depthMask(ft),q=ft)},setFunc:function(ft){if(ct&&(ft=Xu[ft]),Q!==ft){switch(ft){case 0:r.depthFunc(r.NEVER);break;case 1:r.depthFunc(r.ALWAYS);break;case 2:r.depthFunc(r.LESS);break;case 3:r.depthFunc(r.LEQUAL);break;case 4:r.depthFunc(r.EQUAL);break;case 5:r.depthFunc(r.GEQUAL);break;case 6:r.depthFunc(r.GREATER);break;case 7:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Q=ft}},setLocked:function(ft){L=ft},setClear:function(ft){mt!==ft&&(ct&&(ft=1-ft),r.clearDepth(ft),mt=ft)},reset:function(){L=!1,q=null,Q=null,mt=null,ct=!1}}}function i(){let L=!1,ct=null,q=null,Q=null,mt=null,ft=null,It=null,oe=null,be=null;return{setTest:function(Qt){L||(Qt?st(r.STENCIL_TEST):xt(r.STENCIL_TEST))},setMask:function(Qt){ct!==Qt&&!L&&(r.stencilMask(Qt),ct=Qt)},setFunc:function(Qt,ke,Ke){(q!==Qt||Q!==ke||mt!==Ke)&&(r.stencilFunc(Qt,ke,Ke),q=Qt,Q=ke,mt=Ke)},setOp:function(Qt,ke,Ke){(ft!==Qt||It!==ke||oe!==Ke)&&(r.stencilOp(Qt,ke,Ke),ft=Qt,It=ke,oe=Ke)},setLocked:function(Qt){L=Qt},setClear:function(Qt){be!==Qt&&(r.clearStencil(Qt),be=Qt)},reset:function(){L=!1,ct=null,q=null,Q=null,mt=null,ft=null,It=null,oe=null,be=null}}}const s=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},f={},d=new WeakMap,m=[],g=null,_=!1,p=null,u=null,b=null,y=null,M=null,R=null,w=null,E=new ot(0,0,0),A=0,v=!1,x=null,P=null,B=null,U=null,O=null;const W=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,$=0;const G=r.getParameter(r.VERSION);G.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(G)[1]),V=$>=1):G.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),V=$>=2);let et=null,tt={};const ut=r.getParameter(r.SCISSOR_BOX),wt=r.getParameter(r.VIEWPORT),Ut=new ne().fromArray(ut),Z=new ne().fromArray(wt);function it(L,ct,q,Q){const mt=new Uint8Array(4),ft=r.createTexture();r.bindTexture(L,ft),r.texParameteri(L,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(L,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let It=0;It<q;It++)L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY?r.texImage3D(ct,0,r.RGBA,1,1,Q,0,r.RGBA,r.UNSIGNED_BYTE,mt):r.texImage2D(ct+It,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,mt);return ft}const gt={};gt[r.TEXTURE_2D]=it(r.TEXTURE_2D,r.TEXTURE_2D,1),gt[r.TEXTURE_CUBE_MAP]=it(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[r.TEXTURE_2D_ARRAY]=it(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),gt[r.TEXTURE_3D]=it(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),st(r.DEPTH_TEST),a.setFunc(3),Nt(!1),kt(1),st(r.CULL_FACE),D(0);function st(L){h[L]!==!0&&(r.enable(L),h[L]=!0)}function xt(L){h[L]!==!1&&(r.disable(L),h[L]=!1)}function At(L,ct){return f[L]!==ct?(r.bindFramebuffer(L,ct),f[L]=ct,L===r.DRAW_FRAMEBUFFER&&(f[r.FRAMEBUFFER]=ct),L===r.FRAMEBUFFER&&(f[r.DRAW_FRAMEBUFFER]=ct),!0):!1}function Rt(L,ct){let q=m,Q=!1;if(L){q=d.get(ct),q===void 0&&(q=[],d.set(ct,q));const mt=L.textures;if(q.length!==mt.length||q[0]!==r.COLOR_ATTACHMENT0){for(let ft=0,It=mt.length;ft<It;ft++)q[ft]=r.COLOR_ATTACHMENT0+ft;q.length=mt.length,Q=!0}}else q[0]!==r.BACK&&(q[0]=r.BACK,Q=!0);Q&&r.drawBuffers(q)}function Jt(L){return g!==L?(r.useProgram(L),g=L,!0):!1}const Ot={100:r.FUNC_ADD,101:r.FUNC_SUBTRACT,102:r.FUNC_REVERSE_SUBTRACT};Ot[103]=r.MIN,Ot[104]=r.MAX;const ee={200:r.ZERO,201:r.ONE,202:r.SRC_COLOR,204:r.SRC_ALPHA,210:r.SRC_ALPHA_SATURATE,208:r.DST_COLOR,206:r.DST_ALPHA,203:r.ONE_MINUS_SRC_COLOR,205:r.ONE_MINUS_SRC_ALPHA,209:r.ONE_MINUS_DST_COLOR,207:r.ONE_MINUS_DST_ALPHA,211:r.CONSTANT_COLOR,212:r.ONE_MINUS_CONSTANT_COLOR,213:r.CONSTANT_ALPHA,214:r.ONE_MINUS_CONSTANT_ALPHA};function D(L,ct,q,Q,mt,ft,It,oe,be,Qt){if(L===0){_===!0&&(xt(r.BLEND),_=!1);return}if(_===!1&&(st(r.BLEND),_=!0),L!==5){if(L!==p||Qt!==v){if((u!==100||M!==100)&&(r.blendEquation(r.FUNC_ADD),u=100,M=100),Qt)switch(L){case 1:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.ONE,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case 1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}b=null,y=null,R=null,w=null,E.set(0,0,0),A=0,p=L,v=Qt}return}mt=mt||ct,ft=ft||q,It=It||Q,(ct!==u||mt!==M)&&(r.blendEquationSeparate(Ot[ct],Ot[mt]),u=ct,M=mt),(q!==b||Q!==y||ft!==R||It!==w)&&(r.blendFuncSeparate(ee[q],ee[Q],ee[ft],ee[It]),b=q,y=Q,R=ft,w=It),(oe.equals(E)===!1||be!==A)&&(r.blendColor(oe.r,oe.g,oe.b,be),E.copy(oe),A=be),p=L,v=!1}function xe(L,ct){L.side===2?xt(r.CULL_FACE):st(r.CULL_FACE);let q=L.side===1;ct&&(q=!q),Nt(q),L.blending===1&&L.transparent===!1?D(0):D(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),s.setMask(L.colorWrite);const Q=L.stencilWrite;o.setTest(Q),Q&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),bt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?st(r.SAMPLE_ALPHA_TO_COVERAGE):xt(r.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(L){x!==L&&(L?r.frontFace(r.CW):r.frontFace(r.CCW),x=L)}function kt(L){L!==0?(st(r.CULL_FACE),L!==P&&(L===1?r.cullFace(r.BACK):L===2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):xt(r.CULL_FACE),P=L}function Y(L){L!==B&&(V&&r.lineWidth(L),B=L)}function bt(L,ct,q){L?(st(r.POLYGON_OFFSET_FILL),(U!==ct||O!==q)&&(r.polygonOffset(ct,q),U=ct,O=q)):xt(r.POLYGON_OFFSET_FILL)}function pt(L){L?st(r.SCISSOR_TEST):xt(r.SCISSOR_TEST)}function C(L){L===void 0&&(L=r.TEXTURE0+W-1),et!==L&&(r.activeTexture(L),et=L)}function S(L,ct,q){q===void 0&&(et===null?q=r.TEXTURE0+W-1:q=et);let Q=tt[q];Q===void 0&&(Q={type:void 0,texture:void 0},tt[q]=Q),(Q.type!==L||Q.texture!==ct)&&(et!==q&&(r.activeTexture(q),et=q),r.bindTexture(L,ct||gt[L]),Q.type=L,Q.texture=ct)}function z(){const L=tt[et];L!==void 0&&L.type!==void 0&&(r.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function j(){try{r.compressedTexImage2D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function J(){try{r.compressedTexImage3D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function K(){try{r.texSubImage2D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function _t(){try{r.texSubImage3D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function at(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function dt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ht(){try{r.texStorage2D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function rt(){try{r.texStorage3D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Mt(){try{r.texImage2D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ct(){try{r.texImage3D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Pt(L){Ut.equals(L)===!1&&(r.scissor(L.x,L.y,L.z,L.w),Ut.copy(L))}function St(L){Z.equals(L)===!1&&(r.viewport(L.x,L.y,L.z,L.w),Z.copy(L))}function Xt(L,ct){let q=c.get(ct);q===void 0&&(q=new WeakMap,c.set(ct,q));let Q=q.get(L);Q===void 0&&(Q=r.getUniformBlockIndex(ct,L.name),q.set(L,Q))}function Bt(L,ct){const Q=c.get(ct).get(L);l.get(ct)!==Q&&(r.uniformBlockBinding(ct,Q,L.__bindingPointIndex),l.set(ct,Q))}function re(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},et=null,tt={},f={},d=new WeakMap,m=[],g=null,_=!1,p=null,u=null,b=null,y=null,M=null,R=null,w=null,E=new ot(0,0,0),A=0,v=!1,x=null,P=null,B=null,U=null,O=null,Ut.set(0,0,r.canvas.width,r.canvas.height),Z.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:st,disable:xt,bindFramebuffer:At,drawBuffers:Rt,useProgram:Jt,setBlending:D,setMaterial:xe,setFlipSided:Nt,setCullFace:kt,setLineWidth:Y,setPolygonOffset:bt,setScissorTest:pt,activeTexture:C,bindTexture:S,unbindTexture:z,compressedTexImage2D:j,compressedTexImage3D:J,texImage2D:Mt,texImage3D:Ct,updateUBOMapping:Xt,uniformBlockBinding:Bt,texStorage2D:Ht,texStorage3D:rt,texSubImage2D:K,texSubImage3D:_t,compressedTexSubImage2D:at,compressedTexSubImage3D:dt,scissor:Pt,viewport:St,reset:re}}function Yu(r,t,e,n,i,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Vt,h=new WeakMap;let f;const d=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,S){return m?new OffscreenCanvas(C,S):Ki("canvas")}function _(C,S,z){let j=1;const J=pt(C);if((J.width>z||J.height>z)&&(j=z/Math.max(J.width,J.height)),j<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const K=Math.floor(j*J.width),_t=Math.floor(j*J.height);f===void 0&&(f=g(K,_t));const at=S?g(K,_t):f;return at.width=K,at.height=_t,at.getContext("2d").drawImage(C,0,0,K,_t),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+K+"x"+_t+")."),at}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),C;return C}function p(C){return C.generateMipmaps}function u(C){r.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?r.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(C,S,z,j,J=!1){if(C!==null){if(r[C]!==void 0)return r[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let K=S;if(S===r.RED&&(z===r.FLOAT&&(K=r.R32F),z===r.HALF_FLOAT&&(K=r.R16F),z===r.UNSIGNED_BYTE&&(K=r.R8)),S===r.RED_INTEGER&&(z===r.UNSIGNED_BYTE&&(K=r.R8UI),z===r.UNSIGNED_SHORT&&(K=r.R16UI),z===r.UNSIGNED_INT&&(K=r.R32UI),z===r.BYTE&&(K=r.R8I),z===r.SHORT&&(K=r.R16I),z===r.INT&&(K=r.R32I)),S===r.RG&&(z===r.FLOAT&&(K=r.RG32F),z===r.HALF_FLOAT&&(K=r.RG16F),z===r.UNSIGNED_BYTE&&(K=r.RG8)),S===r.RG_INTEGER&&(z===r.UNSIGNED_BYTE&&(K=r.RG8UI),z===r.UNSIGNED_SHORT&&(K=r.RG16UI),z===r.UNSIGNED_INT&&(K=r.RG32UI),z===r.BYTE&&(K=r.RG8I),z===r.SHORT&&(K=r.RG16I),z===r.INT&&(K=r.RG32I)),S===r.RGB_INTEGER&&(z===r.UNSIGNED_BYTE&&(K=r.RGB8UI),z===r.UNSIGNED_SHORT&&(K=r.RGB16UI),z===r.UNSIGNED_INT&&(K=r.RGB32UI),z===r.BYTE&&(K=r.RGB8I),z===r.SHORT&&(K=r.RGB16I),z===r.INT&&(K=r.RGB32I)),S===r.RGBA_INTEGER&&(z===r.UNSIGNED_BYTE&&(K=r.RGBA8UI),z===r.UNSIGNED_SHORT&&(K=r.RGBA16UI),z===r.UNSIGNED_INT&&(K=r.RGBA32UI),z===r.BYTE&&(K=r.RGBA8I),z===r.SHORT&&(K=r.RGBA16I),z===r.INT&&(K=r.RGBA32I)),S===r.RGB&&z===r.UNSIGNED_INT_5_9_9_9_REV&&(K=r.RGB9_E5),S===r.RGBA){const _t=J?Zi:$t.getTransfer(j);z===r.FLOAT&&(K=r.RGBA32F),z===r.HALF_FLOAT&&(K=r.RGBA16F),z===r.UNSIGNED_BYTE&&(K=_t===te?r.SRGB8_ALPHA8:r.RGBA8),z===r.UNSIGNED_SHORT_4_4_4_4&&(K=r.RGBA4),z===r.UNSIGNED_SHORT_5_5_5_1&&(K=r.RGB5_A1)}return(K===r.R16F||K===r.R32F||K===r.RG16F||K===r.RG32F||K===r.RGBA16F||K===r.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function M(C,S){let z;return C?S===null||S===1014||S===1020?z=r.DEPTH24_STENCIL8:S===1015?z=r.DEPTH32F_STENCIL8:S===1012&&(z=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===1014||S===1020?z=r.DEPTH_COMPONENT24:S===1015?z=r.DEPTH_COMPONENT32F:S===1012&&(z=r.DEPTH_COMPONENT16),z}function R(C,S){return p(C)===!0||C.isFramebufferTexture&&C.minFilter!==1003&&C.minFilter!==1006?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function w(C){const S=C.target;S.removeEventListener("dispose",w),A(S),S.isVideoTexture&&h.delete(S)}function E(C){const S=C.target;S.removeEventListener("dispose",E),x(S)}function A(C){const S=n.get(C);if(S.__webglInit===void 0)return;const z=C.source,j=d.get(z);if(j){const J=j[S.__cacheKey];J.usedTimes--,J.usedTimes===0&&v(C),Object.keys(j).length===0&&d.delete(z)}n.remove(C)}function v(C){const S=n.get(C);r.deleteTexture(S.__webglTexture);const z=C.source,j=d.get(z);delete j[S.__cacheKey],a.memory.textures--}function x(C){const S=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(S.__webglFramebuffer[j]))for(let J=0;J<S.__webglFramebuffer[j].length;J++)r.deleteFramebuffer(S.__webglFramebuffer[j][J]);else r.deleteFramebuffer(S.__webglFramebuffer[j]);S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer[j])}else{if(Array.isArray(S.__webglFramebuffer))for(let j=0;j<S.__webglFramebuffer.length;j++)r.deleteFramebuffer(S.__webglFramebuffer[j]);else r.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&r.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let j=0;j<S.__webglColorRenderbuffer.length;j++)S.__webglColorRenderbuffer[j]&&r.deleteRenderbuffer(S.__webglColorRenderbuffer[j]);S.__webglDepthRenderbuffer&&r.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const z=C.textures;for(let j=0,J=z.length;j<J;j++){const K=n.get(z[j]);K.__webglTexture&&(r.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(z[j])}n.remove(C)}let P=0;function B(){P=0}function U(){const C=P;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),P+=1,C}function O(C){const S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function W(C,S){const z=n.get(C);if(C.isVideoTexture&&Y(C),C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){const j=C.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(z,C,S);return}}e.bindTexture(r.TEXTURE_2D,z.__webglTexture,r.TEXTURE0+S)}function V(C,S){const z=n.get(C);if(C.version>0&&z.__version!==C.version){Z(z,C,S);return}e.bindTexture(r.TEXTURE_2D_ARRAY,z.__webglTexture,r.TEXTURE0+S)}function $(C,S){const z=n.get(C);if(C.version>0&&z.__version!==C.version){Z(z,C,S);return}e.bindTexture(r.TEXTURE_3D,z.__webglTexture,r.TEXTURE0+S)}function G(C,S){const z=n.get(C);if(C.version>0&&z.__version!==C.version){it(z,C,S);return}e.bindTexture(r.TEXTURE_CUBE_MAP,z.__webglTexture,r.TEXTURE0+S)}const et={1e3:r.REPEAT,1001:r.CLAMP_TO_EDGE,1002:r.MIRRORED_REPEAT},tt={1003:r.NEAREST,1004:r.NEAREST_MIPMAP_NEAREST,1005:r.NEAREST_MIPMAP_LINEAR,1006:r.LINEAR,1007:r.LINEAR_MIPMAP_NEAREST,1008:r.LINEAR_MIPMAP_LINEAR},ut={512:r.NEVER,519:r.ALWAYS,513:r.LESS,515:r.LEQUAL,514:r.EQUAL,518:r.GEQUAL,516:r.GREATER,517:r.NOTEQUAL};function wt(C,S){if(S.type===1015&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===1006||S.magFilter===1007||S.magFilter===1005||S.magFilter===1008||S.minFilter===1006||S.minFilter===1007||S.minFilter===1005||S.minFilter===1008)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(C,r.TEXTURE_WRAP_S,et[S.wrapS]),r.texParameteri(C,r.TEXTURE_WRAP_T,et[S.wrapT]),(C===r.TEXTURE_3D||C===r.TEXTURE_2D_ARRAY)&&r.texParameteri(C,r.TEXTURE_WRAP_R,et[S.wrapR]),r.texParameteri(C,r.TEXTURE_MAG_FILTER,tt[S.magFilter]),r.texParameteri(C,r.TEXTURE_MIN_FILTER,tt[S.minFilter]),S.compareFunction&&(r.texParameteri(C,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(C,r.TEXTURE_COMPARE_FUNC,ut[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===1003||S.minFilter!==1005&&S.minFilter!==1008||S.type===1015&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");r.texParameterf(C,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Ut(C,S){let z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",w));const j=S.source;let J=d.get(j);J===void 0&&(J={},d.set(j,J));const K=O(S);if(K!==C.__cacheKey){J[K]===void 0&&(J[K]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,z=!0),J[K].usedTimes++;const _t=J[C.__cacheKey];_t!==void 0&&(J[C.__cacheKey].usedTimes--,_t.usedTimes===0&&v(S)),C.__cacheKey=K,C.__webglTexture=J[K].texture}return z}function Z(C,S,z){let j=r.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(j=r.TEXTURE_2D_ARRAY),S.isData3DTexture&&(j=r.TEXTURE_3D);const J=Ut(C,S),K=S.source;e.bindTexture(j,C.__webglTexture,r.TEXTURE0+z);const _t=n.get(K);if(K.version!==_t.__version||J===!0){e.activeTexture(r.TEXTURE0+z);const at=$t.getPrimaries($t.workingColorSpace),dt=S.colorSpace===""?null:$t.getPrimaries(S.colorSpace),Ht=S.colorSpace===""||at===dt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht);let rt=_(S.image,!1,i.maxTextureSize);rt=bt(S,rt);const Mt=s.convert(S.format,S.colorSpace),Ct=s.convert(S.type);let Pt=y(S.internalFormat,Mt,Ct,S.colorSpace,S.isVideoTexture);wt(j,S);let St;const Xt=S.mipmaps,Bt=S.isVideoTexture!==!0,re=_t.__version===void 0||J===!0,L=K.dataReady,ct=R(S,rt);if(S.isDepthTexture)Pt=M(S.format===1027,S.type),re&&(Bt?e.texStorage2D(r.TEXTURE_2D,1,Pt,rt.width,rt.height):e.texImage2D(r.TEXTURE_2D,0,Pt,rt.width,rt.height,0,Mt,Ct,null));else if(S.isDataTexture)if(Xt.length>0){Bt&&re&&e.texStorage2D(r.TEXTURE_2D,ct,Pt,Xt[0].width,Xt[0].height);for(let q=0,Q=Xt.length;q<Q;q++)St=Xt[q],Bt?L&&e.texSubImage2D(r.TEXTURE_2D,q,0,0,St.width,St.height,Mt,Ct,St.data):e.texImage2D(r.TEXTURE_2D,q,Pt,St.width,St.height,0,Mt,Ct,St.data);S.generateMipmaps=!1}else Bt?(re&&e.texStorage2D(r.TEXTURE_2D,ct,Pt,rt.width,rt.height),L&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,rt.width,rt.height,Mt,Ct,rt.data)):e.texImage2D(r.TEXTURE_2D,0,Pt,rt.width,rt.height,0,Mt,Ct,rt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Bt&&re&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ct,Pt,Xt[0].width,Xt[0].height,rt.depth);for(let q=0,Q=Xt.length;q<Q;q++)if(St=Xt[q],S.format!==1023)if(Mt!==null)if(Bt){if(L)if(S.layerUpdates.size>0){const mt=Rs(St.width,St.height,S.format,S.type);for(const ft of S.layerUpdates){const It=St.data.subarray(ft*mt/St.data.BYTES_PER_ELEMENT,(ft+1)*mt/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,q,0,0,ft,St.width,St.height,1,Mt,It)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,q,0,0,0,St.width,St.height,rt.depth,Mt,St.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,q,Pt,St.width,St.height,rt.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?L&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,q,0,0,0,St.width,St.height,rt.depth,Mt,Ct,St.data):e.texImage3D(r.TEXTURE_2D_ARRAY,q,Pt,St.width,St.height,rt.depth,0,Mt,Ct,St.data)}else{Bt&&re&&e.texStorage2D(r.TEXTURE_2D,ct,Pt,Xt[0].width,Xt[0].height);for(let q=0,Q=Xt.length;q<Q;q++)St=Xt[q],S.format!==1023?Mt!==null?Bt?L&&e.compressedTexSubImage2D(r.TEXTURE_2D,q,0,0,St.width,St.height,Mt,St.data):e.compressedTexImage2D(r.TEXTURE_2D,q,Pt,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?L&&e.texSubImage2D(r.TEXTURE_2D,q,0,0,St.width,St.height,Mt,Ct,St.data):e.texImage2D(r.TEXTURE_2D,q,Pt,St.width,St.height,0,Mt,Ct,St.data)}else if(S.isDataArrayTexture)if(Bt){if(re&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ct,Pt,rt.width,rt.height,rt.depth),L)if(S.layerUpdates.size>0){const q=Rs(rt.width,rt.height,S.format,S.type);for(const Q of S.layerUpdates){const mt=rt.data.subarray(Q*q/rt.data.BYTES_PER_ELEMENT,(Q+1)*q/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Q,rt.width,rt.height,1,Mt,Ct,mt)}S.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,Mt,Ct,rt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Pt,rt.width,rt.height,rt.depth,0,Mt,Ct,rt.data);else if(S.isData3DTexture)Bt?(re&&e.texStorage3D(r.TEXTURE_3D,ct,Pt,rt.width,rt.height,rt.depth),L&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,Mt,Ct,rt.data)):e.texImage3D(r.TEXTURE_3D,0,Pt,rt.width,rt.height,rt.depth,0,Mt,Ct,rt.data);else if(S.isFramebufferTexture){if(re)if(Bt)e.texStorage2D(r.TEXTURE_2D,ct,Pt,rt.width,rt.height);else{let q=rt.width,Q=rt.height;for(let mt=0;mt<ct;mt++)e.texImage2D(r.TEXTURE_2D,mt,Pt,q,Q,0,Mt,Ct,null),q>>=1,Q>>=1}}else if(Xt.length>0){if(Bt&&re){const q=pt(Xt[0]);e.texStorage2D(r.TEXTURE_2D,ct,Pt,q.width,q.height)}for(let q=0,Q=Xt.length;q<Q;q++)St=Xt[q],Bt?L&&e.texSubImage2D(r.TEXTURE_2D,q,0,0,Mt,Ct,St):e.texImage2D(r.TEXTURE_2D,q,Pt,Mt,Ct,St);S.generateMipmaps=!1}else if(Bt){if(re){const q=pt(rt);e.texStorage2D(r.TEXTURE_2D,ct,Pt,q.width,q.height)}L&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,Mt,Ct,rt)}else e.texImage2D(r.TEXTURE_2D,0,Pt,Mt,Ct,rt);p(S)&&u(j),_t.__version=K.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function it(C,S,z){if(S.image.length!==6)return;const j=Ut(C,S),J=S.source;e.bindTexture(r.TEXTURE_CUBE_MAP,C.__webglTexture,r.TEXTURE0+z);const K=n.get(J);if(J.version!==K.__version||j===!0){e.activeTexture(r.TEXTURE0+z);const _t=$t.getPrimaries($t.workingColorSpace),at=S.colorSpace===""?null:$t.getPrimaries(S.colorSpace),dt=S.colorSpace===""||_t===at?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);const Ht=S.isCompressedTexture||S.image[0].isCompressedTexture,rt=S.image[0]&&S.image[0].isDataTexture,Mt=[];for(let Q=0;Q<6;Q++)!Ht&&!rt?Mt[Q]=_(S.image[Q],!0,i.maxCubemapSize):Mt[Q]=rt?S.image[Q].image:S.image[Q],Mt[Q]=bt(S,Mt[Q]);const Ct=Mt[0],Pt=s.convert(S.format,S.colorSpace),St=s.convert(S.type),Xt=y(S.internalFormat,Pt,St,S.colorSpace),Bt=S.isVideoTexture!==!0,re=K.__version===void 0||j===!0,L=J.dataReady;let ct=R(S,Ct);wt(r.TEXTURE_CUBE_MAP,S);let q;if(Ht){Bt&&re&&e.texStorage2D(r.TEXTURE_CUBE_MAP,ct,Xt,Ct.width,Ct.height);for(let Q=0;Q<6;Q++){q=Mt[Q].mipmaps;for(let mt=0;mt<q.length;mt++){const ft=q[mt];S.format!==1023?Pt!==null?Bt?L&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt,0,0,ft.width,ft.height,Pt,ft.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt,Xt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?L&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt,0,0,ft.width,ft.height,Pt,St,ft.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt,Xt,ft.width,ft.height,0,Pt,St,ft.data)}}}else{if(q=S.mipmaps,Bt&&re){q.length>0&&ct++;const Q=pt(Mt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,ct,Xt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(rt){Bt?L&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Mt[Q].width,Mt[Q].height,Pt,St,Mt[Q].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Xt,Mt[Q].width,Mt[Q].height,0,Pt,St,Mt[Q].data);for(let mt=0;mt<q.length;mt++){const It=q[mt].image[Q].image;Bt?L&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt+1,0,0,It.width,It.height,Pt,St,It.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt+1,Xt,It.width,It.height,0,Pt,St,It.data)}}else{Bt?L&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Pt,St,Mt[Q]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Xt,Pt,St,Mt[Q]);for(let mt=0;mt<q.length;mt++){const ft=q[mt];Bt?L&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt+1,0,0,Pt,St,ft.image[Q]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt+1,Xt,Pt,St,ft.image[Q])}}}p(S)&&u(r.TEXTURE_CUBE_MAP),K.__version=J.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function gt(C,S,z,j,J,K){const _t=s.convert(z.format,z.colorSpace),at=s.convert(z.type),dt=y(z.internalFormat,_t,at,z.colorSpace),Ht=n.get(S),rt=n.get(z);if(rt.__renderTarget=S,!Ht.__hasExternalTextures){const Mt=Math.max(1,S.width>>K),Ct=Math.max(1,S.height>>K);J===r.TEXTURE_3D||J===r.TEXTURE_2D_ARRAY?e.texImage3D(J,K,dt,Mt,Ct,S.depth,0,_t,at,null):e.texImage2D(J,K,dt,Mt,Ct,0,_t,at,null)}e.bindFramebuffer(r.FRAMEBUFFER,C),kt(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,j,J,rt.__webglTexture,0,Nt(S)):(J===r.TEXTURE_2D||J>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,j,J,rt.__webglTexture,K),e.bindFramebuffer(r.FRAMEBUFFER,null)}function st(C,S,z){if(r.bindRenderbuffer(r.RENDERBUFFER,C),S.depthBuffer){const j=S.depthTexture,J=j&&j.isDepthTexture?j.type:null,K=M(S.stencilBuffer,J),_t=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,at=Nt(S);kt(S)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,at,K,S.width,S.height):z?r.renderbufferStorageMultisample(r.RENDERBUFFER,at,K,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,K,S.width,S.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,_t,r.RENDERBUFFER,C)}else{const j=S.textures;for(let J=0;J<j.length;J++){const K=j[J],_t=s.convert(K.format,K.colorSpace),at=s.convert(K.type),dt=y(K.internalFormat,_t,at,K.colorSpace),Ht=Nt(S);z&&kt(S)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ht,dt,S.width,S.height):kt(S)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ht,dt,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,dt,S.width,S.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function xt(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(S.depthTexture);j.__renderTarget=S,(!j.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),W(S.depthTexture,0);const J=j.__webglTexture,K=Nt(S);if(S.depthTexture.format===1026)kt(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,J,0,K):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,J,0);else if(S.depthTexture.format===1027)kt(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,J,0,K):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function At(C){const S=n.get(C),z=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){const j=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),j){const J=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,j.removeEventListener("dispose",J)};j.addEventListener("dispose",J),S.__depthDisposeCallback=J}S.__boundDepthTexture=j}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");xt(S.__webglFramebuffer,C)}else if(z){S.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[j]),S.__webglDepthbuffer[j]===void 0)S.__webglDepthbuffer[j]=r.createRenderbuffer(),st(S.__webglDepthbuffer[j],C,!1);else{const J=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,K=S.__webglDepthbuffer[j];r.bindRenderbuffer(r.RENDERBUFFER,K),r.framebufferRenderbuffer(r.FRAMEBUFFER,J,r.RENDERBUFFER,K)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=r.createRenderbuffer(),st(S.__webglDepthbuffer,C,!1);else{const j=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,J=S.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,J),r.framebufferRenderbuffer(r.FRAMEBUFFER,j,r.RENDERBUFFER,J)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Rt(C,S,z){const j=n.get(C);S!==void 0&&gt(j.__webglFramebuffer,C,C.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),z!==void 0&&At(C)}function Jt(C){const S=C.texture,z=n.get(C),j=n.get(S);C.addEventListener("dispose",E);const J=C.textures,K=C.isWebGLCubeRenderTarget===!0,_t=J.length>1;if(_t||(j.__webglTexture===void 0&&(j.__webglTexture=r.createTexture()),j.__version=S.version,a.memory.textures++),K){z.__webglFramebuffer=[];for(let at=0;at<6;at++)if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer[at]=[];for(let dt=0;dt<S.mipmaps.length;dt++)z.__webglFramebuffer[at][dt]=r.createFramebuffer()}else z.__webglFramebuffer[at]=r.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer=[];for(let at=0;at<S.mipmaps.length;at++)z.__webglFramebuffer[at]=r.createFramebuffer()}else z.__webglFramebuffer=r.createFramebuffer();if(_t)for(let at=0,dt=J.length;at<dt;at++){const Ht=n.get(J[at]);Ht.__webglTexture===void 0&&(Ht.__webglTexture=r.createTexture(),a.memory.textures++)}if(C.samples>0&&kt(C)===!1){z.__webglMultisampledFramebuffer=r.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let at=0;at<J.length;at++){const dt=J[at];z.__webglColorRenderbuffer[at]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,z.__webglColorRenderbuffer[at]);const Ht=s.convert(dt.format,dt.colorSpace),rt=s.convert(dt.type),Mt=y(dt.internalFormat,Ht,rt,dt.colorSpace,C.isXRRenderTarget===!0),Ct=Nt(C);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ct,Mt,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+at,r.RENDERBUFFER,z.__webglColorRenderbuffer[at])}r.bindRenderbuffer(r.RENDERBUFFER,null),C.depthBuffer&&(z.__webglDepthRenderbuffer=r.createRenderbuffer(),st(z.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(K){e.bindTexture(r.TEXTURE_CUBE_MAP,j.__webglTexture),wt(r.TEXTURE_CUBE_MAP,S);for(let at=0;at<6;at++)if(S.mipmaps&&S.mipmaps.length>0)for(let dt=0;dt<S.mipmaps.length;dt++)gt(z.__webglFramebuffer[at][dt],C,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+at,dt);else gt(z.__webglFramebuffer[at],C,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);p(S)&&u(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(_t){for(let at=0,dt=J.length;at<dt;at++){const Ht=J[at],rt=n.get(Ht);e.bindTexture(r.TEXTURE_2D,rt.__webglTexture),wt(r.TEXTURE_2D,Ht),gt(z.__webglFramebuffer,C,Ht,r.COLOR_ATTACHMENT0+at,r.TEXTURE_2D,0),p(Ht)&&u(r.TEXTURE_2D)}e.unbindTexture()}else{let at=r.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(at=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(at,j.__webglTexture),wt(at,S),S.mipmaps&&S.mipmaps.length>0)for(let dt=0;dt<S.mipmaps.length;dt++)gt(z.__webglFramebuffer[dt],C,S,r.COLOR_ATTACHMENT0,at,dt);else gt(z.__webglFramebuffer,C,S,r.COLOR_ATTACHMENT0,at,0);p(S)&&u(at),e.unbindTexture()}C.depthBuffer&&At(C)}function Ot(C){const S=C.textures;for(let z=0,j=S.length;z<j;z++){const J=S[z];if(p(J)){const K=b(C),_t=n.get(J).__webglTexture;e.bindTexture(K,_t),u(K),e.unbindTexture()}}}const ee=[],D=[];function xe(C){if(C.samples>0){if(kt(C)===!1){const S=C.textures,z=C.width,j=C.height;let J=r.COLOR_BUFFER_BIT;const K=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,_t=n.get(C),at=S.length>1;if(at)for(let dt=0;dt<S.length;dt++)e.bindFramebuffer(r.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+dt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,_t.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+dt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let dt=0;dt<S.length;dt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(J|=r.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(J|=r.STENCIL_BUFFER_BIT)),at){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,_t.__webglColorRenderbuffer[dt]);const Ht=n.get(S[dt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Ht,0)}r.blitFramebuffer(0,0,z,j,0,0,z,j,J,r.NEAREST),l===!0&&(ee.length=0,D.length=0,ee.push(r.COLOR_ATTACHMENT0+dt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ee.push(K),D.push(K),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,D)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ee))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),at)for(let dt=0;dt<S.length;dt++){e.bindFramebuffer(r.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+dt,r.RENDERBUFFER,_t.__webglColorRenderbuffer[dt]);const Ht=n.get(S[dt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,_t.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+dt,r.TEXTURE_2D,Ht,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const S=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[S])}}}function Nt(C){return Math.min(i.maxSamples,C.samples)}function kt(C){const S=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Y(C){const S=a.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function bt(C,S){const z=C.colorSpace,j=C.format,J=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||z!==jn&&z!==""&&($t.getTransfer(z)===te?(j!==1023||J!==1009)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),S}function pt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=B,this.setTexture2D=W,this.setTexture2DArray=V,this.setTexture3D=$,this.setTextureCube=G,this.rebindTextures=Rt,this.setupRenderTarget=Jt,this.updateRenderTargetMipmap=Ot,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=At,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=kt}function $u(r,t){function e(n,i=""){let s;const a=$t.getTransfer(i);if(n===1009)return r.UNSIGNED_BYTE;if(n===1017)return r.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return r.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===1010)return r.BYTE;if(n===1011)return r.SHORT;if(n===1012)return r.UNSIGNED_SHORT;if(n===1013)return r.INT;if(n===1014)return r.UNSIGNED_INT;if(n===1015)return r.FLOAT;if(n===1016)return r.HALF_FLOAT;if(n===1021)return r.ALPHA;if(n===1022)return r.RGB;if(n===1023)return r.RGBA;if(n===1024)return r.LUMINANCE;if(n===1025)return r.LUMINANCE_ALPHA;if(n===1026)return r.DEPTH_COMPONENT;if(n===1027)return r.DEPTH_STENCIL;if(n===1028)return r.RED;if(n===1029)return r.RED_INTEGER;if(n===1030)return r.RG;if(n===1031)return r.RG_INTEGER;if(n===1033)return r.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(a===te)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===33776)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===33776)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===35840)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===36196||n===37492)return a===te?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===37496)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===37808)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===36492)return a===te?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===36492)return s.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}const Zu={type:"move"};class Dr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const p=e.getJointPose(_,n),u=this._getHandJoint(c,_);p!==null&&(u.matrix.fromArray(p.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=p.radius),u.visible=p!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),m=.02,g=.005;c.inputState.pinching&&d>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Zu)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Xe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Ku=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ju=`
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

}`;class Ju{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new we,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new fe({vertexShader:Ku,fragmentShader:ju,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new ei(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Qu extends Qn{constructor(t,e){super();const n=this;let i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,m=null,g=null;const _=new Ju,p=e.getContextAttributes();let u=null,b=null;const y=[],M=[],R=new Vt;let w=null;const E=new Ue;E.viewport=new ne;const A=new Ue;A.viewport=new ne;const v=[E,A],x=new xo;let P=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let it=y[Z];return it===void 0&&(it=new Dr,y[Z]=it),it.getTargetRaySpace()},this.getControllerGrip=function(Z){let it=y[Z];return it===void 0&&(it=new Dr,y[Z]=it),it.getGripSpace()},this.getHand=function(Z){let it=y[Z];return it===void 0&&(it=new Dr,y[Z]=it),it.getHandSpace()};function U(Z){const it=M.indexOf(Z.inputSource);if(it===-1)return;const gt=y[it];gt!==void 0&&(gt.update(Z.inputSource,Z.frame,c||a),gt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function O(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",W);for(let Z=0;Z<y.length;Z++){const it=M[Z];it!==null&&(M[Z]=null,y[Z].disconnect(it))}P=null,B=null,_.reset(),t.setRenderTarget(u),m=null,d=null,f=null,i=null,b=null,Ut.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(u=t.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",O),i.addEventListener("inputsourceschange",W),p.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(R),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let gt=null,st=null,xt=null;p.depth&&(xt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=p.stencil?1027:1026,st=p.stencil?1020:1014);const At={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:s};f=new XRWebGLBinding(i,e),d=f.createProjectionLayer(At),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new on(d.textureWidth,d.textureHeight,{format:1023,type:1009,depthTexture:new _a(d.textureWidth,d.textureHeight,st,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{const gt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(i,e,gt),i.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new on(m.framebufferWidth,m.framebufferHeight,{format:1023,type:1009,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Ut.setContext(i),Ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function W(Z){for(let it=0;it<Z.removed.length;it++){const gt=Z.removed[it],st=M.indexOf(gt);st>=0&&(M[st]=null,y[st].disconnect(gt))}for(let it=0;it<Z.added.length;it++){const gt=Z.added[it];let st=M.indexOf(gt);if(st===-1){for(let At=0;At<y.length;At++)if(At>=M.length){M.push(gt),st=At;break}else if(M[At]===null){M[At]=gt,st=At;break}if(st===-1)break}const xt=y[st];xt&&xt.connect(gt)}}const V=new I,$=new I;function G(Z,it,gt){V.setFromMatrixPosition(it.matrixWorld),$.setFromMatrixPosition(gt.matrixWorld);const st=V.distanceTo($),xt=it.projectionMatrix.elements,At=gt.projectionMatrix.elements,Rt=xt[14]/(xt[10]-1),Jt=xt[14]/(xt[10]+1),Ot=(xt[9]+1)/xt[5],ee=(xt[9]-1)/xt[5],D=(xt[8]-1)/xt[0],xe=(At[8]+1)/At[0],Nt=Rt*D,kt=Rt*xe,Y=st/(-D+xe),bt=Y*-D;if(it.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(bt),Z.translateZ(Y),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),xt[10]===-1)Z.projectionMatrix.copy(it.projectionMatrix),Z.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{const pt=Rt+Y,C=Jt+Y,S=Nt-bt,z=kt+(st-bt),j=Ot*Jt/C*pt,J=ee*Jt/C*pt;Z.projectionMatrix.makePerspective(S,z,j,J,pt,C),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function et(Z,it){it===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(it.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let it=Z.near,gt=Z.far;_.texture!==null&&(_.depthNear>0&&(it=_.depthNear),_.depthFar>0&&(gt=_.depthFar)),x.near=A.near=E.near=it,x.far=A.far=E.far=gt,(P!==x.near||B!==x.far)&&(i.updateRenderState({depthNear:x.near,depthFar:x.far}),P=x.near,B=x.far),E.layers.mask=Z.layers.mask|2,A.layers.mask=Z.layers.mask|4,x.layers.mask=E.layers.mask|A.layers.mask;const st=Z.parent,xt=x.cameras;et(x,st);for(let At=0;At<xt.length;At++)et(xt[At],st);xt.length===2?G(x,E,A):x.projectionMatrix.copy(E.projectionMatrix),tt(Z,x,st)};function tt(Z,it,gt){gt===null?Z.matrix.copy(it.matrixWorld):(Z.matrix.copy(gt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(it.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(it.projectionMatrix),Z.projectionMatrixInverse.copy(it.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Nr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(x)};let ut=null;function wt(Z,it){if(h=it.getViewerPose(c||a),g=it,h!==null){const gt=h.views;m!==null&&(t.setRenderTargetFramebuffer(b,m.framebuffer),t.setRenderTarget(b));let st=!1;gt.length!==x.cameras.length&&(x.cameras.length=0,st=!0);for(let At=0;At<gt.length;At++){const Rt=gt[At];let Jt=null;if(m!==null)Jt=m.getViewport(Rt);else{const ee=f.getViewSubImage(d,Rt);Jt=ee.viewport,At===0&&(t.setRenderTargetTextures(b,ee.colorTexture,d.ignoreDepthValues?void 0:ee.depthStencilTexture),t.setRenderTarget(b))}let Ot=v[At];Ot===void 0&&(Ot=new Ue,Ot.layers.enable(At),Ot.viewport=new ne,v[At]=Ot),Ot.matrix.fromArray(Rt.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(Rt.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),At===0&&(x.matrix.copy(Ot.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),st===!0&&x.cameras.push(Ot)}const xt=i.enabledFeatures;if(xt&&xt.includes("depth-sensing")){const At=f.getDepthInformation(gt[0]);At&&At.isValid&&At.texture&&_.init(t,At,i.renderState)}}for(let gt=0;gt<y.length;gt++){const st=M[gt],xt=y[gt];st!==null&&xt!==void 0&&xt.update(st,it,c||a)}ut&&ut(Z,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),g=null}const Ut=new Ma;Ut.setAnimationLoop(wt),this.setAnimationLoop=function(Z){ut=Z},this.dispose=function(){}}}const wn=new qe,td=new ie;function ed(r,t){function e(p,u){p.matrixAutoUpdate===!0&&p.updateMatrix(),u.value.copy(p.matrix)}function n(p,u){u.color.getRGB(p.fogColor.value,fa(r)),u.isFog?(p.fogNear.value=u.near,p.fogFar.value=u.far):u.isFogExp2&&(p.fogDensity.value=u.density)}function i(p,u,b,y,M){u.isMeshBasicMaterial||u.isMeshLambertMaterial?s(p,u):u.isMeshToonMaterial?(s(p,u),f(p,u)):u.isMeshPhongMaterial?(s(p,u),h(p,u)):u.isMeshStandardMaterial?(s(p,u),d(p,u),u.isMeshPhysicalMaterial&&m(p,u,M)):u.isMeshMatcapMaterial?(s(p,u),g(p,u)):u.isMeshDepthMaterial?s(p,u):u.isMeshDistanceMaterial?(s(p,u),_(p,u)):u.isMeshNormalMaterial?s(p,u):u.isLineBasicMaterial?(a(p,u),u.isLineDashedMaterial&&o(p,u)):u.isPointsMaterial?l(p,u,b,y):u.isSpriteMaterial?c(p,u):u.isShadowMaterial?(p.color.value.copy(u.color),p.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(p,u){p.opacity.value=u.opacity,u.color&&p.diffuse.value.copy(u.color),u.emissive&&p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(p.map.value=u.map,e(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.bumpMap&&(p.bumpMap.value=u.bumpMap,e(u.bumpMap,p.bumpMapTransform),p.bumpScale.value=u.bumpScale,u.side===1&&(p.bumpScale.value*=-1)),u.normalMap&&(p.normalMap.value=u.normalMap,e(u.normalMap,p.normalMapTransform),p.normalScale.value.copy(u.normalScale),u.side===1&&p.normalScale.value.negate()),u.displacementMap&&(p.displacementMap.value=u.displacementMap,e(u.displacementMap,p.displacementMapTransform),p.displacementScale.value=u.displacementScale,p.displacementBias.value=u.displacementBias),u.emissiveMap&&(p.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,p.emissiveMapTransform)),u.specularMap&&(p.specularMap.value=u.specularMap,e(u.specularMap,p.specularMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest);const b=t.get(u),y=b.envMap,M=b.envMapRotation;y&&(p.envMap.value=y,wn.copy(M),wn.x*=-1,wn.y*=-1,wn.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(wn.y*=-1,wn.z*=-1),p.envMapRotation.value.setFromMatrix4(td.makeRotationFromEuler(wn)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=u.reflectivity,p.ior.value=u.ior,p.refractionRatio.value=u.refractionRatio),u.lightMap&&(p.lightMap.value=u.lightMap,p.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,p.lightMapTransform)),u.aoMap&&(p.aoMap.value=u.aoMap,p.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,p.aoMapTransform))}function a(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,u.map&&(p.map.value=u.map,e(u.map,p.mapTransform))}function o(p,u){p.dashSize.value=u.dashSize,p.totalSize.value=u.dashSize+u.gapSize,p.scale.value=u.scale}function l(p,u,b,y){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.size.value=u.size*b,p.scale.value=y*.5,u.map&&(p.map.value=u.map,e(u.map,p.uvTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function c(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.rotation.value=u.rotation,u.map&&(p.map.value=u.map,e(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function h(p,u){p.specular.value.copy(u.specular),p.shininess.value=Math.max(u.shininess,1e-4)}function f(p,u){u.gradientMap&&(p.gradientMap.value=u.gradientMap)}function d(p,u){p.metalness.value=u.metalness,u.metalnessMap&&(p.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,p.metalnessMapTransform)),p.roughness.value=u.roughness,u.roughnessMap&&(p.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,p.roughnessMapTransform)),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)}function m(p,u,b){p.ior.value=u.ior,u.sheen>0&&(p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),p.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(p.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,p.sheenColorMapTransform)),u.sheenRoughnessMap&&(p.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,p.sheenRoughnessMapTransform))),u.clearcoat>0&&(p.clearcoat.value=u.clearcoat,p.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(p.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,p.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(p.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===1&&p.clearcoatNormalScale.value.negate())),u.dispersion>0&&(p.dispersion.value=u.dispersion),u.iridescence>0&&(p.iridescence.value=u.iridescence,p.iridescenceIOR.value=u.iridescenceIOR,p.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(p.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,p.iridescenceMapTransform)),u.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),u.transmission>0&&(p.transmission.value=u.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),u.transmissionMap&&(p.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,p.transmissionMapTransform)),p.thickness.value=u.thickness,u.thicknessMap&&(p.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=u.attenuationDistance,p.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(p.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(p.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=u.specularIntensity,p.specularColor.value.copy(u.specularColor),u.specularColorMap&&(p.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,p.specularColorMapTransform)),u.specularIntensityMap&&(p.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,u){u.matcap&&(p.matcap.value=u.matcap)}function _(p,u){const b=t.get(u).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function nd(r,t,e,n){let i={},s={},a=[];const o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,y){const M=y.program;n.uniformBlockBinding(b,M)}function c(b,y){let M=i[b.id];M===void 0&&(g(b),M=h(b),i[b.id]=M,b.addEventListener("dispose",p));const R=y.program;n.updateUBOMapping(b,R);const w=t.render.frame;s[b.id]!==w&&(d(b),s[b.id]=w)}function h(b){const y=f();b.__bindingPointIndex=y;const M=r.createBuffer(),R=b.__size,w=b.usage;return r.bindBuffer(r.UNIFORM_BUFFER,M),r.bufferData(r.UNIFORM_BUFFER,R,w),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,y,M),M}function f(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){const y=i[b.id],M=b.uniforms,R=b.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let w=0,E=M.length;w<E;w++){const A=Array.isArray(M[w])?M[w]:[M[w]];for(let v=0,x=A.length;v<x;v++){const P=A[v];if(m(P,w,v,R)===!0){const B=P.__offset,U=Array.isArray(P.value)?P.value:[P.value];let O=0;for(let W=0;W<U.length;W++){const V=U[W],$=_(V);typeof V=="number"||typeof V=="boolean"?(P.__data[0]=V,r.bufferSubData(r.UNIFORM_BUFFER,B+O,P.__data)):V.isMatrix3?(P.__data[0]=V.elements[0],P.__data[1]=V.elements[1],P.__data[2]=V.elements[2],P.__data[3]=0,P.__data[4]=V.elements[3],P.__data[5]=V.elements[4],P.__data[6]=V.elements[5],P.__data[7]=0,P.__data[8]=V.elements[6],P.__data[9]=V.elements[7],P.__data[10]=V.elements[8],P.__data[11]=0):(V.toArray(P.__data,O),O+=$.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,B,P.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function m(b,y,M,R){const w=b.value,E=y+"_"+M;if(R[E]===void 0)return typeof w=="number"||typeof w=="boolean"?R[E]=w:R[E]=w.clone(),!0;{const A=R[E];if(typeof w=="number"||typeof w=="boolean"){if(A!==w)return R[E]=w,!0}else if(A.equals(w)===!1)return A.copy(w),!0}return!1}function g(b){const y=b.uniforms;let M=0;const R=16;for(let E=0,A=y.length;E<A;E++){const v=Array.isArray(y[E])?y[E]:[y[E]];for(let x=0,P=v.length;x<P;x++){const B=v[x],U=Array.isArray(B.value)?B.value:[B.value];for(let O=0,W=U.length;O<W;O++){const V=U[O],$=_(V),G=M%R,et=G%$.boundary,tt=G+et;M+=et,tt!==0&&R-tt<$.storage&&(M+=R-tt),B.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=M,M+=$.storage}}}const w=M%R;return w>0&&(M+=R-w),b.__size=M,b.__cache={},this}function _(b){const y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=48,y.storage=48):b.isMatrix4?(y.boundary=64,y.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),y}function p(b){const y=b.target;y.removeEventListener("dispose",p);const M=a.indexOf(y.__bindingPointIndex);a.splice(M,1),r.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function u(){for(const b in i)r.deleteBuffer(i[b]);a=[],i={},s={}}return{bind:l,update:c,dispose:u}}class id{constructor(t={}){const{canvas:e=Ua(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const g=new Uint32Array(4),_=new Int32Array(4);let p=null,u=null;const b=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Fe,this.toneMapping=0,this.toneMappingExposure=1;const M=this;let R=!1,w=0,E=0,A=null,v=-1,x=null;const P=new ne,B=new ne;let U=null;const O=new ot(0);let W=0,V=e.width,$=e.height,G=1,et=null,tt=null;const ut=new ne(0,0,V,$),wt=new ne(0,0,V,$);let Ut=!1;const Z=new Hr;let it=!1,gt=!1;this.transmissionResolutionScale=1;const st=new ie,xt=new ie,At=new I,Rt=new ne,Jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ot=!1;function ee(){return A===null?G:1}let D=n;function xe(T,F){return e.getContext(T,F)}try{const T={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r172"),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),D===null){const F="webgl2";if(D=xe(F,T),D===null)throw xe(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Nt,kt,Y,bt,pt,C,S,z,j,J,K,_t,at,dt,Ht,rt,Mt,Ct,Pt,St,Xt,Bt,re,L;function ct(){Nt=new dh(D),Nt.init(),Bt=new $u(D,Nt),kt=new ah(D,Nt,t,Bt),Y=new qu(D,Nt),kt.reverseDepthBuffer&&d&&Y.buffers.depth.setReversed(!0),bt=new mh(D),pt=new Iu,C=new Yu(D,Nt,Y,pt,kt,Bt,bt),S=new lh(M),z=new uh(M),j=new yo(D),re=new rh(D,j),J=new fh(D,j,bt,re),K=new _h(D,J,j,bt),Pt=new gh(D,kt,C),rt=new oh(pt),_t=new Lu(M,S,z,Nt,kt,re,rt),at=new ed(M,pt),dt=new Uu,Ht=new Gu(Nt),Ct=new ih(M,S,z,Y,K,m,l),Mt=new Wu(M,K,kt),L=new nd(D,bt,kt,Y),St=new sh(D,Nt,bt),Xt=new ph(D,Nt,bt),bt.programs=_t.programs,M.capabilities=kt,M.extensions=Nt,M.properties=pt,M.renderLists=dt,M.shadowMap=Mt,M.state=Y,M.info=bt}ct();const q=new Qu(M,D);this.xr=q,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const T=Nt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Nt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(T){T!==void 0&&(G=T,this.setSize(V,$,!1))},this.getSize=function(T){return T.set(V,$)},this.setSize=function(T,F,H=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=T,$=F,e.width=Math.floor(T*G),e.height=Math.floor(F*G),H===!0&&(e.style.width=T+"px",e.style.height=F+"px"),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(V*G,$*G).floor()},this.setDrawingBufferSize=function(T,F,H){V=T,$=F,G=H,e.width=Math.floor(T*H),e.height=Math.floor(F*H),this.setViewport(0,0,T,F)},this.getCurrentViewport=function(T){return T.copy(P)},this.getViewport=function(T){return T.copy(ut)},this.setViewport=function(T,F,H,X){T.isVector4?ut.set(T.x,T.y,T.z,T.w):ut.set(T,F,H,X),Y.viewport(P.copy(ut).multiplyScalar(G).round())},this.getScissor=function(T){return T.copy(wt)},this.setScissor=function(T,F,H,X){T.isVector4?wt.set(T.x,T.y,T.z,T.w):wt.set(T,F,H,X),Y.scissor(B.copy(wt).multiplyScalar(G).round())},this.getScissorTest=function(){return Ut},this.setScissorTest=function(T){Y.setScissorTest(Ut=T)},this.setOpaqueSort=function(T){et=T},this.setTransparentSort=function(T){tt=T},this.getClearColor=function(T){return T.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor.apply(Ct,arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha.apply(Ct,arguments)},this.clear=function(T=!0,F=!0,H=!0){let X=0;if(T){let N=!1;if(A!==null){const nt=A.texture.format;N=nt===1033||nt===1031||nt===1029}if(N){const nt=A.texture.type,ht=nt===1009||nt===1014||nt===1012||nt===1020||nt===1017||nt===1018,vt=Ct.getClearColor(),yt=Ct.getClearAlpha(),Dt=vt.r,Lt=vt.g,Tt=vt.b;ht?(g[0]=Dt,g[1]=Lt,g[2]=Tt,g[3]=yt,D.clearBufferuiv(D.COLOR,0,g)):(_[0]=Dt,_[1]=Lt,_[2]=Tt,_[3]=yt,D.clearBufferiv(D.COLOR,0,_))}else X|=D.COLOR_BUFFER_BIT}F&&(X|=D.DEPTH_BUFFER_BIT),H&&(X|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),Ct.dispose(),dt.dispose(),Ht.dispose(),pt.dispose(),S.dispose(),z.dispose(),K.dispose(),re.dispose(),L.dispose(),_t.dispose(),q.dispose(),q.removeEventListener("sessionstart",Zr),q.removeEventListener("sessionend",Kr),xn.stop()};function Q(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const T=bt.autoReset,F=Mt.enabled,H=Mt.autoUpdate,X=Mt.needsUpdate,N=Mt.type;ct(),bt.autoReset=T,Mt.enabled=F,Mt.autoUpdate=H,Mt.needsUpdate=X,Mt.type=N}function ft(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function It(T){const F=T.target;F.removeEventListener("dispose",It),oe(F)}function oe(T){be(T),pt.remove(T)}function be(T){const F=pt.get(T).programs;F!==void 0&&(F.forEach(function(H){_t.releaseProgram(H)}),T.isShaderMaterial&&_t.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,H,X,N,nt){F===null&&(F=Jt);const ht=N.isMesh&&N.matrixWorld.determinant()<0,vt=wa(T,F,H,X,N);Y.setMaterial(X,ht);let yt=H.index,Dt=1;if(X.wireframe===!0){if(yt=J.getWireframeAttribute(H),yt===void 0)return;Dt=2}const Lt=H.drawRange,Tt=H.attributes.position;let qt=Lt.start*Dt,Kt=(Lt.start+Lt.count)*Dt;nt!==null&&(qt=Math.max(qt,nt.start*Dt),Kt=Math.min(Kt,(nt.start+nt.count)*Dt)),yt!==null?(qt=Math.max(qt,0),Kt=Math.min(Kt,yt.count)):Tt!=null&&(qt=Math.max(qt,0),Kt=Math.min(Kt,Tt.count));const he=Kt-qt;if(he<0||he===1/0)return;re.setup(N,X,vt,H,yt);let le,Zt=St;if(yt!==null&&(le=j.get(yt),Zt=Xt,Zt.setIndex(le)),N.isMesh)X.wireframe===!0?(Y.setLineWidth(X.wireframeLinewidth*ee()),Zt.setMode(D.LINES)):Zt.setMode(D.TRIANGLES);else if(N.isLine){let Et=X.linewidth;Et===void 0&&(Et=1),Y.setLineWidth(Et*ee()),N.isLineSegments?Zt.setMode(D.LINES):N.isLineLoop?Zt.setMode(D.LINE_LOOP):Zt.setMode(D.LINE_STRIP)}else N.isPoints?Zt.setMode(D.POINTS):N.isSprite&&Zt.setMode(D.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Zt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Nt.get("WEBGL_multi_draw"))Zt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Et=N._multiDrawStarts,Se=N._multiDrawCounts,jt=N._multiDrawCount,Oe=yt?j.get(yt).bytesPerElement:1,Ln=pt.get(X).currentProgram.getUniforms();for(let De=0;De<jt;De++)Ln.setValue(D,"_gl_DrawID",De),Zt.render(Et[De]/Oe,Se[De])}else if(N.isInstancedMesh)Zt.renderInstances(qt,he,N.count);else if(H.isInstancedBufferGeometry){const Et=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Se=Math.min(H.instanceCount,Et);Zt.renderInstances(qt,he,Se)}else Zt.render(qt,he)};function Qt(T,F,H){T.transparent===!0&&T.side===2&&T.forceSinglePass===!1?(T.side=1,T.needsUpdate=!0,bi(T,F,H),T.side=0,T.needsUpdate=!0,bi(T,F,H),T.side=2):bi(T,F,H)}this.compile=function(T,F,H=null){H===null&&(H=T),u=Ht.get(H),u.init(F),y.push(u),H.traverseVisible(function(N){N.isLight&&N.layers.test(F.layers)&&(u.pushLight(N),N.castShadow&&u.pushShadow(N))}),T!==H&&T.traverseVisible(function(N){N.isLight&&N.layers.test(F.layers)&&(u.pushLight(N),N.castShadow&&u.pushShadow(N))}),u.setupLights();const X=new Set;return T.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const nt=N.material;if(nt)if(Array.isArray(nt))for(let ht=0;ht<nt.length;ht++){const vt=nt[ht];Qt(vt,H,N),X.add(vt)}else Qt(nt,H,N),X.add(nt)}),y.pop(),u=null,X},this.compileAsync=function(T,F,H=null){const X=this.compile(T,F,H);return new Promise(N=>{function nt(){if(X.forEach(function(ht){pt.get(ht).currentProgram.isReady()&&X.delete(ht)}),X.size===0){N(T);return}setTimeout(nt,10)}Nt.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let ke=null;function Ke(T){ke&&ke(T)}function Zr(){xn.stop()}function Kr(){xn.start()}const xn=new Ma;xn.setAnimationLoop(Ke),typeof self<"u"&&xn.setContext(self),this.setAnimationLoop=function(T){ke=T,q.setAnimationLoop(T),T===null?xn.stop():xn.start()},q.addEventListener("sessionstart",Zr),q.addEventListener("sessionend",Kr),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(F),F=q.getCamera()),T.isScene===!0&&T.onBeforeRender(M,T,F,A),u=Ht.get(T,y.length),u.init(F),y.push(u),xt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Z.setFromProjectionMatrix(xt),gt=this.localClippingEnabled,it=rt.init(this.clippingPlanes,gt),p=dt.get(T,b.length),p.init(),b.push(p),q.enabled===!0&&q.isPresenting===!0){const nt=M.xr.getDepthSensingMesh();nt!==null&&Qi(nt,F,-1/0,M.sortObjects)}Qi(T,F,0,M.sortObjects),p.finish(),M.sortObjects===!0&&p.sort(et,tt),Ot=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Ot&&Ct.addToRenderList(p,T),this.info.render.frame++,it===!0&&rt.beginShadows();const H=u.state.shadowsArray;Mt.render(H,T,F),it===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=p.opaque,N=p.transmissive;if(u.setupLights(),F.isArrayCamera){const nt=F.cameras;if(N.length>0)for(let ht=0,vt=nt.length;ht<vt;ht++){const yt=nt[ht];Jr(X,N,T,yt)}Ot&&Ct.render(T);for(let ht=0,vt=nt.length;ht<vt;ht++){const yt=nt[ht];jr(p,T,yt,yt.viewport)}}else N.length>0&&Jr(X,N,T,F),Ot&&Ct.render(T),jr(p,T,F);A!==null&&E===0&&(C.updateMultisampleRenderTarget(A),C.updateRenderTargetMipmap(A)),T.isScene===!0&&T.onAfterRender(M,T,F),re.resetDefaultState(),v=-1,x=null,y.pop(),y.length>0?(u=y[y.length-1],it===!0&&rt.setGlobalState(M.clippingPlanes,u.state.camera)):u=null,b.pop(),b.length>0?p=b[b.length-1]:p=null};function Qi(T,F,H,X){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)H=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)u.pushLight(T),T.castShadow&&u.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Z.intersectsSprite(T)){X&&Rt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(xt);const ht=K.update(T),vt=T.material;vt.visible&&p.push(T,ht,vt,H,Rt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Z.intersectsObject(T))){const ht=K.update(T),vt=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Rt.copy(T.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),Rt.copy(ht.boundingSphere.center)),Rt.applyMatrix4(T.matrixWorld).applyMatrix4(xt)),Array.isArray(vt)){const yt=ht.groups;for(let Dt=0,Lt=yt.length;Dt<Lt;Dt++){const Tt=yt[Dt],qt=vt[Tt.materialIndex];qt&&qt.visible&&p.push(T,ht,qt,H,Rt.z,Tt)}}else vt.visible&&p.push(T,ht,vt,H,Rt.z,null)}}const nt=T.children;for(let ht=0,vt=nt.length;ht<vt;ht++)Qi(nt[ht],F,H,X)}function jr(T,F,H,X){const N=T.opaque,nt=T.transmissive,ht=T.transparent;u.setupLightsView(H),it===!0&&rt.setGlobalState(M.clippingPlanes,H),X&&Y.viewport(P.copy(X)),N.length>0&&yi(N,F,H),nt.length>0&&yi(nt,F,H),ht.length>0&&yi(ht,F,H),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function Jr(T,F,H,X){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[X.id]===void 0&&(u.state.transmissionRenderTarget[X.id]=new on(1,1,{generateMipmaps:!0,type:Nt.has("EXT_color_buffer_half_float")||Nt.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$t.workingColorSpace}));const nt=u.state.transmissionRenderTarget[X.id],ht=X.viewport||P;nt.setSize(ht.z*M.transmissionResolutionScale,ht.w*M.transmissionResolutionScale);const vt=M.getRenderTarget();M.setRenderTarget(nt),M.getClearColor(O),W=M.getClearAlpha(),W<1&&M.setClearColor(16777215,.5),M.clear(),Ot&&Ct.render(H);const yt=M.toneMapping;M.toneMapping=0;const Dt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),u.setupLightsView(X),it===!0&&rt.setGlobalState(M.clippingPlanes,X),yi(T,H,X),C.updateMultisampleRenderTarget(nt),C.updateRenderTargetMipmap(nt),Nt.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let Tt=0,qt=F.length;Tt<qt;Tt++){const Kt=F[Tt],he=Kt.object,le=Kt.geometry,Zt=Kt.material,Et=Kt.group;if(Zt.side===2&&he.layers.test(X.layers)){const Se=Zt.side;Zt.side=1,Zt.needsUpdate=!0,Qr(he,H,X,le,Zt,Et),Zt.side=Se,Zt.needsUpdate=!0,Lt=!0}}Lt===!0&&(C.updateMultisampleRenderTarget(nt),C.updateRenderTargetMipmap(nt))}M.setRenderTarget(vt),M.setClearColor(O,W),Dt!==void 0&&(X.viewport=Dt),M.toneMapping=yt}function yi(T,F,H){const X=F.isScene===!0?F.overrideMaterial:null;for(let N=0,nt=T.length;N<nt;N++){const ht=T[N],vt=ht.object,yt=ht.geometry,Dt=X===null?ht.material:X,Lt=ht.group;vt.layers.test(H.layers)&&Qr(vt,F,H,yt,Dt,Lt)}}function Qr(T,F,H,X,N,nt){T.onBeforeRender(M,F,H,X,N,nt),T.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),N.onBeforeRender(M,F,H,X,T,nt),N.transparent===!0&&N.side===2&&N.forceSinglePass===!1?(N.side=1,N.needsUpdate=!0,M.renderBufferDirect(H,F,X,N,T,nt),N.side=0,N.needsUpdate=!0,M.renderBufferDirect(H,F,X,N,T,nt),N.side=2):M.renderBufferDirect(H,F,X,N,T,nt),T.onAfterRender(M,F,H,X,N,nt)}function bi(T,F,H){F.isScene!==!0&&(F=Jt);const X=pt.get(T),N=u.state.lights,nt=u.state.shadowsArray,ht=N.state.version,vt=_t.getParameters(T,N.state,nt,F,H),yt=_t.getProgramCacheKey(vt);let Dt=X.programs;X.environment=T.isMeshStandardMaterial?F.environment:null,X.fog=F.fog,X.envMap=(T.isMeshStandardMaterial?z:S).get(T.envMap||X.environment),X.envMapRotation=X.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Dt===void 0&&(T.addEventListener("dispose",It),Dt=new Map,X.programs=Dt);let Lt=Dt.get(yt);if(Lt!==void 0){if(X.currentProgram===Lt&&X.lightsStateVersion===ht)return es(T,vt),Lt}else vt.uniforms=_t.getUniforms(T),T.onBeforeCompile(vt,M),Lt=_t.acquireProgram(vt,yt),Dt.set(yt,Lt),X.uniforms=vt.uniforms;const Tt=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Tt.clippingPlanes=rt.uniform),es(T,vt),X.needsLights=Ca(T),X.lightsStateVersion=ht,X.needsLights&&(Tt.ambientLightColor.value=N.state.ambient,Tt.lightProbe.value=N.state.probe,Tt.directionalLights.value=N.state.directional,Tt.directionalLightShadows.value=N.state.directionalShadow,Tt.spotLights.value=N.state.spot,Tt.spotLightShadows.value=N.state.spotShadow,Tt.rectAreaLights.value=N.state.rectArea,Tt.ltc_1.value=N.state.rectAreaLTC1,Tt.ltc_2.value=N.state.rectAreaLTC2,Tt.pointLights.value=N.state.point,Tt.pointLightShadows.value=N.state.pointShadow,Tt.hemisphereLights.value=N.state.hemi,Tt.directionalShadowMap.value=N.state.directionalShadowMap,Tt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Tt.spotShadowMap.value=N.state.spotShadowMap,Tt.spotLightMatrix.value=N.state.spotLightMatrix,Tt.spotLightMap.value=N.state.spotLightMap,Tt.pointShadowMap.value=N.state.pointShadowMap,Tt.pointShadowMatrix.value=N.state.pointShadowMatrix),X.currentProgram=Lt,X.uniformsList=null,Lt}function ts(T){if(T.uniformsList===null){const F=T.currentProgram.getUniforms();T.uniformsList=$i.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function es(T,F){const H=pt.get(T);H.outputColorSpace=F.outputColorSpace,H.batching=F.batching,H.batchingColor=F.batchingColor,H.instancing=F.instancing,H.instancingColor=F.instancingColor,H.instancingMorph=F.instancingMorph,H.skinning=F.skinning,H.morphTargets=F.morphTargets,H.morphNormals=F.morphNormals,H.morphColors=F.morphColors,H.morphTargetsCount=F.morphTargetsCount,H.numClippingPlanes=F.numClippingPlanes,H.numIntersection=F.numClipIntersection,H.vertexAlphas=F.vertexAlphas,H.vertexTangents=F.vertexTangents,H.toneMapping=F.toneMapping}function wa(T,F,H,X,N){F.isScene!==!0&&(F=Jt),C.resetTextureUnits();const nt=F.fog,ht=X.isMeshStandardMaterial?F.environment:null,vt=A===null?M.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:jn,yt=(X.isMeshStandardMaterial?z:S).get(X.envMap||ht),Dt=X.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Lt=!!H.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Tt=!!H.morphAttributes.position,qt=!!H.morphAttributes.normal,Kt=!!H.morphAttributes.color;let he=0;X.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(he=M.toneMapping);const le=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Zt=le!==void 0?le.length:0,Et=pt.get(X),Se=u.state.lights;if(it===!0&&(gt===!0||T!==x)){const Ae=T===x&&X.id===v;rt.setState(X,T,Ae)}let jt=!1;X.version===Et.__version?(Et.needsLights&&Et.lightsStateVersion!==Se.state.version||Et.outputColorSpace!==vt||N.isBatchedMesh&&Et.batching===!1||!N.isBatchedMesh&&Et.batching===!0||N.isBatchedMesh&&Et.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Et.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Et.instancing===!1||!N.isInstancedMesh&&Et.instancing===!0||N.isSkinnedMesh&&Et.skinning===!1||!N.isSkinnedMesh&&Et.skinning===!0||N.isInstancedMesh&&Et.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Et.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Et.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Et.instancingMorph===!1&&N.morphTexture!==null||Et.envMap!==yt||X.fog===!0&&Et.fog!==nt||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==rt.numPlanes||Et.numIntersection!==rt.numIntersection)||Et.vertexAlphas!==Dt||Et.vertexTangents!==Lt||Et.morphTargets!==Tt||Et.morphNormals!==qt||Et.morphColors!==Kt||Et.toneMapping!==he||Et.morphTargetsCount!==Zt)&&(jt=!0):(jt=!0,Et.__version=X.version);let Oe=Et.currentProgram;jt===!0&&(Oe=bi(X,F,N));let Ln=!1,De=!1,ri=!1;const ae=Oe.getUniforms(),Ne=Et.uniforms;if(Y.useProgram(Oe.program)&&(Ln=!0,De=!0,ri=!0),X.id!==v&&(v=X.id,De=!0),Ln||x!==T){Y.buffers.depth.getReversed()?(st.copy(T.projectionMatrix),Ba(st),za(st),ae.setValue(D,"projectionMatrix",st)):ae.setValue(D,"projectionMatrix",T.projectionMatrix),ae.setValue(D,"viewMatrix",T.matrixWorldInverse);const Re=ae.map.cameraPosition;Re!==void 0&&Re.setValue(D,At.setFromMatrixPosition(T.matrixWorld)),kt.logarithmicDepthBuffer&&ae.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ae.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),x!==T&&(x=T,De=!0,ri=!0)}if(N.isSkinnedMesh){ae.setOptional(D,N,"bindMatrix"),ae.setOptional(D,N,"bindMatrixInverse");const Ae=N.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),ae.setValue(D,"boneTexture",Ae.boneTexture,C))}N.isBatchedMesh&&(ae.setOptional(D,N,"batchingTexture"),ae.setValue(D,"batchingTexture",N._matricesTexture,C),ae.setOptional(D,N,"batchingIdTexture"),ae.setValue(D,"batchingIdTexture",N._indirectTexture,C),ae.setOptional(D,N,"batchingColorTexture"),N._colorsTexture!==null&&ae.setValue(D,"batchingColorTexture",N._colorsTexture,C));const Be=H.morphAttributes;if((Be.position!==void 0||Be.normal!==void 0||Be.color!==void 0)&&Pt.update(N,H,Oe),(De||Et.receiveShadow!==N.receiveShadow)&&(Et.receiveShadow=N.receiveShadow,ae.setValue(D,"receiveShadow",N.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Ne.envMap.value=yt,Ne.flipEnvMap.value=yt.isCubeTexture&&yt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&F.environment!==null&&(Ne.envMapIntensity.value=F.environmentIntensity),De&&(ae.setValue(D,"toneMappingExposure",M.toneMappingExposure),Et.needsLights&&Aa(Ne,ri),nt&&X.fog===!0&&at.refreshFogUniforms(Ne,nt),at.refreshMaterialUniforms(Ne,X,G,$,u.state.transmissionRenderTarget[T.id]),$i.upload(D,ts(Et),Ne,C)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&($i.upload(D,ts(Et),Ne,C),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ae.setValue(D,"center",N.center),ae.setValue(D,"modelViewMatrix",N.modelViewMatrix),ae.setValue(D,"normalMatrix",N.normalMatrix),ae.setValue(D,"modelMatrix",N.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Ae=X.uniformsGroups;for(let Re=0,tr=Ae.length;Re<tr;Re++){const Mn=Ae[Re];L.update(Mn,Oe),L.bind(Mn,Oe)}}return Oe}function Aa(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function Ca(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(T,F,H){pt.get(T.texture).__webglTexture=F,pt.get(T.depthTexture).__webglTexture=H;const X=pt.get(T);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=H===void 0,X.__autoAllocateDepthBuffer||Nt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,F){const H=pt.get(T);H.__webglFramebuffer=F,H.__useDefaultFramebuffer=F===void 0};const Ra=D.createFramebuffer();this.setRenderTarget=function(T,F=0,H=0){A=T,w=F,E=H;let X=!0,N=null,nt=!1,ht=!1;if(T){const yt=pt.get(T);if(yt.__useDefaultFramebuffer!==void 0)Y.bindFramebuffer(D.FRAMEBUFFER,null),X=!1;else if(yt.__webglFramebuffer===void 0)C.setupRenderTarget(T);else if(yt.__hasExternalTextures)C.rebindTextures(T,pt.get(T.texture).__webglTexture,pt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Tt=T.depthTexture;if(yt.__boundDepthTexture!==Tt){if(Tt!==null&&pt.has(Tt)&&(T.width!==Tt.image.width||T.height!==Tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(T)}}const Dt=T.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(ht=!0);const Lt=pt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Lt[F])?N=Lt[F][H]:N=Lt[F],nt=!0):T.samples>0&&C.useMultisampledRTT(T)===!1?N=pt.get(T).__webglMultisampledFramebuffer:Array.isArray(Lt)?N=Lt[H]:N=Lt,P.copy(T.viewport),B.copy(T.scissor),U=T.scissorTest}else P.copy(ut).multiplyScalar(G).floor(),B.copy(wt).multiplyScalar(G).floor(),U=Ut;if(H!==0&&(N=Ra),Y.bindFramebuffer(D.FRAMEBUFFER,N)&&X&&Y.drawBuffers(T,N),Y.viewport(P),Y.scissor(B),Y.setScissorTest(U),nt){const yt=pt.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+F,yt.__webglTexture,H)}else if(ht){const yt=pt.get(T.texture),Dt=F;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,yt.__webglTexture,H,Dt)}else if(T!==null&&H!==0){const yt=pt.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,yt.__webglTexture,H)}v=-1},this.readRenderTargetPixels=function(T,F,H,X,N,nt,ht){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=pt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ht!==void 0&&(vt=vt[ht]),vt){Y.bindFramebuffer(D.FRAMEBUFFER,vt);try{const yt=T.texture,Dt=yt.format,Lt=yt.type;if(!kt.textureFormatReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!kt.textureTypeReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-X&&H>=0&&H<=T.height-N&&D.readPixels(F,H,X,N,Bt.convert(Dt),Bt.convert(Lt),nt)}finally{const yt=A!==null?pt.get(A).__webglFramebuffer:null;Y.bindFramebuffer(D.FRAMEBUFFER,yt)}}},this.readRenderTargetPixelsAsync=async function(T,F,H,X,N,nt,ht){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=pt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ht!==void 0&&(vt=vt[ht]),vt){const yt=T.texture,Dt=yt.format,Lt=yt.type;if(!kt.textureFormatReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!kt.textureTypeReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=T.width-X&&H>=0&&H<=T.height-N){Y.bindFramebuffer(D.FRAMEBUFFER,vt);const Tt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Tt),D.bufferData(D.PIXEL_PACK_BUFFER,nt.byteLength,D.STREAM_READ),D.readPixels(F,H,X,N,Bt.convert(Dt),Bt.convert(Lt),0);const qt=A!==null?pt.get(A).__webglFramebuffer:null;Y.bindFramebuffer(D.FRAMEBUFFER,qt);const Kt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Na(D,Kt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Tt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,nt),D.deleteBuffer(Tt),D.deleteSync(Kt),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,F=null,H=0){T.isTexture!==!0&&(Yn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,T=arguments[1]);const X=Math.pow(2,-H),N=Math.floor(T.image.width*X),nt=Math.floor(T.image.height*X),ht=F!==null?F.x:0,vt=F!==null?F.y:0;C.setTexture2D(T,0),D.copyTexSubImage2D(D.TEXTURE_2D,H,0,0,ht,vt,N,nt),Y.unbindTexture()};const Pa=D.createFramebuffer(),Da=D.createFramebuffer();this.copyTextureToTexture=function(T,F,H=null,X=null,N=0,nt=null){T.isTexture!==!0&&(Yn("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,T=arguments[1],F=arguments[2],nt=arguments[3]||0,H=null),nt===null&&(N!==0?(Yn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),nt=N,N=0):nt=0);let ht,vt,yt,Dt,Lt,Tt,qt,Kt,he;const le=T.isCompressedTexture?T.mipmaps[nt]:T.image;if(H!==null)ht=H.max.x-H.min.x,vt=H.max.y-H.min.y,yt=H.isBox3?H.max.z-H.min.z:1,Dt=H.min.x,Lt=H.min.y,Tt=H.isBox3?H.min.z:0;else{const Be=Math.pow(2,-N);ht=Math.floor(le.width*Be),vt=Math.floor(le.height*Be),T.isDataArrayTexture?yt=le.depth:T.isData3DTexture?yt=Math.floor(le.depth*Be):yt=1,Dt=0,Lt=0,Tt=0}X!==null?(qt=X.x,Kt=X.y,he=X.z):(qt=0,Kt=0,he=0);const Zt=Bt.convert(F.format),Et=Bt.convert(F.type);let Se;F.isData3DTexture?(C.setTexture3D(F,0),Se=D.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(C.setTexture2DArray(F,0),Se=D.TEXTURE_2D_ARRAY):(C.setTexture2D(F,0),Se=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,F.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,F.unpackAlignment);const jt=D.getParameter(D.UNPACK_ROW_LENGTH),Oe=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Ln=D.getParameter(D.UNPACK_SKIP_PIXELS),De=D.getParameter(D.UNPACK_SKIP_ROWS),ri=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,le.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,le.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Dt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Lt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Tt);const ae=T.isDataArrayTexture||T.isData3DTexture,Ne=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){const Be=pt.get(T),Ae=pt.get(F),Re=pt.get(Be.__renderTarget),tr=pt.get(Ae.__renderTarget);Y.bindFramebuffer(D.READ_FRAMEBUFFER,Re.__webglFramebuffer),Y.bindFramebuffer(D.DRAW_FRAMEBUFFER,tr.__webglFramebuffer);for(let Mn=0;Mn<yt;Mn++)ae&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,pt.get(T).__webglTexture,N,Tt+Mn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,pt.get(F).__webglTexture,nt,he+Mn)),D.blitFramebuffer(Dt,Lt,ht,vt,qt,Kt,ht,vt,D.DEPTH_BUFFER_BIT,D.NEAREST);Y.bindFramebuffer(D.READ_FRAMEBUFFER,null),Y.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(N!==0||T.isRenderTargetTexture||pt.has(T)){const Be=pt.get(T),Ae=pt.get(F);Y.bindFramebuffer(D.READ_FRAMEBUFFER,Pa),Y.bindFramebuffer(D.DRAW_FRAMEBUFFER,Da);for(let Re=0;Re<yt;Re++)ae?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Be.__webglTexture,N,Tt+Re):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Be.__webglTexture,N),Ne?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ae.__webglTexture,nt,he+Re):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ae.__webglTexture,nt),N!==0?D.blitFramebuffer(Dt,Lt,ht,vt,qt,Kt,ht,vt,D.COLOR_BUFFER_BIT,D.NEAREST):Ne?D.copyTexSubImage3D(Se,nt,qt,Kt,he+Re,Dt,Lt,ht,vt):D.copyTexSubImage2D(Se,nt,qt,Kt,Dt,Lt,ht,vt);Y.bindFramebuffer(D.READ_FRAMEBUFFER,null),Y.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Ne?T.isDataTexture||T.isData3DTexture?D.texSubImage3D(Se,nt,qt,Kt,he,ht,vt,yt,Zt,Et,le.data):F.isCompressedArrayTexture?D.compressedTexSubImage3D(Se,nt,qt,Kt,he,ht,vt,yt,Zt,le.data):D.texSubImage3D(Se,nt,qt,Kt,he,ht,vt,yt,Zt,Et,le):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,nt,qt,Kt,ht,vt,Zt,Et,le.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,nt,qt,Kt,le.width,le.height,Zt,le.data):D.texSubImage2D(D.TEXTURE_2D,nt,qt,Kt,ht,vt,Zt,Et,le);D.pixelStorei(D.UNPACK_ROW_LENGTH,jt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Oe),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ln),D.pixelStorei(D.UNPACK_SKIP_ROWS,De),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ri),nt===0&&F.generateMipmaps&&D.generateMipmap(Se),Y.unbindTexture()},this.copyTextureToTexture3D=function(T,F,H=null,X=null,N=0){return T.isTexture!==!0&&(Yn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,X=arguments[1]||null,T=arguments[2],F=arguments[3],N=arguments[4]||0),Yn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,F,H,X,N)},this.initRenderTarget=function(T){pt.get(T).__webglFramebuffer===void 0&&C.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?C.setTextureCube(T,0):T.isData3DTexture?C.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?C.setTexture2DArray(T,0):C.setTexture2D(T,0),Y.unbindTexture()},this.resetState=function(){w=0,E=0,A=null,Y.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=$t._getDrawingBufferColorSpace(t),e.unpackColorSpace=$t._getUnpackColorSpace()}}const rd={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ii{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const sd=new qr(-1,1,1,-1,0,1);class ad extends ye{constructor(){super(),this.setAttribute("position",new ce([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ce([0,2,0,0,2,0],2))}}const od=new ad;class $r{constructor(t){this._mesh=new se(od,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,sd)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class ld extends ii{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof fe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Gr.clone(t.uniforms),this.material=new fe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new $r(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class ta extends ii{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class cd extends ii{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class hd{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new Vt);this._width=n.width,this._height=n.height,e=new on(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:1016}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ld(rd),this.copyPass.material.blending=0,this.clock=new Mo}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,s=this.passes.length;i<s;i++){const a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ta!==void 0&&(a instanceof ta?n=!0:a instanceof cd&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Vt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const ud={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class dd extends ii{constructor(){super();const t=ud;this.uniforms=Gr.clone(t.uniforms),this.material=new uo({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new $r(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},$t.getTransfer(this._outputColorSpace)===te&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===7&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class fd extends ii{constructor(t,e,n=null,i=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ot}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=i}}class pd{constructor(){k(this,"ctx",null);k(this,"masterGain",null);k(this,"compressor",null);k(this,"reverbSend",null);k(this,"softClipCurve",null);k(this,"whiteNoiseBuffer",null);k(this,"brownNoiseBuffer",null);k(this,"crackleBuffer",null);k(this,"ambientStarted",!1);k(this,"enabled",!0);k(this,"volume",.65);k(this,"listenerPos",new I);k(this,"forwardVec",new I);k(this,"upVec",new I)}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=new t;this.ctx=e;const n=e.createDynamicsCompressor();n.threshold.value=-10,n.knee.value=14,n.ratio.value=5.5,n.attack.value=.004,n.release.value=.22;const i=e.createGain();i.gain.value=this.enabled?this.volume:0,n.connect(i),i.connect(e.destination),this.compressor=n,this.masterGain=i;const s=e.createGain();s.gain.value=1;const a=e.createConvolver();a.buffer=this.createMountainValleyIR(e,3.2);const o=e.createGain();o.gain.value=.58,s.connect(a),a.connect(o),o.connect(n),this.reverbSend=s,this.whiteNoiseBuffer=this.createWhiteNoiseBuffer(e,2.8),this.brownNoiseBuffer=this.createBrownNoiseBuffer(e,3),this.crackleBuffer=this.createCrackleSnapBuffer(e,.08),this.softClipCurve=this.createSoftClipCurve(512,2.4),this.startNightAmbience(e,n)}this.ctx.state==="suspended"&&this.ctx.resume()}isEnabled(){return this.enabled}setEnabled(t){this.enabled=t,t&&this.unlock(),this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(t?this.volume:0,this.ctx.currentTime,.04)}setVolume(t){this.volume=Math.max(0,Math.min(1,t)),this.masterGain&&this.ctx&&this.enabled&&this.masterGain.gain.setTargetAtTime(this.volume,this.ctx.currentTime,.04)}updateListener(t){var i,s;if(this.listenerPos.copy(t.position),!this.ctx||this.ctx.state!=="running")return;const e=this.ctx.listener;t.getWorldDirection(this.forwardVec),this.upVec.set(0,1,0).applyQuaternion(t.quaternion);const n=this.ctx.currentTime;if(e.positionX)e.positionX.setValueAtTime(t.position.x,n),e.positionY.setValueAtTime(t.position.y,n),e.positionZ.setValueAtTime(t.position.z,n),e.forwardX.setValueAtTime(this.forwardVec.x,n),e.forwardY.setValueAtTime(this.forwardVec.y,n),e.forwardZ.setValueAtTime(this.forwardVec.z,n),e.upX.setValueAtTime(this.upVec.x,n),e.upY.setValueAtTime(this.upVec.y,n),e.upZ.setValueAtTime(this.upVec.z,n);else{const a=e;(i=a.setPosition)==null||i.call(a,t.position.x,t.position.y,t.position.z),(s=a.setOrientation)==null||s.call(a,this.forwardVec.x,this.forwardVec.y,this.forwardVec.z,this.upVec.x,this.upVec.y,this.upVec.z)}}playLaunch(t,e=1,n=!1){if(!this.enabled||!this.ctx||!this.compressor||!this.reverbSend||!this.whiteNoiseBuffer||!this.brownNoiseBuffer||this.ctx.state!=="running")return;const i=this.ctx,s=t.distanceTo(this.listenerPos),a=Math.min(.55,s/343*.62),o=i.currentTime+a,l=this.createPanner(t),c=i.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(this.airCutoffForDistance(s),o),l.connect(c),c.connect(this.compressor);const h=i.createGain();h.gain.value=.22,c.connect(h),h.connect(this.reverbSend);const f=i.createBufferSource();f.buffer=this.brownNoiseBuffer;const d=i.createBiquadFilter();d.type="bandpass";const m=n?215+Math.random()*45:155+Math.random()*38;d.frequency.setValueAtTime(m,o),d.frequency.exponentialRampToValueAtTime(m*.62,o+.14),d.Q.value=3.8;const g=i.createGain();g.gain.setValueAtTime(1e-4,o),g.gain.linearRampToValueAtTime(.52*e,o+.006),g.gain.exponentialRampToValueAtTime(1e-4,o+.17),f.connect(d),d.connect(g),g.connect(l),f.start(o,Math.random()*1.4,.2);const _=i.createOscillator();_.type="triangle",_.frequency.setValueAtTime(n?115:86+Math.random()*16,o),_.frequency.exponentialRampToValueAtTime(36,o+.09);const p=i.createBiquadFilter();p.type="lowpass",p.frequency.value=140;const u=i.createGain();u.gain.setValueAtTime(1e-4,o),u.gain.linearRampToValueAtTime(.22*e,o+.005),u.gain.exponentialRampToValueAtTime(1e-4,o+.11),_.connect(p),p.connect(u),u.connect(l),_.start(o),_.stop(o+.12);const b=i.createBufferSource();b.buffer=this.whiteNoiseBuffer;const y=i.createBiquadFilter();y.type="bandpass",y.frequency.setValueAtTime(n?2400:1750,o),y.frequency.exponentialRampToValueAtTime(n?1200:950,o+(n?.85:.65)),y.Q.value=.85;const M=i.createGain(),R=n?.92:.68;M.gain.setValueAtTime(1e-4,o),M.gain.linearRampToValueAtTime((n?.16:.095)*e,o+.025),M.gain.exponentialRampToValueAtTime(1e-4,o+R),b.connect(y),y.connect(M),M.connect(l),b.start(o,Math.random()*1.2,R+.04)}playMineEruption(t,e=1,n=!1){if(!this.enabled||!this.ctx||!this.compressor||!this.reverbSend||!this.whiteNoiseBuffer||!this.brownNoiseBuffer||!this.crackleBuffer||!this.softClipCurve||this.ctx.state!=="running")return;const i=this.ctx,s=t.distanceTo(this.listenerPos),a=Math.min(.65,s/343*.62),o=i.currentTime+a,l=this.createPanner(t),c=i.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(this.airCutoffForDistance(s),o),l.connect(c),c.connect(this.compressor);const h=i.createGain();h.gain.value=.56,c.connect(h),h.connect(this.reverbSend);const f=i.createBufferSource();f.buffer=this.brownNoiseBuffer;const d=i.createBiquadFilter();d.type="lowpass",d.frequency.setValueAtTime(620+Math.random()*140,o),d.frequency.exponentialRampToValueAtTime(95,o+.42),d.Q.value=1.2;const m=i.createWaveShaper();m.curve=this.softClipCurve;const g=i.createGain();g.gain.setValueAtTime(1e-4,o),g.gain.linearRampToValueAtTime(.72*e,o+.005),g.gain.exponentialRampToValueAtTime(1e-4,o+.48),f.connect(d),d.connect(m),m.connect(g),g.connect(l),f.start(o,Math.random()*1.4,.52);const _=i.createBufferSource();_.buffer=this.whiteNoiseBuffer;const p=i.createBiquadFilter();p.type="bandpass",p.frequency.setValueAtTime(650,o),p.frequency.exponentialRampToValueAtTime(2600,o+.14),p.frequency.exponentialRampToValueAtTime(1150,o+.95),p.Q.value=.72;const u=i.createGain();if(u.gain.setValueAtTime(1e-4,o),u.gain.linearRampToValueAtTime(.32*e,o+.03),u.gain.exponentialRampToValueAtTime(1e-4,o+1.05),_.connect(p),p.connect(u),u.connect(l),_.start(o,Math.random()*1,1.1),n){const b=16+Math.floor(Math.random()*8);for(let y=0;y<b;y++){const M=o+.48+Math.random()*.65,R=i.createBufferSource();R.buffer=this.crackleBuffer,R.playbackRate.value=.8+Math.random()*.85;const w=i.createBiquadFilter();w.type="bandpass",w.frequency.setValueAtTime(2400+Math.random()*3800,M),w.Q.value=1.8;const E=i.createGain(),A=.015+Math.random()*.025;E.gain.setValueAtTime(1e-4,M),E.gain.linearRampToValueAtTime((.12+Math.random()*.16)*e,M+.002),E.gain.exponentialRampToValueAtTime(1e-4,M+A),R.connect(w),w.connect(E),E.connect(l),R.start(M,Math.random()*.02,A+.01)}}}playBurst(t,e=1,n="heavy"){if(!this.enabled||!this.ctx||!this.compressor||!this.reverbSend||!this.whiteNoiseBuffer||!this.brownNoiseBuffer||!this.crackleBuffer||!this.softClipCurve||this.ctx.state!=="running")return;const i=this.ctx,s=t.distanceTo(this.listenerPos),a=Math.min(.75,s/343*.62),o=i.currentTime+a,l=this.createPanner(t),c=i.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(this.airCutoffForDistance(s),o),l.connect(c),c.connect(this.compressor);const h=i.createGain(),f=n==="finale"?.92:n==="willow"?.85:n==="heavy"?.78:.65;h.gain.value=f*Math.min(1.25,.75+s*.003),c.connect(h),h.connect(this.reverbSend);const d=i.createBufferSource();d.buffer=this.whiteNoiseBuffer;const m=i.createBiquadFilter();m.type="bandpass";const g=n==="crisp"||n==="crackle"?1900+Math.random()*650:1250+Math.random()*450;m.frequency.setValueAtTime(g,o),m.frequency.exponentialRampToValueAtTime(220,o+.09),m.Q.value=.65;const _=i.createWaveShaper();_.curve=this.softClipCurve;const p=i.createGain(),u=(n==="willow"?.52:.78)*e;p.gain.setValueAtTime(1e-4,o),p.gain.linearRampToValueAtTime(u,o+.002),p.gain.exponentialRampToValueAtTime(u*.24,o+.024),p.gain.exponentialRampToValueAtTime(1e-4,o+.14),d.connect(m),m.connect(_),_.connect(p),p.connect(l),d.start(o,Math.random()*1.4,.16);const b=i.createBufferSource();b.buffer=this.brownNoiseBuffer;const y=i.createBiquadFilter();y.type="lowpass",y.frequency.setValueAtTime(n==="finale"?680:520+Math.random()*160,o),y.frequency.exponentialRampToValueAtTime(72,o+.85),y.Q.value=.85;const M=i.createGain(),R=(n==="crisp"?.58:.82)*e;M.gain.setValueAtTime(1e-4,o),M.gain.linearRampToValueAtTime(R,o+.009),M.gain.exponentialRampToValueAtTime(R*.35,o+.18),M.gain.exponentialRampToValueAtTime(1e-4,o+1.05),b.connect(y),y.connect(M),M.connect(l),b.start(o,Math.random()*1.4,1.1);const w=i.createOscillator();w.type="sine",w.frequency.setValueAtTime(56+Math.random()*14,o),w.frequency.exponentialRampToValueAtTime(22,o+.24);const E=i.createGain();if(E.gain.setValueAtTime(1e-4,o),E.gain.linearRampToValueAtTime(.24*e,o+.008),E.gain.exponentialRampToValueAtTime(1e-4,o+.3),w.connect(E),E.connect(l),w.start(o),w.stop(o+.32),n==="crackle"||n==="finale"){const A=n==="finale"?28:22+Math.floor(Math.random()*10);for(let v=0;v<A;v++){const x=.28+Math.pow(Math.random(),1.15)*.95,P=o+x,B=i.createBufferSource();B.buffer=this.crackleBuffer,B.playbackRate.value=.72+Math.random()*.95;const U=i.createBiquadFilter();U.type="bandpass",U.frequency.setValueAtTime(1900+Math.random()*4200,P),U.Q.value=1.6+Math.random()*1.8;const O=i.createGain(),W=(.14+Math.random()*.22)*e,V=.014+Math.random()*.032;O.gain.setValueAtTime(1e-4,P),O.gain.linearRampToValueAtTime(W,P+.0018),O.gain.exponentialRampToValueAtTime(1e-4,P+V),B.connect(U),U.connect(O),O.connect(l),B.start(P,Math.random()*.02,V+.01)}}if(n==="willow"||n==="finale"){const A=i.createBufferSource();A.buffer=this.whiteNoiseBuffer;const v=i.createBiquadFilter();v.type="bandpass",v.frequency.setValueAtTime(4200,o+.22),v.frequency.exponentialRampToValueAtTime(2400,o+2.2),v.Q.value=1.1;const x=i.createGain();x.gain.setValueAtTime(1e-4,o+.18),x.gain.linearRampToValueAtTime(.075*e,o+.45),x.gain.exponentialRampToValueAtTime(1e-4,o+2.35),A.connect(v),v.connect(x),x.connect(l),A.start(o+.18,Math.random()*.5,2.25)}}airCutoffForDistance(t){return Math.max(950,Math.min(9200,9200*Math.exp(-t/165)))}createPanner(t){var n;const e=this.ctx.createPanner();if(e.panningModel="HRTF",e.distanceModel="inverse",e.refDistance=42,e.maxDistance=420,e.rolloffFactor=.72,e.positionX)e.positionX.value=t.x,e.positionY.value=t.y,e.positionZ.value=t.z;else{const i=e;(n=i.setPosition)==null||n.call(i,t.x,t.y,t.z)}return e}startNightAmbience(t,e){if(this.ambientStarted||!this.brownNoiseBuffer)return;this.ambientStarted=!0;const n=t.createBufferSource();n.buffer=this.brownNoiseBuffer,n.loop=!0;const i=t.createBiquadFilter();i.type="lowpass",i.frequency.value=320;const s=t.createGain();s.gain.value=.022;const a=t.createOscillator();a.frequency.value=.09;const o=t.createGain();o.gain.value=.01,a.connect(o),o.connect(s.gain),n.connect(i),i.connect(s),s.connect(e),n.start(),a.start()}createMountainValleyIR(t,e){const n=t.sampleRate,i=Math.floor(n*e),s=t.createBuffer(2,i,n),a=[[.055,.34,.28],[.098,.24,.32],[.148,.28,.22],[.215,.22,.26],[.295,.19,.17],[.39,.14,.18]];for(let o=0;o<2;o++){const l=s.getChannelData(o);let c=0;for(let h=0;h<i;h++){const f=h/n,d=f/e,m=Math.min(1,f/.11),g=Math.pow(1-d,2.35)*Math.exp(-f*.95),_=.012+.18*Math.pow(1-d,2.6),p=Math.random()*2-1;c+=_*(p-c),l[h]=c*m*g*.85}for(const[h,f,d]of a){const m=Math.floor(h*n),g=o===0?f:d,_=Math.floor(.018*n);for(let p=0;p<_;p++){const u=m+p;if(u>=i)break;const b=Math.sin(p/_*Math.PI);l[u]+=(Math.random()*2-1)*g*b*.35}}}return s}createWhiteNoiseBuffer(t,e){const n=Math.floor(t.sampleRate*e),i=t.createBuffer(1,n,t.sampleRate),s=i.getChannelData(0);for(let a=0;a<n;a++)s[a]=Math.random()*2-1;return i}createBrownNoiseBuffer(t,e){const n=Math.floor(t.sampleRate*e),i=t.createBuffer(1,n,t.sampleRate),s=i.getChannelData(0);let a=0,o=0,l=0;for(let c=0;c<n;c++){const h=Math.random()*2-1;a=(a+.045*h)/1.045,o=.992*o+h*.08,l=.96*l+h*.14,s[c]=Math.max(-1,Math.min(1,a*2.6+(o+l)*.55+h*.09))}return i}createCrackleSnapBuffer(t,e){const n=Math.floor(t.sampleRate*e),i=t.createBuffer(1,n,t.sampleRate),s=i.getChannelData(0);for(let a=0;a<n;a++){const o=a/n,l=Math.pow(1-o,3.2),c=a<12?Math.random()>.35?1:-1:Math.random()*2-1;s[a]=c*l}return i}createSoftClipCurve(t,e){const n=new Float32Array(new ArrayBuffer(t*4));for(let i=0;i<t;i++){const s=i*2/(t-1)-1;n[i]=Math.tanh(s*e)}return n}}const gn=[{id:0,title:"Act I — Midnight Awakening",subtitle:"Golden comet sweeps, opening lake starmine & twin chrysanthemums",startTime:0},{id:1,title:"Act II — Alpine Symphony",subtitle:"Rainbow fan starmine, synchronized 5-barge volleys & Saturn rings",startTime:42},{id:2,title:"Act III — Golden Cascade",subtitle:"Towering kamuro willows, crackle canopies & floating hearts",startTime:94},{id:3,title:"Act IV — Grand Finale 2027",subtitle:"Wide starmine lake curtain & Happy New Year 2027 sky formation",startTime:142}],Pn=192;function md(){const r=[],t=(i,s)=>{r.push({time:i,request:s})};for(let i=0;i<5;i++)t(.6+i*.35,{bargeIndex:i,kind:"comet",palette:"champagne",targetHeight:38+(i===2?8:i%2===1?4:0),spreadX:(i-2)*5,scale:1.05});t(2.8,{bargeIndex:2,kind:"chrysanthemum",palette:"champagne",targetHeight:56,scale:1.18}),t(5.6,{bargeIndex:1,kind:"peony",palette:"sapphire",targetHeight:48,spreadX:-6,scale:1}),t(5.6,{bargeIndex:3,kind:"peony",palette:"sapphire",targetHeight:48,spreadX:6,scale:1}),t(7.4,{bargeIndex:1,kind:"mine",palette:"champagne",targetHeight:26,spreadX:-7,scale:.92}),t(7.65,{bargeIndex:2,kind:"mine",palette:"sapphire",targetHeight:28,spreadX:0,scale:1,mineCrackle:!0}),t(7.9,{bargeIndex:3,kind:"mine",palette:"champagne",targetHeight:26,spreadX:7,scale:.92});for(let i=0;i<5;i++)t(9.2+i*.3,{bargeIndex:4-i,kind:"comet",palette:"silver",targetHeight:36+i*2,spreadX:(2-i)*4,scale:1});t(11.6,{bargeIndex:0,kind:"palm",palette:"champagne",targetHeight:46,spreadX:-12,scale:1.05}),t(12,{bargeIndex:2,kind:"palm",palette:"goldWillow",targetHeight:58,scale:1.15}),t(12.4,{bargeIndex:4,kind:"palm",palette:"champagne",targetHeight:46,spreadX:12,scale:1.05}),t(16.5,{bargeIndex:1,kind:"chrysanthemum",palette:"ruby",targetHeight:52,spreadX:-5,scale:1.05}),t(18,{bargeIndex:3,kind:"chrysanthemum",palette:"sapphire",targetHeight:54,spreadX:5,scale:1.05}),t(19.6,{bargeIndex:2,kind:"ring",palette:"champagne",targetHeight:60,scale:1.18}),t(24,{bargeIndex:0,kind:"ring",palette:"aurora",targetHeight:48,spreadX:-10,scale:1}),t(24,{bargeIndex:4,kind:"ring",palette:"aurora",targetHeight:48,spreadX:10,scale:1}),t(25.2,{bargeIndex:2,kind:"willow",palette:"goldWillow",targetHeight:62,scale:1.2}),t(30.2,{bargeIndex:1,kind:"crackle",palette:"silver",targetHeight:50,spreadX:-6,scale:1}),t(31,{bargeIndex:3,kind:"crackle",palette:"silver",targetHeight:50,spreadX:6,scale:1});for(let i=0;i<5;i++)t(33.2+i*.24,{bargeIndex:i,kind:"mine",palette:i%2===0?"champagne":"sapphire",targetHeight:28,spreadX:(i-2)*8,scale:.95,mineCrackle:i===2});t(35,{bargeIndex:0,kind:"peony",palette:"emerald",targetHeight:44,spreadX:-10,scale:.95}),t(35.3,{bargeIndex:1,kind:"peony",palette:"sapphire",targetHeight:50,spreadX:-4,scale:1}),t(35.6,{bargeIndex:2,kind:"chrysanthemum",palette:"champagne",targetHeight:60,scale:1.22}),t(35.9,{bargeIndex:3,kind:"peony",palette:"sapphire",targetHeight:50,spreadX:4,scale:1}),t(36.2,{bargeIndex:4,kind:"peony",palette:"emerald",targetHeight:44,spreadX:10,scale:.95}),t(36.4,{bargeIndex:1,kind:"mine",palette:"goldWillow",targetHeight:26,spreadX:-6,scale:1.05,mineCrackle:!0}),t(36.4,{bargeIndex:3,kind:"mine",palette:"goldWillow",targetHeight:26,spreadX:6,scale:1.05,mineCrackle:!0});for(let i=0;i<5;i++)t(42.5,{bargeIndex:i,kind:"comet",palette:i%2===0?"sapphire":"aurora",targetHeight:40+(2-Math.abs(i-2))*5,spreadX:(i-2)*14,scale:1.1});const e=["sapphire","emerald","ruby","aurora","sunset"];for(let i=0;i<5;i++)t(45.2+i*.55,{bargeIndex:i,kind:"peony",palette:e[i],targetHeight:48+i%2*8,spreadX:(i-2)*5,scale:1.05});t(51.4,{bargeIndex:1,kind:"ring",palette:"sapphire",targetHeight:54,spreadX:-8,scale:1.15}),t(51.4,{bargeIndex:3,kind:"ring",palette:"ruby",targetHeight:54,spreadX:8,scale:1.15}),t(53,{bargeIndex:2,kind:"ring",palette:"champagne",targetHeight:64,scale:1.25});for(let i=0;i<5;i++)t(57.5+i*.25,{bargeIndex:i,kind:"comet",palette:"emerald",targetHeight:40,spreadX:8,scale:.95});for(let i=0;i<5;i++)t(59.2+i*.25,{bargeIndex:4-i,kind:"comet",palette:"aurora",targetHeight:42,spreadX:-8,scale:.95});t(61.5,{bargeIndex:0,kind:"chrysanthemum",palette:"emerald",targetHeight:52,spreadX:-8,scale:1.1}),t(61.5,{bargeIndex:4,kind:"chrysanthemum",palette:"aurora",targetHeight:52,spreadX:8,scale:1.1}),t(63.2,{bargeIndex:2,kind:"crackle",palette:"silver",targetHeight:60,scale:1.18}),t(66.4,{bargeIndex:2,kind:"mine",palette:"ruby",targetHeight:28,spreadX:0,scale:1.05}),t(66.85,{bargeIndex:1,kind:"mine",palette:"sunset",targetHeight:28,spreadX:-8,scale:1}),t(66.85,{bargeIndex:3,kind:"mine",palette:"sunset",targetHeight:28,spreadX:8,scale:1}),t(67.3,{bargeIndex:0,kind:"mine",palette:"emerald",targetHeight:28,spreadX:-14,scale:1.05,mineCrackle:!0}),t(67.3,{bargeIndex:4,kind:"mine",palette:"sapphire",targetHeight:28,spreadX:14,scale:1.05,mineCrackle:!0}),t(68,{bargeIndex:2,kind:"peony",palette:"ruby",targetHeight:58,scale:1.15}),t(68.9,{bargeIndex:1,kind:"peony",palette:"sunset",targetHeight:52,spreadX:-5,scale:1.05}),t(68.9,{bargeIndex:3,kind:"peony",palette:"sunset",targetHeight:52,spreadX:5,scale:1.05}),t(69.8,{bargeIndex:0,kind:"palm",palette:"champagne",targetHeight:46,spreadX:-12,scale:1.05}),t(69.8,{bargeIndex:4,kind:"palm",palette:"champagne",targetHeight:46,spreadX:12,scale:1.05});for(let i=0;i<5;i++)t(70.5+i*.14,{bargeIndex:i,kind:"mine",palette:e[i],targetHeight:28,spreadX:(i-2)*10,scale:.95,mineCrackle:i%2===0});t(75.5,{bargeIndex:1,kind:"peony",palette:"aurora",targetHeight:42,spreadX:-6,scale:.95}),t(75.5,{bargeIndex:1,kind:"chrysanthemum",palette:"sapphire",targetHeight:62,spreadX:-10,scale:1.15}),t(77.6,{bargeIndex:3,kind:"peony",palette:"ruby",targetHeight:42,spreadX:6,scale:.95}),t(77.6,{bargeIndex:3,kind:"chrysanthemum",palette:"sunset",targetHeight:62,spreadX:10,scale:1.15});for(let i=0;i<5;i++)t(83.2+Math.abs(i-2)*.25,{bargeIndex:i,kind:i===2?"chrysanthemum":"peony",palette:e[(i+2)%e.length],targetHeight:46+(2-Math.abs(i-2))*7,spreadX:(i-2)*8,scale:i===2?1.25:1.05});t(87.2,{bargeIndex:2,kind:"crackle",palette:"champagne",targetHeight:64,scale:1.25}),t(94.8,{bargeIndex:1,kind:"willow",palette:"goldWillow",targetHeight:58,spreadX:-10,scale:1.15}),t(95.6,{bargeIndex:3,kind:"willow",palette:"goldWillow",targetHeight:58,spreadX:10,scale:1.15}),t(96.8,{bargeIndex:2,kind:"willow",palette:"champagne",targetHeight:68,scale:1.32}),t(103.5,{bargeIndex:1,kind:"heart",palette:"ruby",targetHeight:52,spreadX:-12,scale:1.05}),t(104.2,{bargeIndex:3,kind:"heart",palette:"ruby",targetHeight:52,spreadX:12,scale:1.05}),t(105.6,{bargeIndex:2,kind:"heart",palette:"champagne",targetHeight:62,scale:1.2}),t(111.5,{bargeIndex:0,kind:"willow",palette:"silver",targetHeight:56,spreadX:-10,scale:1.15}),t(111.5,{bargeIndex:4,kind:"willow",palette:"silver",targetHeight:56,spreadX:10,scale:1.15}),t(113,{bargeIndex:1,kind:"crackle",palette:"sapphire",targetHeight:48,spreadX:-4,scale:1.05}),t(113.6,{bargeIndex:3,kind:"crackle",palette:"aurora",targetHeight:48,spreadX:4,scale:1.05});for(let i=0;i<5;i++)t(119.5+i*.45,{bargeIndex:i,kind:"palm",palette:i%2===0?"goldWillow":"sunset",targetHeight:48+(2-Math.abs(i-2))*6,spreadX:(i-2)*7,scale:1.08});t(126.8,{bargeIndex:0,kind:"willow",palette:"goldWillow",targetHeight:54,spreadX:-14,scale:1.15}),t(127.6,{bargeIndex:2,kind:"willow",palette:"goldWillow",targetHeight:66,scale:1.28}),t(128.4,{bargeIndex:4,kind:"willow",palette:"goldWillow",targetHeight:54,spreadX:14,scale:1.15}),t(134.5,{bargeIndex:1,kind:"crackle",palette:"champagne",targetHeight:52,scale:1.1}),t(135.2,{bargeIndex:3,kind:"crackle",palette:"champagne",targetHeight:52,scale:1.1}),t(136,{bargeIndex:2,kind:"crackle",palette:"silver",targetHeight:64,scale:1.25});for(let i=0;i<2;i++)for(let s=0;s<5;s++)t(142.4+i*2.2+s*.18,{bargeIndex:i%2===0?s:4-s,kind:"comet",palette:i===0?"champagne":"sapphire",targetHeight:42+s*2,spreadX:(s-2)*10,scale:1.12});for(let i=0;i<5;i++)t(145.6+Math.abs(i-2)*.18,{bargeIndex:i,kind:"mine",palette:i===2?"champagne":i%2===1?"ruby":"sapphire",targetHeight:30,spreadX:(i-2)*11,scale:1.05,mineCrackle:i===2});const n=["champagne","ruby","sapphire","emerald","aurora","sunset","goldWillow"];for(let i=0;i<5;i++)t(147.2+i*.22,{bargeIndex:i,kind:i%2===0?"chrysanthemum":"peony",palette:n[i],targetHeight:48+i%2*9,spreadX:(i-2)*7,scale:1.12});t(152,{bargeIndex:0,kind:"ring",palette:"sapphire",targetHeight:54,spreadX:-12,scale:1.15}),t(152,{bargeIndex:4,kind:"ring",palette:"ruby",targetHeight:54,spreadX:12,scale:1.15}),t(152.6,{bargeIndex:1,kind:"crackle",palette:"champagne",targetHeight:60,spreadX:-6,scale:1.2}),t(152.6,{bargeIndex:3,kind:"crackle",palette:"champagne",targetHeight:60,spreadX:6,scale:1.2}),t(153.2,{bargeIndex:2,kind:"chrysanthemum",palette:"aurora",targetHeight:68,scale:1.3});for(let i=0;i<10;i++){const s=i%5;t(157.4+i*.42,{bargeIndex:s,kind:i%3===0?"willow":i%3===1?"chrysanthemum":"crackle",palette:n[i%n.length],targetHeight:48+i%4*6,spreadX:(s-2)*6+(i%2===0?-4:4),scale:1.12})}for(let i=0;i<5;i++)t(162.8+i*.2,{bargeIndex:i,kind:"mine",palette:i%2===0?"goldWillow":"champagne",targetHeight:30,spreadX:(i-2)*11,scale:1.08,mineCrackle:!0});t(164.6,{bargeIndex:0,kind:"willow",palette:"goldWillow",targetHeight:52,spreadX:-16,scale:1.22}),t(164.6,{bargeIndex:4,kind:"willow",palette:"goldWillow",targetHeight:52,spreadX:16,scale:1.22}),t(165.4,{bargeIndex:2,kind:"text2027",palette:"champagne",targetHeight:64,scale:1.2});for(let i=0;i<5;i++)t(166.8,{bargeIndex:i,kind:"comet",palette:"champagne",targetHeight:34,spreadX:(i-2)*14,scale:1.1});for(let i=0;i<5;i++)t(167.4+(4-i)*.16,{bargeIndex:4-i,kind:"mine",palette:i%2===0?"sapphire":"champagne",targetHeight:30,spreadX:(2-i)*12,scale:1.05,mineCrackle:i===2});for(let i=0;i<5;i++)t(171.2+i*.16,{bargeIndex:i,kind:i===2?"willow":"chrysanthemum",palette:i===2?"goldWillow":n[(i+1)%n.length],targetHeight:54+(2-Math.abs(i-2))*7,spreadX:(i-2)*9,scale:1.22});for(let i=0;i<5;i++)t(174.2,{bargeIndex:i,kind:"mine",palette:i===2?"silver":"goldWillow",targetHeight:32,spreadX:(i-2)*13,scale:1.18,mineCrackle:!0});return t(174.5,{bargeIndex:1,kind:"willow",palette:"goldWillow",targetHeight:62,spreadX:-12,scale:1.3}),t(174.5,{bargeIndex:3,kind:"willow",palette:"goldWillow",targetHeight:62,spreadX:12,scale:1.3}),t(175.2,{bargeIndex:0,kind:"crackle",palette:"silver",targetHeight:52,spreadX:-14,scale:1.18}),t(175.2,{bargeIndex:4,kind:"crackle",palette:"silver",targetHeight:52,spreadX:14,scale:1.18}),t(175.6,{bargeIndex:2,kind:"willow",palette:"champagne",targetHeight:72,scale:1.42}),t(178.4,{bargeIndex:1,kind:"crackle",palette:"champagne",targetHeight:56,spreadX:-7,scale:1.2}),t(178.4,{bargeIndex:2,kind:"crackle",palette:"silver",targetHeight:66,scale:1.3}),t(178.4,{bargeIndex:3,kind:"crackle",palette:"champagne",targetHeight:56,spreadX:7,scale:1.2}),r.sort((i,s)=>i.time-s.time),r}class gd{constructor(t){k(this,"manager");k(this,"cues");k(this,"time",0);k(this,"nextCueIndex",0);k(this,"playing",!0);this.manager=t,this.cues=md()}isPlaying(){return this.playing}setPlaying(t){this.playing=t}togglePlaying(){return this.playing=!this.playing,this.playing}getTime(){return this.time}getCurrentAct(){let t=gn[0];for(const e of gn)this.time>=e.startTime&&(t=e);return t}seekTo(t,e=!0){const n=Math.max(0,Math.min(Pn-.1,t));for(e&&this.manager.clear(),this.time=n,this.nextCueIndex=0;this.nextCueIndex<this.cues.length&&this.cues[this.nextCueIndex].time<n;)this.nextCueIndex++}jumpToAct(t){const e=gn.find(n=>n.id===t)??gn[0];this.seekTo(e.startTime,!0),this.playing=!0}restart(){this.seekTo(0,!0),this.playing=!0}update(t){if(this.playing){for(this.time+=Math.min(t,.08);this.nextCueIndex<this.cues.length&&this.cues[this.nextCueIndex].time<=this.time;)this.manager.launch(this.cues[this.nextCueIndex].request),this.nextCueIndex++;this.time>=Pn&&(this.time=0,this.nextCueIndex=0)}}}function _d(r,t,e=1337){let n=r*374761393+t*668265263+e*1442695041|0;return n=(n^n>>13)*1274126177|0,n=n^n>>16,(n>>>0)/4294967295}function rn(r,t,e){const n=Math.max(0,Math.min(1,(e-r)/(t-r)));return n*n*(3-2*n)}function Kn(r,t,e){return r+(t-r)*e}function vd(r,t,e){return Math.max(t,Math.min(e,r))}function ea(r){return r*r*r*(r*(r*6-15)+10)}function Ea(r,t,e=2027){const n=Math.floor(r),i=Math.floor(t),s=r-n,a=t-i,o=ea(s),l=ea(a),c=(p,u,b,y)=>{const M=_d(p,u,e)*Math.PI*2;return Math.cos(M)*b+Math.sin(M)*y},h=c(n,i,s,a),f=c(n+1,i,s-1,a),d=c(n,i+1,s,a-1),m=c(n+1,i+1,s-1,a-1),g=Kn(h,f,o),_=Kn(d,m,o);return Kn(g,_,l)*1.414}function _n(r,t,e=4,n=2.05,i=.5,s=2027){let a=0,o=.5,l=1,c=0;for(let h=0;h<e;h++)a+=o*Ea(r*l,t*l,s+h*97),c+=o,l*=n,o*=i;return a/c}function na(r,t,e=4,n=2.1,i=.52,s=9001){let a=0,o=.5,l=1,c=0;for(let h=0;h<e;h++){const f=1-Math.abs(Ea(r*l,t*l,s+h*131));a+=o*f*f,c+=o,l*=n,o*=i}return a/c}function Si(r){let t=r>>>0;return()=>{t+=1831565813;let e=Math.imul(t^t>>>15,1|t);return e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}}const xd=2.399963229728653;function Md(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d"),n=document.createElement("canvas");n.width=512,n.height=512;const i=n.getContext("2d");if(e&&i){const o=Si(2027994),l=512*.5,c=512*.97,h=512*.04,f=e.createLinearGradient(0,c,0,h);f.addColorStop(0,"#12221b"),f.addColorStop(.55,"#193025"),f.addColorStop(1,"#223d2f"),e.fillStyle=f,e.fillRect(0,0,512,512);for(let g=0;g<65;g++){const _=o()*512,p=o()*512,u=22+o()*44,b=Math.round(18+o()*14),y=Math.round(36+o()*20),M=Math.round(28+o()*16),R=e.createRadialGradient(_,p,2,_,p,u);R.addColorStop(0,`rgba(${b}, ${y}, ${M}, 0.55)`),R.addColorStop(1,`rgba(${b}, ${y}, ${M}, 0.0)`),e.fillStyle=R,e.beginPath(),e.arc(_,p,u,0,Math.PI*2),e.fill()}i.fillStyle="#000000",i.fillRect(0,0,512,512);for(let g=0;g<40;g++){const _=g/39,p=c-(c-h-28)*_,u=(1-Math.pow(_,.85))*162+16,b=l+(o()-.5)*u*1.1,y=(24+(1-_)*34)*(.75+o()*.45),M=i.createRadialGradient(b,p,y*.2,b,p,y);M.addColorStop(0,"rgba(255, 255, 255, 0.98)"),M.addColorStop(.65,"rgba(255, 255, 255, 0.72)"),M.addColorStop(1,"rgba(255, 255, 255, 0.0)"),i.fillStyle=M,i.beginPath(),i.arc(b,p,y,0,Math.PI*2),i.fill()}const d=(g,_,p,u,b,y,M)=>{const R=g+Math.cos(p)*u*.9,w=_+Math.sin(p)*u*.9,E=Math.max(11,u*.18);e.strokeStyle=`rgb(${Math.round(18*y)}, ${Math.round(37*y)}, ${Math.round(29*y)})`,e.lineWidth=E,e.lineCap="round",e.beginPath(),e.moveTo(g,_),e.lineTo(R,w),e.stroke(),i.strokeStyle="rgba(255, 255, 255, 0.96)",i.lineWidth=E,i.lineCap="round",i.beginPath(),i.moveTo(g,_),i.lineTo(R,w),i.stroke();for(let A=0;A<b;A++){const v=A/Math.max(1,b-1),x=g+Math.cos(p)*u*v+(o()-.5)*4.5,P=_+Math.sin(p)*u*v+(o()-.5)*4.5,B=A%2===0?1:-1,U=(.34+o()*.68)*B,O=(18+o()*28)*(1-v*.32),W=p+U,V=x+Math.cos(W)*O,$=P+Math.sin(W)*O,G=o()<M*(.35+v*.65),et=G?2.1+o()*1.3:2.6+o()*1.9;if(G){const tt=.72+o()*.28;e.strokeStyle=`rgb(${Math.round(126*tt)}, ${Math.round(146*tt)}, ${Math.round(166*tt)})`}else{const tt=y*(.76+o()*.5);e.strokeStyle=`rgb(${Math.round(19*tt)}, ${Math.round(43*tt)}, ${Math.round(33*tt)})`}e.lineWidth=et,e.lineCap="round",e.beginPath(),e.moveTo(x,P),e.lineTo(V,$),e.stroke(),i.strokeStyle="rgba(255, 255, 255, 0.96)",i.lineWidth=et,i.lineCap="round",i.beginPath(),i.moveTo(x,P),i.lineTo(V,$),i.stroke()}};e.strokeStyle="#2a2118",e.lineWidth=9,e.lineCap="round",e.beginPath(),e.moveTo(l,c),e.lineTo(l,h+26),e.stroke(),i.strokeStyle="#ffffff",i.lineWidth=10,i.lineCap="round",i.beginPath(),i.moveTo(l,c),i.lineTo(l,h+26),i.stroke();const m=12;for(let g=0;g<m;g++){const _=g/(m-1),p=c-(c-h-30)*(.04+_*.9),u=Math.pow(1-_,.58),b=(42+u*202)*(.86+o()*.28);for(const y of[-1,1]){const M=-Math.PI*.5+y*(.56+(1-_)*.46+(o()-.5)*.14);if(d(l,p,M,b,Math.round(44+u*58),.82+_*.36,.08+_*.12),b>70)for(const R of[.32,.6]){const w=l+Math.cos(M)*b*R,E=p+Math.sin(M)*b*R,A=M+y*(.36+o()*.22),v=b*(.48-R*.18);d(w,E,A,v,30,.88+_*.3,.1)}}}d(l,c-10,-Math.PI*.5,c-h-10,108,.96,.13)}const s=new _i(t);s.colorSpace=Fe,s.minFilter=1008,s.magFilter=1006,s.needsUpdate=!0;const a=new _i(n);return a.minFilter=1008,a.magFilter=1006,a.needsUpdate=!0,{albedoMap:s,alphaMap:a}}function Sd(r){const t=new Ze({map:r.albedoMap,alphaMap:r.alphaMap,alphaTest:.38,alphaToCoverage:!0,side:2,vertexColors:!0,roughness:.86,metalness:.01});return t.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
        varying vec3 vFoliageWorldPos;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
        vec4 fWorldPos = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          fWorldPos = instanceMatrix * fWorldPos;
        #endif
        fWorldPos = modelMatrix * fWorldPos;
        vFoliageWorldPos = fWorldPos.xyz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vFoliageWorldPos;`).replace("#include <normal_fragment_begin>",`vec3 normal = normalize( vNormal );
        #ifdef FLAT_SHADED
          vec3 fdx = dFdx( vViewPosition );
          vec3 fdy = dFdy( vViewPosition );
          normal = normalize( cross( fdx, fdy ) );
        #endif
        vec3 nonPerturbedNormal = normal;`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        float canopyHeightTint = smoothstep(1.0, 22.0, vFoliageWorldPos.y);
        vec3 nightBounce = mix(vec3(0.008, 0.014, 0.020), vec3(0.016, 0.024, 0.038), canopyHeightTint);
        reflectedLight.indirectDiffuse += diffuseColor.rgb * nightBounce * 1.35;`)},t}function yd(r,t){const e=Si(t),n=[],i=[],s=[],a=[],o=[];let l=0;const c=r==="spruce",h=r==="pine",f=c?9.4:h?8.6:10.2,d=h?1.35:.42,m=c?3.55:h?3.7:2.95,g=h?10:12,_=6,p=7,u=l;for(let A=0;A<=_;A++){const v=A/_,x=d+.2+(f-d-.9)*v,P=m*.56*Math.pow(1-v*.92,c?.92:1.02),B=.46+v*.34;for(let U=0;U<p;U++){const O=U/p*Math.PI*2+A*.45,W=A===_?0:.8+e()*.4,V=Math.cos(O)*P*W,$=Math.sin(O)*P*W;n.push(V,x,$);const G=Math.hypot(V,.55,$)||1;i.push(V/G,.55/G,$/G),s.push(.5+Math.cos(O)*.14,.35+v*.32),a.push(B,B,B),l++}}for(let A=0;A<_;A++)for(let v=0;v<p;v++){const x=(v+1)%p,P=u+A*p+v,B=u+A*p+x,U=u+(A+1)*p+v,O=u+(A+1)*p+x;o.push(P,B,U,B,O,U)}const b=(A,v,x,P,B,U,O)=>{const W=Math.cos(v),V=Math.sin(v),$=-V,G=W,et=P*.5,tt=P*.19,ut=-.15,wt=x*.52,Ut=x,Z=A-B,it=A-B*1.24+U,gt=(e()-.5)*.22,st=[[W*ut,A+tt*.45,V*ut,.5,0,.48],[W*wt-$*et,Z-tt*.6+gt,V*wt-G*et,0,.52,.78+O*.16],[W*wt,Z+tt*.9,V*wt,.5,.52,.68+O*.18],[W*wt+$*et,Z-tt*.6-gt,V*wt+G*et,1,.52,.78+O*.16],[W*Ut-$*et*.48,it-tt*.24+gt*.5,V*Ut-G*et*.48,.15,1,.96+O*.12],[W*Ut*1.04,it+tt*.16,V*Ut*1.04,.5,1,1.04+O*.12],[W*Ut+$*et*.48,it-tt*.24-gt*.5,V*Ut+G*et*.48,.85,1,.96+O*.12]];for(const[xt,At,Rt,Jt,Ot,ee]of st){n.push(xt,At,Rt);const D=xt+W*.35,xe=.58+O*.65,Nt=Rt+V*.35,kt=Math.hypot(D,xe,Nt)||1;i.push(D/kt,xe/kt,Nt/kt),s.push(Jt,Ot),a.push(ee,ee,ee)}o.push(l+0,l+1,l+2,l+0,l+2,l+3,l+1,l+4,l+5,l+1,l+5,l+2,l+2,l+5,l+6,l+2,l+6,l+3),l+=7};let y=e()*Math.PI*2;for(let A=0;A<g;A++){const v=A/Math.max(1,g-1),x=d+(f-d-.85)*Math.pow(v,.94),P=c?.86:h?.76:.98,B=m*Math.pow(1-v*.82,P),U=v<.5?6:v<.82?5:4;for(let O=0;O<U;O++){if(h&&v<.25&&e()<.16)continue;y+=xd+(e()-.5)*.3;const W=y+O/U*Math.PI*2,V=.84+e()*.32,$=Math.max(.75,B*V),G=$*(c?1.15:1.08)*(.9+e()*.22),et=(1.12*(1-v*.78)+.12)*(h?.85:1.05),tt=c?.26+v*.35:.18+v*.3;b(x+(e()-.5)*.25,W,$,G,et,tt,v)}}const M=f-2.2,R=f+(c?.55:h?.25:.75),w=c?1.18:h?1.28:.96;for(let A=0;A<3;A++){const v=A/3*Math.PI+.25,x=Math.cos(v),P=Math.sin(v),B=[[-x*w,M,-P*w,.08,0,.74],[x*w,M,P*w,.92,0,.74],[-x*.42,R,-P*.42,.22,1,1.04],[x*.42,R,P*.42,.78,1,1.04]];for(const[U,O,W,V,$,G]of B){n.push(U,O,W);const et=.78+(O-M)/(R-M)*.5,tt=Math.hypot(U,et,W)||1;i.push(U/tt,et/tt,W/tt),s.push(V,$),a.push(G,G,G)}o.push(l,l+1,l+2,l+2,l+1,l+3),l+=4}const E=new ye;return E.setAttribute("position",new ce(n,3)),E.setAttribute("normal",new ce(i,3)),E.setAttribute("uv",new ce(s,2)),E.setAttribute("color",new ce(a,3)),E.setIndex(o),E}function bd(r,t=!1){const e=new Xe;e.name="AlpineConiferForest";const n=Si(20270519),i=t?1300:2550,s=[],a=(y,M)=>{const R=r.getHeight(y,M);if(R<.85||R>26)return{ok:!1,y:R,slope:0};const w=r.getSlope(y,M);if(w>.68)return{ok:!1,y:R,slope:w};if(Math.abs(y)<11.5&&M>12&&M<58)return{ok:!1,y:R,slope:w};for(const E of r.vantages){const A=E.z<-60?7.5:10.5;if(Math.hypot(y-E.x,M-E.z)<A)return{ok:!1,y:R,slope:w}}return{ok:!0,y:R,slope:w}},o=Math.floor(i*.68);for(let y=0;y<o*5&&s.length<o;y++){const M=n()*Math.PI*2,R=50+Math.pow(n(),.88)*72,w=Math.cos(M)*R*1.12,E=Math.sin(M)*R*.92-22,A=a(w,E);if(!A.ok||A.y>19.5)continue;const v=2+Math.floor(n()*3);for(let x=0;x<v&&s.length<o;x++){const P=x===0?0:1.5+n()*4.6,B=n()*Math.PI*2,U=w+Math.cos(B)*P,O=E+Math.sin(B)*P,W=x===0?A:a(U,O);if(!W.ok)continue;const V=1-rn(15,26,W.y)*.42,$=(.58+Math.pow(n(),.82)*.96)*V,G=n(),et=G<.56?"spruce":G<.86?"fir":"pine",tt=.94+n()*.34;s.push({x:U,y:W.y,z:O,scaleXZ:$*tt,scaleY:$*(.9+n()*.32),rotY:n()*Math.PI*2,leanX:(n()-.5)*.055,leanZ:(n()-.5)*.055,species:et})}}for(let y=0;y<i*4&&s.length<i;y++){const M=n()*Math.PI*2,R=85+Math.pow(n(),.85)*95,w=Math.cos(M)*R,E=Math.sin(M)*R-16;if(_n(w*.02,E*.02,3,2,.5,3311)*.5+.5<.36&&n()>.22)continue;const v=a(w,E);if(!v.ok)continue;const x=1-rn(16,26,v.y)*.48,P=(.55+n()*.95)*x,B=n(),U=v.y>18?B<.5?"fir":"spruce":B<.55?"spruce":B<.85?"fir":"pine";s.push({x:w,y:v.y,z:E,scaleXZ:P*(.92+n()*.32),scaleY:P*(.88+n()*.32),rotY:n()*Math.PI*2,leanX:(n()-.5)*.07,leanZ:(n()-.5)*.07,species:U})}const l=Md(),c=Sd(l),h=new vn(.06,.24,5.2,5);h.translate(0,2.6,0);const f=new Ze({color:"#1b1410",roughness:.96,metalness:.01}),d={spruce:[],fir:[],pine:[]};for(const y of s)d[y.species].push(y);const m=new gi(h,f,s.length),g=new de,_=new ot,p=new ot("#7084a0");let u=0;const b=[{key:"spruce",seed:2022},{key:"fir",seed:1011},{key:"pine",seed:3033}];for(const{key:y,seed:M}of b){const R=d[y];if(R.length===0)continue;const w=yd(y,M),E=new gi(w,c,R.length);for(let A=0;A<R.length;A++){const v=R[A];g.position.set(v.x,v.y-.38,v.z),g.rotation.set(v.leanX,v.rotY,v.leanZ),g.scale.set(v.scaleXZ,v.scaleY,v.scaleXZ),g.updateMatrix(),E.setMatrixAt(A,g.matrix),m.setMatrixAt(u++,g.matrix);const x=.58+(A*41+M)%100*.0046,P=y==="spruce"?.07:.03;_.setRGB(.33*x,.49*x,(.47+P)*x);const B=rn(14,25,v.y)*.32;B>.01&&_.lerp(p,B),E.setColorAt(A,_)}E.instanceMatrix.needsUpdate=!0,E.instanceColor&&(E.instanceColor.needsUpdate=!0),e.add(E)}return m.instanceMatrix.needsUpdate=!0,e.add(m),e}const mi=0,ia=460,kr=152,Yt={xCenter:0,halfWidth:2.9,zStart:47,zEnd:17,deckY:1.75},mn=[{id:"pier",name:"Lakeside Pier",x:0,z:24,lookTarget:[0,34,-38]},{id:"shore",name:"West Cove",x:-56,z:34,lookTarget:[2,34,-36]},{id:"ridge",name:"Pine Ridge",x:68,z:48,lookTarget:[-2,36,-34]},{id:"summit",name:"Summit Bluff",x:-74,z:84,lookTarget:[0,34,-32]},{id:"north",name:"North Shore",x:16,z:-94,lookTarget:[0,34,-22]},{id:"east",name:"East Meadow",x:82,z:-16,lookTarget:[-4,34,-36]}];function sn(r,t){const e=r/72,n=(t+24)/56,i=Math.atan2(n,e),s=.11*_n(Math.cos(i)*1.4,Math.sin(i)*1.4,3,2,.5,412)+.06*_n(r*.015,t*.015,2,2,.5,811),a=Math.hypot(e,n)+s,o=-6.8*(1-rn(.62,1.03,a)),l=rn(.96,1.55,a),c=(_n(r*.0085,t*.0085,4,2.05,.5,2027)*.5+.5)*20+_n(r*.022,t*.022,3,2,.45,3133)*3.2,h=Math.hypot(r/155,(t+15)/150),f=rn(20,-140,t)*.65+.35,d=rn(.88,1.42,h),m=rn(.95,1.38,h),g=na(r*.0075,t*.0075,4,2.15,.52,7777),_=na(r*.024,t*.024,3,2.1,.5,4321),p=d*(36+58*f)*g+m*(5.5+8.5*f)*(_-.35),u=11.5*Math.exp(-((r-70)*(r-70)+(t-48)*(t-48))/1400),b=18*Math.exp(-((r+76)*(r+76)+(t-86)*(t-86))/1900),y=Math.exp(-(r*r/380+(t-47)*(t-47)/240)),M=Math.exp(-((r-16)*(r-16)/360+(t+94)*(t+94)/220));let R=o+l*(2.6+c)+u+b+p;return R=Kn(R,1.55,y*.78),R=Kn(R,2.4,M*.55),R}function fi(r,t){const e=Math.abs(r-Yt.xCenter)<=Yt.halfWidth-.35&&t>=Yt.zEnd+.35&&t<=Yt.zStart+2.5,n=sn(r,t),s=Math.hypot(r,t+10)>kr;if(e){const a=rn(Yt.zStart+2.5,Yt.zStart-2,t);return{height:Math.max(n,Kn(n,Yt.deckY,a)),onPier:!0,inWater:!1,outOfBounds:!1}}return{height:n,onPier:!1,inWater:n<mi+.28,outOfBounds:s}}function Td(r,t){const n=(sn(r+1.5,t)-sn(r-1.5,t))/3,i=(sn(r,t+1.5)-sn(r,t-1.5))/(2*1.5);return Math.hypot(n,i)}function Ed(r=!1){const t=new Xe;t.name="WalkableTerrain";const e=280,n=new ei(ia,ia,e,e);n.rotateX(-Math.PI/2);const i=n.attributes.position;for(let g=0;g<i.count;g++){const _=i.getX(g),p=i.getZ(g);i.setY(g,sn(_,p))}n.computeVertexNormals();const s=Pd(),a=new se(n,s);a.receiveShadow=!1,t.add(a);const o=wd();t.add(o);const l=bd({getHeight:sn,getSlope:Td,vantages:mn},r);t.add(l);const{lanternGroup:c,lanternLights:h,lanternGlobes:f}=Ad();t.add(c);const d=Cd();return t.add(d),{group:t,lanternLights:h,update:g=>{for(let p=0;p<h.length;p++){const u=p<2?12:8.5;h[p].intensity=u+Math.sin(g*3.1+p*2.17)*.9}const _=1.65+Math.sin(g*2.4)*.12;f.material.emissiveIntensity=_}}}function wd(){const r=new Xe,t=new Ze({color:"#3b2b20",roughness:.88,metalness:.05}),e=new Ze({color:"#241a13",roughness:.92,metalness:.04}),n=Yt.zStart-Yt.zEnd,i=Yt.halfWidth*2,s=(Yt.zStart+Yt.zEnd)*.5,a=new $e(i,.24,n),o=new se(a,t);o.position.set(Yt.xCenter,Yt.deckY-.12,s),r.add(o);const l=new $e(i,.22,4.2),c=new se(l,t);c.position.set(Yt.xCenter,Yt.deckY-.44,Yt.zStart+1.8),c.rotation.x=.16,r.add(c);const h=new vn(.18,.22,7.5,7),f=new vn(.09,.1,1.05,6);for(let g=Yt.zEnd+.6;g<=Yt.zStart;g+=4.8)for(const _ of[-1,1]){const p=Yt.xCenter+_*(Yt.halfWidth-.25),u=new se(h,e);u.position.set(p,Yt.deckY-3.6,g),r.add(u);const b=new se(f,e);b.position.set(p,Yt.deckY+.52,g),r.add(b)}const d=new $e(.12,.1,n-.8);for(const g of[-1,1]){const _=new se(d,t);_.position.set(Yt.xCenter+g*(Yt.halfWidth-.25),Yt.deckY+1,s),r.add(_)}const m=new se(new $e(2.6,.12,.55),t);return m.position.set(Yt.xCenter,Yt.deckY+.5,Yt.zEnd+2.2),r.add(m),r}function Ad(){const r=new Xe,t=[],e=[{x:-2.65,z:18.2,yOverride:Yt.deckY,addLight:!0},{x:2.65,z:18.2,yOverride:Yt.deckY,addLight:!0},{x:-2.65,z:32,yOverride:Yt.deckY},{x:2.65,z:32,yOverride:Yt.deckY},{x:-3.4,z:46.5,addLight:!0},{x:3.4,z:46.5},{x:-16,z:48},{x:-32,z:44},{x:-48,z:39,addLight:!0},{x:-60,z:54},{x:-68,z:70},{x:-72,z:81,addLight:!0},{x:18,z:48},{x:36,z:50},{x:54,z:50},{x:66,z:46,addLight:!0},{x:76,z:22},{x:80,z:-12,addLight:!0},{x:10,z:-92,addLight:!0},{x:22,z:-92}],n=new vn(.055,.08,2.3,6);n.translate(0,1.15,0);const i=new Ze({color:"#1b1d26",roughness:.7,metalness:.4}),s=new Wr(.24,.18,6);s.translate(0,2.48,0);const a=new Mi(.16,10,8);a.translate(0,2.28,0);const o=new Ze({color:"#ffdf9e",emissive:"#ffaa44",emissiveIntensity:1.65,roughness:.2}),l=new gi(n,i,e.length),c=new gi(s,i,e.length),h=new gi(a,o,e.length),f=new de;return e.forEach((d,m)=>{const g=d.yOverride!==void 0?d.yOverride:sn(d.x,d.z);if(f.position.set(d.x,g,d.z),f.rotation.set(0,0,0),f.scale.set(1,1,1),f.updateMatrix(),l.setMatrixAt(m,f.matrix),c.setMatrixAt(m,f.matrix),h.setMatrixAt(m,f.matrix),d.addLight){const _=new xa("#ffaa55",9,24,1.8);_.position.set(d.x,g+2.4,d.z),r.add(_),t.push(_)}}),l.instanceMatrix.needsUpdate=!0,c.instanceMatrix.needsUpdate=!0,h.instanceMatrix.needsUpdate=!0,r.add(l,c,h),{lanternGroup:r,lanternLights:t,lanternGlobes:h}}function Cd(){const r=Si(998877),t=[],e=[],n=[new ot("#ffbe6b"),new ot("#ffd99a"),new ot("#ff9d52"),new ot("#d8ebff")],i=[{cx:-102,cz:-78,count:28,spread:24},{cx:98,cz:-84,count:32,spread:26},{cx:36,cz:108,count:18,spread:22}];for(const h of i)for(let f=0;f<h.count;f++){const d=h.cx+(r()-.5)*h.spread*2,m=h.cz+(r()-.5)*h.spread*2,g=sn(d,m);if(g<2||g>32)continue;t.push(d,g+1.1+r()*1.2,m);const _=n[Math.floor(r()*n.length)];e.push(_.r,_.g,_.b)}const s=new ye;s.setAttribute("position",new ce(t,3)),s.setAttribute("color",new ce(e,3));const a=document.createElement("canvas");a.width=32,a.height=32;const o=a.getContext("2d");if(o){const h=o.createRadialGradient(16,16,0,16,16,16);h.addColorStop(0,"rgba(255,255,255,1)"),h.addColorStop(.35,"rgba(255,245,220,0.65)"),h.addColorStop(1,"rgba(255,220,160,0)"),o.fillStyle=h,o.fillRect(0,0,32,32)}const l=new _i(a),c=new ga({size:2.6,map:l,sizeAttenuation:!0,vertexColors:!0,transparent:!0,opacity:.92,blending:2,depthWrite:!1});return new ji(s,c)}function Rd(r,t){const e=t+10,n=Math.hypot(r,e);if(n<=kr)return[r,t];const i=kr/n;return[r*i,e*i-10]}function Lr(r){return vd(r,-Math.PI*.44,Math.PI*.48)}function Pd(){const r=new Ze({color:"#ffffff",roughness:.9,metalness:.03});return r.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
        varying vec3 vTerrainWorldPos;
        varying vec3 vTerrainWorldNormal;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
        vTerrainWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vTerrainWorldNormal = normalize(mat3(modelMatrix) * objectNormal);`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vTerrainWorldPos;
        varying vec3 vTerrainWorldNormal;

        float tHash21(vec2 p) {
          p = fract(p * vec2(127.1, 311.7));
          p += dot(p, p + 34.53);
          return fract(p.x * p.y);
        }

        float tNoise2(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(tHash21(i), tHash21(i + vec2(1.0, 0.0)), u.x),
            mix(tHash21(i + vec2(0.0, 1.0)), tHash21(i + vec2(1.0, 1.0)), u.x),
            u.y
          );
        }

        float tFbm(vec2 p) {
          float v = 0.0;
          float a = 0.5;
          mat2 m = mat2(0.8, 0.6, -0.6, 0.8);
          for (int i = 0; i < 4; i++) {
            v += a * tNoise2(p);
            p = m * p * 2.07 + vec2(11.3, 27.9);
            a *= 0.5;
          }
          return v;
        }

        float tRidged(vec2 p) {
          float v = 0.0;
          float a = 0.5;
          mat2 m = mat2(0.8, 0.6, -0.6, 0.8);
          for (int i = 0; i < 4; i++) {
            float n = 1.0 - abs(tNoise2(p) * 2.0 - 1.0);
            v += a * n * n;
            p = m * p * 2.12 + vec2(19.7, 7.3);
            a *= 0.52;
          }
          return v;
        }

        // Seamless triplanar sample so vertical alpine cliff faces never stretch
        float triplanarRidged(vec3 p, vec3 wN, float scale) {
          vec3 w = pow(abs(wN), vec3(4.0));
          w /= max(w.x + w.y + w.z, 0.0001);
          float rx = tRidged(p.zy * scale);
          float ry = tRidged(p.xz * scale);
          float rz = tRidged(p.xy * scale);
          return rx * w.x + ry * w.y + rz * w.z;
        }

        float triplanarFbm(vec3 p, vec3 wN, float scale) {
          vec3 w = pow(abs(wN), vec3(4.0));
          w /= max(w.x + w.y + w.z, 0.0001);
          float fx = tFbm(p.zy * scale);
          float fy = tFbm(p.xz * scale);
          float fz = tFbm(p.xy * scale);
          return fx * w.x + fy * w.y + fz * w.z;
        }`).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 tPos = vTerrainWorldPos;
        vec3 tWN = normalize(vTerrainWorldNormal);
        float tAlt = tPos.y;
        float tFlatness = clamp(tWN.y, 0.0, 1.0);

        // Multi-scale alpine geology: broad rock mass, fractured crags, organic warped ledges & fine grain
        float macroVar = tFbm(tPos.xz * 0.018);
        float gullyVar = tRidged(tPos.xz * 0.038 + vec2(4.2, -7.1));
        float rockCrag = triplanarRidged(tPos, tWN, 0.095);
        float fineCrag = triplanarRidged(tPos + vec3(13.0, 7.0, 5.0), tWN, 0.30);
        float microGrain = triplanarFbm(tPos, tWN, 0.75);

        // Organic, heavily warped geological rock strata (subtle ledges without regular stripes)
        float strataWarp = tFbm(tPos.xz * 0.045) * 6.5 + rockCrag * 3.2;
        float strata = sin(tPos.y * 0.42 + strataWarp) * 0.5 + 0.5;
        strata = smoothstep(0.25, 0.85, strata) * (0.45 + 0.55 * fineCrag);

        // Realistic nocturnal alpine granite & slate palette
        vec3 darkGranite = vec3(0.046, 0.054, 0.074);
        vec3 slateRock = vec3(0.105, 0.120, 0.152);
        vec3 paleLedge = vec3(0.195, 0.212, 0.248);
        vec3 rockCol = mix(darkGranite, slateRock, smoothstep(0.24, 0.78, rockCrag));
        rockCol = mix(rockCol, paleLedge, strata * 0.34);
        rockCol *= 0.74 + microGrain * 0.46;

        // Shoreline wet slate cobbles & dark winter alpine pine-duff / rocky undergrowth floor
        // (desaturated cool dark earth & frost patches so golden fireworks never turn hills into bright lawn green)
        vec3 lakeBedCol = vec3(0.016, 0.026, 0.044);
        vec3 wetShoreCol = vec3(0.056, 0.064, 0.080) * (0.76 + fineCrag * 0.44);
        vec3 pineDuffCol = mix(vec3(0.022, 0.030, 0.028), vec3(0.040, 0.046, 0.042), macroVar);
        vec3 forestFloorCol = mix(pineDuffCol, vec3(0.068, 0.078, 0.095), smoothstep(0.55, 0.88, fineCrag) * 0.35);
        forestFloorCol *= 0.72 + microGrain * 0.48;

        // Altitude & slope biome blending (lakebed -> damp shoreline -> dark alpine forest -> rocky timberline)
        vec3 baseGround = lakeBedCol;
        float shoreBlend = smoothstep(-0.35, 0.45, tAlt);
        baseGround = mix(baseGround, wetShoreCol, shoreBlend);

        float meadowBlend = smoothstep(0.9, 3.4, tAlt) * smoothstep(0.62, 0.86, tFlatness);
        baseGround = mix(baseGround, forestFloorCol, meadowBlend);

        // Steep slopes & high altitudes expose jagged granite rock
        float rockExposure = max(
          smoothstep(0.84, 0.54, tFlatness),
          smoothstep(14.5, 25.0, tAlt + (macroVar - 0.5) * 8.0)
        );
        vec3 surfaceCol = mix(baseGround, rockCol, rockExposure);

        // Physically grounded winter alpine snowcaps, ridges & jagged couloir chutes:
        //  - Snow clings to high crests, benches & diagonal rocky gullies/couloirs
        //  - Sheer vertical granite ribs pierce dramatically through the snowpack
        float snowLine = 19.5 + (macroVar - 0.5) * 11.5;
        float altSnow = smoothstep(snowLine - 4.5, snowLine + 13.5, tAlt);
        float gullyCatch = (1.0 - gullyVar) * 0.24 + (1.0 - rockCrag) * 0.26 + strata * 0.09 + (microGrain - 0.5) * 0.14;
        float snowHold = smoothstep(0.43, 0.75, tFlatness + gullyCatch * altSnow);
        float snowMask = clamp(altSnow * snowHold, 0.0, 1.0);

        // Subtle wind-swept frost dusting in upper timberline clearings (13m..21m)
        float frostDust = smoothstep(12.5, 21.0, tAlt) * smoothstep(0.72, 0.92, tFlatness) * smoothstep(0.45, 0.82, microGrain) * 0.32;
        snowMask = clamp(max(snowMask, frostDust), 0.0, 1.0);

        // Crisp winter alpine snowpack (cool shadow-blue crevices + clean ivory-blue sunlit crust)
        vec3 snowShadow = vec3(0.36, 0.44, 0.58);
        vec3 snowCrust = vec3(0.68, 0.74, 0.84);
        float snowDriftDetail = tFbm(tPos.xz * 0.16 + vec2(3.1, -4.7));
        vec3 snowCol = mix(snowShadow, snowCrust, 0.45 + 0.55 * snowDriftDetail);

        surfaceCol = mix(surfaceCol, snowCol, snowMask);
        diffuseColor.rgb = surfaceCol;

        // Composite world-space micro-relief height for screen-space derivative rock/snow bump normals
        float rockRelief = rockCrag * 0.55 + fineCrag * 0.30 + strata * 0.22 + microGrain * 0.12;
        float snowRelief = snowDriftDetail * 0.35 + microGrain * 0.12;
        float terrainMicroHeight = mix(rockRelief, snowRelief, snowMask * 0.82);
        float terrainBumpStrength = mix(1.55, 0.42, snowMask) * smoothstep(0.0, 1.5, tAlt + 0.5);
        float terrainRoughness = mix(
          mix(0.62, 0.93, smoothstep(0.3, 2.4, tAlt)),
          mix(0.91, 0.66, snowMask),
          max(rockExposure, snowMask)
        );`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor = terrainRoughness;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        // Mikkelsen screen-space derivative bump mapping for razor-sharp craggy granite & snowdrifts
        vec3 tDpx = dFdx(vTerrainWorldPos);
        vec3 tDpy = dFdy(vTerrainWorldPos);
        float tDhx = dFdx(terrainMicroHeight);
        float tDhy = dFdy(terrainMicroHeight);
        vec3 tR1 = cross(tDpy, tWN);
        vec3 tR2 = cross(tWN, tDpx);
        float tDet = dot(tDpx, tR1);
        if (abs(tDet) > 1e-6) {
          vec3 tGrad = sign(tDet) * (tDhx * tR1 + tDhy * tR2);
          vec3 bumpedWN = normalize(abs(tDet) * tWN - tGrad * terrainBumpStrength);
          normal = normalize((viewMatrix * vec4(bumpedWN, 0.0)).xyz);
        }`)},r}const ge=10,Dd=`
  varying vec3 vWorldPos;
  void main() {
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPosition.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`,Ld=`
  precision highp float;

  uniform float uTime;
  uniform vec3 uCameraPos;
  uniform vec3 uLightPos[${ge}];
  uniform vec3 uLightColor[${ge}];
  uniform float uLightIntensity[${ge}];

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
    for (int i = 0; i < ${ge}; i++) {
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
`;function Id(){const r=new Xe;r.name="AlpineLakeAndBarges";const t=[],e=[],n=[];for(let _=0;_<ge;_++)t.push(new I(0,40,-35)),e.push(new ot(0,0,0)),n.push(0);const i={uTime:{value:0},uCameraPos:{value:new I},uLightPos:{value:t},uLightColor:{value:e},uLightIntensity:{value:n}},s=new ei(240,200,1,1);s.rotateX(-Math.PI/2);const a=new fe({vertexShader:Dd,fragmentShader:Ld,uniforms:i,transparent:!0,depthWrite:!0}),o=new se(s,a);o.position.set(0,mi,-24),r.add(o);const l=[[-52,-32],[-26,-40],[0,-44],[26,-40],[52,-32]],c=[],h=[],f=[],d=new Ze({color:"#1b202b",roughness:.75,metalness:.35}),m=new Ze({color:"#2d3444",roughness:.65,metalness:.5});return l.forEach(([_,p],u)=>{const b=new Xe;b.position.set(_,mi+.15,p);const y=new se(new $e(5.6,.75,3.2),d);b.add(y);const M=new vn(.14,.16,1.15,6);for(let E=-2;E<=2;E++){const A=new se(M,m);A.position.set(E*.75,.75,0),A.rotation.z=-E*.06,b.add(A)}const R=new Ze({color:"#ff6b4a",emissive:"#ff4824",emissiveIntensity:1.8});f.push(R);const w=new se(new Mi(.2,8,8),R);w.position.set(0,1.35,1.3),b.add(w),r.add(b),h.push(b),c.push({id:u,position:new I(_,mi+1.3,p),baseX:_,baseZ:p})}),{group:r,barges:c,update:(_,p,u)=>{i.uTime.value=_,i.uCameraPos.value.copy(p);for(let b=0;b<ge;b++)b<u.length?(t[b].copy(u[b].position),e[b].copy(u[b].color),n[b]=u[b].intensity):n[b]=0;for(let b=0;b<h.length;b++){const y=h[b],M=_*1.15+b*1.3;y.position.y=mi+.16+Math.sin(M)*.1,y.rotation.z=Math.sin(M*.85)*.025,y.rotation.x=Math.cos(M*.72)*.02,c[b].position.y=y.position.y+1.15,f[b].emissiveIntensity=1.15+.85*Math.sin(_*2.6+b*.9)}}}}const Fd=`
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
`,Ud=`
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
`;class Nd{constructor(t=36e3){k(this,"points");k(this,"maxParticles");k(this,"positions");k(this,"colors");k(this,"alphas");k(this,"sizes");k(this,"vx");k(this,"vy");k(this,"vz");k(this,"r1");k(this,"g1");k(this,"b1");k(this,"r2");k(this,"g2");k(this,"b2");k(this,"age");k(this,"life");k(this,"baseSize");k(this,"drag");k(this,"gravityScale");k(this,"twinkle");k(this,"trailRate");k(this,"trailTimer");k(this,"trailSize");k(this,"trailLife");k(this,"alive");k(this,"cursor",0);k(this,"posAttr");k(this,"colAttr");k(this,"alphaAttr");k(this,"sizeAttr");k(this,"uniforms");this.maxParticles=t,this.positions=new Float32Array(t*3),this.colors=new Float32Array(t*3),this.alphas=new Float32Array(t),this.sizes=new Float32Array(t),this.vx=new Float32Array(t),this.vy=new Float32Array(t),this.vz=new Float32Array(t),this.r1=new Float32Array(t),this.g1=new Float32Array(t),this.b1=new Float32Array(t),this.r2=new Float32Array(t),this.g2=new Float32Array(t),this.b2=new Float32Array(t),this.age=new Float32Array(t),this.life=new Float32Array(t),this.baseSize=new Float32Array(t),this.drag=new Float32Array(t),this.gravityScale=new Float32Array(t),this.twinkle=new Float32Array(t),this.trailRate=new Float32Array(t),this.trailTimer=new Float32Array(t),this.trailSize=new Float32Array(t),this.trailLife=new Float32Array(t),this.alive=new Uint8Array(t);const e=new ye;this.posAttr=new Gt(this.positions,3),this.colAttr=new Gt(this.colors,3),this.alphaAttr=new Gt(this.alphas,1),this.sizeAttr=new Gt(this.sizes,1),this.posAttr.setUsage(35048),this.colAttr.setUsage(35048),this.alphaAttr.setUsage(35048),this.sizeAttr.setUsage(35048),e.setAttribute("position",this.posAttr),e.setAttribute("aColor",this.colAttr),e.setAttribute("aAlpha",this.alphaAttr),e.setAttribute("aSize",this.sizeAttr),e.boundingSphere=new ln(new I(0,60,-25),320),this.uniforms={uPixelRatio:{value:Math.min(window.devicePixelRatio,2)},uViewportHeight:{value:window.innerHeight}};const n=new fe({vertexShader:Fd,fragmentShader:Ud,uniforms:this.uniforms,transparent:!0,depthWrite:!1,blending:2});this.points=new ji(e,n),this.points.frustumCulled=!1,this.points.renderOrder=2}onResize(t,e){this.uniforms.uViewportHeight.value=t,this.uniforms.uPixelRatio.value=e}clear(){this.alive.fill(0),this.alphas.fill(0),this.alphaAttr.needsUpdate=!0}spawn(t){const e=this.cursor;this.cursor=(this.cursor+1)%this.maxParticles;const n=e*3;this.positions[n]=t.x,this.positions[n+1]=t.y,this.positions[n+2]=t.z,this.vx[e]=t.vx,this.vy[e]=t.vy,this.vz[e]=t.vz,this.r1[e]=t.r,this.g1[e]=t.g,this.b1[e]=t.b,this.r2[e]=t.r2??t.r*.72,this.g2[e]=t.g2??t.g*.68,this.b2[e]=t.b2??t.b*.64,this.colors[n]=t.r,this.colors[n+1]=t.g,this.colors[n+2]=t.b,this.age[e]=0,this.life[e]=Math.max(.05,t.life),this.baseSize[e]=t.size,this.sizes[e]=t.size,this.alphas[e]=.22,this.drag[e]=t.drag??1.65,this.gravityScale[e]=t.gravityScale??1,this.twinkle[e]=t.twinkle??0,this.trailRate[e]=t.trailRate??0,this.trailTimer[e]=0,this.trailSize[e]=t.trailSize??t.size*.52,this.trailLife[e]=t.trailLife??.36,this.alive[e]=1}update(t,e){const n=Math.min(t,.05),i=-9.2,s=Math.sin(e*.25)*.45;for(let a=0;a<this.maxParticles;a++){if(this.alive[a]===0)continue;const o=this.age[a]+n,l=this.life[a];if(o>=l){this.alive[a]=0,this.alphas[a]=0;continue}this.age[a]=o;const c=o/l,h=Math.exp(-this.drag[a]*n);let f=this.vx[a]*h+s*n,d=this.vy[a]*h+i*this.gravityScale[a]*n,m=this.vz[a]*h;const g=a*3,_=this.positions[g]+f*n,p=this.positions[g+1]+d*n,u=this.positions[g+2]+m*n;if(p<.05){this.alive[a]=0,this.alphas[a]=0;continue}this.vx[a]=f,this.vy[a]=d,this.vz[a]=m,this.positions[g]=_,this.positions[g+1]=p,this.positions[g+2]=u;const b=Math.min(1,c*1.15);this.colors[g]=this.r1[a]+(this.r2[a]-this.r1[a])*b,this.colors[g+1]=this.g1[a]+(this.g2[a]-this.g1[a])*b,this.colors[g+2]=this.b1[a]+(this.b2[a]-this.b1[a])*b;let M=Math.min(1,o/.035)*Math.pow(1-c,1.3);const R=this.twinkle[a];if(R>0&&c>.24){const A=.28+1.12*Math.pow(Math.abs(Math.sin(e*28+a*1.7)),3);M*=1-R+R*A}this.alphas[a]=M,this.sizes[a]=this.baseSize[a]*(1-c*.45);const w=this.trailRate[a];w>0&&c<.82&&(this.trailTimer[a]+=n*w,this.trailTimer[a]>=1&&(this.trailTimer[a]-=1,this.spawn({x:_,y:p,z:u,vx:f*.08+(Math.random()-.5)*.6,vy:d*.08-.4,vz:m*.08+(Math.random()-.5)*.6,r:this.colors[g]*.92,g:this.colors[g+1]*.84,b:this.colors[g+2]*.7,r2:this.colors[g]*.45,g2:this.colors[g+1]*.28,b2:this.colors[g+2]*.14,life:this.trailLife[a]*(.7+Math.random()*.5),size:this.trailSize[a],drag:3.2,gravityScale:.25,twinkle:.2})))}this.posAttr.needsUpdate=!0,this.colAttr.needsUpdate=!0,this.alphaAttr.needsUpdate=!0,this.sizeAttr.needsUpdate=!0}}const me={champagne:{name:"Champagne Gold",primary:new ot("#ffdf88"),secondary:new ot("#ff9d3b"),accent:new ot("#fff5dc")},sapphire:{name:"Royal Sapphire",primary:new ot("#4ca8ff"),secondary:new ot("#b6e4ff"),accent:new ot("#ffe89e")},ruby:{name:"Crimson Rose",primary:new ot("#ff3d6e"),secondary:new ot("#ff9ec4"),accent:new ot("#ffd97d")},emerald:{name:"Alpine Emerald",primary:new ot("#2ee89b"),secondary:new ot("#9cffd4"),accent:new ot("#ffe07a")},aurora:{name:"Aurora Violet",primary:new ot("#b96bff"),secondary:new ot("#5ef0ff"),accent:new ot("#ff89d6")},sunset:{name:"Tangerine Ember",primary:new ot("#ff7235"),secondary:new ot("#ffd15c"),accent:new ot("#ff4978")},silver:{name:"Winter Silver",primary:new ot("#e6f2ff"),secondary:new ot("#9bc7ff"),accent:new ot("#fff9eb")},goldWillow:{name:"Kamuro Gold",primary:new ot("#ffd166"),secondary:new ot("#ff8822"),accent:new ot("#fff4cc")}};function nn(r){const t=Math.random(),e=Math.random(),n=2*Math.PI*t,i=Math.acos(2*e-1);return r.set(Math.sin(i)*Math.cos(n),Math.cos(i),Math.sin(i)*Math.sin(n)),r}const Bd={2:["01110","10001","00001","00110","01000","10000","11111"],0:["01110","10001","10011","10101","11001","10001","01110"],7:["11111","00001","00010","00100","01000","01000","01000"]};function zd(r,t,e,n,i=1){const s=new I,a=[],o=[],l=n.primary,c=n.secondary,h=n.accent;for(let f=0;f<8;f++){nn(s);const d=(3.5+Math.random()*5.5)*i;r.spawn({x:t.x+s.x*.4,y:t.y+s.y*.4,z:t.z+s.z*.4,vx:s.x*d,vy:s.y*d,vz:s.z*d,r:1,g:.96,b:.88,r2:l.r,g2:l.g,b2:l.b,life:.26+Math.random()*.18,size:1.55*i,drag:3,gravityScale:.15})}if(e==="chrysanthemum"){const f=Math.round(165*i),d=Math.max(6,Math.floor(f/20));for(let g=0;g<f;g++){nn(s);const _=(22+(Math.random()-.5)*4.5)*i,p=1.85+Math.random()*.65;r.spawn({x:t.x,y:t.y,z:t.z,vx:s.x*_,vy:s.y*_,vz:s.z*_,r:l.r,g:l.g,b:l.b,r2:c.r,g2:c.g,b2:c.b,life:p,size:1.95*i,drag:1.42,gravityScale:.68,twinkle:.25,trailRate:11,trailSize:.95*i,trailLife:.42}),g%d===0&&o.push({x:t.x,y:t.y,z:t.z,vx:s.x*_,vy:s.y*_,vz:s.z*_,burnDuration:p*.85,lingerLife:5.8+Math.random()*2.2,startWidth:.65*i,endWidth:4.1*i,drag:1.42,gravityScale:.68,maxAlpha:.24,tint:l.clone()})}const m=Math.round(55*i);for(let g=0;g<m;g++){nn(s);const _=(10.5+Math.random()*2.5)*i;r.spawn({x:t.x,y:t.y,z:t.z,vx:s.x*_,vy:s.y*_,vz:s.z*_,r:h.r,g:h.g,b:h.b,r2:l.r,g2:l.g,b2:l.b,life:1.25+Math.random()*.35,size:1.65*i,drag:1.7,gravityScale:.5,twinkle:.45})}return{lightColor:l.clone(),lightIntensity:1.25*i,hasCrackle:!1,secondarySeeds:a,trailSeeds:o}}if(e==="peony"){const f=Math.round(210*i),d=Math.max(10,Math.floor(f/16));for(let m=0;m<f;m++){nn(s);const g=(20+(Math.random()-.5)*3.8)*i,p=Math.random()<.22?h:l,u=1.65+Math.random()*.55;r.spawn({x:t.x,y:t.y,z:t.z,vx:s.x*g,vy:s.y*g,vz:s.z*g,r:p.r,g:p.g,b:p.b,r2:c.r,g2:c.g,b2:c.b,life:u,size:2.25*i,drag:1.55,gravityScale:.58,twinkle:.55,trailRate:4,trailSize:.85*i,trailLife:.26}),m%d===0&&o.push({x:t.x,y:t.y,z:t.z,vx:s.x*g,vy:s.y*g,vz:s.z*g,burnDuration:u*.8,lingerLife:5.2+Math.random()*1.8,startWidth:.55*i,endWidth:3.6*i,drag:1.55,gravityScale:.58,maxAlpha:.2,tint:l.clone()})}return{lightColor:l.clone(),lightIntensity:1.15*i,hasCrackle:!1,secondarySeeds:a,trailSeeds:o}}if(e==="willow"){const f=Math.round(135*i),d=Math.max(5,Math.floor(f/22));for(let m=0;m<f;m++){nn(s);const g=(17+Math.random()*6.5)*i,_=s.x*g,p=s.y*g*.88+2,u=s.z*g,b=3.1+Math.random()*1.1;r.spawn({x:t.x,y:t.y,z:t.z,vx:_,vy:p,vz:u,r:l.r,g:l.g,b:l.b,r2:c.r*.85,g2:c.g*.55,b2:c.b*.3,life:b,size:1.85*i,drag:1.15,gravityScale:.82,twinkle:.35,trailRate:15,trailSize:.92*i,trailLife:.68}),m%d===0&&o.push({x:t.x,y:t.y,z:t.z,vx:_,vy:p,vz:u,burnDuration:b*.82,lingerLife:7.2+Math.random()*2.4,startWidth:.72*i,endWidth:4.6*i,drag:1.15,gravityScale:.82,maxAlpha:.26,tint:l.clone()})}return{lightColor:l.clone(),lightIntensity:1.3*i,hasCrackle:!1,secondarySeeds:a,trailSeeds:o}}if(e==="ring"){const f=(Math.random()-.5)*.95,d=(Math.random()-.5)*.95,m=new qe(f,Math.random()*Math.PI,d),g=Math.round(120*i),_=Math.max(7,Math.floor(g/16));for(let u=0;u<g;u++){const b=u/g*Math.PI*2,y=(24+(Math.random()-.5)*1.6)*i;s.set(Math.cos(b),(Math.random()-.5)*.06,Math.sin(b)).applyEuler(m);const M=1.9+Math.random()*.35;r.spawn({x:t.x,y:t.y,z:t.z,vx:s.x*y,vy:s.y*y,vz:s.z*y,r:l.r,g:l.g,b:l.b,r2:c.r,g2:c.g,b2:c.b,life:M,size:2.2*i,drag:1.48,gravityScale:.45,twinkle:.3,trailRate:7,trailSize:.9*i,trailLife:.3}),u%_===0&&o.push({x:t.x,y:t.y,z:t.z,vx:s.x*y,vy:s.y*y,vz:s.z*y,burnDuration:M*.85,lingerLife:5.6+Math.random()*1.8,startWidth:.62*i,endWidth:3.9*i,drag:1.48,gravityScale:.45,maxAlpha:.22,tint:l.clone()})}const p=Math.round(64*i);for(let u=0;u<p;u++){nn(s);const b=(9.5+Math.random()*2.5)*i;r.spawn({x:t.x,y:t.y,z:t.z,vx:s.x*b,vy:s.y*b,vz:s.z*b,r:h.r,g:h.g,b:h.b,r2:l.r,g2:l.g,b2:l.b,life:1.4+Math.random()*.3,size:1.85*i,drag:1.6,gravityScale:.4,twinkle:.4})}return{lightColor:l.clone(),lightIntensity:1.15*i,hasCrackle:!1,secondarySeeds:a,trailSeeds:o}}if(e==="palm"){for(let d=0;d<8;d++){const m=d/8*Math.PI*2+(Math.random()-.5)*.25,g=.25+d%2*.42,_=Math.cos(m)*Math.cos(g),p=Math.sin(g)+.25,u=Math.sin(m)*Math.cos(g);o.push({x:t.x,y:t.y,z:t.z,vx:_*25*i,vy:p*25*i,vz:u*25*i,burnDuration:2.1,lingerLife:6.8+Math.random()*2,startWidth:.95*i,endWidth:5.2*i,drag:1.18,gravityScale:.92,maxAlpha:.28,tint:l.clone()});for(let b=0;b<14;b++){const y=(15+b*.95)*i;r.spawn({x:t.x,y:t.y,z:t.z,vx:(_+(Math.random()-.5)*.08)*y,vy:(p+(Math.random()-.5)*.08)*y,vz:(u+(Math.random()-.5)*.08)*y,r:l.r,g:l.g,b:l.b,r2:c.r,g2:c.g,b2:c.b,life:2+Math.random()*.55,size:2.2*i,drag:1.18,gravityScale:.92,trailRate:14,trailSize:1.05*i,trailLife:.55})}}return{lightColor:l.clone(),lightIntensity:1.15*i,hasCrackle:!1,secondarySeeds:a,trailSeeds:o}}if(e==="crackle"){const f=Math.round(95*i),d=Math.max(6,Math.floor(f/14));for(let g=0;g<f;g++){nn(s);const _=(18+Math.random()*5)*i,p=1.35+Math.random()*.4;r.spawn({x:t.x,y:t.y,z:t.z,vx:s.x*_,vy:s.y*_,vz:s.z*_,r:l.r,g:l.g,b:l.b,r2:h.r,g2:h.g,b2:h.b,life:p,size:2*i,drag:1.5,gravityScale:.6,twinkle:.85,trailRate:6,trailSize:.8*i,trailLife:.28}),g%d===0&&o.push({x:t.x,y:t.y,z:t.z,vx:s.x*_,vy:s.y*_,vz:s.z*_,burnDuration:p*.85,lingerLife:5.2+Math.random()*1.8,startWidth:.6*i,endWidth:3.8*i,drag:1.5,gravityScale:.6,maxAlpha:.22,tint:h.clone()})}const m=Math.round(14*i);for(let g=0;g<m;g++){nn(s);const _=(19+Math.random()*5)*i;a.push({x:t.x,y:t.y,z:t.z,vx:s.x*_,vy:s.y*_,vz:s.z*_,delay:.52+Math.random()*.34,color:g%2===0?h.clone():c.clone()})}return{lightColor:h.clone(),lightIntensity:1.35*i,hasCrackle:!0,secondarySeeds:a,trailSeeds:o}}if(e==="heart"){const f=Math.round(150*i),d=Math.max(8,Math.floor(f/16)),m=(Math.random()-.5)*.45,g=Math.cos(m),_=Math.sin(m);for(let p=0;p<f;p++){const u=p/f*Math.PI*2,b=16*Math.pow(Math.sin(u),3),y=13*Math.cos(u)-5*Math.cos(2*u)-2*Math.cos(3*u)-Math.cos(4*u),M=(Math.random()-.5)*2.2,R=1.15*i,w=(b*g-M*_)*R,E=(b*_+M*g)*R,A=2.15+Math.random()*.4;r.spawn({x:t.x,y:t.y,z:t.z,vx:w,vy:y*R,vz:E,r:l.r,g:l.g,b:l.b,r2:c.r,g2:c.g,b2:c.b,life:A,size:2.35*i,drag:1.48,gravityScale:.35,twinkle:.5,trailRate:6,trailSize:.9*i,trailLife:.3}),p%d===0&&o.push({x:t.x,y:t.y,z:t.z,vx:w,vy:y*R,vz:E,burnDuration:A*.85,lingerLife:5.4+Math.random()*1.6,startWidth:.6*i,endWidth:3.7*i,drag:1.48,gravityScale:.35,maxAlpha:.21,tint:l.clone()})}return{lightColor:l.clone(),lightIntensity:1.2*i,hasCrackle:!1,secondarySeeds:a,trailSeeds:o}}if(e==="text2027"){const f="2027",m=f.length*6.5-1.5,g=1.65*i;for(let _=0;_<f.length;_++){const p=Bd[f[_]];if(p)for(let u=0;u<p.length;u++)for(let b=0;b<p[u].length;b++){if(p[u][b]!=="1")continue;const y=(_*6.5+b-m*.5)*g,M=(3-u)*g*1.18;for(let R=0;R<3;R++){const w=(Math.random()-.5)*.65,E=(Math.random()-.5)*.65,A=(Math.random()-.5)*1.4,v=_===0||_===2,x=v?me.champagne.primary:me.sapphire.secondary,P=v?me.goldWillow.secondary:me.champagne.accent;r.spawn({x:t.x,y:t.y,z:t.z,vx:y+w,vy:M+E+2.2,vz:A,r:x.r,g:x.g,b:x.b,r2:P.r,g2:P.g,b2:P.b,life:3.6+Math.random()*.8,size:2.85*i,drag:1.52,gravityScale:.14,twinkle:.72,trailRate:5,trailSize:.9*i,trailLife:.35})}}}for(let _=0;_<90;_++){const p=_/90*Math.PI*2;r.spawn({x:t.x,y:t.y,z:t.z,vx:Math.cos(p)*32*i,vy:Math.sin(p)*18*i+2,vz:(Math.random()-.5)*3,r:me.champagne.accent.r,g:me.champagne.accent.g,b:me.champagne.accent.b,r2:me.goldWillow.primary.r,g2:me.goldWillow.primary.g,b2:me.goldWillow.primary.b,life:2.8+Math.random()*.5,size:2.1*i,drag:1.45,gravityScale:.28,twinkle:.7,trailRate:7,trailSize:.85*i,trailLife:.36})}return{lightColor:me.champagne.primary.clone(),lightIntensity:1.75*i,hasCrackle:!0,secondarySeeds:a,trailSeeds:o}}for(let f=0;f<42;f++){nn(s);const d=(8+Math.random()*5)*i;r.spawn({x:t.x,y:t.y,z:t.z,vx:s.x*d,vy:s.y*d,vz:s.z*d,r:l.r,g:l.g,b:l.b,r2:h.r,g2:h.g,b2:h.b,life:.85+Math.random()*.3,size:1.8*i,drag:1.9,gravityScale:.4,twinkle:.7})}return{lightColor:l.clone(),lightIntensity:.65*i,hasCrackle:!1,secondarySeeds:a,trailSeeds:o}}function kd(r,t,e,n=1,i=0,s=!1){const a=e.primary,o=e.secondary,l=e.accent,c=[],h=[];for(let m=0;m<14;m++){const g=5.5*n;r.spawn({x:t.x+(Math.random()-.5)*.8,y:t.y+.3,z:t.z+(Math.random()-.5)*.8,vx:i*4+(Math.random()-.5)*g,vy:(8+Math.random()*12)*n,vz:(Math.random()-.5)*g,r:1,g:.96,b:.88,r2:a.r,g2:a.g,b2:a.b,life:.32+Math.random()*.22,size:1.9*n,drag:2.2,gravityScale:.5,twinkle:.4})}const f=Math.round(88*n),d=Math.max(5,Math.floor(f/14));for(let m=0;m<f;m++){const g=Math.pow(Math.random(),.72)*.36,_=Math.random()*Math.PI*2,p=(20+Math.random()*20)*n,u=Math.sin(g)*Math.cos(_)+i*.22,b=Math.cos(g),y=Math.sin(g)*Math.sin(_),M=Math.random()<.26,R=M?l:a,w=M?a:o,E=1.25+Math.random()*.75;r.spawn({x:t.x+(Math.random()-.5)*1.1,y:t.y+.25,z:t.z+(Math.random()-.5)*.9,vx:u*p,vy:b*p,vz:y*p,r:R.r,g:R.g,b:R.b,r2:w.r,g2:w.g,b2:w.b,life:E,size:(1.55+Math.random()*.65)*n,drag:1.12,gravityScale:.85,twinkle:s?.85:.42,trailRate:12,trailSize:.85*n,trailLife:.34}),m%d===0&&h.push({x:t.x+(Math.random()-.5)*.8,y:t.y+.35,z:t.z+(Math.random()-.5)*.8,vx:u*p,vy:b*p,vz:y*p,burnDuration:E*.85,lingerLife:5.2+Math.random()*1.8,startWidth:.68*n,endWidth:4.2*n,drag:1.12,gravityScale:.85,maxAlpha:.24,tint:R.clone()})}if(s){const m=Math.round(9*n);for(let g=0;g<m;g++){const _=Math.random()*.32,p=Math.random()*Math.PI*2,u=(28+Math.random()*11)*n;c.push({x:t.x,y:t.y+.4,z:t.z,vx:(Math.sin(_)*Math.cos(p)+i*.22)*u,vy:Math.cos(_)*u,vz:Math.sin(_)*Math.sin(p)*u,delay:.65+Math.random()*.35,color:g%2===0?l.clone():a.clone()})}}return{lightColor:a.clone(),lightIntensity:1.35*n,hasCrackle:s,secondarySeeds:c,trailSeeds:h}}const Od=`
  attribute float aSize;
  attribute float aAlpha;
  attribute float aRotation;
  attribute float aVariant;
  attribute vec3 aTint;
  attribute float aSelfGlow;

  uniform float uPixelRatio;
  uniform float uViewportHeight;
  uniform vec3 uLightPos[${ge}];
  uniform vec3 uLightColor[${ge}];
  uniform float uLightIntensity[${ge}];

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
    for (int i = 0; i < ${ge}; i++) {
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
`,Gd=`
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
`;function Vd(){const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d");if(n){const s=n.createImageData(256,256),a=s.data,o=[101,307,619,947];for(let l=0;l<2;l++)for(let c=0;c<2;c++){const h=o[l*2+c];for(let f=0;f<128;f++)for(let d=0;d<128;d++){const m=d/127*2-1,g=f/127*2-1,_=Math.hypot(m,g),p=Math.max(0,1-_/.92),u=p*p*(3-2*p),b=_n(m*2.2+4.1,g*2.2-1.7,3,2,.5,h+17)*.35,y=_n(m*2.2-2.3,g*2.2+3.4,3,2,.5,h+41)*.35,M=_n((m+b)*2.6,(g+y)*2.6,4,2.05,.52,h)*.5+.5,R=Math.pow(Math.max(0,M*.85+.22),1.45)*u,w=Math.max(0,Math.min(255,Math.round(R*255))),E=c*128+d,v=((l*128+f)*256+E)*4;a[v]=w,a[v+1]=w,a[v+2]=w,a[v+3]=255}}n.putImageData(s,0,0)}const i=new _i(e);return i.minFilter=1006,i.magFilter=1006,i.generateMipmaps=!1,i.needsUpdate=!0,i}class Hd{constructor(t=720,e=.55){k(this,"points");k(this,"maxPuffs");k(this,"positions");k(this,"sizes");k(this,"alphas");k(this,"rotations");k(this,"variants");k(this,"tints");k(this,"selfGlows");k(this,"vx");k(this,"vy");k(this,"vz");k(this,"startSize");k(this,"endSize");k(this,"age");k(this,"life");k(this,"maxAlpha");k(this,"drag");k(this,"buoyancy");k(this,"spin");k(this,"baseSelfGlow");k(this,"alive");k(this,"cursor",0);k(this,"posAttr");k(this,"sizeAttr");k(this,"alphaAttr");k(this,"rotAttr");k(this,"varAttr");k(this,"tintAttr");k(this,"glowAttr");k(this,"lightPositions",[]);k(this,"lightColors",[]);k(this,"lightIntensities",[]);k(this,"uniforms");this.maxPuffs=t,this.positions=new Float32Array(t*3),this.sizes=new Float32Array(t),this.alphas=new Float32Array(t),this.rotations=new Float32Array(t),this.variants=new Float32Array(t),this.tints=new Float32Array(t*3),this.selfGlows=new Float32Array(t),this.vx=new Float32Array(t),this.vy=new Float32Array(t),this.vz=new Float32Array(t),this.startSize=new Float32Array(t),this.endSize=new Float32Array(t),this.age=new Float32Array(t),this.life=new Float32Array(t),this.maxAlpha=new Float32Array(t),this.drag=new Float32Array(t),this.buoyancy=new Float32Array(t),this.spin=new Float32Array(t),this.baseSelfGlow=new Float32Array(t),this.alive=new Uint8Array(t);for(let s=0;s<ge;s++)this.lightPositions.push(new I(0,45,-35)),this.lightColors.push(new ot(0,0,0)),this.lightIntensities.push(0);const n=new ye;this.posAttr=new Gt(this.positions,3),this.sizeAttr=new Gt(this.sizes,1),this.alphaAttr=new Gt(this.alphas,1),this.rotAttr=new Gt(this.rotations,1),this.varAttr=new Gt(this.variants,1),this.tintAttr=new Gt(this.tints,3),this.glowAttr=new Gt(this.selfGlows,1),this.posAttr.setUsage(35048),this.sizeAttr.setUsage(35048),this.alphaAttr.setUsage(35048),this.rotAttr.setUsage(35048),this.tintAttr.setUsage(35048),this.glowAttr.setUsage(35048),n.setAttribute("position",this.posAttr),n.setAttribute("aSize",this.sizeAttr),n.setAttribute("aAlpha",this.alphaAttr),n.setAttribute("aRotation",this.rotAttr),n.setAttribute("aVariant",this.varAttr),n.setAttribute("aTint",this.tintAttr),n.setAttribute("aSelfGlow",this.glowAttr),n.boundingSphere=new ln(new I(0,55,-25),320),this.uniforms={uAtlas:{value:Vd()},uPixelRatio:{value:Math.min(window.devicePixelRatio,2)},uViewportHeight:{value:window.innerHeight},uSmokeIntensity:{value:e},uLightPos:{value:this.lightPositions},uLightColor:{value:this.lightColors},uLightIntensity:{value:this.lightIntensities}};const i=new fe({vertexShader:Od,fragmentShader:Gd,uniforms:this.uniforms,transparent:!0,depthTest:!0,depthWrite:!1,blending:1});this.points=new ji(n,i),this.points.frustumCulled=!1,this.points.renderOrder=1}setIntensity(t){this.uniforms.uSmokeIntensity.value=Math.max(0,Math.min(1,t))}onResize(t,e){this.uniforms.uViewportHeight.value=t,this.uniforms.uPixelRatio.value=e}clear(){this.alive.fill(0),this.alphas.fill(0),this.alphaAttr.needsUpdate=!0}spawn(t){const e=this.cursor;this.cursor=(this.cursor+1)%this.maxPuffs;const n=e*3;this.positions[n]=t.x,this.positions[n+1]=t.y,this.positions[n+2]=t.z,this.vx[e]=t.vx??0,this.vy[e]=t.vy??0,this.vz[e]=t.vz??0,this.startSize[e]=t.startSize,this.endSize[e]=t.endSize,this.sizes[e]=t.startSize,this.age[e]=0,this.life[e]=Math.max(.5,t.life),this.maxAlpha[e]=t.maxAlpha,this.alphas[e]=.001,this.drag[e]=t.drag??1.8,this.buoyancy[e]=t.buoyancy??.42,this.rotations[e]=Math.random()*Math.PI*2,this.spin[e]=(Math.random()-.5)*.24,this.variants[e]=Math.floor(Math.random()*4),t.initialTint?(this.tints[n]=t.initialTint.r,this.tints[n+1]=t.initialTint.g,this.tints[n+2]=t.initialTint.b):(this.tints[n]=.85,this.tints[n+1]=.78,this.tints[n+2]=.68),this.baseSelfGlow[e]=t.selfGlow??0,this.selfGlows[e]=this.baseSelfGlow[e],this.alive[e]=1}update(t,e,n){const i=Math.min(t,.05);for(let h=0;h<ge;h++)h<n.length?(this.lightPositions[h].copy(n[h].position),this.lightColors[h].copy(n[h].color),this.lightIntensities[h]=n[h].intensity):this.lightIntensities[h]=0;let s=0;for(let h=0;h<this.maxPuffs;h++)this.alive[h]===1&&s++;const a=s/this.maxPuffs,o=1+a*1.15,l=1.35+Math.sin(e*.18)*.65+a*.75,c=.35+Math.cos(e*.14)*.35;for(let h=0;h<this.maxPuffs;h++){if(this.alive[h]===0)continue;const f=this.age[h]+i*o,d=this.life[h];if(f>=d){this.alive[h]=0,this.alphas[h]=0;continue}this.age[h]=f;const m=f/d,g=h*3,_=this.positions[g+1],p=Math.exp(-this.drag[h]*i),u=.65+Math.min(1.1,_/55),b=Math.sin(e*.55+h*1.37)*.35,y=Math.cos(e*.48+h*2.11)*.25;this.vx[h]*=p,this.vy[h]*=p,this.vz[h]*=p,this.positions[g]+=(this.vx[h]+(l+b)*u)*i,this.positions[g+1]+=(this.vy[h]+this.buoyancy[h]*(1-m*.6))*i,this.positions[g+2]+=(this.vz[h]+(c+y)*u)*i;const M=1-Math.pow(1-m,1.8);this.sizes[h]=this.startSize[h]+(this.endSize[h]-this.startSize[h])*M,this.rotations[h]+=this.spin[h]*i;const R=Math.min(1,m/.12),w=Math.pow(1-m,1.75);this.alphas[h]=this.maxAlpha[h]*R*w,this.selfGlows[h]=this.baseSelfGlow[h]*Math.exp(-f*2.4)}this.posAttr.needsUpdate=!0,this.sizeAttr.needsUpdate=!0,this.alphaAttr.needsUpdate=!0,this.rotAttr.needsUpdate=!0,this.varAttr.needsUpdate=!0,this.tintAttr.needsUpdate=!0,this.glowAttr.needsUpdate=!0}}const Wd=`
  attribute vec3 aTangent;
  attribute float aSide;
  attribute float aWidth;
  attribute float aAlpha;
  attribute float aAlong;
  attribute float aAgeFrac;
  attribute float aSeed;
  attribute vec3 aTint;
  attribute float aSelfGlow;

  uniform vec3 uLightPos[${ge}];
  uniform vec3 uLightColor[${ge}];
  uniform float uLightIntensity[${ge}];

  varying float vSide;
  varying float vAlpha;
  varying float vAlong;
  varying float vAgeFrac;
  varying float vSeed;
  varying vec3 vLitColor;
  varying vec3 vLitDirView;
  varying float vLitStrength;

  void main() {
    vSide = aSide;
    vAlpha = aAlpha;
    vAlong = aAlong;
    vAgeFrac = aAgeFrac;
    vSeed = aSeed;

    if (aAlpha <= 0.002) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      vLitColor = vec3(0.0);
      vLitDirView = vec3(0.0, 0.0, 1.0);
      vLitStrength = 0.0;
      return;
    }

    vec3 worldCenter = position;
    vec3 viewDir = normalize(cameraPosition - worldCenter);
    vec3 tangent = normalize(aTangent + vec3(0.0001, 0.0002, 0.0001));
    vec3 sideDir = cross(tangent, viewDir);
    float sideLen = length(sideDir);
    if (sideLen < 0.001) {
      sideDir = vec3(1.0, 0.0, 0.0);
    } else {
      sideDir /= sideLen;
    }

    vec3 displaced = worldCenter + sideDir * (aSide * aWidth);

    // Faint cool moonlit scatter so unlit clouds blend softly into the dark night sky
    vec3 accumLight = vec3(0.058, 0.078, 0.132);
    vec3 weightedDir = vec3(0.0, 0.35, 0.65);
    float totalEnergy = 0.0;

    if (aSelfGlow > 0.001) {
      accumLight += aTint * aSelfGlow * 0.23;
      totalEnergy += aSelfGlow * 0.55;
    }

    // Real-time colored scattering from up to 10 active firework & starmine bursts
    for (int i = 0; i < ${ge}; i++) {
      float intensity = uLightIntensity[i];
      if (intensity <= 0.005) continue;

      vec3 toLight = uLightPos[i] - worldCenter;
      float d2 = dot(toLight, toLight);
      float atten = 1.0 / (1.0 + d2 * 0.00135);
      float energy = intensity * atten;

      if (energy > 0.004) {
        accumLight += uLightColor[i] * energy * 0.45;
        vec3 dirView = normalize((viewMatrix * vec4(toLight, 0.0)).xyz);
        weightedDir += dirView * energy;
        totalEnergy += energy;
      }
    }

    // Keep peak RGB strictly below NaturalBloomPass threshold (0.26) so smoke stays cloudy, never blooming
    float peak = max(accumLight.r, max(accumLight.g, accumLight.b));
    if (peak > 0.238) {
      accumLight *= 0.238 / peak;
    }

    vLitColor = accumLight;
    vLitDirView = normalize(weightedDir);
    vLitStrength = clamp(totalEnergy, 0.0, 1.6);

    gl_Position = projectionMatrix * viewMatrix * vec4(displaced, 1.0);
  }
`,Xd=`
  precision mediump float;

  uniform sampler2D uCloudTex;
  uniform float uTime;
  uniform float uSmokeIntensity;

  varying float vSide;
  varying float vAlpha;
  varying float vAlong;
  varying float vAgeFrac;
  varying float vSeed;
  varying vec3 vLitColor;
  varying vec3 vLitDirView;
  varying float vLitStrength;

  void main() {
    if (vAlpha <= 0.003 || uSmokeIntensity <= 0.001) discard;

    float absSide = abs(vSide);
    if (absSide >= 1.0) discard;

    // 1. Domain-warped tileable billowy fBm sampling (completely breaks up straight edges!)
    vec2 baseUv = vec2(
      vAlong * 2.15 + vSeed * 0.37 - uTime * 0.045,
      vSide * 0.46 + 0.5 + vSeed * 0.19 + uTime * 0.02
    );

    vec3 warpSample = texture2D(uCloudTex, baseUv * 0.65 + vec2(uTime * 0.018, -uTime * 0.012)).rgb;
    float warpAmt = mix(0.11, 0.28, vAgeFrac);
    vec2 warpedUv = baseUv + (warpSample.rg - 0.5) * warpAmt;

    // Layer coarse cumulus billows (R) with finer turbulent eddies (G) at offset scroll
    vec3 c1 = texture2D(uCloudTex, warpedUv).rgb;
    vec3 c2 = texture2D(uCloudTex, warpedUv * 1.95 + vec2(0.41, -uTime * 0.035)).rgb;

    float billow = c1.r * 0.62 + c2.g * 0.38;

    // 2. Noise-perturbed radial silhouette so edges bulge & pinch into cottony smoke puffs
    float edgePerturb = (c1.b - 0.5) * mix(0.32, 0.62, vAgeFrac);
    float distortedSide = absSide + edgePerturb;
    float across = smoothstep(0.96, 0.12, distortedSide);
    across = pow(across, 1.35);

    // Soft longitudinal fade at head and tail ends
    float endTaper = smoothstep(0.0, 0.15, vAlong) * smoothstep(1.0, 0.78, vAlong);

    // 3. Age-driven cloud diffusion & wispy breakup:
    // Fresh trail is moderately cohesive; older trail erodes into patchy, diffuse drifting cloudlets
    float erodeLow = mix(0.14, 0.44, pow(vAgeFrac, 0.85));
    float erodeHigh = erodeLow + 0.48;
    float cloudMask = smoothstep(erodeLow, erodeHigh, billow * across);

    float density = cloudMask * endTaper;
    if (density <= 0.005) discard;

    // 4. Cloudy bumpy micro-shading so individual billows catch side-light from nearby explosions
    float bumpX = (c1.r - c2.r) * 1.4;
    float bumpY = (c1.g - c2.g) * 1.4;
    vec3 cloudN = normalize(vec3(vSide * 0.85 + bumpX, bumpY, 0.78));
    float wrapLight = 0.56 + 0.44 * max(dot(cloudN, normalize(vLitDirView)), 0.0);

    // Subtle when unlit, emerging softly as nearby firework bursts illuminate the cloud trail
    float lightVis = mix(0.32, 1.0, clamp(vLitStrength * 0.88, 0.0, 1.0));
    float finalAlpha = clamp(vAlpha * density * lightVis * uSmokeIntensity, 0.0, 0.24);

    if (finalAlpha <= 0.003) discard;
    gl_FragColor = vec4(vLitColor * wrapLight, finalAlpha);
  }
`,pe=12;function Yi(r,t,e,n){const i=(r%e+e)%e,s=(t%e+e)%e;let a=i*374761393+s*668265263+n*1442695041|0;return a=(a^a>>13)*1274126177|0,a=a^a>>16,(a>>>0)/4294967295}function qd(r,t,e,n){const i=r*e,s=t*e,a=Math.floor(i),o=Math.floor(s),l=i-a,c=s-o,h=l*l*(3-2*l),f=c*c*(3-2*c),d=Yi(a,o,e,n),m=Yi(a+1,o,e,n),g=Yi(a,o+1,e,n),_=Yi(a+1,o+1,e,n),p=d+(m-d)*h,u=g+(_-g)*h;return p+(u-p)*f}function Ir(r,t,e,n,i){let s=0,a=.5,o=0,l=e;for(let c=0;c<n;c++){const h=qd(r,t,l,i+c*79),f=1-Math.abs(h*2-1);s+=a*(f*.65+h*.35),o+=a,l*=2,a*=.52}return s/o}function Yd(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");if(e){const i=e.createImageData(256,256),s=i.data;for(let a=0;a<256;a++){const o=a/256;for(let l=0;l<256;l++){const c=l/256,h=Ir(c,o,4,4,101),f=Ir(c,o,8,4,409),d=Ir(c,o,6,3,823),m=(a*256+l)*4;s[m]=Math.max(0,Math.min(255,Math.round(h*255))),s[m+1]=Math.max(0,Math.min(255,Math.round(f*255))),s[m+2]=Math.max(0,Math.min(255,Math.round(d*255))),s[m+3]=255}}e.putImageData(i,0,0)}const n=new _i(t);return n.wrapS=1e3,n.wrapT=1e3,n.minFilter=1006,n.magFilter=1006,n.generateMipmaps=!1,n.needsUpdate=!0,n}class $d{constructor(t=260,e=.55){k(this,"mesh");k(this,"maxTrails");k(this,"trails",[]);k(this,"cursor",0);k(this,"positions");k(this,"tangents");k(this,"sides");k(this,"widths");k(this,"alphas");k(this,"alongs");k(this,"ageFracs");k(this,"seeds");k(this,"tints");k(this,"selfGlows");k(this,"posAttr");k(this,"tanAttr");k(this,"widthAttr");k(this,"alphaAttr");k(this,"alongAttr");k(this,"ageFracAttr");k(this,"seedAttr");k(this,"tintAttr");k(this,"glowAttr");k(this,"lightPositions",[]);k(this,"lightColors",[]);k(this,"lightIntensities",[]);k(this,"uniforms");this.maxTrails=t;for(let c=0;c<t;c++)this.trails.push({active:!1,headX:0,headY:0,headZ:0,vx:0,vy:0,vz:0,drag:1.4,gravityScale:.7,burnAge:0,burnDuration:1.2,lingerLife:5.5,startWidth:.55,endWidth:3.6,maxAlpha:.2,tintR:1,tintG:.9,tintB:.7,seed:Math.random()*100,sampleInterval:.1,sampleAccum:0,nodeCount:0,nx:new Float32Array(pe),ny:new Float32Array(pe),nz:new Float32Array(pe),nodeAge:new Float32Array(pe),nodeDriftX:new Float32Array(pe),nodeDriftY:new Float32Array(pe),nodeDriftZ:new Float32Array(pe)});for(let c=0;c<ge;c++)this.lightPositions.push(new I(0,45,-35)),this.lightColors.push(new ot(0,0,0)),this.lightIntensities.push(0);const n=t*pe*2,i=t*(pe-1)*6;this.positions=new Float32Array(n*3),this.tangents=new Float32Array(n*3),this.sides=new Float32Array(n),this.widths=new Float32Array(n),this.alphas=new Float32Array(n),this.alongs=new Float32Array(n),this.ageFracs=new Float32Array(n),this.seeds=new Float32Array(n),this.tints=new Float32Array(n*3),this.selfGlows=new Float32Array(n);const s=new Uint32Array(i);let a=0;for(let c=0;c<t;c++){const h=c*pe*2;for(let f=0;f<pe;f++)this.sides[h+f*2]=-1,this.sides[h+f*2+1]=1;for(let f=0;f<pe-1;f++){const d=h+f*2,m=d+1,g=d+2,_=d+3;s[a++]=d,s[a++]=m,s[a++]=g,s[a++]=g,s[a++]=m,s[a++]=_}}const o=new ye;this.posAttr=new Gt(this.positions,3),this.tanAttr=new Gt(this.tangents,3),this.widthAttr=new Gt(this.widths,1),this.alphaAttr=new Gt(this.alphas,1),this.alongAttr=new Gt(this.alongs,1),this.ageFracAttr=new Gt(this.ageFracs,1),this.seedAttr=new Gt(this.seeds,1),this.tintAttr=new Gt(this.tints,3),this.glowAttr=new Gt(this.selfGlows,1),this.posAttr.setUsage(35048),this.tanAttr.setUsage(35048),this.widthAttr.setUsage(35048),this.alphaAttr.setUsage(35048),this.alongAttr.setUsage(35048),this.ageFracAttr.setUsage(35048),this.seedAttr.setUsage(35048),this.tintAttr.setUsage(35048),this.glowAttr.setUsage(35048),o.setAttribute("position",this.posAttr),o.setAttribute("aTangent",this.tanAttr),o.setAttribute("aSide",new Gt(this.sides,1)),o.setAttribute("aWidth",this.widthAttr),o.setAttribute("aAlpha",this.alphaAttr),o.setAttribute("aAlong",this.alongAttr),o.setAttribute("aAgeFrac",this.ageFracAttr),o.setAttribute("aSeed",this.seedAttr),o.setAttribute("aTint",this.tintAttr),o.setAttribute("aSelfGlow",this.glowAttr),o.setIndex(new Gt(s,1)),o.boundingSphere=new ln(new I(0,55,-25),340),this.uniforms={uCloudTex:{value:Yd()},uTime:{value:0},uSmokeIntensity:{value:e},uLightPos:{value:this.lightPositions},uLightColor:{value:this.lightColors},uLightIntensity:{value:this.lightIntensities}};const l=new fe({vertexShader:Wd,fragmentShader:Xd,uniforms:this.uniforms,transparent:!0,depthTest:!0,depthWrite:!1,side:2,blending:1});this.mesh=new se(o,l),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1}setIntensity(t){this.uniforms.uSmokeIntensity.value=Math.max(0,Math.min(1,t))}clear(){for(const t of this.trails)t.active=!1,t.nodeCount=0;this.alphas.fill(0),this.alphaAttr.needsUpdate=!0}spawn(t){const e=this.trails[this.cursor];this.cursor=(this.cursor+1)%this.maxTrails,e.active=!0,e.headX=t.x,e.headY=t.y,e.headZ=t.z,e.vx=t.vx,e.vy=t.vy,e.vz=t.vz,e.drag=t.drag,e.gravityScale=t.gravityScale,e.burnAge=0,e.burnDuration=Math.max(.25,t.burnDuration),e.lingerLife=Math.max(1.5,t.lingerLife),e.startWidth=t.startWidth,e.endWidth=t.endWidth,e.maxAlpha=t.maxAlpha,e.tintR=t.tint.r,e.tintG=t.tint.g,e.tintB=t.tint.b,e.seed=Math.random()*100,e.sampleInterval=e.burnDuration/(pe-1),e.sampleAccum=0,e.nodeCount=2;for(let n=0;n<pe;n++)e.nx[n]=t.x,e.ny[n]=t.y,e.nz[n]=t.z,e.nodeAge[n]=0,e.nodeDriftX[n]=(Math.random()-.5)*1.15,e.nodeDriftY[n]=(Math.random()-.35)*.85,e.nodeDriftZ[n]=(Math.random()-.5)*1.15}update(t,e,n){const i=Math.min(t,.05);this.uniforms.uTime.value=e;for(let f=0;f<ge;f++)f<n.length?(this.lightPositions[f].copy(n[f].position),this.lightColors[f].copy(n[f].color),this.lightIntensities[f]=n[f].intensity):this.lightIntensities[f]=0;let s=0;for(let f=0;f<this.maxTrails;f++)this.trails[f].active&&s++;const a=s/this.maxTrails,o=1+a*1.05,l=-9.2,c=1.4+Math.sin(e*.18)*.65+a*.65,h=.35+Math.cos(e*.14)*.35;for(let f=0;f<this.maxTrails;f++){const d=this.trails[f],m=f*pe*2;if(!d.active){for(let u=0;u<pe*2;u++)this.alphas[m+u]=0;continue}if(d.burnAge<d.burnDuration){d.burnAge+=i;const u=Math.exp(-d.drag*i);d.vx=d.vx*u+Math.sin(e*.25)*.45*i,d.vy=d.vy*u+l*d.gravityScale*i,d.vz=d.vz*u,d.headX+=d.vx*i,d.headY=Math.max(.2,d.headY+d.vy*i),d.headZ+=d.vz*i,d.sampleAccum+=i,d.sampleAccum>=d.sampleInterval&&d.nodeCount<pe&&(d.sampleAccum-=d.sampleInterval,d.nodeCount++);const b=d.nodeCount-1;d.nx[b]=d.headX,d.ny[b]=d.headY,d.nz[b]=d.headZ,d.nodeAge[b]=0}let g=!1;const _=d.nodeCount;for(let u=0;u<_;u++){if(!(d.burnAge<d.burnDuration&&u===_-1)){d.nodeAge[u]+=i*o;const y=Math.min(1,d.nodeAge[u]/d.lingerLife),M=.6+Math.min(1.15,d.ny[u]/55),R=d.ny[u]*.12+d.nx[u]*.08+e*.55,w=.35+y*1.15,E=Math.sin(R)*.55+d.nodeDriftX[u]*w,A=Math.cos(R*.8)*.35+d.nodeDriftY[u]*.65*w+.24*(1-y*.5),v=Math.cos(R*1.1)*.55+d.nodeDriftZ[u]*w;d.nx[u]+=(c*M+E)*i,d.ny[u]+=A*i,d.nz[u]+=(h*M+v)*i}d.nodeAge[u]<d.lingerLife&&(g=!0)}if(!g&&d.burnAge>=d.burnDuration){d.active=!1;for(let u=0;u<pe*2;u++)this.alphas[m+u]=0;continue}const p=Math.max(1,_-1);for(let u=0;u<pe;u++){const b=Math.min(u,_-1),y=d.nx[b],M=d.ny[b],R=d.nz[b],w=Math.max(0,b-1),E=Math.min(_-1,b+1),A=d.nx[E]-d.nx[w],v=d.ny[E]-d.ny[w],x=d.nz[E]-d.nz[w],P=Math.min(1,d.nodeAge[b]/d.lingerLife),B=Math.min(1,d.nodeAge[b]/.16),U=Math.pow(1-P,1.45),O=u<_?d.maxAlpha*(.28+.72*B)*U:0,W=1-Math.pow(1-P,2.1),V=d.startWidth+(d.endWidth-d.startWidth)*W,$=b/p,G=Math.exp(-d.nodeAge[b]*2)*.82;for(let et=0;et<2;et++){const tt=m+u*2+et,ut=tt*3;this.positions[ut]=y,this.positions[ut+1]=M,this.positions[ut+2]=R,this.tangents[ut]=A,this.tangents[ut+1]=v,this.tangents[ut+2]=x,this.widths[tt]=V,this.alphas[tt]=O,this.alongs[tt]=$,this.ageFracs[tt]=P,this.seeds[tt]=d.seed,this.tints[ut]=d.tintR,this.tints[ut+1]=d.tintG,this.tints[ut+2]=d.tintB,this.selfGlows[tt]=G}}}this.posAttr.needsUpdate=!0,this.tanAttr.needsUpdate=!0,this.widthAttr.needsUpdate=!0,this.alphaAttr.needsUpdate=!0,this.alongAttr.needsUpdate=!0,this.ageFracAttr.needsUpdate=!0,this.seedAttr.needsUpdate=!0,this.tintAttr.needsUpdate=!0,this.glowAttr.needsUpdate=!0}}class Zd{constructor(t,e,n,i=!1){k(this,"pool");k(this,"smoke");k(this,"smokeTrails");k(this,"barges");k(this,"sound");k(this,"rockets",[]);k(this,"secondaries",[]);k(this,"burstLights",[]);k(this,"activeReflectionLights",[]);this.barges=e,this.sound=n,this.smoke=new Hd(i?360:720,.55),t.add(this.smoke.points),this.smokeTrails=new $d(i?140:280,.55),t.add(this.smokeTrails.mesh),this.pool=new Nd(36e3),t.add(this.pool.points);for(let s=0;s<ge;s++){const a=new xa("#ffffff",0,250,1.35);a.position.set(0,45,-35),t.add(a),this.burstLights.push({light:a,color:new ot("#ffffff"),age:0,duration:1.5,peakIntensity:0,active:!1})}}clear(){this.rockets.length=0,this.secondaries.length=0,this.pool.clear(),this.smoke.clear(),this.smokeTrails.clear();for(const t of this.burstLights)t.active=!1,t.light.intensity=0}launch(t){const e=Math.max(0,Math.min(this.barges.length-1,t.bargeIndex)),n=this.barges[e],i=me[t.palette]??me.champagne,s=t.scale??1,a=n.position.clone();if(a.x+=(Math.random()-.5)*2.2,a.z+=(Math.random()-.5)*1,t.kind==="mine"){const g=(t.spreadX??0)*.08,_=kd(this.pool,a,i,s,g,!!t.mineCrackle),p=a.clone();p.y+=4.5,this.spawnBurstLight(p,_.lightColor,_.lightIntensity,1.35),this.sound.playMineEruption(a,Math.min(1.3,.72+s*.35),_.hasCrackle),this.spawnMineSmoke(a,_.lightColor,s,g);for(const u of _.trailSeeds)this.smokeTrails.spawn(u);for(const u of _.secondarySeeds)this.secondaries.push(u);return}const o=9.2,l=t.kind==="comet"?1.15:1.35+(t.targetHeight-36)*.015,c=n.position.y,f=Math.max(18,t.targetHeight-c)/l+.5*o*l,d=(t.spreadX??0)/l,m=(t.spreadZ??0)/l;this.rockets.push({pos:a,vel:new I(d,f,m),age:0,fuse:l,kind:t.kind,theme:i,scale:s,trailAccum:0,smokeAccum:0}),this.smokeTrails.spawn({x:a.x,y:a.y,z:a.z,vx:d,vy:f,vz:m,burnDuration:l,lingerLife:t.kind==="comet"?6:5.2,startWidth:t.kind==="comet"?.82:.62,endWidth:t.kind==="comet"?4.4:3.6,drag:0,gravityScale:1,maxAlpha:t.kind==="comet"?.26:.21,tint:t.kind==="comet"?i.primary:me.champagne.primary}),this.spawnBurstLight(a,me.champagne.primary,.45,.25),this.smoke.spawn({x:a.x,y:a.y+.7,z:a.z,vx:d*.06,vy:2.2,vz:m*.06,startSize:2.4,endSize:7.5,life:3.6+Math.random()*1.4,maxAlpha:.14,drag:1.9,buoyancy:.35,initialTint:me.champagne.primary,selfGlow:.55}),this.sound.playLaunch(a,t.kind==="comet"?.72:.95,t.kind==="comet")}update(t,e){const n=Math.min(t,.05),i=-9.2;for(let s=this.rockets.length-1;s>=0;s--){const a=this.rockets[s];a.age+=n,a.vel.y+=i*n,a.pos.addScaledVector(a.vel,n);const o=a.kind==="comet"?88:48;for(a.trailAccum+=n*o;a.trailAccum>=1;){a.trailAccum-=1;const c=a.kind==="comet",h=c?a.theme.primary:me.champagne.primary,f=c?a.theme.secondary:me.sunset.primary;this.pool.spawn({x:a.pos.x+(Math.random()-.5)*.22,y:a.pos.y,z:a.pos.z+(Math.random()-.5)*.22,vx:-a.vel.x*.08+(Math.random()-.5)*1.4,vy:-a.vel.y*.08-.6,vz:-a.vel.z*.08+(Math.random()-.5)*1.4,r:h.r,g:h.g,b:h.b,r2:f.r,g2:f.g,b2:f.b,life:c?.72+Math.random()*.28:.34+Math.random()*.2,size:c?2.25*a.scale:1.35,drag:2.2,gravityScale:.35,twinkle:c?.55:.2})}const l=a.kind==="comet"?12:8.5;for(a.smokeAccum+=n*l;a.smokeAccum>=1;){a.smokeAccum-=1;const c=a.kind==="comet";this.smoke.spawn({x:a.pos.x+(Math.random()-.5)*.4,y:a.pos.y,z:a.pos.z+(Math.random()-.5)*.4,vx:(Math.random()-.5)*.6,vy:.4+Math.random()*.4,vz:(Math.random()-.5)*.6,startSize:c?2.4:1.8,endSize:c?7.8:6.2,life:3.4+Math.random()*1.8,maxAlpha:c?.16:.12,drag:2,buoyancy:.32,initialTint:c?a.theme.primary:me.champagne.primary,selfGlow:c?.65:.4})}if(a.age>=a.fuse){const c=zd(this.pool,a.pos,a.kind,a.theme,a.scale);this.spawnBurstLight(a.pos,c.lightColor,c.lightIntensity,a.kind==="willow"||a.kind==="text2027"?2.6:1.7),this.spawnBurstSmoke(a.pos,a.kind,c.lightColor,a.scale);for(const h of c.trailSeeds)this.smokeTrails.spawn(h);if(a.kind!=="comet"){let h="heavy";a.kind==="text2027"?h="finale":c.hasCrackle||a.kind==="crackle"?h="crackle":a.kind==="willow"||a.kind==="palm"?h="willow":(a.kind==="ring"||a.kind==="heart")&&(h="crisp"),this.sound.playBurst(a.pos,Math.min(1.4,.75+a.scale*.35),h)}for(const h of c.secondarySeeds)this.secondaries.push(h);this.rockets.splice(s,1)}}for(let s=this.secondaries.length-1;s>=0;s--){const a=this.secondaries[s];a.delay-=n;const o=Math.exp(-1.5*n);if(a.vx*=o,a.vy=a.vy*o+i*.6*n,a.vz*=o,a.x+=a.vx*n,a.y+=a.vy*n,a.z+=a.vz*n,a.delay<=0){for(let l=0;l<14;l++){const c=Math.random()*Math.PI*2,h=Math.acos(2*Math.random()-1),f=4.5+Math.random()*6.5;this.pool.spawn({x:a.x,y:a.y,z:a.z,vx:Math.sin(h)*Math.cos(c)*f,vy:Math.cos(h)*f,vz:Math.sin(h)*Math.sin(c)*f,r:1,g:.98,b:.92,r2:a.color.r,g2:a.color.g,b2:a.color.b,life:.45+Math.random()*.32,size:1.75,drag:2.3,gravityScale:.4,twinkle:.95})}this.secondaries.splice(s,1)}}this.activeReflectionLights.length=0;for(const s of this.burstLights){if(!s.active)continue;if(s.age+=n,s.age>=s.duration){s.active=!1,s.light.intensity=0;continue}const a=s.age/s.duration,o=Math.min(1,s.age/.06),l=Math.pow(1-a,2.2),c=.9+.1*Math.sin(e*32+s.age*19),h=s.peakIntensity*o*l*c;s.light.intensity=h*3400,this.activeReflectionLights.push({position:s.light.position,color:s.color,intensity:h*1.65})}return this.pool.update(n,e),this.smoke.update(n,e,this.activeReflectionLights),this.smokeTrails.update(n,e,this.activeReflectionLights),this.activeReflectionLights}spawnBurstSmoke(t,e,n,i){if(e==="comet"){this.smoke.spawn({x:t.x,y:t.y,z:t.z,startSize:3.5*i,endSize:10.5*i,life:3.8+Math.random()*1.4,maxAlpha:.14,drag:1.8,buoyancy:.35,initialTint:n,selfGlow:.55});return}const s=e==="text2027",a=e==="willow"||e==="palm",o=s?4:a?8:6,l=(s?5:3.2)*i;for(let c=0;c<o;c++){const h=c/o*Math.PI*2+Math.random()*.6,f=Math.acos(2*Math.random()-1),d=Math.sin(f)*Math.cos(h),m=Math.cos(f),g=Math.sin(f)*Math.sin(h),_=(a?5.5:7.5)*i;this.smoke.spawn({x:t.x+d*l,y:t.y+m*l*.8,z:t.z+g*l,vx:d*_,vy:m*_*.75+.5,vz:g*_,startSize:(5.5+Math.random()*2.5)*i,endSize:(16.5+Math.random()*5.5)*i,life:(s?4.2:a?7.2:5.8)+Math.random()*2.2,maxAlpha:s?.09:a?.18:.16,drag:2.35,buoyancy:a?.18:.42,initialTint:n,selfGlow:.85})}}spawnMineSmoke(t,e,n,i){for(let s=0;s<4;s++)this.smoke.spawn({x:t.x+(Math.random()-.5)*2.2,y:t.y+1.2+s*1.4,z:t.z+(Math.random()-.5)*1.6,vx:i*3.2+(Math.random()-.5)*2,vy:(5.5+s*2.4)*n,vz:(Math.random()-.5)*2,startSize:(3.8+s*.8)*n,endSize:(13+s*2.2)*n,life:4.5+Math.random()*1.8,maxAlpha:.16,drag:1.9,buoyancy:.45,initialTint:e,selfGlow:.8})}spawnBurstLight(t,e,n,i){let s=this.burstLights[0],a=1/0;for(const o of this.burstLights){if(!o.active){s=o;break}const l=1-o.age/o.duration;l<a&&(a=l,s=o)}s.active=!0,s.age=0,s.duration=i,s.peakIntensity=n,s.color.copy(e),s.light.color.copy(e),s.light.position.copy(t),s.light.intensity=n*1200}}class Kd{constructor(t,e){k(this,"camera");k(this,"domElement");k(this,"position",new I);k(this,"velocity",new I);k(this,"forward",new I);k(this,"right",new I);k(this,"moveDir",new I);k(this,"yaw",0);k(this,"pitch",.28);k(this,"eyeHeight",2.15);k(this,"currentGroundY",1.75);k(this,"bobPhase",0);k(this,"onPier",!0);k(this,"keys",new Set);k(this,"touchStrafe",0);k(this,"touchForward",0);k(this,"activeLookPointerId",null);k(this,"isDragging",!1);k(this,"lastPointerX",0);k(this,"lastPointerY",0);k(this,"pointerLocked",!1);k(this,"onLockChangeCallback");k(this,"walkSpeed",10);k(this,"sprintSpeed",20.5);this.camera=t,this.domElement=e,this.camera.rotation.order="YXZ",this.teleportToVantage(mn[0]),this.bindEvents()}setOnPointerLockChange(t){this.onLockChangeCallback=t}setTouchMoveInput(t,e){this.touchStrafe=Math.max(-1,Math.min(1,t)),this.touchForward=Math.max(-1,Math.min(1,e))}isPointerLocked(){return this.pointerLocked}togglePointerLock(){var t,e;this.pointerLocked?document.exitPointerLock():(e=(t=this.domElement).requestPointerLock)==null||e.call(t)}teleportToVantage(t){const e=fi(t.x,t.z);this.position.set(t.x,e.height+this.eyeHeight,t.z),this.currentGroundY=e.height,this.onPier=e.onPier,this.velocity.set(0,0,0);const n=t.lookTarget[0]-this.position.x,i=t.lookTarget[1]-this.position.y,s=t.lookTarget[2]-this.position.z,a=Math.hypot(n,s);this.yaw=Math.atan2(-n,-s),this.pitch=Lr(Math.atan2(i,Math.max(a,.001))),this.applyCameraTransform(0)}update(t){const e=Math.min(t,.08);this.moveDir.set(0,0,0);const n=(this.keys.has("KeyW")||this.keys.has("ArrowUp")?1:0)-(this.keys.has("KeyS")||this.keys.has("ArrowDown")?1:0),i=(this.keys.has("KeyD")||this.keys.has("ArrowRight")?1:0)-(this.keys.has("KeyA")||this.keys.has("ArrowLeft")?1:0),s=n!==0?n:this.touchForward,a=i!==0?i:this.touchStrafe,o=Math.min(1,Math.hypot(s,a));this.forward.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),this.right.set(Math.cos(this.yaw),0,-Math.sin(this.yaw)),o>.04&&this.moveDir.addScaledVector(this.forward,s).addScaledVector(this.right,a).normalize();const l=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight"),c=n===0&&i===0&&o>.88,h=l||c,f=h?this.sprintSpeed:this.walkSpeed,d=o>.04?f*(n!==0||i!==0?1:o):0,m=1-Math.exp(-11*e);this.velocity.x+=(this.moveDir.x*d-this.velocity.x)*m,this.velocity.z+=(this.moveDir.z*d-this.velocity.z)*m;const g=this.velocity.x*e,_=this.velocity.z*e;if(Math.abs(g)>1e-5||Math.abs(_)>1e-5){const E=this.position.x+g,A=this.position.z+_,v=fi(E,A);if(!v.inWater&&!v.outOfBounds){const[x,P]=Rd(E,A);this.position.x=x,this.position.z=P,this.onPier=v.onPier}else{const x=fi(E,this.position.z);!x.inWater&&!x.outOfBounds?(this.position.x=E,this.onPier=x.onPier):this.velocity.x=0;const P=fi(this.position.x,A);!P.inWater&&!P.outOfBounds?(this.position.z=A,this.onPier=P.onPier):this.velocity.z=0}}const p=fi(this.position.x,this.position.z);this.onPier=p.onPier;const u=1-Math.exp(-14*e);this.currentGroundY+=(p.height-this.currentGroundY)*u;const y=Math.hypot(this.velocity.x,this.velocity.z)>.35;let M=0;y?(this.bobPhase+=e*(h?11.5:7.8),M=Math.sin(this.bobPhase)*(h?.12:.075)):this.bobPhase=0,this.position.y=this.currentGroundY+this.eyeHeight,this.applyCameraTransform(M);let R=null,w=18;for(const E of mn){const A=Math.hypot(this.position.x-E.x,this.position.z-E.z);A<w&&(w=A,R=E.id)}return{x:this.position.x,y:this.position.y,z:this.position.z,onPier:this.onPier,isPointerLocked:this.pointerLocked,isMoving:y,nearestVantageId:R}}applyCameraTransform(t){this.camera.position.set(this.position.x,this.position.y+t,this.position.z),this.camera.rotation.y=this.yaw,this.camera.rotation.x=this.pitch,this.camera.rotation.z=0}bindEvents(){window.addEventListener("keydown",e=>{var i;const n=(i=e.target)==null?void 0:i.tagName;n==="INPUT"||n==="TEXTAREA"||this.keys.add(e.code)}),window.addEventListener("keyup",e=>{this.keys.delete(e.code)}),window.addEventListener("blur",()=>{this.keys.clear(),this.touchStrafe=0,this.touchForward=0,this.activeLookPointerId=null,this.isDragging=!1,this.domElement.classList.remove("dragging")}),this.domElement.addEventListener("pointerdown",e=>{this.pointerLocked||e.pointerType==="mouse"&&e.button!==0||this.activeLookPointerId===null&&(this.activeLookPointerId=e.pointerId,this.isDragging=!0,this.lastPointerX=e.clientX,this.lastPointerY=e.clientY,this.domElement.classList.add("dragging"))}),window.addEventListener("pointermove",e=>{if(this.pointerLocked){this.yaw-=e.movementX*.0022,this.pitch=Lr(this.pitch-e.movementY*.0022);return}if(!this.isDragging||e.pointerId!==this.activeLookPointerId)return;const n=e.clientX-this.lastPointerX,i=e.clientY-this.lastPointerY;this.lastPointerX=e.clientX,this.lastPointerY=e.clientY;const s=e.pointerType==="touch"?.0046:.0034;this.yaw-=n*s,this.pitch=Lr(this.pitch-i*s)});const t=e=>{e.pointerId===this.activeLookPointerId&&(this.activeLookPointerId=null,this.isDragging=!1,this.domElement.classList.remove("dragging"))};window.addEventListener("pointerup",t),window.addEventListener("pointercancel",t),this.domElement.addEventListener("dblclick",()=>{this.togglePointerLock()}),document.addEventListener("pointerlockchange",()=>{var e;this.pointerLocked=document.pointerLockElement===this.domElement,this.pointerLocked&&(this.isDragging=!1,this.domElement.classList.remove("dragging")),(e=this.onLockChangeCallback)==null||e.call(this,this.pointerLocked)})}}const Fr=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,jd=`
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
`,Jd=`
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
`,Qd=`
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
`;class tf extends ii{constructor(e,n=.72,i=1.15,s=.28){super();k(this,"strength");k(this,"radius");k(this,"threshold");k(this,"knee");k(this,"mipCount",5);k(this,"mipTargets",[]);k(this,"mipSizes",[]);k(this,"downsampleMaterial");k(this,"upsampleMaterial");k(this,"compositeMaterial");k(this,"fsQuad");this.strength=n,this.radius=i,this.threshold=s,this.knee=.42,this.downsampleMaterial=new fe({vertexShader:Fr,fragmentShader:jd,uniforms:{tDiffuse:{value:null},uTexelSize:{value:new Vt},uThreshold:{value:this.threshold},uKnee:{value:this.knee},uUseKaris:{value:1}},depthTest:!1,depthWrite:!1}),this.upsampleMaterial=new fe({vertexShader:Fr,fragmentShader:Jd,uniforms:{tDiffuse:{value:null},uFilterRadius:{value:new Vt},uWeight:{value:.75}},blending:2,transparent:!0,depthTest:!1,depthWrite:!1}),this.compositeMaterial=new fe({vertexShader:Fr,fragmentShader:Qd,uniforms:{tScene:{value:null},tBloom:{value:null},uStrength:{value:this.strength}},depthTest:!1,depthWrite:!1}),this.fsQuad=new $r(this.downsampleMaterial);let a=Math.max(2,Math.floor(e.x/2)),o=Math.max(2,Math.floor(e.y/2));for(let l=0;l<this.mipCount;l++){const c=new on(a,o,{type:1016,minFilter:1006,magFilter:1006,wrapS:1001,wrapT:1001,depthBuffer:!1,stencilBuffer:!1});this.mipTargets.push(c),this.mipSizes.push(new Vt(a,o)),a=Math.max(2,Math.floor(a/2)),o=Math.max(2,Math.floor(o/2))}}setSize(e,n){let i=Math.max(2,Math.floor(e/2)),s=Math.max(2,Math.floor(n/2));for(let a=0;a<this.mipCount;a++)this.mipTargets[a].setSize(i,s),this.mipSizes[a].set(i,s),i=Math.max(2,Math.floor(i/2)),s=Math.max(2,Math.floor(s/2))}render(e,n,i){const s=e.autoClear;e.autoClear=!1,this.fsQuad.material=this.downsampleMaterial,this.downsampleMaterial.uniforms.uThreshold.value=this.threshold,this.downsampleMaterial.uniforms.uKnee.value=this.knee;let a=i.texture,o=i.width,l=i.height;for(let h=0;h<this.mipCount;h++){const f=this.mipTargets[h];this.downsampleMaterial.uniforms.tDiffuse.value=a,this.downsampleMaterial.uniforms.uTexelSize.value.set(1/o,1/l),this.downsampleMaterial.uniforms.uUseKaris.value=h===0?1:0,e.setRenderTarget(f),e.clear(),this.fsQuad.render(e),a=f.texture,o=this.mipSizes[h].x,l=this.mipSizes[h].y}const c=[.85,.78,.68,.56];this.fsQuad.material=this.upsampleMaterial;for(let h=this.mipCount-1;h>0;h--){const f=this.mipTargets[h],d=this.mipTargets[h-1],m=this.mipSizes[h];this.upsampleMaterial.uniforms.tDiffuse.value=f.texture,this.upsampleMaterial.uniforms.uFilterRadius.value.set(this.radius/m.x,this.radius/m.y),this.upsampleMaterial.uniforms.uWeight.value=c[h-1]??.65,e.setRenderTarget(d),this.fsQuad.render(e)}this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.tScene.value=i.texture,this.compositeMaterial.uniforms.tBloom.value=this.mipTargets[0].texture,this.compositeMaterial.uniforms.uStrength.value=this.strength,e.setRenderTarget(this.renderToScreen?null:n),e.clear(),this.fsQuad.render(e),e.autoClear=s}dispose(){for(const e of this.mipTargets)e.dispose();this.downsampleMaterial.dispose(),this.upsampleMaterial.dispose(),this.compositeMaterial.dispose(),this.fsQuad.dispose()}}const ef=`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,nf=`
  precision highp float;

  uniform vec3 uMoonDir;
  uniform float uTime;
  varying vec3 vDir;

  float hash21(vec2 p) {
    p = fract(p * vec2(234.34, 435.345));
    p += dot(p, p + 34.23);
    return fract(p.x * p.y);
  }

  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
      mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 5; i++) {
      v += a * vnoise(p);
      p = rot * p * 2.03 + vec2(17.1, 31.7);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec3 d = normalize(vDir);
    float h = clamp(d.y, 0.0, 1.0);
    vec3 mDir = normalize(uMoonDir);
    float moonDot = max(dot(d, mDir), 0.0);

    // 1. Deep, realistic midnight alpine sky gradient with subtle directional moonlight Rayleigh scatter
    vec3 zenithColor = vec3(0.004, 0.008, 0.022);
    vec3 midColor = vec3(0.014, 0.026, 0.062);
    vec3 horizonColor = vec3(0.036, 0.056, 0.105);

    vec3 col = mix(horizonColor, midColor, smoothstep(0.0, 0.22, h));
    col = mix(col, zenithColor, smoothstep(0.18, 0.72, h));

    // Directional cool scatter along the horizon beneath the moon (safe at zenith: no zero-length normalize!)
    float horizLen = length(d.xz);
    vec2 dHoriz = horizLen > 0.0005 ? d.xz / horizLen : vec2(0.0, -1.0);
    float horizMoon = pow(max(dot(dHoriz, normalize(mDir.xz)), 0.0), 3.0) * smoothstep(0.02, 0.18, horizLen);
    col += vec3(0.022, 0.036, 0.068) * horizMoon * smoothstep(0.45, 0.0, h);

    // 2. Whisper-faint Milky Way band using a pole-free orthonormal galactic frame (zero atan zenith pinch!)
    vec3 mwNormal = normalize(vec3(0.55, 0.32, -0.77));
    vec3 mwAxisU = normalize(cross(vec3(0.0, 1.0, 0.0), mwNormal));
    vec3 mwAxisV = cross(mwNormal, mwAxisU);
    float mwPlane = abs(dot(d, mwNormal));
    float mwBand = exp(-mwPlane * mwPlane * 22.0) * smoothstep(0.08, 0.38, h);

    vec2 mwUv = vec2(dot(d, mwAxisU), dot(d, mwAxisV)) * 3.4;
    float mwCloud = fbm(mwUv * 1.15 + vec2(1.7, -2.4));
    float mwDust = fbm(mwUv * 2.6 + vec2(4.2, -1.8));
    float mwMask = mwBand * smoothstep(0.34, 0.78, mwCloud) * (1.0 - smoothstep(0.50, 0.76, mwDust) * 0.65);
    // Moon glare naturally washes out the Milky Way nearby
    mwMask *= smoothstep(0.88, 0.45, moonDot);
    col += vec3(0.015, 0.021, 0.036) * mwMask;

    // 3. Photorealistic 3D-shaded Crescent Moon in space (composited BEFORE foreground atmosphere & clouds)
    // Build orthonormal tangent frame centered on uMoonDir
    vec3 moonRight = normalize(cross(vec3(0.0, 1.0, 0.0), mDir));
    vec3 moonUp = cross(mDir, moonRight);

    // Compact, realistic photographic lunar angular radius (~0.95 deg)
    float moonAngRadius = 0.0168;
    vec2 localOffset = vec2(dot(d, moonRight), dot(d, moonUp)) / moonAngRadius;
    float r2 = dot(localOffset, localOffset);

    if (r2 < 1.08 && moonDot > 0.9) {
      float r = sqrt(r2);
      float diskMask = smoothstep(1.02, 0.94, r);

      // True 3D spherical lunar surface normal
      float z = sqrt(max(0.0, 1.0 - min(r2, 1.0)));
      vec3 moonNormal = normalize(vec3(localOffset.x, localOffset.y, z));

      // Procedural lunar surface albedo: dark basaltic maria (seas) vs. bright cratered highlands
      vec2 surfUv = localOffset * 1.45 + vec2(0.35, -0.2);
      float mariaNoise = fbm(surfUv * 1.75 + vec2(1.2, 2.7));
      float detailNoise = fbm(surfUv * 5.8 + vec2(6.4, 3.1));
      float microCraters = fbm(surfUv * 14.0 - vec2(2.1, 4.8));

      float mariaMask = smoothstep(0.44, 0.64, mariaNoise);
      vec3 mareColor = vec3(0.32, 0.33, 0.36);
      vec3 highlandColor = vec3(0.72, 0.72, 0.70);
      vec3 albedo = mix(highlandColor, mareColor, mariaMask * 0.72);
      albedo *= 0.86 + detailNoise * 0.22 + (microCraters - 0.5) * 0.14;

      // Astronomical sun direction creating a natural ~28% waxing crescent terminator
      vec3 sunLocal = normalize(vec3(-0.78, -0.32, -0.44));
      float ndotl = dot(moonNormal, sunLocal);

      // Lommel-Seeliger-inspired dusty lunar regolith shading
      float diffuse = smoothstep(-0.04, 0.36, ndotl) * (0.64 + 0.36 * max(ndotl, 0.0));
      float limbDarken = pow(max(z, 0.08), 0.24);

      // Subtle cool Earthshine added softly on top of sky scatter (never darker than foreground air!)
      vec3 earthshine = albedo * vec3(0.025, 0.036, 0.058);
      vec3 sunlit = albedo * vec3(1.0, 0.96, 0.88) * diffuse * limbDarken * 0.92;

      col += (earthshine + sunlit) * diskMask;
    }

    // 4. Foreground Atmospheric Mie Moon Aureole (in FRONT of the moon — eliminates dark-disc cutout!)
    float wideScatter = pow(moonDot, 10.0) * 0.026;
    float tightAureole = pow(moonDot, 180.0) * 0.055 + pow(moonDot, 1100.0) * 0.085;
    col += vec3(0.32, 0.42, 0.64) * wideScatter + vec3(0.48, 0.56, 0.72) * tightAureole;

    gl_FragColor = vec4(col, 1.0);
  }
`,rf=`
  attribute float aSize;
  attribute float aPhase;
  attribute float aTwinkleAmp;
  uniform float uTime;
  uniform float uPixelRatio;
  varying vec3 vColor;
  varying float vTwinkle;

  void main() {
    vColor = color;
    // ~92% of stars are rock-steady; only a tiny handful near the horizon softly breathe
    float wave = 0.5 + 0.5 * sin(uTime * (0.42 + mod(aPhase, 0.5)) + aPhase * 6.2831);
    vTwinkle = 1.0 - aTwinkleAmp * (1.0 - wave);
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = clamp(aSize * uPixelRatio, 2.0 * uPixelRatio, 4.4 * uPixelRatio);
    gl_Position = projectionMatrix * mvPos;
  }
`,sf=`
  precision mediump float;
  varying vec3 vColor;
  varying float vTwinkle;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d2 = dot(uv, uv);
    if (d2 >= 0.25) discard;
    // Razor-sharp optical star pinpoint with smooth sub-pixel anti-aliased edge
    float edgeMask = smoothstep(0.24, 0.02, d2);
    float core = exp(-d2 * 40.0) * edgeMask;
    gl_FragColor = vec4(vColor * vTwinkle, core);
  }
`;function af(r){const t=new Xe;t.name="NightSky";const e=new I(-.62,.44,-.65).normalize();r.fog=new Vr("#070c18",.0038);const n={uMoonDir:{value:e},uTime:{value:0}},i=new Mi(360,40,28),s=new fe({vertexShader:ef,fragmentShader:nf,uniforms:n,side:1,depthWrite:!1,fog:!1}),a=new se(i,s);t.add(a);const o=Si(2027),l=1050,c=new Float32Array(l*3),h=new Float32Array(l*3),f=new Float32Array(l),d=new Float32Array(l),m=new Float32Array(l),g=[new ot("#d6e5ff"),new ot("#eef4ff"),new ot("#ffffff"),new ot("#fff2dc"),new ot("#ffdcb0"),new ot("#c2d8ff")],_=new I;for(let A=0;A<l;A++){const v=o()*Math.PI*2,x=.06+o()*.94,P=Math.acos(x),B=320,U=Math.sin(P)*Math.cos(v),O=Math.cos(P),W=Math.sin(P)*Math.sin(v);_.set(U,O,W),c[A*3]=B*U,c[A*3+1]=B*O,c[A*3+2]=B*W;const V=Math.min(1,Math.max(0,(O-.06)/.34)),$=V*V*(3-2*V),G=_.dot(e),et=G>.999?0:Math.min(1,Math.max(0,(.996-G)/.045)),tt=Math.pow(o(),4.2),wt=(.075+tt*.48)*(.18+.82*$)*et,Ut=g[Math.floor(o()*g.length)];h[A*3]=Ut.r*wt,h[A*3+1]=Ut.g*wt,h[A*3+2]=Ut.b*wt,f[A]=2+Math.pow(tt,.75)*2.3,d[A]=o()*10;const Z=O<.22?.05:0;m[A]=o()<.08?.06+o()*.07+Z:Z}const p=new ye;p.setAttribute("position",new Gt(c,3)),p.setAttribute("color",new Gt(h,3)),p.setAttribute("aSize",new Gt(f,1)),p.setAttribute("aPhase",new Gt(d,1)),p.setAttribute("aTwinkleAmp",new Gt(m,1));const u={uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio,2)}},b=new fe({vertexShader:rf,fragmentShader:sf,uniforms:u,vertexColors:!0,transparent:!0,depthWrite:!1,blending:2,fog:!1}),y=new ji(p,b);t.add(y);const M=new mo("#3b558a","#0c121e",.58);r.add(M);const R=new vo("#9ab8f2",.52);return R.position.copy(e).multiplyScalar(180),r.add(R),{group:t,onResize:A=>{u.uPixelRatio.value=A},update:(A,v)=>{n.uTime.value=A,u.uTime.value=A,a.position.copy(v),y.position.copy(v)}}}function Ur(r){const t=Math.max(0,Math.floor(r)),e=Math.floor(t/60),n=t%60;return`${e}:${n.toString().padStart(2,"0")}`}function of(){var i,s;const r=(((i=window.matchMedia)==null?void 0:i.call(window,"(pointer: coarse)").matches)??!1)||(((s=window.matchMedia)==null?void 0:s.call(window,"(any-pointer: coarse)").matches)??!1),t="ontouchstart"in window||navigator.maxTouchPoints>0,e=/Android|iPhone|iPad|iPod|Mobile|Tablet/i.test(navigator.userAgent),n=t&&Math.min(window.innerWidth,window.innerHeight)<=1024;return e||r&&t||n}async function Or(){const r=document.documentElement;try{document.fullscreenElement||(r.requestFullscreen?await r.requestFullscreen({navigationUI:"hide"}):r.webkitRequestFullscreen&&await r.webkitRequestFullscreen())}catch{}try{const t=screen.orientation;t!=null&&t.lock&&await t.lock("landscape")}catch{}}async function lf(){if(document.fullscreenElement)try{await document.exitFullscreen()}catch{}else await Or()}function cf(r,t,e,n){const i=of();i&&document.body.classList.add("is-mobile");const s=document.createElement("div");s.className="hud-root";const a=document.createElement("div");a.className="pointer-reticle";const o=document.createElement("button");o.className="hud-restore-hint",o.type="button",o.textContent=i?"Show Controls":"Press H to show controls";const l=mn.map((Y,bt)=>`<button class="vantage-btn" data-vantage-id="${Y.id}" title="Press ${bt+1}">${bt+1}. ${Y.name}</button>`).join(""),c=["Act I","Act II","Act III","Finale"],h=gn.map((Y,bt)=>`<button class="act-pill" data-act-id="${Y.id}">${c[bt]}</button>`).join(""),f=gn.slice(1).map(Y=>`<div class="scrubber-marker" style="left: ${(Y.startTime/Pn*100).toFixed(2)}%" title="${Y.title}"></div>`).join(""),d=i?"Left Thumb: Walk &amp; Jog<br />Right Thumb: Drag to Look Skyward<br />Tap Vantage Points to Fast-Travel":`<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> Walk &nbsp;•&nbsp; <kbd>Shift</kbd> Sprint<br />
       <kbd>Drag</kbd> or <kbd>Dbl-Click</kbd> Look Skyward<br />
       <kbd>1</kbd>–<kbd>6</kbd> Vantage &nbsp;•&nbsp; <kbd>Space</kbd> Pause &nbsp;•&nbsp; <kbd>F</kbd> Finale &nbsp;•&nbsp; <kbd>H</kbd> Hide UI`;s.innerHTML=`
    <div class="hud-header hud-glass">
      <div class="hud-eyebrow">Happy New Year 2027</div>
      <div class="hud-act-title" id="hud-act-title">${gn[0].title}</div>
      <div class="hud-act-subtitle" id="hud-act-subtitle">${gn[0].subtitle}</div>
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

        <div class="controls-legend">${d}</div>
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

        <div class="act-pills">${h}</div>

        <div class="time-readout" id="time-readout">0:00 / ${Ur(Pn)}</div>
      </div>

      <div class="scrubber-wrap">
        <div class="scrubber-track" id="scrubber-track">
          <div class="scrubber-fill" id="scrubber-fill"></div>
          ${f}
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
    `,document.body.appendChild(p);const Y=()=>{if(!p||!m)return;const S=window.innerHeight>window.innerWidth*1.05;p.classList.toggle("hidden",!S||g)};_.querySelector("#btn-mobile-start").addEventListener("click",async()=>{e.unlock(),await Or(),m=!0,r.restart(),_==null||_.classList.add("fade-out"),window.setTimeout(()=>_==null?void 0:_.remove(),420),Y()}),p.querySelector("#btn-rotate-fullscreen").addEventListener("click",async()=>{e.unlock(),await Or(),Y()}),p.querySelector("#btn-continue-portrait").addEventListener("click",()=>{g=!0,p==null||p.classList.add("hidden")}),window.addEventListener("resize",Y),window.addEventListener("orientationchange",Y)}const u=s.querySelector("#hud-act-title"),b=s.querySelector("#hud-act-subtitle"),y=s.querySelector("#hud-position-badge"),M=s.querySelector("#welcome-toast"),R=s.querySelector("#btn-sound"),w=s.querySelector("#btn-lock"),E=s.querySelector("#btn-fullscreen"),A=s.querySelector("#btn-hide-ui"),v=s.querySelector("#btn-panel-toggle"),x=s.querySelector("#hud-panel"),P=s.querySelector("#slider-volume"),B=s.querySelector("#val-volume"),U=s.querySelector("#slider-bloom"),O=s.querySelector("#val-bloom"),W=s.querySelector("#slider-smoke"),V=s.querySelector("#val-smoke"),$=s.querySelector("#btn-play"),G=s.querySelector("#btn-restart"),et=s.querySelector("#btn-finale"),tt=s.querySelector("#time-readout"),ut=s.querySelector("#scrubber-track"),wt=s.querySelector("#scrubber-fill"),Ut=s.querySelector("#scrubber-thumb"),Z=Array.from(s.querySelectorAll(".vantage-btn[data-vantage-id]")),it=Array.from(s.querySelectorAll(".act-pill"));window.setTimeout(()=>{M.classList.add("fade-out")},8e3);let gt=!1;const st=Y=>{gt=Y,s.classList.toggle("hud-hidden",Y),o.classList.toggle("visible",Y)};if(o.addEventListener("click",()=>{gt&&st(!1)}),w&&(t.setOnPointerLockChange(Y=>{a.classList.toggle("visible",Y),w.classList.toggle("active",Y),w.textContent=Y?"🔓 Mouse Locked (Esc)":"🎯 Lock Mouse"}),w.addEventListener("click",()=>{e.unlock(),t.togglePointerLock()})),E){const Y=()=>{const bt=!!document.fullscreenElement;E.classList.toggle("active",bt),E.textContent=bt?"⛶ Exit FS":"⛶ Fullscreen"};document.addEventListener("fullscreenchange",Y),E.addEventListener("click",()=>{e.unlock(),lf()})}A&&A.addEventListener("click",()=>{st(!0)});const xt=s.querySelector("#touch-joystick"),At=s.querySelector("#joystick-knob");if(xt&&At){let Y=null;const bt=38,pt=(z,j)=>{const J=xt.getBoundingClientRect(),K=J.left+J.width*.5,_t=J.top+J.height*.5;let at=z-K,dt=j-_t;const Ht=Math.hypot(at,dt);Ht>bt&&(at=at/Ht*bt,dt=dt/Ht*bt),At.style.transform=`translate(${at.toFixed(1)}px, ${dt.toFixed(1)}px)`,t.setTouchMoveInput(at/bt,-dt/bt)},C=()=>{Y=null,xt.classList.remove("active"),At.style.transform="translate(0px, 0px)",t.setTouchMoveInput(0,0)};xt.addEventListener("pointerdown",z=>{var j;z.stopPropagation(),e.unlock(),Y=z.pointerId,xt.classList.add("active"),(j=xt.setPointerCapture)==null||j.call(xt,z.pointerId),pt(z.clientX,z.clientY)}),xt.addEventListener("pointermove",z=>{z.pointerId===Y&&(z.stopPropagation(),pt(z.clientX,z.clientY))});const S=z=>{z.pointerId===Y&&(z.stopPropagation(),C())};xt.addEventListener("pointerup",S),xt.addEventListener("pointercancel",S)}R.addEventListener("click",()=>{const Y=!e.isEnabled();e.setEnabled(Y),R.classList.toggle("active",Y),R.textContent=Y?"🔊 Sound On":"🔇 Muted"}),v.addEventListener("click",()=>{const Y=x.classList.toggle("collapsed");v.textContent=Y?"☰ Controls":"✕ Controls"}),Z.forEach(Y=>{Y.addEventListener("click",()=>{e.unlock();const bt=Y.dataset.vantageId,pt=mn.find(C=>C.id===bt);pt&&(t.teleportToVantage(pt),i&&(x.classList.add("collapsed"),v.textContent="☰ Controls"))})}),P.addEventListener("input",()=>{const Y=Number(P.value);B.textContent=`${Y}%`,e.setVolume(Y/100)}),U.addEventListener("input",()=>{const Y=Number(U.value);O.textContent=Y.toFixed(2),n.onBloomChange(Y)}),W.addEventListener("input",()=>{const Y=Number(W.value);V.textContent=`${Y}%`,n.onSmokeChange(Y/100)});const Rt=()=>{$.textContent=r.isPlaying()?"⏸ Pause":"▶ Play"};$.addEventListener("click",()=>{e.unlock(),r.togglePlaying(),Rt()}),G.addEventListener("click",()=>{e.unlock(),r.restart(),Rt()}),et.addEventListener("click",()=>{e.unlock(),r.jumpToAct(3),Rt()}),it.forEach(Y=>{Y.addEventListener("click",()=>{e.unlock();const bt=Number(Y.dataset.actId??0);r.jumpToAct(bt),Rt()})});let Jt=!1;const Ot=Y=>{const bt=ut.getBoundingClientRect(),pt=Math.max(0,Math.min(1,(Y-bt.left)/Math.max(bt.width,1)));r.seekTo(pt*Pn,!0)};ut.addEventListener("pointerdown",Y=>{Y.stopPropagation(),e.unlock(),Jt=!0,Ot(Y.clientX)}),window.addEventListener("pointermove",Y=>{Jt&&Ot(Y.clientX)}),window.addEventListener("pointerup",()=>{Jt=!1}),window.addEventListener("keydown",Y=>{var pt;const bt=(pt=Y.target)==null?void 0:pt.tagName;if(!(bt==="INPUT"||bt==="TEXTAREA")){if(Y.code==="KeyH")st(!gt);else if(Y.code==="Space")Y.preventDefault(),e.unlock(),r.togglePlaying(),Rt();else if(Y.code==="KeyF")e.unlock(),r.jumpToAct(3),Rt();else if(Y.code.startsWith("Digit")){const C=Number(Y.code.slice(5))-1;C>=0&&C<mn.length&&(e.unlock(),t.teleportToVantage(mn[C]))}}});let ee=-1,D=-1,xe,Nt="";return{update:Y=>{var K;const bt=r.getTime(),pt=Math.min(100,bt/Pn*100);wt.style.width=`${pt.toFixed(2)}%`,Ut.style.left=`${pt.toFixed(2)}%`;const C=Math.floor(bt);C!==D&&(D=C,tt.textContent=`${Ur(bt)} / ${Ur(Pn)}`);const S=r.getCurrentAct();S.id!==ee&&(ee=S.id,u.textContent=S.title,b.textContent=S.subtitle,it.forEach(_t=>{_t.classList.toggle("active",Number(_t.dataset.actId)===S.id)})),Y.nearestVantageId!==xe&&(xe=Y.nearestVantageId,Z.forEach(_t=>{_t.classList.toggle("active",_t.dataset.vantageId===Y.nearestVantageId)}));const z=Math.max(0,Y.y-2.15),J=`${Y.onPier?"Lakeside Pier":((K=mn.find(_t=>_t.id===Y.nearestVantageId))==null?void 0:K.name)??"Alpine Valley"} • Elev ${z.toFixed(1)}m`;J!==Nt&&(Nt=J,y.textContent=J)}}}function hf(){var A;const r=document.getElementById("app");if(!r)return;const t=new ao;t.background=new ot("#040814");const e=new Ue(64,window.innerWidth/window.innerHeight,.2,650),n=new id({antialias:!0,powerPreference:"high-performance"}),i="ontouchstart"in window||navigator.maxTouchPoints>0||(((A=window.matchMedia)==null?void 0:A.call(window,"(pointer: coarse)").matches)??!1),s=i?1.5:2,a=Math.min(window.devicePixelRatio,s);n.setPixelRatio(a),n.setSize(window.innerWidth,window.innerHeight),n.toneMapping=4,n.toneMappingExposure=1.08,r.appendChild(n.domElement);const o=new hd(n),l=new fd(t,e);o.addPass(l);const c=new tf(new Vt(window.innerWidth*a,window.innerHeight*a),.72,1.25,.26);o.addPass(c);const h=new dd;o.addPass(h);const f=af(t);t.add(f.group);const d=Ed(i);t.add(d.group);const m=Id();t.add(m.group);const g=new Kd(e,n.domElement),_=new pd,p=()=>{_.unlock(),window.removeEventListener("pointerdown",p),window.removeEventListener("keydown",p)};window.addEventListener("pointerdown",p,{passive:!0}),window.addEventListener("keydown",p,{passive:!0});const u=new Zd(t,m.barges,_,i),b=new gd(u),y=cf(b,g,_,{onBloomChange:v=>{c.strength=v},onSmokeChange:v=>{u.smoke.setIntensity(v),u.smokeTrails.setIntensity(v)}}),M=()=>{const v=window.innerWidth,x=window.innerHeight,P=Math.min(window.devicePixelRatio,s);e.aspect=v/x,e.updateProjectionMatrix(),n.setPixelRatio(P),n.setSize(v,x),o.setSize(v,x),c.setSize(v*P,x*P),u.pool.onResize(x,P),u.smoke.onResize(x,P),f.onResize(P)};window.addEventListener("resize",M),window.addEventListener("orientationchange",()=>{M(),window.setTimeout(M,160)}),document.addEventListener("fullscreenchange",()=>{M(),window.setTimeout(M,120)});let R=performance.now(),w=0;const E=v=>{requestAnimationFrame(E);const x=Math.min((v-R)*.001,.1);R=v,w+=x;const P=g.update(x);_.updateListener(e),b.update(x);const B=u.update(x,w);f.update(w,e.position),d.update(w),m.update(w,e.position,B),y.update(P),o.render()};requestAnimationFrame(E)}hf();
